const C='estante-v1',CDN='https://cdnjs.cloudflare.com/ajax/libs/';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',CDN+'pdf.js/3.11.174/pdf.min.js',CDN+'pdf.js/3.11.174/pdf.worker.min.js',CDN+'jszip/3.10.1/jszip.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.hostname.includes('wiktionary'))return;
 const keep=res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
 e.respondWith(r.mode==='navigate'?fetch(r).then(keep).catch(()=>caches.match('index.html')):caches.match(r).then(m=>m||fetch(r).then(keep)));
});
