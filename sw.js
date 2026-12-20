const prefix='jornada-'+self.registration.scope+'-', version=prefix+'pages-1.2';
const resources=['index.html','app.js','editorial.js','dados.js','retratos.js','manifest.webmanifest','icone.svg','icon-192.png','icon-512.png'].map(x=>new URL(x,self.registration.scope).href);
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
