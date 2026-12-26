/* Rectangular buttons you can tap, in place of dropdown menus.
   The original <select> stays in the page, hidden, and still carries the value,
   so every handler already listening for its change event keeps working. */
(function(){
 "use strict";
 const SHORT=8;                /* up to this many choices fit as a row of buttons */
 const lang=()=>document.documentElement.lang||'en';
 const T=(en,ms,zh)=>lang()==='ms'?ms:lang()==='zh'?zh:en;
 const labelFor=sel=>{
  const l=document.querySelector('label[for="'+CSS.escape(sel.id||'')+'"]');
  return (l&&l.textContent.trim())||sel.getAttribute('aria-label')||'';
 };
 const current=sel=>sel.options[sel.selectedIndex]||sel.options[0];

 function choose(sel,value){
  if(sel.value===value)return;
  sel.value=value;
  sel.dispatchEvent(new Event('change',{bubbles:true}));
 }

 /* ---- Few choices: a row of rectangular buttons. ---- */
 function buildGroup(sel){
  const box=document.createElement('div');
  box.className='choiceset';box.setAttribute('role','group');
  const name=labelFor(sel);if(name)box.setAttribute('aria-label',name);
  const buttons=[...sel.options].map(o=>{
   const b=document.createElement('button');
   b.type='button';b.className='choice';b.textContent=o.textContent;
   b.addEventListener('click',()=>choose(sel,o.value));
   box.appendChild(b);
   return [b,o.value];
  });
  /* The value can change from elsewhere, so the marked button follows the select. */
  const paint=()=>buttons.forEach(([b,v])=>b.setAttribute('aria-pressed',String(sel.value===v)));
  paint();
  sel.addEventListener('change',paint);
  return box;
 }

 /* ---- Many choices: a button that opens a searchable list of the same buttons. ---- */
 let sheet=null;
 function ensureSheet(){
  if(sheet)return sheet;
  sheet=document.createElement('div');
  sheet.className='sheet choice-sheet';sheet.hidden=true;
  sheet.innerHTML='<div class="sheet-card choice-card">'+
   '<button type="button" class="sheet-x" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true">'+
   '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button>'+
   '<h2 class="choice-title"></h2>'+
   '<input type="search" class="choice-search" autocomplete="off" spellcheck="false">'+
   '<p class="choice-count" role="status" aria-live="polite"></p>'+
   '<div class="choice-list"></div></div>';
  document.body.appendChild(sheet);
  sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('[data-close]'))closeSheet()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
  return sheet;
 }
 let sheetReturn=null;
 /* The open list takes one history step, so Back, or a swipe back, closes the list
    instead of changing the screen under it and leaving it over the next one. */
 const canStep=typeof history!=='undefined'&&Boolean(history.pushState);
 function closeSheet(fromHistory){
  if(!sheet||sheet.hidden)return;
  sheet.hidden=true;
  if(!fromHistory&&canStep&&history.state&&history.state.choiceSheet)history.back();
  if(sheetReturn&&sheetReturn.focus)sheetReturn.focus();
 }
 if(canStep){
  window.addEventListener('popstate',()=>{if(sheet&&!sheet.hidden)closeSheet(true)});
  window.addEventListener('hashchange',()=>{if(sheet&&!sheet.hidden)closeSheet(true)});
 }
 let sheetFor=null;
 function openSheet(sel,opener){
  const s=ensureSheet();sheetReturn=opener;sheetFor=sel;
  s.querySelector('.choice-title').textContent=labelFor(sel)||T('Choose','Pilih','请选择');
  const search=s.querySelector('.choice-search');
  search.placeholder=T('Search','Cari','搜索');
  search.setAttribute('aria-label',T('Search the list','Cari dalam senarai','在列表中搜索'));
  s.querySelector('.sheet-x').setAttribute('aria-label',T('Close','Tutup','关闭'));
  search.value='';
  const list=s.querySelector('.choice-list'),count=s.querySelector('.choice-count');
  const render=q=>{
   const needle=q.trim().toLowerCase();
   list.textContent='';let shown=0;
   [...sel.options].forEach(o=>{
    if(needle&&!o.textContent.toLowerCase().includes(needle))return;
    shown++;
    const b=document.createElement('button');
    b.type='button';b.className='choice choice-row';b.textContent=o.textContent;
    b.setAttribute('aria-pressed',String(o.selected));
    b.addEventListener('click',()=>{choose(sel,o.value);closeSheet()});
    list.appendChild(b);
   });
   count.textContent=shown+' / '+sel.options.length;
   if(!shown)list.innerHTML='<p class="choice-empty">'+T('Nothing matches that.','Tiada yang sepadan.','没有符合的项目。')+'</p>';
  };
  render('');
  search.oninput=()=>render(search.value);
  s.hidden=false;
  if(canStep&&!(history.state&&history.state.choiceSheet))history.pushState(Object.assign({},history.state,{choiceSheet:1}),'');
  search.focus();
 }

 function buildOpener(sel){
  const b=document.createElement('button');
  b.type='button';b.className='choice choice-open';
  const name=labelFor(sel);
  const paint=()=>{
   const o=current(sel);
   b.textContent=o?o.textContent:'';
   b.setAttribute('aria-label',(name?name+': ':'')+(o?o.textContent:''));
  };
  paint();
  b.addEventListener('click',()=>openSheet(sel,b));
  sel.addEventListener('change',paint);
  return b;
 }

 /* What the buttons are showing. The app rebuilds a list's options in place (the crops
    change with the scope, for one), and that fires no event, so without this check the
    buttons would go on showing a choice the list no longer holds. */
 const shape=sel=>sel.options.length+'|'+sel.selectedIndex+'|'+(sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].textContent:'');
 function enhance(root){
  (root||document).querySelectorAll('select:not([data-choice])').forEach(sel=>{
   if(!sel.options.length)return;
   sel.dataset.choice='1';
   sel.dataset.choiceShape=shape(sel);
   sel.hidden=true;sel.setAttribute('aria-hidden','true');sel.tabIndex=-1;
   const ui=sel.options.length<=SHORT?buildGroup(sel):buildOpener(sel);
   sel.insertAdjacentElement('afterend',ui);
  });
 }
 function refresh(root){
  (root||document).querySelectorAll('select[data-choice]').forEach(sel=>{
   if(!sel.options.length||sel.dataset.choiceShape===shape(sel))return;
   if(sheet&&!sheet.hidden&&sheetFor===sel)closeSheet();
   const ui=sel.nextElementSibling;
   if(ui&&(ui.classList.contains('choiceset')||ui.classList.contains('choice-open')))ui.remove();
   delete sel.dataset.choice;delete sel.dataset.choiceShape;
   enhance(sel.parentElement||document);
  });
 }

 function start(){
  try{enhance(document)}catch(e){}
  const main=document.querySelector('#main');
  if(!main||typeof MutationObserver!=='function')return;
  let queued=false;
  new MutationObserver(()=>{
   if(queued)return;queued=true;
   requestAnimationFrame(()=>{queued=false;try{refresh(main);enhance(main)}catch(e){}});
  }).observe(main,{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
 else start();
})();
