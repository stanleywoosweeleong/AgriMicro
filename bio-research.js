/* v3.6.1: strain-specific biological and non-target research.
   Observations from one experiment are not independent confirmations. */
Object.assign(refs,{
 bioHG824:["Food Microbiology (2024) · B. velezensis HG-8-2 against C. scovillei","https://doi.org/10.1016/j.fm.2024.104613","Laboratory and harvested fruit"],
 bioLY724:["(2024) · Capsicum endophyte LY7 and prochloraz against chilli anthracnose","https://pmc.ncbi.nlm.nih.gov/articles/PMC10970894/","Laboratory and field, single isolate and combination"],
 bioFalse20:["(2020) · Screening rice endophytic bacteria against false smut","https://doi.org/10.1088/1755-1315/559/1/012007","Field study"],
 bioBanana106:["(2010) · B. subtilis B106 and banana diseases","https://doi.org/10.1016/j.biocontrol.2010.05.001","Postharvest study"],
 bioBrown26:["(2026) · B. velezensis and rice resistance to brown spot","https://pmc.ncbi.nlm.nih.gov/articles/PMC12898680/","Laboratory and greenhouse"],
 protectPBAT:["(2017) · Fungicide compatibility with T. harzianum PBAT-21","https://indianjournals.com/article/prj-29-1-007","Laboratory study"],
 protectArain22:["Arain et al. (2022) · T. harzianum compatibility with commercial fungicides","https://doi.org/10.33866/phytopathol.034.02.0763","Laboratory study"]
});
const chilliPost="Chilli · postharvest anthracnose", bananaPost="Banana · postharvest fruit anthracnose", riceFalse="Rice · false smut", riceBrown="Rice · brown spot";
Object.assign(studyScopeLabels,{
 "Potato · bacterial blackleg":["Kentang · kaki hitam bakteria","马铃薯 · 细菌性黑肫病"],
 "Strawberry · anthracnose":["Strawberi · antraknos","草莓 · 炭疛病"],
 "Tomato · postharvest grey mould":["Tomato · kulapuk kelabu lepas tuai","番茄 · 采后灰霉病"],
 [chilliPost]:["Cili · antraknos lepas tuai","辣椒 · 采后炭疽病"],
 [bananaPost]:["Pisang · antraknos buah lepas tuai","香蕉 · 采后果实炭疽病"]
});
function addBioResearch(id,pathogen,context,agent,profiles,identity,grade,outcome,source,setting,mechanism,finding,limit){
 B(id,pathogen,context,agent,profiles,identity,grade,setting[0],outcome,mechanism[0],finding[0],limit[0],source);
 Object.assign(bioRows.at(-1),{settingI18n:setting,mechanismI18n:mechanism,findingI18n:finding,limitI18n:limit});
}
const harvestedLimit=["Harvested fruit and extracted metabolites are not living-plant field control. This is not a product or application recommendation.","Buah lepas tuai dan metabolit diekstrak bukan kawalan ladang pokok hidup. Bukan cadangan produk atau aplikasi.","采后果实和提取的代谢物不等于活体植株田间防治，不是产品或施用建议。"];
const hgMechanism=["Culture filtrate and crude lipopeptide extracts; damage to fungal hyphae and membranes was investigated.","Filtrat kultur dan ekstrak lipopeptida mentah; kerosakan hifa dan membran kulat dikaji.","培养滤液及粗脂肽提取物；研究了真菌菌丝及膜损伤。"];
addBioResearch("hg82-lab","cscovillei",chilliPost,"Bacillus velezensis HG-8-2",["velezensis"],"named","D","support","bioHG824",
 ["Laboratory growth and germination assays","Ujian pertumbuhan dan percambahan makmal","实验室生长及萌发试验"],hgMechanism,
 ["The crude lipopeptide extract inhibited mycelial growth (EC₅₀ 28.48 ± 1.45 µg/mL); germination was also inhibited.","Ekstrak lipopeptida mentah merencat pertumbuhan miselium (EC₅₀ 28.48 ± 1.45 µg/mL); percambahan turut terencat.","粗脂肽提取物抑制菌丝生长（EC₅₀ 28.48 ± 1.45 µg/mL），亦抑制萌发。"],
 ["The value is an experimental sensitivity measure of an extract, not a field rate or evidence for all live strains.","Nilai ialah ukuran kepekaan ekstrak, bukan kadar ladang atau bukti semua strain hidup.","该数值是提取物的实验敏感性指标，不是田间用量，也不适用于所有活菌株。"]);
