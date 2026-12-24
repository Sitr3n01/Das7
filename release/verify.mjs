// Public distribution checks for the tested Windows installer. No signing key or app source.
import assert from 'node:assert/strict'
import {createHash,createPublicKey,verify} from 'node:crypto'

export const repo = 'Sitr3n01/Das7'
export const version = '0.1.22'
export const base = 'c2d7c027f261d10e380bed9b19cfd62cb9406b87'
export const releaseId = 495696421
export const previousId = 495427988
export const sha = bytes => createHash('sha256').update(bytes).digest('hex')
export const name = v => 'Das7-'+v+'-Instalador-x64.exe'
export const url = v => 'https://github.com/'+repo+'/releases/download/v'+v+'-beta/'+name(v)
export const expected = '36af9c76ec73011efef5b5795a85e1455c7f48316957c5c1c607df4f9a06d27d'
export const prior = '8e6b86628fb00d807424172e11c2857132463621e9d6ccae901cf0249dbdf2b6'
export const normalized = s => s.replaceAll('\r','').trim()
export const textDigest = s => sha(normalized(s))
export const notesDigest = '95c24038705f2d8b331c4f656ccff676ea17830561acc8290215c053cb54c61b'
export const bodyDigest = '59169c1a9b0283e2a33a3c2d830aada42c908db7b9c948617d0179b9c97b7add'
export const oldDigest = '8840da347d9c0e6d382a53d934ac556e68c0ec77385e9a171d1d8aa056ab9452'
export const files = [name(version),name(version)+'.sig','latest.json','SHA256SUMS.txt']
const publicPacket = Buffer.from('RWRoaiFpxcsETpRXGmLv75nTBt1FhOXGBu7nc/96gTQj1ESj1cXlRCgQ','base64')
const publicKey = createPublicKey({format:'jwk',key:{kty:'OKP',crv:'Ed25519',x:publicPacket.subarray(10).toString('base64url')}})

export function verifySignature(file, v, signature) {
  assert.equal(sha(file),v===version?expected:prior,'O instalador diverge da versão aprovada')
  assert.ok(v===version||v==='0.1.21')
  verifyDigest(createHash('blake2b512').update(file).digest(),v,signature)
}

export function verifyCandidate(signature) {
  const testedDigest=Buffer.from('08d0447a22b62fac86b1d4ed194f8382a23ef9e170c62003621a7c926b6f523ade9719ee0e02bf5d2485939612d45246b33ad501df8806f1efcf55f0fcd45f97','hex')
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
  assert.equal(draft.name,'Das 7 Beta 0.1.22 · Atualização obrigatória · Windows x64')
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
