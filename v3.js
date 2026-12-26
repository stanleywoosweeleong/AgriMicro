/* Field condition library and local abundance-data workbench. */
let conditionCrop="All crops", conditionPart="All plant parts", conditionQuery="", noteQuery="", noteStatusFilter="All statuses";
const conditionLang=()=>lang==="ms"?1:lang==="zh"?2:0;
const cropDisplay=key=>{const c=cropAtlas.find(c=>c.key===key);return c?cropName(c):L(key)};
const partDisplay=key=>lang!=="en"&&v3Symptoms[key]?v3Symptoms[key][lang==="ms"?0:1]:L(key);
const cTitle=c=>c.title[conditionLang()];
const cClue=c=>c.clue[conditionLang()];
/* Long lists are cut into pages, so a phone does not have to scroll past tens of
   thousands of pixels to reach the end. */
const LIST_PAGE_SIZE=12;
const listPages={};
function listSlice(id,items,per){
 const size=per||LIST_PAGE_SIZE;
 const pages=Math.max(1,Math.ceil(items.length/size));
 const page=Math.min(Math.max(1,listPages[id]||1),pages);
 listPages[id]=page;
 const first=(page-1)*size;
 return {rows:items.slice(first,first+size),page,pages,first,last:Math.min(items.length,first+size),count:items.length};
}
function listPagerHTML(id,s,label){
 if(s.pages<2)return "";
 return '<nav class="thumbnail-pagination list-pager" aria-label="'+esc(label)+'">'+
  '<button class="btn ghost" data-list-page="'+esc(id)+':'+(s.page-1)+'"'+(s.page===1?' disabled':'')+'>'+t("\u2190 Previous","\u2190 Sebelumnya","\u2190 \u4e0a\u4e00\u9875")+'</button>'+
  '<span>'+t("Page ","Halaman ","\u7b2c ")+s.page+(lang==="zh"?" \u9875 / ":" / ")+s.pages+'</span>'+
  '<button class="btn ghost" data-list-page="'+esc(id)+':'+(s.page+1)+'"'+(s.page===s.pages?' disabled':'')+'>'+t("Next \u2192","Seterusnya \u2192","\u4e0b\u4e00\u9875 \u2192")+'</button></nav>';
}
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest("[data-list-page]");
 if(!b||b.disabled)return;
 const [id,n]=b.dataset.listPage.split(":");
 listPages[id]=+n;
 if(id==="conditions"){conditionResults();document.querySelector("#condition-results")?.scrollIntoView({block:"start"});}
 else if(id==="references"){renderReferenceList();document.querySelector("#refresults")?.scrollIntoView({block:"start"});}
});

