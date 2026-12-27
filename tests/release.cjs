/* Public-release code checks; run with Node alongside smoke.cjs. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const dir=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const html=read('index.html'),sw=read('sw.js');
const version=html.match(/Educational reference · v([\d.]+)/)[1];
// The version trap: shell content changed but the version did not, so installed copies keep the
// old page. tools/update-cache-manifest.cjs owns the version; this fails loudly if it was not run.
{
 const swVersion=sw.match(/const VERSION='([\d.]+)'/)[1];
 assert.equal(swVersion,version,'sw.js VERSION and the edition label disagree');
 assert.ok(read('app.js').includes("!==\""+version+"\""),'app.js compares a different version');
 const imageVersions=Object.fromEntries(Object.entries(
   JSON.parse(read('image-assets.js').match(/const IMAGE_ASSET_VERSIONS=(\{.*?\});/s)[1])));
 const {shellFingerprint}=require('../tools/shell-fingerprint.cjs');
 assert.equal(sw.match(/const SHELL_FINGERPRINT='([0-9a-f]*)'/)[1],
   shellFingerprint(html,version,imageVersions),
   'Shell content changed without a version bump. Run: node tools/update-cache-manifest.cjs');
}
const assets=JSON.parse(sw.match(/const ASSETS=(\[.*?\]);/)[1]);
const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]);
const css=[...html.matchAll(/href="([^"]+\.css\?v=[^"]+)"/g)].map(m=>m[1]);
for(const name of [...scripts,...css]){
 const [file,revision]=name.split('?v=');assert.equal(revision,crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,file))).digest('hex').slice(0,16),'Content fingerprint mismatch '+name);
 assert.ok(assets.includes('./'+name),'Missing offline asset: '+name);
}
for(const asset of assets)assert.ok(fs.existsSync(path.join(dir,asset.split('?')[0])),'Missing file '+asset);
assert.equal(new Set(assets).size,assets.length);
assert.ok(html.includes("script-src 'self'")&&html.includes("object-src 'none'"));
assert.ok(html.includes('id="bnav-list" aria-haspopup="dialog" aria-controls="screens" aria-expanded="false"'));
assert.ok(!html.includes('id="menu"'),'The phone has one navigation: the bottom bar');
const events=new Map(),elements=new Map(),storage=new Map();
const noop=()=>{},ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:noop});
function el(s){if(!elements.has(s))elements.set(s,{dataset:{},style:{},attrs:{},value:'',textContent:'',innerHTML:'',listeners:{},classList:{add:noop,remove:noop,toggle:noop},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=String(v)},addEventListener(k,v){this.listeners[k]=v},querySelectorAll:()=>[],hasAttribute:()=>false,focus(){this.focused=true},scrollIntoView(){this.scrolled=true},click(){this.clicked=true},getContext:()=>ctx,width:700,height:490,showModal:noop,close:noop});return elements.get(s)}
const doc={querySelector:el,querySelectorAll:()=>[],documentElement:{lang:'en'},addEventListener(k,v){events.set(k,v)},createTreeWalker:()=>({nextNode:()=>null})};
const c=vm.createContext({console,document:doc,window:{addEventListener:noop,scrollTo:noop},navigator:{onLine:true},URLSearchParams,location:{hash:'#microbiome',search:'',protocol:'file:'},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},performance,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,matchMedia:()=>({matches:true}),NodeFilter:{SHOW_TEXT:4},setTimeout:noop});
function run(s){return vm.runInContext(s,c)}
for(const src of scripts)vm.runInContext(read(src.split('?')[0]),c,{filename:src});
async function main(){
 // Same-file imports are keyboard accessible; late reads cannot override a new sample or edit.
 assert.equal(run('v3Click({action:"import-data"})'),true);assert.ok(el('#csv-file').clicked);
 let finish;const slow={size:24,text:()=>new Promise(r=>finish=r)};
 c.slow=slow;const pending=run('importAbundanceFile(slow,$("#csv-file"))');
 assert.match(el('#data-feedback').textContent,/Reading CSV/);
 run('v3Click({action:"demo-data"})');
 finish('Taxon,Custom\nBacillus,12');await pending;
 assert.equal(el('#abundance-csv').value,run('demoCSV()'));
 assert.equal(run('abundanceResult.samples.length'),3);
 c.valid={size:24,text:async()=> 'Taxon,Actual\nBacillus,12'};
 await run('importAbundanceFile(valid,$("#csv-file"))');
 assert.equal(run('abundanceResult.samples[0].label'),'Actual');
 c.bad={size:24,text:async()=>{throw Error('read failure')}};
 await run('importAbundanceFile(bad,$("#csv-file"))');
 assert.match(el('#data-error').textContent,/Could not read CSV/);
 run('lang="zh";v3Click({action:"demo-data"})');
 assert.match(el('#data-feedback').textContent,/示例数据已加载/);
 // Notebook drafts survive a render/language change and never auto-save.
 run('lang="en";page="notebook";render()');
 el('#nobs').value='My field note <sample>';el('#ndate').value='2026-12-26';el('#ncrop').value='Durian';el('#nstatus').value='Recorded';
 el('#noteform').listeners.input();
 run('lang="zh";render()');assert.match(el('#main').innerHTML,/My field note &lt;sample&gt;/);
 assert.equal(run('notesRead().length'),0);
 assert.equal(run('v2Click({action:"notes-import"})'),true);assert.ok(el('#notes-import').clicked);
 assert.doesNotMatch(run('noteMetadata({status:"<img src=x onerror=alert(1)>",inspected:"",affected:""})'),/<img/);
 el('#noteform').listeners.submit({preventDefault:noop});assert.equal(run('notesRead().length'),1);
 assert.equal(run('notesRead()[0].observation'),'My field note <sample>');
 // Phone navigation: every screen is in the list once, and the bar names the screen on show in each language.
 const order=run('window.PHONE_NAV_ORDER');
 assert.deepEqual([...order].sort(),[...run('sections.map(s=>s[0])')].sort(),'Every screen belongs to exactly one group in phone-nav.js');
 for(const [code,col] of [['en',2],['ms',3],['zh',4]]){
  run('lang="'+code+'";document.documentElement.lang=lang');
  order.forEach((id,i)=>{
   run('go("'+id+'")');
   assert.equal(el('#bnav-name').textContent,run('sections.find(s=>s[0]==="'+id+'")['+col+']'));
   assert.match(el('#bnav-count').textContent,new RegExp('(^|\\D)'+(i+1)+'\\D'));
   assert.equal(el('#bnav-prev').disabled,i===0);assert.equal(el('#bnav-next').disabled,i===order.length-1);
   const list=el('#screens-body').innerHTML;
   assert.equal(list.split('data-screen=').length-1,order.length);
   assert.equal(list.split('aria-current=').length-1,1);assert.ok(list.includes('data-screen="'+id+'" aria-current="page"'));
   if(code==='zh')assert.doesNotMatch(list.replace(/<[^>]*>/g,''),/[a-z]{3}/i);
  });
 }
 run('lang="en";document.documentElement.lang=lang;go("home")');
 assert.equal(run('resolveAppRoute("").page'),'home');
 run('page="quiz";quizIndex=questions.length-1;quizAnswers=[];render()');events.get('click')({target:{closest:()=>({dataset:{action:'next-quiz'}})}});assert.equal(run('quizIndex'),run('questions.length-1'));
 // 161 images are independently addressable; no image bundles on startup.
 const imageAssets=JSON.parse(sw.match(/const IMAGE_ASSETS=(\[.*?\]);/)[1]);
 assert.equal(imageAssets.length,161);
 assert.equal(new Set(imageAssets).size,161);
 assert.ok(!scripts.some(f=>/thumbnail-images|virus-images|virus-morphology|crop-research.*thumbnails/.test(f)));
 /* The drawn schematics are WebP, the virus illustrations JPEG; each has to be a real picture
    of its kind and carry the hash the page asks for. */
 for(const url of imageAssets){
  const [file,revision]=url.split('?v=');const data=fs.readFileSync(path.join(dir,file));
  if(file.endsWith('.webp')){assert.equal(data.slice(0,4).toString('latin1'),'RIFF',file);assert.equal(data.slice(8,12).toString('latin1'),'WEBP',file)}
  else{assert.equal(data[0],255,file);assert.equal(data[1],216,file)}
  assert.equal(revision,crypto.createHash('sha256').update(data).digest('hex').slice(0,16))
 }
 // Simulate service worker install, upgrade, article navigation, cache hits and full download.
 const scope='https://test.example/AgriMicro/',abs=u=>new URL(typeof u==='string'?u:u.url,scope).href;
 const h={},named=new Map(),requests=new Map();let online=true;
 function makeCache(){const entries=new Map();return {entries,match:async k=>entries.get(abs(k))?.clone(),put:async(k,v)=>entries.set(abs(k),v.clone()),keys:async()=>[...entries.keys()].map(url=>new Request(url)),delete:async k=>entries.delete(abs(k))}}
 const stores={open:async k=>{if(!named.has(k))named.set(k,makeCache());return named.get(k)},keys:async()=>[...named.keys()],delete:async k=>named.delete(k)};
 const old=await stores.open('agrimicro-shell-v3.6.4'),unchanged=assets.find(x=>x.includes('data.js?v='));
 await old.put(unchanged,new Response('cached unchanged data'));
 const fetchMock=async input=>{
  const url=abs(input);requests.set(url,(requests.get(url)||0)+1);
  if(!online)throw Error('offline');
  const pathname=new URL(url).pathname;
  if(pathname.endsWith('.jpg'))return new Response(new Uint8Array([255,216,255,217]),{headers:{'content-type':'image/jpeg'}});
  if(pathname.endsWith('.webp'))return new Response(new Uint8Array([82,73,70,70]),{headers:{'content-type':'image/webp'}});
  return new Response(pathname.endsWith('index.html')?'network shell':'network response');
 };
 const sc=vm.createContext({self:{addEventListener(k,v){h[k]=v},skipWaiting:async()=>{},clients:{claim:async()=>{}},registration:{scope}},caches:stores,Request,Response,URL,fetch:fetchMock});
 vm.runInContext(sw,sc);
 function waitEvent(name,payload={}){let task;h[name]({...payload,waitUntil:p=>task=p});return task}
 await waitEvent('install');assert.equal(requests.get(abs(unchanged))||0,0,'unchanged database should be reused from previous shell');
 await waitEvent('activate');assert.ok(!named.has('agrimicro-shell-v3.6.4'));
 const get=(url,mode='cors')=>{let result;h.fetch({request:{method:'GET',mode,url:abs(url)},respondWith:p=>result=p});return result};
 const navBefore=requests.get(abs('./'))||0;
 assert.equal(await (await get('./','navigate')).text(),'network shell');
 assert.equal(requests.get(abs('./'))||0,navBefore);
 const img=imageAssets[0];await get(img);await get(img);
 assert.equal(requests.get(abs(img)),1,'second image request must come from cache');
 online=false;assert.equal((await get(img)).ok,true);
 assert.equal(await (await get('./','navigate')).text(),'network shell');
 online=true;const msgs=[],source={postMessage:x=>msgs.push(x)};
 await waitEvent('message',{data:{type:'cache-all-images'},source});
 assert.equal(msgs.at(-1).cached,161);assert.equal(msgs.at(-1).state,'complete');
 assert.equal(requests.get(abs(img)),1,'bulk download skips previously cached image');
 const before=[...requests.values()].reduce((a,b)=>a+b,0);
 await waitEvent('message',{data:{type:'cache-all-images'},source});
 assert.equal([...requests.values()].reduce((a,b)=>a+b,0),before,'repeat bulk download performs no fetches');
 online=false;assert.equal((await get(imageAssets.at(-1))).ok,true);
 online=true;await get(img+'&retry=123');assert.equal(requests.get(abs(img)),2);
 online=false;assert.equal((await get(img+'&retry=456')).ok,true,'failed explicit retry preserves good cached copy');
 // Explicit newer URL can fetch online but never replaces this release's cached index.
 online=true;assert.equal(await (await get('./?v=99.0.0','navigate')).text(),'network response');
 online=false;assert.equal(await (await get('./','navigate')).text(),'network shell');
 console.log('PASS: release versions/assets, CSP, CSV import races/failure, translated feedback, notebook draft/save/escaping, accessible imports, phone navigation, quiz guard, coherent offline snapshot, stable database reuse, all image cache hits and offline download.');
}
main().catch(err=>{console.error(err);process.exitCode=1});
