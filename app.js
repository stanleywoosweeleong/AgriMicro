'use strict';
/* Some controls outlive the part of the screen that is rebuilt as the reader types, so
   binding them again would run the same handler twice, and then three times, for one
   keystroke. A control keeps a mark saying it is already listening. */
function bindOnce(el,type,fn){
 if(!el)return el;
 const mark='bound'+type;
 if(el.dataset&&el.dataset[mark])return el;
 if(el.dataset)el.dataset[mark]='1';
 el.addEventListener(type,fn);
 return el;
}
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}},put=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
let page='home',lang=get('agrimicro-lang','en'),saved=get('agrimicro-saved',[]),filter='All',crop='All crops',query='',selected='bacillus',zoom=1,stain='natural',rootMode=0,cycleMode='Nitrogen',cycleStep=0,controlMode=0,controlPlay=!matchMedia("(prefers-reduced-motion: reduce)").matches,labTab='cfu',quizIndex=0,quizAnswers=[],raf=0;
if(!Array.isArray(saved))saved=[];if(!['en','ms','zh'].includes(lang))lang='en';
const names={en:2,ms:3,zh:4},t=(en,ms,zh)=>lang==='ms'?ms:lang==='zh'?zh:en,sectionName=id=>sections.find(s=>s[0]===id)?.[names[lang]]||id;
/* A screen whose own controls say what it does needs no sentence under its title. */
const heading=(title,desc)=>'<div class="intro"><h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>';
const btn=(label,action,cls='secondary')=>'<button class="btn '+cls+'" data-action="'+action+'">'+label+'</button>';
const field=(label,value)=>'<div class="field"><b>'+label+'</b><p>'+value+'</p></div>';
const note=s=>'<div class="note">'+s+'</div>';
const nav=()=>{ $('#nav').innerHTML='<div class="navhead">'+t('Laboratory','Makmal','实验室')+'</div>'+sections.map(s=>'<button class="'+(page===s[0]?'active':'')+'" data-page="'+s[0]+'" '+(page===s[0]?'aria-current="page"':'')+'><span class="navicon">'+s[1]+'</span>'+s[names[lang]]+'</button>').join('');$('#breadcrumb').textContent=sectionName(page);$('#language').value=lang;$('#region-label').textContent=t('🌿 Tropical agriculture','🌿 Pertanian tropika','🌿 热带农业');$('#brand-subtitle').textContent=t('AGRICULTURAL MICROBIOLOGY','MIKROBIOLOGI PERTANIAN','农业微生物学');$('#edition-label').textContent=t('Educational reference','Rujukan pendidikan','教学参考')+' · v3.6.84';$('#app-footer').textContent=t('AgriMicro · Education and exploration, not a diagnostic or treatment service.','AgriMicro · Pendidikan dan penerokaan, bukan perkhidmatan diagnosis atau rawatan.','探索微生物 · 用于教学与探索，不提供诊断或治疗服务。');$('#sidebar').setAttribute('aria-label',t('Navigation','Navigasi','导航'));$('#skip-main').textContent=t('Skip to content','Langkau ke kandungan','跳至主要内容');$('#detail').setAttribute('aria-label',t('Organism details','Butiran organisma','微生物详情'));$('#language').setAttribute('aria-label',t('Language','Bahasa','语言'));if(window.localizeShell)window.localizeShell();if(window.updatePhoneNav)window.updatePhoneNav(page);$('#closedetail').setAttribute('aria-label',t('Close details','Tutup butiran','关闭详情'));labelTopButtons()};
function resolveAppRoute(id){
 if(!id)return {page:'home',hash:'home'};
 const modes={"microscope":"optical","microscope/3d":"3d","microscope/compare":"compare","model3d":"3d"};
 if(Object.hasOwn(modes,id))return {page:"microscope",mode:modes[id],hash:id==="model3d"?"microscope/3d":id};
 return sections.some(s=>s[0]===id)?{page:id,hash:id}:null;
}
function applyAppRoute(route){page=route.page;if(route.mode)microscopyMode=route.mode}
/* Leaving a screen notes how far down it was, so Back can return to the same place. */
function noteScroll(){if(typeof history!=='undefined'&&history.replaceState)history.replaceState(Object.assign({},history.state,{y:window.scrollY||0}),'')}
/* replace: take over the current history step (the open list of screens) instead of adding one. */
function go(id,replace=false){const route=resolveAppRoute(id);if(!route)return;for(const key of [...foldOpen])if(key.startsWith(route.page+'|'))foldOpen.delete(key);applyAppRoute(route);if(replace)history.replaceState(null,'','#'+route.hash);else{noteScroll();location.hash=route.hash}render();window.scrollTo(0,0);$('#main').focus?.({preventScroll:true})}
function switchMicroscopyMode(mode){
 const hash={optical:"microscope","3d":"microscope/3d",compare:"microscope/compare"}[mode];
 if(!hash||page!=="microscope"||microscopyMode===mode)return;
 microscopyMode=mode;location.hash=hash;render();
 document.querySelector('[data-microscopy-mode="'+mode+'"]')?.focus?.({preventScroll:true});
}
/* What the reader last chose on each screen, kept so the app opens where they left it. Only
   the one-of-many picks are kept, never a search or a filter: a list that opened filtered
   would look short, and the reader could not see why. A pick that no longer exists, from an
   older release or a hand-edited store, falls back to the screen's own default. */
const PICK_KEY="agrimicro-picks";
let pickWritten="";
function pickSlots(){
 const known=id=>typeof profileById==="function"&&!!profileById(id);
 const within=(v,list)=>Number.isInteger(v)&&v>=0&&Array.isArray(list)&&v<list.length;
 return {
  crop:[()=>atlasKey,v=>{atlasKey=v},v=>typeof cropAtlas!=="undefined"&&cropAtlas.some(c=>c.key===v)],
  microbe:[()=>selected,v=>{selected=v},known],
  view:[()=>microscopyMode,v=>{microscopyMode=v},v=>["optical","3d","compare"].includes(v)],
  colour:[()=>stain,v=>{stain=v},v=>["natural","gram"].includes(v)],
  compare:[()=>compareIds,v=>{compareIds=v.slice()},v=>Array.isArray(v)&&v.length>=2&&v.length<=3&&v.every(known)],
  pathogen:[()=>moaPathogen,v=>{moaPathogen=v},known],
  /* The FRAC code follows the ingredient, so only the ingredient is kept and the two agree. */
  ingredient:[()=>efficacyIngredient,v=>{efficacyIngredient=v},v=>typeof ingredientEntry==="function"&&!!ingredientEntry(v)],
  lookup:[()=>fungicideMode,v=>{fungicideMode=v},v=>["pathogen","ingredient"].includes(v)],
  infection:[()=>infectionIndex,v=>{infectionIndex=v},v=>within(v,typeof infectionRoutes!=="undefined"?infectionRoutes:null)],
  defence:[()=>defenceIndex,v=>{defenceIndex=v},v=>within(v,typeof defences!=="undefined"?defences:null)],
  cycle:[()=>cycleMode,v=>{cycleMode=v},v=>typeof cyclesData!=="undefined"&&Object.prototype.hasOwnProperty.call(cyclesData,v)],
  lab:[()=>labTab,v=>{labTab=v},v=>["cfu","diversity","growth"].includes(v)],
  roots:[()=>rootMode,v=>{rootMode=v},v=>within(v,typeof rootInfo!=="undefined"?rootInfo:null)],
  control:[()=>controlMode,v=>{controlMode=v},v=>within(v,typeof ctrl!=="undefined"?ctrl:null)]
 };
}
function applyPicks(){
 const stored=get(PICK_KEY,null);
 if(!stored||typeof stored!=="object"||Array.isArray(stored))return;
 const slots=pickSlots();
 for(const name of Object.keys(slots)){
  const [,set,ok]=slots[name];
  try{const value=stored[name];if(value!==undefined&&ok(value))set(value)}catch{}
 }
 pickWritten=picksNow(slots);
}
function picksNow(slots){
 const now={};
 for(const name of Object.keys(slots)){try{now[name]=slots[name][0]()}catch{}}
 return JSON.stringify(now);
}
/* Called after every screen is drawn, so a pick made anywhere is kept without each button
   having to remember to save. The store is only written when something actually changed. */
function rememberPicks(){
 try{
  const text=picksNow(pickSlots());
  if(text===pickWritten)return;
  pickWritten=text;put(PICK_KEY,JSON.parse(text));
 }catch{}
}
function render(){cancelAnimationFrame(raf);cardObserver?.disconnect();nav();const renders={home,encyclopedia,microscope,rhizosphere,cycles,biocontrol,lab,quiz,references,bioinputs,crops:cropAtlasPage,compare:comparePage,glossary:glossaryPage,notebook:notebookPage,conditions:conditionsPage,microbiome:microbiomePage,infection:infectionPage,fungicides:moaPage};$('#main').innerHTML=renders[page]();bindPage();if(page==='encyclopedia'){drawCards();if(navigator.serviceWorker&&imageCacheState.state!=="downloading"&&imageCacheState.state!=="starting")requestImageCache("image-cache-status");}if(page==='microscope'&&microscopyMode!=='3d')drawScope();if(page==='rhizosphere')drawRoots();if(page==='cycles')drawCycle();if(page==='biocontrol'){bioBind();drawControl()}if(page==='lab')calcLab();v2Bind();v3Bind();visualBind();localize($('#main'));rememberPicks();}
/* The overview is the app's cover: what it is, what is inside and how to get around.
   Nothing on it opens another screen; that is the job of the bottom bar and the side menu. */
function coverInsideHTML(){
 return (window.PHONE_NAV_GROUPS||[]).filter(g=>g[0]).map(([en,ms,zh,screens])=>plainFoldHTML(t(en,ms,zh),screens.map(s=>sectionName(s[0]).replace(/&/g,'&amp;')).join(t(', ',', ','、')),
  '<dl class="cover-list">'+screens.map(([id,sen,sms,szh])=>{const more=modules.find(m=>m[0]===id);return '<div><dt>'+sectionName(id).replace(/&/g,'&amp;')+'</dt><dd>'+t(sen,sms,szh)+t('. ','. ','。')+(more?L(more[3]):'')+'</dd></div>'}).join('')+'</dl>')).join('');
}
function coverGuideHTML(){
 const icon=d=>'<span class="cover-key" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
 const step=(bar,arrow)=>'<span class="cover-key" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+bar+'" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="'+arrow+'" fill="currentColor"/></svg></span>';
 const row=(key,text,cls='')=>'<li'+(cls?' class="'+cls+'"':'')+'>'+key+'<span>'+text+'</span></li>';
 return '<ul class="cover-guide">'+
  row(icon('M4 6h16M4 12h16M4 18h10'),t('Tap the screen name at the bottom to see the list of all screens.','Ketik nama skrin di bahagian bawah untuk melihat senarai semua skrin.','点底部的页面名称，就会打开全部页面的列表。'),'on-phone')+
  row(step('M6 5v14','M19 5.5v13L9 12z')+step('M18 5v14','M5 5.5v13L15 12z'),t('Go to the screen before or after this one.','Pergi ke skrin sebelum atau selepas skrin ini.','到上一页或下一页。'),'on-phone')+
  row(icon('M4 6h16M4 12h16M4 18h10'),t('The menu on the left lists every screen. Click one to open it.','Menu di sebelah kiri menyenaraikan semua skrin. Klik satu untuk membukanya.','左边的菜单列出全部页面，点一下就打开。'),'on-wide')+
  row(icon('M5 4.5h14M12 20V9.5M6.5 14.5 12 9l5.5 5.5'),t('Jump back to the top. This button shows once you have scrolled down.','Kembali ke atas halaman. Butang ini muncul selepas anda menatal ke bawah.','回到页面顶部。往下滑动后，这个按钮就会出现。'))+
  row(icon('M12 5v14M5 12h14'),t('Open more on the same page. Tap again to fold it up.','Buka maklumat lanjut di halaman yang sama. Ketik lagi untuk melipatnya.','在原处展开更多内容，再点一下就收起。'))+
  row(icon('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M9.5 10.5h.01M14.5 9.5h.01M13 15h.01'),t("Tap any microbe's name to see its profile. Close it and you are back at the same spot.",'Ketik nama mana-mana mikrob untuk melihat profilnya. Tutup dan anda kembali ke tempat yang sama.','点任何微生物的名称，就能看它的档案；关闭后回到原来的位置。'))+'</ul>';
}
function home(){return '<section class="hero"><div class="inner"><div class="eyebrow">'+t('YOUR VIRTUAL FIELD LAB','MAKMAL LAPANGAN MAYA','你的虚拟田间实验室')+'</div><h1>'+t('Discover the hidden life of soil.','Terokai hidupan tersembunyi tanah.','探索土壤中的微观生命。')+'</h1><p>'+t('Explore microbial diversity, plant–microbe interactions and the science behind healthier tropical crops.','Terokai kepelbagaian mikrob dan interaksi tumbuhan dengan mikrob.','探索微生物多样性、植物与微生物的相互作用。')+'</p></div></section>'+'<section class="card cover-about"><h2>'+t('What this app is','Apakah aplikasi ini','这是什么软件')+'</h2><p>'+t('AgriMicro is a pocket encyclopaedia of the microbes in tropical farming. It covers the bacteria, fungi, water moulds and viruses that feed, protect or harm crops, with pictures, explanations and the studies behind them.','AgriMicro ialah ensiklopedia poket tentang mikrob dalam pertanian tropika. Ia merangkumi bakteria, kulat, oomiset dan virus yang menyuburkan, melindungi atau merosakkan tanaman, lengkap dengan gambar, penerangan dan kajian di sebaliknya.','探索微生物是一本热带农业微生物的口袋百科，介绍滋养、保护或危害作物的细菌、真菌、卵菌和病毒，配有图片、说明和研究依据。')+'</p><p>'+t('Use it to learn and to look things up. It does not diagnose a sick plant or prescribe a treatment.','Gunakannya untuk belajar dan merujuk. Ia tidak mendiagnosis tanaman yang sakit atau menetapkan rawatan.','它用来学习和查阅，不诊断病株，也不开防治处方。')+'</p></section>'+'<div class="stats"><div class="stat"><span class="bubble">◉</span><div><b>'+microbes.length+'</b><small>'+t('Microbial profiles','Profil mikrob','微生物档案')+'</small></div></div><div class="stat"><span class="bubble">⚗</span><div><b>'+cropAtlas.length+'</b><small>'+t('Tropical crop guides','Panduan tanaman tropika','热带作物指南')+'</small></div></div><div class="stat"><span class="bubble">♧</span><div><b>'+Object.keys(refs).length+'</b><small>'+t('Reading references','Rujukan bacaan','阅读文献')+'</small></div></div></div>'+'<section class="cover-part"><h2>'+t("What's inside",'Apa yang ada di dalam','里面有什么')+'</h2>'+coverInsideHTML()+'</section><section class="card cover-part"><h2>'+t('How to get around','Cara menggunakannya','怎样使用')+'</h2>'+coverGuideHTML()+'</section><section class="feature"><div class="sectionhead"><h2>Featured microorganisms</h2></div><div class="cards">'+['bacillus','tricho','ganoderma'].map(id=>microCard(microbes.find(m=>m.id===id))).join('')+'</div></section>'}
/* Use actual standalone JPEG files, with embedded local copies as an offline
 * fallback. Keep only one compact directory page in the DOM at a time. */