function conditionsPage(){
 return heading(sectionName("conditions"),t("Explore published crop conditions by plant part and crop. No automated diagnosis or probability score is generated.","Terokai keadaan tanaman yang diterbitkan mengikut tanaman dan bahagian tumbuhan. Tiada diagnosis automatik.","按作物和植物部位查阅已发表的病症资料，不提供自动诊断。"))+
 '<div class="note">'+t("Similar symptoms have many causes. Record observations and consult an agricultural diagnostic service when needed. Source pages may contain genuine photographs; the app’s morphology images are schematic.","Gejala serupa mempunyai banyak punca. Rekod pemerhatian dan rujuk perkhidmatan diagnostik pertanian apabila perlu.","相似症状可能有多种原因。记录观察，必要时咨询农业诊断机构；来源页面可能提供真实照片，应用内形态图均为示意。")+'</div>'+
 '<div class="condition-filters card"><div class="control"><label for="condition-crop">'+L("Select crop")+'</label><select id="condition-crop">'+["All crops",...cropAtlas.map(c=>c.key)].map(k=>'<option value="'+esc(k)+'" '+(conditionCrop===k?'selected':'')+'>'+esc(cropDisplay(k))+'</option>').join('')+'</select></div><div class="control"><label for="condition-part">'+L("Plant part or sign")+'</label><select id="condition-part">'+["All plant parts",...Object.keys(v3Symptoms)].map(k=>'<option value="'+esc(k)+'" '+(conditionPart===k?'selected':'')+'>'+esc(partDisplay(k))+'</option>').join('')+'</select></div><div class="control"><label for="condition-query">'+L("Search conditions...")+'</label><input id="condition-query" type="search" value="'+esc(conditionQuery)+'" placeholder="'+L("Search conditions...")+'"></div></div><div id="condition-results"></div>';
}
let conditionFilterKey="";
function conditionResults(){
 const q=conditionQuery.trim().toLowerCase();
 const key=conditionCrop+"|"+conditionPart+"|"+q;
 if(key!==conditionFilterKey){conditionFilterKey=key;listPages.conditions=1;}
 const found=conditions.filter(c=>(conditionCrop==="All crops"||c.crop===conditionCrop)&&(conditionPart==="All plant parts"||c.parts.includes(conditionPart))&&(!q||[c.crop,cropDisplay(c.crop),...c.title,...c.clue,c.alternatives,...conditionOrganisms(c).flatMap(id=>{const m=profileById(id);return [m?.name,m?.ms,m?.zh]}),...c.parts,...c.parts.map(partDisplay)].join(" ").toLowerCase().includes(q)));
 const slice=listSlice("conditions",found);
 const pager=listPagerHTML("conditions",slice,t("Condition pages","Halaman keadaan","病症分页"));
 $('#condition-results').innerHTML='<p class="subtle result-count">'+found.length+' '+L("Matching conditions")+(slice.pages>1?' \u00b7 '+t("showing ","memaparkan ","\u663e\u793a ")+(slice.first+1)+'\u2013'+slice.last:'')+'</p>'+pager+'<div class="condition-grid">'+slice.rows.map(c=>{
 const m=profileById(c.organism),cr=cropAtlas.find(x=>x.key===c.crop);
 return '<article class="card condition-card"><div class="condition-head"><span class="crop-symbol">'+cr.icon+'</span><div><span class="subtle">'+esc(cropDisplay(c.crop))+' · '+L(m.type)+'</span><h2>'+esc(cTitle(c))+'</h2></div></div><div class="part-tags">'+c.parts.map(p=>'<span>'+esc(partDisplay(p))+'</span>').join('')+'</div><p>'+conditionOrganisms(c).map(id=>organismHTML(profileById(id))).join(' · ')+'</p>'+field(L("Observations to look for"),esc(cClue(c))) +field(L("Similar appearances"),esc(conditionAlternative(c)))+cropFieldNoteHTML(c)+conditionEvidenceHTML(c)+'<div class="field"><b>'+L("Evidence and reading")+'</b>'+refList(c.sources)+'</div><div class="steps">'+conditionOrganisms(c).map(id=>'<button class="btn secondary" data-detail="'+esc(id)+'">'+(conditionOrganisms(c).length===1?L("Open linked profile"):organismHTML(profileById(id)))+'</button>').join("")+'<button class="btn ghost" data-conditionnote="'+c.id+'">'+L("Record an observation")+'</button></div></article>';
 }).join('')+'</div>'+pager+(found.length?'':'<div class="empty">'+L("No matching conditions.")+'</div>');
}
const demoCSVEnglish="Taxon,Orchard A,Orchard B,Orchard C\nBacillus,180,70,120\nPseudomonas,140,120,60\nStreptomyces,90,210,90\nNitrospira,35,40,110\nRhizobium,100,80,140\nTrichoderma,30,60,50\nUnclassified,25,20,30";
/* The example table is the reader's own data once it is in the box, and the app never
   translates what the reader typed, so the example arrives in their language instead.
   i18n.js is loaded before this file, but app.js, which declares lang, is loaded after it. */
function demoCSV(which){
 const code=which||(typeof lang==="undefined"?"en":lang);
 const tr=s=>code==="en"||typeof uiTranslations==="undefined"?s:(uiTranslations[s]?.[code==="ms"?0:1]||s);
 return demoCSVEnglish.split("\n").map((line,row)=>{const cells=line.split(",");return row?[tr(cells[0]),...cells.slice(1)].join(","):cells.map(tr).join(",")}).join("\n");
}
function isDemoCSV(text){return ["en","ms","zh"].some(l=>demoCSV(l)===text);}
let abundanceText=demoCSVEnglish, abundanceDemo=true, abundanceResult=null, abundanceError="", abundanceImportToken=0;
/* RFC-4180-style fields, CRLF, quoted commas/newlines and escaped double quotes.
 * For this educational tool we intentionally limit data to small positive-depth integer matrices.
 */
