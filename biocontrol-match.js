/* Pathogen-specific biological evidence, deliberately separate from generic mechanisms. */
const bioState={target:"rhizoctonia",search:"",context:"",grade:"all",outcome:"all",agent:""};
const bioStages={
 A:["A · Repeated / multi-site field","A · Ladang berulang / pelbagai lokasi","A · 多次 / 多点田间"],
 B:["B · Field study","B · Kajian ladang","B · 田间研究"],
 C:["C · Plant / tissue experiment","C · Eksperimen tumbuhan / tisu","C · 植株 / 组织试验"],
 D:["D · Laboratory experiment","D · Eksperimen makmal","D · 实验室试验"]
};
const bioOutcomes={
 support:["Activity supported","Aktiviti disokong","有活性证据","positive"],
 mixed:["Variable / mixed results","Hasil berubah / bercampur","结果有差异","caution"],
 limited:["Limited / unsuccessful","Terhad / tidak berjaya","局限 / 未成功","negative"]
};
const bioIdentities={
 named:["Named isolate","Isolat dinamakan","明确菌株"],
 isolateSet:["Tested isolate set","Set isolat dikaji","试验菌株组"],
 mixture:["Tested mixture","Campuran dikaji","试验混合物"],
 unreported:["Strain code not captured","Kod strain tidak direkodkan","未收录菌株编号"]
};
function bioFor(id){return bioRows.filter(r=>r.pathogen===id);}
function bioContexts(id){return [...new Set(bioFor(id).map(r=>r.context))].sort(finderCompare);}
function bioTargetList(q=bioState.search){
 const normalized=finderNormalize(q),terms=normalized.split(" ").filter(Boolean), exact=normalized&&microbes.find(m=>finderNormalize(m.name)===normalized), abbrev=normalized.match(/^([a-z]) ([a-z]{3,})(?: |$)/);
 return finderBase("pathogens").filter(m=>{
  if(!terms.length)return true;
  if(exact)return m.id===exact.id;
  if(abbrev){const [genus,species]=m.name.toLowerCase().split(/\s+/);if(genus?.[0]!==abbrev[1]||!species?.startsWith(abbrev[2]))return false;}
  const hay=finderSearchText(m)+" "+finderNormalize(bioContexts(m.id).join(" "));
  return terms.every(v=>hay.includes(v));
 });
}
let bioListCache={key:"",list:null},bioRenderedKey="",bioPickerKey="";
/* The same list is read several times per keystroke, so hold on to it. */
function bioCurrentList(){
 const key=bioState.search+"\u0000"+lang;
 if(bioListCache.key!==key||!bioListCache.list)bioListCache={key,list:bioTargetList()};
 return bioListCache.list;
}
/* One match left: assess it. Several, with the assessed one filtered out: the reader chooses,
   and nothing is assessed until then. No match: the search says nothing, so the choice stands. */
