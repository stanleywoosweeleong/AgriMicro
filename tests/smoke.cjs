const vm=require('vm'),fs=require('fs'),assert=require('assert/strict');
let elements=new Map(),storage=new Map(); const noop=()=>{},ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:100})},{get:(o,k)=>k in o?o[k]:noop});
const el=(selector)=>{if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',value:({"#colonies":"85","#dilution":"0.00001","#volume":"1","#abundance":"40,30,20,10","#pop":"5","#rate":"3"})[selector]||'',dataset:{},attrs:{},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=String(v)},width:700,height:490,getContext:()=>ctx,classList:{add:noop,remove:noop,toggle:noop},querySelectorAll:()=>[],addEventListener:noop,focus(){this.focused=true},scrollIntoView(){this.scrolled=true},showModal:noop,close:noop,hasAttribute:()=>false});return elements.get(selector)};
const document={querySelector:el,querySelectorAll:()=>[],addEventListener:noop,documentElement:{lang:'en'},createTreeWalker:()=>({nextNode:()=>null})};
let c=vm.createContext({console,document,window:{addEventListener:noop,scrollTo:noop},navigator:{onLine:true},URLSearchParams,location:{hash:'#fungicides',search:'?pathogen=rhizoctonia',protocol:'file:'},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},performance,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,matchMedia:()=>({matches:true}),NodeFilter:{SHOW_TEXT:4},setTimeout:noop});
for(let file of ['data.js','expansion.js','i18n.js','v3-data.js','encyclopedia.js','v2.js','v3.js','fungicide-evidence.js','visual-lab.js','rotation.js','pathogen-finder.js','biocontrol-data.js','biocontrol-match.js','beneficial-protection.js','thumbnail-images.js','virus-images.js','virus-morphology.js','profile-localization.js','crop-research.js','bio-research.js','crop-research-thumbnails.js','crop-research-2.js','crop-research-2-thumbnails.js','image-assets.js','micro-art.js','findings-i18n.js','in-place.js','app.js'])vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..',file),'utf8'),c,{filename:file});
function run(s){return vm.runInContext(s,c)}
assert.equal(run('moaPathogen'),'rhizoctonia');
assert.equal(run('page'),'fungicides');
run('for (let l of ["en","ms","zh"]) {lang=l; for(let s of sections){page=s[0];render();if(!document.querySelector("#main").innerHTML.includes("<h1>"))throw Error("missing heading "+s[0]);}}');
assert.equal(run('microbes.length'),153);assert.equal(run('cropAtlas.length'),18);assert.equal(run('glossary.length'),40);assert.equal(run('questions.length'),15);assert.ok(run('Object.keys(refs).length')>=98);
run('for(let m of microbes){for(let l of ["en","ms","zh"]){lang=l;detail(m.id);if(!P(m,"desc")||!P(m,"mechanism"))throw Error(m.id);for(let r of refsFor(m))if(!refs[r])throw Error(r)}}');
run('for(let c of cropAtlas){atlasKey=c.key;for(let l of ["en","ms","zh"]){lang=l;cropAtlasPage();if(!atlasTranslations[c.key])throw Error(c.key)}for(let id of [c.microbe,...c.related,...c.beneficial])if(!profileById(id))throw Error(id);for(let r of c.sources)if(!refs[r])throw Error(r)}');
assert.equal(run('new Set(microbes.map(m=>m.id)).size'),153);
run('lang="en";page="lab";labTab="cfu";render()');assert.match(el('#calc-result').innerHTML,/8.50e\+6/);run('labTab="diversity";render()');assert.match(el('#calc-result').innerHTML,/1.280/);
run('lang="zh";page="crops";atlasKey="Durian";render()');assert.match(el('#main').innerHTML,/疫霉根腐/);
run('lang="en";page="encyclopedia";filter="All";crop="Durian";functionalFilter="All functions";query="";render()');assert.ok(el('#microresults').innerHTML.includes('data-detail="phytophthora"'));
run('query="zzqqnonexistent";updateResults()');assert.match(el('#count').textContent,/^0 /);
console.log('PASS: all 18 page renderers in 3 languages; 153 profiles and atlas links; glossary and reference counts; sample calculator and filtering checks.');
assert.equal(run("conditions.length"),77);
run('lang="en";page="conditions";conditionCrop="Papaya";conditionPart="Leaf";render()');assert.match(el('#condition-results').innerHTML,/Papaya ringspot/);assert.match(el('#condition-results').innerHTML,/Bacterial dieback/);
run('conditionPart="Root";conditionResults()');assert.match(el('#condition-results').innerHTML,/Phytophthora root \/ collar rot/);
run('lang="zh";conditionCrop="Banana";conditionPart="All plant parts";conditionResults()');assert.match(el('#condition-results').innerHTML,/香蕉束顶病/);
run('lang="en";page="microscope";selected="bbtv";render()');assert.match(el('#main').innerHTML,/not visible in a conventional light microscope/);assert.ok(!el('#main').innerHTML.includes('id="zoom"'));
run('page="microbiome";render()');assert.match(el('#main').innerHTML,/Fictional example data/);assert.match(el('#main').innerHTML,/Shannon H/);
// Regression: the example button must visibly respond even when the sample is already loaded.
run('lang="en";page="microbiome";render()');
assert.match(el('#main').innerHTML,/id="data-feedback"/);
el('#abundance-csv').value=run('demoCSV');
assert.equal(run('v3Click({action:"demo-data"})'),true);
assert.match(el('#data-feedback').textContent,/Sample data loaded and analysed/);
assert.equal(el('#data-feedback').focused,true);
assert.equal(el('#data-feedback').scrolled,true);
assert.match(el('#data-results').innerHTML,/Orchard A/);
assert.equal(run('abundanceResult.samples.length'),3);
assert.equal(run('abundanceResult.features.length'),7);
el('#abundance-csv').value='invalid';run('v3Click({action:"analyze-data"})');
assert.equal(run('abundanceResult'),null);
assert.ok(el('#data-error').textContent);
assert.equal(el('#data-feedback').textContent,'');
run('v3Click({action:"demo-data"})');
assert.equal(el('#abundance-csv').value,run('demoCSV()'));
// The example table is written in the language being read, and is still recognised as the example.
assert.equal(run('lang'),'en');assert.ok(run('demoCSV("zh")').includes('果园 A')&&run('demoCSV("ms")').includes('Kebun A'));
assert.ok(run('isDemoCSV(demoCSV("zh"))')&&run('isDemoCSV(demoCSV("ms"))')&&!run('isDemoCSV("Taxon,A\\n x,1")'));
assert.equal(el('#data-error').textContent,'');
assert.equal(run('abundanceDemo'),true);
assert.match(el('#data-feedback').textContent,/Sample data loaded/);
run('lang="zh";v3Click({action:"demo-data"})');assert.match(el('#data-feedback').textContent,/示例数据已加载/);
run('lang="ms";v3Click({action:"demo-data"})');assert.match(el('#data-feedback').textContent,/Data contoh dimuatkan/);
run('lang="en"');
function analyze(csv){c.input=csv;return JSON.parse(run('JSON.stringify(analyzeAbundance(input))'))}
let a=analyze('Taxon,A,B,C,D\nx,10,20,0,5\ny,0,0,10,5');
assert.equal(a.samples[0].shannon,0);assert.equal(a.samples[0].evenness,null);assert.ok(Math.abs(a.samples[3].shannon-Math.log(2))<1e-12);
assert.equal(a.distance[0][1],0);assert.equal(a.distance[0][2],1);assert.equal(a.distance[0][3],.5);
a=analyze('Taxon,"A, one",B\r\n"Taxon ""X""",1,2\r\nY,2,1');assert.equal(a.samples[0].label,'A, one');assert.equal(a.features[0].name,'Taxon "X"');
for (let bad of ['Taxon,A\nx,-1','Taxon,A\nx,0','Taxon,A,A\nx,1,2','Taxon,A\nx,1.3','Taxon,A\nx,1\nx,2','Taxon,A\nx,1,2','Taxon,A\n"x,1']) assert.throws(()=>analyze(bad));
assert.equal(run('validCounts("25","5")'),true);assert.equal(run('validCounts("25","26")'),false);assert.equal(run('validCounts("","2")'),false);assert.match(run('noteMetadata({status:"Follow-up",inspected:"20",affected:"5"})'),/25.0%/);
assert.equal(run('conditions.every(c=>profileById(c.organism)&&c.sources.every(k=>refs[k])&&cropAtlas.some(x=>x.key===c.crop))'),true);
console.log('PASS: crop conditions, virus safety/illustration, CSV parser and diversity math, counts and metadata validation.');
assert.equal(run('fungicideGroups.length'),22);assert.equal(run('infectionRoutes.length'),6);assert.equal(run('defences.length'),4);assert.equal(run('sections.length'),18);
run('lang="en";for(let m of microbes){selected=m.id;modelGeometry=makeGeometry(m);if(!modelGeometry.length)throw Error(m.id);drawModel();for(let x of modelGeometry){if(x.kind==="sphere"&&!Number.isFinite(x.p.x+x.p.y+x.p.z+x.r))throw Error("bad sphere "+m.id);if(x.kind==="tube"&&!Number.isFinite(x.a.x+x.a.y+x.a.z+x.b.x+x.b.y+x.b.z+x.r))throw Error("bad tube "+m.id)}}');
run('page="infection";for(let i=0;i<infectionRoutes.length;i++){infectionIndex=i;for(let j of infectionRoutes[i].allowed){defenceIndex=j;render();for(let p of [0,1,2,3]){infectionPhase=p;drawInfection()}}}');
run('page="fungicides";for(let g of fungicideGroups){setEvidenceIngredient(ingredientCatalog().find(a=>a.group.code===g.code).name);render();drawMoa(500)}');
assert.match(run('targetCompatibility(fungicideGroups.find(g=>g.code==="3"),profileById("phytophthora"))'),/not the primary organism group/);
assert.match(run('targetCompatibility(fungicideGroups.find(g=>g.code==="4"),profileById("phytophthora"))'),/NOT established/);
assert.match(run('targetCompatibility(fungicideGroups[0],profileById("bbtv"))'),/do not establish antiviral efficacy/);
assert.ok(run('catalogRows.every(x=>refs[x[10]])'));
assert.ok(run('microbes.every(m=>refsFor(m).every(r=>refs[r]))'));
console.log('PASS: 153 geometry models, all infection/defence scene combinations, all FRAC target animations and compatibility checks.');
assert.ok(run('efficacyRows.every(r=>profileById(r.pathogen)&&ingredientEntry(r.ingredient)&&refs[r.source]&&evidenceKinds[r.kind])'));
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Difenoconazole")).kind'),'mismatch');
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Dimethomorph")).kind'),'mixed');
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Metalaxyl-M (mefenoxam)")).kind'),'mixed');
assert.equal(run('pairState(profileById("pnicotianae"),ingredientEntry("Fosetyl-Al")).kind'),'mixed');
assert.equal(run('pairState(profileById("rhizoctonia"),ingredientEntry("Azoxystrobin")).kind'),'field');
// A fungus-only FRAC group against an oomycete is never "not assessed".
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Boscalid")).kind'),'offtarget');
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Carbendazim")).kind'),'mismatch');
assert.equal(run('pairState(profileById("pythium"),ingredientEntry("thiophanate-methyl")).kind'),'mismatch');
assert.equal(run('pairState(profileById("pseudoper"),ingredientEntry("Fludioxonil")).kind'),'offtarget');
assert.equal(run('pairState(profileById("ganoderma"),ingredientEntry("Fosetyl-Al")).kind'),'offtarget');
// Multi-site ingredients with recorded oomycete activity keep their evidence.
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Mancozeb")).kind'),'resistance');
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Chlorothalonil")).kind'),'lab');
assert.equal(run('pairState(profileById("clubroot"),ingredientEntry("Fluazinam")).kind'),'guidance');
assert.ok(!run('["offtarget","mismatch"].includes(pairState(profileById("phytophthora"),ingredientEntry("Copper hydroxide")).kind)'));
assert.equal(run('pairState(profileById("bbtv"),ingredientEntry("Azoxystrobin")).kind'),'mismatch');
run('page="fungicides";moaPathogen="phytophthora";setEvidenceIngredient("Difenoconazole");render()');assert.ok(!el('#main').innerHTML.includes('id="moa-canvas"'));assert.match(el('#main').innerHTML,/CYP51 sterol synthesis target/);
run('setEvidenceIngredient("Dimethomorph");render()');assert.ok(el('#main').innerHTML.includes('id="moa-canvas"'));assert.match(el('#main').innerHTML,/0.14–0.18/);assert.match(el('#main').innerHTML,/Malaysia registration: not verified/);
run('selectEfficacyPathogen("pnicotianae");render()');assert.match(el('#main').innerHTML,/Pineapple heart rot/);
run('for(let m of microbes){for(let a of ingredientCatalog()){moaPathogen=m.id;setEvidenceIngredient(a.name);let state=pairState(m,a);if(!evidenceKinds[state.kind])throw Error("invalid state");} }');
console.log('PASS: exact ingredient/pathogen lookup, no evidence inheritance across FRAC, resistance/mixed status, no mismatch animation, sources and registration guardrails.');
console.log(run('JSON.stringify({observations:efficacyRows.length,pairs:new Set(efficacyRows.map(r=>r.pathogen+"|"+r.ingredient)).size,pathogens:new Set(efficacyRows.map(r=>r.pathogen)).size,ingredients:ingredientCatalog().length,references:Object.keys(refs).length})'));
assert.equal(run('efficacyRows.filter(r=>studyScope(r)==="Unclassified study context").map(r=>r.pathogen+"|"+r.source+"|"+r.ingredient).join(";")'),'');
assert.equal(run('compareRotation(profileById("phytophthora"),"Durian · root rot","Dimethomorph","mandipropamid").kind'),'same');
assert.equal(run('compareRotation(profileById("phytophthora"),"Durian · root rot","Dimethomorph","Oxathiapiprolin").kind'),'caution');
assert.equal(run('scopedCandidates(profileById("phytophthora"),"Durian · patch / stem canker").map(x=>x.a.name).join(",")'),'Fosetyl-Al,Metalaxyl,Potassium phosphonate');
assert.equal(run('compareRotation(profileById("rhizoctonia"),"Rice · sheath blight","Azoxystrobin","Flutolanil").kind'),'field');
assert.equal(run('compareRotation(profileById("rhizoctonia"),"Rice · sheath blight","Thifluzamide","Flutolanil").kind'),'same');
assert.equal(run('compareRotation(profileById("rhizoctonia"),"Rice · sheath blight","Validamycin A","Flutolanil").kind'),'caution');
assert.equal(run('rotationContexts(profileById("dsolani")).length'),0);
run('lang="en";page="fungicides";moaPathogen="dsolani";setEvidenceIngredient("Dimethomorph");render()');assert.match(el('#main').innerHTML,/No evidence-supported fungicide match/);assert.match(el('#main').innerHTML,/Bacteriophages/);assert.ok(!el('#main').innerHTML.includes('id="rot-first"'));
run('moaPathogen="rhizoctonia";setEvidenceIngredient("Dimethomorph");render()');assert.match(el('#main').innerHTML,/Find matching alternatives instead/);assert.match(el('#main').innerHTML,/View organism profile/);assert.match(el('#main').innerHTML,/Thifluzamide/);
run('rotationState.first="Thifluzamide";rotationState.second="Flutolanil";render()');assert.match(el('#main').innerHTML,/Same FRAC group/);
run('rotationState.first="Azoxystrobin";render()');assert.match(el('#main').innerHTML,/Potential alternation candidates/);
run('page="encyclopedia";filter="All";crop="All crops";functionalFilter="All functions";query="Rhiozoctonia";render()');assert.match(el('#microresults').innerHTML,/data-detail="rhizoctonia"/);
console.log('PASS: scoped observations, exact FRAC comparison, same-group and resistance warnings, bacterial management, profile link and spelling alias.');
run('for(let l of ["en","ms","zh"]){lang=l;for(let m of microbes){const a=ingredientCatalog()[0];rotationPanel(m,a,pairState(m,a))}}');
console.log('PASS: all organism rotation panels render in all three languages.');
assert.equal(run('finderBase("pathogens").length'),73);
assert.equal(run('finderBase("all").length'),153);
assert.equal(run('finderBase("pathogens").every(m=>m.role==="Pathogen")'),true);
assert.equal(run('["pathogens","all"].every(s=>finderBase(s).every((m,i,a)=>!i||finderCompare(a[i-1].name,m.name)<=0))'),true);
for(const q of ['Rhizoctonia solani','rhiozoctonia','R. solani','RHIZOCTONIA','sheath blight','rice sheath blight','damping-off','纹枯病','hawar seludang','立枯丝核菌']){
 c.q=q;assert.equal(run('finderMatches(q,"","pathogens").some(m=>m.id==="rhizoctonia")'),true,q);
}
assert.equal(run('finderMatches("R. solani","","pathogens").length'),1);
assert.equal(run('finderMatches("Bacillus subtilis","","pathogens").some(m=>m.id==="bacillus")'),false);
assert.equal(run('finderMatches("Bacillus subtilis","","all").map(m=>m.id).join(",")'),"bacillus");
assert.equal(run('finderMatches("Rhizoctonia","rice","pathogens").map(m=>m.id).join(",")'),'rhizoctonia');
assert.equal(run('finderMatches("Rhizoctonia","oil palm","pathogens").length'),0);
assert.equal(run('finderMatches("","rice","pathogens").every(m=>finderProfileCrops(m).includes("rice"))'),true);
assert.equal(run('finderMatches("ZQZZNONEXISTENT","","pathogens").length'),0);
run('lang="en";page="fungicides";moaPathogen="dsolani";pathogenFinder.query="Rhiozoctonia";pathogenFinder.crop="";pathogenFinder.scope="pathogens";render()');
assert.match(el('#main').innerHTML,/data-finder-profile="rhizoctonia"/);
assert.match(el('#main').innerHTML,/Current assessment:<\/span>|Current assessment: <b>(?:<i class="scientific-name">)?Dickeya solani/);
assert.match(el('#main').innerHTML,/Select a matching organism/);
run('chooseFinderProfile("rhizoctonia")');
assert.match(el('#main').innerHTML,/value="rhizoctonia" selected/);
assert.match(el('#main').innerHTML,/Rice · sheath blight/);
assert.match(el('#main').innerHTML,/8<\/b> unflagged activity candidates/);
run('resetPathogenFinder("bacillus");selectEfficacyPathogen("bacillus");render()');
assert.match(el('#main').innerHTML,/value="all" selected/);assert.match(el('#main').innerHTML,/value="bacillus" selected/);
run('for(let l of ["en","ms","zh"]){lang=l;for(let scope of ["pathogens","all"]){pathogenFinder.scope=scope;pathogenFinder.query="rice";pathogenFinder.crop="";render();if(!document.querySelector("#main").innerHTML.includes("pathogen-search"))throw Error(l)}}');
console.log('PASS: strict A–Z, pathogen/all scope, disease and multilingual aliases, abbreviation, crop filters, empty states, current selection and rotation continuity.');
assert.equal(run('bioRows.length'),56);
assert.ok(run('new Set(bioRows.map(r=>r.id)).size===bioRows.length'));
assert.ok(run('bioRows.every(r=>profileById(r.pathogen)?.role==="Pathogen"&&refs[r.source]&&r.profiles.every(id=>profileById(id))&&bioStages[r.grade]&&bioOutcomes[r.outcome]&&bioIdentities[r.identity]&&r.finding&&r.limit&&r.setting&&r.context&&(!r.metric||r.metric.values.every(v=>Number.isFinite(v[1])&&v[1]>=0&&v[1]<=100)))'));
assert.equal(run('bioTargetList("Rhiozoctonia").map(m=>m.id).join(",")'),'rhizoctonia');
assert.equal(run('bioTargetList("R. solani").map(m=>m.id).join(",")'),'rhizoctonia');
assert.ok(run('bioTargetList("sheath blight").some(m=>m.id==="rhizoctonia")'));
assert.ok(run('bioTargetList("durian").some(m=>m.id==="phytophthora")'));
assert.ok(run('bioTargetList("纹枯病").some(m=>m.id==="rhizoctonia")'));
assert.equal(run('bioFor("rhizoctonia").length'),4);
assert.equal(run('bioFor("ganoderma").filter(r=>r.outcome==="limited").length'),2);
assert.equal(run('bioFor("tr4fusarium").filter(r=>r.grade==="D").length'),1);
assert.ok(run('bioRows.some(r=>r.identity==="mixture")'));
run('lang="en";page="biocontrol";bioInit("ganoderma");render()');
assert.match(el('#main').innerHTML,/FA 1132/);
assert.match(el('#main').innerHTML,/86.67/);
assert.match(el('#main').innerHTML,/Limited \/ unsuccessful/);
assert.match(el('#main').innerHTML,/Seedlings are not mature palms/);
run('bioState.outcome="limited";bioRefresh()');
assert.match(el('#bio-results').innerHTML,/FA 1166/);
assert.ok(!el('#bio-results').innerHTML.includes('Disease severity index (0–100)'));
run('bioInit("tr4fusarium");render()');assert.match(el('#main').innerHTML,/Biosecurity priority/);
run('bioInit("phytophthora");render()');assert.match(el('#main').innerHTML,/No exact chemical study context/);
run('bioInit("pinfest");bioState.grade="D";render()');assert.match(el('#main').innerHTML,/Bacillus amyloliquefaciens HT/);assert.ok(!el('#main').innerHTML.includes('Bacillus velezensis SDTB038'));
run('bioInit("rhizoctonia");render()');assert.match(el('#main').innerHTML,/8<\/strong>/);
// Related evidence unfolds on the same screen; it never opens another one.
run('page="fungicides";selectEfficacyPathogen("rhizoctonia");render()');assert.match(el('#main').innerHTML,/data-fold="bio" data-fold-args="\[&quot;rhizoctonia&quot;,&quot;&quot;\]"/);
assert.match(run('fungiFoldHTML("rhizoctonia","Rice · sheath blight")'),/Thifluzamide/);assert.match(run('fungiFoldHTML("rhizoctonia","")'),/Durian · Rhizoctonia foliar blight/);
assert.match(run('bioFoldHTML("dsolani","")'),/Limestonevirus/);
run('page="biocontrol";bioInit("bbtv");render()');assert.match(el('#main').innerHTML,/No curated biological evidence/);
run('for(let l of ["en","ms","zh"]){lang=l;for(let m of finderBase("pathogens")){bioInit(m.id);bioMatchHTML()}}');
console.log('PASS: 55 sourced biological observations, every target and profile link, grade/outcome filters, exact contexts, metric/limitation display, two-way chemical links, 73 pathogen renderers in 3 languages.');
console.log(run('JSON.stringify({biological:bioRows.length,pathogens:new Set(bioRows.map(r=>r.pathogen)).size,sources:new Set(bioRows.map(r=>r.source)).size,levels:bioRows.reduce((a,r)=>(a[r.grade]=(a[r.grade]||0)+1,a),{}),outcomes:bioRows.reduce((a,r)=>(a[r.outcome]=(a[r.outcome]||0)+1,a),{})})'));
run('lang="en";detail("bacillus")');assert.match(el('#detailbody').innerHTML,/linked strain-level research observations/);
assert.match(run('bioRecordFoldHTML("gano1132")'),/class="card bio-study">/);assert.match(run('bioRecordFoldHTML("gano1132")'),/Limitations/);
console.log('PASS: beneficial-profile reverse research links and direct study navigation.');