function parseCsv(text){
 text=String(text).replace(/^\uFEFF/,"");if(text.length>1500000)throw Error(t("The table exceeds the 1.5 MB limit.","Jadual melebihi had 1.5 MB.","表格超过 1.5 MB 限制。"));
 /* Excel exports a table with a comma, a semicolon or a tab depending on the computer's
   settings, so take the delimiter from the header line instead of assuming a comma. */
 const firstLine=text.split(/\r?\n/,1)[0]||"";
 const best=[",",";","\t"].map(d=>[d,firstLine.split(d).length]).sort((a,b)=>b[1]-a[1])[0];
 const delim=best[1]>1?best[0]:",";
 const rows=[];let row=[],field="",quoted=false,closed=false;
 const push=()=>{row.push(field);field="";closed=false};
 const end=()=>{push();if(row.some(x=>x.trim()!==""))rows.push(row);row=[];if(rows.length>1001)throw Error(t("At most 1,000 feature rows are supported.","Maksimum 1,000 baris ciri disokong.","最多支持 1,000 个特征行。"))};
 for(let i=0;i<text.length;i++){const ch=text[i];
  if(quoted){if(ch==='"'){if(text[i+1]==='"'){field+='"';i++}else{quoted=false;closed=true}}else field+=ch;continue}
  if(ch==='"'){if(field.length||closed)throw Error(t("Unexpected quotation mark in CSV.","Tanda petik tidak dijangka dalam CSV.","CSV 中存在意外的引号。"));quoted=true;continue}
  if(ch===delim){push();continue}
  if(ch==='\r'||ch==='\n'){if(ch==='\r'&&text[i+1]==='\n')i++;end();continue}
  if(closed){if(ch===' '||ch==='\t')continue;throw Error(t("Unexpected characters after a quoted field.","Aksara tidak dijangka selepas medan berpetik.","带引号的字段后出现意外字符。"))}
  field+=ch;
 }
 if(quoted)throw Error(t("Unclosed quoted field.","Medan berpetik tidak ditutup.","带引号的字段未闭合。"));if(field.length||row.length||closed)end();return rows;
}
function analyzeAbundance(text){
 const rows=parseCsv(text);if(rows.length<2)throw Error(t("Enter a header and at least one feature row.","Masukkan pengepala dan sekurang-kurangnya satu baris ciri.","请输入标题行及至少一个特征行。"));
 const header=rows.shift().map(s=>s.trim()),labels=header.slice(1);
 if(labels.length<1)throw Error(t("This table has only one column, so there is no sample to read. The first column holds the feature names and each sample needs a column of its own, separated by a comma, a semicolon or a tab.","Jadual ini hanya ada satu lajur, jadi tiada sampel untuk dibaca. Lajur pertama memuatkan nama ciri dan setiap sampel perlukan lajurnya sendiri, dipisahkan dengan koma, koma bertitik atau tab.","该表格只有一列，没有可读取的样品。第一列放特征名称，每个样品各占一列，用逗号、分号或制表符分隔。"));
 if(labels.length>20)throw Error(t("Use at most 20 sample columns.","Gunakan tidak lebih daripada 20 lajur sampel.","最多只能使用 20 个样品列。"));
 if(!header[0]||labels.some(x=>!x||x.length>120)||new Set(labels).size!==labels.length)throw Error(t("Sample labels must be unique and non-empty (up to 120 characters).","Label sampel mestilah unik dan tidak kosong (maksimum 120 aksara).","样品名称须唯一且非空（最多 120 个字符）。"));
 const features=[],used=new Set();
 rows.forEach((r,i)=>{
  if(r.length!==header.length)throw Error(t("Column count does not match the header on data row ","Bilangan lajur tidak sepadan pada baris data ","数据列数与标题不符，行号 ")+(i+1)+".");
  const name=r[0].trim();if(!name||name.length>200||used.has(name))throw Error(t("Feature labels must be unique and non-empty (up to 200 characters).","Label ciri mestilah unik dan tidak kosong (maksimum 200 aksara).","特征名称须唯一且非空（最多 200 个字符）。"));
  used.add(name);
  const values=r.slice(1).map(s=>{s=s.trim();if(!/^\d+$/.test(s)||!Number.isSafeInteger(+s))throw Error(t("Values must be non-negative whole counts. Check data row ","Nilai mestilah kiraan bulat bukan negatif. Semak baris data ","数值必须为非负整数，请检查数据行 ")+(i+1)+".");return+s});
  features.push({name,values});
 });
 const samples=labels.map((label,i)=>{
  const counts=features.map(x=>x.values[i]), total=counts.reduce((a,b)=>a+b,0);
  if(!Number.isSafeInteger(total)||total<=0)throw Error(t("Every sample needs a positive, safely representable total. Check ","Setiap sampel memerlukan jumlah positif dalam julat yang disokong. Semak ","每个样品的总计数必须为可安全表示的正数，请检查 ")+label+".");
  const p=counts.map(x=>x/total),richness=counts.filter(x=>x>0).length;
  const shannon=-p.reduce((a,x)=>a+(x?x*Math.log(x):0),0),simpson=1-p.reduce((a,x)=>a+x*x,0);
  return{label,total,p,richness,shannon,simpson,evenness:richness>1?shannon/Math.log(richness):null};
 });
 // Bray-Curtis on each sample's relative composition; equals half the L1 distance.
 const distance=samples.map(a=>samples.map(b=>{const sum=a.p.reduce((s,v,i)=>s+Math.abs(v-b.p[i]),0),den=a.p.reduce((s,v,i)=>s+v+b.p[i],0);return Math.min(1,Math.max(0,sum/den))}));
 const order=features.map((f,i)=>({name:f.name,i,mean:samples.reduce((a,s)=>a+s.p[i],0)/samples.length})).sort((a,b)=>b.mean-a.mean||a.name.localeCompare(b.name));
 return{features,samples,distance,order};
}
const fmt=(x,d=3)=>x===null?"N/A":Math.abs(x)<1e-12?(0).toFixed(d):x.toFixed(d);
const compositionColors=["#23664c","#8eae54","#e2b66b","#548d97","#b281a7","#c56d51","#6274ad","#afd0be","#cbd1cb"];
function microbiomePage(){
 /* Until the reader edits it, the example follows the language they are reading in. */
 if(abundanceDemo&&abundanceText!==demoCSV()){abundanceText=demoCSV();abundanceResult=null;abundanceError="";}
 if(!abundanceResult&&!abundanceError){try{abundanceResult=analyzeAbundance(abundanceText)}catch(e){abundanceError=e.message}}
 return heading(sectionName("microbiome"),t("Explore sample-level diversity and composition from a small count matrix. Your table is processed in this browser and is not uploaded or saved automatically.","Terokai kepelbagaian dan komposisi sampel daripada matriks kiraan kecil. Jadual tidak dimuat naik atau disimpan secara automatik.","使用小型计数矩阵探索样品多样性与组成。数据仅在浏览器中处理，不上传或自动保存。"))+
 '<div class="card data-entry"><div class="sectionhead"><h2>'+t("Abundance table (CSV)","Jadual kelimpahan (CSV)","丰度表 (CSV)")+'</h2><span class="badge" id="data-label">'+(abundanceDemo?L("Fictional example data"):t("User table","Jadual pengguna","用户表格"))+'</span></div><p class="subtle">'+t("First column = feature or taxon; remaining columns = samples. Use unique labels, whole nonnegative counts, and positive sample totals. Up to 20 samples and 1,000 features.","Lajur pertama ialah takson atau ciri; lajur lain ialah sampel. Gunakan label unik, kiraan bulat bukan negatif dan jumlah sampel positif.","首列为分类单元或特征，其他列为样品。使用唯一名称、非负整数及正样品总数。")+'</p><textarea class="data-csv" id="abundance-csv" spellcheck="false" aria-label="'+esc(t("CSV abundance table","Jadual kelimpahan CSV","CSV 丰度表"))+'" rows="10">'+esc(abundanceText)+'</textarea><div class="steps"><button class="btn" data-action="analyze-data">'+L("Analyse table")+'</button><button class="btn ghost" type="button" data-action="import-data">'+L("Import CSV")+'</button><input id="csv-file" type="file" accept=".csv,text/csv,text/plain" hidden><button class="btn ghost" data-action="demo-data">'+L("Use sample data")+'</button></div><p id="data-error" role="status" class="data-error">'+esc(abundanceError)+'</p></div><p id="data-feedback" class="data-feedback" role="status" tabindex="-1"></p><div id="data-results">'+abundanceResults()+'</div>';
}
function abundanceResults(){
 const r=abundanceResult;if(!r||abundanceError)return "";
 const top=r.order.filter(x=>x.mean>0).slice(0,8), remainder=r.features.length>top.length;
 const strips=r.samples.map(s=>'<div class="composition-row"><div class="composition-name" data-user-text title="'+esc(s.label)+'">'+esc(s.label)+'</div><div class="composition-bar" role="img" aria-label="'+esc(s.label+': '+top.map(x=>x.name+' '+fmt(100*s.p[x.i],1)+'%').join('; ')+(remainder?'; Other '+fmt(100*Math.max(0,1-top.reduce((a,x)=>a+s.p[x.i],0)),1)+'%':''))+'">'+top.map((x,i)=>s.p[x.i]>0?'<div title="'+esc(x.name+' '+fmt(100*s.p[x.i],1)+'%')+'" style="background:'+compositionColors[i]+';width:'+100*s.p[x.i]+'%"></div>':'').join('')+(remainder?'<div title="Other" style="background:'+compositionColors[8]+';width:'+100*Math.max(0,1-top.reduce((a,x)=>a+s.p[x.i],0))+'%"></div>':'')+'</div></div>').join('');
 const legend=top.map((x,i)=>'<span data-user-text><i style="background:'+compositionColors[i]+'"></i>'+esc(x.name)+'</span>').join('')+(remainder?'<span><i style="background:'+compositionColors[8]+'"></i>'+t("Other / remaining","Lain-lain / baki","其他 / 剩余")+'</span>':'');
 return '<div class="data-summary"><div class="stat"><div><b>'+r.samples.length+'</b><small>'+t("Samples","Sampel","样品")+'</small></div></div><div class="stat"><div><b>'+r.features.length+'</b><small>'+t("Features","Ciri","特征")+'</small></div></div><div class="stat"><div><b>'+r.samples.reduce((n,s)=>n+BigInt(s.total),0n).toLocaleString()+'</b><small>'+t("Total counts","Jumlah kiraan","总计数")+'</small></div></div></div>'+
 '<section class="card data-panel"><h2>'+L("Relative composition")+'</h2><p class="subtle">'+t("Top eight features by mean relative abundance; all remaining features combined. The entire count matrix is used in diversity calculations.","Lapan ciri teratas mengikut purata kelimpahan relatif; ciri lain digabungkan. Semua kiraan digunakan untuk pengiraan kepelbagaian.","按平均相对丰度展示前八项，其余合并；多样性计算使用完整计数矩阵。")+'</p><div class="composition">'+strips+'<div class="composition-axis"><span>0%</span><span>50%</span><span>100%</span></div><div class="composition-legend">'+legend+'</div></div></section>'+
 '<section class="card data-panel"><div class="sectionhead"><h2>'+L("Within-sample diversity")+'</h2><button class="btn secondary" data-action="export-alpha">'+L("Export diversity CSV")+'</button></div><div class="data-table-wrap"><table class="data-table"><thead><tr><th>'+t("Sample","Sampel","样品")+'</th><th>'+t("Total","Jumlah","总数")+'</th><th>'+t("Richness","Kekayaan","丰富度")+'</th><th>Shannon H</th><th>Simpson 1−D</th><th>Pielou J</th></tr></thead><tbody>'+r.samples.map(s=>'<tr><th data-user-text scope="row">'+esc(s.label)+'</th><td>'+s.total.toLocaleString()+'</td><td>'+s.richness+'</td><td>'+fmt(s.shannon)+'</td><td>'+fmt(s.simpson)+'</td><td>'+fmt(s.evenness)+'</td></tr>').join('')+'</tbody></table></div><p class="subtle">H = −Σ p ln p · 1−D = 1−Σ p² · J = H/ln(S). '+t("J is undefined when richness S = 1. Richness counts observed nonzero features, not necessarily distinct species.","J tidak ditakrifkan apabila kekayaan S = 1. Kekayaan ialah bilangan ciri bukan sifar, bukan semestinya spesies berbeza.","丰富度 S = 1 时 J 无定义。丰富度是观测到的非零特征数，不一定代表不同物种。")+'</p></section>'+
 '<section class="card data-panel"><div class="sectionhead"><h2>'+L("Between-sample dissimilarity")+'</h2><button class="btn secondary" data-action="export-beta">'+L("Export distance CSV")+'</button></div><p class="subtle">'+t("Bray–Curtis calculated on normalized relative composition (not raw count depth). 0 = identical relative composition; 1 = no shared positive features.","Bray–Curtis menggunakan komposisi relatif ternormal. 0 = komposisi sama; 1 = tiada ciri positif yang dikongsi.","基于归一化相对组成计算 Bray–Curtis 距离。0 表示组成相同，1 表示无共有非零特征。")+'</p><div class="distance-scale"><span>0.000</span><i></i><span>1.000</span></div><div class="data-table-wrap"><table class="data-table distance"><thead><tr><th>'+t("Sample","Sampel","样品")+'</th>'+r.samples.map(s=>'<th data-user-text>'+esc(s.label)+'</th>').join('')+'</tr></thead><tbody>'+r.samples.map((s,i)=>'<tr><th data-user-text scope="row">'+esc(s.label)+'</th>'+r.distance[i].map(d=>'<td style="background:hsl(155 28% '+(95-47*d)+'%);color:'+(d>.78?'#fff':'#193b2e')+'">'+fmt(d)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>'+
 note(t("Educational descriptive analysis: relative abundance is compositional and does not measure absolute cells. Sequencing depth, marker choice, batch effects and sampling design matter. Higher diversity does not prove healthier soil. No significance tests, normalization for research inference, or taxonomic classification is provided.","Analisis deskriptif pendidikan: kelimpahan relatif bersifat komposisi dan tidak mengukur bilangan sel mutlak. Kedalaman jujukan, reka bentuk pensampelan dan kesan kelompok penting. Kepelbagaian tinggi tidak membuktikan tanah lebih sihat.","教育性描述分析：相对丰度为组成数据，不代表绝对细胞数量。测序深度、标记、批次效应和采样设计均有影响。多样性较高不意味着土壤更健康；不提供显著性检验或分类鉴定。"))+'<div class="card"><h2>'+L("Evidence and reading")+'</h2>'+refList(["alpha","beta","qiime"])+'</div>';
}
function runAbundance(source="table"){
 abundanceImportToken++;
 abundanceText=$('#abundance-csv').value;abundanceDemo=isDemoCSV(abundanceText);
 try{abundanceResult=analyzeAbundance(abundanceText);abundanceError=""}catch(e){abundanceResult=null;abundanceError=e.message}
 $('#data-label').textContent=abundanceDemo?L("Fictional example data"):t("User table","Jadual pengguna","用户表格");
 $('#data-error').textContent=abundanceError;$('#data-results').innerHTML=abundanceResults();
 const feedback=$('#data-feedback');
 feedback.textContent=abundanceResult&&!abundanceError?(source==="demo"?t("✓ Sample data loaded and analysed.","✓ Data contoh dimuatkan dan dianalisis.","✓ 示例数据已加载并完成分析。"):t("✓ Table analysed successfully.","✓ Jadual berjaya dianalisis.","✓ 表格分析完成。")):"";
 if(feedback.textContent){
  feedback.focus({preventScroll:true});
  feedback.scrollIntoView({block:"start",behavior:"auto"});
 }
}
async function importAbundanceFile(file,input){
 const token=++abundanceImportToken, current=()=>page==="microbiome"&&token===abundanceImportToken&&$("#csv-file")===input;
 $("#data-error").textContent="";$("#data-feedback").textContent="";
 if(file.size>1500000){$("#data-error").textContent=t("CSV exceeds 1.5 MB.","CSV melebihi 1.5 MB.","CSV 超过 1.5 MB。");return}
 $("#data-feedback").textContent=t("Reading CSV…","Membaca CSV…","正在读取 CSV…");
 try{const contents=await file.text();if(!current())return;$("#abundance-csv").value=contents;runAbundance("import")}
 catch{if(current()){$("#data-feedback").textContent="";$("#data-error").textContent=t("Could not read CSV.","CSV tidak dapat dibaca.","无法读取 CSV。")}}
}
function csvField(x){let s=String(x??"");if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function downloadCSV(filename,rows){
 let payload="\uFEFF"+rows.map(r=>r.map(csvField).join(",")).join("\r\n");
 const url=URL.createObjectURL(new Blob([payload],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportAbundance(kind){
 const r=abundanceResult;if(!r||abundanceError)return;
 if(kind==="alpha")downloadCSV("AgriMicro_alpha_diversity.csv",[["sample","total","richness","shannon_ln","simpson_1_minus_D","pielou_evenness"],...r.samples.map(s=>[s.label,s.total,s.richness,fmt(s.shannon,6),fmt(s.simpson,6),fmt(s.evenness,6)])]);
 else downloadCSV("AgriMicro_bray_curtis_relative.csv",[["sample",...r.samples.map(s=>s.label)],...r.samples.map((s,i)=>[s.label,...r.distance[i].map(x=>fmt(x,6))])]);
}
/* Educational diagrams: viral particles are not simulated optical specimens. */
function paintVirus(canvas,m,showLabel=true){
 const c=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
 c.fillStyle="#19332d";c.fillRect(0,0,w,h);c.save();c.translate(w/2,h/2-7);
 const r=Math.min(w,h)*.23;c.strokeStyle="#cbe4bc";c.fillStyle="#6baa87";c.lineWidth=2;
 const polygon=(cx,cy,size)=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i;const x=cx+Math.cos(a)*size,y=cy+Math.sin(a)*size;if(!i)c.moveTo(x,y);else c.lineTo(x,y)}c.closePath();c.fill();c.stroke();c.beginPath();c.arc(cx,cy,size*.4,0,Math.PI*2);c.stroke()};
 if(m.shape==="virus-flex"||m.shape==="virus-rod"){c.beginPath();for(let i=0;i<80;i++){const x=-r*1.9+i*r*3.8/79,y=m.shape==="virus-flex"?Math.sin(i/9)*r*.5:0;if(i)c.lineTo(x,y);else c.moveTo(x,y)}c.lineWidth=r*.18;c.strokeStyle="#6baa87";c.stroke();c.lineWidth=1;c.strokeStyle="#e0f0d2";c.stroke()}else if(m.shape==="virus-twin"){polygon(-r*.62,0,r*.85);polygon(r*.62,0,r*.85)}else{polygon(0,0,r);polygon(-r*1.7,-r*.4,r*.4);polygon(r*1.62,r*.6,r*.4)}
 c.restore();if(showLabel){c.fillStyle="#d7e9d6";const vf=Math.min(canvasUnits(canvas,17),Math.round(h/7));c.font="600 "+vf+"px sans-serif";c.textAlign="center";c.fillText(t("VIRAL PARTICLE SCHEMATIC","SKEMA ZARAH VIRUS","病毒颗粒示意图"),w/2,h-Math.round(vf*.55),w-14)}
}
const noteStatuses=["Recorded","Follow-up","Reviewed"];
function validCounts(inspected,affected){if(inspected===""&&affected==="")return true;return /^\d+$/.test(String(inspected))&&/^\d+$/.test(String(affected))&&Number.isSafeInteger(+inspected)&&Number.isSafeInteger(+affected)&&+inspected>0&&+affected>=0&&+affected<=+inspected}
function noteFields(n){
 return '<div class="control"><label for="nstatus">'+L("Follow-up status")+'</label><select id="nstatus">'+noteStatuses.map(s=>'<option value="'+s+'" '+((n.status||"Recorded")===s?'selected':'')+'>'+L(s)+'</option>').join('')+'</select></div><div class="note-count-inputs"><div class="control"><label for="ninspected">'+L("Plants inspected")+'</label><input id="ninspected" type="number" min="1" step="1" inputmode="numeric" value="'+esc(n.inspected??"")+'"></div><div class="control"><label for="naffected">'+L("Plants showing signs")+'</label><input id="naffected" type="number" min="0" step="1" inputmode="numeric" value="'+esc(n.affected??"")+'"></div></div><p class="subtle">'+t("Optional counts describe observed signs, not confirmed disease incidence.","Kiraan pilihan menggambarkan tanda diperhatikan, bukan insiden penyakit disahkan.","可选计数仅描述观察症状，不代表确诊发病率。")+'</p>';
}
function noteFilterFields(){return '<div class="note-filters"><input type="search" id="notes-search" placeholder="'+L("Search field observations...")+'" aria-label="'+L("Search field observations...")+'" value="'+esc(noteQuery)+'"><select id="notes-status" aria-label="'+L("Follow-up status")+'">'+["All statuses",...noteStatuses].map(s=>'<option value="'+s+'" '+(noteStatusFilter===s?'selected':'')+'>'+L(s)+'</option>').join('')+'</select></div><p class="subtle" id="notes-count"></p>'}
function noteMetadata(x){let count=validCounts(x.inspected??"",x.affected??"")&&x.inspected!==""&&x.inspected!=null?'<span class="incidence-tag">'+L("Observed incidence")+': '+esc(x.affected)+' / '+esc(x.inspected)+' ('+fmt(100*x.affected/x.inspected,1)+'%)</span>':'';return '<div class="note-meta"><span class="status-tag">'+esc(L(noteStatuses.includes(x.status)?x.status:'Recorded'))+'</span>'+count+'</div>'}
function filterNotes(){let q=noteQuery.trim().toLowerCase(),visible=0;document.querySelectorAll("[data-note-entry]").forEach(el=>{const n=notesRead().find(x=>x.id===el.dataset.noteEntry);let ok=n&&(noteStatusFilter==="All statuses"||(n.status||"Recorded")===noteStatusFilter)&&(!q||[n.crop,n.location,n.observation,n.tags,n.date,profileById(n.organism)?.name,L(n.status||"Recorded")].join(" ").toLowerCase().includes(q));el.hidden=!ok;if(ok)visible++});$('#notes-count').textContent=visible+" / "+notesRead().length;}
function v3Click(d){
 if(d.conditioncrop){conditionCrop=d.conditioncrop;conditionPart="All plant parts";conditionQuery="";go("conditions");return true}
 if(d.conditionnote){const c=conditions.find(x=>x.id===d.conditionnote);if(c){notebookDraft={...blankNote(),crop:c.crop,organism:c.organism,observation:"",status:"Recorded"};notebookMessage=t("Reference crop and organism selected; record your own observations, not a diagnosis.","Tanaman dan organisma rujukan dipilih; rekod pemerhatian sendiri, bukan diagnosis.","已选择参考作物和微生物；请记录您的实际观察，不作诊断。");go("notebook")}return true}
 if(d.action==="import-data"){$("#csv-file").click();return true}
 if(d.action==="analyze-data"){runAbundance();return true}
 if(d.action==="demo-data"){$("#abundance-csv").value=demoCSV();$("#csv-file").value="";runAbundance("demo");return true}
 if(d.action==="export-alpha"||d.action==="export-beta"){exportAbundance(d.action==="export-alpha"?"alpha":"beta");return true}
 return false
}
function v3Bind(){
 if(page==="conditions"){
  conditionResults();$("#condition-crop").addEventListener("change",e=>{conditionCrop=e.target.value;conditionResults()});$("#condition-part").addEventListener("change",e=>{conditionPart=e.target.value;conditionResults()});$("#condition-query").addEventListener("input",e=>{conditionQuery=e.target.value;conditionResults()});
 }
 if(page==="microbiome"){
  $("#abundance-csv").addEventListener("input",e=>{abundanceImportToken++;abundanceText=e.target.value;abundanceDemo=isDemoCSV(abundanceText);abundanceResult=null;abundanceError="";$("#data-results").innerHTML="";$("#data-label").textContent=abundanceDemo?L("Fictional example data"):t("User table","Jadual pengguna","用户表格");$("#data-error").textContent="";$("#data-feedback").textContent=""});
  $("#csv-file").addEventListener("change",e=>{const f=e.target.files?.[0];if(!f)return;e.target.value="";importAbundanceFile(f,e.target)});
 }
 if(page==="notebook"){filterNotes();$("#notes-search").addEventListener("input",e=>{noteQuery=e.target.value;filterNotes()});$("#notes-status").addEventListener("change",e=>{noteStatusFilter=e.target.value;filterNotes()})}
}
