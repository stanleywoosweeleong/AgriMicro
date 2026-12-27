/* Every box the reader sees is checked at phone width, in all three languages and at both text
   sizes. Stanley's phone showed the beneficial-microbe warning a whole screen tall, its round
   "!" squashed to a narrow oval and jump to top hidden behind it, because style.css dressed the
   bare <aside> element as the sidebar and three notes in the app are written as <aside>. The
   same rule hid two of those notes altogether below 901px. So this test fails when a framed box
   is far taller than what is in it, when a mark meant to be round is not, when jump to top is
   covered, and when a note is in the page but not shown. */
const {chromium}=require('playwright');
const assert=require('assert/strict');
const BASE=process.env.BASE||'http://127.0.0.1:4179';

const openEveryFold=`window.openEveryFold=function(){
 for(const f of document.querySelectorAll('#detail details.fold')){if(!f.open){f.open=true;f.dispatchEvent(new Event('toggle'))}}
}`;

const readBoxes=()=>{
 const sheet=document.querySelector('#detail[open]'),root=sheet||document.querySelector('main')||document.body;
 const faults=[],name=el=>(el.getAttribute('data-beneficial-warning')?'the beneficial warning':(typeof el.className==='string'&&el.className.trim()?el.className.trim().split(/\s+/)[0]:el.tagName.toLowerCase()));
 const shown=el=>{const s=getComputedStyle(el);return s.display!=='none'&&s.visibility!=='hidden'&&parseFloat(s.opacity)>0};
 let looked=0;
 for(const el of root.querySelectorAll('*')){
  if(el.closest('#sidebar'))continue;
  /* A note written into the page but never shown is as bad as a broken one. */
  if(el.tagName==='ASIDE'&&el.textContent.trim()&&!shown(el)){faults.push('the note "'+name(el)+'" is in the page but not shown');continue}
  if(!shown(el))continue;
  const s=getComputedStyle(el),r=el.getBoundingClientRect();
  if(!r.width||!r.height)continue;
  looked++;
  /* A mark drawn as a circle has to be as wide as it is tall. */
  if(/50%/.test(s.borderRadius||'')&&Math.max(r.width,r.height)>10){
   const ratio=r.width/r.height;
   if(ratio<0.8||ratio>1.25)faults.push('the round mark on "'+name(el)+'" is '+Math.round(r.width)+' by '+Math.round(r.height)+'px');
  }
  /* A box the reader can see the edges of should end where its words end. */
  const framed=s.borderTopWidth!=='0px'||s.borderLeftWidth!=='0px'||(s.backgroundColor&&s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='transparent');
  const kids=[...el.children].filter(shown);
  /* Only a box that really does hold more than it shows is allowed to be taller than its words. */
  const scrolls=(/auto|scroll/.test(s.overflowY)||/auto|scroll/.test(s.overflow))&&el.scrollHeight>el.clientHeight+2;
  if(framed&&kids.length&&r.height>140&&!scrolls&&!el.querySelector('canvas,img,svg,video,iframe')){
   let bottom=-Infinity;
   for(const k of kids){const kr=k.getBoundingClientRect();if(kr.width||kr.height)bottom=Math.max(bottom,kr.bottom)}
   const empty=r.bottom-(parseFloat(s.paddingBottom)||0)-bottom;
   if(bottom>-Infinity&&empty>90)faults.push('the box "'+name(el)+'" is '+Math.round(r.height)+'px tall with '+Math.round(empty)+'px empty under its words');
  }
 }
 /* Jump to top must be reachable: whatever is under the finger has to be the button itself. */
 const float=document.querySelector(sheet?'#detailtop':'#page-top');
 if(float&&shown(float)&&!float.hidden){
  const f=float.getBoundingClientRect();
  if(f.width&&f.height&&f.top>=0&&f.bottom<=innerHeight+1){
   const hit=document.elementFromPoint(Math.round(f.left+f.width/2),Math.round(f.top+f.height/2));
   if(hit&&hit!==float&&!float.contains(hit)&&!hit.contains(float))faults.push('jump to top is covered by "'+name(hit)+'"');
  }
 }
 return {faults,looked};
};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
 const faults=[];let states=0,elements=0;
 for(const language of ['zh','ms','en']){
  for(const textSize of ['m','xl']){
   const context=await browser.newContext({viewport:{width:352,height:760}});
   await context.addInitScript(([l,s])=>{localStorage.setItem('agrimicro-lang',JSON.stringify(l));localStorage.setItem('agrimicro-textsize',JSON.stringify(s))},[language,textSize]);
   const tab=await context.newPage();
   const errors=[];tab.on('pageerror',e=>errors.push(String(e).slice(0,140)));
   await tab.goto(BASE+'/index.html#encyclopedia',{waitUntil:'load'});
   await tab.waitForTimeout(700);
   await tab.evaluate(openEveryFold);
   await tab.evaluate(`window.readBoxes=${readBoxes.toString()}`);
   /* Every profile, with all of its folds open: that is where the warning sits. */
   const ids=await tab.evaluate(()=>microbes.map(m=>m.id));
   for(const id of ids){
    const where=`profile ${id} · ${language} · ${textSize}`;
    states++;
    let state;
    try{
     /* The sheet is scrolled down a little, because jump to top only shows once it is. */
     await tab.evaluate(i=>{shutProfile();detail(i);openEveryFold();const sheet=document.querySelector('#detail[open]');if(sheet)sheet.scrollTop=420},id);
     /* Jump to top appears a moment after the scroll, so the read waits for it. */
     await tab.waitForTimeout(200);
     state=await tab.evaluate(()=>window.readBoxes());
    }catch(err){faults.push(where+': the profile would not open — '+String(err.message||err).split('\n')[0]);continue}
    elements+=state.looked;
    for(const fault of state.faults)faults.push(where+': '+fault);
   }
   await tab.evaluate(()=>shutProfile());
   /* The same notes live on two screens of their own. */
   const screens=[
    ['fungicides · a beneficial microbe',()=>{page='fungicides';moaPathogen='bacillus';efficacyIngredient='';render()}],
    ['fungicides · the mixture note',()=>{page='fungicides';moaPathogen='phytophthora';efficacyIngredient='Azoxystrobin';render()}],
    ['crop atlas · a field note',()=>{page='crops';
      for(const crop of cropAtlas){atlasKey=crop.key;render();if(document.querySelector('.crop-field-note'))return}
      render()}]
   ];
   for(const [label,setup] of screens){
    const where=`${label} · ${language} · ${textSize}`;
    states++;
    let state;
    try{await tab.evaluate(setup);await tab.evaluate(()=>window.scrollTo(0,420));await tab.waitForTimeout(300);state=await tab.evaluate(()=>window.readBoxes())}
    catch(err){faults.push(where+': the screen would not draw — '+String(err.message||err).split('\n')[0]);continue}
    elements+=state.looked;
    for(const fault of state.faults)faults.push(where+': '+fault);
   }
   /* Both notes have to be on the screen they belong to, not merely in the page. */
   const notes=await tab.evaluate(()=>{
    const out={};
    page='crops';
    for(const crop of cropAtlas){atlasKey=crop.key;render();if(document.querySelector('.crop-field-note'))break}
    const note=document.querySelector('.crop-field-note');
    out.field=note?getComputedStyle(note).display!=='none'&&note.getBoundingClientRect().height>0:null;
    page='fungicides';moaPathogen='phytophthora';efficacyIngredient='Azoxystrobin';render();
    const mix=document.querySelector('.eff-related-mixture');
    out.mixture=mix?getComputedStyle(mix).display!=='none'&&mix.getBoundingClientRect().height>0:null;
    return out;
   });
   if(notes.field===false)faults.push(`the crop field note is hidden at 352px · ${language} · ${textSize}`);
   if(notes.field===null)faults.push(`no crop field note was found to check · ${language} · ${textSize}`);
   if(notes.mixture===false)faults.push(`the related mixture note is hidden at 352px · ${language} · ${textSize}`);
   if(notes.mixture===null)faults.push(`no related mixture note was found to check · ${language} · ${textSize}`);
   if(errors.length)faults.push(`page error · ${language} · ${textSize}: ${errors[0]}`);
   await context.close();
  }
 }
 await browser.close();
 console.log('Looked at '+states+' screen states and '+elements+' boxes at phone width.');
 if(faults.length){
  const kind=f=>f.includes('empty under its words')?'a box taller than its words':f.includes('round mark')?'a round mark that is not round':f.includes('jump to top is covered')?'jump to top covered':f.includes('not shown')||f.includes('is hidden')?'a note the reader never sees':f.includes('would not')?'a screen that would not draw':'other';
  const counts={};faults.forEach(f=>{const k=kind(f);counts[k]=(counts[k]||0)+1});
  console.log('Faults: '+faults.length+' — '+JSON.stringify(counts));
  faults.slice(0,12).forEach(f=>console.log(' - '+f));
 }
 assert.equal(faults.length,0,'a box far taller than its words, a mark that should be round, jump to top covered, or a note the reader never sees');
 console.log('PASS: every box ends where its words end, round marks are round, jump to top is reachable and both notes are shown.');
})();