const THUMB_PAGE_SIZE=12;
let searchTimer=0;
let thumbPage=1,thumbPages=1,thumbFilterKey="",thumbRetry=0;
function thumbnailData(m,variant="morphology"){
 if(m.type==="Virus"){
  const data=variant==="symptoms"?(typeof VIRUS_IMAGES!=="undefined"?VIRUS_IMAGES:null):(typeof VIRUS_MORPHOLOGY_IMAGES!=="undefined"?VIRUS_MORPHOLOGY_IMAGES:null);
  return data&&Object.prototype.hasOwnProperty.call(data,m.id)?data[m.id]:"";
 }
 return typeof THUMBNAIL_IMAGES!=="undefined"&&Object.prototype.hasOwnProperty.call(THUMBNAIL_IMAGES,m.id)?THUMBNAIL_IMAGES[m.id]:"";
}
function thumbnailFile(id,variant="morphology"){
 /* The drawn schematics are WebP at twice the size they used to be, so a card stays sharp on
    a phone without doubling what a reader downloads. The virus illustrations are photographs
    of a sort and stay as they are. */
 const virus=Object.prototype.hasOwnProperty.call(virusVisualInfo,id);
 const dir=virus?(variant==="symptoms"?"virus-images-v358/":"virus-morphology-v359/"):"thumbnails-v382/";
 return dir+encodeURIComponent(id)+(virus?".jpg":".webp");
}
function thumbnailURL(m,variant="morphology",retry=false){
 const file=thumbnailFile(m.id,variant),revision=typeof IMAGE_ASSET_VERSIONS!=="undefined"?IMAGE_ASSET_VERSIONS[file]:null;
 return file+(revision?"?v="+revision:"")+(retry?(revision?"&":"?")+"retry="+Date.now():"");
}
function microThumbnail(m,variant="morphology",eager=true,retry=false){
 const virus=m.type==="Virus",symptoms=virus&&variant==="symptoms";
 const caption=symptoms?t("AI illustration · crop symptoms & viral particles","Ilustrasi AI · gejala tanaman & zarah virus","AI 科普插图 · 作物病症与病毒颗粒"):virus?t("AI virion illustration · not to scale","Ilustrasi AI virion · bukan skala sebenar","AI 科普插图 · 病毒颗粒形态 · 非比例图"):SPECIES_ART.has(m.id)?t("Species drawing · not to scale","Lukisan spesies · bukan skala","该物种示意图 · 非比例图"):t("Group shape · not to scale","Bentuk kumpulan · bukan skala","该类群示意图 · 非比例图");
 const description=symptoms?t("Educational illustration of crop symptoms and virus particle morphology: "+m.name,"Ilustrasi pendidikan gejala tanaman dan morfologi zarah virus: "+m.name,"作物病症与病毒颗粒结构科普图："+(m.zh||m.name)):virus?t("AI illustration of virion morphology: "+m.name,"Ilustrasi AI morfologi virion: "+m.name,"AI 病毒颗粒形态示意图："+(m.zh||m.name)):t("Illustration of "+m.name,"Ilustrasi "+m.name,"形态示意图："+(m.zh||m.name));
 const src=thumbnailURL(m,variant,retry);
 return '<figure class="micro-thumbnail'+(symptoms?' virus-symptom-art':'')+'" data-image-id="'+esc(m.id)+'" data-image-variant="'+esc(variant)+'"><img class="thumbnail-art" data-thumbnail="'+esc(m.id)+'" data-visual="'+(symptoms?"symptoms":"morphology")+'" data-source="file" src="'+esc(src)+'" width="'+(virus?600:400)+'" height="'+(symptoms?300:virus?240:160)+'" alt="'+esc(description)+'" loading="'+(eager?"eager":"lazy")+'" decoding="async"><figcaption>'+esc(caption)+'</figcaption></figure>';
}
function updateThumbnailStatus(){
 const status=document.querySelector("#thumbnail-status");if(!status)return;
 const figures=Array.from(document.querySelectorAll("#microresults .micro-thumbnail"));
 const ready=figures.filter(f=>{const i=f.querySelector("img");return i?i.complete&&i.naturalWidth>0:!!f.querySelector("canvas[data-painted=true]")}).length;
 const failed=figures.filter(f=>f.dataset.failed==="true").length;
 if(!figures.length){status.textContent="";return}
 status.textContent=t("Images ready: ","Imej tersedia: ","图片已就绪：")+ready+"/"+figures.length+(failed?" · "+failed+" "+t("using fallback / unavailable","sandaran / tidak tersedia","备用图 / 不可用"):"");
}
function recoverThumbnail(image){
 const id=image?.dataset?.thumbnail,m=id&&profileById(id);
 if(!m||!image.parentNode)return;
 if(image.parentNode.dataset)image.parentNode.dataset.failed="true";
 // Prefer an independent embedded JPEG if the HTTP request failed.
 const variant=image.dataset.visual==="symptoms"?"symptoms":"morphology",data=thumbnailData(m,variant);
 if(image.dataset.source!=="embedded"&&data){
  image.dataset.source="embedded";image.src="data:image/jpeg;base64,"+data;return;
 }
 // A failed symptom illustration must not be replaced with a misleading virion-only image.
 if(variant==="symptoms"){
  const message=document.createElement("div");message.className="thumbnail-unavailable";message.setAttribute("role","status");message.textContent=t("Symptom illustration unavailable — see the evidence links below.","Ilustrasi gejala tidak tersedia — lihat pautan bukti di bawah.","病症插图暂不可用 — 请参阅下方文献。");image.replaceWith(message);return;
 }
 const canvas=document.createElement("canvas");canvas.className="thumbnail-fallback";canvas.width=400;canvas.height=160;
 canvas.dataset.micro=m.id;canvas.setAttribute("aria-label",image.alt||m.name);
 try{paintMicro(canvas,m,1,100,"natural",false);canvas.dataset.painted="true";const caption=image.parentNode.querySelector?.("figcaption");if(caption)caption.textContent=t("Offline fallback schematic · not to scale","Skema sandaran luar talian · bukan skala sebenar","离线备用示意图 · 非比例图");image.replaceWith(canvas)}
 catch(error){
  const message=document.createElement("div");message.className="thumbnail-unavailable";message.setAttribute("role","status");
  message.textContent=t("Illustration unavailable — open the profile","Ilustrasi tidak tersedia — buka profil","示意图暂不可用 — 请打开档案");image.replaceWith(message);
 }
 updateThumbnailStatus();
}
function retryThumbnails(){
 document.querySelectorAll('.micro-thumbnail[data-failed="true"]').forEach(f=>{const m=profileById(f.dataset.imageId);if(m)f.outerHTML=microThumbnail(m,f.dataset.imageVariant,true,true)});
 updateThumbnailStatus();
}
document.addEventListener("error",event=>{if(event.target?.matches?.("img[data-thumbnail]"))recoverThumbnail(event.target)},true);
document.addEventListener("load",event=>{if(event.target?.matches?.("img[data-thumbnail]")){updateThumbnailStatus();scheduleImageCacheStatus()}},true);
let imageCacheState={state:"ready",cached:null,total:typeof IMAGE_ASSET_VERSIONS!=="undefined"?Object.keys(IMAGE_ASSET_VERSIONS).length:161};
function offlineImageControls(){
 const mb=typeof IMAGE_TOTAL_BYTES!=="undefined"?(IMAGE_TOTAL_BYTES/1e6).toFixed(1):"";
 return '<section class="offline-images card"><div><strong>'+t("Offline image cache","Cache imej luar talian","离线图片缓存")+'</strong><p id="image-cache-status" role="status">'+esc(imageCacheLabel())+'</p></div><button id="cache-images-button" class="btn ghost" data-action="cache-all-images" '+(["starting","downloading","unsupported"].includes(imageCacheState.state)||imageCacheState.cached===imageCacheState.total?'disabled':'')+'>'+t("Download all images","Muat turun semua imej","下载所有图片")+(mb?" · "+mb+" MB":"")+'</button></section>';
}
function imageCacheLabel(){
 const state=imageCacheState,c=state.cached,total=state.total;
 if(state.state==="unsupported")return t("Offline caching is unavailable in this browser.","Cache luar talian tidak tersedia dalam pelayar ini.","此浏览器不支持离线缓存。");
 if(state.state==="starting")return t("Preparing offline caching…","Menyediakan cache luar talian…","正在准备离线缓存…");
 if(state.state==="downloading")return t("Downloading missing images: ","Memuat turun imej yang belum tersedia: ","正在下载缺失图片：")+(c??0)+"/"+total;
 if(state.state==="partial")return t("Saved ","Disimpan ","已缓存 ")+(c??0)+"/"+total+t(" · retry to download the rest."," · cuba lagi untuk imej selebihnya."," · 重试下载其余图片。");
 if(c===total)return t("All "+total+" images cached on this device.","Semua "+total+" imej dicache pada peranti ini.","本机已缓存全部 "+total+" 张图片。");
 return (c===null?"":c+"/"+total+" · ")+t("Viewed images are cached when available. Download the rest on Wi-Fi for offline use.","Imej yang dilihat dicache. Muat turun selebihnya melalui Wi-Fi untuk kegunaan luar talian.","已查看的图片会尽可能缓存；建议通过 Wi-Fi 下载其余图片供离线使用。");
}
function updateImageCacheUI(){
 const p=$("#image-cache-status"),b=$("#cache-images-button");
 if(p)p.textContent=imageCacheLabel();
 if(b)b.disabled=imageCacheState.state==="starting"||imageCacheState.state==="downloading"||imageCacheState.state==="unsupported"||imageCacheState.cached===imageCacheState.total;
}
function requestImageCache(type){
 const sw=navigator.serviceWorker;
 if(!sw){imageCacheState.state="unsupported";updateImageCacheUI();return}
 if(type==="cache-all-images"){imageCacheState.state="starting";updateImageCacheUI()}
 if(sw.controller){sw.controller.postMessage({type});return}
 sw.ready.then(r=>r.active?.postMessage({type})).catch(()=>{imageCacheState.state="unsupported";updateImageCacheUI()});
}
let cacheStatusTimer=0;
function scheduleImageCacheStatus(){
 if(!navigator.serviceWorker||typeof clearTimeout==="undefined")return;
 clearTimeout(cacheStatusTimer);
 cacheStatusTimer=setTimeout(()=>{if(page==="encyclopedia"&&imageCacheState.state!=="downloading"&&imageCacheState.state!=="starting")requestImageCache("image-cache-status")},450);
}
function configureOffline(){
 const sw=navigator.serviceWorker;if(!sw||!location.protocol.startsWith("http")){imageCacheState.state="unsupported";if(page==="encyclopedia")updateImageCacheUI();return}

 sw.addEventListener("message",e=>{
  if(e.data?.type!=="image-cache-state")return;
  const {state,cached,total}=e.data;
  if(!Number.isInteger(cached)||!Number.isInteger(total)||cached<0||cached>total||total<1)return;
  imageCacheState={state,cached,total};if(page==="encyclopedia")updateImageCacheUI();
  if(e.data.version&&e.data.version!=="3.6.84"){const panel=$("#app-update");if(panel){panel.hidden=false;$("#update-message").textContent=t("An update is ready. Save any unsaved work before reloading.","Kemas kini tersedia. Simpan kerja sebelum memuat semula.","新版本已就绪。请保存未完成的工作后重新加载。");$("#update-now").textContent=t("Reload app","Muat semula aplikasi","重新加载");$("#update-now").onclick=()=>location.reload()}}
 });
 sw.addEventListener("controllerchange",()=>{
  requestImageCache(imageCacheState.state==="starting"?"cache-all-images":"image-cache-status");
  // Cache the artwork already visible during the first, uncontrolled visit.
  const urls=Array.from(document.querySelectorAll('img[data-thumbnail]')).filter(i=>i.complete&&i.naturalWidth>0&&i.dataset.source==="file").map(i=>i.currentSrc||i.src);
  if(urls.length)sw.controller?.postMessage({type:"cache-viewed-images",urls});
 });
 sw.register("./sw.js").then(reg=>{if(page==="encyclopedia")requestImageCache("image-cache-status");if(navigator.onLine)reg.update().catch(()=>{})}).catch(()=>{imageCacheState.state="unsupported";updateImageCacheUI()});
}
function thumbnailPagination(total){
 if(total<=THUMB_PAGE_SIZE)return "";
 const current=t("Page ","Halaman ","第 ")+thumbPage+(lang==="zh"?" 页 / ":" / ")+thumbPages;
 return '<nav class="thumbnail-pagination" aria-label="'+esc(t("Encyclopedia pages","Halaman ensiklopedia","百科分页"))+'"><button class="btn ghost" data-thumb-page="'+(thumbPage-1)+'" '+(thumbPage===1?"disabled":"")+'>'+t("← Previous","← Sebelumnya","← 上一页")+'</button><span>'+current+'</span><button class="btn ghost" data-thumb-page="'+(thumbPage+1)+'" '+(thumbPage===thumbPages?"disabled":"")+'>'+t("Next →","Seterusnya →","下一页 →")+'</button></nav>';
}
function microNameHTML(m,tag="h3"){
 const local=localOrganismName(m),reference=taxonReferenceHTML(m);
 return '<'+tag+' class="micro-name '+(local?"localized-name":"")+'">'+(local?localNameHTML(m):scientificHTML(m))+'</'+tag+'>'+(local&&reference?'<div class="micro-alternate">'+reference+'</div>':"");
}
const microCard=(m,index=0)=>'<article class="card microcard" data-micro-card="'+esc(m.id)+'">'+microThumbnail(m,'morphology',index<2)+'<div class="microbody"><div class="row"><span class="badge '+m.role+'">'+L(m.role)+'</span><small class="subtle">'+L(m.type)+'</small></div><div class="micro-name-block">'+microNameHTML(m)+'</div><p>'+esc(P(m,'desc'))+'</p><div class="row micro-actions"><button class="btn ghost" data-detail="'+m.id+'">'+L("View profile")+'</button><button class="star '+(saved.includes(m.id)?'saved':'')+'" data-save="'+m.id+'" aria-label="'+L(saved.includes(m.id)?'Remove favourite':'Save favourite')+'">'+(saved.includes(m.id)?'★':'☆')+'</button></div></div></article>';

