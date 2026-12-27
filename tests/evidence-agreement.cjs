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
/* The disease half of a context, with any qualifier in brackets dropped. The app's own is used
   once it exists, so the walk can also be run against an older build to count what it misses. */
const diseaseKey=scope=>run(`typeof scopeDiseaseKey==="function"?scopeDiseaseKey(${JSON.stringify(scope)}):""`)||String(scope).split(" · ").slice(1).join(" · ").replace(/\s*\([^)]*\)\s*$/,"").trim().toLowerCase();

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

/* Three things the walk above cannot see, because the parts of the screen agree with each
   other while being wrong together: a study heading that names a different crop from its own
   context, "another disease" wording where the disease is the same, and English left in a
   search result row. */
run(`
 globalThis.__cropWords=function(){
  /* Every crop the reader can filter by, plus the words the study headings use for them. */
  const words=new Set();
  for(const scope of ["pathogens","all"]){pathogenFinder.scope=scope;for(const k of finderCropChoices())words.add(k);}
  for(const c of cropAtlas)words.add(finderCropKey(c.key));
  for(const k of Object.keys(cropContextWords))words.add(finderCropKey(k));
  pathogenFinder.scope="pathogens";
  return [...words].filter(Boolean);
 };
 globalThis.__headings=function(){
  return efficacyRows.map(r=>({pathogen:r.pathogen,ingredient:r.ingredient,source:r.source,
   heading:String(r.contextI18n?r.contextI18n[0]:r.context).split(" · ")[0],
   scope:studyScope(r),scopeCrops:scopeCropKeys(studyScope(r))}));
 };
 globalThis.__note=function(organism,scope,ingredient){
  const m=profileById(organism),a=ingredientEntry(ingredient);
  pathogenFinder.crop="";pathogenFinder.query="";moaPathogen=organism;efficacyIngredient=ingredient;
  rotationState.pathogen="";rotationState.syncedCrop=null;initRotation(m);rotationState.scope=scope;
  const s=pairState(m,a),view=cropView(m,a,s);
  const card=efficacyPanel(m,a,s);
  return {kind:view.kind,caution:view.caution||"",
   note:(card.match(/<span class="eff-badge-note">([^<]*)<\\/span>/)||[,""])[1],
   explanation:view.empty?pairExplanation(m,a,view):"",
   banner:(selectedStudyBanner(m,a,s).match(/<p><b>([^<]*)<\\/b><\\/p>/)||[,""])[1],
   others:(view.others||[]).map(r=>studyScope(r))};
 };
 globalThis.__row=function(organism,crop,language){
  lang=language;pathogenFinder.query="";pathogenFinder.crop=crop;pathogenFinder.scope="pathogens";
  const m=profileById(organism),matches=finderMatches();
  const html=finderResultsHTML(m,matches);
  const part=html.split('<button type="button" class="finder-result').find(x=>x.includes('data-finder-profile="'+organism+'"'));
  /* Only the context half of the row: the organism type after the dot is translated anyway, and
     a half-translated row would hide an English disease name. */
  return part?((part.match(/<small>([^<]*)<\\/small>/)||[,""])[1].split(" · ")[0]||""):"";
 };
`);

const cropWords=JSON.parse(run('JSON.stringify(__cropWords())'));
const headings=JSON.parse(run('JSON.stringify(__headings())'));
for(const h of headings){
 seen.rows++;
 const words=run(`finderNormalize(${JSON.stringify(h.heading)})`).split(" ");
 const inHeading=cropWords.filter(w=>{const parts=w.split(" ");return parts.every((part,i)=>words.some((x,j)=>j===words.indexOf(parts[0])+i&&(x===part||x===part+"s"||part===x+"s")))||words.includes(w)||words.includes(w+"s");});
 if(!inHeading.length)continue;
 for(const crop of h.scopeCrops)if(!inHeading.includes(crop))
  faults.push({kind:"study-heading-names-another-crop",organism:h.pathogen,ingredient:h.ingredient,source:h.source,heading:h.heading,scope:h.scope,missing:crop});
}

const wording={study:["in another study of this crop and disease","another study of the same crop and disease"],disease:["in another disease on this crop","another disease on the same crop","another disease on this crop does not establish"],crop:["in another crop","come from other crops","Results from other crops do not establish"]};
for(const organism of organisms){
 const contexts=JSON.parse(run(`JSON.stringify(rotationContexts(profileById(${JSON.stringify(organism)})))`));
 const ingredients=JSON.parse(run(`JSON.stringify(ingredientCatalog().filter(a=>evidenceFor(${JSON.stringify(organism)},a.name).length).map(a=>a.name))`));
 for(const scope of contexts)for(const ingredient of ingredients){
  const r=JSON.parse(run(`JSON.stringify(__note(${JSON.stringify(organism)},${JSON.stringify(scope)},${JSON.stringify(ingredient)}))`));
  seen.combinations++;
  if(!r.others.length)continue;
  const crops=JSON.parse(run(`JSON.stringify(scopeCropKeys(${JSON.stringify(scope)}))`));
  const disease=diseaseKey(scope);
  const otherCrops=r.others.map(s=>JSON.parse(run(`JSON.stringify(scopeCropKeys(${JSON.stringify(s)}))`)));
  const otherDiseases=r.others.map(diseaseKey);
  const expect=!otherCrops.every(k=>k.some(x=>crops.includes(x)))?"crop":otherDiseases.every(d=>d===disease)?"study":"disease";
  for(const text of [r.note,r.explanation,r.banner]){
   if(!text)continue;
   for(const [kind,phrases] of Object.entries(wording))
    if(kind!==expect&&phrases.some(p=>text.includes(p)))
     faults.push({kind:"wrong-words-for-another-context",organism,scope,ingredient,expected:expect,said:kind});
  }
 }
}

