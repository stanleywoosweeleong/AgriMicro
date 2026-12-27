/* AgriMicro v3.3. A comparison of documented candidates, never an automatic spray plan.
   Context keys are explicitly assigned to observations; no crop inference from organism names. */
Object.assign(refs,{
 fracrotation:["FRAC · Resistance management by common name","https://www.frac.info/fungicide-resistance-management/by-fungicide-common-name/","Same-group cross-resistance and guidance"],
 fraccaa:["FRAC · CAA working group (FRAC 40)","https://www.frac.info/frac-teams/working-groups/caa-fungicides/","Cross-resistance and crop-specific guidance"],
 blacklegau:["PotatoLink · Blackleg factsheet (Dickeya and Pectobacterium)","https://static1.squarespace.com/static/6046dbe313fcb01afb282298/t/63926c7ceb53b41b34973543/1670540421800/PotatoLink_Factsheet%2BBlackleg-2.pdf","Australian industry extension"],
 dickeya23:["Field use of protective bacteriophages against pectinolytic bacteria of potato (2023)","https://doi.org/10.3390/microorganisms11030620","Experimental phage research"],
 dickeya24:["Potential of Limestonevirus bacteriophages against D. solani (2024)","https://doi.org/10.3390/agriculture14030497","Greenhouse and field research · Czech Republic"],
 virusuc:["UC IPM · Viruses and viroid diseases","https://ipm.ucanr.edu/agriculture/floriculture-and-ornamental-nurseries/viruses-and-viroid-diseases/","Prevention and hygiene"],
 tomspeck:["UC IPM · Tomato bacterial speck","https://ipm.ucanr.edu/agriculture/tomato/bacterial-speck/","Extension · California"],
 tomspot:["UC IPM · Tomato bacterial spot","https://ipm.ucanr.edu/agriculture/tomato/bacterial-spot/","Extension · California"],
 cankerph13:["Montiel et al. (2013) · Phosphonate and durian patch canker in the Philippines","https://www.aciar.gov.au/sites/default/files/legacy/pr139.pdf#page=52","Field research · Davao, Philippines"],
 cankervn04:["Drenth & Guest (eds., 2004) · Diversity and management of Phytophthora in Southeast Asia, chapter 8.5","https://www.aciar.gov.au/sites/default/files/legacy/node/598/mn114-part3.pdf","Field research · Vietnam"],
 agrifoslabel:["APVMA · Agri-Fos Supa 400 active constituent specification","https://www.apvma.gov.au/sites/default/files/gazette_no_22_tuesday_1_november_2022.pdf","Australian formulation reference, not Malaysian registration"],
 riceblight18:["In vitro and field efficacy of fungicides against sheath blight of rice (2018)","https://pubmed.ncbi.nlm.nih.gov/30088099/","Field research · India"],
 riceblight07dmi:["Efficacy of tebuconazole against R. solani, rice sheath blight (2007)","https://indianjournals.com/article/ijpp1-36-1-021","Laboratory and field research · India"],
 riceblight12:["Baseline sensitivity and efficacy of thifluzamide in Rhizoctonia solani (2012)","https://doi.org/10.1111/j.1744-7348.2012.00569.x","Field trials · China"],
 rhizobio13:["Integration of biological and chemical control of rice sheath blight (2013)","https://pubmed.ncbi.nlm.nih.gov/23653261/","Greenhouse compatibility study"],
 rhizobio04:["Biological control of rice sheath blight by Trichoderma harzianum (2004)","https://epubs.icar.org.in/index.php/IPPJ/article/view/17434","Glasshouse and field research"],
 rhizobio15:["Biological control activities of rice-associated Bacillus strains (2015)","https://pmc.ncbi.nlm.nih.gov/articles/PMC4713167/","Field study, variable year-to-year response"]
});
// Existing exact ingredient catalog is expanded without inferring other members' activity.
fungicideGroups.find(g=>g.code==="7").ingredients += ", Thifluzamide";
fungicideGroups.find(g=>g.code==="P07").ingredients += ", Potassium phosphonate";
fungicideGroups.push({code:"20",name:"Phenylureas",ingredients:"Pencycuron",target:"Cell division (target not fully established)",targetType:"division",scope:"Fungus",effect:["Interferes with fungal growth and cell division in susceptible targets.","Mengganggu pertumbuhan dan pembahagian sel kulat.","干扰敏感真菌生长与细胞分裂。"],limit:"Not a general Rhizoctonia cure; evidence is crop-, disease- and isolate-dependent.",refs:["fraclist24"]});
E("phytophthora","Potassium phosphonate","field","cankerph13","Durian patch canker · Davao, Philippines · orchard experiment","Phosphonate treatments reduced canker progression relative to the untreated trees; the trial evaluated Agri-Fos phosphonate. This is canker evidence, not a root-rot application recommendation.");
for(const ai of ["Thifluzamide","Pencycuron","Validamycin A"])E("rhizoctonia",ai,"field","riceblight18","Rice sheath blight · India · field trial","The single-active treatment reduced sheath blight in the reported comparison. The trial also tested mixtures; their effects are not attributed to individual components.");
for(const ai of ["Tebuconazole","Propiconazole","Hexaconazole"])E("rhizoctonia",ai,"field","riceblight07dmi","Rice sheath blight · India · field trial","A field study found tebuconazole effective and comparable to propiconazole and hexaconazole under its conditions.");
E("rhizoctonia","Thifluzamide","field","riceblight12","Rice sheath blight · China · 2010–2011 field trials","The study reported disease control in field trials and differing performance among tested fungicides.");
E("rhizoctonia","Validamycin A","resistance","riceblight12","Rice sheath blight · China · study background","The authors report earlier resistance to jinggangmycin (validamycin). Historical warning; local sensitivity is not established.");
E("xspot","Copper hydroxide","guidance","tomspot","Tomato bacterial spot · California extension","Copper is a contact bactericide protectant with partial control; it does not cure established infection. Historical regional guidance, not Malaysia product approval.");
E("xspot","Copper hydroxide","limited","tomspot","Tomato bacterial spot · California extension","Copper resistance has been reported. A copper combination in guidance is not evidence that its other component works alone.");
E("pvsyr","Copper hydroxide","guidance","tomspeck","Tomato bacterial speck · California extension","Copper is listed as a protectant with partial control; copper-tolerant populations are common.");
E("pvsyr","Copper hydroxide","limited","tomspeck","Tomato bacterial speck · California extension","Reduced copper susceptibility is reported. Do not assume protection for a particular isolate.");