function encyclopedia(){
 let crops=['All crops',...new Set([...cropAtlas.map(c=>c.key),'Maize','Vegetables','Mango','Soybean','Compost','Wetlands','Tomato','Potato','Cucumber','Cabbage','Melon','Sugarcane','Watermelon'])];
 const cropLabel=c=>cropAtlas.find(x=>x.key===c)?cropName(cropAtlas.find(x=>x.key===c)):L(c);
 let functions=['All functions','Nitrogen fixation','Nutrient cycling','Biocontrol','Plant disease','Root symbiosis','Decomposition','Growth promotion'];
 return heading(sectionName('encyclopedia'),'Search microorganisms by name, agricultural role or crop. Each profile includes a reading reference.')+
 '<div class="searchbar"><input id="search" type="search" placeholder="Search microbes, crops, functions..." value="'+esc(query)+'" aria-label="Search microorganisms"><select id="crop" aria-label="Crop filter">'+crops.map(c=>'<option value="'+esc(c)+'" '+(c===crop?'selected':'')+'>'+esc(cropLabel(c))+'</option>').join('')+'</select><select id="function-filter" aria-label="Functions">'+functions.map(f=>'<option value="'+f+'" '+(f===functionalFilter?'selected':'')+'>'+L(f)+'</option>').join('')+'</select></div>'+
 '<div class="chips">'+['All','Beneficial','Pathogen','Variable','Bacterium','Fungus','Oomycete','Archaeon','Cyanobacterium','Protist','Virus','Favourites'].map(f=>'<button class="chip '+(filter===f?'active':'')+'" data-filter="'+f+'">'+L(f)+'</button>').join('')+'</div><div class="row filterline"><p class="subtle" id="count"></p><div class="row"><label class="subtle" for="sort">'+L('Sort')+'</label><select id="sort"><option value="featured" '+(sortMode==='featured'?'selected':'')+'>'+L('Featured')+'</option><option value="az" '+(sortMode==='az'?'selected':'')+'>'+L('Name A–Z')+'</option></select><button class="btn ghost" data-action="clear-filters">'+L('Clear filters')+'</button></div></div><div class="thumbnail-toolbar"><div id="thumbnail-pages-top"></div><div class="thumbnail-image-controls"><span id="thumbnail-status" role="status" aria-live="polite"></span><button class="btn ghost" data-thumb-retry="true">'+t('Retry images','Muat semula imej','重新加载图片')+'</button></div></div>'+offlineImageControls()+'<div class="cards" id="microresults"></div><div id="thumbnail-pages-bottom"></div>'}
function updateResults(){
 let q=query.toLowerCase().trim().replace(/rhiozoctonia|rhizocotonia|rhizoctnia/g,"rhizoctonia");const fnMatch=m=>{let f=(m.function||'').toLowerCase();switch(functionalFilter){case 'All functions':return true;case 'Nitrogen fixation':return f.includes('nitrogen fixation');case 'Nutrient cycling':return /nitrogen|nitrification|oxidation|phosph|nutrient|decomposition/.test(f);case 'Biocontrol':return /biocontrol|antagonism|competition/.test(f);case 'Plant disease':return m.role==='Pathogen'||/wilt|rot|anthracnose|blast/.test(f);case 'Root symbiosis':return /symbio|mycorrhiz|root/.test(f);case 'Decomposition':return /decomposition|decay/.test(f);case 'Growth promotion':return /growth|mobiliz|mobilis/.test(f);default:return true}};
 let out=microbes.filter(m=>(filter==='All'||m.role===filter||m.type===filter||(filter==='Favourites'&&saved.includes(m.id)))&&(crop==='All crops'||m.crops.toLowerCase().includes(crop.toLowerCase())||cropAtlas.find(c=>c.key===crop)?.related.includes(m.id)||cropAtlas.find(c=>c.key===crop)?.beneficial.includes(m.id))&&fnMatch(m)&&(!q||[m.name,m.zh,m.ms,m.type,m.role,m.habitat,m.desc,m.mechanism,m.crops,m.trait,m.function,P(m,'desc'),P(m,'mechanism')].join(' ').toLowerCase().includes(q)));
 if(sortMode==='az')out.sort((a,b)=>a.name.localeCompare(b.name));
 const key=JSON.stringify([query,filter,crop,functionalFilter,sortMode]);if(key!==thumbFilterKey){thumbPage=1;thumbFilterKey=key;thumbRetry=0;}
 thumbPages=Math.max(1,Math.ceil(out.length/THUMB_PAGE_SIZE));thumbPage=Math.max(1,Math.min(thumbPages,thumbPage));
 const first=(thumbPage-1)*THUMB_PAGE_SIZE,last=Math.min(out.length,first+THUMB_PAGE_SIZE);
 $('#count').textContent=out.length+' '+t('microorganisms','mikroorganisma','种微生物')+(out.length?' · '+t('Showing ','Memaparkan ','显示 ')+(first+1)+'–'+last:'');
 $('#microresults').innerHTML=out.slice(first,last).map(microCard).join('')||'<div class="empty">No matching microorganisms. Try another search or filter.</div>';
 $('#thumbnail-pages-top').innerHTML=thumbnailPagination(out.length);$('#thumbnail-pages-bottom').innerHTML=thumbnailPagination(out.length);
 localize($('#microresults'));drawCards();updateThumbnailStatus()}
