"""Promove uma Beta Android assinada. Uso exclusivo do workflow protegido."""
import base64
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import time
import urllib.error
import urllib.parse
import urllib.request

from channel import (CHECKS, FEED, FIRST_CODE, MAX_JSON, RAW, REPO, body_hash, checks,
                     decode, descriptor, digest, encode, filename, inspect_apk, require,
                     title, validate)

ACCOUNT = "Sitr3n01"
API = f"https://api.github.com/repos/{REPO}/"
FIRST_APK = "65c2088a1e8762a45e3fe7f01d20fe0f3c75bd72ad7168cdd46a6a10b53ae0f8"
IDENT = {"name": ACCOUNT, "email": "211747357+Sitr3n01@users.noreply.github.com"}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class GitHub:
    def __init__(self, token):
        self.opener = urllib.request.build_opener(NoRedirect)
        self.headers = {"Authorization": "Bearer " + token, "Accept": "application/vnd.github+json"}

    def read(self, request, limit, redirect=False):
        try:
            with self.opener.open(request, timeout=75) as response:
                data = response.read(limit + 1)
                require(len(data) <= limit, "Resposta maior que o limite aprovado")
                return data
        except urllib.error.HTTPError as error:
            with error:
                if not redirect or error.code not in (301, 302, 303, 307, 308):
                    raise RuntimeError(f"Falha no GitHub (HTTP {error.code})") from None
                target = error.headers["Location"]
                address = urllib.parse.urlsplit(target)
                require(address.scheme == "https" and address.netloc in
                        {"release-assets.githubusercontent.com", "objects.githubusercontent.com",
                         "github-releases.githubusercontent.com"} and not address.fragment and bool(address.path),
                        "Destino do anexo não autorizado")
            # A URL temporária nunca recebe o token e não pode redirecionar novamente.
            return self.read(urllib.request.Request(target), limit)

    def api(self, path, method="GET", payload=None):
        data = None if payload is None else encode(payload)
        headers = {**self.headers, "Content-Type": "application/json"}
        request = urllib.request.Request(API + path, data=data, method=method, headers=headers)
        return decode(self.read(request, 4 * 1024 * 1024))

    def asset(self, asset_id, size):
        request = urllib.request.Request(API + "releases/assets/" + str(asset_id),
                                        headers={**self.headers, "Accept": "application/octet-stream"})
        return self.read(request, size, redirect=True)

    def public(self, url, size, expected, retries=12):
        for attempt in range(retries):
            try:
                data = self.read(urllib.request.Request(url), size, redirect=(url != RAW))
                if len(data) == size and digest(data) == expected:
                    return
            except (OSError, RuntimeError, ValueError):
                pass
            if attempt + 1 < retries:
                time.sleep(min(15, 3 * (attempt + 1)))
        raise ValueError("O download público ainda não corresponde à versão aprovada")


def load_feed(gh, commit):
    tree = gh.api(f"git/trees/{commit}?recursive=1")
    require(not tree["truncated"], "Árvore da distribuição incompleta")
    entries = [entry for entry in tree["tree"] if entry["path"] == FEED]
    if not entries:
        return None, None
    entry, = entries
    require(entry["type"] == "blob" and entry["mode"] == "100644" and
            0 < entry["size"] <= MAX_JSON, "Manifesto anterior inválido")
    blob = gh.api("git/blobs/" + entry["sha"])
    require(blob["sha"] == entry["sha"] and blob["encoding"] == "base64", "Blob divergente")
    data = base64.b64decode(blob["content"])
    require(len(data) == entry["size"], "Tamanho incorreto do manifesto anterior")
    return entry["sha"], validate(decode(data))


def branch(gh, name):
    return gh.api("git/ref/heads/" + name)["object"]["sha"]


def check_channel(gh, sha, request):
    require(branch(gh, "main") == sha, "O commit autorizado em main mudou")
    manifest = request["manifest"]
    base = request["base"]
    prior_sha, prior = load_feed(gh, base)
    if prior is None:
        first = gh.api("releases/tags/android-v0.2.0-rc.1")
        require(first["immutable"] and not first["draft"] and any(
            a["name"] == filename("0.2.0-rc.1") and a["digest"] == "sha256:" + FIRST_APK
            for a in first["assets"]), "Beta inicial divergente")
    require(manifest["versionCode"] > (prior["versionCode"] if prior else FIRST_CODE),
            "O código da atualização não avançou")
    require(manifest["versionName"] != (prior["versionName"] if prior else "0.2.0-rc.1"),
            "Escolha uma nova tag para a atualização")
    current = branch(gh, "beta")
    current_sha, current_manifest = (prior_sha, prior) if current == base else load_feed(gh, current)
    # Um avanço exclusivo do Windows pode coexistir com esta promoção.
    require(current_sha == prior_sha or current_manifest == manifest,
            "A versão Android já mudou no canal. Reavalie a publicação")
    return prior_sha, current_manifest == manifest


