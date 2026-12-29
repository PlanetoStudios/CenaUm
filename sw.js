const C='cena-um-48506f54';
const F=["./", "courier-prime-400.woff2", "courier-prime-700.woff2", "fontes.css", "gabarito-400.woff2", "gabarito-500.woff2", "gabarito-700.woff2", "gabarito-800.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cena-um-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // a página busca a versão nova primeiro; sem internet, usa a guardada
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('index.html')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
