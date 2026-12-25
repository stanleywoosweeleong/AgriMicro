const CACHE='agrimicro-v3.1';
const ASSETS=['./','./index.html','./style.css?v=3','./readability.css?v=3.1','./app.js?v=3.1','./data.js?v=3','./expansion.js?v=3','./i18n.js?v=3','./v2.js?v=3','./v3.js?v=3','./v3-data.js?v=3','./encyclopedia.js?v=3','./visual-lab.js?v=3.1','./hero.webp','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('agrimicro-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(CACHE).then(async c=>{if(req.mode==='navigate'){try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){await c.put('./index.html',response.clone());return response}}catch{}return (await c.match('./index.html'))||Response.error()}const hit=await c.match(req);if(hit)return hit;return fetch(req)}))});
