const prefix='jornada-'+self.registration.scope+'-', version=prefix+'pages-1.3';
const resources=['index.html',...["livros/1CH.webp", "livros/1CO.webp", "livros/1JN.webp", "livros/1KI.webp", "livros/1PE.webp", "livros/1SA.webp", "livros/1TH.webp", "livros/1TI.webp", "livros/2CH.webp", "livros/2CO.webp", "livros/2JN.webp", "livros/2KI.webp", "livros/2PE.webp", "livros/2SA.webp", "livros/2TH.webp", "livros/2TI.webp", "livros/3JN.webp", "livros/ACT.webp", "livros/AMO.webp", "livros/COL.webp", "livros/DAN.webp", "livros/DEU.webp", "livros/ECC.webp", "livros/EPH.webp", "livros/EST.webp", "livros/EXO.webp", "livros/EZK.webp", "livros/EZR.webp", "livros/GAL.webp", "livros/GEN.webp", "livros/HAB.webp", "livros/HAG.webp", "livros/HEB.webp", "livros/HOS.webp", "livros/ISA.webp", "livros/JAS.webp", "livros/JDG.webp", "livros/JER.webp", "livros/JHN.webp", "livros/JOB.webp", "livros/JOL.webp", "livros/JON.webp", "livros/JOS.webp", "livros/JUD.webp", "livros/LAM.webp", "livros/LEV.webp", "livros/LUK.webp", "livros/MAL.webp", "livros/MAT.webp", "livros/MIC.webp", "livros/MRK.webp", "livros/NAM.webp", "livros/NEH.webp", "livros/NUM.webp", "livros/OBA.webp", "livros/PHM.webp", "livros/PHP.webp", "livros/PRO.webp", "livros/PSA.webp", "livros/REV.webp", "livros/ROM.webp", "livros/RUT.webp", "livros/SNG.webp", "livros/TIT.webp", "livros/ZEC.webp", "livros/ZEP.webp"],'app.js','editorial.js','dados.js','retratos.js','manifest.webmanifest','icone.svg','icon-192.png','icon-512.png'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(resources))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(let key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET')return;
let url=new URL(e.request.url);url.search='';url.hash='';
if(url.href===self.registration.scope)url=new URL(resources[0]);
if(resources.includes(url.href))e.respondWith(caches.open(version).then(async c=>(await c.match(url.href))||fetch(e.request)))
});