// Evidence contexts are hand-curated by pathogen and source, not extracted using keyword matching.
// Canker monograph is supporting disease context; primary field study is the species-specific observation.
const studyScopes={
 phytophthora:{durianroot26:"Durian · root rot",durianres23:"Durian · rot (site unspecified)",durianres25:"Durian · fruit / stem / branch rot",durianmetal93:"Durian · root rot",durianres21:"Durian · rot (site unspecified)",papayaroot08:"Papaya · root rot",cankerph13:"Durian · patch / stem canker",cankervn04:"Durian · patch / stem canker"},
 pyricularia:{riceblast81:"Rice · blast",riceblast17:"Rice · blast"},
 rhizoctonia:{riceblight07:"Rice · sheath blight",riceval83:"Rice · sheath blight",riceblight18:"Rice · sheath blight",riceblight07dmi:"Rice · sheath blight",riceblight12:"Rice · sheath blight"},
 pcapsici:{pepper15:"Pepper · Phytophthora blight",pepperres01:"Pepper · Phytophthora blight"},
 pnicotianae:{pineapple25:"Pineapple · heart rot"},
 sigatoka:{sigatoka18:"Banana · black Sigatoka",fracbanana24:"Banana · black Sigatoka"},
 ganoderma:{ganocontrol13:"Oil palm · basal stem rot"},
 pinfest:{lateblightuc:"Tomato · late blight",cyazo02:"Tomato · late blight"},
 pseudoper:{cyazo02:"Cucumber · downy mildew"},
 podos:{powderyuc:"Cucurbits · powdery mildew"},
 botrytis:{botrytis15:"Tomato/strawberry · grey mould (mixed hosts)",botrytis16:"Tomato · grey mould (detached leaves)",botrytis22:"Tomato · grey mould"},
 alternaria:{altqoi08:"Potato · early blight",altsdhi13:"Potato · early blight",altbos21:"Potato · early blight"},
 sclerot:{sclero16:"Dry bean · white mould",sclero18:"Rapeseed · stem rot"},
 cnymphaeae:{cnym22:"Peach · anthracnose",cnym20:"Apple · anthracnose"},
 xspot:{tomspot:"Tomato · bacterial spot (complex)"},
 pvsyr:{tomspeck:"Tomato · bacterial speck"}
};
const studyScope=r=>studyScopes[r.pathogen]?.[r.source]||"Unclassified study context";
const rotationState={pathogen:"",scope:"",first:"",second:"",syncedCrop:null};
/* A study context is written "Crop · disease", so its crop is the part before the dot. One
   study can cover more than one crop, written "Tomato/strawberry": each crop named there can
   be filtered for, and the card says the study covered them together. */