// Current stage stays synchronized with manual pill selection, scrubbing and playback.
run('lang="en";page="infection";infectionIndex=0;infectionPhase=2;infectionPlay=false;render()');
assert.match(el('#main').innerHTML,/data-phase="2" aria-pressed="true"/);
assert.equal((el('#main').innerHTML.match(/data-phase="\d" aria-pressed="true"/g)||[]).length,1);
const phaseButtons=Array.from({length:4},(_,i)=>({dataset:{phase:String(i)},pressed:null,active:false,getAttribute(){return this.pressed},setAttribute(k,v){this.pressed=v},classList:{toggle(k,v){phaseButtons[i].active=v}}}));
document.querySelectorAll=s=>s==='.phase-labels [data-phase]'?phaseButtons:[];
for(const p of [0,1,1.9,2.5,3,0]){
 run('infectionPhase='+p+';drawInfection()');
 const step=Math.min(3,Math.floor(p+.18));
 assert.equal(phaseButtons.filter(b=>b.pressed==='true').length,1);
 assert.equal(phaseButtons[step].active,true);
 assert.equal(el('#infection-stage-count').textContent,(step+1)+' / 4');
 assert.equal(el('#infection-range').getAttribute('aria-valuetext'),el('#infection-stage').textContent);
}
run('infectionPlay=true;visualClick({phase:"3"})');
assert.equal(run('infectionPlay'),false);assert.equal(phaseButtons[3].pressed,'true');
console.log('PASS: infection stage pills, accessible pressed state, slider description, stage counter and click-to-pause synchronization.');

