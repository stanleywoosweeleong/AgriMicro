/* The app opens where the reader left it. Stanley picked 油棕's neighbour in the crop atlas,
   closed the app and found Oil palm, the default, waiting for him again. Every screen's
   one-of-many pick is kept now, and this test makes each pick through the app's own controls,
   reloads the page and reads it back. Searches and filters are deliberately not kept, so they
   are checked to come back empty. */
const {chromium}=require('playwright');
const assert=require('assert/strict');
const BASE=process.env.BASE||'http://127.0.0.1:4179';

/* Each pick: the screen it lives on, how a reader makes it, and how to read it back. */
const picks=[
 ['the crop in the atlas','crops',
  ()=>{const b=[...document.querySelectorAll('[data-atlas]')].find(x=>x.dataset.atlas!==atlasKey);b.click();return b.dataset.atlas},
  ()=>atlasKey],
 ['the microbe under the microscope','microscope',
  ()=>{const s=document.querySelector('#organism'),want=[...s.options].map(o=>o.value).find(v=>v!==selected);
       s.value=want;s.dispatchEvent(new Event('change'));return want},
  ()=>selected],
 ['the colour mode','microscope',
  ()=>{const b=[...document.querySelectorAll('[data-colour-mode]')].find(x=>x.dataset.colourMode!==stain);b.click();return b.dataset.colourMode},
  ()=>stain],
 ['the nutrient cycle','cycles',
  ()=>{const b=[...document.querySelectorAll('[data-cycle]')].find(x=>x.dataset.cycle!==cycleMode);b.click();return b.dataset.cycle},
  ()=>cycleMode],
 ['the root interaction','rhizosphere',
  ()=>{const b=[...document.querySelectorAll('[data-root]')].find(x=>+x.dataset.root!==rootMode);b.click();return +b.dataset.root},
  ()=>rootMode],
 ['the biological control step','biocontrol',
  ()=>{const b=[...document.querySelectorAll('[data-control]')].find(x=>+x.dataset.control!==controlMode);b.click();return +b.dataset.control},
  ()=>controlMode],
 ['the laboratory calculator','lab',
  ()=>{const b=[...document.querySelectorAll('[data-lab]')].find(x=>x.dataset.lab!==labTab);b.click();return b.dataset.lab},
  ()=>labTab],
 ['the infection pathway','infection',
  ()=>{const s=document.querySelector('#infection-route'),want=[...s.options].map(o=>+o.value).find(v=>v!==infectionIndex);
       s.value=String(want);s.dispatchEvent(new Event('change'));return want},
  ()=>infectionIndex],
 ['the plant defence','infection',
  ()=>{const s=document.querySelector('#defence-mode'),want=[...s.options].map(o=>+o.value).find(v=>v!==defenceIndex);
       s.value=String(want);s.dispatchEvent(new Event('change'));return want},
  ()=>defenceIndex],
 ['the organism on the fungicide screen','fungicides',
  ()=>{const want=microbes.find(m=>m.id!==moaPathogen&&m.role==='Pathogen').id;selectEfficacyPathogen(want);render();return want},
  ()=>moaPathogen],
 ['the active ingredient','fungicides',
  ()=>{const want=ingredientCatalog().map(a=>a.name).find(n=>n!==efficacyIngredient);setEvidenceIngredient(want);render();return want},
  ()=>efficacyIngredient],
 ['the microbes being compared','compare',
  ()=>{const want=microbes.slice(20,23).map(m=>m.id);compareIds=want;render();return want.join(',')},
  ()=>compareIds.join(',')],
 /* These two come last on purpose: going to the microscope by name is the 2D view, and
    choosing an organism on the fungicide screen is a pathogen lookup, so an earlier pick of
    either would be undone by a later screen anyway. */
 ['the microscope view','microscope',
  ()=>{const b=[...document.querySelectorAll('[data-microscopy-mode]')].find(x=>x.dataset.microscopyMode==='3d');b.click();return '3d'},
  ()=>microscopyMode],
 ['the lookup direction','fungicides',
  ()=>{const b=[...document.querySelectorAll('[data-fungicide-mode]')].find(x=>x.dataset.fungicideMode!==fungicideMode);b.click();return b.dataset.fungicideMode},
  ()=>fungicideMode]
];
/* What each screen shows when nothing has been picked. A pick that happens to match its own
   default would prove nothing, so the test checks that every pick really moved away from it. */
