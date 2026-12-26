import assert from 'node:assert/strict'
import {readFileSync,existsSync,appendFileSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {name,version,repo,url,base,expected,notesDigest,textDigest,normalized,verifyCandidate,verifySignature} from './verify.mjs'

const header = ['## Das 7 Beta '+version,'','Instalador aprovado · `'+expected+'`','']
function template(file,digest) {
  const body=normalized(readFileSync(new URL(file,import.meta.url),'utf8'))
  assert.equal(textDigest(body),digest,'Texto divergente em '+file)
  return body
}
export const notes=template('changes.txt',notesDigest)
export const previousText=template('previous.md','8cac58c545d09a0fda4adbad7afbfe890f2ce8a97922b1904d043f1c5e404a4f')
export const pages={
  'README.md':template('page-en.md','b02e0178f6643491160e4e577f448809003f9825dd9e06eabd0b7f5acf217ef9')+'\n',
  'README.pt-BR.md':template('page-pt.md','8b938f61013e08085bec64907adf5377b2c9d9212a8bf2158c39df8934f7a336')+'\n'
}
assert.ok(notes.startsWith('Atualização obrigatória') && notes.length<=500)
const path=new URL(name(version)+'.sig',import.meta.url)
export const signature=existsSync(path)?readFileSync(path,'utf8').trim():null
if(signature!==null) verifyCandidate(signature)

export async function download(address,check,retries=4){
  assert.ok(address.startsWith('https://github.com/'+repo+'/releases/download/') ||
    address.startsWith('https://raw.githubusercontent.com/'+repo+'/'))
  for(let i=0;;i++){
    try{
      const res=await fetch(address,{signal:AbortSignal.timeout(45000),cache:'no-store'})
      assert.ok(res.ok,'HTTP '+res.status+' em '+address)
      const b=Buffer.from(await res.arrayBuffer())
      check(b)
      return b
    }catch(e){
      if(i+1>=retries)throw e
      await wait(Math.min(15000,3000*(i+1)))
    }
  }
}

export async function checkPrior(){
  const old='0.1.22'
  const raw=await download('https://raw.githubusercontent.com/'+repo+'/'+base+'/latest.json',b=>assert.equal(JSON.parse(b).version,old))
  const platform=JSON.parse(raw).platforms['windows-x86_64']
  assert.equal(platform.url,url(old))
  await download(url(old),b=>verifySignature(b,old,platform.signature))
  console.log('A chave pública da Beta validou o instalador original da 0.1.22.')
}

if(process.argv[2]==='check'){
  await checkPrior()
  const ready=signature!==null
  const status=ready?'Assinatura da Beta confirmada. A próxima etapa exige aprovação de produção.':
    'Aguardando a assinatura da Beta 0.1.23. A versão pública e o canal permanecem inalterados.'
  console.log(status)
  if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,'ready='+ready+'\n')
  if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,[...header,status,''].join('\n'))
}