/* What a profile holds. in-place.js opens it on top of the page. */
function profileHTML(m){
 const rows=bioProfileMatchesHTML(m);
 return '<span class="badge '+m.role+'">'+L(m.role)+'</span><div class="detail-name">'+microNameHTML(m,'h2')+'</div><p>'+L(m.type)+'</p>'+(m.type==="Virus"?'<section class="virus-profile-visual"><h3>'+t("Virus particle morphology","Morfologi zarah virus","病毒颗粒形态")+'</h3>'+microThumbnail(m)+note(t("AI-generated educational illustration inspired by electron microscopy, not an actual micrograph or a scale representation. Related viruses can have similar particle structures; morphology alone does not establish virus identity.","Ilustrasi pendidikan AI berinspirasikan mikroskop elektron, bukan mikrograf sebenar atau mengikut skala. Virus berkaitan boleh mempunyai bentuk yang serupa; morfologi sahaja tidak mengesahkan identiti virus.","AI 生成的电子显微风格教学插图，并非真实电子显微图或比例图。相关病毒的颗粒形态可能相似，仅凭形态不能鉴定病毒。"))+'</section>':'<canvas class="detailvisual" width="600" height="200" id="detailcanvas"></canvas>')+field('Main function',esc(P(m,'function')||P(m,'desc')))+field('Habitat',esc(P(m,'habitat')))+field('Agricultural significance',esc(P(m,'desc')))+field('Mechanism',esc(P(m,'mechanism')))+field('Morphology and identification',esc(P(m,'trait')||m.type))+field('Crop context',esc(P(m,'crops')))+(m.type==="Virus"?'<section class="virus-profile-visual"><h3>'+t("Host crop & representative symptoms","Tanaman perumah & gejala lazim","宿主作物与代表性病症")+'</h3>'+microThumbnail(m,"symptoms")+note(t("AI-generated educational illustration, not a real disease photograph. Symptoms alone cannot identify a virus; see the evidence links below for genuine reference material.","Ilustrasi pendidikan AI, bukan foto penyakit sebenar. Gejala sahaja tidak mengesahkan virus; lihat pautan bukti di bawah untuk rujukan sebenar.","AI 生成的教学插图，并非真实病害照片。仅凭症状无法鉴定病毒；请参阅下方真实参考资料。"))+'</section>':"")+'<div class="field"><b>'+L('Evidence and reading')+'</b>'+refList(refsFor(m))+'</div>'+'<div class="profile-folds">'+foldHTML('micro',[m.id],m.type==='Virus'?t('Particle drawing','Lukisan zarah','颗粒示意图'):t('Virtual microscope','Mikroskop maya','虚拟显微镜'))+foldHTML('model',[m.id],t('3D model','Model 3D','三维模型'))+fungiFold(m.id)+(m.role==='Pathogen'?bioFold(m.id):'')+rows+'</div>'+note(m.type==='Virus'?L('Virus particle illustration — not visible in a conventional light microscope.'):t("Role and performance depend on strain, host and conditions. The image is a schematic, not a diagnostic micrograph.","Peranan dan prestasi bergantung pada strain, perumah dan keadaan. Imej ini skema, bukan mikrograf diagnostik.","作用与效果取决于菌株、宿主和环境条件。图为示意图，并非诊断用显微图。"))+'<div class="row profile-actions">'+btn(saved.includes(m.id)?'Remove favourite':'Save favourite','save:'+m.id)+'</div>';
}
function drawCards(){
 cardObserver?.disconnect();
 // Catch errors that occurred before the directory finished mounting.
 for(const image of document.querySelectorAll("img[data-thumbnail]")){
  if(image.complete&&image.naturalWidth===0)recoverThumbnail(image);
 }
 updateThumbnailStatus();
}
function rand(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
/* The layout seed comes from the organism's own id. Seeding on the name's length
   gave two organisms with equal-length names the same picture. */
function artSeed(id){let h=2166136261;for(let i=0;i<id.length;i++){h^=id.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h>>>0}
/* Organisms whose drawing shows their own structures rather than the general shape
   of their group. The caption says which kind of picture the reader is looking at. */
const SPECIES_ART=new Set(['pinkfungus','rigidoporus','phytophthora','pinfest','pseudoper','pythium','sclerot','sttox','fusarium','fujikuroi']);
if(typeof MICRO_ART_SPECIES!=='undefined')MICRO_ART_SPECIES.forEach(id=>SPECIES_ART.add(id));
function paintMicro(canvas,m,z=1,f=100,st='natural',lens=true){if(!canvas||!m)return;if(m.type==="Virus"){paintVirus(canvas,m);return}const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,r=rand(artSeed(m.id)),cx=w/2;/* The words that used to stand inside this picture are ordinary page text under it now, so
   the field has the whole canvas and nothing is written over the drawing. */
const cy=h/2,R=Math.min(w,h)*.46;c.clearRect(0,0,w,h);c.fillStyle='#142a22';c.fillRect(0,0,w,h);c.save();if(lens){c.beginPath();c.arc(cx,cy,R,0,Math.PI*2);c.clip()}let g=c.createRadialGradient(cx,cy,10,cx,cy,Math.max(w,h)*.55);g.addColorStop(0,st==='gram'?'#eee1d8':'#e3e9c7');g.addColorStop(1,st==='gram'?'#b6a1c0':'#7fa78b');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<1300;i++){c.fillStyle=r()>.5?'#fff2':'#293f2920';c.fillRect(r()*w,r()*h,r()*2+1,r()*2+1)}c.translate(cx,cy);c.scale(z,z);c.translate(-cx,-cy);c.filter='blur('+Math.abs(100-f)*.046+'px)';let color=st==='gram'?'#78418d':'#547c50';c.strokeStyle=color;c.fillStyle=color;c.lineWidth=2;
const n=m.shape==='rod'||m.shape==='curved'?Math.floor(w*h/1900):Math.floor(w*h/5200);
for(let i=0;i<Math.max(11,n);i++){let x=r()*w,y=r()*h,rot=r()*Math.PI*2,s=.5+r()*.8;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.globalAlpha=.58+r()*.4;c.lineCap='round';c.lineJoin='round';
if(typeof MICRO_ART_BY_ID!=='undefined'&&MICRO_ART_BY_ID[m.id]){MICRO_ART[MICRO_ART_BY_ID[m.id]](c,r,color)}
else if(m.shape==='rod'||m.shape==='curved'){c.lineWidth=7;c.beginPath();c.moveTo(-12,0);if(m.shape==='curved')c.quadraticCurveTo(0,10,12,0);else c.lineTo(12,0);c.stroke();c.strokeStyle='#f3f7cf7a';c.lineWidth=2;c.beginPath();c.moveTo(-7,-1);c.lineTo(4,-1);c.stroke();c.strokeStyle=color}
else if(m.shape==='chain'){for(let j=-3;j<=3;j++){c.beginPath();c.ellipse(j*7,Math.sin(j)*3,4.8,j===0?6:4.8,0,0,Math.PI*2);c.fill();c.strokeStyle='#edf1bd';c.lineWidth=.8;c.stroke()}}else if(m.shape==='oval'||m.shape==='yeast'||m.shape==='coccus'||(m.shape==='flagellate'&&m.id!=='clubroot')||m.shape==='ciliate'||m.shape==='amoeba'){c.beginPath();c.ellipse(0,0,10,5,0,0,Math.PI*2);c.fill()}else if(m.shape==='pear'){c.beginPath();c.moveTo(0,-14);c.bezierCurveTo(-12,1,-10,12,0,13);c.bezierCurveTo(10,12,12,1,0,-14);c.stroke();c.fillStyle='#9db67a';c.fill();c.beginPath();c.moveTo(-7,0);c.lineTo(7,0);c.moveTo(-8,7);c.lineTo(8,7);c.stroke()}else if(m.shape==='fusarium'&&!SPECIES_ART.has(m.id)){c.fillStyle='#e5ebc9';c.strokeStyle=color;c.beginPath();c.moveTo(-23,-3);c.quadraticCurveTo(-3,20,24,-8);c.quadraticCurveTo(0,5,-23,-3);c.fill();c.stroke();for(let j=-12;j<14;j+=8){c.beginPath();c.moveTo(j,2);c.lineTo(j+2,8);c.stroke()}}
else if(m.shape==='oomycete'&&!SPECIES_ART.has(m.id)){c.strokeStyle=color;c.lineWidth=3;c.beginPath();c.moveTo(0,30);c.lineTo(0,1);c.stroke();c.beginPath();c.ellipse(0,-10,9,13,0,0,Math.PI*2);c.stroke();c.fillStyle='#8ca95d66';c.fill()}
else if(m.id==='pinkfungus'){/* Corticium salmonicolor: a pink crust (corticioid sheet) whose
 basidia carry four sterigmata. The crust, not a mushroom, is what a farmer sees on the bark. */
 c.fillStyle='#d79a9a';c.strokeStyle='#a9676b';c.lineWidth=1.6;
 c.beginPath();c.moveTo(-26,10);c.quadraticCurveTo(-12,2,0,9);c.quadraticCurveTo(14,16,26,7);
 c.lineTo(26,16);c.quadraticCurveTo(0,24,-26,18);c.closePath();c.fill();c.stroke();
 c.strokeStyle=color;c.lineWidth=1.5;c.fillStyle='#e8eec8';
 for(const bx of [-16,-4,8,19]){
  c.beginPath();c.moveTo(bx,8);c.quadraticCurveTo(bx-2,-2,bx,-9);c.stroke();
  for(const d of [-4,-1.4,1.4,4]){c.beginPath();c.moveTo(bx,-9);c.lineTo(bx+d,-15);c.stroke();
   c.beginPath();c.ellipse(bx+d,-17,1.9,2.6,0,0,Math.PI*2);c.fill();c.stroke();}
 }
}
else if(m.id==='rigidoporus'){/* Rigidoporus microporus: white rhizomorph strands flattened against
 the root, with the fine pore surface of its bracket. White strands on the root are the field sign. */
 c.strokeStyle='#eef3e2';c.lineWidth=3.4;c.lineCap='round';
 c.beginPath();c.moveTo(-28,14);c.bezierCurveTo(-10,8,6,18,28,10);c.stroke();
 c.lineWidth=2.1;
 c.beginPath();c.moveTo(-18,12);c.quadraticCurveTo(-10,0,-2,-6);c.stroke();
 c.beginPath();c.moveTo(4,15);c.quadraticCurveTo(12,4,22,-2);c.stroke();
 c.beginPath();c.moveTo(-6,11);c.quadraticCurveTo(0,20,10,22);c.stroke();
 c.fillStyle='#b9683f';c.globalAlpha*=.75;
 c.beginPath();c.ellipse(0,20,30,7,0,0,Math.PI*2);c.fill();c.globalAlpha/=.75;
 c.fillStyle='#e8eec8';c.strokeStyle=color;c.lineWidth=1;
 c.beginPath();c.moveTo(-16,-10);c.quadraticCurveTo(0,-22,16,-10);c.quadraticCurveTo(0,-4,-16,-10);c.fill();c.stroke();
 for(let px=-12;px<=12;px+=4)for(let py=-13;py<=-9;py+=3.5){c.beginPath();c.ellipse(px,py,1,1,0,0,Math.PI*2);c.stroke()}
}
else if(m.id==='phytophthora'){/* Phytophthora palmivora: a papillate sporangium that drops with a
 short pedicel. The thick apical papilla is what separates it from Pythium. */
 c.strokeStyle=color;c.lineWidth=2.4;c.beginPath();c.moveTo(0,32);c.lineTo(0,10);c.stroke();
 c.lineWidth=2.6;c.beginPath();c.moveTo(-2.5,10);c.lineTo(2.5,10);c.lineTo(2.5,6);c.lineTo(-2.5,6);c.closePath();c.stroke();
 c.fillStyle='#8ca95d88';c.beginPath();c.ellipse(0,-6,9,13,0,0,Math.PI*2);c.fill();c.stroke();
 c.fillStyle='#e8eec8';c.beginPath();c.moveTo(-4,-18);c.quadraticCurveTo(0,-26,4,-18);c.quadraticCurveTo(0,-15,-4,-18);c.fill();c.stroke();
}
else if(m.id==='pinfest'){/* Phytophthora infestans: a lemon-shaped, half-papillate sporangium on a
 sporangiophore that swells where each sporangium was borne. */
 c.strokeStyle=color;c.lineWidth=2.2;
 c.beginPath();c.moveTo(0,33);c.lineTo(0,-4);c.stroke();
 for(const sy of [22,10]){c.beginPath();c.ellipse(0,sy,3.4,2.4,0,0,Math.PI*2);c.stroke()}
 c.beginPath();c.moveTo(0,4);c.lineTo(11,-2);c.stroke();
 c.fillStyle='#8ca95d88';
 c.beginPath();c.moveTo(0,-22);c.quadraticCurveTo(9,-14,6,-4);c.quadraticCurveTo(0,2,-6,-4);c.quadraticCurveTo(-9,-14,0,-22);c.fill();c.stroke();
 c.beginPath();c.ellipse(13,-6,5,7,0.5,0,Math.PI*2);c.fill();c.stroke();
}
else if(m.id==='pseudoper'){/* Pseudoperonospora cubensis: a downy mildew whose sporangiophore forks
 again and again, each tip carrying one ovoid sporangium. */
 c.strokeStyle=color;c.lineWidth=2;c.lineCap='round';
 c.beginPath();c.moveTo(0,33);c.lineTo(0,6);c.stroke();
 const tips=[];
 const fork=(x,y,dx,dy,depth)=>{
  const nx=x+dx,ny=y+dy;
  c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.stroke();
  if(depth===0){tips.push([nx,ny]);return}
  fork(nx,ny,-Math.abs(dx)*0.75-2,dy*0.72,depth-1);
  fork(nx,ny,Math.abs(dx)*0.75+2,dy*0.72,depth-1);
 };
 fork(0,6,-7,-9,1);fork(0,6,7,-9,1);
 c.fillStyle='#8ca95d99';
 tips.forEach(([tx,ty])=>{c.beginPath();c.ellipse(tx,ty-3,3.4,4.6,0,0,Math.PI*2);c.fill();c.stroke()});
}
else if(m.id==='pythium'){/* Pythium: no papilla. A round sporangium on the filament, and the
 oogonium with its antheridium pressed against it. */
 c.strokeStyle=color;c.lineWidth=2.4;c.lineCap='round';
 c.beginPath();c.moveTo(-30,12);c.quadraticCurveTo(0,4,30,14);c.stroke();
 c.fillStyle='#8ca95d88';
 c.beginPath();c.ellipse(-12,-2,8,8,0,0,Math.PI*2);c.fill();c.stroke();
 c.beginPath();c.moveTo(-12,8);c.lineTo(-12,6);c.stroke();
 c.fillStyle='#e8eec8';
 c.beginPath();c.ellipse(13,-5,7.5,7.5,0,0,Math.PI*2);c.fill();c.stroke();
 c.beginPath();c.ellipse(4,0,4.5,3,0.5,0,Math.PI*2);c.fill();c.stroke();
}
else if(m.id==='sclerot'){/* Sclerotinia sclerotiorum: a black sclerotium in the soil sending up a
 stalked apothecium, the small cup that releases the ascospores. */
 c.fillStyle='#2b2a26';c.strokeStyle='#15140f';c.lineWidth=1.4;
 c.beginPath();c.ellipse(-4,20,11,6,0.2,0,Math.PI*2);c.fill();c.stroke();
 c.strokeStyle=color;c.lineWidth=2.6;
 c.beginPath();c.moveTo(-2,16);c.quadraticCurveTo(2,2,1,-6);c.stroke();
 c.fillStyle='#c6b06a';c.strokeStyle='#8d7c45';c.lineWidth=1.6;
 c.beginPath();c.moveTo(-13,-8);c.quadraticCurveTo(1,-20,15,-8);c.quadraticCurveTo(1,-2,-13,-8);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#8d7c45';c.lineWidth=1;
 for(const ax of [-8,-3,2,7,12]){c.beginPath();c.moveTo(ax,-9);c.lineTo(ax+1,-15);c.stroke()}
}
else if(m.id==='sttox'){/* Streptomyces: a bacterium, not a fungus. Branching filaments ending in a
 coiled chain of spores. */
 c.strokeStyle=color;c.lineWidth=2;c.lineCap='round';
 c.beginPath();c.moveTo(-28,16);c.quadraticCurveTo(-6,10,10,14);c.stroke();
 c.beginPath();c.moveTo(-14,13);c.lineTo(-18,-2);c.stroke();
 c.beginPath();c.moveTo(0,11);c.lineTo(2,-6);c.stroke();
 c.lineWidth=1.8;c.fillStyle='#e8eec8';
 for(const [sx,turns] of [[-18,3],[2,4]]){
  c.beginPath();
  for(let k=0;k<=turns*12;k++){const a=k/12*Math.PI*2,yy=(sx===2?-6:-2)-k*0.55;
   const xx=sx+Math.cos(a)*4.6;k?c.lineTo(xx,yy):c.moveTo(xx,yy)}
  c.stroke();
 }
}
else if(m.id==='fusarium'){/* Fusarium oxysporum: short, slightly curved macroconidia, many oval
 microconidia on short phialides, and a thick-walled chlamydospore. */
 c.fillStyle='#e5ebc9';c.strokeStyle=color;c.lineWidth=1.8;
 c.beginPath();c.moveTo(-20,-4);c.quadraticCurveTo(-2,13,20,-7);c.quadraticCurveTo(-1,2,-20,-4);c.fill();c.stroke();
 c.lineWidth=1;for(let j=-11;j<12;j+=7){c.beginPath();c.moveTo(j,1);c.lineTo(j+2,6);c.stroke()}
 c.lineWidth=1.5;
 for(const [mx,my] of [[-22,12],[-15,16],[-8,12]]){c.beginPath();c.ellipse(mx,my,3.4,2.2,0.3,0,Math.PI*2);c.fill();c.stroke()}
 c.beginPath();c.moveTo(-26,18);c.lineTo(-22,13);c.stroke();
 c.fillStyle='#b9c58e';c.lineWidth=2;
 c.beginPath();c.ellipse(18,13,5.4,5.4,0,0,Math.PI*2);c.fill();c.stroke();
}
else if(m.id==='fujikuroi'){/* Fusarium fujikuroi: slender, many-septate macroconidia and
 microconidia that sit in chains rather than singly. */
 c.fillStyle='#e5ebc9';c.strokeStyle=color;c.lineWidth=1.6;
 c.beginPath();c.moveTo(-26,-6);c.quadraticCurveTo(-2,8,26,-10);c.quadraticCurveTo(-2,2,-26,-6);c.fill();c.stroke();
 c.lineWidth=.9;for(let j=-18;j<20;j+=5){c.beginPath();c.moveTo(j,-1);c.lineTo(j+1.5,3);c.stroke()}
 c.lineWidth=1.4;
 for(let k=0;k<5;k++){c.beginPath();c.ellipse(-18+k*7,15,3.2,2.1,0,0,Math.PI*2);c.fill();c.stroke()}
 c.beginPath();c.moveTo(-24,18);c.lineTo(-21,15);c.stroke();
}
else if(m.id==='clubroot'){// Biflagellate zoospore schematic; not a resting spore.
 c.fillStyle='#a1bd84';c.beginPath();c.ellipse(0,0,8,6,0,0,Math.PI*2);c.fill();c.stroke();
 c.strokeStyle=color;c.lineWidth=1.4;for(const sign of [-1,1]){c.beginPath();c.moveTo(5,sign*2);c.bezierCurveTo(14,sign*8,19,sign*-5,sign===1?29:20,sign*7);c.stroke()}
}
else if(m.id==='maizeMaydis'||m.id==='altBrass'){// Representative septate conidia, not a species identification key.
 const alt=m.id==='altBrass';c.fillStyle='#9b9c65';c.strokeStyle='#4c6444';c.lineWidth=1.3;c.beginPath();
 c.moveTo(-22,0);c.bezierCurveTo(-18,-9,9,-9,alt?20:23,alt?-2:-4);c.bezierCurveTo(17,9,-18,10,-22,0);c.fill();c.stroke();
 for(let j=-13;j<=12;j+=6){c.beginPath();c.moveTo(j,-6);c.lineTo(j+1,6);c.stroke()}
 if(alt){c.beginPath();c.moveTo(-13,0);c.lineTo(12,0);c.stroke()}
}
else if(m.id==='soyRust'||m.id==='peanutRust'){// Conceptual textured rust urediniospores.
 for(let j=0;j<3;j++){c.save();c.translate((j-1)*19,(j%2)*8);c.rotate(j*.4);c.fillStyle='#ad9966';c.strokeStyle='#62794f';c.beginPath();c.ellipse(0,0,8,10,0,0,Math.PI*2);c.fill();c.stroke();c.fillStyle='#59724d';for(let k=0;k<13;k++){let a=k*2.4,rad=2+4*((k*7)%13)/13;c.beginPath();c.ellipse(Math.cos(a)*rad,Math.sin(a)*rad,.75,.75,0,0,Math.PI*2);c.fill()}c.restore()}
}
else if(m.shape==='spores'){for(let j=0;j<8;j++){c.beginPath();c.ellipse(r()*35-17,r()*30-15,3.2,5.5,r()*3,0,Math.PI*2);c.fill()}}
else{c.lineWidth=m.shape==='myco'?4:2.7;c.beginPath();c.moveTo(0,35);c.quadraticCurveTo(-8,12,0,-28);c.moveTo(0,0);c.lineTo(-16,-19);c.moveTo(0,-8);c.lineTo(15,-27);c.moveTo(-4,15);c.lineTo(21,-1);c.stroke();if(m.shape==='tricho'||m.shape==='myco')for(let [a,b] of [[0,-29],[-16,-20],[15,-27],[21,-2]]){c.beginPath();c.ellipse(a,b,4.5,6.5,0,0,Math.PI*2);c.fill()}}
c.restore()}c.restore();if(lens){c.beginPath();c.arc(cx,cy,R+1,0,Math.PI*2);c.strokeStyle='#9cbb98';c.lineWidth=2;c.stroke()}}
/* The zoom the reader set is read out under the picture, where it follows the Aa setting and
   a screen reader can speak it. */
function scopeZoomText(z){return z.toFixed(1)+'\u00d7 '+t('relative zoom','zum relatif','相对缩放')}
function scopeCaptionHTML(z){return '<span class="micro-zoom" data-scope-zoom>'+esc(scopeZoomText(z))+'</span><span>'+t("Schematic optical field \u2014 not a real micrograph or identification tool.","Medan optik skematik \u2014 bukan mikrograf sebenar atau alat pengenalan.","光学视野示意 \u2014 非真实显微照片或鉴定工具。")+'</span>'}
function colourModeButtons(){
 const modes=[
  ["natural",t("Brightfield","Medan cerah","明场示意")],
  ["gram",t("Teaching contrast","Kontras pengajaran","教学配色")]
 ];
 return '<div class="control"><div class="colour-mode-label" id="colour-mode-label">'+t("Colour mode","Mod warna","色彩模式")+'</div><div class="colour-mode-switch" role="group" aria-labelledby="colour-mode-label">'+modes.map(([id,label])=>'<button type="button" class="colour-mode-btn" data-colour-mode="'+id+'" aria-pressed="'+(stain===id)+'"><span class="colour-mode-mark" aria-hidden="true">'+(stain===id?"✓":"")+'</span><span>'+label+'</span></button>').join("")+'</div></div>';
}
function setColourMode(mode){
 if(!["natural","gram"].includes(mode)||mode===stain)return;
 stain=mode;
 document.querySelectorAll("[data-colour-mode]").forEach(button=>{
  const active=button.dataset.colourMode===mode;
  button.setAttribute("aria-pressed",String(active));
  button.querySelector(".colour-mode-mark").textContent=active?"✓":"";
 });
 drawScope();
}
function opticalPane(m,part="all"){
 const virus=m.type==="Virus",title=virus?t("2D virion illustration","Ilustrasi virion 2D","二维病毒颗粒示意图"):t("Simulated optical view","Pandangan optik simulasi","模拟光学视图");
 const warning=L("Virus particle illustration — not visible in a conventional light microscope.");
 const controls=virus?'<p class="micro-virus-note">'+t("Viruses cannot be resolved by conventional light microscopy. Optical zoom and staining controls are intentionally unavailable; this is not an electron micrograph.","Virus tidak dapat dilihat dengan mikroskop cahaya biasa. Kawalan zum dan pewarnaan optik tidak tersedia; ini bukan mikrograf elektron.","普通光学显微镜无法分辨病毒，故不提供光学放大及染色控制；这不是电子显微照片。")+'</p>':
 '<div class="control"><label for="zoom">'+t("Relative zoom","Zum relatif","相对放大")+' <span id="zoomval">'+Math.round(zoom*100)+'%</span></label><input id="zoom" type="range" min="1" max="3" step=".1" value="'+zoom+'"></div>' + colourModeButtons() + '<p class="subtle">'+t("Teaching colours do not establish Gram reaction or identify microorganisms.","Warna pengajaran tidak mengesahkan tindak balas Gram atau identiti mikrob.","教学配色不代表革兰氏反应或微生物鉴定。")+'</p>';
 const shortTitle=virus?t("2D virion","Virion 2D","二维病毒"):t("Microscope","Mikroskop","显微镜");
 const view='<h2><span class="micro-title-wide">'+title+'</span><span class="micro-title-compact">'+shortTitle+'</span></h2><div class="visual micro-view"><canvas id="scope" width="800" height="560" role="img" aria-label="'+esc((virus?warning:title)+" · "+m.name)+'"></canvas><div class="caption micro-caption">'+(virus?L("Conceptual virion, not an optical specimen"):scopeCaptionHTML(zoom))+ '</div></div>';
 const controlTitle=virus?t("About the 2D view","Tentang paparan 2D","关于二维视图"):t("Microscope controls","Kawalan mikroskop","显微镜控制");
 if(part==="view")return '<section class="micro-compare-view optical-pane">'+view+'</section>';
 if(part==="controls")return comparisonControls(controlTitle,controls,"optical");
 return '<section class="micro-pane optical-pane">'+view+'<div class="card micro-controls"><h3>'+controlTitle+'</h3>'+controls+'</div></section>';
}
function comparisonControls(title,contents,id){
 // Keep all controls present and bound even when a mobile disclosure is closed.
 const open=window.matchMedia?.("(max-width: 650px)")?.matches?"":" open";
 return '<details class="card micro-controls micro-compare-control" data-compare-controls="'+id+'"'+open+'><summary>'+title+'</summary><div class="micro-control-content">'+contents+'</div></details>';
}
function microscopyModeButtons(m){
 const modes=[
 ["optical",m.type==="Virus"?t("2D illustration","Ilustrasi 2D","二维示意图"):t("Microscope","Mikroskop","显微镜"),"2D"],
 ["3d",t("3D model","Model 3D","三维模型"),"3D"],
 ["compare",t("Side by side","Bersebelahan","并排比较"),t("Compare","Banding","对比")]
 ];
 return '<div class="micro-mode-switch" role="group" aria-label="'+t("Microscopy view","Pandangan mikroskop","显微观察模式")+'">'+modes.map(([id,label,short])=>'<button type="button" class="micro-mode-btn '+(microscopyMode===id?"active":"")+'" data-microscopy-mode="'+id+'" aria-pressed="'+(microscopyMode===id)+'" aria-label="'+esc(label+(short===label?"":" · "+short))+'"><span class="micro-mode-mark" aria-hidden="true">'+(microscopyMode===id?"✓":"")+'</span><span class="micro-title-wide">'+label+'</span><span class="micro-title-compact">'+short+'</span></button>').join("")+'</div>';
}
function microscopyWorkspace(m,mode){
 if(mode!=="compare")return '<div class="microscopy-workspace micro-single">'+(mode==="3d"?modelPane(m):opticalPane(m))+'</div>';
 /* Each picture carries its own caption under it, so the shared line says only what the
    reader can do here; saying "schematic, not to scale" a third time helps nobody. */
 return '<div class="microscopy-workspace micro-compare">'+opticalPane(m,"view")+modelPane(m,"view")+'<div class="micro-compare-caption"><p>'+t("Swipe the 3D model sideways to rotate. Use the 2D or 3D tab for a larger view.","Leret model 3D ke sisi untuk memutar. Pilih tab 2D atau 3D untuk paparan lebih besar.","左右滑动三维模型可旋转；选择 2D 或 3D 标签可放大观察。")+'</p></div>'+opticalPane(m,"controls")+modelPane(m,"controls")+'</div>';
}
function microscope(){
 const m=profileById(selected)||microbes[0],mode=microscopyMode,options=microbes.slice().sort((a,b)=>a.name.localeCompare(b.name,"en")).map(x=>'<option value="'+esc(x.id)+'"'+(x.id===m.id?' selected':'')+'>'+esc(displayOrganism(x))+'</option>').join("");
 /* No line under the title here: the three mode buttons and the picture's own caption
    say what this screen does, and the sentence pushed the picture off a phone screen. */
 return heading(sectionName("microscope"))+
 '<section class="card microscopy-toolbar"><div class="micro-selection"><div class="micro-selector"><label for="organism">'+t("Specimen (A–Z)","Spesimen (A–Z)","微生物标本（A–Z）")+' · '+microbes.length+'</label><select id="organism">'+options+'</select></div><div class="micro-profile-actions"><span class="badge '+esc(m.role)+'">'+esc(L(m.role))+' · '+esc(L(m.type))+'</span><button class="btn secondary" data-detail="'+esc(m.id)+'">'+L("View profile")+'</button></div></div>'+microscopyModeButtons(m)+'</section>'+
 (m.type==="Virus"?'<div class="micro-viral-alert">'+L("Virus particle illustration — not visible in a conventional light microscope.")+'</div>':'')+
 microscopyWorkspace(m,mode)+
 '<article class="card micro-specimen"><div class="micro-specimen-head"><h2>'+organismHTML(m)+'</h2><span class="badge '+esc(m.role)+'">'+esc(L(m.role))+'</span></div><div class="micro-specimen-fields">'+field(t("Morphology","Morfologi","形态"),esc(P(m,'trait')||L(shapeTraits[m.shape]||m.shape)))+field(t("Habitat","Habitat","生境"),esc(P(m,'habitat')))+field(t("Agricultural significance","Kepentingan pertanian","农业意义"),esc(P(m,"desc")))+'</div>'+note(t("Both views are original, representative teaching illustrations, not measured specimens or scale models. Rotation is animation, not live microbial activity.","Kedua-dua pandangan ialah ilustrasi pengajaran, bukan spesimen diukur atau model berskala. Putaran ialah animasi, bukan aktiviti mikrob hidup.","两个视图均为代表性教学示意，并非真实测量标本或比例模型。旋转属于动画，并非活体微生物活动。"))+'</article>';
}
/* ---- Words inside the pictures ----
   A picture is drawn in its own units and the page then scales it to fit the screen, so
   a label written as 18 units can reach the eye as 8px on a phone. Each picture asks
   here for its text in screen pixels and gets back the size in its own units, following
   the size the reader chose with the Aa button. */
let canvasScales=new WeakMap();
function readerScale(){const root=typeof getComputedStyle==='function'?parseFloat(getComputedStyle(document.documentElement).fontSize):16;return (root||16)/16}
function canvasScale(cv){
 let s=canvasScales.get(cv);
 if(s)return s;
 const shown=(cv.getBoundingClientRect?cv.getBoundingClientRect().width:0)||cv.width||1;
 s=readerScale()*((cv.width||1)/shown);
 canvasScales.set(cv,s);
 return s;
}
function canvasUnits(cv,screenPx){return Math.round(screenPx*canvasScale(cv))}
/* A picture is drawn at the size the screen gives it. Its own units then follow its box, so
   the whole width of a phone makes a bigger drawing instead of a fixed 800x560 bitmap
   squeezed into whatever room is left. */
function fitCanvasToBox(cv){
 const rect=cv&&cv.getBoundingClientRect&&cv.getBoundingClientRect();
 if(!rect||!rect.width||!rect.height)return;
 const ratio=Math.min(2,(typeof window==="object"&&window.devicePixelRatio)||1);
 const width=Math.max(200,Math.round(rect.width*ratio)),height=Math.max(200,Math.round(rect.height*ratio));
 if(cv.width!==width||cv.height!==height){cv.width=width;cv.height=height;canvasScales.delete(cv)}
}
/* Breaks a line to fit a width: at the spaces where a language has them, and between
   characters where it does not, as in 中文. */
function canvasLines(c,text,maxWidth){
 const parts=String(text).split(/(\s+)/),rough=[];let line='';
 for(const piece of parts){
  if(!piece)continue;
  if(!line.trim()||c.measureText(line+piece).width<=maxWidth){line+=piece;continue}
  rough.push(line.trim());line=piece.replace(/^\s+/,'');
 }
 if(line.trim())rough.push(line.trim());
 const lines=[];
 for(const l of rough){
  if(c.measureText(l).width<=maxWidth){lines.push(l);continue}
  let cur='';
  for(const ch of l){if(cur&&c.measureText(cur+ch).width>maxWidth){lines.push(cur);cur=ch}else cur+=ch}
  if(cur)lines.push(cur);
 }
 return lines.length?lines:[''];
}
/* A picture's words are sized from how wide it is drawn, so the pictures are drawn again
   when the window changes shape or the reader presses Aa. */
function redrawCanvases(){
 canvasScales=new WeakMap();
 if(page==='microscope'){if(microscopyMode==='3d'){if($('#model-canvas'))drawModel()}else if($('#scope'))drawScope()}
 else if(page==='rhizosphere'){if($('#roots'))drawRoots()}
 else if(page==='cycles'){if($('#cyclecanvas'))drawCycle()}
 else if(page==='biocontrol'){if($('#controlcanvas')){cancelAnimationFrame(raf);drawControl()}}
 else if(page==='lab'){if($('#labchart')&&$('#calc-result'))calcLab()}
 else if(page==='infection'){if($('#infect-a'))drawInfection()}
 else if(page==='fungicides'){if($('#moa-canvas'))drawMoa(0)}
 drawFoldCanvases();
 if($('#detail').open&&$('#detailcanvas'))paintMicro($('#detailcanvas'),profileById(profileNow),1,100,'natural',false);
}
window.redrawCanvases=redrawCanvases;
let canvasResizeTimer=0,canvasLastWidth=window.innerWidth;
window.addEventListener('resize',()=>{
 clearTimeout(canvasResizeTimer);
 canvasResizeTimer=setTimeout(()=>{if(window.innerWidth===canvasLastWidth)return;canvasLastWidth=window.innerWidth;redrawCanvases()},180);
});
/* The field is always in focus. A focus slider only blurred the drawing, which taught
   nothing about the microbe and took a row of the screen; 100 is its sharp end. */
const scopeSharp=100;
function drawScope(){const cv=$('#scope');fitCanvasToBox(cv);paintMicro(cv,microbes.find(m=>m.id===selected),zoom,scopeSharp,stain,true);const note=$('[data-scope-zoom]');if(note)note.textContent=scopeZoomText(zoom)}
const rootInfo=[['Root exudates','Roots release carbon-rich compounds that can feed nearby microbial communities. Microbes also influence the chemistry of the rhizosphere.'],['Nitrogen fixation','Compatible rhizobia form root nodules on legumes. Other bacteria can fix nitrogen independently or in association with roots.'],['Mycorrhizal networks','Arbuscular mycorrhizal fungi can extend the effective root exploration area and transfer phosphorus and other nutrients.'],['Competition','Microbes compete for carbon, nutrients and space; selected beneficial strains may indirectly reduce pathogen success.']];
function rhizosphere(){return heading(sectionName('rhizosphere'),'The rhizosphere is the region of soil influenced by roots. Select an interaction to highlight its location.')+'<div class="labgrid"><div class="visual"><canvas id="roots" width="700" height="490"></canvas><div class="caption">Conceptual root ecosystem · not to scale</div></div><div class="card"><h2>Root relationships</h2><div class="steps">'+rootInfo.map((s,i)=>'<button class="step '+(i===rootMode?'active':'')+'" data-root="'+i+'">'+s[0]+'</button>').join('')+'</div><h3>'+rootInfo[rootMode][0]+'</h3><p>'+rootInfo[rootMode][1]+'</p>'+note('Interactive schematic: abundance, position and intensity are illustrative, not measured.')+'</div></div>'}
function drawRoots(){let cv=$('#roots');if(!cv)return;let c=cv.getContext('2d'),w=cv.width,h=cv.height,r=rand(463);c.fillStyle='#e5ead8';c.fillRect(0,0,w,115);c.fillStyle='#554638';c.fillRect(0,115,w,h);for(let i=0;i<1300;i++){c.fillStyle=['#80705a','#3b3229','#6b5848','#ae9472'][i%4];c.globalAlpha=.55;c.beginPath();c.ellipse(r()*w,115+r()*(h-115),1+r()*6,1+r()*3,r()*3,0,7);c.fill()}c.globalAlpha=1;c.strokeStyle='#839d4a';c.lineWidth=12;c.beginPath();c.moveTo(350,125);c.lineTo(350,33);c.stroke();c.fillStyle='#628d46';for(let side of [-1,1]){c.beginPath();c.ellipse(350+side*43,60,48,16,side*.6,0,7);c.fill()}const rootPaths=[[350,115,351,245,337,464],[350,180,235,220,160,385],[347,215,450,240,555,381],[347,280,280,345,235,438],[345,316,408,365,432,460]];rootPaths.forEach((p,i)=>{c.strokeStyle='#b58f58';c.lineWidth=i===0?17:9;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[2],p[3],p[4],p[5]);c.stroke();c.strokeStyle='#e2bb7f';c.lineWidth=i===0?9:4;c.stroke()});let cols=['#f5c675','#90dbae','#e7e7a0','#bedc8c'];for(let i=0;i<70;i++){let x=180+r()*360,y=145+r()*310;c.globalAlpha=.35+r()*.6;c.fillStyle=cols[rootMode];c.beginPath();c.ellipse(x,y,rootMode===1?7:4,rootMode===1?5:2,r()*6,0,7);c.fill()}c.globalAlpha=1;if(rootMode===2){c.strokeStyle='#e7e7a0';c.lineWidth=1.6;for(let i=0;i<40;i++){c.beginPath();c.moveTo(350+r()*100-50,135+r()*320);let x=r()*650,y=140+r()*320;c.quadraticCurveTo(r()*700,150+r()*320,x,y);c.stroke()}}c.fillStyle='#e9efd8';const rf=canvasUnits(cv,17);c.font='600 '+rf+'px sans-serif';c.fillText(L(rootInfo[rootMode][0]),20,h-Math.round(rf*.45),w-40)}
const cyclesData={Nitrogen:[['Atmospheric N₂','Nitrogen fixation: compatible symbionts and certain free-living microorganisms reduce atmospheric nitrogen.','N₂ → NH₃/NH₄⁺'],['Ammonium','Mineralization releases ammonium from organic nitrogen; plants can take up ammonium.','Organic N → NH₄⁺'],['Nitrite','Ammonia oxidizers convert reduced nitrogen to nitrite in oxygenated environments.','NH₄⁺ → NO₂⁻'],['Nitrate','Nitrite oxidation produces nitrate, which plants may absorb or which can move with water.','NO₂⁻ → NO₃⁻'],['Denitrification','Under suitable low-oxygen conditions microbes can reduce nitrate to nitrogen gases.','NO₃⁻ → N₂ / N₂O']],Phosphorus:[['Organic P','Organic matter contains phosphorus in many forms.','Organic P'],['Mineralization','Microbial phosphatases can release inorganic phosphate.','Organic P → phosphate'],['Mineral phosphate','Some microbes mobilize phosphate associated with minerals.','Mineral P → available P'],['Plant uptake','Roots and mycorrhizal fungi acquire phosphate from soil.','Phosphate → plant'],['Return to soil','Plant residues return organic P to the soil.','Plant → organic P']],Carbon:[['Atmospheric CO₂','Plants capture carbon dioxide during photosynthesis.','CO₂ → plant carbon'],['Plant carbon','Plants allocate carbon to shoots, roots and root exudates.','Plant carbon → roots'],['Organic matter','Plant residues and microbial biomass enter soil organic matter.','Residues → soil C'],['Decomposition','Microorganisms transform organic compounds and build biomass.','Organic C → microbial C'],['Respiration','Respiration returns some carbon dioxide to the atmosphere.','Organic C → CO₂']]};
function cycles(){let steps=cyclesData[cycleMode];return heading(sectionName('cycles'),'Follow key microbial transformations. These diagrams explain processes, not quantitative field models.')+'<div class="chips">'+Object.keys(cyclesData).map(m=>'<button class="chip '+(cycleMode===m?'active':'')+'" data-cycle="'+m+'">'+m+'</button>').join('')+'</div><div class="labgrid"><div class="visual"><canvas id="cyclecanvas" width="700" height="490"></canvas><div class="caption">'+L(cycleMode+' cycle · simplified pathways')+'</div></div><div class="card"><h2>'+L(cycleMode+' cycle')+'</h2><div class="steps">'+steps.map((s,i)=>'<button class="step '+(cycleStep===i?'active':'')+'" data-cyclestep="'+i+'">'+s[0]+'</button>').join('')+'</div><h3>'+steps[cycleStep][0]+'</h3><p>'+steps[cycleStep][1]+'</p><div class="result"><span class="subtle">Transformation</span><div class="big">'+steps[cycleStep][2]+'</div></div><div class="row" style="margin-top:16px">'+btn('Previous','previous-cycle')+btn('Next process','next-cycle')+'</div></div></div>'}
/* The wheel is drawn in screen pixels, because whether its five boxes fit around a
   circle depends on how wide the step names are in the language being read. Where they
   do not fit, the steps are stacked in one column instead, which is what a phone shows. */
