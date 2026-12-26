/* Public-release code checks; run with Node alongside smoke.cjs. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const html=read('index.html'),sw=read('sw.js');
const version=html.match(/Educational reference · v([\d.]+)/)[1];
const assets=JSON.parse(sw.match(/const ASSETS=(\[.*?\]);/)[1]);
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const css=[...html.matchAll(/href="([^"]+\.css\?v=[^"]+)"/g)].map(m=>m[1]);
for(const name of [...scripts,...css]){
 assert.ok(name.endsWith('?v='+version),'Version mismatch: '+name);
 assert.ok(assets.includes('./'+name),'Missing offline asset: '+name);
}
for(const asset of assets)assert.ok(fs.existsSync(path.join(dir,asset.split('?')[0])),'Missing file '+asset);
assert.equal(new Set(assets).size,assets.length);
assert.ok(html.includes("script-src 'self'")&&html.includes("object-src 'none'"));
assert.ok(html.includes('aria-controls="sidebar"')&&html.includes('aria-expanded="false"'));
const events=new Map(),elements=new Map(),storage=new Map();
const noop=()=>{},ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:noop});
function el(s){if(!elements.has(s))elements.set(s,{dataset:{},attrs:{},value:'',textContent:'',innerHTML:'',listeners:{},classList:{add:noop,remove:noop,toggle:noop},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=String(v)},addEventListener(k,v){this.listeners[k]=v},querySelectorAll:()=>[],hasAttribute:()=>false,focus(){this.focused=true},scrollIntoView(){this.scrolled=true},click(){this.clicked=true},getContext:()=>ctx,width:700,height:490,showModal:noop,close:noop});return elements.get(s)}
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
 assert.equal(el('#abundance-csv').value,run('demoCSV'));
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
 // Mobile navigation disclosure and quiz invalid state.
 run('lang="en";go("home")');el('#menu').onclick();assert.equal(el('#menu').getAttribute('aria-expanded'),'true');
 events.get('keydown')({key:'Escape',preventDefault:noop});assert.equal(el('#menu').getAttribute('aria-expanded'),'false');assert.ok(el('#menu').focused);
 assert.equal(run('resolveAppRoute("").page'),'home');
 run('page="quiz";quizIndex=questions.length-1;quizAnswers=[];render()');events.get('click')({target:{closest:()=>({dataset:{action:'next-quiz'}})}});assert.equal(run('quizIndex'),run('questions.length-1'));
 // Install a consistent offline cache; never poison it with a newer HTML shell.
 const h={},cached=new Map([['./index.html',{body:'cached release'}]]);let online=true,network={ok:true,body:'newer server release'};
 const cache={addAll:async reqs=>assert.ok(reqs.length===assets.length),match:async k=>cached.get(typeof k==='string'?k:k.url),put:async(k,v)=>cached.set(k,v)};
 const sc=vm.createContext({self:{addEventListener(k,v){h[k]=v},skipWaiting:async()=>{},clients:{claim:async()=>{}},registration:{scope:'https://test.example/AgriMicro/'}},caches:{open:async()=>cache,keys:async()=>[],delete:async()=>true},Request:class{constructor(url){this.url=url}},Response:{error:()=>({error:true})},fetch:async()=>{if(!online)throw Error('offline');return network}});
 vm.runInContext(sw,sc);
 let wait;h.install({waitUntil:p=>wait=p});await wait;
 const request={method:'GET',mode:'navigate',url:'https://test.example/AgriMicro/?v=next'};
 const call=()=>{let result;h.fetch({request:undefined,request:request,respondWith:p=>result=p});return result};
 assert.equal((await call()).body,'newer server release');
 online=false;assert.equal((await call()).body,'cached release');assert.equal(cached.get('./index.html').body,'cached release');
 console.log('PASS: release versions/assets, CSP, CSV import races/failure, translated feedback, notebook draft/save/escaping, accessible imports and navigation, quiz guard, coherent offline snapshot.');
}
main().catch(err=>{console.error(err);process.exitCode=1});