for(const organism of organisms){
 const crops=JSON.parse(run(`JSON.stringify(finderProfileCrops(profileById(${JSON.stringify(organism)})))`));
 for(const crop of ["",...crops]){
  const label={};
  for(const language of ["en","ms","zh"])label[language]=run(`__row(${JSON.stringify(organism)},${JSON.stringify(crop)},${JSON.stringify(language)})`);
  seen.combinations++;
  if(!label.en)continue;
  for(const language of ["ms","zh"])if(label[language]===label.en&&/[A-Za-z]{4}/.test(label.en))
   faults.push({kind:"result-row-left-in-english",organism,crop,language,label:label.en});
 }
}
/* The rotation section is part of the same screen, so it has to answer for the same crop: its
   candidates and its headline counts belong to the study context it has open, and where the
   reader filtered for a crop with no study of its own it has to say so before anything else. */
run(`
 globalThis.__rotation=function(organism,crop){
  const m=profileById(organism);
  lang="en";pathogenFinder.crop=crop;pathogenFinder.query="";pathogenFinder.scope="pathogens";
  moaPathogen=organism;efficacyFilter="all";
  rotationState.pathogen="";rotationState.syncedCrop=null;
  const a=ingredientEntry(efficacyIngredient)||ingredientCatalog().find(x=>evidenceFor(organism,x.name).length);
  if(!a)return null;
  const s=pairState(m,a),view=cropView(m,a,s),html=rotationPanel(m,a,view);
  const text=c=>(html.match(new RegExp('<p class="'+c+'">([^<]*)</p>'))||[,""])[1];
  return {unstudied:view.unstudied,scope:rotationState.scope,
   context:rotationState.scope?studyScopeDisplay(rotationState.scope):"",
   cropLabel:view.unstudied?finderCropLabel(view.unstudied):"",
   notice:text("rotation-unstudied"),counts:text("rotation-stats-scope"),compare:text("rotation-compare-scope"),
   hasCounts:html.includes('<div class="rotation-stats">'),hasCompare:html.includes('class="rotation-check"'),
   candidates:[...html.matchAll(/data-eff-ingredient="([^"]*)"/g)].map(x=>x[1].replace(/&amp;/g,"&"))};
 };
`);
for(const organism of organisms){
 const crops=JSON.parse(run(`JSON.stringify(finderProfileCrops(profileById(${JSON.stringify(organism)})))`));
 for(const crop of ["",...crops]){
  const r=JSON.parse(run(`JSON.stringify(__rotation(${JSON.stringify(organism)},${JSON.stringify(crop)}))`));
  if(!r)continue;
  seen.combinations++;
  if(r.unstudied&&r.scope&&!(r.notice.includes(r.cropLabel)&&r.notice.includes(r.context)))
   faults.push({kind:"rotation-offers-another-crop-without-saying-so",organism,crop,scope:r.scope});
  if(r.hasCounts&&!r.counts.includes(r.context))
   faults.push({kind:"rotation-counts-without-their-context",organism,crop,scope:r.scope});
  if(r.hasCompare&&r.scope&&!r.compare.includes(r.context))
   faults.push({kind:"rotation-comparison-without-its-context",organism,crop,scope:r.scope});
  for(const name of new Set(r.candidates)){
   seen.rows++;
   const rows=JSON.parse(run(`JSON.stringify(evidenceFor(${JSON.stringify(organism)},${JSON.stringify(name)}).map(studyScope))`));
   if(r.scope&&!rows.includes(r.scope))
    faults.push({kind:"rotation-candidate-outside-its-context",organism,crop,scope:r.scope,ingredient:name});
  }
 }
}
run('lang="en";pathogenFinder.crop="";pathogenFinder.query=""');

const counts={};
for(const f of faults)counts[f.kind]=(counts[f.kind]||0)+1;
console.log('Walked '+seen.combinations+' screen states over '+organisms.length+' organisms, '+seen.rows+' ingredient rows.');
console.log('Disagreements: '+faults.length+(faults.length?' — '+JSON.stringify(counts):''));
if(process.env.SHOW_FAULTS)for(const f of faults.slice(0,Number(process.env.SHOW_FAULTS)))console.log('  ',JSON.stringify(f));
assert.equal(faults.length,0,'the parts of the fungicide screen disagree about the selected crop');
console.log('PASS: the ingredient list, the evidence card, the reverse lookup and the biological control screen all answer the same crop and disease.');
