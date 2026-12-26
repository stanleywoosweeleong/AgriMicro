const CACHE='agrimicro-v3.6.4';
const ASSETS=["./index.html","./style.css?v=3.6.4","./readability.css?v=3.6.4","./app.js?v=3.6.4","./profile-localization.js?v=3.6.4","./crop-research.js?v=3.6.4","./bio-research.js?v=3.6.4","./crop-research-thumbnails.js?v=3.6.4","./crop-research-2.js?v=3.6.4","./crop-research-2-thumbnails.js?v=3.6.4","./thumbnail-images.js?v=3.6.4","./virus-images.js?v=3.6.4","./virus-morphology.js?v=3.6.4","./virus-morphology-v359/bbtv.jpg","./virus-morphology-v359/cmv.jpg","./virus-morphology-v359/prsv.jpg","./virus-morphology-v359/slcmv.jpg","./virus-morphology-v359/tmv.jpg","./virus-morphology-v359/tomv.jpg","./virus-morphology-v359/wmv.jpg","./virus-morphology-v359/zymv.jpg","./virus-images-v358/prsv.jpg","./virus-images-v358/bbtv.jpg","./virus-images-v358/slcmv.jpg","./virus-images-v358/tmv.jpg","./virus-images-v358/tomv.jpg","./virus-images-v358/cmv.jpg","./virus-images-v358/zymv.jpg","./virus-images-v358/wmv.jpg","./beneficial-protection.js?v=3.6.4","./data.js?v=3.6.4","./expansion.js?v=3.6.4","./i18n.js?v=3.6.4","./v2.js?v=3.6.4","./v3.js?v=3.6.4","./v3-data.js?v=3.6.4","./encyclopedia.js?v=3.6.4","./visual-lab.js?v=3.6.4","./rotation.js?v=3.6.4","./pathogen-finder.js?v=3.6.4","./biocontrol-data.js?v=3.6.4","./biocontrol-match.js?v=3.6.4","./biocontrol.css?v=3.6.4","./fungicide-evidence.js?v=3.6.4","./fungicide.css?v=3.6.4","./hero.webp","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('agrimicro-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  if(req.mode==='navigate'){
   try{const response=await fetch(req,{cache:'no-cache'});if(response.ok)return response}catch{}
   return (await c.match('./index.html'))||Response.error();
  }
  const hit=await c.match(req);if(hit)return hit;
  return fetch(req);
 }));
});