addBioResearch("hg82-fruit","cscovillei",chilliPost,"Bacillus velezensis HG-8-2",["velezensis"],"named","C","support","bioHG824",
 ["Harvested pepper fruit assay","Ujian buah cili lepas tuai","采后辣椒果实试验"],hgMechanism,
 ["Pretreated harvested fruit developed less disease and smaller lesions in the extract experiment.","Buah lepas tuai yang dirawat awal mengalami kurang penyakit dan lesi lebih kecil dalam ujian ekstrak.","提取物预处理后的采收果实发病减少、病斑缩小。"],harvestedLimit);
addBioResearch("ly7-lab","cscovillei","Chilli · anthracnose","Bacillus velezensis LY7",["velezensis"],"named","D","support","bioLY724",
 ["Laboratory antagonism assay","Ujian antagonisme makmal","实验室拮抗试验"],
 ["Antagonism against the tested anthracnose isolate.","Antagonisme terhadap isolat antraknos diuji.","对试验炭疽菌株的拮抗。"],
 ["LY7 inhibited fungal growth by 83.52% under the laboratory conditions.","LY7 merencat pertumbuhan kulat sebanyak 83.52% dalam keadaan makmal.","LY7 在该实验室条件下对真菌生长的抑制率为 83.52%。"],
 ["Laboratory growth inhibition is not the percentage of crop disease controlled in the field.","Perencatan pertumbuhan makmal bukan peratus kawalan penyakit tanaman di ladang.","实验室生长抑制率不等于作物田间病害防效。"]);
addBioResearch("ly7-field-alone","cscovillei","Chilli · anthracnose","Bacillus velezensis LY7",["velezensis"],"named","B","support","bioLY724",
 ["Field experiment, the bacterium applied on its own","Eksperimen ladang, bakteria digunakan bersendirian","田间试验，单独施用该细菌"],
 ["Biological antagonism without an added fungicide.","Antagonisme biologi tanpa fungisid tambahan.","不加杀菌剂的生物抮抗。"],
 ["LY7 sprayed on its own gave 54.26 ± 4.70% control in the 2021 field trial, against 63.97% for prochloraz alone and 72.09 ± 5.15% for LY7 plus prochloraz. So the bacterium does work in the field on its own, just less well than the chemical in this trial.","LY7 yang disembur bersendirian memberi kawalan 54.26 ± 4.70% dalam ujian ladang 2021, berbanding 63.97% bagi prochloraz sahaja dan 72.09 ± 5.15% bagi LY7 bersama prochloraz. Jadi bakteria itu memang berkesan di ladang secara bersendirian, cuma kurang daripada bahan kimia dalam ujian ini.","2021 年田间试验中，单喷 LY7 的防效为 54.26 ± 4.70%，单用 prochloraz 为 63.97%，LY7 配 prochloraz 为 72.09 ± 5.15%。可见该细菌单用在田间确实有效，只是在这次试验中不如化学药剂。"],
 ["One crop, one region and one season, with a chilli anthracnose isolate. It does not establish a rate, a spray interval or a result on durian or any other crop.","Satu tanaman, satu kawasan dan satu musim, dengan isolat antraknos cili. Ia tidak menetapkan kadar, selang semburan atau keputusan pada durian atau tanaman lain.","仅一种作物、一个地区、一个季节，所用为辣椒炭疽菌株。不能据此确定用量、喷药间隔，也不能推定在榴莲或其他作物上的效果。"]);
addBioResearch("ly7-field-combination","cscovillei","Chilli · anthracnose","Bacillus velezensis LY7 + prochloraz",["velezensis"],"mixture","B","support","bioLY724",
 ["Field comparison of a tested biological–chemical combination","Perbandingan ladang kombinasi biologi–kimia diuji","试验生物—化学组合田间对比"],
 ["Biological antagonism combined with the tested fungicide.","Antagonisme biologi digabungkan dengan fungisid diuji.","生物拮抗与试验杀菌剂结合。"],
 ["The strongest field control in the experiment was reported for a particular LY7–prochloraz combination. The study also reported weaker standalone bacterial protective and therapeutic effects than prochloraz in its in vitro tests.","Kawalan ladang tertinggi dilaporkan untuk kombinasi LY7–prochloraz tertentu; ujian in vitro turut melaporkan kesan perlindungan dan rawatan bakteria sahaja lebih rendah daripada prochloraz.","试验中某个 LY7 与 prochloraz 组合的田间防效最佳；体外试验中单独使用细菌的保护及治疗效果则低于 prochloraz。"],
 ["Only the tested combination is supported here: no universal compatibility, mixing recipe or local approval can be inferred. LY7 on its own was measured in the same trial and has its own record.","Hanya kombinasi yang diuji disokong; tiada kesimpulan keberkesanan ladang tunggal, keserasian umum, resipi campuran atau kelulusan tempatan.","仅支持该试验组合；不推断单剂田间防效、通用相容性、混配方法或当地批准。"]);