def check_release(release, request, expected):
    m = request["manifest"]
    version = m["versionName"]
    require(release["id"] == request["releaseId"] and release["author"]["login"] == ACCOUNT
            and release["prerelease"] and release["tag_name"] == "android-v" + version
            and release["name"] == title(version) and release["target_commitish"] == request["base"]
            and body_hash(release["body"]) == request["bodySha256"], "Rascunho divergente")
    require(len(release["assets"]) == len(expected) and
            {a["name"] for a in release["assets"]} == set(expected), "Lista de anexos incorreta")
    for a in release["assets"]:
        size, sha = expected[a["name"]]
        require(type(a["id"]) is int and a["id"] > 0 and a["state"] == "uploaded" and
                a["size"] == size and a["digest"] == "sha256:" + sha, "Anexo alterado")


def publish(gh, sha, request):
    _, promoted = check_channel(gh, sha, request)
    m = request["manifest"]
    name = filename(m["versionName"])
    sums = checks(m["versionName"], m["sha256"])
    expected = {name: (m["size"], m["sha256"]), CHECKS: (len(sums), digest(sums))}
    path = "releases/" + str(request["releaseId"])
    release = gh.api(path)
    check_release(release, request, expected)
    require(not promoted or not release["draft"], "Manifesto já aponta para um rascunho")
    with TemporaryDirectory(prefix="das7-apk-") as folder:
        apk = Path(folder) / name
        for a in release["assets"]:
            data = gh.asset(a["id"], a["size"])
            require(len(data) == a["size"] and digest(data) == expected[a["name"]][1],
                    "Anexo recebido diverge do SHA-256")
            if a["name"] == name:
                apk.write_bytes(data)
        require(inspect_apk(apk) == (m["versionName"], m["versionCode"]),
                "O nome ou o código da versão no APK diverge")
    if release["draft"]:
        check_channel(gh, sha, request)
        latest = gh.api(path)
        check_release(latest, request, expected)
        require(latest["draft"] and not latest["immutable"], "O rascunho mudou")
        gh.api(path, "PATCH", {"draft": False, "prerelease": True, "make_latest": "false"})
    for _ in range(12):
        release = gh.api(path)
        if release["immutable"] and not release["draft"]:
            break
        time.sleep(5)
    check_release(release, request, expected)
    require(release["immutable"] and not release["draft"], "A publicação ainda não é imutável")
    for a in release["assets"]:
        address = m["url"].replace(name, a["name"])
        require(a["browser_download_url"] == address, "Endereço público inesperado")
        gh.public(address, *expected[a["name"]])

    prior_sha, promoted = check_channel(gh, sha, request)
    manifest = encode(m)
    if not promoted:
        # PUT de arquivo único exige o SHA anterior na edição e falha se o arquivo já existir na criação.
        change = {"message": "Atualizar a Beta Android para " + m["versionName"], "branch": "beta",
                  "author": IDENT, "committer": IDENT, "content": base64.b64encode(manifest).decode("ascii")}
        if prior_sha:
            change["sha"] = prior_sha
        gh.api("contents/" + FEED, "PUT", change)
    _, deployed = load_feed(gh, branch(gh, "beta"))
    require(deployed == m, "O manifesto ativo diverge da publicação")
    gh.public(RAW, len(manifest), digest(manifest), retries=30)


def main():
    env = os.environ
    require(env["GITHUB_ACTIONS"] == "true" and env["GITHUB_EVENT_NAME"] == "push" and
            env["GITHUB_REPOSITORY"] == REPO and env["GITHUB_REPOSITORY_ID"] == "1508130541"
            and env["GITHUB_REF"] == "refs/heads/main" and
            env["GITHUB_ACTOR"] == env["GITHUB_TRIGGERING_ACTOR"] == ACCOUNT,
            "Origem do workflow inválida")
    request = descriptor(Path(__file__).with_name("promotion.json").read_bytes())
    m = request["manifest"]
    if sys.argv[1:] == ["review"]:
        with open(env["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as output:
            print(f"## Das 7 Beta Android {m['versionName']} · código {m['versionCode']}\n",
                  f"\nCommit em main `{env['GITHUB_SHA']}`",
                  f"\nBase em beta `{request['base']}`",
                  f"\nRascunho {request['releaseId']} · {m['size']} bytes",
                  f"\nSHA-256 do APK `{m['sha256']}`",
                  f"\nAtualização {'obrigatória' if m['mandatory'] else 'opcional'}",
                  "\nRevise o descritor, o rascunho e o código do fluxo antes de aprovar a publicação.",
                  sep="\n", file=output)
    elif sys.argv[1:] == ["publish"]:
        publish(GitHub(env["GH_TOKEN"]), env["GITHUB_SHA"], request)
        print("APK, somas e manifesto Android verificados sem autenticação.")
    else:
        raise SystemExit("Use review ou publish")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, RuntimeError, KeyError, TypeError) as error:
        # Não propagar conteúdo de respostas privadas nem URLs temporárias nos logs.
        if type(error) in (ValueError, RuntimeError):
            raise SystemExit(str(error)) from None
        raise SystemExit("Falha ao ler ou conferir os arquivos da distribuição") from None
