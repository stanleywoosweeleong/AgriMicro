/* Every picture the app draws is checked at phone width, in all three languages and at both
   text sizes: no words may lie over a drawing, the words under a picture must be at least the
   app's own 17px, a picture must have the width of the screen rather than half of it, and a
   finger must still be able to scroll the page over a full-width canvas. Stanley's phone
   showed all four going wrong at once while every other test passed. */
const {chromium}=require('playwright');
const assert=require('assert/strict');
const BASE=process.env.BASE||'http://127.0.0.1:4179';
const screens=[
 ['microscope · compare',()=>{page='microscope';selected='bacillus';microscopyMode='compare';render()}],
 ['microscope · 2D',()=>{page='microscope';selected='bacillus';microscopyMode='optical';render()}],
 ['microscope · 3D',()=>{page='microscope';selected='bacillus';microscopyMode='3d';render()}],
 ['microscope · virus',()=>{page='microscope';selected=microbes.find(m=>m.type==='Virus').id;microscopyMode='compare';render()}],
 ['microscope · longest name',()=>{page='microscope';selected=microbes.slice().sort((a,b)=>(P(b,'trait')||'').length-(P(a,'trait')||'').length)[0].id;microscopyMode='compare';render()}],
 ['mechanism',()=>{page='fungicides';moaPathogen='rhizoctonia';efficacyIngredient='Azoxystrobin';render()}],
 ['rhizosphere',()=>{page='rhizosphere';render()}],
 ['nutrient cycles',()=>{page='cycles';render()}],
 ['biological control',()=>{page='biocontrol';render()}],
 ['infection',()=>{page='infection';render()}],
 ['virtual lab',()=>{page='lab';render()}],
 /* A profile opens on top of the screen, and its pictures were the smallest in the app:
    the sheet, the fold and the picture box each took a frame before the drawing began. */
 ['profile · microscope fold',()=>{shutProfile();detail('bacillus');openProfileFold(0)}],
 ['profile · 3D fold',()=>{shutProfile();detail('bacillus');openProfileFold(1)}],
 ['profile · virus',()=>{shutProfile();detail(microbes.find(m=>m.type==='Virus').id);openProfileFold(0)}],
 ['back after a profile',()=>{shutProfile();page='microscope';render()}]
];
/* Opening a fold builds its body and draws its picture, so the page is read after it. */
const openFold=`window.openProfileFold=function(n){
 const f=[...document.querySelectorAll('#detail details.fold')][n];
 if(f&&!f.open){f.open=true;f.dispatchEvent(new Event('toggle'))}
}`;
/* Jump to top floats at the lower right and the page bar sits at the foot of the screen.
   Neither may come to rest on a slider or a button, so the page is read at its end too. */