for(const [id,n] of [["REB01",81.48],["REB32",72.05],["REB42",76.76]]){
 addBioResearch("false-"+id,"falseSmut",riceFalse,"Rice endophytic bacterium "+id,[],"named","B","support","bioFalse20",
 ["Rice field experiment (three isolates in the same study)","Eksperimen ladang padi (tiga isolat kajian sama)","水稻田间试验（同一研究的三株分离菌）"],
 ["Screened endophytic bacterial antagonist.","Antagonis bakteria endofit yang disaring.","筛选获得的内生拮抗细菌。"],
 ["The study reported "+n+"% control efficacy for "+id+" against false smut.","Kajian melaporkan keberkesanan kawalan "+n+"% bagi "+id+" terhadap bintil palsu padi.","该研究报告 "+id+" 对稻曲病的防效为 "+n+"%。"],
 ["Species identity is not captured in this register. Parallel isolates from one experiment are not independent trials. Local registration and reproducibility remain unverified.","Identiti spesies tidak direkodkan. Isolat selari daripada satu eksperimen bukan percubaan bebas. Pendaftaran tempatan dan kebolehulangan belum disahkan.","本库未收录物种鉴定；同一试验的不同菌株不属于独立试验。当地登记及可重复性未核实。"]);
}
addBioResearch("banana-b106","cmusae",bananaPost,"Bacillus subtilis B106",["bacillus"],"named","C","support","bioBanana106",
 ["Postharvest banana anthracnose experiment","Eksperimen antraknos pisang lepas tuai","香蕉采后炭疽病试验"],
 ["Antagonism of the tested bacterial isolate.","Antagonisme isolat bakteria diuji.","试验菌株的拮抗作用。"],
 ["The reported postharvest anthracnose control efficacy was 48.6%.","Keberkesanan kawalan antraknos lepas tuai dilaporkan 48.6%.","报告的采后炭疽病防效为 48.6%。"],
 ["Postharvest results cannot be transferred to orchard disease or other Bacillus strains.","Hasil lepas tuai tidak boleh dipindahkan kepada penyakit kebun atau strain Bacillus lain.","采后结果不可套用于果园病害或其他芽孢杆菌株。"]);
addBioResearch("brown-velezensis","bipolaris",riceBrown,"Bacillus velezensis OP938696.1",["velezensis"],"named","C","support","bioBrown26",
 ["Greenhouse assays; rice cultivars Rubelita and Predileta","Ujian rumah hijau; varieti padi Rubelita dan Predileta","温室试验；水稻品种 Rubelita 与 Predileta"],
 ["Antifungal activity and plant growth promotion investigated.","Aktiviti antikulat dan penggalakan pertumbuhan dikaji.","研究抗真菌活性及促生长作用。"],
 ["Disease severity fell by up to 60% and seedling vigour rose by 51% compared with infected controls, as reported in the greenhouse study.","Keterukan penyakit menurun sehingga 60% dan kecergasan anak benih meningkat 51% berbanding kawalan dijangkiti.","温室研究报告相对感染对照病害严重度最多降低 60%，幼苗活力提高 51%。"],
 ["Cultivar and growing conditions matter. Greenhouse responses are not evidence of field performance.","Varieti dan keadaan pertumbuhan penting. Respons rumah hijau bukan bukti prestasi ladang.","品种及生长条件影响结果；温室反应不代表田间表现。"]);
addBioResearch("brown-cereus","bipolaris",riceBrown,"Bacillus cereus OQ725688.1",[],"named","D","mixed","bioBrown26",
 ["Laboratory mycelial growth assay","Ujian pertumbuhan miselium makmal","实验室菌丝生长试验"],
 ["Growth inhibition of the brown spot fungus.","Perencatan pertumbuhan kulat bintik perang.","对胡麻叶斑病菌的生长抑制。"],
 ["This isolate gave approximately 95% mycelial inhibition in vitro; the greenhouse outcome favoured a different isolate in the study.","Isolat ini memberikan kira-kira 95% perencatan in vitro; hasil rumah hijau memihak kepada isolat lain dalam kajian.","该分离株在体外的菌丝抑制率约 95%；同一研究的温室结果以另一菌株表现更佳。"],
 ["B. cereus includes strains posing food-safety risks; laboratory antagonism is not evidence of safe agricultural use. No product recommendation.","B. cereus termasuk strain berisiko kepada keselamatan makanan; antagonisme makmal bukan bukti penggunaan pertanian selamat. Bukan cadangan produk.","蜡样芽孢杆菌包含具有食品安全风险的菌株；实验室拮抗不证明可安全农用，不推荐产品。"]);