function drawCycle(){
 const cv=$('#cyclecanvas');if(!cv)return;
 const c=cv.getContext('2d'),steps=cyclesData[cycleMode],k=2;
 const W=Math.round((cv.getBoundingClientRect?cv.getBoundingClientRect().width:0)||700);
 const f=Math.round(17*readerScale()),small=Math.round(17*readerScale()),big=Math.round(22*readerScale());
 c.setTransform(1,0,0,1,0,0);c.font='600 '+f+'px sans-serif';
 const labels=steps.map(x=>L(x[0]));
 const widest=Math.max(...labels.map(x=>c.measureText(x).width));
 const fitted=Math.min(W-26,Math.ceil(widest)+Math.round(f*1.7)),boxH=Math.round(f*2.4);
 const wheel=W>=fitted*2.7+34;
 /* Stacked, a box runs the width of the picture, leaving a lane for the arrow that
    closes the cycle. */
 const boxW=wheel?fitted:W-54;
 const rx=Math.round((W-fitted)/2-6);
 const ry=wheel?Math.max(Math.round(boxH*1.9),Math.min(Math.round(rx*.85),Math.round(boxH*2.7))):0;
 const gap=Math.round(f*1.7);
 const titleH=Math.round(big*1.3+small*1.7+14);
 const H=wheel?2*ry+boxH+14:titleH+steps.length*boxH+(steps.length-1)*gap+12;
 if(cv.width!==W*k||cv.height!==H*k){cv.width=W*k;cv.height=H*k;canvasScales.delete(cv)}
 c.setTransform(k,0,0,k,0,0);
 c.fillStyle='#172e27';c.fillRect(0,0,W,H);
 c.textAlign='center';c.textBaseline='middle';
 const box=(x,y,label,on)=>{
  c.fillStyle=on?'#d0e7a1':'#33584a';c.strokeStyle=on?'#e9f4cd':'#70967e';c.lineWidth=2;
  c.beginPath();c.roundRect(x-boxW/2,y-boxH/2,boxW,boxH,Math.round(boxH*.3));c.fill();c.stroke();
  c.fillStyle=on?'#173b2b':'#e5f0df';c.font='600 '+f+'px sans-serif';
  c.fillText(label,x,y+1,boxW-Math.round(f*.7));
 };
 const arrow=(ax,ay,bx,by,on)=>{
  const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
  const edge=u=>Math.min(Math.abs(u[0])>.001?(boxW/2+5)/Math.abs(u[0]):1e9,Math.abs(u[1])>.001?(boxH/2+5)/Math.abs(u[1]):1e9);
  const t0=edge([ux,uy]),x1=ax+ux*t0,y1=ay+uy*t0,x2=bx-ux*t0,y2=by-uy*t0;
  if(Math.hypot(x2-x1,y2-y1)<6)return;
  const head=Math.max(7,Math.round(f*.55));
  c.strokeStyle=on?'#d0e7a1':'#729583';c.fillStyle=c.strokeStyle;c.lineWidth=on?4:2;
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
  c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-ux*head-uy*head*.5,y2-uy*head+ux*head*.5);c.lineTo(x2-ux*head+uy*head*.5,y2-uy*head-ux*head*.5);c.closePath();c.fill();
 };
 if(wheel){
  const cx=W/2,cy=H/2;
  const pts=steps.map((_,i)=>[cx+rx*Math.cos(-Math.PI/2+i*2*Math.PI/5),cy+ry*Math.sin(-Math.PI/2+i*2*Math.PI/5)]);
  for(let i=0;i<5;i++)arrow(pts[i][0],pts[i][1],pts[(i+1)%5][0],pts[(i+1)%5][1],i===cycleStep);
  pts.forEach((p,i)=>box(p[0],p[1],labels[i],i===cycleStep));
  c.fillStyle='#c5dbaf';c.font='600 '+big+'px sans-serif';
  c.fillText(L(cycleMode),cx,cy-Math.round(small*.8),rx*1.1);
  c.font='500 '+small+'px sans-serif';
  c.fillText(t('Microbial transformations','Transformasi mikrob','微生物转化过程'),cx,cy+Math.round(big*.7),rx*1.3);
 }else{
  c.fillStyle='#c5dbaf';c.font='600 '+big+'px sans-serif';
  c.fillText(L(cycleMode),W/2,Math.round(big*.9),W-24);
  c.font='500 '+small+'px sans-serif';
  c.fillText(t('Microbial transformations','Transformasi mikrob','微生物转化过程'),W/2,Math.round(big*1.6+small*.9),W-24);
  const ys=steps.map((_,i)=>titleH+i*(boxH+gap)+boxH/2);
  for(let i=0;i<steps.length-1;i++)arrow(W/2,ys[i],W/2,ys[i+1],i===cycleStep);
  /* The last step feeds the first, so the cycle closes down the left-hand lane. */
  const last=steps.length-1,on=cycleStep===last,lane=Math.round(W/2-boxW/2-13),left=W/2-boxW/2;
  c.strokeStyle=on?'#d0e7a1':'#729583';c.fillStyle=c.strokeStyle;c.lineWidth=on?4:2;
  c.beginPath();c.moveTo(left,ys[last]);c.lineTo(lane+8,ys[last]);c.quadraticCurveTo(lane,ys[last],lane,ys[last]-8);
  c.lineTo(lane,ys[0]+8);c.quadraticCurveTo(lane,ys[0],lane+8,ys[0]);c.lineTo(left-7,ys[0]);c.stroke();
  const head=Math.max(7,Math.round(f*.55));
  c.beginPath();c.moveTo(left,ys[0]);c.lineTo(left-head,ys[0]-head*.5);c.lineTo(left-head,ys[0]+head*.5);c.closePath();c.fill();
  ys.forEach((y,i)=>box(W/2,y,labels[i],i===cycleStep));
 }
 c.setTransform(1,0,0,1,0,0);
}
const ctrl=[['Competition','Beneficial microbes may occupy resources or space before other organisms can access them.','Resources represented as gold particles. Green and red represent competing microbial groups.'],['Antibiosis','Some strains release metabolites that affect other microorganisms. Effects depend on strain and environment.','Green cells are surrounded by a schematic metabolite zone.'],['Mycoparasitism','Some Trichoderma strains interact directly with other fungi, including contact, coiling and enzymatic effects.','Green hyphae approach a red fungal filament.']];
function biocontrol(){return heading(sectionName('biocontrol'),t('Evidence for biological disease management, exact research strains and conceptual mechanisms.','Bukti pengurusan penyakit biologi, isolat kajian dan mekanisme konsep.','生物病害管理证据、具体研究菌株及概念机制。'))+bioMatchHTML()+'<h2 class="bio-mechanism-title">'+t('Explore biological mechanisms','Terokai mekanisme biologi','探索生物机制')+'</h2><div class="labgrid"><div class="visual"><canvas id="controlcanvas" width="680" height="440"></canvas><div class="caption">Conceptual mechanism · not efficacy data or a treatment recommendation</div></div><div class="card"><h2>Mechanism</h2><button class="btn ghost" data-action="control-play" aria-pressed="'+controlPlay+'">'+(controlPlay?t("Pause animation","Jeda animasi","暂停动画"):t("Play animation","Mainkan animasi","播放动画"))+'</button><div class="steps">'+ctrl.map((s,i)=>'<button class="step '+(controlMode===i?'active':'')+'" data-control="'+i+'">'+s[0]+'</button>').join('')+'</div><h3>'+ctrl[controlMode][0]+'</h3><p>'+ctrl[controlMode][1]+'</p>'+note(ctrl[controlMode][2])+'<div class="field"><b>Important</b><p>Field application must be evaluated for the specific strain, crop, conditions and registered product.</p></div></div></div>'}
function drawControl(){
 let cv=$('#controlcanvas');if(!cv)return;
 let c=cv.getContext('2d'),r=rand(44),pts=Array.from({length:30},()=>[r()*580+50,r()*300+60]);
 let start=performance.now();
 function tick(now){
  if(page!=='biocontrol'||!cv.isConnected)return;
  let elapsed=controlPlay?(now-start)/1000:0,w=cv.width;
  /* The legend is written in three languages and follows the reader's text size, so the
     picture grows a line taller where the two entries will not sit side by side. */
  const f=canvasUnits(cv,17),lineH=Math.round(f*1.35);
  c.font='600 '+f+'px sans-serif';
  const legendA='● '+t('Beneficial group','Kumpulan bermanfaat','有益菌群'),
        legendB='● '+t('Other microbe / target','Mikrob lain / sasaran','其他微生物／靶标'),
        wA=c.measureText(legendA).width,wB=c.measureText(legendB).width,
        gap=Math.round(f*1.4),oneRow=wA+gap+wB<=w-44,
        band=(oneRow?lineH:lineH*2)+Math.round(f*.8),H=372+band;
  if(cv.height!==H){cv.height=H;c.font='600 '+f+'px sans-serif'}
  c.fillStyle='#20382e';c.fillRect(0,0,w,H);
  if(controlMode===2){c.lineCap='round';c.strokeStyle='#d0867b';c.lineWidth=16;c.beginPath();c.moveTo(60,220);c.bezierCurveTo(250,155,400,270,620,200);c.stroke();c.strokeStyle='#b6d97f';c.lineWidth=6;c.beginPath();c.moveTo(140,390);for(let j=0;j<120;j++){let x=140+j*3.6,y=220+Math.sin(j*.3+elapsed*2)*23+Math.max(0,65-j)*2.6;c.lineTo(x,y)}c.stroke()}
  else{pts.forEach((p,i)=>{let x=p[0]+Math.sin(elapsed+i)*8,y=p[1]+Math.cos(elapsed+i)*8;if(controlMode===1&&i<12){c.fillStyle='#8ebd7330';c.beginPath();c.arc(x,y,28+Math.sin(elapsed*2+i)*5,0,7);c.fill()}c.fillStyle=i<15?'#a7d57d':'#d59587';c.beginPath();c.ellipse(x,y,10,4,i*.7,0,7);c.fill();if(controlMode===0){c.fillStyle='#ecd299';c.beginPath();c.arc(p[0]+12,p[1]+15,3,0,7);c.fill()}})}
  c.textAlign='left';c.textBaseline='alphabetic';
  const base=372+Math.round(f*1.05);
  c.fillStyle='#e4f0dc';c.fillText(legendA,22,base);
  c.fillStyle='#e4ad9f';c.fillText(legendB,oneRow?Math.min(22+wA+gap,w-22-wB):22,oneRow?base:base+lineH);
  if(controlPlay)raf=requestAnimationFrame(tick)
 }
 tick(start)
}
function lab(){return heading(sectionName('lab'),'Use practice calculations to understand microbial counts, community diversity and theoretical population growth.')+'<div class="chips">'+[['cfu','CFU calculator'],['diversity','Diversity calculator'],['growth','Theoretical growth']].map(([k,n])=>'<button class="chip '+(k===labTab?'active':'')+'" data-lab="'+k+'">'+n+'</button>').join('')+'</div><div class="labgrid"><div class="card">'+(labTab==='cfu'?'<h2>Estimate CFU per mL</h2><p>Enter supplied count data from a fictional sample.</p><div class="control"><label for="colonies">Observed colonies</label><input id="colonies" type="number" min="0" step="1" value="" inputmode="numeric"></div><div class="control"><label for="dilution">Dilution factor (e.g. 0.0001)</label><input id="dilution" type="number" min="0" max="1" step="any" value="" inputmode="decimal"></div><div class="control"><label for="volume">Sample volume represented (mL)</label><input id="volume" type="number" min="0" step="any" value="" inputmode="decimal"></div>':labTab==='diversity'?'<h2>Shannon diversity index</h2><p>Enter abundance counts separated by commas.</p><div class="control"><label for="abundance">Community counts</label><input id="abundance" type="text" value="" style="width:100%"></div>':'<h2>Population growth illustration</h2><p>A dimensionless theoretical logistic curve. Adjust model parameters, not actual incubation conditions.</p><div class="control"><label for="pop">Starting population index</label><input id="pop" type="range" min="1" max="35" value="10"></div><div class="control"><label for="rate">Relative growth rate</label><input id="rate" type="range" min="1" max="10" value="5"></div>')+'<div id="calc-result" class="result" aria-live="polite"></div>'+note('Educational calculation only. Not a live laboratory protocol, product potency test or validated diagnostic method.')+'</div><div class="card"><h2>'+ (labTab==='cfu'?'Formula':labTab==='diversity'?'Community composition':'Conceptual growth curve')+'</h2><canvas id="labchart" width="600" height="380" style="width:100%;height:auto"></canvas><div id="calc-desc" class="subtle"></div></div></div>'}
function calcLab(){let res=$('#calc-result'),desc=$('#calc-desc'),cv=$('#labchart'),c=cv?.getContext('2d');if(!res||!c)return;const cw=cv.width,ch=cv.height,big=canvasUnits(cv,19),mid=canvasUnits(cv,17);c.clearRect(0,0,cw,ch);c.fillStyle='#f4f7ef';c.fillRect(0,0,cw,ch);c.fillStyle='#1c5c43';c.font='bold '+big+'px sans-serif';c.textAlign='center';c.textBaseline='alphabetic';if(labTab==='cfu'){let a=+$('#colonies').value,b=+$('#dilution').value,v=+$('#volume').value;let valid=['colonies','dilution','volume'].every(k=>$('#'+k).value!=='')&&Number.isSafeInteger(a)&&a>=0&&Number.isFinite(b)&&b>0&&b<=1&&Number.isFinite(v)&&v>0&&Number.isFinite(b*v)&&b*v>0&&Number.isFinite(a/(b*v));const cfuBlank=['colonies','dilution','volume'].every(k=>$('#'+k).value==='');res.innerHTML=valid?'<small>'+t('Estimated concentration','Anggaran kepekatan','浓度估算值')+'</small><strong>'+(a/(b*v)).toExponential(2)+' CFU/mL</strong>':cfuBlank?t('Fill in the three boxes above to see the result.','Isi tiga kotak di atas untuk melihat keputusan.','填写上方三个框即可看到结果。'):t('Colony count must be a whole number of 0 or more, dilution must be above 0 and up to 1, and volume must be above 0.','Bilangan koloni mesti nombor bulat 0 atau lebih, pencairan mesti melebihi 0 dan sehingga 1, dan isi padu mesti melebihi 0.','菌落数要是 0 或以上的整数，稀释倍数要大于 0 且不超过 1，体积要大于 0。');/* The formula is laid out around the words, because they are as tall as the reader
 asked for and the denominator can run to two lines. */
 const numerator=t('colony count','bilangan koloni','菌落数');
 c.font='bold '+mid+'px sans-serif';
 const belowLines=canvasLines(c,t('dilution × represented volume (mL)','pencairan × isi padu diwakili (mL)','稀释倍数 × 所代表体积（mL）'),cw-80);
 const lineH=Math.round(mid*1.3),bodyH=Math.round(big*1.25)*2+14+belowLines.length*lineH+10;
 let y=Math.round((ch-bodyH)/2+big);
 c.font='bold '+big+'px sans-serif';c.fillText('CFU/mL =',cw/2,y,cw-60);
 y+=Math.round(big*1.25);c.fillText(numerator,cw/2,y,cw-80);
 const ruleY=y+Math.round(big*.5)+8,ruleW=Math.min(cw-60,Math.max(c.measureText(numerator).width,...belowLines.map(l=>c.measureText(l).width))+56);
 c.strokeStyle='#2c684f';c.lineWidth=3;c.beginPath();c.moveTo((cw-ruleW)/2,ruleY);c.lineTo((cw+ruleW)/2,ruleY);c.stroke();
 c.font=mid+'px sans-serif';
 belowLines.forEach((line,i)=>c.fillText(line,cw/2,ruleY+Math.round(mid*1.1)+i*lineH,cw-70));desc.textContent=t("CFU is an estimate of viable colony-forming units, not necessarily individual cells.","CFU ialah anggaran unit pembentuk koloni yang hidup, bukan semestinya sel individu.","CFU 是可培养菌落形成单位的估算值，不一定等于单个细胞数。")}else if(labTab==='diversity'){const raw=$('#abundance').value.trim();// A Chinese keyboard gives ， and 、, and people also use spaces or semicolons; all mean the same thing here.
 const arr=raw.replace(/[\uff0c\u3001;\uff1b\s]+/g,',').split(',').filter(x=>x!=='');const nums=arr.map(Number),sum=nums.reduce((a,b)=>a+b,0);if(!raw){res.textContent=t('Enter the count for each group above, separated by commas.','Masukkan bilangan bagi setiap kumpulan di atas, dipisahkan dengan koma.','请在上方输入每个群组的数量，用逗号分隔。');return}if(arr.length>200){res.textContent=t('That is more than 200 groups. Enter up to 200.','Itu melebihi 200 kumpulan. Masukkan sehingga 200 sahaja.','超过 200 个群组，最多只能输入 200 个。');return}if(nums.some(x=>!Number.isSafeInteger(x)||x<0)||!Number.isSafeInteger(sum)||sum<=0){res.textContent=t('Each count must be a whole number of 0 or more, and they must add up to more than 0. Example: 40, 25, 20, 15','Setiap bilangan mesti nombor bulat 0 atau lebih, dan jumlahnya mesti melebihi 0. Contoh: 40, 25, 20, 15','每个数量都要是 0 或以上的整数，合计要大于 0。例如：40、25、20、15');return}let H=-nums.reduce((s,n)=>{let p=n/sum;return s+(p?p*Math.log(p):0)},0);let richness=nums.filter(n=>n>0).length,simpson=1-nums.reduce((s,n)=>s+(n/sum)**2,0),evenness=richness>1?H/Math.log(richness):null;res.innerHTML='<small>'+L('Shannon index (natural log)')+'</small><strong>'+H.toFixed(3)+'</strong><div class="metric-grid"><span>Richness<b>'+richness+'</b></span><span>Simpson 1−D<b>'+simpson.toFixed(3)+'</b></span><span>Pielou evenness<b>'+(evenness===null?'N/A':evenness.toFixed(3))+'</b></span></div>';let colors=['#387a59','#91ae62','#d5b46a','#779f9c','#977b9e'];let angle=-Math.PI/2;const px=cw/2,py=Math.round(ch*.47),pr=Math.round(Math.min(cw,ch)*.36);nums.forEach((n,i)=>{let next=angle+2*Math.PI*n/sum;c.fillStyle=colors[i%5];c.beginPath();c.moveTo(px,py);c.arc(px,py,pr,angle,next);c.closePath();c.fill();angle=next});
 /* The hole is cut to hold the total at the reader's text size. */
 c.font='bold '+big+'px sans-serif';
 const hole=Math.min(pr-18,Math.max(Math.round(pr*.44),Math.round(c.measureText(String(sum)).width/2)+Math.round(big*.8)));
 c.fillStyle='#f4f7ef';c.beginPath();c.arc(px,py,hole,0,7);c.fill();c.fillStyle='#275c43';c.fillText(sum,px,py+Math.round(big*.36),hole*1.8);desc.textContent='H = −Σ pᵢ ln(pᵢ). Higher values indicate greater richness and/or evenness. Simpson 1−D is the probability two independent draws are from different groups; Pielou evenness = H/ln(S), undefined when S=1.'}else{let n=+$('#pop').value,k=+$('#rate').value/10;let fx=x=>100/(1+(100/n-1)*Math.exp(-k*x));res.innerHTML='<small>Ending population index</small><strong>'+fx(10).toFixed(1)+' / 100</strong>';/* The two axis names are written along the top and the foot, where they have the room
 to be read at the reader's text size; turned on their side they would not. */
 const lab=canvasUnits(cv,17),axL=46,axT=Math.round(lab*2.2),axB=ch-Math.round(lab*2.2),axR=cw-30;
 c.strokeStyle='#a8b8a4';c.lineWidth=2;c.beginPath();c.moveTo(axL,axT);c.lineTo(axL,axB);c.lineTo(axR,axB);c.stroke();
 c.strokeStyle='#377450';c.lineWidth=4;c.beginPath();for(let x=0;x<=100;x++){let px=axL+x*(axR-axL)/100,py=axB-fx(x/10)*(axB-axT)/104;if(!x)c.moveTo(px,py);else c.lineTo(px,py)}c.stroke();
 c.fillStyle='#47654f';c.font='500 '+lab+'px sans-serif';
 c.textAlign='left';c.fillText(t('Population index','Indeks populasi','种群指数'),axL-6,Math.round(lab*1.2),cw-axL);
 c.textAlign='center';c.fillText(t('Relative time','Masa relatif','相对时间'),(axL+axR)/2,ch-Math.round(lab*.5),axR-axL);desc.textContent='Dimensionless logistic model with a fixed carrying-capacity index of 100; not a prediction of microbial growth in a real setting.'}}
