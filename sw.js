/* Versioned, coherent shell; content-addressed database assets; persistent image cache. */
const VERSION='3.6.84';
const SHELL_FINGERPRINT='0ee594b40379b769';
const CACHE='agrimicro-shell-v'+VERSION;
const IMAGE_CACHE='agrimicro-images-v1';
const ASSETS=["./index.html","./style.css?v=37b73f7f2c9ef4d7","./readability.css?v=cba84c71ddfc65ce","./fungicide.css?v=2220cb576df0c400","./shell-ui.css?v=66ea369560227d80","./biocontrol.css?v=f8a9c2d0a2a4ba46","./phone-nav.css?v=93aa1ac1bf7fb0ef","./in-place.css?v=a70604f9aa261f9b","./data.js?v=b9b9565602485b7b","./expansion.js?v=302af46c21d73cd6","./i18n.js?v=51e07fbadc510b96","./v3-data.js?v=380ad7fdb0495d82","./encyclopedia.js?v=5657720b8d6f9fdc","./v2.js?v=a767b8c408160ae7","./v3.js?v=6adc247f694b335c","./fungicide-evidence.js?v=b4bd1b9f801ddc84","./visual-lab.js?v=2001997c0040154e","./rotation.js?v=0bbbdd8e2f5fcd2c","./pathogen-finder.js?v=4ec85f605277efab","./biocontrol-data.js?v=66d68f8e409bc3a1","./biocontrol-match.js?v=56ec2322254fce86","./beneficial-protection.js?v=38bb9c7e694b5fae","./profile-localization.js?v=af7880bb12b1cf97","./crop-research.js?v=75883626b6c1b0ce","./bio-research.js?v=d8326c5ae3ce492f","./crop-research-2.js?v=c43b5982da11f07f","./image-assets.js?v=24a9a95a45448194","./micro-art.js?v=8f32d79eef175f9e","./findings-i18n.js?v=bc6c6bde2305e155","./shell-ui.js?v=54731cbf20d40fe2","./phone-nav.js?v=8c27ef6121ebd591","./choice-ui.js?v=aa1e03711ebd214e","./in-place.js?v=c06768959e01d045","./app.js?v=6294e82b24242ac8","./hero.webp","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png"];
const IMAGE_ASSETS=["./thumbnails-v382/acaul.webp?v=08b7e128df9d44f1","./thumbnails-v382/akan.webp?v=7c45a30570ad7646","./thumbnails-v382/altBrass.webp?v=3cd903357126bf8a","./thumbnails-v382/alternaria.webp?v=175324ba427c19be","./thumbnails-v382/ammoniaArchaea.webp?v=2dde041f12bc6cac","./thumbnails-v382/asperellum.webp?v=960a58e18d99c37b","./thumbnails-v382/aspergillus.webp?v=1b0ed004cb210e1d","./thumbnails-v382/athelia.webp?v=1b7ee103307e74fc","./thumbnails-v382/aureo.webp?v=90023dac84561668","./thumbnails-v382/azamazon.webp?v=2a1c77eca91d6790","./thumbnails-v382/azoa.webp?v=4730fd04a509d4a2","./thumbnails-v382/azollaCyano.webp?v=e106c9c864377c04","./thumbnails-v382/azospirillum.webp?v=f66d65cb2c3a6b90","./thumbnails-v382/azotobacter.webp?v=39d19020aa6f711f","./thumbnails-v382/bacillus.webp?v=520df9189977e0c4","./thumbnails-v382/balt.webp?v=25315fb99796e54b","./thumbnails-v382/bam.webp?v=0734cbae7974b3fc","./thumbnails-v382/bbrev.webp?v=2202485453f6c762","./thumbnails-v382/beauveria.webp?v=045e91b3c9e44433","./thumbnails-v382/bend.webp?v=4edf713e9d995cf4","./thumbnails-v382/bglumae.webp?v=2bcde58bba38b081","./thumbnails-v382/bipolaris.webp?v=7109234e1bc4157f","./thumbnails-v382/blic.webp?v=d7cf474a40ae6bb3","./thumbnails-v382/botrytis.webp?v=9380b5a3b51aae56","./thumbnails-v382/bpum.webp?v=a521a314b11b62d2","./thumbnails-v382/brady.webp?v=27768e6bef5c9e8a","./thumbnails-v382/bradyj.webp?v=b0565adea783dce4","./thumbnails-v382/bt.webp?v=45819fd2b914021d","./thumbnails-v382/btequil.webp?v=e883150c48502b75","./thumbnails-v382/bvall.webp?v=6880aee28dd45b54","./thumbnails-v382/cOrbiculare.webp?v=6f32c9356f20400d","./thumbnails-v382/cassavaXpm.webp?v=6c6d371be210be92","./thumbnails-v382/cfioriniae.webp?v=0dda0283bab24c7e","./thumbnails-v382/cfructicola.webp?v=b802b5bb8eec92c4","./thumbnails-v382/cgloeos.webp?v=11f9935c70e824f4","./thumbnails-v382/chlororaphis.webp?v=583cbac9410e0af4","./thumbnails-v382/citrusCanker.webp?v=236e312f965ac237","./thumbnails-v382/claro.webp?v=77ab3cd09831564d","./thumbnails-v382/clavi.webp?v=782d5c42814abd8c","./thumbnails-v382/clonoro.webp?v=a305eeee7d0d25cf","./thumbnails-v382/clubroot.webp?v=029502cfb56e0be3","./thumbnails-v382/cmusae.webp?v=fdebaaef7d8f3eee","./thumbnails-v382/cnymphaeae.webp?v=bd085128070b3ce4","./thumbnails-v382/cocoaVsd.webp?v=3c0a1e2b7f5813ae","./thumbnails-v382/colletotrichum.webp?v=0eb268cdbbe40115","./thumbnails-v382/coniom.webp?v=80d13cb6a31528ff","./thumbnails-v382/cordf.webp?v=6e87909108e3d65c","./thumbnails-v382/corynespora.webp?v=6cb157165f0b0e48","./thumbnails-v382/cscovillei.webp?v=ae7e87dad34624a9","./thumbnails-v382/csiamense.webp?v=1a5e653472febcc7","./thumbnails-v382/ctruncatum.webp?v=0a12f749b1fb6fda","./thumbnails-v382/dickeya.webp?v=edf4221d3ad6216a","./thumbnails-v382/dsolani.webp?v=069f501144219e2d","./thumbnails-v382/duriananthrac.webp?v=51d14609c973f989","./thumbnails-v382/ensifer.webp?v=5feb41ed2cb55faf","./thumbnails-v382/erwinia.webp?v=4901735b3747c37c","./thumbnails-v382/exsero.webp?v=c870ae005ab98b9a","./thumbnails-v382/falseSmut.webp?v=5e1dc5a7d2da404b","./thumbnails-v382/fujikuroi.webp?v=2c65214e0b17f813","./thumbnails-v382/funneliformis.webp?v=695606d57d072aaa","./thumbnails-v382/fusSolani.webp?v=89e746431b987aac","./thumbnails-v382/fusVert.webp?v=78c6af3661e2ce66","./thumbnails-v382/fusarium.webp?v=e099ac9984b4c362","./thumbnails-v382/ganoderma.webp?v=d2d52e2c783feac3","./thumbnails-v382/gigaspora.webp?v=f96e4b6bda6d87f7","./thumbnails-v382/glucono.webp?v=9ab1bf305613bab0","./thumbnails-v382/herba.webp?v=7b1dd870caf7f650","./thumbnails-v382/lasioPseudo.webp?v=ca90c14411ad356d","./thumbnails-v382/lasioTheo.webp?v=7d8857bf49b7aa5f","./thumbnails-v382/liberibacter.webp?v=704db567be850072","./thumbnails-v382/maizeMaydis.webp?v=08b8ffbd275fd621","./thumbnails-v382/megaterium.webp?v=cdc2d070a05e8f28","./thumbnails-v382/meso.webp?v=4271d89534fa4477","./thumbnails-v382/metarhizium.webp?v=75e1293cc331ddc8","./thumbnails-v382/metbrun.webp?v=2a26a06d86b2094c","./thumbnails-v382/methanogen.webp?v=570c023c5440f3d2","./thumbnails-v382/methyl.webp?v=880bbfe933a8ac12","./thumbnails-v382/methyloct.webp?v=5a89d58bcdf7f3e6","./thumbnails-v382/methylosin.webp?v=cb300cd2705adecb","./thumbnails-v382/metrob.webp?v=1285e8c868fa0c81","./thumbnails-v382/metsch.webp?v=d11f3635f9e9f2e0","./thumbnails-v382/metsfr.webp?v=0906f9da0e6d80ac","./thumbnails-v382/mycorrhiza.webp?v=919d272beeeda96f","./thumbnails-v382/nirsc.webp?v=42c7e7f3ccb48981","./thumbnails-v382/nirspira.webp?v=055fa5cbafd2122d","./thumbnails-v382/nitrobacter.webp?v=66a09e107615ff45","./thumbnails-v382/nitrocom.webp?v=2cfc6ff8de716d7b","./thumbnails-v382/nitrosomonas.webp?v=4cd693f056e53cc0","./thumbnails-v382/nitrospira.webp?v=6dbd6b4b6610e7ed","./thumbnails-v382/nostoc.webp?v=1f734e44ff598f00","./thumbnails-v382/nsoa.webp?v=185407e796cae21a","./thumbnails-v382/nsot.webp?v=c80d4dc99f7df129","./thumbnails-v382/paeni.webp?v=049c2dbeca0ac0d5","./thumbnails-v382/palmcurv.webp?v=a0eeb621ee3362c9","./thumbnails-v382/paraphy.webp?v=37d65a6f83e09ade","./thumbnails-v382/pcapsici.webp?v=b623eec4dbd4823a","./thumbnails-v382/peanutEarly.webp?v=0acbf30b3b702825","./thumbnails-v382/peanutLate.webp?v=6bc4c6730a914663","./thumbnails-v382/peanutRust.webp?v=ce716704e5eb8842","./thumbnails-v382/pecto.webp?v=eb6b405b4d9087ce","./thumbnails-v382/pectoa.webp?v=df06bb780ec4e748","./thumbnails-v382/penicillium.webp?v=afdc80dc694a1ad8","./thumbnails-v382/phomdur.webp?v=fc4edec296110c56","./thumbnails-v382/phytophthora.webp?v=fd63366e578c8c78","./thumbnails-v382/pineblack.webp?v=800b5de4264f0615","./thumbnails-v382/pinfest.webp?v=4fdcde9fb9e2afa1","./thumbnails-v382/pinkfungus.webp?v=90d0ace49d9e291c","./thumbnails-v382/pnicotianae.webp?v=a916b9ad7677d8be","./thumbnails-v382/pochonia.webp?v=6918ff4dea4327f2","./thumbnails-v382/podos.webp?v=74728be35d04a145","./thumbnails-v382/ppoly.webp?v=5f1eb62bee037e33","./thumbnails-v382/protamoeba.webp?v=22ba4f3f82ab8fca","./thumbnails-v382/protciliate.webp?v=20482776bee74030","./thumbnails-v382/protflag.webp?v=e207840db230a0b6","./thumbnails-v382/pseudomonas.webp?v=995ff31c5cea119e","./thumbnails-v382/pseudoper.webp?v=dffd42dd03582acf","./thumbnails-v382/purp.webp?v=56e13bbb3319b714","./thumbnails-v382/putida.webp?v=a678a7235ba741af","./thumbnails-v382/pvsyr.webp?v=1e265a7bed2b3c26","./thumbnails-v382/pyricularia.webp?v=9e9541da6442d161","./thumbnails-v382/pythium.webp?v=d3fef8b41719aeba","./thumbnails-v382/ralstonia.webp?v=c7cef996a1ab0c05","./thumbnails-v382/rhizobium.webp?v=9114b01632df8764","./thumbnails-v382/rhizoctonia.webp?v=2e917e809c087107","./thumbnails-v382/rigidoporus.webp?v=74996f361b147c2f","./thumbnails-v382/sarocladium.webp?v=96b69e1db3faf794","./thumbnails-v382/sclerot.webp?v=7b1e229da23342fd","./thumbnails-v382/scut.webp?v=a1cbc002b0f4cefb","./thumbnails-v382/serendipita.webp?v=e0fa94fb7b201a72","./thumbnails-v382/sigatoka.webp?v=7eb722801b78a7cf","./thumbnails-v382/soyRust.webp?v=1591e216f46586bc","./thumbnails-v382/stlyd.webp?v=dbdc6cf603e5a3d3","./thumbnails-v382/streptomyces.webp?v=771c4a0b11ffed99","./thumbnails-v382/sttox.webp?v=801f8a5f73068e31","./thumbnails-v382/tr4fusarium.webp?v=5343c94c1a3953ce","./thumbnails-v382/triatr.webp?v=1ff6261ac024c2ba","./thumbnails-v382/tricho.webp?v=c694e7b5ac2ad766","./thumbnails-v382/trireesei.webp?v=45f723289fc4f392","./thumbnails-v382/trivir.webp?v=e7d6fcf5e876c5b6","./thumbnails-v382/ustilago.webp?v=0b936d378d1b2fc0","./thumbnails-v382/velezensis.webp?v=df38c3dbbef2a068","./thumbnails-v382/xcamp.webp?v=55667a8a3d11b5a7","./thumbnails-v382/xoc.webp?v=b17a53e7b5850208","./thumbnails-v382/xoo.webp?v=a8c01de611eb8781","./thumbnails-v382/xspot.webp?v=be7b6a08d0492db9","./virus-images-v358/bbtv.jpg?v=dc0ba8812f5f51d0","./virus-images-v358/cmv.jpg?v=8a3bae1841d50169","./virus-images-v358/prsv.jpg?v=b9d1447fc54262ca","./virus-images-v358/slcmv.jpg?v=2b3968a4ea5dcc56","./virus-images-v358/tmv.jpg?v=22b5bdbb2c5d4d0c","./virus-images-v358/tomv.jpg?v=809c9801da76c281","./virus-images-v358/wmv.jpg?v=b21908b705faa584","./virus-images-v358/zymv.jpg?v=7cfcedc6b3f59934","./virus-morphology-v359/bbtv.jpg?v=846672c246769a4d","./virus-morphology-v359/cmv.jpg?v=d6a2bf03b4e5b3b3","./virus-morphology-v359/prsv.jpg?v=bd0f6c8f7895d7a5","./virus-morphology-v359/slcmv.jpg?v=363ecb687ad882b3","./virus-morphology-v359/tmv.jpg?v=fd618b26a9ff7363","./virus-morphology-v359/tomv.jpg?v=aed142749165fe79","./virus-morphology-v359/wmv.jpg?v=7a8ecd4a73415614","./virus-morphology-v359/zymv.jpg?v=3a52d45a70ba7467"];
const absolute=p=>new URL(p,self.registration.scope).href;
const coreURLs=new Set(ASSETS.map(absolute));
const imageURLs=new Set(IMAGE_ASSETS.map(absolute));
const inflight=new Map();
const shellName=k=>k.startsWith('agrimicro-shell-v')||/^agrimicro-v\d/.test(k);
const appURL=new URL(self.registration.scope);
function validImage(r){return r&&r.ok&&/^image\//i.test(r.headers.get('content-type')||'')}
async function installCore(){
 const cache=await caches.open(CACHE);
 const oldNames=(await caches.keys()).filter(k=>k!==CACHE&&shellName(k));
 const old=await Promise.all(oldNames.map(k=>caches.open(k)));
 // Only fingerprinted assets are immutable across release snapshots; always fetch HTML and unversioned shell files.
 await Promise.all(ASSETS.map(async asset=>{
  const url=absolute(asset),fingerprinted=/\?v=[0-9a-f]{16}$/.test(url);
  let response;
  if(fingerprinted){response=await cache.match(url);if(!response)for(const c of old){response=await c.match(url);if(response)break}}
  if(!response)response=await fetch(new Request(url,{cache:fingerprinted?'default':'reload'}));
  if(!response.ok)throw Error('Core asset failed: '+asset);
  await cache.put(url,response);
 }));
}
self.addEventListener('install',e=>e.waitUntil(installCore().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const images=await caches.open(IMAGE_CACHE);
 // Keep valid images across releases; remove old content revisions to bound storage.
 const keys=await images.keys();await Promise.all(keys.filter(k=>!imageURLs.has(k.url)).map(k=>images.delete(k)));
 const names=await caches.keys();await Promise.all(names.filter(k=>shellName(k)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
function imageResponse(url,refresh=false){
 if(inflight.has(url))return inflight.get(url).then(r=>r.clone());
 const work=(async()=>{
  const c=await caches.open(IMAGE_CACHE);
  if(!refresh){const hit=await c.match(url);if(validImage(hit))return hit}
  try{
   const response=await fetch(new Request(url,{cache:refresh?'reload':'default'}));
   if(validImage(response)){try{await c.put(url,response.clone())}catch{};return response}
   // A failed retry should not destroy an existing good copy.
   const old=await c.match(url);return validImage(old)?old:response;
  }catch(err){const old=await c.match(url);if(validImage(old))return old;throw err}
 })();
 inflight.set(url,work);work.finally(()=>inflight.delete(url)).catch(()=>{});
 return work.then(r=>r.clone());
}
function newerVersion(v){if(!/^\d+\.\d+\.\d+$/.test(v||''))return false;const a=v.split('.').map(Number),b=VERSION.split('.').map(Number);for(let i=0;i<3;i++){if(a[i]!==b[i])return a[i]>b[i]}return false}
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const u=new URL(req.url);const force=u.searchParams.has('retry');u.searchParams.delete('retry');
 if(imageURLs.has(u.href)){e.respondWith(imageResponse(u.href,force).catch(()=>Response.error()));return}
 const nav=req.mode==='navigate'&&(u.pathname===appURL.pathname||u.pathname===appURL.pathname+'index.html');
 if(nav){
  e.respondWith((async()=>{
   const c=await caches.open(CACHE);
   // Normal launches use the complete offline shell immediately. The browser checks the worker for updates.
   // Explicit links to a newer release may fetch that page online without poisoning this release's cache.
   if(newerVersion(u.searchParams.get('v'))){try{const r=await fetch(req,{cache:'no-cache'});if(r.ok)return r}catch{}}
   const hit=await c.match(absolute('./index.html'));if(hit)return hit;
   return fetch(req);
  })());return
 }
 if(coreURLs.has(req.url)){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(req);return hit||fetch(req)})());return}
 // Other paths (including test pages, external sources and unknown URLs) use normal browser fetching.
});
async function countCached(){const c=await caches.open(IMAGE_CACHE),keys=await c.keys();return keys.filter(k=>imageURLs.has(k.url)).length}
let downloading=false;
self.addEventListener('message',e=>{
 const type=e.data?.type;if(!['image-cache-status','cache-all-images','cache-viewed-images'].includes(type)||!e.source?.postMessage)return;
 const reply=async(state)=>e.source.postMessage({type:'image-cache-state',state,cached:await countCached(),total:IMAGE_ASSETS.length,version:VERSION});
 if(type==='cache-viewed-images'){
  const urls=Array.isArray(e.data.urls)?[...new Set(e.data.urls.filter(u=>typeof u==='string'&&imageURLs.has(u)))].slice(0,24):[];
  e.waitUntil(Promise.all(urls.map(u=>imageResponse(u).catch(()=>{}))).then(()=>reply(downloading?'downloading':'ready')));return
 }
 if(type==='image-cache-status'){e.waitUntil(reply(downloading?'downloading':'ready'));return}
 if(downloading){e.waitUntil(reply('downloading'));return}
 downloading=true;
 e.waitUntil((async()=>{
  try{
   await reply('downloading');let cursor=0,completed=0;
   async function queue(){while(cursor<IMAGE_ASSETS.length){const asset=IMAGE_ASSETS[cursor++];try{await imageResponse(absolute(asset))}catch{}if(++completed%8===0)await reply('downloading')}}
   await Promise.all(Array.from({length:3},queue));
  }finally{downloading=false;await reply((await countCached())===IMAGE_ASSETS.length?'complete':'partial')}
 })());
});