Object.assign(atlasBioScopes,{ricefalse:[riceFalse],ricebrown:[riceBrown],bananaanth:[bananaPost],pepperanth:["Chilli · anthracnose",chilliPost]});

function addProtect(id,ingredient,kind,strain,source,setting,finding){
 protectionRows.push({id,ingredient,kind,strain,source,setting:setting[0],finding:finding[0],settingI18n:setting,findingI18n:finding});
}
const pbatSetting=["Laboratory study of PBAT-21","Kajian makmal PBAT-21","PBAT-21 实验室试验"];
addProtect("tricho","Mancozeb","conditional","T. harzianum PBAT-21","protectPBAT",pbatSetting,
 ["Compatibility was reported at a lower experimental exposure. Other isolates show inhibition; this is not a safe dilution or field rate.","Keserasian dilaporkan pada pendedahan eksperimen lebih rendah. Isolat lain menunjukkan perencatan; bukan pencairan atau kadar ladang selamat.","较低实验暴露下报告相容；其他菌株受到抑制。该结果不是安全稀释比例或田间用量。"]);
addProtect("tricho","Mandipropamid","conditional","T. harzianum PBAT-21","protectPBAT",pbatSetting,
 ["Compatibility depended on exposure: tolerance at the lower tested level, incompatibility at the higher level. Do not infer a safe application rate.","Keserasian bergantung pada pendedahan: toleransi pada tahap ujian lebih rendah, ketidakserasian pada tahap lebih tinggi. Jangan simpulkan kadar aplikasi selamat.","相容性取决于暴露：较低试验水平耐受，较高水平不相容；不可推断安全施用量。"]);
for(const [ingredient,kind,brand,n] of [["Difenoconazole","harm","Score",13.2],["Carbendazim","harm","Shincar",2.5],["Propiconazole","conditional","Tilt",47.9],["Copper hydroxide","conditional","Kocide",176.1],["Elemental sulfur","conditional","Thiovit Jet",753.1]]){
 addProtect("tricho",ingredient,kind,"T. harzianum isolate","protectArain22",
 ["Laboratory growth assay · "+brand+" formulation · isolate code not captured","Ujian pertumbuhan makmal · formulasi "+brand+" · kod isolat tidak direkodkan","实验室生长试验 · "+brand+" 制剂 · 未收录菌株编号"],
 ["The tested formulation inhibited growth (EC₅₀ "+n+" ppm). The value describes experimental sensitivity, not a safe application rate or strain-wide field compatibility.","Formulasi diuji merencat pertumbuhan (EC₅₀ "+n+" ppm). Nilai menggambarkan kepekaan eksperimen, bukan kadar aplikasi selamat atau keserasian semua strain di ladang.","试验制剂抑制生长（EC₅₀ "+n+" ppm）。数值为实验敏感性指标，并非安全施用量或所有菌株的田间相容性证明。"]);
}
addProtect("velezensis","Prochloraz","conditional","B. velezensis LY7","bioLY724",
 ["Comparative laboratory compatibility study; field combination also tested","Kajian keserasian perbandingan makmal; kombinasi ladang turut diuji","实验室相容性对比；亦测试田间组合"],
 ["Prochloraz was relatively more compatible than the other tested fungicides with LY7; a particular combined treatment was evaluated in the field. This does not establish compatibility for other strains or formulations.","Prochloraz lebih serasi secara relatif dengan LY7 berbanding fungisid lain diuji; kombinasi tertentu diuji di ladang. Ini tidak membuktikan keserasian strain atau formulasi lain.","Prochloraz 对 LY7 的相容性相对其他受试杀菌剂较好；田间评估了特定组合。这不证明其他菌株或制剂相容。"]);

