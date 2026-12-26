"""Contrato público da Beta Android. Sem dependências externas ou chave privada."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import zipfile

REPO = "Sitr3n01/Das7"
FEED = "android/latest.json"
RAW = f"https://raw.githubusercontent.com/{REPO}/beta/{FEED}"
PACKAGE = "com.das7.lab.beta"
CERT = "3db50b774d8f7d217af8ee0570d9a39544b9aedbb8598911b068788ff5056c81"
FIRST_CODE = 16
MAX_SIZE = 157286400
MAX_JSON = 16384
VERSION = r"(?:0|[1-9][0-9]{0,4})(?:\.(?:0|[1-9][0-9]{0,4})){2}(?:-(?:rc|beta)\.[1-9][0-9]{0,4})?"
CHECKS = "SHA256SUMS.txt"


def require(ok, message):
    if not ok:
        raise ValueError(message)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def encode(obj):
    return (json.dumps(obj, ensure_ascii=False, indent=2) + "\n").encode("utf-8")


def decode(data):
    def unique(items):
        require(len(dict(items)) == len(items), "Campo JSON repetido")
        return dict(items)

    return json.loads(data.decode("utf-8"), object_pairs_hook=unique)


def body_hash(text):
    return digest(text.replace("\r\n", "\n").strip().encode("utf-8"))


def filename(version):
    return f"Das7-Beta-Android-{version}.apk"


def title(version):
    return f"Das 7 Beta para Android · {version} · APK para feedback"


def url(version):
    return f"https://github.com/{REPO}/releases/download/android-v{version}/{filename(version)}"


def checks(version, apk_hash):
    return f"{apk_hash}  {filename(version)}\n".encode("ascii")


def check_version(version, code):
    require(isinstance(version, str) and re.fullmatch(VERSION, version), "Versão Android inválida")
    require(type(code) is int and FIRST_CODE < code <= 2100000000, "Código da versão inválido")


def validate(manifest):
    fields = {"schema", "applicationId", "versionCode", "versionName", "url",
              "sha256", "size", "notes", "mandatory"}
    require(type(manifest) is dict and set(manifest) == fields, "Campos do manifesto inválidos")
    require(type(manifest["schema"]) is int and manifest["schema"] == 1 and
            manifest["applicationId"] == PACKAGE, "Canal Android inválido")
    check_version(manifest["versionName"], manifest["versionCode"])
    require(manifest["url"] == url(manifest["versionName"]), "Endereço do APK inválido")
    require(isinstance(manifest["sha256"], str) and re.fullmatch("[0-9a-f]{64}", manifest["sha256"]),
            "SHA-256 inválido")
    require(type(manifest["size"]) is int and 0 < manifest["size"] <= MAX_SIZE, "Tamanho inválido")
    notes = manifest["notes"]
    require(isinstance(notes, str) and notes.strip() == notes and 0 < len(notes.encode("utf-16-le")) <= 3000
            and not re.search(r"[\x00-\x09\x0b-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]", notes),
            "Revise as notas da versão")
    require(type(manifest["mandatory"]) is bool and len(encode(manifest)) <= MAX_JSON,
            "Política ou tamanho do manifesto inválido")
    return manifest


def descriptor(data):
    require(len(data) <= 2 * MAX_JSON, "Descritor muito grande")
    obj = decode(data)
    require(type(obj) is dict and set(obj) == {"releaseId", "base", "bodySha256", "manifest"},
            "Campos do descritor inválidos")
    require(type(obj["releaseId"]) is int and obj["releaseId"] > 0, "ID inválido")
    require(re.fullmatch("[0-9a-f]{40}", obj["base"]) and re.fullmatch("[0-9a-f]{64}", obj["bodySha256"]),
            "Referência ou resumo da página inválido")
    validate(obj["manifest"])
    return obj


def verify_metadata(signature, info):
    fingerprints = re.findall(r"^Signer #[0-9]+ certificate SHA-256 digest: ([0-9a-fA-F]+)$",
                              signature, re.MULTILINE)
    require("Number of signers: 1" in signature.splitlines() and fingerprints == [CERT] and
            "Verified using v3 scheme (APK Signature Scheme v3): true" in signature.splitlines(),
            "Assinatura do APK diferente da Beta Android")
    package = re.search(r"^package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'",
                        info, re.MULTILINE)
    require(package and package[1] == PACKAGE and "application-debuggable" not in info,
            "Identidade ou modo de compilação incorreto")
    require("minSdkVersion:'29'" in info and "targetSdkVersion:'36'" in info
            and "native-code: 'arm64-v8a' 'x86_64'" in info, "SDK ou arquiteturas diferentes da Beta")
    for permission in ("REQUEST_INSTALL_PACKAGES", "UPDATE_PACKAGES_WITHOUT_USER_ACTION"):
        require(f"uses-permission: name='android.permission.{permission}'" in info,
                "Falta permissão do atualizador")
    version, code = package[3], int(package[2])
    check_version(version, code)
    return version, code


def verify_endpoints(apk):
    expected = {b"https://srv1735410.hstgr.cloud:8443", RAW.encode("ascii")}
    with zipfile.ZipFile(apk) as archive:
        require(len(archive.namelist()) == len(set(archive.namelist())), "Entradas repetidas no APK")
        budget = 256 * 1024 * 1024
        for entry in archive.infolist():
            if re.fullmatch(r"classes\d*\.dex", entry.filename):
                budget -= entry.file_size
                require(budget >= 0, "DEX grande demais")
                data = archive.read(entry)
                require(not any(u in data for u in (b"http://127.0.0.1:13789", b"http://127.0.0.1:3789")),
                        "Origem de laboratório no APK")
                expected = {u for u in expected if u not in data}
    require(not expected, "Origem do servidor ou do atualizador ausente no APK")


def inspect_apk(apk):
    require(apk.is_file() and not apk.is_symlink() and 0 < apk.stat().st_size <= MAX_SIZE,
            "APK ausente ou com tamanho inválido")
    tools = Path(os.environ["ANDROID_HOME"]) / "build-tools" / "36.0.0"
    suffix = ".exe" if os.name == "nt" else ""
    java = Path(os.environ["JAVA_HOME"]) / "bin" / ("java" + suffix)
    # Impede que os utilitários recebam o token do Actions e que seus dados virem comandos de log.
    env = {k: os.environ[k] for k in ("PATH", "HOME", "JAVA_HOME", "TEMP", "TMP", "SYSTEMROOT")
           if k in os.environ}
    env["LC_ALL"] = "C"

    def run(*args):
        result = subprocess.run([*args, apk.resolve()], env=env, capture_output=True, timeout=90)
        require(result.returncode == 0, f"Falha na conferência do APK com {Path(args[0]).name}")
        return result.stdout.decode("utf-8", errors="replace").replace("\r\n", "\n")

    signature = run(java, "-jar", tools / "lib" / "apksigner.jar", "verify", "--verbose", "--print-certs")
    run(tools / ("zipalign" + suffix), "-c", "-P", "16", "4")
    info = run(tools / ("aapt2" + suffix), "dump", "badging")
    version, code = verify_metadata(signature, info)
    verify_endpoints(apk)
    return version, code
