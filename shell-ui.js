/* Header controls, the share box and the first-launch language picker.
   Kept apart from app.js: this is the app's chrome, not its content. */
(function(){
 "use strict";
 const $=s=>document.querySelector(s);
 const SITE='https://stanleywoosweeleong.github.io/AgriMicro/';
 const read=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}};
 const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const lang=()=>document.documentElement.lang||'en';
 const T=(en,ms,zh)=>lang()==='ms'?ms:lang()==='zh'?zh:en;

 /* ---- Text size (Aa). Three steps; the choice is kept for next time. ---- */
 const STEPS=['m','l','xl'];
 let fs=read('agrimicro-textsize','m');
 if(!STEPS.includes(fs))fs='m';
 function applyTextSize(){
  const h=document.documentElement;
  if(h&&h.classList){
   h.classList.remove('fs-l','fs-xl');
   if(fs!=='m')h.classList.add('fs-'+fs);
  }
  const b=$('#textsize');
  if(b){
   b.className='hbtn fs-'+fs;
   b.setAttribute('aria-label',fs==='m'?T('Text size: medium','Saiz teks: sederhana','字号：中')
    :fs==='l'?T('Text size: large','Saiz teks: besar','字号：大')
    :T('Text size: extra large','Saiz teks: sangat besar','字号：特大'));
  }
 }

 /* ---- Language. The button shows the language you are reading now. ---- */
 const LABEL={en:'EN',ms:'BM',zh:'中文'};
 function applyLanguageButton(){
  const b=$('#language');
  if(b){b.textContent=LABEL[lang()]||'EN';b.setAttribute('aria-label',T('Language','Bahasa','语言'));}
 }

 /* ---- Wording that the app's own localiser does not reach. ---- */
 window.localizeShell=function(){
  applyLanguageButton();applyTextSize();
  const set=(sel,txt)=>{const n=$(sel);if(n)n.textContent=txt;};
  /* The app is called 探索微生物 in Chinese and AgriMicro in English and Malay. The installed
     icon keeps AgriMicro: one manifest serves all three languages. */
  const app=T('AgriMicro','AgriMicro','探索微生物');
  set('#phone-brand span',app);set('#brand-name',app);
  document.title=app+' — '+T('Agricultural Microbiology Laboratory','Makmal Mikrobiologi Pertanian','农业微生物学');
  set('#share-title',T('Share this app','Kongsi aplikasi ini','分享这个软件'));
  set('#share-hint',T('Scan this code with a phone camera to open the app.','Imbas kod ini dengan kamera telefon untuk membuka aplikasi.','用手机相机扫描这个二维码，就能打开软件。'));
  set('#share-apps',T('More apps:','Lagi aplikasi:','更多软件：'));
  set('#share-wa-text',T('Share on WhatsApp','Kongsi di WhatsApp','用 WhatsApp 分享'));
  set('#share-copy',T('Copy link','Salin pautan','复制链接'));
  set('#share-more',T('More…','Lagi…','更多…'));
  set('#share-install',T('Install on this device','Pasang pada peranti ini','安装到这部设备'));
  const x=$('#share-close');if(x)x.setAttribute('aria-label',T('Close','Tutup','关闭'));
  const sb=$('#sharebtn');if(sb)sb.setAttribute('aria-label',T('Share','Kongsi','分享'));
  const wa=$('#share-wa');
  if(wa)wa.href='https://wa.me/?text='+encodeURIComponent(
   T('AgriMicro — see what lives in your soil. Free, works offline: ',
     'AgriMicro — lihat apa yang hidup dalam tanah anda. Percuma, berfungsi luar talian: ',
     '探索微生物 — 看看你土壤里有什么。免费，离线也能用：')+SITE);
 };

 /* ---- Share box ---- */
 let lastFocus=null;
 function openShare(){
  const box=$('#sharebox');if(!box)return;
  lastFocus=document.activeElement;box.hidden=false;
  const s=$('#share-status');if(s)s.textContent='';
  const first=$('#share-close');if(first)first.focus();
 }
 function closeShare(){
  const box=$('#sharebox');if(!box||box.hidden)return;
  box.hidden=true;
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
 }
 async function copyLink(){
  const s=$('#share-status');
  try{
   await navigator.clipboard.writeText(SITE);
   if(s)s.textContent=T('Link copied.','Pautan disalin.','链接已复制。');
  }catch(e){
   if(s)s.textContent=T('Copy did not work. Press and hold the address above to copy it.','Salinan gagal. Tekan dan tahan alamat di atas untuk menyalinnya.','复制没有成功。长按上方地址即可复制。');
  }
 }

 /* ---- First launch: choose a language, and keep the choice. ---- */
 function pickerNeeded(){return read('agrimicro-lang',null)===null;}
 function setPickerOpen(open){
  const p=$('#langpick');if(!p)return;
  p.hidden=!open;
  ['#sidebar','.main','#bnav'].forEach(sel=>{
   const n=document.querySelector(sel);if(!n)return;
   if(open){n.setAttribute('inert','');n.setAttribute('aria-hidden','true');}
   else{n.removeAttribute('inert');n.removeAttribute('aria-hidden');}
  });
  if(open){const f=p.querySelector('button');if(f)f.focus();}
 }

 function wire(){
  /* Choosing a language anywhere, including from the picker, settles the question. */
  const base=window.setLanguage;
  if(typeof base==='function')window.setLanguage=function(l){base(l);setPickerOpen(false);applyLanguageButton();};
  applyTextSize();applyLanguageButton();
  const ts=$('#textsize');
  if(ts)ts.addEventListener('click',()=>{
   fs=STEPS[(STEPS.indexOf(fs)+1)%STEPS.length];save('agrimicro-textsize',fs);applyTextSize();
   /* The words drawn inside a picture are not page text, so the pictures are drawn again to follow this setting. */
   window.redrawCanvases?.();
  });
  const lb=$('#language');
  if(lb)lb.addEventListener('click',()=>{
   const order=['en','ms','zh'];
   const next=order[(order.indexOf(lang())+1)%order.length];
   if(window.setLanguage)window.setLanguage(next);
   applyLanguageButton();
  });
  const sb=$('#sharebtn');if(sb)sb.addEventListener('click',openShare);
  const sc=$('#share-close');if(sc)sc.addEventListener('click',closeShare);
  const box=$('#sharebox');
  if(box)box.addEventListener('click',e=>{if(e.target===box)closeShare();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeShare();});
  const cp=$('#share-copy');if(cp)cp.addEventListener('click',copyLink);
  const more=$('#share-more');
  if(more&&navigator.share){
   more.hidden=false;
   more.addEventListener('click',()=>{navigator.share({title:T('AgriMicro','AgriMicro','探索微生物'),url:SITE}).catch(()=>{})});
  }
  const pk=$('#langpick');
  if(pk)pk.addEventListener('click',e=>{
   const b=e.target.closest('button[data-lang]');if(!b)return;
   if(window.setLanguage)window.setLanguage(b.dataset.lang);
   setPickerOpen(false);
  });
  if(pickerNeeded())setPickerOpen(true);
  if(window.localizeShell)window.localizeShell();
 }

 /* The install prompt is the browser's; keep it until the user opens the share box. */
 let installEvent=null;
 window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();installEvent=e;
  const b=$('#share-install');
  if(b){b.hidden=false;b.addEventListener('click',()=>{installEvent&&installEvent.prompt();b.hidden=true;});}
 });

 /* The app also runs inside a plain test harness, where this chrome has nothing to do. */
 function start(){try{wire()}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
 else start();
})();