function bioAutoSelect(found=bioCurrentList()){
 if(!bioState.search.trim()||found.length!==1||found[0].id===bioState.target)return false;
 const search=bioState.search;
 bioInit(found[0].id);
 bioState.search=search;
 return true;
}
function bioPendingChoice(found){
 if(!bioState.search.trim())return false;
 const list=found||bioCurrentList();
 return list.length>1&&!list.some(m=>m.id===bioState.target);
}
function bioDependentKey(){return bioPendingChoice()?"pending":bioState.target;}
/* The A–Z list also changes when the matches do, even if the assessed pathogen does not. */
function bioListKey(){return bioDependentKey()+"\u0000"+bioCurrentList().map(m=>m.id).join(",");}
function bioPendingPanelHTML(){
 const n=bioCurrentList().length;
 return '<section class="card finder-pending"><h2>'+t("Choose which pathogen to assess","Pilih patogen untuk dinilai","选择要评估的病原")+'</h2><p>'+
 t("The search leaves "+n+" pathogens, and the one being assessed is not among them. Choose one from the pathogen list above to see its biological evidence.",
   "Carian meninggalkan "+n+" patogen, dan yang dinilai tiada dalam senarai. Pilih satu daripada senarai patogen di atas untuk melihat buktinya.",
   "搜索后还剩 "+n+" 种病原，原先评估的那一种不在其中。请在上方的病原列表中选择一项，以查看其生物防治证据。")+'</p></section>';
}
function bioTargetOptions(){
 const options=bioTargetList();
 return (!options.some(m=>m.id===bioState.target)?'<option value="" disabled selected>'+t("Choose a matching pathogen…","Pilih patogen sepadan…","选择匹配的病原…")+'</option>':"")+options.map(m=>'<option value="'+esc(m.id)+'"'+(m.id===bioState.target?' selected':'')+'>'+esc(displayOrganism(m))+' · '+bioFor(m.id).length+' '+t("records","rekod","条记录")+'</option>').join("");
}
function bioTargetFoundHTML(){
 const found=bioCurrentList(),m=profileById(bioState.target),searching=Boolean(bioState.search.trim());
 const sp=t(" "," ",""),stop=t(".",".","。");
 const count='<span>'+found.length+' / '+finderBase("pathogens").length+' '+t("pathogens · A–Z","patogen · A–Z","种病原 · A–Z")+'</span>';
 const assessed='<b>'+organismHTML(m)+'</b>'+stop;
 if(!searching)return count;
 if(!found.length)return count+'<span class="finder-current">'+t("No matching pathogen. Clear or shorten the search.","Tiada padanan. Kosongkan atau pendekkan carian.","没有匹配病原，请清除或缩短搜索。")+' '+t("Still assessing:","Masih menilai:","仍在评估：")+sp+assessed+'</span>';
 if(bioPendingChoice(found))return count+'<span class="finder-current">'+t("Choose a pathogen from the list to assess it.","Pilih patogen daripada senarai untuk menilainya.","请从列表中选择病原进行评估。")+'</span>';
 if(found.length===1&&found[0].id===m.id)return count+'<span class="finder-now">'+t("Now assessing:","Kini menilai:","现在评估：")+sp+assessed+'</span>';
 return count+'<span>'+t("Select a pathogen from the list.","Pilih patogen daripada senarai.","请从列表中选择病原。")+'</span>';
}
function bioInit(id){
 if(!profileById(id)||profileById(id).role!=="Pathogen")return;
 bioState.target=id;bioState.context="";bioState.agent="";bioState.grade="all";bioState.outcome="all";bioState.search="";
}
function bioChoose(id){
 if(!id||!profileById(id))return;
 const search=bioState.search;
 bioInit(id);bioState.search=search;
 render();$("#bio-target")?.focus?.({preventScroll:true});
}
function bioContextRows(){
 return bioFor(bioState.target).filter(r=>!bioState.context||r.context===bioState.context);
}
function bioVisibleRows(){
 const query=finderNormalize(bioState.agent);
 return bioContextRows().filter(r=>(bioState.grade==="all"||r.grade===bioState.grade)&&(bioState.outcome==="all"||r.outcome===bioState.outcome)&&(!query||query.split(" ").every(w=>finderNormalize([r.agent,r.mechanism,r.finding].join(" ")).includes(w)))).sort((a,b)=>a.grade.localeCompare(b.grade)||finderCompare(a.agent,b.agent)||finderCompare(a.id,b.id));
}
function bioMetricHTML(r){
 if(!r.metric)return "";
 const metric=r.metric,max=100;
 const label=L(metric.label);
 const chart=metric.values.map(([name,value])=>'<div class="bio-metric-item"><div><b>'+esc(L(name))+'</b><span>'+value+esc(metric.unit)+'</span></div><div class="bio-track" role="img" aria-label="'+esc(L(name)+': '+value+metric.unit)+'"><div class="'+(/untreated/i.test(name)?"bio-bar control":"bio-bar")+'" style="width:'+(value/max*100).toFixed(2)+'%"></div></div></div>').join("");
 return '<div class="bio-metric"><b>'+esc(label)+'</b>'+chart+'<small>'+t("Reported group values from the same study. Lower is better for this endpoint; bars use a 0–100 scale. No cross-study ranking.","Nilai kumpulan kajian sama; lebih rendah lebih baik. Tiada kedudukan antara kajian.","同一研究报告值；该指标越低越好。柱形从零起，不跨研究排名。")+'</small></div>';
}
function bioAgentHTML(name){
 // Italicize only the binomial, retaining strain identifiers and other labels in roman type.
 const match=name.match(/^(Bacillus (?:velezensis|subtilis|cereus))(?=\s|$)/);
 return match?'<i class="scientific-name">'+esc(match[1])+'</i>'+esc(name.slice(match[1].length)):esc(name);
}
function bioCardHTML(r){
 const [en,ms,zh,color]=bioOutcomes[r.outcome],profiles=r.profiles.map(id=>'<button class="btn ghost bio-profile" data-detail="'+esc(id)+'">'+esc(profileById(id).name)+' ↗</button>').join("");
 return '<article class="card bio-study" id="bio-study-'+esc(r.id)+'"><div class="bio-card-head"><span class="bio-grade grade-'+r.grade+'">'+esc(t(...bioStages[r.grade]))+'</span><span class="eff-badge '+color+'">'+esc(t(en,ms,zh))+'</span></div><h3>'+esc(trText(r.agent))+'</h3><p class="bio-identity">'+esc(t(...bioIdentities[r.identity]))+' · '+esc(studyScopeDisplay(r.context))+'</p><p class="bio-setting">'+esc(r.settingI18n?tr3(r.settingI18n):r.setting)+'</p><div class="bio-field"><b>'+t("Observed result","Hasil pemerhatian","观察结果")+'</b><p>'+esc(r.findingI18n?tr3(r.findingI18n):r.finding)+'</p></div><div class="bio-field"><b>'+t("Mechanism / observation","Mekanisme / pemerhatian","机制 / 观察")+'</b><p>'+esc(r.mechanismI18n?tr3(r.mechanismI18n):r.mechanism)+'</p></div>'+bioMetricHTML(r)+'<div class="bio-limit"><b>'+t("Limitations","Had","局限")+'</b><p>'+esc(r.limitI18n?tr3(r.limitI18n):r.limit)+'</p></div>'+evidenceSource({source:r.source})+(profiles?'<div class="bio-profile-links">'+profiles+'</div>':'')+'</article>';
}
function bioComparisonHTML(m){
 const selected=bioState.context, contexts=bioContexts(m.id),scope=selected||(contexts.length===1?contexts[0]:"");
 if(!scope)return '<div class="bio-comparison"><b>'+t("Compare chemical and biological evidence","Bandingkan bukti kimia dan biologi","比较化学与生物证据")+'</b><p>'+t("Select one studied crop/disease context to compare records. The biological and chemical results must not be ranked across unrelated studies.","Pilih satu konteks kajian. Jangan banding kedudukan antara kajian berlainan.","选择一个作物病害情境来比较记录；不可跨不相关研究排名。")+'</p><button class="btn secondary" data-fungicideprofile="'+esc(m.id)+'">'+t("Open fungicide finder","Buka carian fungisid","打开杀菌剂查询")+' →</button></div>';
 const chemicalScope=scope==="Tomato · bacterial spot"?"Tomato · bacterial spot (complex)":scope;
 const exactContext=rotationContexts(m).includes(chemicalScope);
 const available=scopedCandidates(m,chemicalScope),positive=available.filter(x=>x.support&&!x.caution),bio=bioFor(m.id).filter(r=>r.context===scope),field=bio.filter(r=>["A","B"].includes(r.grade)&&r.outcome==="support");
 return '<div class="bio-comparison"><h3>'+t("Compare evidence in this crop / disease","Bandingkan bukti dalam konteks tanaman / penyakit ini","比较此作物 / 病害的证据")+'</h3><p class="subtle">'+esc(studyScopeDisplay(scope))+'</p><div class="bio-compare-grid"><div><b>'+t("Biological research","Kajian biologi","生物研究")+'</b><strong>'+bio.length+'</strong><small>'+field.length+' '+t("positive field observations","pemerhatian ladang positif","条正向田间观察")+'</small></div><div><b>'+t("Chemical research","Kajian kimia","化学研究")+'</b><strong>'+positive.length+'</strong><small>'+t("unflagged documented ingredients","perawis direkodkan tanpa amaran","个无已标记警告的成分")+'</small></div></div><p>'+t("These are counts of curated evidence, not efficacy scores. Only same-study controlled comparisons can support a direct comparison. Zero means no matching record in this database, not proven ineffectiveness.","Ini bilangan bukti, bukan skor keberkesanan. Sifar bermaksud tiada rekod sepadan.","这是证据计数而非防效评分；直接比较须基于同一项对照研究。零表示库中暂无匹配记录，不等于无效。")+'</p>'+(!exactContext?'<p class="subtle">'+t("No exact chemical study context is curated here. The fungicide finder may show other crops or diseases; keep contexts separate.","Tiada konteks kajian kimia sepadan. Carian fungisid mungkin menunjukkan konteks lain.","暂无完全匹配的化学研究情境。杀菌剂查询可能显示其他作物病害，请勿混用。")+'</p>':'')+'<button class="btn secondary" data-bio-chemical="'+esc(m.id)+'" data-bio-scope="'+esc(chemicalScope)+'">'+(exactContext?t("Inspect chemical evidence","Semak bukti kimia","查看化学证据"):t("Browse chemical evidence","Lihat bukti kimia","浏览化学证据"))+' →</button></div>';
}
function bioCautionHTML(m){
 if(m.id==="tr4fusarium")return '<div class="bio-critical"><b>'+t("Biosecurity priority · TR4","Keutamaan biosekuriti · TR4","生物安全优先 · TR4")+'</b><p>'+esc(pathogenCautions.tr4fusarium.text)+' '+t("Experimental research below is not clearance, suppression approval or an eradication plan.","Kajian di bawah bukan pelan pembasmian atau kelulusan.","以下实验不代表批准的抑制或根除方案。")+'</p>'+evidenceSource({source:"tr4ippc23"})+'</div>';
 if(m.id==="ganoderma")return '<div class="bio-critical"><b>'+t("Seedlings are not mature palms","Anak benih bukan pokok matang","幼苗不等于成熟油棕")+'</b><p>'+esc(pathogenCautions.ganoderma.text)+'</p>'+evidenceSource({source:pathogenCautions.ganoderma.source})+'</div>';
 if(m.id==="dsolani")return '<div class="bio-critical"><b>'+t("Potato blackleg · experimental biology","Kaki hitam kentang · kajian eksperimen","马铃薯黑胫病 · 实验研究")+'</b><p>'+t("No established chemical cure or approved phage remedy has been verified here. Clean planting material and sanitation remain essential.","Tiada rawatan kimia atau fag diluluskan disahkan. Benih bersih dan sanitasi penting.","本库未核实有效化学治疗或批准噬菌体疗法；无病种植材料与卫生管理仍重要。")+'</p>'+evidenceSource({source:"blacklegau"})+'</div>';
 return "";
}
function bioResultsHTML(){
 const m=profileById(bioState.target),all=bioContextRows(),visible=bioVisibleRows();
 const field=all.filter(r=>["A","B"].includes(r.grade)).length,caution=all.filter(r=>r.outcome!=="support").length;
 return '<div class="bio-results-heading"><div><h2>'+organismHTML(m)+'</h2><p>'+esc(L(m.type))+' · '+esc(P(m,'crops'))+'</p></div><span class="eff-count">'+visible.length+' / '+all.length+' '+t("observations","pemerhatian","条观察")+'</span></div>'+
 bioCautionHTML(m)+'<div class="bio-stats"><span><b>'+all.length+'</b> '+t("observations","pemerhatian","条观察")+'</span><span><b>'+field+'</b> '+t("field observations","pemerhatian ladang","条田间观察")+'</span><span><b>'+caution+'</b> '+t("variable or limited","berubah atau terhad","条结果不一 / 局限")+'</span></div>'+
 (visible.length?'<div class="bio-study-grid">'+visible.map(bioCardHTML).join("")+'</div>':'<div class="bio-empty"><b>'+t(all.length?"No observations match these filters.":"No curated biological evidence for this pathogen yet.",all.length?"Tiada pemerhatian sepadan dengan penapis ini.":"Belum ada bukti biologi terpilih untuk patogen ini.",all.length?"没有匹配当前筛选的观察。":"本库尚无该病原的生物研究证据。")+'</b><p>'+t("Absence of evidence is not proof that a candidate works or fails. Do not substitute a generic microbial product.","Ketiadaan bukti bukan bukti keberkesanan atau kegagalan. Jangan ganti dengan produk umum.","缺乏证据不能说明有效或无效；不要用一般微生物产品替代。")+'</p></div>')+
 bioComparisonHTML(m);
}
/* One definition for each filter cell, so the search can rebuild the ones that describe the
   assessed pathogen without touching the search box the reader is typing in. */