function scopeCropKeys(scope){return [...new Set(String(scope).split(" · ")[0].split("/").map(part=>finderCropKey(part.trim())).filter(Boolean))];}
function scopeCropKey(scope){return scopeCropKeys(scope)[0]||"";}
/* The crop filter above and the study context inside the card ask the same question, so the
   filter opens the matching context where the organism has one. Where it has none, the context
   is left alone and the card says plainly that the chosen crop has no record. A context the
   reader picks by hand then stands until they change the filter again. */
function filterCropScope(m){
 const crop=typeof pathogenFinder==="object"?pathogenFinder.crop:"";
 if(!crop)return "";
 const matches=rotationContexts(m).filter(s=>scopeCropKeys(s).includes(crop));
 if(matches.length<2)return matches[0]||"";
 /* Where one crop has several diseases on record, open the one that holds a record for the
    ingredient being read, so the reader lands on something rather than on an empty context. */
 const a=typeof ingredientEntry==="function"?ingredientEntry(efficacyIngredient):null;
 return (a&&matches.find(s=>evidenceFor(m.id,a.name).some(r=>studyScope(r)===s)))||matches[0];
}
function filterCropUnstudied(m){
 const crop=typeof pathogenFinder==="object"?pathogenFinder.crop:"";
 return Boolean(crop)&&rotationContexts(m).length&&!filterCropScope(m)?crop:"";
}
function rotationContexts(m){return [...new Set(efficacyRows.filter(r=>r.pathogen===m.id).map(studyScope))].sort();}
function scopedCandidates(m,scope){
 return ingredientCatalog().map(a=>{
   const all=pairState(m,a), rows=all.rows.filter(r=>studyScope(r)===scope);
   const has=k=>rows.some(r=>r.kind===k);
   const support=has("field")?"field":has("plant")?"plant":has("lab")?"lab":has("guidance")?"guidance":"";
   // Any resistance or limitation elsewhere for the exact species is surfaced conservatively.
   const caution=all.rows.some(r=>["limited","resistance"].includes(r.kind));
   return {a,rows,all,support,caution};
 }).filter(x=>x.rows.length);
}
function initRotation(m){
 const scopes=rotationContexts(m);
 if(rotationState.pathogen!==m.id){rotationState.pathogen=m.id;rotationState.scope="";rotationState.first="";rotationState.second="";rotationState.syncedCrop=null;}
 const crop=typeof pathogenFinder==="object"?pathogenFinder.crop:"";
 if(rotationState.syncedCrop!==crop){
  rotationState.syncedCrop=crop;
  const wanted=filterCropScope(m);
  if(wanted&&wanted!==rotationState.scope){rotationState.scope=wanted;rotationState.first="";rotationState.second="";}
 }
 if(!scopes.includes(rotationState.scope)){
  // More documented choices first; alphabetic tie-break. Not an efficacy ranking.
  rotationState.scope=scopes.slice().sort((a,b)=>scopedCandidates(m,b).filter(x=>x.support&&!x.caution).length-scopedCandidates(m,a).filter(x=>x.support&&!x.caution).length||a.localeCompare(b))[0]||"";
  rotationState.first="";rotationState.second="";
 }
}
function compareRotation(m,scope,first,second){
 // Names are matched case-insensitively so a saved or shared ingredient name still resolves.
 const eq=(x,n)=>x.a.name.toLowerCase()===String(n).toLowerCase();
 const options=scopedCandidates(m,scope), a=options.find(x=>eq(x,first)),b=options.find(x=>eq(x,second));
 if(!a||!b)return {kind:"incomplete"};
 if(a.a.group.code===b.a.group.code)return {kind:"same",a,b};
 if(!a.support||!b.support||a.caution||b.caution)return {kind:"caution",a,b};
 if(a.support==="guidance"||b.support==="guidance")return {kind:"guidance",a,b};
 if(a.support!=="field"||b.support!=="field")return {kind:"research",a,b};
 return {kind:"field",a,b};
}
function rotationManagement(m){
 let info=[];
 if(["dsolani","pectoa","pecto"].includes(m.id))info=[
   ["Clean seed and sanitation","Use certified/tested planting material, prevent cross-contamination of equipment, manage wet conditions and avoid tuber injury. Seek local diagnostic advice.","blacklegau"],
   ...(m.id==="dsolani"?[["Bacteriophages · experimental","Specific phages reduced disease in greenhouse and field research; this is a research pathway, not an available or approved farmer product.","dickeya24"],["No established chemical cure","D. solani belongs to the bacterial blackleg/soft rot complex. Published research describes no effective chemical cure; avoid assuming a copper or antifungal product will work on an internally infected tuber.","dickeya23"]]:[])
 ];
 else if(m.type==="Virus")info=[["Disease prevention","Use virus-tested stock or resistant cultivars when available; check how this virus spreads, maintain hygiene and consult crop-specific vector or sanitation guidance. Fungicides cannot cure a virus-infected plant.","virusuc"]];
 else if(m.id==="rhizoctonia")info=[
 ["Biological control research · Trichoderma harzianum","Rice sheath blight suppression was observed with strain- and delivery-dependent results in glasshouse and field experiments.","rhizobio04"],
 ["Biological control research · Bacillus strains","Rice-associated strains suppressed sheath blight in a field study, but efficacy was weaker in a repeat year. Strain identity and storage matter.","rhizobio15"],
 ["Compatibility needs testing","A greenhouse study investigated particular Streptomyces and Bacillus strains with chemical fungicides. It does not prove that other products can be mixed or used together.","rhizobio13"]
 ];
 else if(m.id==="pvsyr"||m.id==="xspot")info=[["Bacterial disease management","Use disease-free planting materials, avoid spreading contaminated water or equipment, and use crop-specific preventive guidance. Copper is partial protection, not a systemic cure.",""+(m.id==="pvsyr"?"tomspeck":"tomspot")]];
 else if(m.id==="phytophthora")info=[["Integrated orchard management","Improve drainage and hygiene, manage disease inoculum and confirm which tissue is diseased. Historical field results on canker do not establish control of every form of rot.","cankerph13"]];
 else if(pathogenCautions[m.id])info=[["Disease-specific guidance",pathogenCautions[m.id].text,pathogenCautions[m.id].source]];
 else if(m.type==="Bacterium")info=[["Bacterial disease, not a fungal target","No exact supported chemical rotation is curated here. Confirm the diagnosis and consult crop-specific local guidance on disease prevention, clean planting material and any approved bactericide. Do not use copper or antibiotics by default.",""]];
 else if(m.role==="Beneficial"||m.role==="Variable")info=[["Non-target organism","Avoid choosing a pesticide just to inhibit a beneficial or variable-role microbe. Confirm the actual disease-causing organism and the impact on beneficial microbes.",""]];
 else info=[["Integrated disease management","When evidence is missing or limited, confirm the crop and diagnosis, and seek local disease management advice before applying chemicals. Use appropriate cultural measures to reduce disease pressure.",""]];
 return '<div class="rotation-management"><h3>'+t("Other management options","Pilihan pengurusan lain","其他病害管理方法")+'</h3>'+info.map(([title,body,source])=>'<article><b>'+esc(trText(title))+'</b><p>'+esc(trText(body))+'</p>'+(source?evidenceSource({source}):'')+'</article>').join('')+'</div>';
}
function rotationOptionHTML(x){return '<option value="'+esc(x.a.name)+'">'+esc(x.a.name)+' · FRAC '+esc(x.a.group.code)+' · '+esc(evidenceLabel(x.caution?"mixed":x.support||"limited"))+'</option>';}
function rotationComparisonHTML(m,options){
 if(options.length<2||m.type==="Bacterium"||m.type==="Virus")return '<div class="rotation-empty"><b>'+t("No supported chemical rotation to compare in this context.","Tiada giliran kimia disokong untuk dibandingkan.","该情境下无受支持的化学轮换可比较。")+'</b><p>'+t("Do not rotate to a mismatched, untested or resistant ingredient simply to change its FRAC code.","Jangan pilih perawis tidak sepadan, belum diuji atau rintang semata-mata untuk tukar kod FRAC.","不要仅为改变 FRAC 编号而轮换不匹配、未经验证或有抗性的成分。")+'</p></div>';
 const result=compareRotation(m,rotationState.scope,rotationState.first,rotationState.second);
 const msg={
 incomplete:[t("Choose two ingredients from the same study context.","Pilih dua perawis dalam konteks kajian sama.","请选择同一研究情境中的两个成分。"),"neutral"],
 same:[t("Same FRAC group — not a resistance-management alternation. Cross-resistance may occur even when the ingredients differ.","Kumpulan FRAC sama — bukan giliran pengurusan kerintangan. Rintangan silang boleh berlaku.","同一 FRAC 组——不是抗药性管理轮换。不同成分也可能交互抗药。"),"negative"],
 caution:[t("Different FRAC groups, but at least one has a resistance or limited-activity warning. Do not treat this as a suitable rotation.","Kumpulan berbeza tetapi sekurang-kurangnya satu ada amaran kerintangan atau aktiviti terhad.","FRAC 组不同，但至少一个存在抗药性或活性局限警告；不可视为合适轮换。"),"caution"],
 guidance:[t("At least one ingredient is supported by guidance only, not a measured efficacy trial in this context. This is not an evidence-supported rotation.","Sekurang-kurangnya satu perawis hanya disebut dalam panduan, bukan ujian keberkesanan terukur. Ini bukan giliran disokong bukti.","至少一个成分仅有指导资料，并非该情境的实测防效试验；不能视为有证据支持的轮换。"),"caution"],
 research:[t("Different FRAC groups — research comparison only. At least one lacks field-trial support in this crop/disease context. This is not a spray program.","Kumpulan FRAC berbeza — perbandingan penyelidikan sahaja. Bukti ladang belum lengkap.","不同 FRAC 组——仅供研究比较。至少一个缺少该作物病害的田间试验支持，不是施药方案。"),"lab"],
 field:[t("Different FRAC groups with documented field activity in this crop/disease context. Potential alternation candidates for local review, NOT an approved sequence. Check sensitivity, labels, cross-resistance and crop-specific FRAC guidance.","Kumpulan FRAC berbeza dengan bukti ladang; calon untuk semakan tempatan, bukan jadual diluluskan.","不同 FRAC 组且有该作物病害的田间研究支持。仅供当地评估候选，非批准轮换方案。须核查敏感性、标签及 FRAC 指南。"),"positive"]
 }[result.kind];
 const selector=(id,val,label)=>'<label for="'+id+'">'+label+'</label><select id="'+id+'"><option value="">'+t("Choose active ingredient","Pilih perawis aktif","选择有效成分")+'</option>'+options.map(x=>rotationOptionHTML(x).replace('value="'+esc(x.a.name)+'"', 'value="'+esc(x.a.name)+'"'+(x.a.name===val?' selected':''))).join('')+'</select>';
 return '<div class="rotation-check" id="rotation-check"><h3>'+t("Compare two FRAC groups","Bandingkan dua kumpulan FRAC","比较两个 FRAC 组")+'</h3>'+(rotationState.scope?'<p class="rotation-compare-scope">'+esc(t("This comparison is about ","Perbandingan ini mengenai ","此比较针对"))+esc(studyScopeDisplay(rotationState.scope))+esc(t(".",".","。"))+'</p>':'')+'<div class="rotation-selects"><div>'+selector("rot-first",rotationState.first,t("Ingredient A","Perawis A","成分 A"))+'</div><div>'+selector("rot-second",rotationState.second,t("Ingredient B","Perawis B","成分 B"))+'</div></div><p class="rotation-result '+msg[1]+'" role="status">'+esc(msg[0])+'</p></div>';
}
function rotationPanel(m,a,state){
 initRotation(m);
 const scopes=rotationContexts(m), options=scopedCandidates(m,rotationState.scope), supported=options.filter(x=>x.support&&x.support!=="guidance"&&!x.caution),guideOnly=options.filter(x=>x.support==="guidance"&&!x.caution);
 /* The rotation section answers for the same crop as the rest of the screen. Where the reader
    filtered for a crop this organism has no study on, it says so before anything else, because
    its candidates and its counts belong to whichever context is open, not to that crop. */
 const unstudied=typeof filterCropUnstudied==="function"?filterCropUnstudied(m):"";
 const contextName=rotationState.scope?studyScopeDisplay(rotationState.scope):"";
 const grouped=new Map();supported.forEach(x=>{const code=x.a.group.code;if(!grouped.has(code))grouped.set(code,[]);grouped.get(code).push(x)});
 const cautions=options.filter(x=>!x.support||x.caution), fieldGroups=new Set(supported.filter(x=>x.support==="field").map(x=>x.a.group.code)).size;
 const groupCards=[...grouped].sort((a,b)=>a[0].localeCompare(b[0],undefined,{numeric:true})).map(([code,list])=>'<article class="rotation-group"><div class="rotation-group-title"><span class="eff-badge positive">FRAC '+esc(code)+'</span><b>'+esc(list[0].a.group.name)+'</b></div>'+list.map(x=>'<button class="rotation-option" data-eff-ingredient="'+esc(x.a.name)+'"><div><b>'+esc(x.a.name)+'</b><small>'+esc(((r)=>r.contextI18n?tr3(r.contextI18n):r.context)(x.rows.find(r=>r.kind===x.support)||x.rows[0]))+'</small></div>'+evidenceBadge(x.support)+'</button>').join('')+'</article>').join('');
 const header=["mismatch","offtarget"].includes(state.kind)?t("Find matching alternatives instead","Cari pilihan sepadan","查找匹配的替代成分"):t("Documented alternatives & rotation","Pilihan dan giliran berdasarkan bukti","有证据的替代成分与轮换");
 return '<section class="rotation-panel" id="rotation-panel"><div class="rotation-heading"><div><h2>'+header+'</h2><p>'+t("Only exact pathogen–ingredient evidence is shown. A different group does not establish efficacy.","Hanya bukti patogen–perawis tepat ditunjukkan. Kumpulan berbeza tidak membuktikan keberkesanan.","仅显示特定病原与有效成分的证据。FRAC 组不同并不证明有效。")+'</p><p class="rotation-registration">'+t("Study candidates only — Malaysian product registration has not been verified.","Calon kajian sahaja — pendaftaran Malaysia belum disahkan.","仅为研究候选——尚未核实马来西亚产品登记。")+' <a href="'+esc(refs.sismarp[1])+'" target="_blank" rel="noopener noreferrer">SISMARP ↗</a></p></div></div>'+
 (scopes.length?(unstudied?'<p class="rotation-unstudied">'+esc(t("No ingredient here is recorded for "+finderCropLabel(unstudied)+". Every candidate below comes from "+contextName+", and its result belongs to that crop and disease.","Tiada perawis di sini direkodkan bagi "+finderCropLabel(unstudied)+". Setiap calon di bawah datang daripada "+contextName+", dan keputusannya milik tanaman dan penyakit itu.","本库没有该生物在"+finderCropLabel(unstudied)+"上的成分记录。下方每个候选都来自"+contextName+"，其结果属于那个作物和病害。"))+'</p>':'')+'<label class="rotation-context-label" for="rot-context">'+t("Study crop / disease context","Konteks tanaman / penyakit","研究作物 / 病害情境")+'</label><select id="rot-context">'+scopes.map(s=>'<option value="'+esc(s)+'"'+(s===rotationState.scope?' selected':'')+'>'+esc(studyScopeDisplay(s))+'</option>').join('')+'</select>'+(contextName?'<p class="rotation-stats-scope">'+esc(t("The counts below are for ","Kiraan di bawah adalah bagi ","下列数字针对"))+esc(contextName)+esc(t(".",".","。"))+'</p>':'')+'<div class="rotation-stats"><span><b>'+supported.length+'</b> '+t("unflagged activity candidates","calon aktiviti tanpa amaran","无警示的活性候选")+'</span><span><b>'+grouped.size+'</b> '+t("FRAC groups","kumpulan FRAC","FRAC 组")+'</span><span><b>'+fieldGroups+'</b> '+t("unflagged groups with field support","kumpulan tanpa amaran dengan bukti ladang","有田间证据且无警示的组")+'</span></div>'+
 (cautions.length?'<section class="rotation-cautions" aria-label="'+t("Documented ingredients requiring caution","Perawis didokumenkan yang memerlukan perhatian","有证据但需谨慎的成分")+'"><div class="rotation-cautions-heading"><h3>'+t("Documented ingredients requiring caution","Perawis didokumenkan yang memerlukan perhatian","有证据但需谨慎的成分")+' ('+cautions.length+')</h3><p>'+t("Not excluded from the database: resistance or reduced sensitivity is documented for this pathogen. Select an ingredient to see the study evidence. Caution may come from another studied crop or disease context.","Tidak dikecualikan daripada pangkalan data: kerintangan atau kepekaan berkurang direkodkan. Pilih perawis untuk melihat bukti; amaran mungkin dari konteks lain.","并非数据库遗漏：该病原有抗药性或敏感性降低记录。请选择成分查看证据；警示可能来自其他作物或病害情境。")+'</p></div>'+cautions.map(x=>'<button class="rotation-option" data-eff-ingredient="'+esc(x.a.name)+'"><div><b>'+esc(x.a.name)+'</b><small>FRAC '+esc(x.a.group.code)+' · '+esc(((r)=>r.contextI18n?tr3(r.contextI18n):r.context)(x.rows.find(r=>r.kind===x.support)||x.rows[0]))+'</small></div><div class="rotation-caution-badges">'+(x.support?evidenceBadge(x.support):'')+evidenceBadge(x.all.kind)+'</div></button>').join('')+'</section>':'')+
 (guideOnly.length?'<section class="rotation-cautions"><div class="rotation-cautions-heading"><h3>'+t("Guidance only — not measured efficacy","Panduan sahaja — bukan keberkesanan terukur","仅指导资料——非实测防效")+'</h3><p>'+t("Historical crop guides are useful context, but not replicated trial evidence or proof of current registration.","Panduan tanaman terdahulu ialah konteks, bukan bukti ujian berulang atau pendaftaran semasa.","历史作物指南可供参考，但并非重复试验证据或现行登记证明。")+'</p></div>'+guideOnly.map(x=>'<button class="rotation-option" data-eff-ingredient="'+esc(x.a.name)+'"><div><b>'+esc(x.a.name)+'</b><small>FRAC '+esc(x.a.group.code)+'</small></div>'+evidenceBadge("guidance")+'</button>').join("")+'</section>':'')+
 (groupCards?'<div class="rotation-grid">'+groupCards+'</div>':'<div class="rotation-empty">'+t("No unflagged activity candidate in this context. Review the evidence and disease management alternatives instead.","Tiada calon aktiviti tanpa amaran dalam konteks ini.","该情境下无未标记风险的活性候选，请查看证据与其他管理方法。")+'</div>')+rotationComparisonHTML(m,options):
 '<div class="rotation-empty"><b>'+t("No evidence-supported fungicide match in this register.","Tiada padanan fungisid yang disokong dalam daftar ini.","本库暂无证据支持的杀菌剂匹配。")+'</b><p>'+t("Do not substitute an arbitrary fungicide; confirm the cause and use the management options below.","Jangan menggantikan fungisid secara rawak; sahkan punca dan semak pilihan di bawah.","不要随意更换杀菌剂；确认病因并查看下方管理方法。")+'</p></div>')+
 rotationManagement(m)+'<p class="rotation-rule">'+t("Same code = same resistance-management group (including different brands). Different codes do not guarantee absence of cross-resistance. Rotation can delay, not eliminate, resistance; check current labels, approved crop/disease, application limits and FRAC guidance. No doses, intervals, tank mixes or registration are inferred.","Kod sama = kumpulan kerintangan sama. Kod berbeza tidak menjamin tiada rintangan silang. Semak label, had penggunaan dan panduan FRAC. Giliran melambatkan, bukan menghapuskan kerintangan.","相同编号 = 同一抗药性管理组（包括不同品牌）。不同编号不保证无交互抗性。轮换只能延缓抗药性，须核对现行标签、使用限制及 FRAC 指南。")+' '+evidenceSource({source:"fracrotation"})+'</p></section>';
}