const defaults={'the crop in the atlas':'Oil palm','the microbe under the microscope':'bacillus',
 'the colour mode':'natural','the nutrient cycle':'Nitrogen','the root interaction':0,
 'the biological control step':0,'the laboratory calculator':'cfu','the infection pathway':0,
 'the plant defence':0,'the organism on the fungicide screen':'phytophthora',
 'the active ingredient':'Dimethomorph','the microbes being compared':'bacillus,tricho,ganoderma',
 'the microscope view':'optical','the lookup direction':'pathogen'};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox']});
 const faults=[];let checked=0;
 const open=async(context,hash='#home')=>{
  const tab=await context.newPage();
  tab.on('pageerror',e=>faults.push('page error: '+String(e).slice(0,140)));
  await tab.goto(BASE+'/index.html'+hash,{waitUntil:'load'});
  await tab.waitForTimeout(600);
  return tab;
 };
 for(const language of ['en','zh']){
  const context=await browser.newContext({viewport:{width:393,height:800}});
  await context.addInitScript(l=>localStorage.setItem('agrimicro-lang',JSON.stringify(l)),language);
  let tab=await open(context);
  /* Make every pick through the app's own controls, one screen at a time. */
  const wanted={};
  for(const [name,screen,choose] of picks){
   await tab.evaluate(s=>{go(s)},screen);
   await tab.waitForTimeout(220);
   try{wanted[name]=await tab.evaluate(choose);await tab.waitForTimeout(160)}
   catch(err){faults.push(name+' ('+language+'): could not be picked — '+String(err.message||err).split('\n')[0])}
  }
  /* Searching and filtering are not picks; they must not come back. */
  await tab.evaluate(()=>{go('encyclopedia');query='bacillus';filter='Bacterium';crop='Durian';render()});
  await tab.waitForTimeout(200);
  /* What the app is showing as it closes is what it has to show when it opens again. */
  for(const [name,,,read] of picks){
   try{wanted[name]=await tab.evaluate(read)}catch(err){faults.push(name+' ('+language+'): could not be read on closing')}
   if(wanted[name]!==undefined&&String(wanted[name])===String(defaults[name]))
    faults.push(name+' ('+language+'): the pick never moved away from the default, so nothing was proved');
  }
  await tab.close();
  /* Open the app again, as a new launch. */
  tab=await open(context);
  for(const [name,,,read] of picks){
   checked++;
   let had;
   try{had=await tab.evaluate(read)}catch(err){faults.push(name+' ('+language+'): could not be read — '+String(err.message||err).split('\n')[0]);continue}
   if(wanted[name]!==undefined&&String(had)!==String(wanted[name]))
    faults.push(name+' ('+language+'): came back as '+JSON.stringify(had)+' instead of '+JSON.stringify(wanted[name]));
  }
  const clean=await tab.evaluate(()=>({query,filter,crop}));
  checked++;
  if(clean.query!==''||clean.filter!=='All'||clean.crop!=='All crops')
   faults.push('a search or filter came back on the next launch ('+language+'): '+JSON.stringify(clean));
  /* A pick in the address still wins over the kept one. */
  await tab.close();
  tab=await open(context,'#microscope/compare');
  checked++;
  if(await tab.evaluate(()=>microscopyMode)!=='compare')faults.push('the view in the address lost to the kept one ('+language+')');
  await tab.close();
  tab=await open(context,'?crop=Durian#crops');
  checked++;
  if(await tab.evaluate(()=>atlasKey)!=='Durian')faults.push('the crop in the address lost to the kept one ('+language+')');
  await tab.close();
  await context.close();
 }
 /* A pick that no longer exists falls back to the screen's own default, with no error. */
 {
  const context=await browser.newContext({viewport:{width:393,height:800}});
  await context.addInitScript(()=>{
   localStorage.setItem('agrimicro-lang',JSON.stringify('en'));
   localStorage.setItem('agrimicro-picks',JSON.stringify({crop:'No such crop',microbe:'no-such-microbe',infection:999,cycle:42,compare:['nope'],lab:'ghost',view:'hologram'}));
  });
  const tab=await open(context);
  checked++;
  const after=await tab.evaluate(()=>({crop:atlasKey,microbe:selected,infection:infectionIndex,cycle:cycleMode,lab:labTab,view:microscopyMode,compare:compareIds.join(',')}));
  const defaults={crop:'Oil palm',microbe:'bacillus',infection:0,cycle:'Nitrogen',lab:'cfu',view:'optical',compare:'bacillus,tricho,ganoderma'};
  for(const key of Object.keys(defaults))
   if(String(after[key])!==String(defaults[key]))faults.push('a pick that no longer exists did not fall back: '+key+' is '+JSON.stringify(after[key]));
  await tab.close();await context.close();
 }
 /* A phone with storage switched off still opens the app. */
 {
  const context=await browser.newContext({viewport:{width:393,height:800}});
  await context.addInitScript(()=>{
   const shut=()=>{throw new Error('storage is off')};
   Object.defineProperty(window,'localStorage',{configurable:true,get:()=>({getItem:shut,setItem:shut,removeItem:shut,key:shut,clear:shut,length:0})});
  });
  const tab=await open(context);
  checked++;
  const alive=await tab.evaluate(()=>{try{go('crops');return !!document.querySelector('[data-atlas]')&&page==='crops'}catch(e){return false}});
  if(!alive)faults.push('the app did not work with storage switched off');
  await tab.close();await context.close();
 }
 await browser.close();
 console.log('Checked '+checked+' picks and launches.');
 if(faults.length)faults.slice(0,12).forEach(f=>console.log(' - '+f));
 assert.equal(faults.length,0,'a pick was not kept, a filter came back, an address lost to a kept pick, or a stale pick was not dropped');
 console.log('PASS: every screen opens on the last pick, searches and filters start clear, the address still wins and a pick that no longer exists falls back.');
})();