const readFoot=()=>{
 const sheet=document.querySelector('#detail[open]');
 const root=sheet||document;
 const floats=[sheet?sheet.querySelector('.detailtop'):document.querySelector('.page-top'),document.querySelector('.phone-nav,.bottom-nav,nav[aria-label]')].filter(Boolean);
 const covered=[];
 for(const float of floats){
  if(float.hidden)continue;
  /* Jump to top steps aside, and waits out of sight where a screen is all controls. */
  const shown=getComputedStyle(float);
  if(shown.opacity==='0'||shown.pointerEvents==='none'||shown.visibility==='hidden')continue;
  const f=float.getBoundingClientRect();
  if(!f.width||!f.height)continue;
  for(const control of root.querySelectorAll('input[type="range"],button,select,a[href]')){
   if(float===control||float.contains(control))continue;
   const r=control.getBoundingClientRect();
   if(!r.width||!r.height||r.bottom<0||r.top>window.innerHeight)continue;
   if(!(r.right<=f.left+1||r.left>=f.right-1||r.bottom<=f.top+1||r.top>=f.bottom-1))
    covered.push((control.getAttribute('aria-label')||control.className||control.tagName).slice(0,30));
  }
 }
 return [...new Set(covered)];
};
const read=()=>{
 const out=[],seen=new Set();
 /* While a profile is open it covers the page, so only its own pictures are read. */
 const sheet=document.querySelector('#detail[open]');
 const root=sheet||document;
 for(const canvas of root.querySelectorAll('canvas')){
  const box=canvas.getBoundingClientRect();
  if(!box.width||!box.height)continue;
  const holder=canvas.closest('.visual,.micro-view,.microcard,figure')||canvas.parentElement;
  const words=[];
  for(const node of holder.querySelectorAll('p,span,div,small,figcaption')){
   if(!node.textContent.trim()||node.querySelector('canvas'))continue;
   const r=node.getBoundingClientRect();
   if(!r.width||!r.height)continue;
   const overlap=!(r.right<=box.left+1||r.left>=box.right-1||r.bottom<=box.top+1||r.top>=box.bottom-1);
   words.push({text:node.textContent.trim().slice(0,40),overlap,size:parseFloat(getComputedStyle(node).fontSize)});
  }
  const id=canvas.id||canvas.dataset.foldCanvas||holder.className;
  if(seen.has(id+box.top))continue;seen.add(id+box.top);
  const room=canvas.closest('.microscopy-workspace')||holder;
  out.push({id,width:box.width,holder:room.getBoundingClientRect().width,touch:getComputedStyle(canvas).touchAction,words});
 }
 const bar=sheet?sheet.querySelector('.detailbar'):null;
 const jump=sheet?sheet.querySelector('.detailtop'):document.querySelector('.page-top');
 const covered=[];
 if(jump&&!jump.hidden){
  const j=jump.getBoundingClientRect();
  for(const control of root.querySelectorAll('input[type="range"],button,select')){
   if(control===jump||jump.contains(control))continue;
   const r=control.getBoundingClientRect();
   if(!r.width||!r.height)continue;
   if(!(r.right<=j.left+1||r.left>=j.right-1||r.bottom<=j.top+1||r.top>=j.bottom-1))
    covered.push((control.getAttribute('aria-label')||control.className||control.tagName).slice(0,30));
  }
 }
 /* A button's word must not break in the middle, and no button may be cut off. */
 const buttons=[];
 for(const button of root.querySelectorAll('button,.btn,.step')){
  const r=button.getBoundingClientRect();
  if(!r.width||!r.height)continue;
  const label=button.textContent.trim().slice(0,24);
  if(button.scrollWidth>button.clientWidth+1)buttons.push({label,fault:'is cut off'});
  for(const holder of [...button.querySelectorAll('*'),button]){
   for(const node of holder.childNodes){
    if(node.nodeType!==3||!node.textContent.trim())continue;
    let from=0;
    /* A line may break at a hyphen, a dash or a slash, so each piece between them is what
       has to stay whole. Chinese breaks between characters and is left alone. */
    for(const word of node.textContent.split(/[\s\u2010-\u2015/\u2044-]+/)){
     if(word.length<2||/[\u4e00-\u9fff\u3000-\u303f]/.test(word))continue;
     const at=node.textContent.indexOf(word,from);if(at<0)continue;from=at+word.length;
     const range=document.createRange();range.setStart(node,at);range.setEnd(node,at+word.length);
     if(range.getClientRects().length>1)buttons.push({label,fault:'breaks the word "'+word+'"'});
    }
   }
  }
 }
 return {canvases:out,buttons,overflow:document.documentElement.scrollWidth>window.innerWidth,
  sheet:sheet?{width:sheet.getBoundingClientRect().width,left:Math.round(sheet.getBoundingClientRect().left),bar:bar?bar.getBoundingClientRect().height:0}:null,
  screen:window.innerWidth,covered,
  modes:[...document.querySelectorAll('.micro-mode-btn')].map(b=>({size:parseFloat(getComputedStyle(b).fontSize),clipped:b.scrollWidth>b.clientWidth+1,label:b.textContent.trim().slice(0,20)}))};
};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
 const faults=[];let checked=0;
 for(const width of [352,393]){
  for(const language of ['zh','ms','en']){
   for(const textSize of ['m','xl']){
    const context=await browser.newContext({viewport:{width,height:760}});
    await context.addInitScript(([l,s])=>{localStorage.setItem('agrimicro-lang',JSON.stringify(l));localStorage.setItem('agrimicro-textsize',JSON.stringify(s))},[language,textSize]);
    const tab=await context.newPage();
    const errors=[];tab.on('pageerror',e=>errors.push(String(e).slice(0,140)));
    await tab.goto(BASE+'/index.html#microscope',{waitUntil:'load'});
    await tab.waitForTimeout(700);
    await tab.evaluate(openFold);
    await tab.evaluate(`window.readFoot=${readFoot.toString()}`);
    for(const [name,setup] of screens){
     const where=`${name} · ${width}px · ${language} · ${textSize}`;
     checked++;
     let state;
     try{await tab.evaluate(setup);await tab.waitForTimeout(320);state=await tab.evaluate(read)}
     catch(err){faults.push(where+': the screen would not draw — '+String(err.message||err).split('\n')[0]);continue}
     if(state.overflow)faults.push(where+': the page scrolls sideways');
     for(const button of state.modes){
      if(button.size<17)faults.push(where+': a mode button is '+button.size+'px');
      if(button.clipped)faults.push(where+': the mode button "'+button.label+'" is cut off');
     }
     for(const canvas of state.canvases){
      for(const word of canvas.words){
       if(word.overlap)faults.push(where+': "'+word.text+'" lies over '+canvas.id);
       if(word.size<17)faults.push(where+': "'+word.text+'" is '+word.size+'px under '+canvas.id);
      }
      if(canvas.touch==='none')faults.push(where+': '+canvas.id+' swallows a scroll');
      if(name.startsWith('microscope')&&canvas.holder&&canvas.width<canvas.holder*.85)
       faults.push(where+': '+canvas.id+' is only '+Math.round(canvas.width)+'px of '+Math.round(canvas.holder));
      /* In a profile the picture goes from one edge of the screen to the other. */
      if(name.startsWith('profile')&&canvas.width<state.screen-1)
       faults.push(where+': '+canvas.id+' is '+Math.round(canvas.width)+'px of the screen\'s '+state.screen);
     }
     if(name.startsWith('profile')&&state.sheet){
      if(state.sheet.width<state.screen-1||state.sheet.left>0)
       faults.push(where+': the profile is '+Math.round(state.sheet.width)+'px of the screen\'s '+state.screen);
      if(state.sheet.bar>58)faults.push(where+': the profile title bar is '+Math.round(state.sheet.bar)+'px tall');
     }
     for(const control of state.covered)faults.push(where+': jump to top covers '+control);
     for(const button of state.buttons||[])faults.push(where+': the button "'+button.label+'" '+button.fault);
     /* The same screen read again at its foot, where the floating button and the page bar are.
        A profile is left out here: it covers the page, so what lies behind it reads as hidden
        under the sheet, and tests/in-place.html?profile already checks its own button. */
     let foot=[];
     if(!name.startsWith('profile'))try{
      await tab.evaluate(()=>{const sheet=document.querySelector('#detail[open]');(sheet||window).scrollTo?.(0,(sheet||document.documentElement).scrollHeight);if(sheet)sheet.scrollTop=sheet.scrollHeight});
      await tab.waitForTimeout(220);foot=await tab.evaluate(()=>window.readFoot());
      await tab.evaluate(()=>{const sheet=document.querySelector('#detail[open]');if(sheet)sheet.scrollTop=0;else window.scrollTo(0,0)});
     }catch(err){faults.push(where+': the foot of the screen would not read — '+String(err.message||err).split('\n')[0])}
     for(const control of foot)faults.push(where+': something floating covers '+control+' at the foot');
     if(errors.length)faults.push(where+': page error '+errors[0]);
    }
    await context.close();
   }
  }
 }
 await browser.close();
 console.log('Looked at '+checked+' screen states at phone width.');
 if(faults.length){
  const kind=f=>f.includes('lies over')?'words over a drawing':f.includes('px under')?'text under 17px':f.includes('breaks the word')?'a word broken in a button':f.includes('is cut off')?'a label cut off':f.includes('mode button')?'a mode button under 17px':f.includes('swallows')?'a picture that swallows a scroll':f.includes('only')?'a picture given half the width':f.includes('would not draw')?'a screen that would not draw':f.includes('of the screen')?'a picture or sheet short of the screen':f.includes('title bar is')?'a tall title bar':f.includes('jump to top covers')?'jump to top over a control':f.includes('at the foot')?'something floating over a control':f.includes('would not read')?'a screen that would not read':f.includes('sideways')?'the page scrolling sideways':'other';
  const counts={};faults.forEach(f=>{const k=kind(f);counts[k]=(counts[k]||0)+1});
  console.log('Faults: '+faults.length+' — '+JSON.stringify(counts));
  faults.slice(0,12).forEach(f=>console.log(' - '+f));
 }
 assert.equal(faults.length,0,'words over a drawing, text under 17px, a squeezed picture or sideways scrolling at phone width');
 console.log('PASS: no words over a drawing, nothing under 17px, every picture full width and scrollable.');
})();
