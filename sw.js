/* Versioned, coherent shell; content-addressed database assets; persistent image cache. */
const VERSION='3.6.64';
const SHELL_FINGERPRINT='e44a90a30444d62c';
const CACHE='agrimicro-shell-v'+VERSION;
const IMAGE_CACHE='agrimicro-images-v1';
const ASSETS=["./index.html","./style.css?v=620a5ea361684a52","./readability.css?v=9f7ccd4a886ab24b","./fungicide.css?v=e78a5afc1138b385","./shell-ui.css?v=66ea369560227d80","./biocontrol.css?v=f8a9c2d0a2a4ba46","./phone-nav.css?v=5e97e191bf7113e1","./in-place.css?v=df4754af7981f61b","./data.js?v=b9b9565602485b7b","./expansion.js?v=302af46c21d73cd6","./i18n.js?v=51e07fbadc510b96","./v3-data.js?v=380ad7fdb0495d82","./encyclopedia.js?v=5657720b8d6f9fdc","./v2.js?v=a767b8c408160ae7","./v3.js?v=1ec5d918b6657459","./fungicide-evidence.js?v=e7e61cea644bbc63","./visual-lab.js?v=7d877b2a7e24bcd8","./rotation.js?v=cf198ece4841a1f2","./pathogen-finder.js?v=d319f03277f97318","./biocontrol-data.js?v=66d68f8e409bc3a1","./biocontrol-match.js?v=540e6a868e866155","./beneficial-protection.js?v=38bb9c7e694b5fae","./profile-localization.js?v=5914c81349d002d6","./crop-research.js?v=5fd26e3dc0a9179e","./bio-research.js?v=d8326c5ae3ce492f","./crop-research-2.js?v=c43b5982da11f07f","./image-assets.js?v=a3b5a4cc65686326","./micro-art.js?v=8f32d79eef175f9e","./findings-i18n.js?v=1da4b0e50be423fe","./shell-ui.js?v=54731cbf20d40fe2","./phone-nav.js?v=8c27ef6121ebd591","./choice-ui.js?v=ce27636e1022ad9d","./in-place.js?v=dfb0d9e85850d4fc","./app.js?v=cb176a2bd5cb13e8","./hero.webp","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png"];
const IMAGE_ASSETS=["./thumbnails-v357/acaul.jpg?v=796d24fccb9f8491","./thumbnails-v357/akan.jpg?v=9432d8ce3ddcb5a6","./thumbnails-v357/altBrass.jpg?v=767ba470219e0a5b","./thumbnails-v357/alternaria.jpg?v=868ed6f1ff814ac7","./thumbnails-v357/ammoniaArchaea.jpg?v=9b6c3a446fb5aacf","./thumbnails-v357/asperellum.jpg?v=a3a9a279dcb880a0","./thumbnails-v357/aspergillus.jpg?v=ca7c6afe3addca19","./thumbnails-v357/athelia.jpg?v=e24bfd82f7f434eb","./thumbnails-v357/aureo.jpg?v=b4bd383f15ae528f","./thumbnails-v357/azamazon.jpg?v=08efa1d5e45011c0","./thumbnails-v357/azoa.jpg?v=1f817cd9b03c9039","./thumbnails-v357/azollaCyano.jpg?v=df8295b3b9cecb26","./thumbnails-v357/azospirillum.jpg?v=081125d2c2171a98","./thumbnails-v357/azotobacter.jpg?v=63ce177bb4c6a3a8","./thumbnails-v357/bacillus.jpg?v=53a78b85e8ed78d4","./thumbnails-v357/balt.jpg?v=a0ad733e98c27cf1","./thumbnails-v357/bam.jpg?v=16a077d858df9bff","./thumbnails-v357/bbrev.jpg?v=70203877246d5f43","./thumbnails-v357/beauveria.jpg?v=67555955af707fca","./thumbnails-v357/bend.jpg?v=abfefbb58a89d9f0","./thumbnails-v357/bglumae.jpg?v=8f8d1af091304bd5","./thumbnails-v357/bipolaris.jpg?v=ff07003f1662a4bb","./thumbnails-v357/blic.jpg?v=8cd266849322b84d","./thumbnails-v357/botrytis.jpg?v=6c21de3419eb211c","./thumbnails-v357/bpum.jpg?v=9c4fe89ee39cf3c9","./thumbnails-v357/brady.jpg?v=1309e50a64865037","./thumbnails-v357/bradyj.jpg?v=d579e4965ff2b2aa","./thumbnails-v357/bt.jpg?v=863b92361976c60b","./thumbnails-v357/btequil.jpg?v=6d76a8cbe9af707f","./thumbnails-v357/bvall.jpg?v=7d68ea076587906b","./thumbnails-v357/cOrbiculare.jpg?v=f8941d33e9962a9c","./thumbnails-v357/cassavaXpm.jpg?v=5530bf4c4b4e7151","./thumbnails-v357/cfioriniae.jpg?v=a2b93a1cf7cb7c5a","./thumbnails-v357/cfructicola.jpg?v=e54a27f6847ab18c","./thumbnails-v357/cgloeos.jpg?v=7a011bedcd3340bc","./thumbnails-v357/chlororaphis.jpg?v=1add57d5bb38b43e","./thumbnails-v357/citrusCanker.jpg?v=70d1a98137ea9cdb","./thumbnails-v357/claro.jpg?v=2fd559e467f0c4a4","./thumbnails-v357/clavi.jpg?v=cdf298efed067e55","./thumbnails-v357/clonoro.jpg?v=ac6b8356a9e8ff55","./thumbnails-v357/clubroot.jpg?v=aea7ba1cec680e8f","./thumbnails-v357/cmusae.jpg?v=5912724d36eb48ee","./thumbnails-v357/cnymphaeae.jpg?v=f16c1092adc3acbe","./thumbnails-v357/cocoaVsd.jpg?v=5157d69d7e8b63ad","./thumbnails-v357/colletotrichum.jpg?v=5c896368a4fd1ae3","./thumbnails-v357/coniom.jpg?v=3fe52fd1a4750526","./thumbnails-v357/cordf.jpg?v=6ea85d4c646789b9","./thumbnails-v357/corynespora.jpg?v=985618a4eeb0221a","./thumbnails-v357/cscovillei.jpg?v=90bf7f828948c6a4","./thumbnails-v357/csiamense.jpg?v=f70a2c323448bb04","./thumbnails-v357/ctruncatum.jpg?v=c6cfd05c158d9d70","./thumbnails-v357/dickeya.jpg?v=17070898708eb7b8","./thumbnails-v357/dsolani.jpg?v=b27d9cba22a01f59","./thumbnails-v357/duriananthrac.jpg?v=4a3441b86bb093d9","./thumbnails-v357/ensifer.jpg?v=8bd765f0b467c4b5","./thumbnails-v357/erwinia.jpg?v=9af219732dd273c3","./thumbnails-v357/exsero.jpg?v=2433ab909382c32f","./thumbnails-v357/falseSmut.jpg?v=60ba6a2bf1c6ce3e","./thumbnails-v357/fujikuroi.jpg?v=ee3348187640042e","./thumbnails-v357/funneliformis.jpg?v=161e5fed3eeaa4ee","./thumbnails-v357/fusSolani.jpg?v=590e9eb95b9ba445","./thumbnails-v357/fusVert.jpg?v=73af30f51cb8cffb","./thumbnails-v357/fusarium.jpg?v=fc68cacb90953bc8","./thumbnails-v357/ganoderma.jpg?v=be915405ea9670a5","./thumbnails-v357/gigaspora.jpg?v=5ec6976f63f736ad","./thumbnails-v357/glucono.jpg?v=ee53a74542dd5022","./thumbnails-v357/herba.jpg?v=5f8df70d48438a36","./thumbnails-v357/lasioPseudo.jpg?v=86a8a5926c1c1530","./thumbnails-v357/lasioTheo.jpg?v=2cd9b8ea73db3698","./thumbnails-v357/liberibacter.jpg?v=1231e30a14308e15","./thumbnails-v357/maizeMaydis.jpg?v=f694bf8a81a3d061","./thumbnails-v357/megaterium.jpg?v=28a410bf3ba1d78e","./thumbnails-v357/meso.jpg?v=1e661b4141dcf7d4","./thumbnails-v357/metarhizium.jpg?v=356efbf71a60ddb0","./thumbnails-v357/metbrun.jpg?v=10e531647d2afcd2","./thumbnails-v357/methanogen.jpg?v=e99b21ee07ec1447","./thumbnails-v357/methyl.jpg?v=4f6e01d630965eab","./thumbnails-v357/methyloct.jpg?v=c795e688ad901111","./thumbnails-v357/methylosin.jpg?v=fb2bf1166d886d17","./thumbnails-v357/metrob.jpg?v=c40ee024579a2403","./thumbnails-v357/metsch.jpg?v=26b8d27416c57a8f","./thumbnails-v357/metsfr.jpg?v=393dcb1b865b796e","./thumbnails-v357/mycorrhiza.jpg?v=d68f7eea9b9e8be9","./thumbnails-v357/nirsc.jpg?v=484b19b08a168c9e","./thumbnails-v357/nirspira.jpg?v=1cbfb7887b249f48","./thumbnails-v357/nitrobacter.jpg?v=e5babecfe47b807f","./thumbnails-v357/nitrocom.jpg?v=3fa4d17f57d01644","./thumbnails-v357/nitrosomonas.jpg?v=ed73d50ce04d463f","./thumbnails-v357/nitrospira.jpg?v=f3d45afab0d6c28d","./thumbnails-v357/nostoc.jpg?v=1c368d539bacf4d7","./thumbnails-v357/nsoa.jpg?v=e1f88d6fcba07f76","./thumbnails-v357/nsot.jpg?v=0d182d3360a39aab","./thumbnails-v357/paeni.jpg?v=d366fd978bbb86ca","./thumbnails-v357/palmcurv.jpg?v=eb7a1e0fe072ffd4","./thumbnails-v357/paraphy.jpg?v=79cd47ed00973ef7","./thumbnails-v357/pcapsici.jpg?v=0aef2091dfae17a6","./thumbnails-v357/peanutEarly.jpg?v=f5db18e173255b6a","./thumbnails-v357/peanutLate.jpg?v=790385358e66ffcb","./thumbnails-v357/peanutRust.jpg?v=44b60850294bcc2c","./thumbnails-v357/pecto.jpg?v=e110ef78f20a7a70","./thumbnails-v357/pectoa.jpg?v=ffeaacb0b29e368b","./thumbnails-v357/penicillium.jpg?v=9a8713a5cbf6c12f","./thumbnails-v357/phomdur.jpg?v=2aa2bd629fc4f48c","./thumbnails-v357/phytophthora.jpg?v=bc65c70a23d02334","./thumbnails-v357/pineblack.jpg?v=96f1d75ae7fe94c0","./thumbnails-v357/pinfest.jpg?v=e2ffe7cb7d41de9a","./thumbnails-v357/pinkfungus.jpg?v=c40c068e41cf8c93","./thumbnails-v357/pnicotianae.jpg?v=3830cd3a68ee64b5","./thumbnails-v357/pochonia.jpg?v=5880cd598b167a3b","./thumbnails-v357/podos.jpg?v=12f37d04f873438a","./thumbnails-v357/ppoly.jpg?v=c8760563573fb4c0","./thumbnails-v357/protamoeba.jpg?v=a572d12a815757b8","./thumbnails-v357/protciliate.jpg?v=ebb5a5f7930005d2","./thumbnails-v357/protflag.jpg?v=1b916bf89c3198af","./thumbnails-v357/pseudomonas.jpg?v=9fa547d576cb02a3","./thumbnails-v357/pseudoper.jpg?v=8642451ec6c26a36","./thumbnails-v357/purp.jpg?v=722809190932ad93","./thumbnails-v357/putida.jpg?v=f99f2c7a99c32e5c","./thumbnails-v357/pvsyr.jpg?v=5c99538bde2e5988","./thumbnails-v357/pyricularia.jpg?v=a4d168afe61018bf","./thumbnails-v357/pythium.jpg?v=a011b5b9d5c6937a","./thumbnails-v357/ralstonia.jpg?v=8abe93709823e5e2","./thumbnails-v357/rhizobium.jpg?v=254cd13f2af497cb","./thumbnails-v357/rhizoctonia.jpg?v=83a3fcbd160e554c","./thumbnails-v357/rigidoporus.jpg?v=66025999db1b1b6a","./thumbnails-v357/sarocladium.jpg?v=141d553da9c48984","./thumbnails-v357/sclerot.jpg?v=18da7537411a9bb7","./thumbnails-v357/scut.jpg?v=3bc9418c4d0061d1","./thumbnails-v357/serendipita.jpg?v=853fc854f5c7ec22","./thumbnails-v357/sigatoka.jpg?v=3688f0910ecc6ac0","./thumbnails-v357/soyRust.jpg?v=a8dc75afa4eadd4e","./thumbnails-v357/stlyd.jpg?v=ee48970552eaf43e","./thumbnails-v357/streptomyces.jpg?v=897dbde80248129b","./thumbnails-v357/sttox.jpg?v=bc98706ac2bb6862","./thumbnails-v357/tr4fusarium.jpg?v=3fbca502cff7f447","./thumbnails-v357/triatr.jpg?v=2ae7dcdab32ec2b9","./thumbnails-v357/tricho.jpg?v=5b9f0e85f76133a3","./thumbnails-v357/trireesei.jpg?v=2a635e41746daf6c","./thumbnails-v357/trivir.jpg?v=56c4b3e0b16c5968","./thumbnails-v357/ustilago.jpg?v=7480e34157d619f0","./thumbnails-v357/velezensis.jpg?v=91bb6b389644904e","./thumbnails-v357/xcamp.jpg?v=fcc15cdd0d54593b","./thumbnails-v357/xoc.jpg?v=8eba2b3667fd2d56","./thumbnails-v357/xoo.jpg?v=6088fa41490005f9","./thumbnails-v357/xspot.jpg?v=f5ca655ab94827c8","./virus-images-v358/bbtv.jpg?v=dc0ba8812f5f51d0","./virus-images-v358/cmv.jpg?v=8a3bae1841d50169","./virus-images-v358/prsv.jpg?v=b9d1447fc54262ca","./virus-images-v358/slcmv.jpg?v=2b3968a4ea5dcc56","./virus-images-v358/tmv.jpg?v=22b5bdbb2c5d4d0c","./virus-images-v358/tomv.jpg?v=809c9801da76c281","./virus-images-v358/wmv.jpg?v=b21908b705faa584","./virus-images-v358/zymv.jpg?v=7cfcedc6b3f59934","./virus-morphology-v359/bbtv.jpg?v=846672c246769a4d","./virus-morphology-v359/cmv.jpg?v=d6a2bf03b4e5b3b3","./virus-morphology-v359/prsv.jpg?v=bd0f6c8f7895d7a5","./virus-morphology-v359/slcmv.jpg?v=363ecb687ad882b3","./virus-morphology-v359/tmv.jpg?v=fd618b26a9ff7363","./virus-morphology-v359/tomv.jpg?v=aed142749165fe79","./virus-morphology-v359/wmv.jpg?v=7a8ecd4a73415614","./virus-morphology-v359/zymv.jpg?v=3a52d45a70ba7467"];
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
