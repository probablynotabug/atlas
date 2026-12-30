#!/usr/bin/env node
// AS-IS parity between the published, final withdraw-route experiment and Atlas.
// Read-only: no production requests beyond GET, no payments.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
const OLD='https://rrpdsgn111126.github.io/wallet-ui-prototypes/';
const NEW='https://probablynotabug.github.io/atlas/';
const out='tests/artifacts/atlas-parity';
fs.mkdirSync(out,{recursive:true});
const cases=[
 ['home','preview/withdraw-route/transfi-remittance/','transfi-remittance/'],
 ['usdt','preview/withdraw-route/transfi-remittance/?experiment=withdraw&mode=usdt','transfi-remittance/?experiment=withdraw&mode=usdt'],
 ['usdc','preview/withdraw-route/transfi-remittance/?experiment=withdraw&mode=usdc','transfi-remittance/?experiment=withdraw&mode=usdc'],
 ['altvu','preview/withdraw-route/transfi-remittance/?experiment=withdraw&mode=altvu','transfi-remittance/?experiment=withdraw&mode=altvu'],
 ['sepa','preview/withdraw-route/transfi-remittance/legacy.html?flow=out&rail=SEPA','transfi-remittance/legacy.html?flow=out&rail=SEPA'],
 ['swift','preview/withdraw-route/transfi-remittance/legacy.html?flow=out&rail=SWIFT','transfi-remittance/legacy.html?flow=out&rail=SWIFT'],
 ['kit','preview/design-system/ui-kit/','ui-kit/'],
 ['kit-experiments','preview/design-system/ui-kit/#g-experiments','ui-kit/#g-experiments']
];
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
const results=[];
async function shot(source,url,width,dark,name){
 const page=await browser.newPage({viewport:{width,height:932},deviceScaleFactor:1,reducedMotion:'reduce',colorScheme:dark?'dark':'light'});
 const errors=[],failed=[],thirdParty=[];
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('response',res=>{if(res.status()>=400 && res.url().startsWith(source))failed.push(res.status()+' '+res.url())});
 page.on('request',req=>{if(source===NEW&&req.url().includes('rrpdsgn111126.github.io/wallet-ui-prototypes'))thirdParty.push(req.url())});
 try{
  const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
  if(response?.status()!==200)throw new Error('HTTP '+response?.status()+' '+url);
  if(source===NEW&&name!=='kit'&&name!=='kit-experiments'){
   const current=await page.locator('link#exp-canonical-design-system').getAttribute('href').catch(()=>null);
   if(name==='home'||name==='usdt'||name==='usdc'||name==='altvu'){
    if(!current?.startsWith('../css/'))throw new Error('Pages is stale or canonical CSS is not local: '+current);
   }
  }
  if(dark)await page.evaluate(()=>document.documentElement.classList.add('dark'));
  if(name==='kit-experiments')await page.locator('#g-experiments').scrollIntoViewIfNeeded({timeout:12000});
  if(name==='usdt'||name==='usdc'||name==='altvu') await page.locator('#v-exp-route').waitFor({state:'visible',timeout:16000});
  await page.evaluate(async()=>{await document.fonts.ready});
  await page.waitForTimeout(650);
  const file=path.join(out,name+'-'+width+'-'+(dark?'dark':'light')+'-'+(source===OLD?'old':'atlas')+'.png');
  await page.screenshot({path:file,animations:'disabled',timeout:20000});
  if(source===NEW && (errors.length||failed.some(item=>/^4[0-9]{2} /.test(item))||thirdParty.length))throw new Error(JSON.stringify({errors,failed,thirdParty}));
  return{file,errors,failed,thirdParty};
 }finally{await page.close()}
}
try{
 for(const [name,oldPath,newPath] of cases){
  for(const width of [390,430,1440]){
   for(const dark of [false,true]){
    const row={name,width,theme:dark?'dark':'light'};
    try{
     const old=await shot(OLD,new URL(oldPath,OLD).href,width,dark,name);
     const latest=await shot(NEW,new URL(newPath,NEW).href,width,dark,name);
     const p=PNG.sync.read(fs.readFileSync(old.file)),q=PNG.sync.read(fs.readFileSync(latest.file));
     if(p.width!==q.width||p.height!==q.height)throw new Error('Image size mismatch '+p.width+'x'+p.height+' vs '+q.width+'x'+q.height);
     const diff=new PNG({width:p.width,height:p.height});
     row.pixels=pixelmatch(p.data,q.data,diff.data,p.width,p.height,{threshold:.12,includeAA:false});
     row.ratio=row.pixels/(p.width*p.height);
     fs.writeFileSync(path.join(out,name+'-'+width+'-'+row.theme+'-diff.png'),PNG.sync.write(diff));
     row.ok=row.ratio<=.02;
    }catch(e){row.ok=false;row.error=String(e)}
    results.push(row);console.log(JSON.stringify(row));
   }
  }
 }
}finally{await browser.close();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2))}
const failures=results.filter(r=>!r.ok);
if(failures.length){console.error('AS_IS_PARITY_FAILURE',failures.length,'/',results.length);process.exitCode=1}
else console.log('AS_IS_PARITY_OK',results.length,'cases');
