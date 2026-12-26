/* Phone and tablet navigation, after the Symbiosis app: one bar at the bottom that names
   the screen you are on (tap it for the list of all screens), with previous and next.
   The bar and the list show below 901px; wider screens keep the side menu. */
(function(){
 "use strict";
 const $=s=>document.querySelector(s);
 const T=(en,ms,zh)=>{const l=document.documentElement.lang;return l==='ms'?ms:l==='zh'?zh:en};

 /* The one place that sets the order. Previous, next, the numbers and the list all follow it.
    [group name en, ms, zh, [[screen id, one line saying what is there: en, ms, zh]]].
    Screen names come from `sections`, so the bar and the side menu can never disagree. */
 const GROUPS=[
  ["","","",[
   ["home","Start here","Mula di sini","从这里开始"]]],
  ["Crops and diseases","Tanaman dan penyakit","作物与病害",[
   ["crops","Good and bad microbes by crop","Mikrob baik dan jahat ikut tanaman","按作物看有益菌和病原菌"],
   ["conditions","Signs of disease on each crop","Tanda penyakit pada setiap tanaman","各种作物的病征"],
   ["infection","How disease gets into a plant","Cara penyakit masuk ke tumbuhan","病菌怎样侵入植物"]]],
  ["Control and inputs","Kawalan dan input","防治与投入品",[
   ["fungicides","What each fungicide acts on","Sasaran tindakan setiap racun kulat","每种杀菌剂作用在哪里"],
   ["biocontrol","Good microbes against disease","Mikrob baik melawan penyakit","用有益菌对付病原菌"],
   ["bioinputs","Biofertilisers and biopesticides","Baja bio dan racun perosak bio","生物肥料与生物农药"]]],
  ["Microbes","Mikrob","认识微生物",[
   ["encyclopedia","Every microbe, with pictures","Semua mikrob, dengan gambar","全部微生物，附图片"],
   ["microscope","A microbe up close, also in 3D","Lihat mikrob dari dekat, juga 3D","放大看微生物，也有3D"],
   ["compare","Put microbes side by side","Letak mikrob sebelah-menyebelah","把微生物放在一起比较"]]],
  ["Soil and roots","Tanah dan akar","土壤与根系",[
   ["rhizosphere","Life around the roots","Kehidupan di sekeliling akar","根周围的微生物"],
   ["cycles","Nitrogen, phosphorus and carbon","Nitrogen, fosforus dan karbon","氮、磷、碳怎样循环"]]],
  ["Tools","Alat","工具",[
   ["notebook","Write down what you see","Catat apa yang anda lihat","记下你看到的情况"],
   ["lab","Colony and diversity calculators","Kalkulator koloni dan kepelbagaian","菌落数与多样性计算"],
   ["microbiome","Compare your sample tables","Banding jadual sampel anda","比较你的样本数据表"]]],
  ["Learn and look up","Belajar dan rujuk","学习与查阅",[
   ["quiz","Test what you have learned","Uji apa yang anda pelajari","测试学到的知识"],
   ["glossary","Science words explained","Maksud istilah sains","科学名词解释"],
   ["references","Where the facts come from","Dari mana fakta diambil","资料从哪里来"]]]
 ];
 const ORDER=GROUPS.flatMap(g=>g[3].map(s=>s[0]));
 window.PHONE_NAV_ORDER=ORDER;

 const NAME={en:2,ms:3,zh:4};
 const nameOf=id=>{const s=sections.find(x=>x[0]===id);return s?s[NAME[document.documentElement.lang]||2]:id};
 let current='home';

 /* Called by app.js on every render, so the bar always names the screen that is showing. */
 window.updatePhoneNav=function(id){
  if(ORDER.includes(id))current=id;
  const k=ORDER.indexOf(current),n=ORDER.length,name=nameOf(current),bar=$('#bnav');
  if(!bar)return;
  $('#bnav-name').textContent=name;
  $('#bnav-count').textContent=T('Screen ','Skrin ','第')+(k+1)+' / '+n+T('','','页');
  $('#bnav-progress').style.width=k/(n-1)*100+'%';
  const label=T('Screens','Skrin','页面');
  bar.setAttribute('aria-label',label);
  $('#bnav-list').setAttribute('aria-label',T('Now on: ','Kini di: ','目前页面：')+name+T('. Open the list of screens','. Buka senarai skrin','。打开页面列表'));
  const prev=$('#bnav-prev'),next=$('#bnav-next');
  prev.disabled=k===0;next.disabled=k===n-1;
  prev.setAttribute('aria-label',k?T('Previous: ','Sebelumnya: ','上一页：')+nameOf(ORDER[k-1]):T('Previous','Sebelumnya','上一页'));
  next.setAttribute('aria-label',k<n-1?T('Next: ','Seterusnya: ','下一页：')+nameOf(ORDER[k+1]):T('Next','Seterusnya','下一页'));
  $('#screens-title').textContent=T('All screens','Semua skrin','全部页面');
  $('#screens-close').setAttribute('aria-label',T('Close','Tutup','关闭'));
  const home=$('#phone-brand');if(home)home.setAttribute('aria-label',T('AgriMicro','AgriMicro','探索微生物')+' · '+nameOf('home'));
  let i=0;
  $('#screens-body').innerHTML=GROUPS.map(g=>{
   const title=T(g[0],g[1],g[2]);
   return (title?'<h3>'+title+'</h3>':'')+'<ul>'+g[3].map(s=>
    '<li><button type="button" class="screen-row" data-screen="'+s[0]+'"'+(s[0]===current?' aria-current="page"':'')+'>'+
    '<span class="screen-n">'+(++i)+'</span><span class="screen-text"><b>'+nameOf(s[0]).replace(/&/g,'&amp;')+'</b><small>'+T(s[1],s[2],s[3])+'</small></span></button></li>').join('')+'</ul>';
  }).join('');
 };

 /* ---- The list. Opening it is a history step, so the phone's Back button closes it. ---- */
 const listed=()=>!!(history.state&&history.state.screens);
 const behind=()=>['#sidebar','.main','#bnav'].map($).filter(Boolean);
 function show(){
  const box=$('#screens');if(!box||!box.hidden)return;
  box.hidden=false;document.documentElement.classList.add('list-open');
  behind().forEach(n=>n.setAttribute('inert',''));
  $('#bnav-list').setAttribute('aria-expanded','true');
  const row=box.querySelector('[aria-current="page"]');
  if(row){row.focus({preventScroll:true});row.scrollIntoView({block:'center'})}
 }
 function hide(){
  const box=$('#screens');if(!box||box.hidden)return;
  box.hidden=true;document.documentElement.classList.remove('list-open');
  behind().forEach(n=>n.removeAttribute('inert'));
  const b=$('#bnav-list');b.setAttribute('aria-expanded','false');b.focus({preventScroll:true});
 }
 function open(){
  if(!$('#screens').hidden)return;
  history.replaceState(Object.assign({},history.state,{y:window.scrollY}),'');
  history.pushState({screens:true},'');show();
 }
 function close(){if(listed())history.back();else hide()}
 function pick(id){
  if(id===current){close();return}
  /* The chosen screen takes over the list's own history step: one Back returns to the screen before. */
  hide();go(id,listed());
 }

 let tapAt=0;
 function step(by){
  const now=Date.now();if(now-tapAt<300)return;tapAt=now; /* a double tap moves one screen, not two */
  const id=ORDER[ORDER.indexOf(current)+by];if(id)go(id);
 }
 function wire(){
  const box=$('#screens');if(!box||!$('#bnav'))return;
  if(listed())history.replaceState(null,'');
  $('#bnav-list').addEventListener('click',open);
  $('#bnav-prev').addEventListener('click',()=>step(-1));
  $('#bnav-next').addEventListener('click',()=>step(1));
  $('#screens-close').addEventListener('click',close);
  box.addEventListener('click',e=>{
   if(e.target===box){close();return}
   const b=e.target.closest('[data-screen]');if(b)pick(b.dataset.screen);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden){e.preventDefault();close()}});
  window.addEventListener('popstate',()=>{if(listed())show();else hide()});
  /* A long name wraps instead of being cut, so the page keeps clear of the bar's real height. */
  if(typeof ResizeObserver==='function')new ResizeObserver(()=>{
   /* Only the part on the screen counts: the bar's own box runs past the bottom edge. */
   const bar=$('#bnav'),past=parseFloat(getComputedStyle(bar).bottom)||0;
   document.documentElement.style.setProperty('--bnav-h',Math.max(0,bar.offsetHeight+past)+'px');
  }).observe($('#bnav'));
  /* Turning a tablet to a wide layout must not leave the list open over the side menu. */
  const wide=matchMedia('(min-width:901px)');
  if(wide.addEventListener)wide.addEventListener('change',e=>{if(e.matches&&!box.hidden)close()});
 }
 function start(){try{wire()}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
 else start();
})();
