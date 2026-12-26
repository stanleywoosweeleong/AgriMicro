/* Versioned, coherent shell; content-addressed database assets; persistent image cache. */
const VERSION='3.6.29';
const SHELL_FINGERPRINT='8d0e34451cf8ff4e';
const CACHE='agrimicro-shell-v'+VERSION;
const IMAGE_CACHE='agrimicro-images-v1';
const ASSETS=["./index.html","./style.css?v=a44fc89a20e90d0e","./readability.css?v=ea051d68c01fa0c7","./fungicide.css?v=e8547929da3f7d9c","./shell-ui.css?v=66ea369560227d80","./biocontrol.css?v=f8a9c2d0a2a4ba46","./data.js?v=b9b9565602485b7b","./expansion.js?v=302af46c21d73cd6","./i18n.js?v=e4f0fc453cd9a350","./v3-data.js?v=380ad7fdb0495d82","./encyclopedia.js?v=5657720b8d6f9fdc","./v2.js?v=ca3a01b124c1000e","./v3.js?v=a53b0afdc04c1309","./fungicide-evidence.js?v=6877a1e65ee4c4ae","./visual-lab.js?v=2ceb066da3176168","./rotation.js?v=cf198ece4841a1f2","./pathogen-finder.js?v=1386bdba47ae22ef","./biocontrol-data.js?v=66d68f8e409bc3a1","./biocontrol-match.js?v=7e32cce72a358a4e","./beneficial-protection.js?v=c6e79bb37c87d396","./profile-localization.js?v=6f6b46c8cd35eca7","./crop-research.js?v=7091e7fb9c17d271","./bio-research.js?v=7ee747702ecf6165","./crop-research-2.js?v=4c2f3b6eb507fb00","./image-assets.js?v=091ece50c77ee85b","./findings-i18n.js?v=1da4b0e50be423fe","./shell-ui.js?v=5f55b1033015463e","./choice-ui.js?v=a16cdcf9bd80a3d4","./app.js?v=bbc4547e98649f01","./hero.webp","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png"];
const IMAGE_ASSETS=["./thumbnails-v357/acaul.jpg?v=c2c3b431fd602da2","./thumbnails-v357/akan.jpg?v=520220f44b8d1aa7","./thumbnails-v357/altBrass.jpg?v=d5fdc3b7805131c5","./thumbnails-v357/alternaria.jpg?v=0f2597888ae78769","./thumbnails-v357/ammoniaArchaea.jpg?v=9bfe09cea5bb5510","./thumbnails-v357/asperellum.jpg?v=641248e62cac7d3e","./thumbnails-v357/aspergillus.jpg?v=74229ee17afca9d4","./thumbnails-v357/athelia.jpg?v=81973d41ce29a465","./thumbnails-v357/aureo.jpg?v=10b9fd1a324f8b50","./thumbnails-v357/azamazon.jpg?v=d5e8ec9a8ac1730f","./thumbnails-v357/azoa.jpg?v=aced78dc390fa9b1","./thumbnails-v357/azollaCyano.jpg?v=fc91c6d0dc618033","./thumbnails-v357/azospirillum.jpg?v=d5e8ec9a8ac1730f","./thumbnails-v357/azotobacter.jpg?v=6c3278f07b9ffd71","./thumbnails-v357/bacillus.jpg?v=87c3011897687431","./thumbnails-v357/balt.jpg?v=521b383b24bb896d","./thumbnails-v357/bam.jpg?v=dfb4bfb695e7679e","./thumbnails-v357/bbrev.jpg?v=dfb4bfb695e7679e","./thumbnails-v357/beauveria.jpg?v=49b15075ad2fe057","./thumbnails-v357/bend.jpg?v=71f8e53d2c429c41","./thumbnails-v357/bglumae.jpg?v=eb37645f9a4ed0d4","./thumbnails-v357/bipolaris.jpg?v=74229ee17afca9d4","./thumbnails-v357/blic.jpg?v=a71485517efa7baa","./thumbnails-v357/botrytis.jpg?v=74229ee17afca9d4","./thumbnails-v357/bpum.jpg?v=d6a3fac1b43b7ecc","./thumbnails-v357/brady.jpg?v=eb37645f9a4ed0d4","./thumbnails-v357/bradyj.jpg?v=1242965208c24dbe","./thumbnails-v357/bt.jpg?v=a71485517efa7baa","./thumbnails-v357/btequil.jpg?v=521b383b24bb896d","./thumbnails-v357/bvall.jpg?v=71f8e53d2c429c41","./thumbnails-v357/cOrbiculare.jpg?v=0af29af962a80bb0","./thumbnails-v357/cassavaXpm.jpg?v=67383e91f27678f8","./thumbnails-v357/cfioriniae.jpg?v=67bb14a0d672cd41","./thumbnails-v357/cfructicola.jpg?v=0af29af962a80bb0","./thumbnails-v357/cgloeos.jpg?v=7124aa0ddf6a9c93","./thumbnails-v357/chlororaphis.jpg?v=1242965208c24dbe","./thumbnails-v357/citrusCanker.jpg?v=6f41ec07865aaf21","./thumbnails-v357/claro.jpg?v=c33421b681901d1d","./thumbnails-v357/clavi.jpg?v=e86a467da94e583d","./thumbnails-v357/clonoro.jpg?v=94d540d0fe6519c6","./thumbnails-v357/clubroot.jpg?v=3fa23aba318d3e68","./thumbnails-v357/cmusae.jpg?v=135760a777f9947a","./thumbnails-v357/cnymphaeae.jpg?v=67bb14a0d672cd41","./thumbnails-v357/cocoaVsd.jpg?v=2be62021da91015d","./thumbnails-v357/colletotrichum.jpg?v=31e85f64e22aeef3","./thumbnails-v357/coniom.jpg?v=e91cacc3dbfa8c43","./thumbnails-v357/cordf.jpg?v=839a75edd272174f","./thumbnails-v357/corynespora.jpg?v=520220f44b8d1aa7","./thumbnails-v357/cscovillei.jpg?v=67bb14a0d672cd41","./thumbnails-v357/csiamense.jpg?v=991f0efde0821b7f","./thumbnails-v357/ctruncatum.jpg?v=67bb14a0d672cd41","./thumbnails-v357/dickeya.jpg?v=ecdfc3c41cd08bc1","./thumbnails-v357/dsolani.jpg?v=ee19b749094462bc","./thumbnails-v357/duriananthrac.jpg?v=6a420e11f7c8d1d2","./thumbnails-v357/ensifer.jpg?v=df380ac841281e3f","./thumbnails-v357/erwinia.jpg?v=eb37645f9a4ed0d4","./thumbnails-v357/exsero.jpg?v=135760a777f9947a","./thumbnails-v357/falseSmut.jpg?v=839a75edd272174f","./thumbnails-v357/fujikuroi.jpg?v=dc4b7427484c7a05","./thumbnails-v357/funneliformis.jpg?v=e072bf8f1f738473","./thumbnails-v357/fusSolani.jpg?v=af16dc6251709da8","./thumbnails-v357/fusVert.jpg?v=5235c965199c28db","./thumbnails-v357/fusarium.jpg?v=dc4b7427484c7a05","./thumbnails-v357/ganoderma.jpg?v=2b53635a21bbf5fa","./thumbnails-v357/gigaspora.jpg?v=27332239d6f3bdf6","./thumbnails-v357/glucono.jpg?v=b981bc84f44e8326","./thumbnails-v357/herba.jpg?v=51c4b9f3221b02eb","./thumbnails-v357/lasioPseudo.jpg?v=1574697577f66384","./thumbnails-v357/lasioTheo.jpg?v=67bb14a0d672cd41","./thumbnails-v357/liberibacter.jpg?v=a30a1a2a522b9ca0","./thumbnails-v357/maizeMaydis.jpg?v=af19476825180ddb","./thumbnails-v357/megaterium.jpg?v=be572a96b7c1023f","./thumbnails-v357/meso.jpg?v=9c67a5202b537dd2","./thumbnails-v357/metarhizium.jpg?v=1fd30f9961cd5681","./thumbnails-v357/metbrun.jpg?v=135760a777f9947a","./thumbnails-v357/methanogen.jpg?v=415afe05b7f3a83d","./thumbnails-v357/methyl.jpg?v=0a13bf5bae2cd501","./thumbnails-v357/methyloct.jpg?v=0131e716bf428967","./thumbnails-v357/methylosin.jpg?v=ef75f37d2167d2f8","./thumbnails-v357/metrob.jpg?v=839a75edd272174f","./thumbnails-v357/metsch.jpg?v=3e60330025792bba","./thumbnails-v357/metsfr.jpg?v=0a30a6e3c7f62851","./thumbnails-v357/mycorrhiza.jpg?v=6c95101321682018","./thumbnails-v357/nirsc.jpg?v=0131e716bf428967","./thumbnails-v357/nirspira.jpg?v=ef75f37d2167d2f8","./thumbnails-v357/nitrobacter.jpg?v=d6a3fac1b43b7ecc","./thumbnails-v357/nitrocom.jpg?v=67ec3bc1bad09e55","./thumbnails-v357/nitrosomonas.jpg?v=87c3011897687431","./thumbnails-v357/nitrospira.jpg?v=91f452c4a1b633f4","./thumbnails-v357/nostoc.jpg?v=6654e46f17caa548","./thumbnails-v357/nsoa.jpg?v=4476e9b0b6725215","./thumbnails-v357/nsot.jpg?v=3f5feccb9c963a79","./thumbnails-v357/paeni.jpg?v=9c67a5202b537dd2","./thumbnails-v357/palmcurv.jpg?v=0f2597888ae78769","./thumbnails-v357/paraphy.jpg?v=880cbef92bfe1416","./thumbnails-v357/pcapsici.jpg?v=829fc9339bd610b5","./thumbnails-v357/peanutEarly.jpg?v=520220f44b8d1aa7","./thumbnails-v357/peanutLate.jpg?v=67bb14a0d672cd41","./thumbnails-v357/peanutRust.jpg?v=c1aeb3e81e578489","./thumbnails-v357/pecto.jpg?v=b981bc84f44e8326","./thumbnails-v357/pectoa.jpg?v=529e66cce1e784b7","./thumbnails-v357/penicillium.jpg?v=8dddcd87a2a06bb5","./thumbnails-v357/phomdur.jpg?v=49b15075ad2fe057","./thumbnails-v357/phytophthora.jpg?v=e743cfc23f025465","./thumbnails-v357/pineblack.jpg?v=520220f44b8d1aa7","./thumbnails-v357/pinfest.jpg?v=e743cfc23f025465","./thumbnails-v357/pinkfungus.jpg?v=d3e11126ad5c3d78","./thumbnails-v357/pnicotianae.jpg?v=7dda9a73ee24f3ba","./thumbnails-v357/pochonia.jpg?v=991f0efde0821b7f","./thumbnails-v357/podos.jpg?v=31e85f64e22aeef3","./thumbnails-v357/ppoly.jpg?v=a71485517efa7baa","./thumbnails-v357/protamoeba.jpg?v=444326cf4f33202c","./thumbnails-v357/protciliate.jpg?v=e780ab75bdcc92ff","./thumbnails-v357/protflag.jpg?v=61f1fb23eac05ea6","./thumbnails-v357/pseudomonas.jpg?v=880cbef92bfe1416","./thumbnails-v357/pseudoper.jpg?v=fe8389408a549fa0","./thumbnails-v357/purp.jpg?v=1d5e21cd9d372f60","./thumbnails-v357/putida.jpg?v=1242965208c24dbe","./thumbnails-v357/pvsyr.jpg?v=09550ca74fb67b6f","./thumbnails-v357/pyricularia.jpg?v=0d3368783d64f8ed","./thumbnails-v357/pythium.jpg?v=fe8389408a549fa0","./thumbnails-v357/ralstonia.jpg?v=c7274f267d86acaf","./thumbnails-v357/rhizobium.jpg?v=6c3278f07b9ffd71","./thumbnails-v357/rhizoctonia.jpg?v=6e5cb43c7a5fe168","./thumbnails-v357/rigidoporus.jpg?v=d3e11126ad5c3d78","./thumbnails-v357/sarocladium.jpg?v=49b15075ad2fe057","./thumbnails-v357/sclerot.jpg?v=bd9d7eca04c2eb48","./thumbnails-v357/scut.jpg?v=3b3ac039ec16ddc2","./thumbnails-v357/serendipita.jpg?v=efb3cc69cc571f69","./thumbnails-v357/sigatoka.jpg?v=e537101380c744ad","./thumbnails-v357/soyRust.jpg?v=24af810f5f88f60c","./thumbnails-v357/stlyd.jpg?v=3fc3d43cbdbadcc3","./thumbnails-v357/streptomyces.jpg?v=0f022f0246c5007f","./thumbnails-v357/sttox.jpg?v=bd9d7eca04c2eb48","./thumbnails-v357/tr4fusarium.jpg?v=be70f243b79c2440","./thumbnails-v357/triatr.jpg?v=641248e62cac7d3e","./thumbnails-v357/tricho.jpg?v=cf72c0770844fc02","./thumbnails-v357/trireesei.jpg?v=94d540d0fe6519c6","./thumbnails-v357/trivir.jpg?v=94d540d0fe6519c6","./thumbnails-v357/ustilago.jpg?v=89f3788d1f118ab9","./thumbnails-v357/velezensis.jpg?v=eb37645f9a4ed0d4","./thumbnails-v357/xcamp.jpg?v=0a13bf5bae2cd501","./thumbnails-v357/xoc.jpg?v=b981bc84f44e8326","./thumbnails-v357/xoo.jpg?v=880cbef92bfe1416","./thumbnails-v357/xspot.jpg?v=67383e91f27678f8","./virus-images-v358/bbtv.jpg?v=dc0ba8812f5f51d0","./virus-images-v358/cmv.jpg?v=8a3bae1841d50169","./virus-images-v358/prsv.jpg?v=b9d1447fc54262ca","./virus-images-v358/slcmv.jpg?v=2b3968a4ea5dcc56","./virus-images-v358/tmv.jpg?v=22b5bdbb2c5d4d0c","./virus-images-v358/tomv.jpg?v=809c9801da76c281","./virus-images-v358/wmv.jpg?v=b21908b705faa584","./virus-images-v358/zymv.jpg?v=7cfcedc6b3f59934","./virus-morphology-v359/bbtv.jpg?v=846672c246769a4d","./virus-morphology-v359/cmv.jpg?v=d6a2bf03b4e5b3b3","./virus-morphology-v359/prsv.jpg?v=bd0f6c8f7895d7a5","./virus-morphology-v359/slcmv.jpg?v=363ecb687ad882b3","./virus-morphology-v359/tmv.jpg?v=fd618b26a9ff7363","./virus-morphology-v359/tomv.jpg?v=aed142749165fe79","./virus-morphology-v359/wmv.jpg?v=7a8ecd4a73415614","./virus-morphology-v359/zymv.jpg?v=3a52d45a70ba7467"];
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