// Reverse lookup, exact chemical spectrum with scoped evidence and persistent warnings.
assert.equal(run('ingredientCatalog().reduce((n,a)=>n+reverseMatches(a.name).reduce((i,x)=>i+x.state.rows.length,0),0)'),166);
assert.equal(run('ingredientCatalog().reduce((n,a)=>n+reverseMatches(a.name).length,0)'),116);
assert.equal(run('reverseMatches("Azoxystrobin").length'),10);
assert.equal(run('reverseRows("Azoxystrobin","","field").map(x=>x.m.id).sort().join(",")'),'falseSmut,pyricularia,rhizoctonia,soyRust');
assert.equal(run('reverseRows("Azoxystrobin","Rice · sheath blight").map(x=>x.m.id).join(",")'),'rhizoctonia');
assert.equal(run('reverseRows("Azoxystrobin","","caution").map(x=>x.m.id).sort().join(",")'),'alternaria,podos,soyRust');
assert.equal(run('reverseRows("Dimethomorph","Durian · root rot").map(x=>x.m.id).join(",")'),'phytophthora');
assert.equal(run('reverseRows("Metalaxyl-M (mefenoxam)","Pepper · Phytophthora blight","research")[0].flag'),true);
assert.equal(run('reverseMatches("Mancozeb").some(x=>x.m.id==="phytophthora" && !x.state.positive)'),true);
assert.equal(run('reverseMatches("Kresoxim-methyl").length'),0);
assert.equal(run('reverseMatches("Difenoconazole").some(x=>x.m.id==="phytophthora")'),false);
assert.equal(run('reverseMatches("FRAC 11").length'),0);
run('lang="en";page="fungicides";setEvidenceIngredient("Azoxystrobin");reverseClick({fungicideMode:"ingredient"})');
assert.match(el('#main').innerHTML,/Find pathogens by exact fungicide ingredient/);
assert.equal((el('#main').innerHTML.match(/data-reverse-pathogen="/g)||[]).length,10);
assert.match(el('#main').innerHTML,/Limitations only/);
assert.match(el('#main').innerHTML,/Malaysia registration: not verified/);
run('reverseScope="Rice · sheath blight";render()');
assert.equal((el('#main').innerHTML.match(/data-reverse-pathogen="/g)||[]).length,1);
run('reverseClick({reversePair:"rhizoctonia",reverseScope:"Rice · sheath blight"})');
assert.equal(run('fungicideMode'),'pathogen');assert.equal(run('moaPathogen'),'rhizoctonia');assert.equal(run('efficacyIngredient'),'Azoxystrobin');assert.equal(run('rotationState.scope'),'Rice · sheath blight');assert.match(el('#main').innerHTML,/Selected|Find a fungicide by pathogen/);
run('setEvidenceIngredient("Captan");reverseClick({fungicideMode:"ingredient"})');
assert.match(el('#main').innerHTML,/No ingredient-specific pathogen observations/);
for(const lang of ['en','ms','zh']){
 c.testLang=lang;run('lang=testLang;for(const a of ingredientCatalog()){setEvidenceIngredient(a.name);reverseScope="";reverseFilter="all";reverseFungicideHTML()}');
}
run('lang="en";fungicideMode="ingredient";selectEfficacyPathogen("rhizoctonia")');assert.equal(run('fungicideMode'),'pathogen');
console.log('PASS: reverse exact ingredient coverage (166 records / 116 pairs), crop and evidence filters, warning-only matches, no FRAC extrapolation, all 49 ingredients in 3 languages, preserving the chosen ingredient and crop in the rotation view.');

// Unified virtual microscopy: same specimen, three modes, intact profile links and virus guardrails.
assert.equal(run('sections.filter(s=>s[0]==="microscope").length'),1);
assert.equal(run('sections.some(s=>s[0]==="model3d")'),false);
assert.equal(run('modules.some(s=>s[0]==="model3d")'),false);
assert.equal(run('resolveAppRoute("model3d").page'),'microscope');
assert.equal(run('resolveAppRoute("model3d").mode'),'3d');
assert.equal(run('resolveAppRoute("microscope/compare").mode'),'compare');
assert.equal(run('resolveAppRoute("bad-route")'),null);
run('lang="en";selected="rhizoctonia";go("microscope")');
assert.match(el('#main').innerHTML,/value="rhizoctonia" selected/);
assert.match(el('#main').innerHTML,/id="scope"/);assert.doesNotMatch(el('#main').innerHTML,/id="model-canvas"/);
run('zoom=2.1;stain="gram";switchMicroscopyMode("3d")');
assert.equal(run('selected'),'rhizoctonia');assert.equal(run('page'),'microscope');
assert.match(el('#main').innerHTML,/id="model-canvas"/);assert.doesNotMatch(el('#main').innerHTML,/id="scope"/);
assert.equal(run('modelLastId'),'rhizoctonia');
run('modelYaw=45;modelPitch=18;modelZoom=1.25;modelSpin=false;switchMicroscopyMode("compare")');
assert.match(el('#main').innerHTML,/id="scope"/);assert.match(el('#main').innerHTML,/id="model-canvas"/);
assert.equal((el('#main').innerHTML.match(/id="organism"/g)||[]).length,1);
assert.equal((el('#main').innerHTML.match(/data-microscopy-mode="[^"]+" aria-pressed="true"/g)||[]).length,1);
assert.equal(run('zoom'),2.1);assert.equal(run('stain'),'gram');assert.equal(run('modelYaw'),45);
assert.match(el('#main').innerHTML,/data-colour-mode="gram" aria-pressed="true"/);
assert.match(el('#main').innerHTML,/data-colour-mode="natural" aria-pressed="false"/);
run('setColourMode("natural")');assert.equal(run('stain'),'natural');assert.equal(run('zoom'),2.1);assert.equal(run('modelYaw'),45);
run('setColourMode("invalid")');assert.equal(run('stain'),'natural');
run('selected="bbtv";render()');assert.match(el('#main').innerHTML,/not visible in a conventional light microscope/);assert.match(el('#main').innerHTML,/id="scope"/);assert.match(el('#main').innerHTML,/id="model-canvas"/);assert.doesNotMatch(el('#main').innerHTML,/id="zoom"|id="stain"|id="focus"|data-colour-mode/);
assert.match(run('modelFoldHTML("phytophthora")'),/data-fold-canvas="model" data-organism="phytophthora"/);run('drawModel(document.querySelector("#fold-test"),profileById("phytophthora"),{yaw:10,pitch:5,zoom:1,labels:true})');assert.equal(run('modelLastId'),'phytophthora');run('selected="phytophthora";go("microscope/3d")');
run('visualClick({action:"model-reset"})');assert.equal(run('modelYaw'),35);assert.equal(run('modelPitch'),-15);assert.equal(run('modelZoom'),1);
run('go("model3d")');assert.equal(run('page'),'microscope');assert.equal(run('microscopyMode'),'3d');
run(String.raw`for(const l of ["en","ms","zh"]){lang=l;for(const m of microbes){selected=m.id;for(const mode of ["optical","3d","compare"]){microscopyMode=mode;const html=microscope();if(!html.includes('value="'+m.id+'" selected')||html.includes("undefined")||((html.match(/id="organism"/g)||[]).length!==1))throw Error(m.id+" "+l+" "+mode);if(m.type==="Virus"&&html.includes('id="zoom"'))throw Error("Virus optical controls "+m.id)}}}`);
console.log("PASS: 153 specimens × 3 modes × 3 languages, one selector and navigation, view continuity, old links, controls, and virus limitations.");
run('lang="en";page="fungicides";fungicideMode="pathogen";moaPathogen="phytophthora";setEvidenceIngredient("Azoxystrobin");render()');
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Azoxystrobin")).kind'),'lab');
assert.match(el('#main').innerHTML,/88.89% disease control/);
assert.match(el('#main').innerHTML,/not either ingredient alone/);
assert.equal(run('efficacyRows.length'),166);
run('reverseClick({fungicideMode:"ingredient"})');assert.match(el('#main').innerHTML,/Related greenhouse evidence/);
assert.equal(run('reverseMatches("Azoxystrobin").length'),10);
console.log("PASS: separate related greenhouse mixture context without elevating single-ingredient grade or counts.");

// Beneficial organisms are protected regardless of active ingredient or mechanism.
assert.ok(run('protectionRows.every(r=>isBeneficialTarget(profileById(r.id))&&ingredientEntry(r.ingredient)&&refs[r.source]&&protectionKinds[r.kind])'));
assert.equal(run('protectionRows.length'),26);
assert.equal(run('protectionState(profileById("bacillus"),ingredientEntry("Dimethomorph")).kind'),'tolerance');
assert.equal(run('protectionState(profileById("bacillus"),ingredientEntry("Chlorothalonil")).kind'),'harm');
assert.equal(run('protectionState(profileById("bacillus"),ingredientEntry("Azoxystrobin")).kind'),'conditional');
assert.equal(run('protectionState(profileById("bacillus"),ingredientEntry("Boscalid")).kind'),'unknown');
assert.equal(run('protectionState(profileById("tricho"),ingredientEntry("Mancozeb")).kind'),'mixed');
assert.equal(run('protectionState(profileById("mycorrhiza"),ingredientEntry("Flutolanil")).kind'),'harm');
run('lang="en";fungicideMode="pathogen";page="fungicides";resetPathogenFinder("bacillus");selectEfficacyPathogen("bacillus");setEvidenceIngredient("Dimethomorph");render()');
assert.match(el('#main').innerHTML,/data-beneficial-warning="bacillus"/);
assert.match(el('#main').innerHTML,/WARNING · Beneficial microbe — protect, do not target/);
assert.match(el('#main').innerHTML,/A target mismatch does not mean a fungicide is safe/);
assert.match(el('#main').innerHTML,/B. subtilis Bs006/);
assert.match(el('#main').innerHTML,/Limited study tolerance/);
assert.doesNotMatch(el('#main').innerHTML,/id="rot-first"|id="moa-canvas"|Documented ingredient matches|class="eff-badge negative"/);
run('setEvidenceIngredient("Chlorothalonil");render()');
assert.match(el('#main').innerHTML,/Inhibition observed/);
run('setEvidenceIngredient("Boscalid");render()');
assert.match(el('#main').innerHTML,/Compatibility not established/);
run('resetPathogenFinder("rhizoctonia");selectEfficacyPathogen("rhizoctonia");setEvidenceIngredient("Azoxystrobin");render()');
assert.doesNotMatch(el('#main').innerHTML,/data-beneficial-warning/);
assert.match(el('#main').innerHTML,/id="moa-canvas"/);
run('for(const l of ["en","ms","zh"]){lang=l;for(const m of microbes.filter(isBeneficialTarget)){moaPathogen=m.id;resetPathogenFinder(m.id);for(const a of ingredientCatalog()){const html=protectionWarningHTML(m)+protectionPanel(m,a);if(!html.includes("data-beneficial-warning")||html.includes("undefined")||!html.includes("protect-status"))throw Error(m.id+" "+a.name+" "+l)}}}');
console.log("PASS: automatic beneficial target warnings, 26 exact non-target observations, 4 outcome categories, no unsafe treatment panels, all beneficial profiles × 49 ingredients × 3 languages; pathogen efficacy and scoped records.");

// Every profile must have an independently encoded image and localized caption.
assert.equal(run('Object.keys(THUMBNAIL_IMAGES).length'),153);
assert.ok(run('microbes.every(m=>Object.hasOwn(THUMBNAIL_IMAGES,m.id))'));
const thumbnailData=JSON.parse(run('JSON.stringify(THUMBNAIL_IMAGES)'));
for(const [id,b64] of Object.entries(thumbnailData)){
 const buffer=Buffer.from(b64,'base64');
 assert.ok(buffer.length>500,id);
 assert.equal(buffer[0],0xff,id);assert.equal(buffer[1],0xd8,id);
 assert.equal(buffer.at(-2),0xff,id);assert.equal(buffer.at(-1),0xd9,id);
}

run('lang="zh";page="encyclopedia";filter="All";crop="All crops";query="";functionalFilter="All functions";render()');
assert.equal((el('#microresults').innerHTML.match(/data-thumbnail="/g)||[]).length,12);
assert.doesNotMatch(el('#microresults').innerHTML,/canvas data-micro|thumbnail-fallback|--atlas-/);
assert.equal((el('#microresults').innerHTML.match(/src="thumbnails-v382\/[^"]*\.webp/g)||[]).length,12);
assert.equal((el('#microresults').innerHTML.match(/loading="eager"/g)||[]).length,2);
let visited=[];
for(let n=1;n<=run('thumbPages');n++){run('thumbPage='+n+';updateResults()');for(const m of el('#microresults').innerHTML.matchAll(/data-thumbnail="([^"]+)"/g))visited.push(m[1])}
assert.equal(visited.length,153);assert.equal(new Set(visited).size,153);
assert.equal(run('thumbPage'),13);
run('filter="Virus";updateResults()');assert.equal(run('thumbPage'),1);
const viralIds=JSON.parse(run('JSON.stringify(microbes.filter(m=>m.type==="Virus").map(m=>m.id))'));
assert.equal((el('#microresults').innerHTML.match(/data-thumbnail="/g)||[]).length,viralIds.length);
for(const id of viralIds){assert.match(el('#microresults').innerHTML,new RegExp('data-thumbnail="'+id+'"'));assert.ok(fs.existsSync(require('path').join(__dirname,'..','virus-images-v358',id+'.jpg')))}
for(const id of ['liberibacter','erwinia','dickeya','prsv','bbtv','slcmv']){
 c.id=id;assert.match(run('microThumbnail(profileById(id))'),new RegExp('data-thumbnail="'+id+'"'));
}
assert.match(run('microThumbnail(profileById("prsv"))'),/AI 科普插图/);
assert.match(run('microNameHTML(profileById("liberibacter"))'),/亚洲韧皮部杆菌.*Candidatus Liberibacter asiaticus/);
run('lang="ms";render()');assert.match(run('microThumbnail(profileById("prsv"))'),/Ilustrasi AI/);
run('lang="en";render()');assert.match(run('microThumbnail(profileById("prsv"))'),/AI virion illustration/);
assert.match(el('#region-label').textContent,/Tropical agriculture/);
/* Each schematic is a sharp WebP file on disk and a small JPEG kept inside the app for when
   the file cannot be had; a card always asks for the file first. */
for(const [id,b64] of Object.entries(thumbnailData)){
 c.id=id;
 const name=run("thumbnailFile(id)"),picture=fs.readFileSync(require("path").join(__dirname,"..",name));
 if(name.endsWith(".webp")){
  assert.equal(picture.slice(0,4).toString("latin1"),"RIFF","a WebP file for "+id);
  assert.equal(picture.slice(8,12).toString("latin1"),"WEBP","a WebP file for "+id);
 }else assert.equal(picture.slice(0,2).toString("hex"),"ffd8","a JPEG file for "+id);
 assert.ok(picture.length>2000,"a drawn picture for "+id);
 const kept=Buffer.from(b64,"base64");
 assert.equal(kept.slice(0,2).toString("hex"),"ffd8","a JPEG kept inside the app for "+id);
 assert.ok(kept.length>1200,"a real picture kept for "+id);
 assert.doesNotMatch(run("microThumbnail(profileById(id))"),/src="data:image\/jpeg;base64,/);
}
console.log("PASS: all 153 independently encoded JPEGs; 13 bounded pages; complete Virus filter ("+viralIds.length+" entries), multilingual captions and names.");
assert.match(run('microThumbnail(profileById("prsv"),"morphology",true,true)'),/\.jpg\?v=[0-9a-f]+&amp;retry=/);
assert.match(run('microThumbnail(profileById("bacillus"),"morphology",true,true)'),/thumbnails-v382\/bacillus\.webp\?v=[0-9a-f]+&amp;retry=/);
run('document.createElement=tag=>({dataset:{},setAttribute(){},getContext:()=>document.querySelector("#scope").getContext()});let recovered=null;let brokenImage={parentNode:{},dataset:{thumbnail:"prsv",source:"file"},alt:"Virus",replaceWith(node){recovered=node}};recoverThumbnail(brokenImage)');
assert.equal(run('brokenImage.dataset.source'),'embedded');
assert.match(run('brokenImage.src'),/^data:image\/jpeg;base64,/);
run('recoverThumbnail(brokenImage)');
assert.equal(run('recovered.className'),'thumbnail-fallback');assert.equal(run('recovered.dataset.painted'),'true');
console.log('PASS: targeted retry, legacy embedded fallback and offline drawing fallback.');

run('lang="en";page="crops";atlasKey="Durian";render()');
assert.match(el('#main').innerHTML,/Rhizoctonia foliar blight/);
assert.match(el('#main').innerHTML,/data-detail="rhizoctonia"/);
assert.match(el('#main').innerHTML,/10.1111\/j.1744-7348.1987.tb01456.x/);
run('lang="en";page="conditions";conditionCrop="Durian";conditionPart="Leaf";conditionQuery="";render()');
assert.match(el('#condition-results').innerHTML,/Rhizoctonia foliar blight/);
assert.match(el('#condition-results').innerHTML,/durianrhizo/);
assert.match(run('profileById("rhizoctonia").crops'),/durian/i);
assert.ok(run('finderMatches("Rhizoctonia","durian","pathogens").some(m=>m.id==="rhizoctonia")'));
console.log('PASS: Durian atlas, leaf condition, linked profile, host filters and source references for Rhizoctonia solani.');

run("thumbRetry=0");
const virusImages=JSON.parse(run('JSON.stringify(VIRUS_IMAGES)'));
assert.equal(Object.keys(virusImages).length,8);
assert.equal(new Set(Object.values(virusImages)).size,8);
for(const id of viralIds){
 c.virusId=id;
 const img=Buffer.from(virusImages[id],'base64');
 assert.ok(img.length>10000,id);
 assert.deepEqual(img,fs.readFileSync(require('path').join(__dirname,'..','virus-images-v358',id+'.jpg')));
 assert.equal(run('thumbnailFile(virusId,"symptoms")'),'virus-images-v358/'+id+'.jpg');
 assert.equal(run('thumbnailFile(virusId)'),'virus-morphology-v359/'+id+'.jpg');
 assert.equal(run('thumbnailData(profileById(virusId),"symptoms")'),virusImages[id]);
 assert.match(run('microThumbnail(profileById(virusId))'),/height="240"/);
 assert.doesNotMatch(run('microThumbnail(profileById(virusId))'),/virus-images-v358/);
 for(const language of ['zh','ms']){
  c.virusLang=language;
  assert.ok(run('lang=virusLang;P(profileById(virusId),"desc")!==profileById(virusId).desc'));
  assert.ok(run('P(profileById(virusId),"trait")!==profileById(virusId).trait'));
  run('detail(virusId)');
  assert.match(el('#detailbody').innerHTML,/virus-images-v358/);
  assert.match(el('#detailbody').innerHTML,/virus-morphology-v359/);
  assert.equal((el('#detailbody').innerHTML.match(/data-visual="symptoms"/g)||[]).length,1);
  assert.equal((el('#detailbody').innerHTML.match(/data-visual="morphology"/g)||[]).length,1);
  assert.match(el('#detailbody').innerHTML,/AI/);
 }
}
assert.equal(run('thumbnailPagination(8)'),"");
assert.match(run('thumbPages=13;thumbPage=1;thumbnailPagination(153)'),/thumbnail-pagination/);
console.log("PASS: 8 distinct virus art JPEGs, independent offline copies, localized captions and translations, profile artwork, no pagination on a single page.");

const virionData=JSON.parse(run('JSON.stringify(VIRUS_MORPHOLOGY_IMAGES)'));
assert.equal(Object.keys(virionData).length,8);
assert.equal(new Set(Object.values(virionData)).size,8);
const worker=fs.readFileSync(require('path').join(__dirname,'..','sw.js'),'utf8');
for(const id of viralIds){
 c.virusId=id;
 assert.notEqual(virionData[id],virusImages[id]);
 assert.deepEqual(Buffer.from(virionData[id],'base64'),fs.readFileSync(require('path').join(__dirname,'..','virus-morphology-v359',id+'.jpg')));
 assert.ok(worker.includes('./virus-morphology-v359/'+id+'.jpg'));
 assert.ok(worker.includes('./virus-images-v358/'+id+'.jpg'));
 run('thumbRetry=1');
 assert.match(run('microThumbnail(profileById(virusId))'),/src="virus-morphology-v359\//);
 assert.match(run('microThumbnail(profileById(virusId),"symptoms")'),/src="virus-images-v358\//);
}
run('thumbRetry=0;lang="en";page="encyclopedia";filter="Virus";render()');
assert.equal((el('#microresults').innerHTML.match(/src="virus-morphology-v359\//g)||[]).length,8);
assert.doesNotMatch(el('#microresults').innerHTML,/virus-images-v358|data-visual="symptoms"/);
console.log("PASS: 8 microscopy-style thumbnails, 8 separate symptom illustrations, standalone cacheable artwork and fallback image data.");
run('lang="en";selected="bacillus";microscopyMode="compare";render();page="microscope";render()');
const compareHTML=el('#main').innerHTML;
assert.ok(compareHTML.indexOf('id="scope"')<compareHTML.indexOf('id="model-canvas"'));
assert.ok(compareHTML.indexOf('id="model-canvas"')<compareHTML.indexOf('data-compare-controls="optical"'));
assert.ok(compareHTML.indexOf('data-compare-controls="optical"')<compareHTML.indexOf('data-compare-controls="model"'));
assert.equal((compareHTML.match(/<details class="card micro-controls micro-compare-control"/g)||[]).length,2);
assert.match(compareHTML,/micro-title-compact">Compare</);
console.log('PASS: both comparison canvases precede separate expandable controls; compact localized mode labels.');

// Every profile now has both localized prose fields, morphology, function, habitat and crop context.
for(const language of ["ms","zh"]){
 c.locale=language;
 assert.ok(run('lang=locale;microbes.every(m=>["desc","mechanism"].every(k=>profileTranslations[m.id]?.[lang]?.[k]&&P(m,k)!==m[k]))'));
 assert.ok(run('microbes.every(m=>["function","habitat","trait"].every(k=>uiTranslations[m[k]]?.[lang==="ms"?0:1]))'));
 assert.ok(run('microbes.every(m=>P(m,"crops").length>0)'));
 assert.ok(run('conditions.every(x=>conditionAlternativeTranslations[x.id]?.[lang])'));
}
run('lang="en"');
assert.equal(run('scientificHTML(profileById("bacillus"))'),'<i class="scientific-name">Bacillus subtilis</i>');
assert.equal(run('scientificHTML(profileById("prsv"))'),'Papaya ringspot virus (PRSV)');
assert.equal(run('scientificHTML(profileById("protflag"))'),'Bacterivorous soil flagellates (functional group)');
assert.match(run('scientificHTML(profileById("streptomyces"))'),/<\/i> spp\./);
assert.match(run('scientificHTML(profileById("fusarium"))'),/<\/i> species complex/);
assert.match(run('scientificHTML(profileById("xoo"))'),/<\/i> pv\. <i/);
console.log("PASS: all 153 profiles have bilingual descriptions/mechanisms and localized morphology, habitat, function, crop context; all condition alternatives translated; Latin-only italics.");

// FRAC 4: distinct ingredient identity, positive and caution observations, no crop extrapolation.
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Metalaxyl")).kind'),'mixed');
assert.equal(run('pairState(profileById("phytophthora"),ingredientEntry("Metalaxyl-M (mefenoxam)")).kind'),'mixed');
assert.equal(run('evidenceFor("phytophthora","Metalaxyl-M (mefenoxam)").filter(r=>r.kind==="field").map(studyScope).join()'),'Papaya · root rot');
assert.equal(run('evidenceFor("phytophthora","Metalaxyl").filter(r=>r.kind==="field").map(studyScope).join()'),'Durian · root rot');
assert.equal(run('scopedCandidates(profileById("phytophthora"),"Durian · root rot").find(x=>x.a.name==="Metalaxyl-M (mefenoxam)").support'),'');
assert.equal(run('scopedCandidates(profileById("phytophthora"),"Durian · fruit / stem / branch rot").find(x=>x.a.name==="Metalaxyl-M (mefenoxam)").support'),'lab');
assert.equal(run('scopedCandidates(profileById("phytophthora"),"Papaya · root rot").find(x=>x.a.name==="Metalaxyl-M (mefenoxam)").caution'),true);
assert.equal(run('compareRotation(profileById("phytophthora"),"Durian · root rot","Metalaxyl","Metalaxyl-M (mefenoxam)").kind'),'same');
assert.equal(run('compareRotation(profileById("phytophthora"),"Papaya · root rot","Metalaxyl-M (mefenoxam)","Potassium phosphonate").kind'),'caution');
run('lang="en";page="fungicides";fungicideMode="pathogen";moaPathogen="phytophthora";setEvidenceIngredient("Metalaxyl-M (mefenoxam)");rotationState.pathogen="phytophthora";rotationState.scope="Durian · root rot";render()');
assert.match(el('#main').innerHTML,/Biological target match/);
// Table 4 of the study itself: most of the southern isolates were resistant, not moderately resistant.
assert.match(el('#main').innerHTML,/47 of 81 isolates were resistant to metalaxyl-M, with EC₅₀ above 100 mg\/L/);
assert.match(el('#main').innerHTML,/33 of the 81 southern isolates and 28 of the 60 eastern isolates as sensitive/);
assert.ok(!el('#main').innerHTML.includes('moderately resistant, not resistant'),'the abstract-only reading is gone');
assert.equal(run('evidenceFor("phytophthora","Metalaxyl-M (mefenoxam)").filter(r=>r.source==="durianres25").map(r=>r.kind).join()'),'lab,resistance');
assert.equal(run('evidenceFor("phytophthora","Metalaxyl-M (mefenoxam)").filter(r=>r.source==="durianres25").every(r=>r.findingI18n&&r.findingI18n.length===3&&r.findingI18n.every(Boolean))'),true);
assert.match(el('#main').innerHTML,/97.9–99.4%/);
assert.match(el('#main').innerHTML,/<section class="rotation-cautions"/);
assert.match(el('#main').innerHTML,/<section class="rotation-cautions"[\s\S]*?data-eff-ingredient="Metalaxyl-M \(mefenoxam\)"/);
assert.ok(el('#main').innerHTML.indexOf('Evidence observations')<el('#main').innerHTML.indexOf('id="rotation-panel"'));
assert.equal(run('reverseRows("Metalaxyl-M (mefenoxam)","Papaya · root rot","field")[0].flag'),true);
console.log("PASS: FRAC 4 exact ingredient evidence, visible cautions, Thai isolate counts, distinct papaya/durian field context and cross-resistance.");

// v3.6: the disease directory exposes exact scopes, alternate species and data gaps.
assert.equal(run('cropResearchIds.length'),21);
assert.equal(run('new Set(conditions.map(c=>c.id)).size'),77);
assert.equal(run('conditions.every(c=>conditionOrganisms(c).every(id=>profileById(id)))'),true);
assert.ok(run('conditions.every(c=>conditionOrganisms(c).every(id=>cropAtlas.find(x=>x.key===c.crop).related.includes(id)||cropAtlas.find(x=>x.key===c.crop).microbe===id))'));
assert.ok(run('conditionOrganisms(conditions.find(c=>c.id==="pepperanth")).includes("ctruncatum")'));
assert.ok(run('finderMatches("anthracnose","chilli","pathogens").some(m=>m.id==="cscovillei")'));
assert.equal(run('atlasConditionRows(conditions.find(c=>c.id==="durianrhizo"),"rhizoctonia").every(r=>studyScope(r)==="Durian · Rhizoctonia foliar blight"&&r.kind==="guidance")'),true);
assert.equal(run('atlasConditionRows(conditions.find(c=>c.id==="ricesheath"),"rhizoctonia").some(r=>r.kind==="field")'),true);
assert.equal(run('atlasConditionRows(conditions.find(c=>c.id==="duriananth"),"duriananthrac").some(r=>r.kind==="field")'),false);
assert.equal(run('pairState(profileById("duriananthrac"),ingredientEntry("Mancozeb")).kind'),'mixed');
assert.equal(run('pairState(profileById("cscovillei"),ingredientEntry("Difenoconazole")).kind'),'plant');
assert.equal(run('pairState(profileById("cfioriniae"),ingredientEntry("Difenoconazole")).kind'),'unknown');
assert.equal(run('compareRotation(profileById("rhizoctonia"),"Durian · Rhizoctonia foliar blight","Carbendazim","Mancozeb").kind'),'guidance');
run('lang="en";page="crops";atlasKey="Durian";render()');
assert.match(el('#main').innerHTML,/Crop disease directory/);assert.match(el('#main').innerHTML,/White root disease/);assert.match(el('#main').innerHTML,/Coverage across all crops/);
assert.match(el('#main').innerHTML,/data-fold="bio" data-fold-args="\[&quot;phytophthora&quot;,&quot;Durian · root \/ stem rot&quot;\]"/);
assert.match(el('#main').innerHTML,/data-fold="fungi" data-fold-args="\[&quot;rhizoctonia&quot;,&quot;Durian · Rhizoctonia foliar blight&quot;\]"/);
{const h=run('fungiFoldHTML("rhizoctonia","Durian · Rhizoctonia foliar blight")');assert.match(h,/Mancozeb/);assert.doesNotMatch(h,/Azoxystrobin/);assert.doesNotMatch(h,/sheath blight/i)}
run('page="fungicides";resetPathogenFinder("rhizoctonia");selectEfficacyPathogen("rhizoctonia");Object.assign(rotationState,{pathogen:"rhizoctonia",scope:"Durian · Rhizoctonia foliar blight",first:"",second:""});setEvidenceIngredient("Mancozeb");render()');
assert.match(el('#main').innerHTML,/Guidance only — not a measured efficacy trial/);
assert.match(el('#main').innerHTML,/Guidance only — not measured efficacy/);
run('setEvidenceIngredient("Azoxystrobin");render()');
assert.match(el('#main').innerHTML,/No evidence for this exact ingredient in the selected crop\/disease context/);
for(const locale of ["ms","zh"]){c.locale=locale;run('lang=locale;atlasKey="Chilli";page="crops";render()');assert.match(el('#main').innerHTML,locale==="zh"?/作物病害目录/:/Direktori penyakit tanaman/);assert.match(el('#main').innerHTML,/data-detail="ctruncatum"/)}
assert.ok(run('cropResearchIds.every(id=>Object.hasOwn(THUMBNAIL_IMAGES,id))'));
assert.ok(run('efficacyRows.filter(r=>r.findingI18n).every(r=>r.findingI18n.length===3&&r.contextI18n.length===3)'));
console.log("PASS: 21 new profiles, 21 condition records, multi-species associations, exact crop/ingredient and biological deep links, guidance distinct from field, evidence gaps and translated new findings.");
// v3.6.1: collateral effects on beneficial microbes, regardless of intended pathogen.
run('lang="en";page="fungicides";resetPathogenFinder("rhizoctonia");selectEfficacyPathogen("rhizoctonia");setEvidenceIngredient("Mancozeb");render()');
assert.match(el('#main').innerHTML,/data-collateral-impact="Mancozeb"/);
assert.match(el('#main').innerHTML,/Mixed results — caution/);
assert.match(el('#main').innerHTML,/data-fold="protect" data-fold-args="\[&quot;tricho&quot;,&quot;Mancozeb&quot;\]"/);
assert.doesNotMatch(el('#main').innerHTML,/data-beneficial-warning/);
assert.match(run('protectFoldHTML("tricho","Mancozeb")'),/PBAT-21/);assert.match(run('protectFoldHTML("tricho","Mancozeb")'),/data-fold="compat"/);
run('resetPathogenFinder("tricho");selectEfficacyPathogen("tricho");setEvidenceIngredient("Mancozeb");render()');
assert.equal(run('moaPathogen'),'tricho');assert.equal(run('efficacyIngredient'),'Mancozeb');
assert.match(el('#main').innerHTML,/data-beneficial-warning="tricho"/);
assert.match(el('#main').innerHTML,/PBAT-21/);
assert.doesNotMatch(el('#main').innerHTML,/data-collateral-impact/);
run('fungicideMode="ingredient";setEvidenceIngredient("Boscalid");render()');
assert.match(el('#main').innerHTML,/data-collateral-impact="Boscalid"/);
assert.match(el('#main').innerHTML,/Unknown does not mean safe/);
run('setEvidenceIngredient("Azoxystrobin");render()');
assert.match(el('#main').innerHTML,/data-collateral-impact="Azoxystrobin"/);
assert.match(el('#main').innerHTML,/MUCL 41833/);
run('for (let l of ["en","ms","zh"]){lang=l;for(let a of ingredientCatalog()){const h=collateralImpactHTML(a);if(!h.includes("data-collateral-impact")||h.includes("undefined"))throw Error(a.name+" "+l)}}');
for(const [condition,organism,scope,count] of [["ricefalse","falseSmut","Rice · false smut",3],["ricebrown","bipolaris","Rice · brown spot",2],["bananaanth","cmusae","Banana · postharvest fruit anthracnose",1],["pepperanth","cscovillei","Chilli · postharvest anthracnose",2]]){
 c.cond=condition;c.org=organism;c.scope=scope;
 assert.equal(run('atlasBioRows(conditions.find(x=>x.id===cond),org).filter(x=>x.context===scope).length'),count);
 assert.equal(run('bioFoldHTML(org,scope)').split('class="card bio-study"').length-1,count);
}
run('lang="zh";page="biocontrol";bioInit("cscovillei");bioState.context="Chilli · postharvest anthracnose";render()');
assert.match(el('#main').innerHTML,/采后辣椒果实试验/);assert.match(el('#main').innerHTML,/辣椒 · 采后炭疽病/);
assert.match(el('#main').innerHTML,/28\.48/);
assert.doesNotMatch(el('#main').innerHTML,/LY7/);
run('lang="en";bioInit("bipolaris");render()');assert.match(el('#main').innerHTML,/food-safety risks/);
console.log('PASS: v3.6.1 collateral panel in both lookup directions, beneficial-target evidence in place, mixed and unknown results, all 49 ingredients × 3 languages, four exact atlas links and stage-specific translated evidence.');
// v3.6.2 — no blank crop directory, 23 new conditions, and exact context links.
assert.equal(run('cropBatch2Ids.length'),10);
assert.equal(run('batch2Conditions.length'),23);
assert.ok(run('cropAtlas.every(c=>atlasDiseaseSummary(c).rows.length>0)'));
assert.equal(run('atlasDiseaseSummary(cropAtlas.find(c=>c.key==="Legumes")).rows.length'),7);
assert.equal(run('profileById("clubroot").type'),'Protist');
assert.equal(run('pairState(profileById("clubroot"),ingredientEntry("Fluazinam")).kind'),'guidance');
assert.equal(run('pairState(profileById("soyRust"),ingredientEntry("Azoxystrobin")).kind'),'mixed');
assert.equal(run('pairState(profileById("peanutLate"),ingredientEntry("Tebuconazole")).kind'),'mixed');
assert.equal(run('pairState(profileById("peanutLate"),ingredientEntry("Chlorothalonil")).kind'),'field');
assert.equal(run('pairState(profileById("maizeMaydis"),ingredientEntry("Propiconazole")).kind'),'lab');
assert.ok(run('atlasConditionRows(conditions.find(c=>c.id==="papayaroot"),"phytophthora").some(r=>r.kind==="field")'));
assert.equal(run('atlasConditionRows(conditions.find(c=>c.id==="papayafruit"),"phytophthora").length'),0);
assert.equal(run('atlasBioRows(conditions.find(c=>c.id==="bananamoko"),"ralstonia").length'),0);
assert.ok(run('atlasBioRows(conditions.find(c=>c.id==="tomwilt2"),"ralstonia").length>0'));
assert.ok(run('atlasBioRows(conditions.find(c=>c.id==="soywhite"),"sclerot").length>0'));
assert.ok(run('finderMatches("clubroot","cabbage","pathogens").some(m=>m.id==="clubroot")'));
assert.ok(run('finderMatches("groundnut","legumes","pathogens").some(m=>m.id==="peanutLate")'));
run('lang="en";page="crops";atlasKey="Legumes";render()');
assert.match(el('#main').innerHTML,/Groundnut · late leaf spot/);
assert.match(el('#main').innerHTML,/Field priority/);
assert.match(el('#main').innerHTML,/data-fold="fungi" data-fold-args="\[&quot;soyRust&quot;,&quot;Soybean · Asian rust&quot;\]"/);
assert.match(run('fungiFoldHTML("soyRust","Soybean · Asian rust")'),/250 field trials/);
run('lang="zh";page="conditions";conditionCrop="Cabbage";conditionPart="Root";conditionQuery="";render()');
assert.match(el('#condition-results').innerHTML,/根肿病/);
assert.match(el('#condition-results').innerHTML,/田间重点/);
run('lang="ms";page="conditions";conditionCrop="Maize";conditionPart="Ear / cob";conditionQuery="";render()');
assert.match(el('#condition-results').innerHTML,/Reput tongkol Fusarium/);
assert.match(el('#condition-results').innerHTML,/fumonisin/);
assert.ok(run('cropBatch2Ids.every(id=>microThumbnail(profileById(id)).includes("thumbnails-v382/"))'));
console.log('PASS: 23 new localized crop entries, 10 new offline morphology JPEGs, 13 new chemical observations, exact crop evidence links, non-target warnings, new anatomy filters, and source-backed field safeguards.');

run('lang="en";page="conditions";conditionCrop="Papaya";conditionPart="Root";conditionQuery="";render()');
assert.match(el('#condition-results').innerHTML,/&quot;Papaya · root rot&quot;/);
run('conditionCrop="Potato";conditionPart="Tuber";conditionResults()');
assert.match(el('#condition-results').innerHTML,/data-fold="bio" data-fold-args="\[&quot;pinfest&quot;,&quot;Potato · late blight&quot;\]"/);
console.log("PASS: scoped research records unfold inside the condition explorer.");

// Only the bottom bar, its list and the side menu change the screen (Stanley, Dec 26 2026).
{
 const root=require('path').join(__dirname,'..'),src=f=>fs.readFileSync(require('path').join(root,f),'utf8');
 for(const f of fs.readdirSync(root).filter(f=>f.endsWith('.js')&&!['app.js','phone-nav.js','sw.js'].includes(f))){
  assert.doesNotMatch(src(f),/[^\w.]go\(["'`]/,f+' opens another screen');assert.doesNotMatch(src(f),/data-page=|location\.hash\s*=/,f+' links to another screen');
 }
 assert.equal(src('app.js').split('data-page=').length-1,1,'only the side menu carries data-page');
 assert.doesNotMatch(src('index.html'),/data-page=/);
 let folds=0;
 const clean=(h,at)=>{assert.doesNotMatch(h,/data-page=/,at);if(!at.endsWith('microbiome'))assert.doesNotMatch(h,/undefined|\[object|NaN/,at)};
 const open=(h,at,depth=0)=>{clean(h,at);for(const m of h.matchAll(/data-fold="(\w+)" data-fold-args="([^"]*)"/g)){
  const args=JSON.parse(m[2].replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));c.kind=m[1];c.args=args;
  const body=run('foldBodyHTML(kind,args)');folds++;assert.ok(body.length>60,at+' empty fold '+m[1]+' '+args);if(depth<3)open(body,at+' > '+m[1]+' '+args,depth+1)}};
 for(const l of ['en','ms','zh']){
  c.loc=l;run('lang=loc;document.documentElement.lang=lang;conditionCrop="All crops";conditionPart="All plant parts";conditionQuery=""');
  for(const id of run('sections.map(s=>s[0])')){c.id=id;run('page=id;fungicideMode="pathogen";render()');open(el('#main').innerHTML,l+' '+id)}
  for(const key of run('cropAtlas.map(c=>c.key)')){c.key=key;run('page="crops";atlasKey=key;render()');open(el('#main').innerHTML,l+' crop '+key)}
  for(const id of run('microbes.map(m=>m.id)')){c.id=id;open(run('profileHTML(profileById(id))'),l+' profile '+id)}
  for(const id of run('conditions.map(c=>c.id)')){c.id=id;open(run('noteFoldHTML(id)'),l+' note '+id)}
 }
 console.log('PASS: no control outside the bar, its list and the side menu opens another screen; '+folds+' folds have contents in 3 languages.');
}

// v3.6.67: the crop a reader filters for decides what the verdict is about. A rice field trial
// must never read as support for durian, and the badge must follow the crop, not the whole file.
{
 const titleBadges=()=>(el('#main').innerHTML.match(/<div class="eff-title-badges">(.*?)<\/div>/s)||[,''])[1];
 run('lang="en";page="fungicides";fungicideMode="pathogen";pathogenFinder.query="";pathogenFinder.scope="pathogens";pathogenFinder.crop="durian";selectEfficacyPathogen("rhizoctonia");setEvidenceIngredient("Azoxystrobin");render()');
 assert.equal(run('rotationState.scope'),'Durian · Rhizoctonia foliar blight','the crop filter opens the durian context');
 assert.match(titleBadges(),/Not assessed/,'no durian record, so no verdict is borrowed from rice');
 assert.doesNotMatch(titleBadges(),/Field trial support/);
 assert.match(el('#main').innerHTML,/No study for this exact ingredient is recorded in the crop and disease selected above/);
 assert.match(el('#main').innerHTML,/The observations below come from: Rice · sheath blight/);
 assert.match(el('#main').innerHTML,/Rice sheath blight · Louisiana/,'the rice study itself stays on the page, named as rice');
 // The same pair with no crop filter still reports the register's own verdict.
 run('pathogenFinder.crop="";rotationState.scope="Rice · sheath blight";render()');
 assert.match(titleBadges(),/Field trial support/);
 // An ingredient that does have a durian record keeps its own verdict in the durian context.
 run('pathogenFinder.crop="durian";rotationState.syncedCrop=null;setEvidenceIngredient("Carbendazim");render()');
 assert.equal(run('rotationState.scope'),'Durian · Rhizoctonia foliar blight');
 assert.match(titleBadges(),/Extension \/ use context/);
 assert.match(el('#main').innerHTML,/Malaysia · historical DOA crop guide/);
 // A warning recorded in another crop is still shown beside the scoped verdict.
 run('setEvidenceIngredient("Validamycin A");render()');
 assert.match(titleBadges(),/Resistance documented|Mixed evidence/);
 assert.match(titleBadges(),/in another crop/);
 // The ingredient count belongs to the organism on screen, not to the one assessed before it.
 assert.equal(run('evidenceCountText(profileById("rhizoctonia"))'),'11 documented ingredients');
 assert.equal(run('evidenceCountText(profileById("phytophthora"))'),'15 documented ingredients');
 run('pathogenFinder.crop="";moaPathogen="phytophthora";render();moaPathogen="rhizoctonia";refreshFinderPicker(false)');
 assert.equal(el('#eff-record-count').textContent,'11 documented ingredients','the count follows the search');
 run('pathogenFinder.query="";pathogenFinder.crop="";rotationState.syncedCrop=null;selectEfficacyPathogen("rhizoctonia");render()');
 console.log('PASS: the verdict follows the crop filter, other crops are named as other crops, and the ingredient count follows the organism.');
}
// v3.6.68: a verdict names the right other context, a search that finds nothing keeps the
// organism's name over the evidence, and one crop is one entry in the crop list.
{
 const titleBadges=()=>(el('#main').innerHTML.match(/<div class="eff-title-badges">(.*?)<\/div>/s)||[,''])[1];
 // The Thai durian study is another disease on the same crop, not another crop.
 run('lang="en";page="fungicides";fungicideMode="pathogen";pathogenFinder.query="";pathogenFinder.crop="";rotationState.syncedCrop=null;selectEfficacyPathogen("phytophthora");setEvidenceIngredient("Dimethomorph");rotationState.scope="Durian · root rot";render()');
 assert.match(titleBadges(),/in another disease on this crop/,'the caution badge names the disease, not another crop');
 assert.doesNotMatch(titleBadges(),/in another crop/,'no badge note claims another crop here');
 assert.match(el('#main').innerHTML,/Durian fruit, stem and branch rot/,'the Thai durian study is still listed');
 run('rotationState.scope="Durian · patch \u002F stem canker";render()');
 assert.match(el('#main').innerHTML,/A result against another disease on this crop does not establish effectiveness here/,'an empty durian context says the same');
 assert.match(el('#main').innerHTML,/The observations below are from another disease on the same crop/,'and so does the explanation');
 run('rotationState.scope="Papaya · root rot";render()');
 assert.match(el('#main').innerHTML,/Results from other crops do not establish effectiveness here/,'a real other crop still says so');
 run('lang="zh";render()');
 assert.match(el('#main').innerHTML,/其他作物结果不能证明在此有效/,'the other-crop wording is translated');
 run('lang="en";rotationState.scope="Durian · patch \u002F stem canker";render()');

 // The 2025 Thai paper's own Table 4 counts, in every language.
 const sentence=/sensitive to dimethomorph in the laboratory, including isolates that Table 4 counts as resistant \(52 of 141\) or moderately resistant \(28 of 141\) to metalaxyl-M/;
 assert.match(el('#main').innerHTML,sentence,'the dimethomorph record gives Table 4 counts');
 for(const [code,text] of [["ms",/rintang \(52 daripada 141\) atau sederhana rintang \(28 daripada 141\)/],["zh",/对 metalaxyl-M 为抗性（141 株中 52 株）或中度抗性（141 株中 28 株）/]]){
  run(`lang="${code}";render()`);
  assert.match(el('#main').innerHTML,text,'the counts are translated into '+code);
  assert.doesNotMatch(el('#main').innerHTML,/termasuk banyak pencilan yang sederhana rintang|其中不少对 metalaxyl-M 为中度抗性/,'the old wording is gone from '+code);
 }

 // One crop, one entry: the studies say "Pepper" where the atlas says Chilli.
 run('lang="en";pathogenFinder.scope="pathogens"');
 assert.equal(run('finderCropKey("Pepper")'),'chilli','pepper and chilli are one crop key');
 for(const code of ['en','ms','zh']){
  run(`lang="${code}"`);
  const labels=JSON.parse(run('JSON.stringify(finderCropChoices().map(finderCropLabel))'));
  assert.equal(labels.length,new Set(labels).size,'no crop is listed twice in '+code);
  assert.ok(!labels.includes('Groundnut')||code==='en','groundnut is named in '+code);
 }
 assert.equal(run('lang="zh";finderCropLabel("groundnut")'),'花生');
 assert.equal(run('lang="ms";finderCropLabel("groundnut")'),'Kacang tanah');
 assert.ok(run('finderMatches("","chilli","pathogens").some(m=>m.id==="pcapsici")'),'the chilli filter reaches the Pepper study');

 // A search that matches nothing: the organism being assessed is named over the evidence.
 run('lang="zh";page="fungicides";fungicideMode="pathogen";pathogenFinder.crop="";selectEfficacyPathogen("phytophthora");pathogenFinder.query="zzz";render()');
 assert.equal(run('finderMatches().length'),0,'the search matches nothing');
 assert.match(el('#main').innerHTML,/搜索没有匹配的生物。[\s\S]{0,80}仍在评估：/,'the evidence card repeats the organism');
 run('lang="en";render()');
 assert.match(el('#main').innerHTML,/<div class="finder-echo"><b>No organism matched your search.<\/b> Still assessing:/);
 run('pathogenFinder.query="";render()');
 assert.doesNotMatch(el('#main').innerHTML,/finder-echo/,'and it goes when the search is cleared');
 run('page="biocontrol";bioInit("rhizoctonia");bioState.search="zzz";render()');
 assert.match(el('#main').innerHTML,/<div class="finder-echo"><b>No pathogen matched your search.<\/b> Still assessing:/,'the biological control screen does the same');
 // The name has to arrive through the search's own refresh, not only a full render.
 run('bioState.search="";render();bioState.search="zzz";bioSearchRefresh()');
 assert.match(el('#bio-results').innerHTML,/<div class="finder-echo"><b>No pathogen matched your search.<\/b> Still assessing:/,'the search refresh brings the name with it');
 run('bioState.search="";bioSearchRefresh()');
 assert.doesNotMatch(el('#bio-results').innerHTML,/finder-echo/,'and clearing the search takes it away');
 run('page="fungicides";fungicideMode="pathogen";selectEfficacyPathogen("rhizoctonia");render();pathogenFinder.query="zzz";refreshPathogenFinder()');
 assert.match(el('#moa-dependent').innerHTML,/<div class="finder-echo"><b>No organism matched your search.<\/b> Still assessing:/,'the fungicide search refresh does too');
 run('pathogenFinder.query="";refreshPathogenFinder()');
 assert.doesNotMatch(el('#moa-dependent').innerHTML,/finder-echo/);
 run('render()');
 console.log('PASS: the other context is named by crop or disease, the Thai counts are right in 3 languages, one crop is one entry, and a failed search keeps the name over the evidence.');
}
// v3.6.70: the four examples from the third outside review, read off the screen itself.
{
 const listRow=name=>{const html=run('evidenceDirectoryHTML(profileById(moaPathogen))');
  const part=html.split('<button class="eff-candidate').find(x=>x.includes('data-eff-ingredient="'+name+'"'));
  return part?[...part.matchAll(/<span class="eff-badge [^"]*">([^<]*)<\/span>/g)].map(x=>x[1]):null;};
 // 1. A crop the reader filtered for that has no study of its own takes no verdict from another crop.
 run('lang="en";page="fungicides";fungicideMode="pathogen";pathogenFinder.query="";pathogenFinder.scope="pathogens";pathogenFinder.crop="vegetables";rotationState.pathogen="";rotationState.syncedCrop=null;selectEfficacyPathogen("rhizoctonia");setEvidenceIngredient("Azoxystrobin");render()');
 assert.equal(run('filterCropUnstudied(profileById("rhizoctonia"))'),'vegetables','this organism is listed on vegetables but has no vegetable study');
 assert.match(el('#main').innerHTML,/Not assessed/,'so the verdict is not assessed');
 assert.match(el('#main').innerHTML,/no study of this ingredient against this organism is recorded for that crop/);
 assert.deepEqual(listRow('Azoxystrobin'),['Not assessed'],'and the list says the same');
 assert.match(el('#main').innerHTML,/The observations below come from: Rice · sheath blight/,'the other crops are named');
 assert.match(el('#main').innerHTML,/No ingredient here is recorded for Vegetables\. Every candidate below comes from Rice · sheath blight/,'and the rotation section says whose crop its candidates are');
 assert.match(el('#main').innerHTML,/The counts below are for Rice · sheath blight\./,'so its counts cannot be read as the chosen crop\u2019s');
 assert.match(el('#main').innerHTML,/This comparison is about Rice · sheath blight\./);

 // 2. The field / plant filter keeps only what the chosen crop and disease actually hold.
 run('pathogenFinder.crop="durian";rotationState.pathogen="";rotationState.syncedCrop=null;selectEfficacyPathogen("rhizoctonia");efficacyFilter="field";render()');
 assert.equal(run('rotationState.scope'),'Durian · Rhizoctonia foliar blight');
 assert.equal(listRow('Azoxystrobin'),null,'a rice field trial is not durian field evidence');
 assert.match(el('#main').innerHTML,/No record in this evidence category for Durian · Rhizoctonia foliar blight/);
 assert.match(el('#main').innerHTML,/Show every record for this organism/,'with a way back to every record');
 run('efficacyFilter="all";render()');
 assert.deepEqual(listRow('Carbendazim'),['Extension / use context'],'guidance for durian still stands');

 // 3. A study on two crops at once is reachable from either crop, and says it covered both.
 assert.deepEqual(run('JSON.stringify(scopeCropKeys("Tomato/strawberry · grey mould (mixed hosts)"))'),'["tomato","strawberry"]');
 run('pathogenFinder.crop="strawberry";rotationState.pathogen="";rotationState.syncedCrop=null;selectEfficacyPathogen("botrytis");efficacyFilter="all";render()');
 assert.equal(run('rotationState.scope'),'Tomato/strawberry · grey mould (mixed hosts)','the strawberry filter finds the shared study');
 assert.equal(run('filterCropUnstudied(profileById("botrytis"))'),'','so nothing reads as unstudied');
 assert.match(el('#main').innerHTML,/This study covered Tomato and Strawberry together. A combined result does not establish control in either crop on its own./);

 // 4. A positive verdict in the list carries the warning the card carries.
 run('lang="en";pathogenFinder.crop="";rotationState.pathogen="";rotationState.syncedCrop=null;selectEfficacyPathogen("phytophthora");rotationState.scope="Durian · root rot";setEvidenceIngredient("Metalaxyl");efficacyFilter="all";render()');
 assert.deepEqual(listRow('Metalaxyl'),['Field trial support','Resistance documented'],'the list keeps the resistance warning');
 assert.match(el('#main').innerHTML,/<span class="eff-badge-note">in another disease on this crop<\/span>/,'and says where it comes from');
 run('lang="zh";render()');
 assert.deepEqual(listRow('Metalaxyl'),['田间试验支持','已报道抗药性'],'in 中文 too');
 run('lang="en";pathogenFinder.crop="";efficacyFilter="all";rotationState.pathogen="";rotationState.syncedCrop=null;selectEfficacyPathogen("rhizoctonia");render()');
 console.log('PASS: an unstudied crop takes no verdict, the filters follow the chosen crop, a two-crop study is reachable from both, and a warning never drops out of the list.');
}
// v3.6.71: the three things found on the Botrytis screen.
{
 // 1. All four records of the 2015 Greek survey name the hosts their study context names.
 run('lang="en";page="fungicides";fungicideMode="pathogen";pathogenFinder.query="";pathogenFinder.crop="";rotationState.pathogen="";rotationState.syncedCrop=null;selectEfficacyPathogen("botrytis")');
 const greek=run('JSON.stringify([...new Set(efficacyRows.filter(r=>r.source==="botrytis15").map(r=>r.context))])');
 assert.equal(greek,'["Tomato and strawberry · Greece · isolate survey"]','one heading for the whole survey');
 assert.equal(run('efficacyRows.filter(r=>r.source==="botrytis15").length'),4);
 run('lang="zh"');
 assert.equal(run('trText("Tomato and strawberry · Greece · isolate survey")'),'番茄与草莓 · 希腊 · 菌株调查');
 run('lang="ms"');
 assert.equal(run('trText("Tomato and strawberry · Greece · isolate survey")'),'Tomato dan strawberi · Greece · tinjauan pencilan');

 // 2. Same crop and same disease, another study: not "another disease".
 run('lang="en";setEvidenceIngredient("Boscalid");rotationState.pathogen="";rotationState.syncedCrop=null;initRotation(profileById("botrytis"));rotationState.scope="Tomato · grey mould";render()');
 assert.equal(run('scopeDiseaseKey("Tomato · grey mould (detached leaves)")'),'grey mould','a bracketed qualifier is not a different disease');
 assert.equal(run('otherContextWords("Tomato · grey mould",pairState(profileById("botrytis"),ingredientEntry("Boscalid")).rows.filter(r=>studyScope(r)!=="Tomato · grey mould"))'),'study');
 assert.match(el('#main').innerHTML,/<span class="eff-badge-note">in another study of this crop and disease<\/span>/);
 assert.match(el('#main').innerHTML,/The observations below are from another study of the same crop and disease/);
 assert.match(el('#main').innerHTML,/The other records are from another study of the same crop and disease, under its own conditions/,'the study banner says it too');
 assert.doesNotMatch(el('#main').innerHTML,/in another disease on this crop/);
 assert.doesNotMatch(el('#main').innerHTML,/Results from other crops do not establish effectiveness here/,'and never calls the same crop another crop');
 run('lang="zh";render()');
 assert.match(el('#main').innerHTML,/来自该作物该病害的其他研究/);
 run('lang="en";rotationState.scope="Tomato/strawberry · grey mould (mixed hosts)";render()');
 assert.match(el('#main').innerHTML,/This study covered Tomato and Strawberry together/,'the two-crop note still stands');

 // 3. A search result row is in the reader's language, crop filter or not.
 const rowLabel=(id,crop,language)=>{run(`lang="${language}";pathogenFinder.query="";pathogenFinder.crop="${crop}";pathogenFinder.scope="pathogens"`);
  const html=run(`finderResultsHTML(profileById("${id}"),finderMatches())`);
  const part=html.split('<button type="button" class="finder-result').find(x=>x.includes('data-finder-profile="'+id+'"'));
  return part?(part.match(/<small>([^<]*)<\/small>/)||[,''])[1].split(' · ')[0]:'';};
 assert.equal(rowLabel('botrytis','strawberry','en'),'Gray mold');
 assert.equal(rowLabel('botrytis','strawberry','zh'),'灰霉病','the fallback label follows the language');
 assert.equal(rowLabel('botrytis','strawberry','ms'),'Kulapuk kelabu');
 assert.equal(rowLabel('botrytis','tomato','zh'),'灰霉病','and the condition title still wins where there is one');
 assert.equal(rowLabel('rhizoctonia','vegetables','zh'),'纹枯病／榴莲叶枯病／猝倒病','and a crop with no condition of its own too');
 run('lang="en";pathogenFinder.crop="";pathogenFinder.query="";rotationState.pathogen="";rotationState.syncedCrop=null;selectEfficacyPathogen("rhizoctonia");render()');
 console.log('PASS: one heading for the 2015 Greek survey, "another study" where the disease is the same, and result rows in the reader\'s language.');
}

/* No words are painted inside the three pictures a reader studies: the microscope field, the
   3D model and the mechanism cell. Words on a canvas cover the drawing, ignore the Aa setting
   and are invisible to a screen reader, so each picture's words are page text under it. */
{
 const painted=[];
 const recorder=new Proxy({measureText:()=>({width:60}),createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),fillText(text){painted.push(String(text))},strokeText(text){painted.push(String(text))}},{get:(o,k)=>k in o?o[k]:(typeof o[k]==="function"?o[k]:()=>{})});
 const fakeCanvas=(w,h)=>({width:w,height:h,dataset:{},getContext:()=>recorder,getBoundingClientRect:()=>({width:w,height:h}),closest:()=>null,parentNode:{querySelector:()=>null},setAttribute(){},style:{}});
 run('lang="zh"');
 for(const id of ['bacillus','rhizoctonia','botrytis','prsv']){
  painted.length=0;
  run(`globalThis.__cv=${JSON.stringify(null)}`);
  c.__canvas=fakeCanvas(800,560);
  vm.runInContext(`paintMicro(globalThis.__canvas,profileById(${JSON.stringify(id)}),2.1,80,"natural",true)`,c);
  assert.deepEqual(painted,[],'the microscope field paints no words for '+id);
  painted.length=0;
  vm.runInContext(`drawModel(globalThis.__canvas,profileById(${JSON.stringify(id)}),{yaw:35,pitch:-15,zoom:1,labels:true})`,c);
  assert.deepEqual(painted,[],'the 3D model paints no words for '+id);
 }
 run('lang="en";page="microscope";selected="prsv";microscopyMode="compare";render()');
 assert.match(el('#main').innerHTML,/Conceptual virion, not an optical specimen/,'a virus picture says what it is under it');
 const visible=el('#main').innerHTML.replace(/aria-label="[^"]*"/g,'');
 assert.equal((visible.match(/not visible in a conventional light microscope/gi)||[]).length,1,'and the warning stands once on the screen');
 painted.length=0;
 c.__canvas=fakeCanvas(800,520);
 run('moaCode="11"');
 vm.runInContext('(function(){const real=$;try{globalThis.$=sel=>sel==="#moa-canvas"?globalThis.__canvas:real(sel);drawMoa(0)}finally{globalThis.$=real}})()',c);
 assert.deepEqual(painted,[],'the mechanism cell paints no words');

 /* The same words are still on the page, under the picture. */
 run('lang="zh";page="microscope";selected="bacillus";microscopyMode="compare";zoom=2.1;render()');
 const screen=el('#main').innerHTML;
 assert.match(screen,/<span class="micro-zoom" data-scope-zoom>2\.1× 相对缩放<\/span>/,'the zoom is read out under the field');
 assert.match(screen,/光学视野示意 — 非真实显微照片或鉴定工具。/);
 assert.match(screen,/<p class="micro-model-labels" data-model-labels><span>代表性结构示意 · 非比例图<\/span><\/p>/,'and the model says what kind of picture it is');
 assert.doesNotMatch(screen,/模拟光学视图与三维教学模型/,'the shared caption no longer repeats it');
 run('zoom=1;microscopyMode="optical";lang="en";render()');
 assert.match(el('#main').innerHTML,/<span class="micro-zoom" data-scope-zoom>1\.0× relative zoom<\/span>/);
 console.log('PASS: no words are painted on the microscope field, the 3D model or the mechanism cell, and each picture carries them underneath.');
}

/* The field is always sharp, so nothing on the microscope screen or in a profile's fold
   offers a focus control, and no line stands under the screen's title. */
{
 run('lang="en";page="microscope";selected="bacillus";microscopyMode="optical";render()');
 const screen=el('#main').innerHTML;
 assert.doesNotMatch(screen,/id="focus"/,'no focus slider on the microscope screen');
 assert.doesNotMatch(screen,/>Focus</,'and no focus label');
 assert.doesNotMatch(screen,/Choose one microorganism and switch/,'no sentence under the title');
 assert.match(screen,/<div class="intro"><h1>[^<]*<\/h1><\/div>/,'the title stands on its own');
 assert.match(screen,/id="zoom"/,'the zoom slider stays');
 run('microscopyMode="compare";render()');
 assert.doesNotMatch(el('#main').innerHTML,/id="focus"/,'nor in the side by side controls');
 run('selected="bbtv";render()');
 assert.doesNotMatch(el('#main').innerHTML,/Optical zoom, focus and staining/,'the virus note no longer names a focus control');
 assert.match(el('#main').innerHTML,/Optical zoom and staining controls are intentionally unavailable/);
 const fold=run('microFoldHTML("bacillus")');
 assert.doesNotMatch(fold,/data-fold-view="focus"/,'nor in the fold inside a profile');
 assert.match(fold,/data-fold-view="zoom"/);
 console.log('PASS: the focus control is gone from every microscope view and the screen title stands alone.');
}

/* The sidebar is styled by its own id, never as the bare <aside> element. Three notes in the
   app are written as <aside> — the beneficial-microbe warning, the crop field note and the
   related mixture note — and the sidebar's rules gave the warning a full screen of height, a
   squashed icon and the sidebar's z-index, while phone-nav.css hid the other two outright. */
{
 const path=require("path"),root=path.join(__dirname,"..");
 const sheets=fs.readdirSync(root).filter(f=>f.endsWith(".css"));
 assert.ok(sheets.length>=6,"the stylesheets are read");
 const loose=[];
 for(const sheet of sheets){
  const css=fs.readFileSync(path.join(root,sheet),"utf8").replace(/\/\*[\s\S]*?\*\//g,"");
  for(const block of css.split("}")){
   const selector=block.split("{")[0];
   if(!selector||block.indexOf("{")<0)continue;
   for(const one of selector.split(",")){
    /* aside.note or aside[data-x] is about one kind of box; a bare aside is about all of them. */
    if(/(^|[\s>+~])aside(?![\w.#:[-])/.test(one.trim()))loose.push(sheet+": "+one.trim().slice(0,60));
   }
  }
 }
 assert.deepEqual(loose,[],"a stylesheet styles the bare <aside> element");
 const sidebar=fs.readFileSync(path.join(root,"style.css"),"utf8");
 assert.match(sidebar,/#sidebar\{background:var\(--side\)/,"the sidebar is styled by its id");
 assert.match(fs.readFileSync(path.join(root,"phone-nav.css"),"utf8"),/#sidebar \{ display: none; \}/,"and hidden by its id on a phone");
 assert.match(fs.readFileSync(path.join(root,"index.html"),"utf8"),/<aside id="sidebar"/,"the sidebar carries that id");
 console.log("PASS: only the sidebar itself wears the sidebar's styling, so the notes written as <aside> keep their own shape.");
}