const questions=[['Which process converts atmospheric nitrogen into reduced nitrogen?',['Nitrification','Nitrogen fixation','Denitrification'],1,'Certain microorganisms use nitrogenase to reduce N₂.'],['Which symbiosis helps plants explore soil for phosphorus?',['Arbuscular mycorrhiza','Anthracnose','Basal stem rot'],0,'Mycorrhizal hyphae can transfer phosphorus to compatible plants.'],['Which pathogen is associated with oil palm basal stem rot?',['Rhizobium leguminosarum','Azotobacter chroococcum','Ganoderma boninense'],2,'Ganoderma boninense is an important oil palm pathogen in Southeast Asia.'],['Why is microbial strain identity important?',['All strains have identical effects','Traits and performance vary between strains','It never matters'],1,'Species-level labels do not establish consistent efficacy or safety.'],['What is an oomycete?',['A fungus-like organism distinct from true fungi','A nitrogen gas','A plant root'],0,'Oomycetes are distinct from true fungi, despite similar filamentous growth.']];
questions.push(['Which type of microorganism is Phytophthora palmivora?',['A bacterium','An oomycete','An archaeon'],1,'Phytophthora belongs to oomycetes, not true fungi.'],['Which crop is especially associated with Rigidoporus microporus in Malaysia?',['Rubber','Rice','Citrus'],0,'White root rot is an important rubber disease.'],['Which compound is formed by nitrite oxidation?',['Atmospheric nitrogen','Carbon dioxide','Nitrate'],2,'Nitrite oxidizers convert nitrite to nitrate.'],['Which organism is used in some microbial insect-control products?',['Beauveria bassiana','Ganoderma boninense','Rhizobium leguminosarum'],0,'Selected Beauveria strains are entomopathogenic agents.'],['Why are visual field symptoms insufficient for a diagnosis?',['All diseases are visually unique','Different causes can look similar','Plants do not show symptoms'],1,'Confirmation may require crop history and diagnostic testing.'],['Which organism group includes ammonia oxidizers distinct from bacteria?',['Viruses','Archaea','Oomycetes'],1,'Some archaea convert ammonia to nitrite.'],['Which plant is associated with nitrogen-fixing cyanobacteria in paddy research?',['Azolla','Oil palm','Banana'],0,'Azolla contains nitrogen-fixing cyanobacterial symbionts.'],['What does CFU represent?',['A direct count of every cell','A colony-forming unit','A plant nutrient concentration'],1,'One colony may originate from one or multiple viable cells.'],['Which disease is associated with Pseudocercospora fijiensis?',['Black Sigatoka','Bacterial wilt','White root rot'],0,'Black leaf streak affects banana and plantain.'],['What does a high-quality biocontrol claim require?',['Only a species name','An attractive label','Strain-specific evidence and approved uses'],2,'Evidence depends on strain, crop, environment and registration.']);
function quiz(){let q=questions[quizIndex],a=quizAnswers[quizIndex];return heading(sectionName('quiz'),'Test your understanding of agricultural microbiology.')+'<div class="card" style="max-width:720px"><div class="row"><span class="subtle">'+t('Question ','Soalan ','第 ')+(quizIndex+1)+t(' of ',' daripada ',' 题 / ')+questions.length+'</span><span class="subtle">'+t('Correct: ','Betul: ','答对：')+quizAnswers.filter((x,i)=>x===questions[i][2]).length+'</span></div><h2 style="margin:15px 0">'+q[0]+'</h2>'+q[1].map((o,i)=>'<button class="quizoption '+(a!==undefined?(i===q[2]?'correct':i===a?'wrong':''):'')+'" data-answer="'+i+'" '+(a!==undefined?'disabled':'')+'>'+(microbes.find(m=>m.name===o)?scientificHTML(microbes.find(m=>m.name===o)):L(o))+'</button>').join('')+(a!==undefined?note((a===q[2]?L('Correct!'):L('Not quite.'))+' '+L(q[3]))+'<div style="margin-top:16px">'+btn(quizIndex===questions.length-1?'Restart quiz':'Next question',quizIndex===questions.length-1?'restart-quiz':'next-quiz')+'</div>':'')+'</div>'}
const bioGroups=[
["Nitrogen-fixing inoculants","Rhizobium and Azospirillum","Nitrogen fixation in compatible symbioses or root associations.","Host compatibility, strain identity, viability and local effectiveness.",["rhizobium","azospirillum","azotobacter"]],
["Mycorrhizal inoculants","Arbuscular mycorrhizal fungi","Symbiotic nutrient transfer and soil exploration.","Plant compatibility, soil conditions and documented colonization.",["mycorrhiza"]],
["Plant growth-promoting bacteria","Bacillus and Pseudomonas groups","Strain-dependent nutrient mobilization and plant-growth effects.","Strain identification, credible field evidence, storage and product label.",["bacillus","pseudomonas"]],
["Fungal biocontrol agents","Trichoderma groups","Fungal competition and interactions, plus plant-mediated responses.","Target crop and pathogen, registered use and strain-level data.",["tricho"]],
["Microbial insect biocontrol","Beauveria and Metarhizium groups","Certain strains affect susceptible insect hosts.","Registered target and use, non-target safety, environmental suitability.",["beauveria","metarhizium"]]
];
function bioinputs(){return heading(sectionName('bioinputs'),'Explore biological input categories, their mechanisms and what to check when evaluating a microbial product.')+'<div class="cards">'+bioGroups.map(([name,org,mechanism,evaluate,ids])=>'<article class="card"><span class="bubble">♧</span><h2 style="font-size:20px;margin:12px 0 4px">'+name+'</h2><p>'+org+'</p>'+field('Mechanism',mechanism)+field('Evaluation considerations',evaluate)+'<div class="steps">'+ids.map(id=>'<button class="step" data-detail="'+id+'">'+microbes.find(m=>m.id===id).name+'</button>').join('')+'</div></article>').join('')+'</div>'+note('No commercial products, compatibility claims or application rates are recommended. Follow local regulations and the registered product label; efficacy depends on strain, crop and conditions.')}
let refQuery="";
function renderReferenceList(){
 const box=$('#refresults');if(!box)return;
 const q=refQuery.trim().toLowerCase();
 const all=Object.entries(refs).filter(([k])=>!['microeco','qiime'].includes(k))
  .filter(([k,[n,u,type]])=>!q||(n+' '+(type||'')+' '+u).toLowerCase().includes(q));
 const slice=listSlice("references",all,25);
 const pager=listPagerHTML("references",slice,t("Reference pages","Halaman rujukan","\u53c2\u8003\u6587\u732e\u5206\u9875"));
 box.innerHTML='<p class="subtle result-count">'+all.length+' '+t("references","rujukan","\u6761\u53c2\u8003\u6587\u732e")+
  (slice.pages>1?' \u00b7 '+t("showing ","memaparkan ","\u663e\u793a ")+(slice.first+1)+'\u2013'+slice.last:'')+'</p>'+pager+
  (all.length?slice.rows.map(([k,[n,u,type]])=>'<a class="reference" data-reference href="'+esc(u)+'" rel="noopener noreferrer" target="_blank"><strong>'+esc(n)+'</strong><small>'+esc(L(type||'Reading resource'))+' \u00b7 '+esc(u)+'</small></a>').join('')
   :'<div class="empty">'+t("No references match that.","Tiada rujukan sepadan.","\u6ca1\u6709\u7b26\u5408\u7684\u53c2\u8003\u6587\u732e\u3002")+'</div>')+pager;
}
function references(){return heading(sectionName('references'),t('Research references and open-source tools.','Rujukan penyelidikan dan alat sumber terbuka.','研究参考文献及开源工具。'))+'<section class="card release-info"><h2>'+t('About AgriMicro','Mengenai AgriMicro','关于“探索微生物”')+'</h2><p>'+t('An educational reference for tropical crop microbiology. Illustrations and simulations are conceptual, not diagnostic images or measured predictions.','Rujukan pendidikan mikrobiologi tanaman tropika. Ilustrasi dan simulasi adalah konseptual, bukan imej diagnostik atau ramalan terukur.','热带作物微生物学教学参考。插图和模拟为概念展示，并非诊断图像或实测预测。')+'</p><ul><li>'+t('Check exact crop, pathogen, ingredient and study context. Laboratory activity is not proof of field control.','Semak tanaman, patogen, perawis dan konteks kajian yang tepat. Aktiviti makmal bukan bukti kawalan di ladang.','核对具体作物、病原、有效成分和研究情境。实验室活性不等于田间防效。')+'</li><li>'+t('Verify local pesticide registration and product labels; consult a qualified agricultural adviser for treatment decisions.','Sahkan pendaftaran racun perosak dan label produk tempatan; rujuk penasihat pertanian bertauliah untuk keputusan rawatan.','核实当地农药登记和产品标签；防治决策请咨询专业农业顾问。')+'</li><li>'+t('Notebook entries and imported count tables are processed on your device. Export backups; clearing browser data may remove saved notes.','Catatan dan jadual kiraan diproses pada peranti anda. Eksport sandaran; memadam data pelayar boleh membuang catatan.','笔记及导入的计数表在本机处理。请导出备份；清除浏览器数据可能删除笔记。')+'</li></ul><a class="btn ghost" href="https://github.com/stanleywoosweeleong/AgriMicro/issues" target="_blank" rel="noopener noreferrer">'+t('Report an issue or suggest an improvement','Laporkan masalah atau cadangkan penambahbaikan','反馈问题或提出改进建议')+'</a><p class="subtle">'+t('GitHub issues are public; omit private farm or personal details.','Isu GitHub adalah umum; jangan sertakan butiran ladang atau peribadi yang sulit.','GitHub 问题为公开内容，请勿填写私人农场或个人资料。')+'</p></section><div class="searchbar"><input id="refsearch" type="search" placeholder="'+L('Search scientific references...')+'" aria-label="'+L('Search scientific references...')+'"></div><div class="card"><h2 style="margin-bottom:15px">'+t('Scientific references','Rujukan saintifik','科学参考文献')+'</h2><div id="refresults"></div><h2 style="margin:22px 0 15px">'+t('Open-source research tools','Alat penyelidikan sumber terbuka','开源研究工具')+'</h2>'+['microeco','qiime'].map(k=>'<a class="reference" href="'+refs[k][1]+'" rel="noopener noreferrer" target="_blank"><strong>'+refs[k][0]+'</strong><small>'+t('External project — not incorporated into AgriMicro','Projek luar — tidak disepadukan ke dalam AgriMicro','外部项目 — 未并入“探索微生物”')+'</small></a>').join('')+note(t('Original educational summaries, with source links and evidence types. Sources may describe individual laboratory studies, reviews, or local reports; these do not establish general product efficacy. No third-party repositories or datasets have been incorporated.','Ringkasan pendidikan asli, dengan pautan sumber dan jenis bukti. Sumber mungkin menerangkan kajian makmal individu, ulasan atau laporan tempatan; semua itu tidak menetapkan keberkesanan produk secara am. Tiada repositori atau set data pihak ketiga disepadukan.','原创的教学性摘要，附有来源链接和证据类型。来源可能是单项实验室研究、综述或本地报告，都不能证明某个产品普遍有效。本软件未并入任何第三方数据库或数据集。'))+'</div>'}
function save(id){saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];put('agrimicro-saved',saved);if(page==='encyclopedia')updateResults();else if(page==='home'){render();drawCards()}}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;if(d.thumbPage!==undefined){const next=+d.thumbPage;if(next>=1&&next<=thumbPages&&next!==thumbPage){thumbPage=next;updateResults();document.getElementById("thumbnail-pages-top")?.scrollIntoView({block:"start"});}return}if(d.thumbRetry!==undefined){retryThumbnails();return}if(d.action==='cache-all-images'){requestImageCache('cache-all-images');return}if(bioClick(d)||visualClick(d)||v3Click(d)||v2Click(d))return;if(d.action==='clear-filters'){filter='All';crop='All crops';query='';functionalFilter='All functions';sortMode='featured';render();return}if(d.page){go(d.page);return}if(d.detail){detail(d.detail);return}if(d.save){save(d.save);return}if(d.filter){filter=d.filter;render();return}if(d.root!==undefined){rootMode=+d.root;render();return}if(d.cycle){cycleMode=d.cycle;cycleStep=0;render();return}if(d.cyclestep!==undefined){cycleStep=+d.cyclestep;render();return}if(d.action==='control-play'){controlPlay=!controlPlay;render();return}if(d.control!==undefined){controlMode=+d.control;render();return}if(d.lab){labTab=d.lab;render();return}if(d.answer!==undefined){const answer=Number(d.answer);if(quizAnswers[quizIndex]!==undefined||!Number.isInteger(answer)||answer<0||answer>=questions[quizIndex][1].length)return;quizAnswers[quizIndex]=answer;put('agrimicro-quiz-v2',{index:quizIndex,answers:quizAnswers});render();return}let a=d.action;if(a?.startsWith('save:')){const id=a.split(':')[1];save(id);b.textContent=L(saved.includes(id)?'Remove favourite':'Save favourite')}else if(a==='previous-cycle'){cycleStep=(cycleStep+4)%5;render()}else if(a==='next-cycle'){cycleStep=(cycleStep+1)%5;render()}else if(a==='next-quiz'){if(quizAnswers[quizIndex]===undefined||quizIndex>=questions.length-1)return;quizIndex++;put('agrimicro-quiz-v2',{index:quizIndex,answers:quizAnswers});render()}else if(a==='restart-quiz'){quizIndex=0;quizAnswers=[];put('agrimicro-quiz-v2',{index:0,answers:[]});render()}})
function bindPage(){if(page==='encyclopedia'){updateResults();$('#search').addEventListener('input',e=>{query=e.target.value;const field=e.target;clearTimeout(searchTimer);searchTimer=setTimeout(()=>{if(page==='encyclopedia'&&$('#search')===field)updateResults()},130)});$('#crop').addEventListener('change',e=>{crop=e.target.value;updateResults()});$('#function-filter').addEventListener('change',e=>{functionalFilter=e.target.value;updateResults()});$('#sort').addEventListener('change',e=>{sortMode=e.target.value;updateResults()})}if(page==='microscope'){$('#organism').addEventListener('change',e=>{if(profileById(e.target.value))selected=e.target.value;render();$('#organism')?.focus?.({preventScroll:true})});$('#zoom')?.addEventListener('input',e=>{zoom=+e.target.value;$('#zoomval').textContent=Math.round(zoom*100)+'%';drawScope()});document.querySelectorAll('[data-colour-mode]').forEach(button=>button.addEventListener('click',()=>setColourMode(button.dataset.colourMode)))}if(page==='lab')$('#main').querySelectorAll('input').forEach(el=>el.addEventListener('input',calcLab));if(page==='home')drawCards();if(page==='references'){renderReferenceList();$('#refsearch').addEventListener('input',e=>{refQuery=e.target.value;listPages.references=1;renderReferenceList()})}}
$('#skip-main').onclick=e=>{e.preventDefault();$('#main').focus?.({preventScroll:true});$('#main').scrollIntoView?.({block:'start'})};
wireFolds();wireProfile();wireTop();window.setLanguage=l=>{if(!['en','ms','zh'].includes(l))return;lang=l;put('agrimicro-lang',lang);document.documentElement.lang=lang;connection();render();};window.addEventListener('hashchange',()=>{const route=resolveAppRoute(location.hash.slice(1));if(route&&(route.page!==page||(route.mode&&route.mode!==microscopyMode))){applyAppRoute(route);if($('#detail').open)$('#detail').close();render();window.scrollTo(0,history.state?.y||0);$('#main').focus?.({preventScroll:true})}});function connection(){$('#connection').textContent=L(navigator.onLine?'Online · local reference':'Offline mode')}/* A panel that rebuilds on its own does not redraw the whole screen, so the picks are also
   kept when the app goes into the background or is closed. */
