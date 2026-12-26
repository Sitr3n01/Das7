import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
import {repo,releaseId,previousId,base,version,files,sha,textDigest,oldDigest,url,normalized,verifyAll,verifyDraft,verifySignature} from './verify.mjs'
import {signature,checkPrior,pages,notes,previousText,download} from './preflight.mjs'

const api='https://api.github.com/repos/'+repo+'/'
const upload='https://uploads.github.com/repos/'+repo+'/releases/'+releaseId+'/assets?name='
const previousTitle='Versão antiga 0.1.22 · Baixe o Das 7 Beta 0.1.23 no link abaixo'
const raw='https://raw.githubusercontent.com/'+repo+'/'
const account='Sitr3n01'
const ident={name:account,email:'211747357+Sitr3n01@users.noreply.github.com'}

async function request(path,method='GET',payload,mode='json'){
  const binary=mode==='asset'
  const address=mode==='upload'?upload+encodeURIComponent(path):api+path
  const headers={Authorization:'Bearer '+process.env.GH_TOKEN,Accept:binary?'application/octet-stream':'application/vnd.github+json'}
  if(payload)headers['Content-Type']=mode==='upload'?'application/octet-stream':'application/json'
  const res=await fetch(address,{headers,method,redirect:binary?'manual':'error',
    body:payload&&(mode==='upload'?payload:JSON.stringify(payload)),signal:AbortSignal.timeout(60000)})
  if(binary && res.status===302){
    const to=new URL(res.headers.get('location'))
    assert.equal(to.protocol,'https:')
    assert.ok(to.hostname.endsWith('.githubusercontent.com'))
    const data=await fetch(to,{signal:AbortSignal.timeout(60000),redirect:'error'})
    assert.ok(data.ok,'Download do anexo recusado')
    return Buffer.from(await data.arrayBuffer())
  }
  assert.ok(res.ok,method+' '+path+' retornou HTTP '+res.status)
  return binary?Buffer.from(await res.arrayBuffer()):res.json()
}
const branch=async ref=>(await request('git/ref/heads/'+ref)).object.sha
const previous=()=>request('releases/'+previousId)
const release=()=>request('releases/'+releaseId)
function checkOld(old) {
  assert.equal(old.tag_name,'v0.1.22-beta')
  assert.ok(old.immutable && !old.draft)
  const original=old.name==='Das 7 Beta 0.1.22 · Atualização obrigatória · Windows x64' && textDigest(old.body)===oldDigest
  const updated=old.name===previousTitle && normalized(old.body)===previousText
  assert.ok(original||updated,'A página antiga mudou durante a preparação')
  return updated
}
async function attachments(r) {
  verifyDraft(r)
  const assets={}
  for(const item of r.assets){
    assert.ok(Number.isSafeInteger(item.id) && item.size>0 && item.size<=9952170)
    const bytes=await request('releases/assets/'+item.id,'GET',null,'asset')
    assert.equal('sha256:'+sha(bytes),item.digest)
    assets[item.name]=bytes
  }
  return assets
}
export function complete(assets,sig,when){
  const [exe,sidecar,manifest,checks]=files
  verifySignature(assets[exe],version,sig)
  const result={[exe]:assets[exe],[sidecar]:assets[sidecar]??Buffer.from(sig)}
  assert.equal(result[sidecar].toString().trim(),sig)
  const pub_date=assets[manifest]?JSON.parse(assets[manifest]).pub_date:when
  assert.equal(new Date(pub_date).toISOString(),pub_date)
  result[manifest]=Buffer.from(JSON.stringify({version,notes,mandatory:true,pub_date,
    platforms:{'windows-x86_64':{url:url(version),signature:sig}}},null,2)+'\n')
  result[checks]=Buffer.from(files.slice(0,3).map(f=>sha(result[f])+'  '+f+'\n').join(''))
  for(const f of Object.keys(assets))assert.ok(assets[f].equals(result[f]),'Anexo divergente em '+f)
  verifyAll(result)
  return result
}
async function promoteFeed(manifest){
  const desired={...pages,'latest.json':manifest.toString('utf8')}
  const head=await branch('beta')
  if(head===base){
    const tree=await request('git/trees','POST',{base_tree:(await request('git/commits/'+base)).tree.sha,
      tree:Object.entries(desired).map(([path,content])=>({path,mode:'100644',type:'blob',content}))})
    const commit=await request('git/commits','POST',{parents:[base],tree:tree.sha,author:ident,committer:ident,
      message:'Disponibilizar o Das 7 Beta 0.1.23 e o resumo da atualização obrigatória'})
    assert.equal(await branch('beta'),base)
    await request('git/refs/heads/beta','PATCH',{sha:commit.sha,force:false})
  }
  const actual=await branch('beta')
  for(const [name,body] of Object.entries(desired)){
    await download(raw+actual+'/'+name,b=>assert.equal(sha(b),sha(body)),8)
  }
  await download(raw+'beta/latest.json',b=>assert.equal(sha(b),sha(manifest)),30)
  console.log('Canal Beta e páginas públicas verificados em '+actual)
}
export async function publish(){
  const env=process.env
  assert.ok(signature,'Falta a assinatura da Beta')
  assert.equal(env.GITHUB_ACTIONS,'true')
  assert.equal(env.GITHUB_REPOSITORY,repo)
  assert.equal(env.GITHUB_REF,'refs/heads/main')
  assert.equal(env.GITHUB_EVENT_NAME,'push')
  assert.equal(env.GITHUB_ACTOR,account)
  assert.equal(env.GITHUB_TRIGGERING_ACTOR,account)
  assert.ok(env.GH_TOKEN)
  assert.equal(await branch('main'),env.GITHUB_SHA)
  await checkPrior()
  checkOld(await previous())
  let r=await release()
  if(r.draft)assert.equal(await branch('beta'),base)
  const existing=await attachments(r)
  const checked=complete(existing,signature,new Date().toISOString())
  if(r.draft){
    for(const f of files)if(!existing[f]){
      const uploaded=await request(f,'POST',checked[f],'upload')
      assert.equal(uploaded.digest,'sha256:'+sha(checked[f]))
    }
    r=await release()
    assert.ok(r.draft && !r.immutable)
    const actual=await attachments(r)
    verifyAll(actual)
    for(const f of files)assert.ok(actual[f].equals(checked[f]))
    assert.equal(await branch('main'),env.GITHUB_SHA)
    assert.equal(await branch('beta'),base)
    checkOld(await previous())
    await request('releases/'+releaseId,'PATCH',{draft:false,prerelease:true,make_latest:'false'})
  }
  for(let n=0;n<12;n++){
    r=await release()
    if(!r.draft && r.immutable)break
    await wait(5000)
  }
  verifyDraft(r)
  assert.ok(r.immutable && !r.draft && r.assets.length===4)
  for(const f of files){
    const item=r.assets.find(a=>a.name===f)
    const address=url(version).replace(files[0],f)
    assert.equal(item.browser_download_url,address)
    await download(address,b=>assert.ok(b.equals(checked[f])),12)
  }
  console.log('Os quatro arquivos públicos conferem.')
  await promoteFeed(checked['latest.json'])
  if(!checkOld(await previous())){
    await request('releases/'+previousId,'PATCH',{name:previousTitle,body:previousText})
  }
  assert.ok(checkOld(await previous()))
  console.log('Página antiga verificada. Os anexos da versão anterior foram preservados.')
}
if(process.argv[2]==='publish')await publish()
