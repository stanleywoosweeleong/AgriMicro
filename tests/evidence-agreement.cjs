/* One walk over every organism, crop, study context, ingredient and evidence filter on the
   fungicide screen, checking that the parts of the screen say the same thing: the badge in
   the ingredient list, the badge on the evidence card, which rows a filter keeps, and the
   warnings carried over from other study contexts. A disagreement here is a reader being
   told two different things about one crop, which is what the outside reviews kept finding. */
const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
const noop=()=>{},ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:noop});
let elements=new Map(),storage=new Map();
const el=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',textContent:'',value:'',dataset:{},attrs:{},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=String(v)},width:700,height:490,getContext:()=>ctx,classList:{add:noop,remove:noop,toggle:noop},querySelectorAll:()=>[],addEventListener:noop,focus:noop,scrollIntoView:noop,showModal:noop,close:noop,hasAttribute:()=>false});return elements.get(s)};
const document={querySelector:el,querySelectorAll:()=>[],addEventListener:noop,documentElement:{lang:'en'},createTreeWalker:()=>({nextNode:()=>null})};
const c=vm.createContext({console,document,window:{addEventListener:noop,scrollTo:noop},navigator:{onLine:true},URLSearchParams,location:{hash:'#fungicides',search:'?pathogen=rhizoctonia',protocol:'file:'},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},performance,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,matchMedia:()=>({matches:true}),NodeFilter:{SHOW_TEXT:4},setTimeout:noop});
for(const file of ['data.js','expansion.js','i18n.js','v3-data.js','encyclopedia.js','v2.js','v3.js','fungicide-evidence.js','visual-lab.js','rotation.js','pathogen-finder.js','biocontrol-data.js','biocontrol-match.js','beneficial-protection.js','thumbnail-images.js','virus-images.js','virus-morphology.js','profile-localization.js','crop-research.js','bio-research.js','crop-research-thumbnails.js','crop-research-2.js','crop-research-2-thumbnails.js','image-assets.js','micro-art.js','findings-i18n.js','in-place.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),c,{filename:file});
const run=s=>vm.runInContext(s,c);
const G=name=>run(name);
/* scopeCropKeys is the shared answer once it exists; before it, fall back to the single key. */
const cropKeys=scope=>JSON.parse(run(`JSON.stringify(typeof scopeCropKeys==="function"?scopeCropKeys(${JSON.stringify(scope)}):[scopeCropKey(${JSON.stringify(scope)})])`));

const faults=[],seen={combinations:0,rows:0};
const list=(fn,...args)=>run(`JSON.stringify((${fn})(${args.map(a=>JSON.stringify(a)).join(",")}))`);

/* What one row of the ingredient list actually shows, read out of the rendered screen, beside
   what the evidence card shows for the same ingredient. */
run(`
 globalThis.__walk=function(organism,crop,scope,filter){
  const m=profileById(organism);
  pathogenFinder.crop=crop;pathogenFinder.query="";pathogenFinder.scope="pathogens";
  moaPathogen=organism;efficacyFilter=filter;lang="en";
  rotationState.pathogen="";rotationState.syncedCrop=null;
  initRotation(m);
  if(scope)rotationState.scope=scope;
  const chosen=rotationState.scope;
  const html=evidenceDirectoryHTML(m),shown={};
  for(const part of html.split('<button class="eff-candidate').slice(1)){
   const name=(part.match(/data-eff-ingredient="([^"]*)"/)||[,""])[1];
   shown[name.replace(/&amp;/g,"&")]=[...part.matchAll(/<span class="eff-badge [^"]*">([^<]*)<\\/span>/g)].map(x=>x[1]);
  }
  const out=[];
  for(const a of ingredientCatalog()){
   const s=pairState(m,a);
   if(!s.rows.length)continue;
   efficacyIngredient=a.name;
   const view=typeof cropView==="function"?cropView(m,a,s):scopedEvidence(m,a,s);
   const card=efficacyPanel(m,a,s);
   const cardBadges=[...(card.match(/<div class="eff-title-badges">[\\s\\S]*?<\\/div>/)||[""])[0].matchAll(/<span class="eff-badge [^"]*">([^<]*)<\\/span>/g)].map(x=>x[1]);
   const others=s.rows.filter(r=>studyScope(r)!==chosen);
   out.push({ingredient:a.name,listed:Boolean(shown[a.name]),badges:shown[a.name]||[],cardBadges,
    kind:view.kind,label:evidenceLabel(view.kind),empty:Boolean(view.empty),
    scopedKinds:[...new Set(s.rows.filter(r=>studyScope(r)===chosen).map(r=>r.kind))],
    cautionElsewhere:others.some(r=>["resistance","limited"].includes(r.kind)),
    cautionLabels:[...new Set(others.filter(r=>["resistance","limited"].includes(r.kind)).map(r=>evidenceLabel(r.kind)))]});
  }
  return {scope:chosen,contexts:rotationContexts(m),rows:out,empty:!html.includes("eff-candidate ")};
 };
`);

const positives=["field","plant","lab","guidance","mixed"];
/* "Mixed results / resistance" carries its warning in the badge itself, so only a verdict with
   no warning in it has to show a second one. */
const plainlyPositive=["field","plant","lab","guidance"];
const organisms=JSON.parse(run('JSON.stringify([...new Set(efficacyRows.map(r=>r.pathogen))])'));
for(const organism of organisms){
 const crops=JSON.parse(run(`JSON.stringify(finderProfileCrops(profileById(${JSON.stringify(organism)})))`));
 const contexts=JSON.parse(run(`JSON.stringify(rotationContexts(profileById(${JSON.stringify(organism)})))`));
 for(const crop of ["",...crops]){
  for(const scope of ["",...contexts]){
   for(const filter of ["all","field","lab","caution"]){
    const r=JSON.parse(run(`JSON.stringify(__walk(${JSON.stringify(organism)},${JSON.stringify(crop)},${JSON.stringify(scope)},${JSON.stringify(filter)}))`));
    seen.combinations++;
    const cropOfScope=cropKeys(r.scope);
    const cropHasContext=Boolean(crop)&&r.contexts.some(s=>cropKeys(s).includes(crop));
    if(!scope&&crop&&cropHasContext&&!cropOfScope.includes(crop))
     faults.push({kind:"scope-ignores-crop",organism,crop,scope:r.scope});
    for(const row of r.rows){
     seen.rows++;
     if(!scope&&crop&&!cropHasContext&&positives.includes(row.kind))
      faults.push({kind:"verdict-from-another-crop",organism,crop,ingredient:row.ingredient,verdict:row.kind});
     if(row.listed&&row.badges[0]!==row.label)
      faults.push({kind:"list-badge-differs-from-card",organism,crop,scope:r.scope,ingredient:row.ingredient,list:row.badges[0],card:row.label});
     if(row.listed&&row.cardBadges[0]!==row.label)
      faults.push({kind:"card-badge-differs-from-view",organism,crop,scope:r.scope,ingredient:row.ingredient,card:row.cardBadges[0],view:row.label});
     if(filter==="field"&&row.listed&&!row.scopedKinds.some(k=>["field","plant"].includes(k)))
      faults.push({kind:"field-filter-without-field-evidence",organism,crop,scope:r.scope,ingredient:row.ingredient});
     if(filter==="lab"&&row.listed&&!row.scopedKinds.includes("lab"))
      faults.push({kind:"lab-filter-without-lab-evidence",organism,crop,scope:r.scope,ingredient:row.ingredient});
     if(filter==="caution"&&row.listed&&!row.scopedKinds.some(k=>["resistance","limited"].includes(k))&&!row.cautionElsewhere)
      faults.push({kind:"caution-filter-without-caution",organism,crop,scope:r.scope,ingredient:row.ingredient});
     if(row.listed&&row.cautionElsewhere&&plainlyPositive.includes(row.kind)&&!row.badges.some(b=>row.cautionLabels.includes(b)))
      faults.push({kind:"list-hides-caution",organism,crop,scope:r.scope,ingredient:row.ingredient,verdict:row.kind});
     if(row.cautionElsewhere&&plainlyPositive.includes(row.kind)&&!row.cardBadges.some(b=>row.cautionLabels.includes(b)))
      faults.push({kind:"card-hides-caution",organism,crop,scope:r.scope,ingredient:row.ingredient,verdict:row.kind});
    }
   }
  }
 }
}

/* Every crop named in a study context can be filtered for and finds that study. */
for(const organism of organisms){
 const contexts=JSON.parse(run(`JSON.stringify(rotationContexts(profileById(${JSON.stringify(organism)})))`));
 for(const scope of contexts){
  const keys=cropKeys(scope);
  const crops=JSON.parse(run(`JSON.stringify(finderProfileCrops(profileById(${JSON.stringify(organism)})))`));
  for(const key of keys)if(!crops.includes(key))faults.push({kind:"study-crop-not-filterable",organism,scope,crop:key});
 }
}

/* The other direction, "find pathogens by fungicide": one crop and disease chosen there has to
   mean the same thing it means in the ingredient list. */
run(`
 globalThis.__reverse=function(name,scope,filter){
  reverseScope=scope;reverseFilter=filter;
  return reverseRows(name,scope,filter).map(x=>({pathogen:x.m.id,kind:x.kind,warn:x.warn||"",
   scopedKinds:[...new Set(x.rows.map(r=>r.kind))],
   cautionElsewhere:(x.others||[]).some(r=>["resistance","limited"].includes(r.kind))}));
 };
`);
const ingredients=JSON.parse(run('JSON.stringify([...new Set(efficacyRows.map(r=>r.ingredient))])'));
for(const name of ingredients){
 const scopes=JSON.parse(run(`JSON.stringify(reverseScopes(${JSON.stringify(name)}))`));
 for(const scope of ["",...scopes]){
  for(const filter of ["all","field","research","guidance","caution"]){
   const rows=JSON.parse(run(`JSON.stringify(__reverse(${JSON.stringify(name)},${JSON.stringify(scope)},${JSON.stringify(filter)}))`));
   seen.combinations++;
   for(const row of rows){
    seen.rows++;
    if(scope&&plainlyPositive.concat("mixed").includes(row.kind)&&!row.scopedKinds.length)
     faults.push({kind:"reverse-verdict-without-rows",ingredient:name,scope,pathogen:row.pathogen,verdict:row.kind});
    if(scope&&plainlyPositive.includes(row.kind)&&!row.scopedKinds.some(k=>["field","plant","lab","guidance"].includes(k)))
     faults.push({kind:"reverse-verdict-from-another-crop",ingredient:name,scope,pathogen:row.pathogen,verdict:row.kind});
    if(scope&&row.cautionElsewhere&&plainlyPositive.includes(row.kind)&&!row.warn)
     faults.push({kind:"reverse-verdict-hides-caution",ingredient:name,scope,pathogen:row.pathogen,verdict:row.kind});
    if(filter==="field"&&!row.scopedKinds.includes("field"))
     faults.push({kind:"reverse-field-filter-without-field-evidence",ingredient:name,scope,pathogen:row.pathogen});
   }
  }
 }
}

/* Biological control: the cards, the counts and the comparison all answer the chosen study
   context, so a reader never sees one crop's study counted under another. */
run(`
 globalThis.__bio=function(pathogen,context,outcome){
  bioInit(pathogen);bioState.context=context;bioState.outcome=outcome;
  const all=bioContextRows(),visible=bioVisibleRows();
  return {all:all.map(r=>({id:r.id,context:r.context,outcome:r.outcome})),
   visible:visible.map(r=>({id:r.id,context:r.context,outcome:r.outcome}))};
 };
`);
const bioPathogens=JSON.parse(run('JSON.stringify([...new Set(bioRows.map(r=>r.pathogen))])'));
for(const pathogen of bioPathogens){
 const contexts=JSON.parse(run(`JSON.stringify(bioContexts(${JSON.stringify(pathogen)}))`));
 for(const context of ["",...contexts]){
  for(const outcome of ["all","support","variable","limited"]){
   const r=JSON.parse(run(`JSON.stringify(__bio(${JSON.stringify(pathogen)},${JSON.stringify(context)},${JSON.stringify(outcome)}))`));
   seen.combinations++;
   for(const row of r.all){
    seen.rows++;
    if(context&&row.context!==context)faults.push({kind:"bio-count-from-another-context",pathogen,context,record:row.id});
   }
   for(const row of r.visible){
    if(context&&row.context!==context)faults.push({kind:"bio-card-from-another-context",pathogen,context,record:row.id});
    if(outcome!=="all"&&row.outcome!==outcome)faults.push({kind:"bio-card-outside-its-outcome",pathogen,context,record:row.id});
    if(!r.all.some(x=>x.id===row.id))faults.push({kind:"bio-card-outside-its-counts",pathogen,context,record:row.id});
   }
  }
 }
}

const counts={};
for(const f of faults)counts[f.kind]=(counts[f.kind]||0)+1;
console.log('Walked '+seen.combinations+' screen states over '+organisms.length+' organisms, '+seen.rows+' ingredient rows.');
console.log('Disagreements: '+faults.length+(faults.length?' — '+JSON.stringify(counts):''));
if(process.env.SHOW_FAULTS)for(const f of faults.slice(0,Number(process.env.SHOW_FAULTS)))console.log('  ',JSON.stringify(f));
assert.equal(faults.length,0,'the parts of the fungicide screen disagree about the selected crop');
console.log('PASS: the ingredient list, the evidence card, the reverse lookup and the biological control screen all answer the same crop and disease.');
