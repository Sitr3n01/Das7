// Public distribution checks for the tested Windows installer. No signing key or app source.
import assert from 'node:assert/strict'
import {createHash,createPublicKey,verify} from 'node:crypto'

export const repo = 'Sitr3n01/Das7'
export const version = '0.1.23'
export const base = '1414451b1d9f0ade4e0fc6f0545dccdcb2d5719f'
export const releaseId = 498809505
export const previousId = 495696421
export const sha = bytes => createHash('sha256').update(bytes).digest('hex')
export const name = v => 'Das7-'+v+'-Instalador-x64.exe'
export const url = v => 'https://github.com/'+repo+'/releases/download/v'+v+'-beta/'+name(v)
export const expected = '55e33af2d49b3beae4f1ded7c6a733ebd043dd6da6303a7cb0f70474830ef92e'
export const prior = '36af9c76ec73011efef5b5795a85e1455c7f48316957c5c1c607df4f9a06d27d'
export const normalized = s => s.replaceAll('\r','').trim()
export const textDigest = s => sha(normalized(s))
export const notesDigest = 'e66a615784322352c901732051a2f4e2bd753daaf8c84641cbf630aeda6da712'
export const bodyDigest = 'b8e6d043600f47d9be18dda1339daba7916ca5b691702af0d7b71da856d9523e'
export const oldDigest = '59169c1a9b0283e2a33a3c2d830aada42c908db7b9c948617d0179b9c97b7add'
export const files = [name(version),name(version)+'.sig','latest.json','SHA256SUMS.txt']
const publicPacket = Buffer.from('RWRoaiFpxcsETpRXGmLv75nTBt1FhOXGBu7nc/96gTQj1ESj1cXlRCgQ','base64')
const publicKey = createPublicKey({format:'jwk',key:{kty:'OKP',crv:'Ed25519',x:publicPacket.subarray(10).toString('base64url')}})

export function verifySignature(file, v, signature) {
  assert.equal(sha(file),v===version?expected:prior,'O instalador diverge da versão aprovada')
  assert.ok(v===version||v==='0.1.22')
  verifyDigest(createHash('blake2b512').update(file).digest(),v,signature)
}

export function verifyCandidate(signature) {
  const testedDigest=Buffer.from('5d1f1ea962ad0f4695f8062319c75ed536ec8f3317ade48c084a4ac0e4e9a9bf8c081a63f71ad9af5af4613f6be7b95102bf2f78866ab3e4f0fc799cf135a9aa','hex')
  verifyDigest(testedDigest,version,signature)
}

function verifyDigest(digest,v,signature) {
  assert.match(signature,/^[A-Za-z0-9+/]+={0,2}$/)
  const lines = Buffer.from(signature,'base64').toString('utf8').trim().split(/\r?\n/)
  assert.equal(lines.length,4)
  const [note,encoded,comment,global] = lines
  assert.ok(note.startsWith('untrusted comment: ') && comment.startsWith('trusted comment: '))
  const packet = Buffer.from(encoded,'base64')
  assert.equal(packet.length,74)
  assert.equal(packet.toString('ascii',0,2),'ED')
  assert.ok(packet.subarray(2,10).equals(publicPacket.subarray(2,10)),'A chave não corresponde à Beta')
  const trusted = comment.slice('trusted comment: '.length)
  assert.deepEqual(trusted.split('\t').filter(x=>x.startsWith('version:')),['version:'+v])
  const sig=packet.subarray(10)
  assert.ok(verify(null,digest,publicKey,sig),'Assinatura inválida')
  assert.ok(verify(null,Buffer.concat([sig,Buffer.from(trusted)]),publicKey,Buffer.from(global,'base64')),'Versão não autenticada')
}

export function verifyDraft(draft) {
  assert.equal(draft.id,releaseId)
  assert.equal(draft.tag_name,'v'+version+'-beta')
  assert.equal(draft.name,'Das 7 Beta 0.1.23 · Atualização obrigatória · Windows x64')
  assert.equal(draft.target_commitish,base)
  assert.equal(draft.prerelease,true)
  assert.equal(textDigest(draft.body),bodyDigest)
  assert.equal(draft.assets.find(a=>a.name===files[0])?.digest,'sha256:'+expected)
  assert.ok(draft.assets.every(a=>files.includes(a.name)&&a.state==='uploaded'))
}

export function verifyAll(assets) {
  const [exe,sig,manifest,sums] = files.map(f=>assets[f])
  assert.deepEqual(Object.keys(assets).sort(),[...files].sort())
  const signature=sig.toString('utf8').trim()
  verifySignature(exe,version,signature)
  const m=JSON.parse(manifest)
  assert.equal(textDigest(m.notes),notesDigest)
  assert.ok(m.notes.length<=500 && m.notes.startsWith('Atualização obrigatória'))
  assert.ok(Number.isFinite(Date.parse(m.pub_date)))
  assert.deepEqual(m,{version,notes:m.notes,mandatory:true,pub_date:m.pub_date,
    platforms:{'windows-x86_64':{url:url(version),signature}}})
  assert.equal(sums.toString('utf8'),files.slice(0,3).map(f=>sha(assets[f])+'  '+f+'\n').join(''))
}