window.addEventListener('pagehide',rememberPicks);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')rememberPicks()});
window.addEventListener('online',connection);window.addEventListener('offline',connection);connection();if(!['en','ms','zh'].includes(lang))lang='en';const qp=get('agrimicro-quiz-v2',null);if(qp&&Number.isInteger(qp.index)&&qp.index>=0&&qp.index<questions.length&&Array.isArray(qp.answers)){quizIndex=qp.index;quizAnswers=qp.answers.slice(0,questions.length).map((x,i)=>Number.isInteger(x)&&x>=0&&x<questions[i][1].length?x:undefined)}document.documentElement.lang=lang;applyPicks();const startRoute=resolveAppRoute(location.hash.slice(1));if(startRoute)applyAppRoute(startRoute);if(page==='microscope'&&typeof URLSearchParams!=="undefined"){const id=new URLSearchParams(location.search||"").get("microbe");if(id&&profileById(id))selected=id;}if(page==="biocontrol"&&typeof URLSearchParams!=="undefined"){const id=new URLSearchParams(location.search||"").get("pathogen");if(id)bioInit(id);}if(page==="fungicides"&&typeof URLSearchParams!=="undefined"){const params=new URLSearchParams(location.search||""),id=params.get("pathogen"),ingredient=params.get("ingredient");if(id&&profileById(id)){resetPathogenFinder(id);selectEfficacyPathogen(id)}if(ingredient&&ingredientEntry(ingredient)){setEvidenceIngredient(ingredient);fungicideMode=id&&profileById(id)?"pathogen":"ingredient"}}if(page==="crops"&&typeof URLSearchParams!=="undefined"){const key=new URLSearchParams(location.search||"").get("crop");const match=cropAtlas.find(c=>c.key.toLowerCase()===String(key).toLowerCase());if(match)atlasKey=match.key;}if(page==="encyclopedia"&&typeof URLSearchParams!=="undefined"){const type=new URLSearchParams(location.search||"").get("type");const match=["Beneficial","Pathogen","Variable","Bacterium","Fungus","Oomycete","Archaeon","Cyanobacterium","Protist","Virus","Favourites"].find(x=>x.toLowerCase()===String(type).toLowerCase());if(match)filter=match;}render();if(page==="encyclopedia"&&typeof URLSearchParams!=="undefined"){const id=new URLSearchParams(location.search||"").get("microbe");if(id&&profileById(id))detail(id);}configureOffline();
