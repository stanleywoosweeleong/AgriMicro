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
 ['virtual lab',()=>{page='lab';render()}]
];
const read=()=>{
 const out=[],seen=new Set();
 for(const canvas of document.querySelectorAll('canvas')){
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
 return {canvases:out,overflow:document.documentElement.scrollWidth>window.innerWidth,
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
    for(const [name,setup] of screens){
     const where=`${name} · ${width}px · ${language} · ${textSize}`;
     checked++;
     let state;
     try{await tab.evaluate(setup);await tab.waitForTimeout(250);state=await tab.evaluate(read)}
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
     }
     if(errors.length)faults.push(where+': page error '+errors[0]);
    }
    await context.close();
   }
  }
 }
 await browser.close();
 console.log('Looked at '+checked+' screen states at phone width.');
 if(faults.length){
  const kind=f=>f.includes('lies over')?'words over a drawing':f.includes('px under')?'text under 17px':f.includes('is cut off')?'a label cut off':f.includes('mode button')?'a mode button under 17px':f.includes('swallows')?'a picture that swallows a scroll':f.includes('only')?'a picture given half the width':f.includes('would not draw')?'a screen that would not draw':f.includes('sideways')?'the page scrolling sideways':'other';
  const counts={};faults.forEach(f=>{const k=kind(f);counts[k]=(counts[k]||0)+1});
  console.log('Faults: '+faults.length+' — '+JSON.stringify(counts));
  faults.slice(0,12).forEach(f=>console.log(' - '+f));
 }
 assert.equal(faults.length,0,'words over a drawing, text under 17px, a squeezed picture or sideways scrolling at phone width');
 console.log('PASS: no words over a drawing, nothing under 17px, every picture full width and scrollable.');
})();
