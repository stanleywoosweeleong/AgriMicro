/* AgriMicro v3.4 — local, multilingual pathogen discovery.
 * Crop and disease associations come from existing encyclopedia profiles,
 * condition records and curated study scopes. They are not efficacy claims. */
const pathogenFinder={query:"",crop:"",scope:"pathogens"};
const finderCompare=(a,b)=>a.localeCompare(b,"en",{sensitivity:"base"});
function finderNormalize(value){
 return String(value??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/rhiozoctonia|rhizocotonia|rhizoctnia/g,"rhizoctonia").replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
/* Two names for one crop are one filter entry: the studies say "Pepper" where the atlas and
   the Malaysian reader say chilli, and a list with 辣椒 in it twice tells nobody which is which. */
const finderCropAliases={pepper:"chilli",peppers:"chilli",chillies:"chilli",chili:"chilli",chilies:"chilli",chillis:"chilli",capsicum:"chilli",groundnuts:"groundnut",peanut:"groundnut",peanuts:"groundnut"};
function finderCropKey(value){const key=finderNormalize(value);return finderCropAliases[key]||key;}
function finderCropLabel(value){
 const atlas=cropAtlas.find(c=>finderCropKey(c.key)===finderCropKey(value));
 if(atlas)return cropName(atlas);
 const title=value.replace(/\b\w/g,c=>c.toUpperCase()).replace(/\bAnd\b/g,"and");
 return cropContextWords[value.toLowerCase()]?.[lang==="ms"?0:1]&&lang!=="en"?localizedCropContext(value):L(title);
}
function finderProfileCrops(m){
 const values=[...String(m.crops||"").split(","),...conditions.filter(c=>conditionOrganisms(c).includes(m.id)).map(c=>c.crop),...rotationContexts(m).flatMap(s=>s.split(" · ")[0].split("/"))];
 return [...new Set(values.map(finderCropKey).filter(Boolean))].sort(finderCompare);
}
function finderBase(scope=pathogenFinder.scope){
 return microbes.filter(m=>scope==="all"||m.role==="Pathogen").slice().sort((a,b)=>finderCompare(a.name,b.name)||finderCompare(a.id,b.id));
}
function finderCropChoices(scope=pathogenFinder.scope){
 return [...new Set(finderBase(scope).flatMap(finderProfileCrops))].sort(finderCompare);
}
/* A label that says a thing is NOT something must not answer a search for that something:
   "Fungal stem rot (non-Phytophthora)" is not a Phytophthora record, and clubroot is not a
   fungus. Applied field by field, so a negation cannot swallow the start of the next field. */
function finderDropNegated(text){
 return text
  .replace(/\bnon ?\p{L}+/gu," ")
  .replace(/\b(?:not|bukan|tanpa) (?:a |an |the |satu |suatu )?\p{L}+(?: \p{L}+)?/gu," ")
  .replace(/(?:\u975e|\u5e76\u975e|\u800c\u975e|\u4e0d\u662f)[\u4e00-\u9fff]{1,3}/gu," ")
  .replace(/\s+/g," ").trim();
}
function finderSearchText(m){
 const names=m.name.split(/\s+/);
 const abbreviations=names.length>1?names[0][0]+". "+names.slice(1).join(" "):"";
 const crops=finderProfileCrops(m);
 const cropTerms=crops.flatMap(key=>{
  const atlas=cropAtlas.find(c=>finderCropKey(c.key)===key);
  return atlas?[key,atlas.ms,atlas.zh,atlas.latin]:[key,finderCropLabel(key)];
 });
 const diseaseTerms=conditions.filter(c=>conditionOrganisms(c).includes(m.id)).flatMap(c=>c.title);
 const translatedDescriptions=["ms","zh"].flatMap(l=>profileTranslations[m.id]?.[l]?.desc||[]);
 return [m.name,abbreviations,m.id,m.zh,m.ms,m.type,L(m.type),m.function,m.desc,...translatedDescriptions,...cropTerms,...diseaseTerms,...rotationContexts(m)].filter(Boolean).map(x=>finderDropNegated(finderNormalize(x))).filter(Boolean).join(" ");
}
function finderMatches(query=pathogenFinder.query,crop=pathogenFinder.crop,scope=pathogenFinder.scope){
 const normalized=finderNormalize(query),terms=normalized.split(" ").filter(Boolean), abbreviation=normalized.match(/^([a-z]) ([a-z]{3,})(?: |$)/);
 const exact=normalized&&microbes.filter(m=>finderNormalize(m.name)===normalized);
 return finderBase(scope).filter(m=>{
  if(exact?.length&&!exact.some(x=>x.id===m.id))return false;
  if(crop&&!finderProfileCrops(m).includes(crop))return false;
  if(abbreviation){const [genus,species]=m.name.toLowerCase().split(/\s+/);if(genus?.[0]!==abbreviation[1]||!species?.startsWith(abbreviation[2]))return false;}
  if(!terms.length)return true;
  const text=finderSearchText(m);
  return terms.every(word=>text.includes(word));
 });
}
let finderCache={key:"",list:null},finderRenderedKey="",finderPickerKey="";
/* The same filter result is read several times per keystroke, so hold on to it. */
function finderCurrentMatches(){
 const key=[pathogenFinder.query,pathogenFinder.crop,pathogenFinder.scope,lang].join("\u0000");
 if(finderCache.key!==key||!finderCache.list)finderCache={key,list:finderMatches()};
 return finderCache.list;
}
function finderFiltering(){return Boolean(pathogenFinder.query.trim()||pathogenFinder.crop);}
/* One match left: assess it. Several, with the assessed one filtered out: the reader chooses,
   and nothing is assessed until then. No match: the filters say nothing, so the choice stands. */
function finderAutoSelect(matches=finderCurrentMatches()){
 if(!finderFiltering()||matches.length!==1||matches[0].id===moaPathogen)return false;
 selectEfficacyPathogen(matches[0].id);return true;
}
function finderPendingChoice(matches=finderCurrentMatches()){
 if(!finderFiltering()||matches.length<2)return false;
 const m=profileById(moaPathogen);
 return Boolean(m)&&!matches.some(x=>x.id===m.id);
}
/* The verdict on screen now follows the crop filter as well, so the filter belongs in the key
   that decides whether the evidence card is rebuilt. */
function moaDependentKey(){return finderPendingChoice()?"pending":[moaPathogen,efficacyIngredient,pathogenFinder.crop,finderFiltering()&&!finderMatches().length?"nomatch":""].join("\u0000");}
/* The A–Z picker also changes when the matches do, even if the assessed organism does not. */
function moaPickerKey(){return moaDependentKey()+"\u0000"+finderCurrentMatches().map(x=>x.id).join(",");}
function finderPendingPanelHTML(){
 const n=finderCurrentMatches().length;
 return '<section class="card finder-pending"><h2>'+t("Choose which organism to assess","Pilih organisma untuk dinilai","选择要评估的生物")+'</h2><p>'+
 t("The filters leave "+n+" organisms, and the one being assessed is not among them. Choose a result above to see its ingredient evidence.",
   "Penapis meninggalkan "+n+" organisma, dan yang dinilai tiada dalam senarai. Pilih satu hasil di atas untuk melihat bukti perawisnya.",
   "筛选后还剩 "+n+" 种生物，原先评估的那一种不在其中。请在上方选择一项结果，以查看其成分证据。")+'</p></section>';
}
function finderRecordCount(m){return isBeneficialTarget(m)?protectionCount(m):ingredientCatalog().filter(a=>evidenceFor(m.id,a.name).length).length;}
function finderOptionList(m,matches){
 const selected=matches.some(x=>x.id===m.id);
 return (!selected?'<option value="" disabled selected>'+t("Select a matching organism…","Pilih organisma sepadan…","选择匹配的生物…")+'</option>':"")+
 matches.map(x=>'<option value="'+esc(x.id)+'"'+(x.id===m.id?' selected':'')+'>'+esc(x.name+' · '+L(x.type)+(isBeneficialTarget(x)?' · '+L(x.role):''))+'</option>').join("");
}
function finderCropOptions(){
 return '<option value="">'+t("All crops / contexts","Semua tanaman / konteks","全部作物 / 情境")+'</option>'+finderCropChoices().map(key=>'<option value="'+esc(key)+'"'+(pathogenFinder.crop===key?' selected':'')+'>'+esc(finderCropLabel(key))+'</option>').join("");
}
/* A search that matches nothing keeps the organism it was already assessing, which is a
   screen away on a phone. The evidence itself says whose it is. */
function finderEchoHTML(m,kind){
 const word=kind==="pathogen"?t("No pathogen matched your search.","Tiada patogen sepadan dengan carian anda.","搜索没有匹配的病原。"):t("No organism matched your search.","Tiada organisma sepadan dengan carian anda.","搜索没有匹配的生物。");
 return '<div class="finder-echo"><b>'+word+'</b> '+t("Still assessing:","Masih menilai:","仍在评估：")+t(" "," ","")+'<b>'+organismHTML(m)+'</b>'+t(".",".","。")+'</div>';
}
function finderStatusHTML(m,matches){
 const total=finderBase().length,filtering=finderFiltering();
 const count=matches.length+' / '+total+' '+t("organisms · A–Z","organisma · A–Z","种生物 · A–Z");
 const inside=matches.some(x=>x.id===m.id);
 const sp=t(" "," ",""),stop=t(".",".","。");
 let note="";
 if(filtering&&!matches.length)note='<span class="finder-current">'+t("Still assessing:","Masih menilai:","仍在评估：")+sp+'<b>'+organismHTML(m)+'</b>'+stop+'</span>';
 else if(finderPendingChoice(matches))note='<span class="finder-current">'+t("Choose a result to assess it.","Pilih satu hasil untuk menilainya.","选择一项结果进行评估。")+'</span>';
 else if(filtering&&matches.length===1&&inside)note='<span class="finder-now">'+t("Now assessing:","Kini menilai:","现在评估：")+sp+'<b>'+organismHTML(m)+'</b>'+stop+'</span>';
 else if(!inside)note='<span class="finder-current">'+t("Current assessment:","Penilaian semasa:","当前评估：")+sp+'<b>'+organismHTML(m)+'</b>'+stop+sp+t("Choose a result to change it.","Pilih hasil untuk menukarnya.","选择结果以更改。")+'</span>';
 else if(filtering)note='<span>'+t("Select a result to view ingredient evidence.","Pilih hasil untuk melihat bukti perawis.","选择结果查看成分证据。")+'</span>';
 return '<span>'+esc(count)+'</span>'+note;
}
function finderResultsHTML(m,matches){
 if(!pathogenFinder.query.trim()&&!pathogenFinder.crop)return "";
 if(!matches.length)return '<div class="finder-empty">'+t("No matching organisms. Try a shorter name, another crop, all encyclopedia organisms, or clear the filters.","Tiada organisma sepadan. Cuba nama lebih pendek, tanaman lain, semua organisma, atau kosongkan penapis.","未找到匹配生物。尝试较短名称、其他作物、百科全部生物或清除筛选。")+'</div>';
 const list=matches.slice(0,8).map(x=>{
  const n=finderRecordCount(x), disease=conditions.find(c=>conditionOrganisms(c).includes(x.id)&&(!pathogenFinder.crop||finderCropKey(c.crop)===pathogenFinder.crop));
  /* With no condition for the chosen crop the row falls back to the organism's function, which
     has to be the reader's language like everything else on the row. */
  const context=disease?tr3(disease.title):(P(x,"function")||L(x.type));
  return '<button type="button" class="finder-result'+(x.id===m.id?' active':'')+'" data-finder-profile="'+esc(x.id)+'" aria-pressed="'+(x.id===m.id)+'"><span class="finder-result-main"><b>'+organismHTML(x)+'</b><small>'+esc(context)+' · '+esc(L(x.type))+'</small></span><span class="finder-evidence">'+n+' '+(isBeneficialTarget(x)?t("compatibility records","rekod keserasian","相容性记录"):t("recorded ingredients","perawis direkodkan","有记录的成分"))+'</span><span aria-hidden="true" class="finder-chevron">›</span></button>';
 }).join("");
 return '<div class="finder-results">'+list+'</div>'+(matches.length>8?'<p class="finder-more">'+t("First 8 results shown. The alphabetical dropdown includes every match.","8 hasil pertama. Senarai abjad mengandungi semua padanan.","显示前 8 项；下拉列表包含所有匹配项。")+'</p>':'');
}
function finderControlsHTML(m){
 const matches=finderCurrentMatches();
 return '<div class="pathogen-finder"><div class="finder-filters"><div class="finder-search"><label for="pathogen-search">'+t("Search pathogen or disease","Cari patogen atau penyakit","搜索病原或病害")+'</label><input type="search" id="pathogen-search" value="'+esc(pathogenFinder.query)+'" placeholder="'+esc(t("e.g. Rhizoctonia, sheath blight, rice","cth. Rhizoctonia, hawar seludang, padi","例如 Rhizoctonia、纹枯病、水稻"))+'" autocomplete="off" spellcheck="false"></div><div><label for="pathogen-crop">'+t("Crop / context","Tanaman / konteks","作物 / 情境")+'</label><select id="pathogen-crop">'+finderCropOptions()+'</select></div><div><label for="pathogen-scope">'+t("Organism scope","Skop organisma","生物范围")+'</label><select id="pathogen-scope"><option value="pathogens"'+(pathogenFinder.scope==="pathogens"?' selected':'')+'>'+t("Pathogens only","Patogen sahaja","仅植物病原")+'</option><option value="all"'+(pathogenFinder.scope==="all"?' selected':'')+'>'+t("All organisms","Semua organisma","全部生物")+'</option></select></div><button class="btn secondary finder-clear" type="button" id="pathogen-clear">'+t("Clear filters","Kosongkan penapis","清除筛选")+'</button></div><div class="finder-status" id="pathogen-status" aria-live="polite">'+finderStatusHTML(m,matches)+'</div><div id="pathogen-results">'+finderResultsHTML(m,matches)+'</div></div>';
}
function resetPathogenFinder(id){
 const m=profileById(id);
 pathogenFinder.query="";pathogenFinder.crop="";pathogenFinder.scope=m&&m.role!=="Pathogen"?"all":"pathogens";
}
/* Rebuilds the parts of the screen that describe the assessed organism. The search box is
   left alone, so typing is never interrupted and the keyboard stays up on a phone. */
function refreshFinderPicker(bind=true){
 const rest=$("#eff-picker-rest");
 if(!rest)return false;
 const m=profileById(moaPathogen)||microbes[0],a=ingredientEntry(efficacyIngredient)||ingredientCatalog()[0];
 const count=$("#eff-record-count");
 if(count)count.textContent=evidenceCountText(m);
 rest.innerHTML=evidencePickerRestHTML(m,a);
 localize(rest);
 if(bind)bindMoaDependent();
 return true;
}
function refreshMoaDependent(){
 const below=$("#moa-dependent");
 if(!below||!refreshFinderPicker(false))return false;
 below.innerHTML=moaDependentHTML();
 localize(below);
 bindMoaDependent();
 return true;
}
function refreshPathogenFinder(){
 const matches=finderCurrentMatches();
 finderAutoSelect(matches);
 const m=profileById(moaPathogen)||microbes[0];
 if(moaDependentKey()!==finderRenderedKey)refreshMoaDependent();
 else if(moaPickerKey()!==finderPickerKey)refreshFinderPicker();
 $("#pathogen-status").innerHTML=finderStatusHTML(m,matches);
 $("#pathogen-results").innerHTML=finderResultsHTML(m,matches);
}
function chooseFinderProfile(id){
 if(!profileById(id))return;
 selectEfficacyPathogen(id);render();
 $("#moa-profile")?.focus?.({preventScroll:true});
}
function bindPathogenFinder(){
 bindOnce($("#pathogen-search"),"input",e=>{pathogenFinder.query=e.target.value;refreshPathogenFinder()});
 bindOnce($("#pathogen-search"),"keydown",e=>{
  if(e.key==="Enter"){const matches=finderCurrentMatches();if(matches.length===1){e.preventDefault();if(matches[0].id!==moaPathogen)chooseFinderProfile(matches[0].id);else e.target.blur?.()}}
 });
 bindOnce($("#pathogen-crop"),"change",e=>{pathogenFinder.crop=e.target.value;refreshPathogenFinder()});
 bindOnce($("#pathogen-scope"),"change",e=>{
  pathogenFinder.scope=e.target.value;
  if(pathogenFinder.crop&&!finderCropChoices().includes(pathogenFinder.crop))pathogenFinder.crop="";
  $("#pathogen-crop").innerHTML=finderCropOptions();refreshPathogenFinder();
 });
 bindOnce($("#pathogen-clear"),"click",()=>{
  resetPathogenFinder(moaPathogen);
  $("#pathogen-search").value="";$("#pathogen-scope").value=pathogenFinder.scope;$("#pathogen-crop").innerHTML=finderCropOptions();refreshPathogenFinder();$("#pathogen-search").focus?.();
 });
}