function bioCellHTML(cell){
 const m=profileById(bioState.target),contexts=bioContexts(bioState.target);
 const opts=(items,value)=>items.map(([v,label])=>'<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(label)+'</option>').join("");
 if(cell==="target")return '<label for="bio-target">'+t("Pathogen (A–Z)","Patogen (A–Z)","病原（A–Z）")+'</label><select id="bio-target">'+bioTargetOptions()+'</select>';
 if(cell==="context")return '<label for="bio-context">'+t("Study crop / disease","Tanaman / penyakit kajian","研究作物 / 病害")+'</label><select id="bio-context">'+opts([["",t("All study contexts","Semua konteks kajian","全部研究情境")],...contexts.map(x=>[x,studyScopeDisplay(x)])],bioState.context)+'</select>';
 if(cell==="agent")return '<label for="bio-agent">'+t("Filter research agent / mechanism","Tapis agen / mekanisme kajian","筛选研究菌株 / 机制")+'</label><input type="search" id="bio-agent" value="'+esc(bioState.agent)+'" placeholder="'+esc(t("Bacillus, Trichoderma, antibiosis","Bacillus, Trichoderma, antibiosis","Bacillus、Trichoderma、抗生作用"))+'">';
 if(cell==="stage")return '<label for="bio-stage">'+t("Evidence setting","Konteks bukti","证据情境")+'</label><select id="bio-stage">'+opts([["all",t("All study settings","Semua konteks kajian","全部研究情境")],...Object.entries(bioStages).map(([k,v])=>[k,t(...v)])],bioState.grade)+'</select>';
 return '<label for="bio-outcome">'+t("Study outcome","Hasil kajian","研究结果")+'</label><select id="bio-outcome">'+opts([["all",t("All outcomes","Semua hasil","全部结果")],...Object.entries(bioOutcomes).map(([k,v])=>[k,t(...v.slice(0,3))])],bioState.outcome)+'</select>';
}
function bioMatchHTML(){
 const m=profileById(bioState.target);
 bioRenderedKey=bioDependentKey();bioPickerKey=bioListKey();
 const opts=(items,value)=>items.map(([v,label])=>'<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(label)+'</option>').join("");
 const totalPathogens=new Set(bioRows.map(r=>r.pathogen)).size;
 return '<section class="card bio-finder"><div class="eff-title"><div><h2>'+t("Find biological control by pathogen","Cari kawalan biologi mengikut patogen","按病原查询生物防治")+'</h2><p>'+t("Compare exact research isolates, crops and disease outcomes — including studies that did not work.","Bandingkan isolat, tanaman dan hasil kajian tepat — termasuk kajian yang tidak berjaya.","比较明确的研究菌株、作物和病害结果，包括无效试验。")+'</p></div><span class="eff-count">'+bioRows.length+' '+t("observations","pemerhatian","条观察")+' · '+totalPathogens+' '+t("pathogens","patogen","种病原")+'</span></div><div class="bio-filter-grid"><div><label for="bio-target-search">'+t("Search pathogen / disease / crop","Cari patogen / penyakit / tanaman","搜索病原 / 病害 / 作物")+'</label><input type="search" id="bio-target-search" value="'+esc(bioState.search)+'" placeholder="'+esc(t("Rhizoctonia, sheath blight, rice","Rhizoctonia, hawar seludang, padi","Rhizoctonia、纹枯病、水稻"))+'" autocomplete="off"><div id="bio-target-found" class="bio-target-found" aria-live="polite">'+bioTargetFoundHTML()+'</div></div><div id="bio-cell-target">'+bioCellHTML("target")+'</div><div id="bio-cell-context"'+(bioPendingChoice()?' hidden':'')+'>'+bioCellHTML("context")+'</div><div id="bio-cell-agent"'+(bioPendingChoice()?' hidden':'')+'>'+bioCellHTML("agent")+'</div><div id="bio-cell-stage"'+(bioPendingChoice()?' hidden':'')+'>'+bioCellHTML("stage")+'</div><div id="bio-cell-outcome"'+(bioPendingChoice()?' hidden':'')+'>'+bioCellHTML("outcome")+'</div></div><div class="bio-finder-actions"><button class="btn secondary" data-bio-reset="1">'+t("Clear filters","Kosongkan penapis","清除筛选")+'</button><button class="btn ghost" id="bio-profile-link"'+(bioPendingChoice()?' hidden':'')+' data-detail="'+esc(m.id)+'">'+t("View pathogen profile","Lihat profil patogen","查看病原档案")+'</button></div><details class="bio-legend"><summary>'+t("How to read evidence grades A–D","Cara membaca gred bukti A–D","如何阅读 A–D 证据等级")+'</summary><p>'+t("A = repeated seasons or multiple field sites; B = field study; C = greenhouse, potted plant or tissue experiment; D = laboratory only. These grades describe study setting, not risk of bias, certainty or treatment ranking. E (theoretical mechanism only) is not included as a pathogen match.","A = musim atau lokasi ladang berulang; B = ladang; C = tumbuhan atau tisu; D = makmal sahaja. Gred bukan kedudukan keberkesanan.","A 为重复季节或多点田间；B 为田间；C 为植株或组织；D 仅实验室。等级描述研究情境，不代表质量或治疗排名；E 理论机制不作为匹配证据。")+'</p></details><div class="bio-reg">'+t("Research candidates only. Malaysian product registration, formulation, safe application, compatibility and local performance are not verified. Match the exact strain and approved crop/disease label. Some study details are in English.","Calon kajian sahaja. Pendaftaran Malaysia, formulasi, keserasian dan prestasi tempatan belum disahkan. Padankan strain dan label tanaman/penyakit. Butiran kajian dalam bahasa Inggeris.","仅为研究候选。马来西亚登记、制剂、兼容性与当地表现未核实。须匹配准确菌株及批准作物病害标签。研究细节以英语显示。")+' <a href="'+esc(refs.sismarp[1])+'" target="_blank" rel="noopener noreferrer">SISMARP ↗</a></div></section><section id="bio-results" class="bio-results" aria-live="polite">'+bioResultsHTML()+'</section>';
}
function bioRefresh(){
 $("#bio-results").innerHTML=bioPendingChoice()?bioPendingPanelHTML():bioResultsHTML();
}
/* Rebuilds the filters and the evidence panel that describe the assessed pathogen, leaving
   the search box itself in place so typing is not interrupted. */
function bioRefreshTarget(){
 const pending=bioPendingChoice(),results=$("#bio-results");
 if(!results)return false;
 for(const cell of ["target","context","agent","stage","outcome"]){
  const node=$("#bio-cell-"+cell);
  if(!node)continue;
  node.hidden=pending&&cell!=="target";
  node.innerHTML=bioCellHTML(cell);
  localize(node);
 }
 const link=$("#bio-profile-link");
 if(link){link.hidden=pending;link.dataset.detail=bioState.target;}
 bioRefresh();localize(results);
 bioBindFilters();
 bioRenderedKey=bioDependentKey();bioPickerKey=bioListKey();
 return true;
}
function bioSearchRefresh(){
 bioListCache={key:"",list:null};
 const found=bioCurrentList();
 bioAutoSelect(found);
 if(bioDependentKey()!==bioRenderedKey)bioRefreshTarget();
 else if(bioListKey()!==bioPickerKey){
  const cell=$("#bio-cell-target");
  if(cell){cell.innerHTML=bioCellHTML("target");localize(cell);bioBindFilters();bioPickerKey=bioListKey();}
 }
 $("#bio-target-found").innerHTML=bioTargetFoundHTML();
}
function bioBindFilters(){
 $("#bio-target")?.addEventListener("change",e=>bioChoose(e.target.value));
 for(const [id,key] of [["bio-context","context"],["bio-stage","grade"],["bio-outcome","outcome"]])$("#"+id)?.addEventListener("change",e=>{bioState[key]=e.target.value;bioRefresh();showResult("#bio-results",240)});
 $("#bio-agent")?.addEventListener("input",e=>{bioState.agent=e.target.value;bioRefresh()});
 $("#bio-agent")?.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();e.target.blur();showResult("#bio-results",240)}});
}
function bioBind(){
 $("#bio-target-search").addEventListener("input",e=>{bioState.search=e.target.value;bioSearchRefresh()});
 $("#bio-target-search").addEventListener("keydown",e=>{if(e.key==="Enter"){const found=bioCurrentList();if(found.length===1){e.preventDefault();if(found[0].id!==bioState.target)bioChoose(found[0].id);else e.target.blur?.()}}});
 bioBindFilters();
}
function bioClick(d){
 if(d.bioRecord){
  const r=bioRows.find(x=>x.id===d.bioRecord);if(!r)return false;
  bioInit(r.pathogen);bioState.context=r.context;$("#detail")?.close?.();go("biocontrol");
  document.querySelector("#bio-study-"+r.id)?.scrollIntoView?.({block:"start"});return true;
 }
 if(d.bioPathogen){bioInit(d.bioPathogen);$("#detail")?.close?.();go("biocontrol");return true;}
 if(d.bioReset){bioInit(bioState.target);render();showResult("#bio-results",240);return true;}
 if(d.bioChemical){
  resetPathogenFinder(d.bioChemical);selectEfficacyPathogen(d.bioChemical);
  const m=profileById(d.bioChemical);
  // Reset previous selection; only carry context if explicitly present.
  rotationState.pathogen=m.id;rotationState.scope=rotationContexts(m).includes(d.bioScope)?d.bioScope:"";rotationState.first="";rotationState.second="";
  go("fungicides");return true;
 }
 return false;
}
function bioBridgeHTML(m){
 if(m.role!=="Pathogen")return "";
 const n=bioFor(m.id).length;
 return '<div class="bio-bridge"><div><b>'+t("Biological control evidence","Bukti kawalan biologi","生物防治证据")+'</b><p>'+n+' '+t("pathogen-specific research observations, including limited and variable outcomes.","pemerhatian kajian patogen khusus, termasuk hasil terhad.","条病原特异性研究观察，包括局限和结果不一。")+'</p></div><button class="btn secondary" data-bio-pathogen="'+esc(m.id)+'">'+t("Explore biological alternatives","Terokai pilihan biologi","查看生物防治替代方案")+' →</button></div>';
}

function bioProfileMatchesHTML(m){
 const rows=bioRows.filter(r=>r.profiles.includes(m.id));
 if(!rows.length)return "";
 return '<details class="bio-profile-evidence"><summary>'+rows.length+' '+t("linked strain-level research observations","pemerhatian kajian peringkat strain","条关联菌株研究观察")+'</summary><p>'+t("These are findings for the named research materials below, not for every strain of this profile.","Ini penemuan bahan kajian tertentu, bukan semua strain profil ini.","以下为具体研究材料的结果，并不适用于此档案全部菌株。")+'</p><div class="bio-profile-evidence-list">'+rows.map(r=>'<button type="button" class="bio-profile-result" data-bio-record="'+esc(r.id)+'"><b>'+esc(profileById(r.pathogen).name)+'</b><small>'+esc(trText(r.agent))+' · '+esc(studyScopeDisplay(r.context))+'</small><span class="bio-grade grade-'+r.grade+'">'+esc(t(...bioStages[r.grade]))+'</span></button>').join("")+'</div></details>';
}
