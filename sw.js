const prefix='jornada-'+self.registration.scope+'-', version=prefix+'pages-1.6';
const resources=['index.html','estudo.css','headings.js','studies.js','introductions.js','titles.js','ourFather.js','guide.js','estudo.js',...["livros/1CH.webp", "livros/1CO.webp", "livros/1JN.webp", "livros/1KI.webp", "livros/1PE.webp", "livros/1SA.webp", "livros/1TH.webp", "livros/1TI.webp", "livros/2CH.webp", "livros/2CO.webp", "livros/2JN.webp", "livros/2KI.webp", "livros/2PE.webp", "livros/2SA.webp", "livros/2TH.webp", "livros/2TI.webp", "livros/3JN.webp", "livros/ACT.webp", "livros/AMO.webp", "livros/COL.webp", "livros/DAN.webp", "livros/DEU.webp", "livros/ECC.webp", "livros/EPH.webp", "livros/EST.webp", "livros/EXO.webp", "livros/EZK.webp", "livros/EZR.webp", "livros/GAL.webp", "livros/GEN.webp", "livros/HAB.webp", "livros/HAG.webp", "livros/HEB.webp", "livros/HOS.webp", "livros/ISA.webp", "livros/JAS.webp", "livros/JDG.webp", "livros/JER.webp", "livros/JHN.webp", "livros/JOB.webp", "livros/JOL.webp", "livros/JON.webp", "livros/JOS.webp", "livros/JUD.webp", "livros/LAM.webp", "livros/LEV.webp", "livros/LUK.webp", "livros/MAL.webp", "livros/MAT.webp", "livros/MIC.webp", "livros/MRK.webp", "livros/NAM.webp", "livros/NEH.webp", "livros/NUM.webp", "livros/OBA.webp", "livros/PHM.webp", "livros/PHP.webp", "livros/PRO.webp", "livros/PSA.webp", "livros/REV.webp", "livros/ROM.webp", "livros/RUT.webp", "livros/SNG.webp", "livros/TIT.webp", "livros/ZEC.webp", "livros/ZEP.webp"],'app.js','editorial.js','dados.js','retratos.js','manifest.webmanifest','icone.svg','icon-192.png','icon-512.png'].map(x=>new URL(x,self.registration.scope).href);
const photos=resources.filter(x=>x.includes('/livros/'));
resources.push(...photos.map(x=>x.replace('/livros/','/mini/')));
const shell=resources.filter(x=>!x.includes('/livros/')&&!x.includes('/mini/'));
async function refresh(cache,url){
 const r=await fetch(url+'?ed=16',{cache:'reload'});
 if(!r.ok)throw Error('Falha na atualização');
 await cache.put(url,r);
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await Promise.all(shell.map(url=>refresh(c,url)));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let task;
async function cacheImages(){
 const c=await caches.open(version);
 const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version);
 const queue=resources.filter(x=>!shell.includes(x)).reverse();
 await Promise.all(Array.from({length:4},async()=>{
  while(queue.length){
   const url=queue.pop();
   try{
    const hit=await caches.match(url);
    if(hit)await c.put(url,hit);else await refresh(c,url);
   }catch{}
  }
 }));
 for(const k of old)await caches.delete(k);
}
self.addEventListener('message',e=>{if(e.data==='prefetch')e.waitUntil(task??=cacheImages().finally(()=>task=null))});
self.addEventListener('message',e=>{if(e.data==='edition'&&e.ports[0])e.ports[0].postMessage('1.6')});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 let u=new URL(e.request.url);u.search='';u.hash='';
 const url=u.href===self.registration.scope?resources[0]:u.href;
 if(!resources.includes(url))return;
 e.respondWith((async()=>{
  const c=await caches.open(version),hit=await c.match(url);
  if(hit)return hit;
  const r=await fetch(e.request);
  if(r.ok)await c.put(url,r.clone()).catch(()=>{});
  return r
 })())
});