/* Collateral impact is shown for the exact ingredient, independent of intended pathogen. */
function collateralProfiles(a){
 return microbes.filter(isBeneficialTarget).map(m=>({m,...protectionState(m,a)}));
}
function collateralImpactHTML(a){
 const all=collateralProfiles(a),risk=all.filter(x=>x.rows.length),unknown=all.filter(x=>!x.rows.length),priority={harm:0,mixed:1,conditional:2,tolerance:3};
 risk.sort((x,y)=>priority[x.kind]-priority[y.kind]||finderCompare(x.m.name,y.m.name));
 const affected=risk.filter(x=>["harm","mixed","conditional"].includes(x.kind)).length;
 const inspect=m=>'<button type="button" class="btn secondary protect-inspect" data-protect-profile="'+esc(m.id)+'" data-protect-ingredient="'+esc(a.name)+'">'+t("Check evidence","Semak bukti","查看证据")+' →</button>';
 return '<section class="protect-impact" data-collateral-impact="'+esc(a.name)+'"><div class="eff-title"><div><h3>'+t("Protect beneficial microbes","Lindungi mikrob bermanfaat","保护有益微生物")+'</h3><p>'+t("Non-target effects of this exact active ingredient","Kesan bukan sasaran perawis aktif ini","该有效成分的非靶标影响")+' · <b>'+esc(a.name)+'</b></p></div><span class="protect-status '+(affected?'protect-harm':'protect-unknown')+'">'+(affected?t("Caution: inhibition or conditional effects recorded","Awas: perencatan atau kesan bersyarat direkodkan","谨慎：已有抑制或条件性影响记录"):t("Safety not established","Keselamatan belum ditentukan","安全性尚未证实"))+'</span></div><div class="protect-overview"><span><b>'+risk.length+'</b> '+t("beneficial profiles with evidence","profil bermanfaat dengan bukti","个有证据的有益微生物")+'</span><span><b>'+unknown.length+'</b> '+t("without exact evidence","tanpa bukti khusus","个尚无特定证据")+'</span></div><p>'+t("A fungicide may suppress beneficial organisms even when it controls a pathogen. Results apply only to the tested strain, formulation and experimental conditions; no finding proves universal safety.","Fungisid boleh merencat organisma bermanfaat walaupun mengawal patogen. Hasil hanya untuk strain, formulasi dan keadaan diuji; tiada bukti keselamatan sejagat.","杀菌剂即使对病原有效，也可能抑制有益微生物。结果仅适用于试验菌株、制剂与条件，不证明普遍安全。")+'</p>'+
 (risk.length?'<div class="protect-impact-list">'+risk.map(x=>'<article class="protect-impact-row"><div><b>'+organismHTML(x.m)+'</b><div class="protect-impact-badges">'+protectionBadge(x.kind)+'</div><small>'+x.rows.length+' '+t("observations","pemerhatian","条观察")+' · '+esc([...new Set(x.rows.map(r=>r.strain))].join("; "))+'</small></div>'+inspect(x.m)+'</article>').join("")+'</div>':'<div class="protect-unknown-box"><b>'+t("No exact compatibility observations for this ingredient yet. Unknown does not mean safe.","Belum ada pemerhatian keserasian khusus perawis ini. Tidak diketahui bukan bermakna selamat.","本库暂无该成分的特定相容性观察。未知不等于安全。")+'</b></div>')+
 (unknown.length?'<details class="protect-unknown-list"><summary>'+t("Check beneficial microbes with no exact evidence","Semak mikrob bermanfaat tanpa bukti khusus","查看尚无特定证据的有益微生物")+' ('+unknown.length+')</summary><div class="protect-impact-list">'+unknown.sort((x,y)=>finderCompare(x.m.name,y.m.name)).map(x=>'<article class="protect-impact-row"><div><b>'+organismHTML(x.m)+'</b><div>'+protectionBadge("unknown")+'</div></div>'+inspect(x.m)+'</article>').join("")+'</div></details>':'')+
 '<p class="protect-impact-foot">'+t("Before combining products or changing timing, verify the exact strain, formulation and approved labels; seek product-specific compatibility guidance. Do not infer a safe mixing ratio or interval.","Sebelum menggabungkan produk atau mengubah masa, semak strain, formulasi dan label diluluskan; dapatkan panduan keserasian khusus produk. Jangan anggap nisbah campuran atau sela masa selamat.","混配或调整施用时间前，核实菌株、制剂及批准标签，并查询产品专属相容性资料。不可推断安全混配比例或间隔。")+'</p></section>';
}
function openCollateralProfile(id,name){
 const m=profileById(id),a=ingredientEntry(name);
 if(!isBeneficialTarget(m)||!a)return false;
 resetPathogenFinder(id);selectEfficacyPathogen(id);setEvidenceIngredient(a.name);go("fungicides");$("#eff-summary")?.scrollIntoView?.({block:"start"});return true;
}
