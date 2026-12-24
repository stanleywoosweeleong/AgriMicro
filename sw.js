const CACHE='agrimicro-v2.0';
const ASSETS=['./','./index.html','./style.css?v=2','./app.js?v=2','./data.js?v=2','./expansion.js?v=2','./i18n.js?v=2','./v2.js?v=2','./hero.webp','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('agrimicro-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
e.respondWith(caches.open(CACHE).then(async c=>{if(req.mode==='navigate'){try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){await c.put('./index.html',response.clone());return response}}catch{}return (await c.match('./index.html'))||Response.error()}const hit=await c.match(req);if(hit)return hit;return fetch(req)}))});
