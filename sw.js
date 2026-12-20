const prefix='jornada-'+self.registration.scope+'-', version=prefix+'pages-1.8.1-move1';
const resources=['index.html','apoio.css','apoio.js','apoio.webp','acervo.js','biblioteca.js','biblioteca.css','consulta.js','harpa.js','estudo.css','headings.js','studies.js','introductions.js','titles.js','ourFather.js','guide.js','estudo.js',...["livros/1CH.webp", "livros/1CO.webp", "livros/1JN.webp", "livros/1KI.webp", "livros/1PE.webp", "livros/1SA.webp", "livros/1TH.webp", "livros/1TI.webp", "livros/2CH.webp", "livros/2CO.webp", "livros/2JN.webp", "livros/2KI.webp", "livros/2PE.webp", "livros/2SA.webp", "livros/2TH.webp", "livros/2TI.webp", "livros/3JN.webp", "livros/ACT.webp", "livros/AMO.webp", "livros/COL.webp", "livros/DAN.webp", "livros/DEU.webp", "livros/ECC.webp", "livros/EPH.webp", "livros/EST.webp", "livros/EXO.webp", "livros/EZK.webp", "livros/EZR.webp", "livros/GAL.webp", "livros/GEN.webp", "livros/HAB.webp", "livros/HAG.webp", "livros/HEB.webp", "livros/HOS.webp", "livros/ISA.webp", "livros/JAS.webp", "livros/JDG.webp", "livros/JER.webp", "livros/JHN.webp", "livros/JOB.webp", "livros/JOL.webp", "livros/JON.webp", "livros/JOS.webp", "livros/JUD.webp", "livros/LAM.webp", "livros/LEV.webp", "livros/LUK.webp", "livros/MAL.webp", "livros/MAT.webp", "livros/MIC.webp", "livros/MRK.webp", "livros/NAM.webp", "livros/NEH.webp", "livros/NUM.webp", "livros/OBA.webp", "livros/PHM.webp", "livros/PHP.webp", "livros/PRO.webp", "livros/PSA.webp", "livros/REV.webp", "livros/ROM.webp", "livros/RUT.webp", "livros/SNG.webp", "livros/TIT.webp", "livros/ZEC.webp", "livros/ZEP.webp"],'app.js','editorial.js','dados.js','retratos.js','manifest.webmanifest','icone.svg','icon-192.png','icon-512.png'].map(x=>new URL(x,self.registration.scope).href);
const photos=resources.filter(x=>x.includes('/livros/'));
resources.push(...photos.map(x=>x.replace('/livros/','/mini/')));
const shell=resources.filter(x=>!x.includes('/livros/')&&!x.includes('/mini/'));
const library=['acervo/c0.jpg', 'acervo/c1.jpg', 'acervo/c10.jpg', 'acervo/c11.jpg', 'acervo/c12.jpg', 'acervo/c13.jpg', 'acervo/c14.jpg', 'acervo/c15.jpg', 'acervo/c16.jpg', 'acervo/c17.jpg', 'acervo/c18.jpg', 'acervo/c19.jpg', 'acervo/c2.jpg', 'acervo/c20.jpg', 'acervo/c21.jpg', 'acervo/c22.jpg', 'acervo/c23.jpg', 'acervo/c24.jpg', 'acervo/c25.jpg', 'acervo/c26.jpg', 'acervo/c27.jpg', 'acervo/c28.jpg', 'acervo/c29.jpg', 'acervo/c3.jpg', 'acervo/c30.jpg', 'acervo/c31.jpg', 'acervo/c32.jpg', 'acervo/c33.jpg', 'acervo/c34.jpg', 'acervo/c35.jpg', 'acervo/c36.jpg', 'acervo/c37.jpg', 'acervo/c38.jpg', 'acervo/c39.jpg', 'acervo/c4.jpg', 'acervo/c40.jpg', 'acervo/c41.jpg', 'acervo/c42.jpg', 'acervo/c43.jpg', 'acervo/c44.jpg', 'acervo/c45.jpg', 'acervo/c46.jpg', 'acervo/c47.jpg', 'acervo/c48.jpg', 'acervo/c49.jpg', 'acervo/c5.jpg', 'acervo/c50.jpg', 'acervo/c51.jpg', 'acervo/c52.jpg', 'acervo/c53.jpg', 'acervo/c54.jpg', 'acervo/c55.jpg', 'acervo/c56.jpg', 'acervo/c57.jpg', 'acervo/c58.jpg', 'acervo/c59.jpg', 'acervo/c6.jpg', 'acervo/c60.jpg', 'acervo/c61.jpg', 'acervo/c62.jpg', 'acervo/c63.jpg', 'acervo/c64.jpg', 'acervo/c65.jpg', 'acervo/c66.jpg', 'acervo/c67.jpg', 'acervo/c68.jpg', 'acervo/c69.jpg', 'acervo/c7.jpg', 'acervo/c8.jpg', 'acervo/c9.jpg', 'acervo/m0-1.jpg', 'acervo/m0-2.jpg', 'acervo/m1-1.jpg', 'acervo/m1-2.jpg', 'acervo/m11-1.jpg', 'acervo/m11-2.jpg', 'acervo/m12-1.jpg', 'acervo/m12-2.jpg', 'acervo/m13-1.jpg', 'acervo/m13-2.jpg', 'acervo/m14-1.jpg', 'acervo/m14-2.jpg', 'acervo/m2-1.jpg', 'acervo/m2-2.jpg', 'acervo/m3-1.jpg', 'acervo/m3-2.jpg', 'acervo/m4-1.jpg', 'acervo/m4-2.jpg', 'acervo/m5-1.jpg', 'acervo/m5-2.jpg', 'acervo/m6-1.jpg', 'acervo/m6-2.jpg', 'acervo/m7-1.jpg', 'acervo/m7-2.jpg', 'acervo/m8-1.jpg', 'acervo/m8-2.jpg', 'acervo/m9-1.jpg', 'acervo/m9-2.jpg', 'acervo/p1.jpg', 'acervo/p10.jpg', 'acervo/p11.jpg', 'acervo/p12.jpg', 'acervo/p13.jpg', 'acervo/p14.jpg', 'acervo/p15.jpg', 'acervo/p16.jpg', 'acervo/p17.jpg', 'acervo/p19.jpg', 'acervo/p2.jpg', 'acervo/p20.jpg', 'acervo/p21.jpg', 'acervo/p22.jpg', 'acervo/p24.jpg', 'acervo/p25.jpg', 'acervo/p26.jpg', 'acervo/p27.jpg', 'acervo/p28.jpg', 'acervo/p29.jpg', 'acervo/p3.jpg', 'acervo/p30.jpg', 'acervo/p31.jpg', 'acervo/p32.jpg', 'acervo/p33.jpg', 'acervo/p34.jpg', 'acervo/p35.jpg', 'acervo/p36.jpg', 'acervo/p37.jpg', 'acervo/p38.jpg', 'acervo/p39.jpg', 'acervo/p40.jpg', 'acervo/p41.jpg', 'acervo/p42.jpg', 'acervo/p43.jpg', 'acervo/p44.jpg', 'acervo/p45.jpg', 'acervo/p47.jpg', 'acervo/p48.jpg', 'acervo/p49.jpg', 'acervo/p5.jpg', 'acervo/p50.jpg', 'acervo/p52.jpg', 'acervo/p53.jpg', 'acervo/p54.jpg', 'acervo/p55.jpg', 'acervo/p56.jpg', 'acervo/p57.jpg', 'acervo/p58.jpg', 'acervo/p59.jpg', 'acervo/p6.jpg', 'acervo/p60.jpg', 'acervo/p61.jpg', 'acervo/p62.jpg', 'acervo/p63.jpg', 'acervo/p64.jpg', 'acervo/p65.jpg', 'acervo/p66.jpg', 'acervo/p67.jpg', 'acervo/p68.jpg', 'acervo/p69.jpg', 'acervo/p7.jpg', 'acervo/p70.jpg', 'acervo/p72.jpg', 'acervo/p73.jpg', 'acervo/p74.jpg', 'acervo/p75.jpg', 'acervo/p76.jpg', 'acervo/p77.jpg', 'acervo/p78.jpg', 'acervo/p79.jpg', 'acervo/p8.jpg', 'acervo/p80.jpg', 'acervo/p81.jpg', 'acervo/p82.jpg', 'acervo/p83.jpg', 'acervo/p84.jpg', 'acervo/p85.jpg', 'acervo/p86.jpg', 'acervo/p87.jpg', 'acervo/p88.jpg', 'acervo/p89.jpg', 'acervo/p9.jpg', 'acervo/p90.jpg', 'acervo/p91.jpg', 'acervo/p92.jpg', 'acervo/p93.jpg', 'acervo/p94.jpg', 'acervo/p95.jpg', 'acervo/p96.jpg', 'acervo/p97.jpg', 'acervo/p98.jpg'].map(x=>new URL(x,self.registration.scope).href);
resources.push(...library);
async function refresh(cache,url){
 const r=await fetch(url+'?ed=181m1',{cache:'reload'});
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
 const queue=resources.filter(x=>!shell.includes(x)&&!library.includes(x)).reverse();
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
self.addEventListener('message',e=>{if(e.data==='edition'&&e.ports[0])e.ports[0].postMessage('1.8.1')});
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
let downloading;
async function saveArt(){
 const c=await caches.open(version);
 let count=0;const q=library.slice();
 await Promise.all(Array.from({length:4},async()=>{
  while(q.length){
   const url=q.pop();
   try{
    if(!await c.match(url))await refresh(c,url);
    count++;
   }catch{}
   for(const port of observers)port.postMessage({text:count+' de '+library.length+' ilustrações salvas.'})
  }
 }));
 return count
}
const observers=new Set();
self.addEventListener('message',e=>{
 const port=e.ports[0];if(!port)return;
 if(e.data==='library17')e.waitUntil((async()=>{
  const c=await caches.open(version),urls=new Set((await c.keys()).map(r=>r.url));
  port.postMessage(library.filter(x=>urls.has(x)).length+' de '+library.length+' ilustrações adicionais disponíveis offline.')
 })());
 if(e.data==='download17')e.waitUntil((async()=>{
  observers.add(port);
  try{
   const count=await(downloading??=saveArt().finally(()=>downloading=null));
   port.postMessage({done:true,text:count===library.length?'Acervo salvo neste aparelho.':count+' de '+library.length+' ilustrações salvas. Verifique o espaço e a conexão e tente novamente.'})
  }catch{port.postMessage({done:true,text:'Não foi possível concluir. Confira sua conexão e o espaço disponível.'})}
  finally{observers.delete(port)}
 })())
});
