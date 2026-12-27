/* AgriMicro efficacy register. Evidence is scoped to ingredient, pathogen, crop and study;
   never extrapolate a group to all its ingredients. No application rates or product approval. */
Object.assign(refs,{
 fracphenylamide:["FRAC · Phenylamides: target and cross-resistance","https://www.frac.info/frac-teams/expert-fora/phenylamides/","Resistance-management guidance"],
 durianmetal93:["Lee & Teoh (1993) · Durian feeder root rot and metalaxyl","https://agris.fao.org/search/en/records/64735b9c53aa8c89630878f2","MARDI conference abstract · Selangor, Malaysia"],
 durianres21:["Kongtragoul et al. (2021) · Metalaxyl resistance in durian diseases","https://doi.org/10.3390/horticulturae7100375","Detached-leaf trial · Thailand"],
 papayaroot08:["Vawdrey (2008) · Management of papaya diseases in north Queensland, Tables 4–5","https://era.dpi.qld.gov.au/id/eprint/15401/1/Management%20of%20papaya%20diseases%20in%20north%20Queensland_PP05001_2008_vawdrey.pdf","Government research report · field trials, Australia"],
 durian1994:["Bannaphoomi et al. (1994) · Durian fruit rot, preharvest field experiments","https://li01.tci-thaijo.org/index.php/anres/article/view/241421","Field study · Thailand"],
 durianres23:["Somnuek et al. (2023) · Fungicide resistance in durian P. palmivora","https://li04.tci-thaijo.org/index.php/IJAT/article/view/10233","Isolate survey · Thailand"],
 durianres25:["Kongtragoul et al. (2025) · Metalaxyl-M and dimethomorph sensitivity","https://doi.org/10.55003/cast.2025.263899","Isolate survey · Thailand"],
 durianroot26:["Characterization and chemical management of durian root rot (2026), section 3.3","https://pmc.ncbi.nlm.nih.gov/articles/PMC13609522/","Laboratory sensitivity · China"],
 steroloom:["Sterol biosynthesis in oomycete pathogens (2010)","https://pmc.ncbi.nlm.nih.gov/articles/PMC2881271/","Target biology review"],
 riceblast81:["Shiba & Nagata (1981) · Tricyclazole in rice blast","https://doi.org/10.3186/jjphytopath.47.662","Plant experiment · Japan"],
 riceblast17:["Neelakanth et al. (2017) · In vitro and in vivo rice blast fungicide evaluation","https://ijpab.com/Abstract.php?a=36&issue=3&vol=5","Field trial · India"],
 riceblight07:["Groth & Bond (2007) · Cultivars and fungicides in rice sheath blight","https://doi.org/10.1094/PDIS-91-12-1647","Field trials · Louisiana, USA"],
 riceval83:["Validamycin A and infection of R. solani in rice sheaths (1983)","https://doi.org/10.3186/jjphytopath.49.689","Plant experiment · Japan"],
 pepper15:["Babadoost et al. (2015) · Phytophthora blight of pepper","https://doi.org/10.17660/ActaHortic.2015.1105.9","Crop efficacy research"],
 pineapple25:["Srisaenyong et al. (2025) · P. nicotianae and pineapple heart rot","https://li01.tci-thaijo.org/index.php/anres/article/view/266991","Lab and field research · Thailand"],
 sigatoka18:["Reduced DMI sensitivity in P. fijiensis (2018)","https://pmc.ncbi.nlm.nih.gov/articles/PMC6637983/","Sensitivity and cross-resistance"],
 fracbanana24:["FRAC Banana Working Group (2024) · Resistance monitoring","https://www.frac.info/media/stcjew2l/banana-wg-minutes-2024-english.pdf","Technical use and monitoring report"],
 ganocontrol13:["Detection and control of G. boninense: strategies and perspectives (2013)","https://pmc.ncbi.nlm.nih.gov/articles/PMC3824713/","Review · oil palm"],
 gano22:["Supramani et al. (2022) · Basal stem rot management review","https://knova.um.edu.my/research_publications_2021_2025/1012/","Review · oil palm"],
 tr4ippc23:["IPPC (2023) · Prevention, preparedness and response guidelines for Fusarium TR4","https://assets.ippc.int/static/media/files/publication/en/2023/11/5.9.2_Guidelines_Foc_R4T.pdf","International phytosanitary guidance"],
 lateblightuc:["UC IPM · Tomato late blight","https://ipm.ucanr.edu/agriculture/tomato/late-blight/","Extension · California"],
 powderyuc:["UC IPM · Cucurbit powdery mildew","https://ipm.ucanr.edu/agriculture/cucurbits/powdery-mildew/","Extension · California"],
 cyazo02:["Mitani et al. (2002) · Cyazofamid on tomato and cucumber oomycete diseases","https://doi.org/10.1002/ps.430","Plant efficacy tests"],
 botrytis15:["Konstantinou et al. (2015) · B. cinerea resistance profiles","https://doi.org/10.1094/PDIS-04-14-0373-RE","Isolate survey · Greece"],
 botrytis16:["Multiple fungicide resistance in German horticulture (2016)","https://pmc.ncbi.nlm.nih.gov/articles/PMC5206850/","Detached leaf and plant experiments · Germany"],
 botrytis22:["Chen et al. (2022) · Fludioxonil resistance on tomato","https://doi.org/10.1094/PDIS-07-21-1446-RE","Isolate survey · China"],
 pepperres01:["Parra & Ristaino (2001) · Mefenoxam and metalaxyl resistance in P. capsici","https://doi.org/10.1094/PDIS.2001.85.10.1069","Isolate survey · USA"],
 altqoi08:["Rosenzweig et al. (2008) · QoI resistance and potato early blight","https://doi.org/10.1094/PDIS-92-4-0561","Field and isolate research · Wisconsin"],
 altsdhi13:["Gudmestad et al. (2013) · SDHI sensitivity and resistance in A. solani","https://doi.org/10.1094/PDIS-12-12-1176-RE","Isolate research · USA"],
 altbos21:["Rapid emergence of boscalid resistance in A. solani (2021)","https://doi.org/10.1007/s10658-021-02403-8","Laboratory and field studies · Sweden"],
 sclero16:["Dry bean white mold fungicide efficacy (2016)","https://www.sciencedirect.com/science/article/abs/pii/S0261219415301897","Four field trials · Ontario, Canada"],
 sclero18:["Fluazinam baseline sensitivity and efficacy against S. sclerotiorum (2018)","https://doi.org/10.1111/jph.12774","Lab and field · Henan, China"],
 cnym22:["Usman et al. (2022) · C. nymphaeae sensitivity and fludioxonil resistance","https://doi.org/10.1094/PDIS-05-21-0993-RE","Peach isolate survey · China"],
 cnym20:["Colletotrichum species associated with apple anthracnose in South Korea (2020)","https://doi.org/10.1094/PDIS-01-20-0050-RE","Lab · apple isolates"],
 fraclist24:["FRAC code list (2024)","https://www.frac.info/media/3fnd3k4t/frac-code-list-2024.pdf","Classification, not efficacy"],
 fracbenzim:["FRAC · Benzimidazoles (MBC fungicides): spectrum","https://www.frac.info/frac-teams/expert-fora/benzimidazoles/","Spectrum statement: oomycetes are not controlled"]
});
const evidenceGroupsExtra=[
 ["21","QiI respiration inhibitors","Cyazofamid","Mitochondrial complex III, Qi site","respiration","Oomycete","Blocks respiration at the inner quinone site in sensitive targets.","Resistance can occur; verify the pathogen and isolate."],
 ["29","Oxidative phosphorylation uncouplers","Fluazinam","Oxidative phosphorylation / energy coupling","respiration","Both","Disrupts the coupling of respiration with ATP production.","Activity depends on species and formulation."],
 ["43","Benzamide / spectrin-like protein localisation","Fluopicolide, fluopimomide","Spectrin-like protein localisation","signal","Oomycete","Disrupts organisation of spectrin-like proteins in susceptible oomycetes.","Not a universal oomycete treatment."],
 ["P07","Phosphonates","Fosetyl-Al, Phosphonic acid","Host defence and direct effects; not a single established cellular target","host","Oomycete","May influence host defence and pathogen development; the contribution depends on context.","Previously FRAC 33. Laboratory and whole-plant responses can differ."],
 ["U18","Glucopyranosyl antibiotics","Validamycin A","Trehalase inhibition; overall mode not fully resolved","metabolism","Fungus","Can interfere with trehalose metabolism and fungal growth.","Previously FRAC 26; not a general cure for all fungal diseases."]
];
function expandFungicideGroups(){
 for(const [code,name,ingredients,target,targetType,scope,effect,limit] of evidenceGroupsExtra)fungicideGroups.push({code,name,ingredients,target,targetType,scope,effect:[effect,effect,effect],limit,refs:["fraclist24"]});
 fungicideGroups.find(g=>g.code==="3").ingredients += ", Propiconazole, Cyproconazole, Triflumizole, Prochloraz";
 fungicideGroups.find(g=>g.code==="7").ingredients += ", Flutolanil, Penthiopyrad";
}
const efficacyRows=[];
function evidence(pathogen,ingredient,kind,source,context,finding){efficacyRows.push({pathogen,ingredient,kind,source,context,finding});}
const E=evidence;
const durian="Durian root rot · China · in vitro mycelial growth";
for(const [ai,range] of [["Oxathiapiprolin","0.000018–0.00028"],["Mandipropamid","0.012–0.013"],["Fluopicolide","0.08–0.99"],["Chlorothalonil","0.08–0.78"],["Dimethomorph","0.14–0.18"],["Azoxystrobin","0.20–0.56"],["Pyraclostrobin","0.13–0.28"],["Fluopimomide","0.21–1.23"],["Cyazofamid","0.58–1.50"],["Fluazinam","1.02–1.98"]]){
 E("phytophthora",ai,"lab","durianroot26",durian,"Mycelial inhibition was documented; EC₅₀ "+range+" µg/mL in tested isolates. No orchard-field conclusion from this assay.");
}
E("phytophthora","Metalaxyl-M (mefenoxam)","limited","durianroot26",durian,"Lower sensitivity than several other ingredients in the same experiment (EC₅₀ 1.74–11.13 µg/mL).");
E("phytophthora","Mancozeb","limited","durianroot26",durian,"Relatively weak inhibition in this experiment (EC₅₀ 7.96–16.52 µg/mL).");
E("phytophthora","Metalaxyl","resistance","durianres23","Durian rot · eastern/southern Thailand · 40 isolates","24 of 40 isolates were classified resistant using the authors’ threshold.");
E("phytophthora","Mancozeb","resistance","durianres23","Durian rot · eastern/southern Thailand · 40 isolates","25 of 40 isolates were classified resistant using the authors’ threshold.");
E("phytophthora","Fosetyl-Al","resistance","durianres23","Durian rot · eastern/southern Thailand · 40 isolates","All 40 isolates had EC₅₀ above 1,000 mg/L in vitro. This assay does not measure host-mediated protection.");
// The 2025 study's Table 4 counts (rather than its rounded abstract percentages).
// Two observations from one study represent sensitivity and resistance, NOT independent trials.
const thaiDurian25="Durian fruit, stem and branch rot · Thailand · laboratory sensitivity of 141 field isolates";
const thaiDurian25I18n=[thaiDurian25,"Reput buah, batang dan dahan durian · Thailand · kepekaan makmal 141 pencilan ladang","榴莲果、茎、枝腐病 · 泰国 · 141 株田间菌株的实验室敏感性"];
E("phytophthora","Metalaxyl-M (mefenoxam)","lab","durianres25",thaiDurian25,"Table 4 counts 33 of the 81 southern isolates and 28 of the 60 eastern isolates as sensitive to metalaxyl-M (EC₅₀ below 1 mg/L). The paper’s own results text says 38 eastern isolates were sensitive, and the two figures are not reconciled, so read the sensitive share as about four in ten. This is isolate sensitivity in the laboratory, not a treated-orchard trial.");
/* Read from Table 4 and section 3.2 of the paper itself, on the publisher’s site. The
   earlier wording followed the abstract’s "Met-MR" label and called this reduced
   sensitivity; the table shows most of the southern isolates were resistant outright. */
E("phytophthora","Metalaxyl-M (mefenoxam)","resistance","durianres25",thaiDurian25,"In the southern collection 47 of 81 isolates were resistant to metalaxyl-M, with EC₅₀ above 100 mg/L, and one was moderately resistant. In the east 5 of 60 were resistant and 27 moderately resistant (EC₅₀ 1.15–89.93 mg/L). The authors report fungicide resistance emerging in both regions. A laboratory EC₅₀ is not orchard failure, but this is the strongest resistance signal in these records.");
E("phytophthora","Dimethomorph","lab","durianres25",thaiDurian25,"All 81 southern isolates and 51 of the 60 eastern isolates were sensitive to dimethomorph in the laboratory, including isolates that Table 4 counts as resistant (52 of 141) or moderately resistant (28 of 141) to metalaxyl-M.");
E("phytophthora","Dimethomorph","limited","durianres25",thaiDurian25,"Nine of 60 eastern isolates were classified moderately resistant to dimethomorph in the laboratory; this does not establish field failure.");
E("phytophthora","Metalaxyl-M (mefenoxam)","field","papayaroot08","Papaya root rot · North Queensland, Australia · 2005–2006 field trials","Metalaxyl-M alone reduced root rot in the reported field trials. In the 2006 test, plant survival at first commercial harvest was 97.9–99.4% in the two metalaxyl-M-only treatments versus 70.2% untreated (Table 5; significant difference). This is historical papaya evidence, not proof of durian orchard efficacy.");
E("phytophthora","Potassium phosphonate","field","papayaroot08","Papaya root rot · North Queensland, Australia · 2005–2006 field trials","The 2005 field trial found significantly less root rot in phosphonate-only treatments than untreated plots; final survival was 75.87–92.53% versus 23.71% untreated (Table 4). This crop-specific result does not establish a rotation or mixing program.");
E("phytophthora","Metalaxyl","field","durianmetal93","Durian feeder root rot · Selangor, Malaysia · historical orchard report","The MARDI conference abstract describes control of feeder-root rot with a granular metalaxyl formulation on mature trees, but little or no control with the liquid formulation. Historical abstract only; it identifies metalaxyl, not metalaxyl-M, and does not establish current registration or efficacy.");
E("phytophthora","Metalaxyl","plant","durianres21","Durian rot · Thailand · detached Monthong leaf assay","Metalaxyl reduced lesions for sensitive and moderately resistant isolates; no significant reduction was found for the resistant-isolate group (Table 3). This tissue assay is not an orchard field trial and tested metalaxyl, not metalaxyl-M.");
// The field observations identify Phytophthora fruit rot at genus level in the abstract.
const relatedDurian=[{source:"durian1994",context:"Durian fruit rot · Thailand · field study (species not confirmed in abstract)",contextI18n:["Durian fruit rot · Thailand · field study (species not confirmed in abstract)","Reput buah durian · Thailand · kajian ladang (spesies tidak disahkan dalam abstrak)","榴莲果腐 · 泰国 · 田间研究（摘要未确认具体种）"],finding:"Fosetyl-Al and the metalaxyl + mancozeb formulation reduced fruit infection compared with untreated fruit. The mixture result cannot be attributed to either component alone; not proof for a species-confirmed isolate.",findingI18n:["Fosetyl-Al and the metalaxyl + mancozeb formulation reduced fruit infection compared with untreated fruit. The mixture result cannot be attributed to either component alone; not proof for a species-confirmed isolate.","Fosetyl-Al dan formulasi metalaxyl + mancozeb mengurangkan jangkitan buah berbanding buah yang tidak dirawat. Hasil campuran itu tidak boleh dikaitkan dengan mana-mana komponen secara berasingan; ini bukan bukti bagi isolat yang spesiesnya disahkan.","与未处理的果实相比，Fosetyl-Al 以及 metalaxyl + mancozeb 的混配制剂减少了果实感染。混配的结果不能归因于其中任何单一成分；这不能作为已确认种的分离株的证据。"]}];
E("pyricularia","Tricyclazole","plant","riceblast81","Rice blast · Japan · treated rice plants","Plant protection was reported even though direct growth inhibition was poor; infection-stage action matters.");
for(const [ai,sev] of [["Tricyclazole","11.87"],["Carbendazim","11.94"],["Azoxystrobin","17.29"]]) E("pyricularia",ai,"field","riceblast17","Rice blast · India · field trial","Disease severity was "+sev+"% compared with 32.96% in untreated plots; historical local experiment, not a guarantee.");
for(const ai of ["Azoxystrobin","Flutolanil"])E("rhizoctonia",ai,"field","riceblight07","Rice sheath blight · Louisiana · 2003–2005 field plots","Treatment reduced disease incidence and severity across the rice cultivars tested; yield response varied by cultivar.");
E("rhizoctonia","Validamycin A","plant","riceval83","Rice sheath blight · Japan · inoculated sheaths","Treated sheaths showed impaired hyphal penetration and growth compared with untreated tissues.");
for(const ai of ["Dimethomorph","Mandipropamid","Cyazofamid","Fluazinam","Fluopicolide","Metalaxyl-M (mefenoxam)"]) E("pcapsici",ai,"plant","pepper15","Pepper Phytophthora blight · crop research (2015)","The authors reported disease control in their pepper efficacy evaluation. The abstract does not give ingredient-specific field effect sizes.");
E("pcapsici","Metalaxyl-M (mefenoxam)","resistance","pepperres01","Bell pepper · North Carolina · field isolates","59% of isolates from sampled locations were classified resistant to mefenoxam; local sensitivity cannot be assumed.");
for(const [ai,lab,field] of [
 ["Dimethomorph","EC₅₀ 0.17 mg/L in the tested isolate.","Severity score fell to 1 at day 45 versus 3 in the untreated plots."],
 ["Metalaxyl","EC₅₀ 5.3 mg/L in the tested isolate.","Moderate control was reported."],
 ["Fosetyl-Al","No effective direct mycelial inhibition was reported.","Moderate field control was reported despite poor in vitro activity."],
 ["Phosphonic acid","No effective direct mycelial inhibition was reported.","Less effective than the other treatments in the trial."]
]){
 E("pnicotianae",ai,ai==="Fosetyl-Al"||ai==="Phosphonic acid"?"limited":"lab","pineapple25","Pineapple heart rot · Thailand · in vitro",lab);
 E("pnicotianae",ai,ai==="Phosphonic acid"?"limited":"field","pineapple25","Pineapple heart rot · Thailand · field trial",field);
}
for(const ai of ["Propiconazole","Cyproconazole"]) E("sigatoka",ai,"resistance","sigatoka18","Banana black Sigatoka · isolate sensitivity","Sensitive and resistant isolates were found; the study observed cross-resistance between the two DMIs.");
for(const ai of ["Propiconazole","Difenoconazole","Tebuconazole"])E("sigatoka",ai,"guidance","fracbanana24","Banana black Sigatoka · international industry monitoring","The working group lists this ingredient in reported DMI use; sensitivity varies by region, and this is not a trial result.");
E("ganoderma","Hexaconazole","limited","ganocontrol13","Oil palm basal stem rot · management review","Injection has been investigated, but the review found evidence of poor control; no established cure for infected palms.");
E("pinfest","Metalaxyl-M (mefenoxam)","resistance","lateblightuc","Tomato late blight · California extension","Widespread resistant strains were reported in California; the guidance says mefenoxam is no longer effective there.");
E("pinfest","Azoxystrobin","guidance","lateblightuc","Tomato late blight · California extension","Listed as a disease-control option in the regional guide, not a universal efficacy or registration claim.");
for(const [p,crop] of [["pinfest","Tomato late blight"],["pseudoper","Cucumber downy mildew"]])E(p,"Cyazofamid","plant","cyazo02",crop+" · plant efficacy tests (2002)","Preventive activity was observed in the tested plants; field performance and current resistance are separate questions.");
E("podos","Elemental sulfur","guidance","powderyuc","Cucurbit powdery mildew · California extension (includes P. xanthii)","Sulfur is listed for management; sensitive varieties and hot conditions can lead to crop injury.");
for(const ai of ["Azoxystrobin","Pyraclostrobin","Trifloxystrobin"])E("podos",ai,"limited","powderyuc","Cucurbit powdery mildew · California extension","Group 11 resistance is reported in the regional disease complex. This is a group-level warning, not an ingredient-specific assay.");
for(const ai of ["Triflumizole","Penthiopyrad"])E("podos",ai,"guidance","powderyuc","Cucurbit powdery mildew · California extension (includes P. xanthii)","Listed in the regional disease guide; species, crop and resistance must be verified.");
/* Konstantinou et al. (2015) surveyed isolates from strawberry and greenhouse-grown tomato,
   so all four of its records name both hosts, as the study context does. */
for(const ai of ["Carbendazim","Cyprodinil","Boscalid"])E("botrytis",ai,"resistance","botrytis15","Tomato and strawberry · Greece · isolate survey","Resistant phenotypes were found; regional frequencies differed. Laboratory resistance can undermine field control.");
E("botrytis","Fludioxonil","lab","botrytis15","Tomato and strawberry · Greece · isolate survey","No fludioxonil-resistant isolates were found among the tested populations in that survey.");
E("botrytis","Fludioxonil","resistance","botrytis22","Greenhouse tomato · Liaoning, China · 206 isolates","The authors identified 29 isolates with low, medium or high fludioxonil resistance.");
for(const ai of ["Boscalid","Cyprodinil","Fludioxonil"])E("botrytis",ai,"plant","botrytis16","Detached tomato leaves · Germany","Sensitive strains showed much stronger suppression than multiresistant strains; the assay demonstrates strain dependence rather than a field guarantee.");
E("alternaria","Azoxystrobin","resistance","altqoi08","Potato early blight · Wisconsin · field and isolate research","Reduced sensitivity was found in isolates. A historical alternation program was effective, but is not evidence for the ingredient alone.");
for(const [ai,ec] of [["Boscalid","0.33"],["Penthiopyrad","0.38"],["Fluopyram","0.31"]])E("alternaria",ai,"lab","altsdhi13","Potato early blight · USA · baseline spore germination assay","Mean baseline EC₅₀ was "+ec+" µg/mL; baseline sensitivity is not evidence of current isolate sensitivity.");
E("alternaria","Boscalid","resistance","altbos21","Potato early blight · Sweden · 2014–2017 studies","Field and laboratory experiments documented increasing boscalid resistance.");
for(const ai of ["Boscalid","Fluazinam","Thiophanate-methyl"])E("sclerot",ai,"field","sclero16","Dry bean white mold · Ontario, Canada · four field experiments","Among the most effective tested treatments in this study for disease suppression and yield.");
E("sclerot","Fluazinam","lab","sclero18","Rapeseed stem rot · Henan, China · 191 isolates","Mycelial inhibition EC₅₀ ranged from 0.0019 to 0.0337 µg/mL; results are for rapeseed isolates.");
for(const ai of ["Carbendazim","Boscalid","Fludioxonil"])E("cnymphaeae",ai,"resistance","cnym22","Peach anthracnose · China · 140 isolates (NOT chilli)","Resistance was documented in peach isolates; the results cannot establish efficacy or resistance frequency in chilli.");
for(const ai of ["Pyraclostrobin","Prochloraz"])E("cnymphaeae",ai,"lab","cnym22","Peach anthracnose · China · isolate survey (NOT chilli)","The peach isolates were reported sensitive; this does not establish chilli field control.");
E("cnymphaeae","Azoxystrobin","lab","cnym20","Apple anthracnose · South Korea · lab (NOT chilli)","EC₅₀ of 0.06 µg/mL was reported for C. nymphaeae in this experiment. Do not transfer this to chilli field efficacy.");
const pathogenCautions={
 ganoderma:{source:"gano22",text:"No reliably effective method to cure established Ganoderma infection was established in this review. Inhibition of mycelium alone cannot validate treatment of a mature palm."},
 tr4fusarium:{source:"tr4ippc23",text:"IPPC guidance does not recognise chemical or biological treatments for suppression or eradication in soil or banana plants. Prioritise diagnosis, containment and official biosecurity guidance."}
};
const evidenceKinds={
 field:["Field trial support","Bukti ujian ladang","田间试验支持","positive"],
 plant:["Plant experiment support","Bukti eksperimen tanaman","植株实验支持","positive"],
 lab:["Laboratory activity","Aktiviti makmal","实验室活性","lab"],
 guidance:["Extension / use context","Panduan / konteks penggunaan","推广 / 使用背景","lab"],
 resistance:["Resistance documented","Kerintangan dilaporkan","已报道抗药性","caution"],
 limited:["Limited / reduced activity","Aktiviti terhad / berkurang","活性有限 / 降低","caution"],
 mixed:["Mixed evidence / resistance","Bukti bercampur / kerintangan","结果不一 / 抗药性","caution"],
 mismatch:["Target mismatch","Sasaran tidak sepadan","靶点不匹配","negative"],
 offtarget:["Outside this group's documented spectrum","Di luar spektrum kumpulan ini","不在该组已知防治范围内","negative"],
 unknown:["Not assessed","Belum dinilai","尚未评估","neutral"]
};
function evidenceLabel(kind){return tr3(evidenceKinds[kind].slice(0,3));}
// Display names are capitalised consistently; every lookup below is case-insensitive.
function ingredientCatalog(){return fungicideGroups.flatMap(g=>g.ingredients.split(", ").map(name=>({name:name.charAt(0).toUpperCase()+name.slice(1),group:g}))).sort((a,b)=>a.name.localeCompare(b.name));}
function ingredientEntry(name){return ingredientCatalog().find(a=>a.name.toLowerCase()===String(name).toLowerCase());}
function evidenceFor(id,ingredient){return efficacyRows.filter(r=>r.pathogen===id&&r.ingredient.toLowerCase()===String(ingredient).toLowerCase());}
function pairState(m,a){
 const rows=evidenceFor(m.id,a.name),has=k=>rows.some(r=>r.kind===k);
 if(rows.length){
  const positive=["field","plant","lab","guidance"].some(has),caution=["limited","resistance"].some(has);
  return {kind:positive&&caution?"mixed":has("resistance")?"resistance":has("limited")?"limited":has("field")?"field":has("plant")?"plant":has("lab")?"lab":"guidance",rows,positive};
 }
 // An explicit biological mismatch is not negative field-trial evidence.
 // "mismatch" = the target itself is absent or the group is defined by the other kingdom.
 // "offtarget" = FRAC scopes the group to the other kingdom and this register holds no record;
 //   weaker than a proven mismatch, but still no reason to expect control.
 const scope=a.group.scope;
 if(m.type==="Virus")return {kind:"mismatch",rows,positive:false};
 if(m.type==="Bacterium"&&a.group.code!=="M01")return {kind:"mismatch",rows,positive:false};
 if(m.type==="Oomycete"&&["1","3"].includes(a.group.code))return {kind:"mismatch",rows,positive:false};
 if(m.type==="Fungus"&&["4","40","49","21","43"].includes(a.group.code))return {kind:"mismatch",rows,positive:false};
 if(m.type==="Oomycete"&&scope==="Fungus")return {kind:"offtarget",rows,positive:false};
 if(m.type==="Fungus"&&scope==="Oomycete")return {kind:"offtarget",rows,positive:false};
 return {kind:"unknown",rows,positive:false};
}
/* One answer about the crop and disease on screen, read by the badge on the card, the badge
   and the filters in the ingredient list, the explanation and the study banner, so that no two
   parts of the screen can tell the reader different things about one crop. A result from
   another crop never counts as support for this one: a context with no record of its own, and
   a crop the reader filtered for that has no study at all, both read "not assessed", with the
   other crops' records kept below and any warning from them carried along. */
function cropView(m,a,state){
 const scope=typeof rotationState==="object"&&rotationState.pathogen===m.id?rotationState.scope:"";
 const unstudied=typeof filterCropUnstudied==="function"?filterCropUnstudied(m):"";
 if(!state.rows.length||!scope&&!unstudied)return {...state,scope:"",others:[],caution:"",unstudied:"",scoped:false};
 const rows=unstudied?[]:state.rows.filter(r=>studyScope(r)===scope);
 const others=state.rows.filter(r=>!rows.includes(r));
 const has=k=>rows.some(r=>r.kind===k);
 const positive=["field","plant","lab","guidance"].some(has),caution=["limited","resistance"].some(has);
 const kind=!rows.length?"unknown":positive&&caution?"mixed":has("resistance")?"resistance":has("limited")?"limited":has("field")?"field":has("plant")?"plant":has("lab")?"lab":"guidance";
 /* A warning recorded in another context is never hidden by the scoped verdict. */
 const warn=["mixed","limited","resistance"].includes(kind)?"":others.some(r=>r.kind==="resistance")?"resistance":others.some(r=>r.kind==="limited")?"limited":"";
 return {kind,rows,others,positive,scope:unstudied?"":scope,unstudied,scoped:true,empty:!rows.length,caution:warn,allRows:state.rows};
}
function viewCaution(view){return view.caution||"";}
/* Which rows the evidence filter keeps: the same scoped view the badges answer, so a filter
   can never offer field evidence that the badge beside it calls not assessed. */
function directoryKeeps(view,filter=efficacyFilter){
 if(filter==="all")return true;
 if(filter==="field")return view.rows.some(r=>["field","plant"].includes(r.kind));
 if(filter==="lab")return view.rows.some(r=>r.kind==="lab");
 return view.rows.some(r=>["resistance","limited"].includes(r.kind))||Boolean(view.caution);
}
/* "Another crop" is only true when the crop really differs. A study context is a crop and a
   disease, so two contexts can name the same crop: a durian fruit rot study is not another crop
   to a durian root rot reader, and saying so sends them to look for a durian record they have. */
/* A context names a crop and a disease, so records from elsewhere differ in one of three ways:
   another crop, another disease on this crop, or another study of this same crop and disease,
   such as a detached-leaf test or a survey that pooled hosts. Naming the wrong one sends the
   reader looking for a record they already have in front of them. */
function scopeDiseaseKey(scope){return String(scope).split(" · ").slice(1).join(" · ").replace(/\s*\([^)]*\)\s*$/,"").trim().toLowerCase();}
function otherContextWords(scope,rows){
 if(!rows.length)return "crop";
 const crops=scopeCropKeys(scope),disease=scopeDiseaseKey(scope);
 if(!rows.every(r=>scopeCropKeys(studyScope(r)).some(k=>crops.includes(k))))return "crop";
 return rows.every(r=>scopeDiseaseKey(studyScope(r))===disease)?"study":"disease";
}
function elsewhereNote(scope,rows){
 const kind=otherContextWords(scope,rows);
 return kind==="study"?t("in another study of this crop and disease","dalam kajian lain bagi tanaman dan penyakit ini","来自该作物该病害的其他研究")
  :kind==="disease"?t("in another disease on this crop","dalam penyakit lain pada tanaman ini","来自该作物的其他病害")
  :t("in another crop","dalam tanaman lain","来自其他作物");
}
let efficacyIngredient="Dimethomorph", efficacyFilter="all";
function evidenceBadge(kind){return '<span class="eff-badge '+evidenceKinds[kind][3]+'">'+esc(evidenceLabel(kind))+'</span>';}
function setEvidenceIngredient(name){const a=ingredientEntry(name);if(a){efficacyIngredient=a.name;moaCode=a.group.code;}}
function selectEfficacyPathogen(id){
 moaPathogen=id;efficacyFilter="all";fungicideMode="pathogen";
 const m=profileById(id);
 if(!m)return;
 const available=ingredientCatalog().filter(a=>evidenceFor(id,a.name).length);
 // Retain the user's selected ingredient only if evidence applies; otherwise open a documented example.
 if(available.length&&!evidenceFor(id,efficacyIngredient).length){
  const first=available.find(a=>pairState(m,a).kind==="field")||available.find(a=>["plant","lab"].includes(pairState(m,a).kind))||available[0];
  setEvidenceIngredient(first.name);
 }
}
function evidenceSource(r){return '<a class="eff-source" href="'+esc(refs[r.source][1])+'" target="_blank" rel="noopener noreferrer">'+esc(refs[r.source][0])+' ↗</a>';}
function pairExplanation(m,a,state){
 if(state.empty&&state.unstudied)return t("You filtered for "+finderCropLabel(state.unstudied)+", and no study of this ingredient against this organism is recorded for that crop. The observations below come from other crops, and a result in another crop does not establish control here.","Anda menapis untuk "+finderCropLabel(state.unstudied)+", dan tiada kajian perawis ini terhadap organisma ini direkodkan bagi tanaman itu. Pemerhatian di bawah datang daripada tanaman lain, dan keputusan tanaman lain tidak membuktikan kawalan di sini.","你筛选的是"+finderCropLabel(state.unstudied)+"，本库没有该成分对这个生物在该作物上的研究记录。下方观察来自其他作物，其他作物的结果不能证明在此有效。");
 if(state.empty){
  const kind=otherContextWords(state.scope,state.others||[]);
  return kind==="study"?t("No study for this exact ingredient is recorded in the study context selected above. The observations below are from another study of the same crop and disease, such as a laboratory test or a survey that pooled hosts, and their result belongs to those conditions.","Tiada kajian bagi perawis ini direkodkan dalam konteks kajian yang dipilih di atas. Pemerhatian di bawah datang daripada kajian lain bagi tanaman dan penyakit yang sama, seperti ujian makmal atau tinjauan yang menggabungkan perumah, dan keputusannya milik keadaan tersebut.","上方所选的研究情境，本库没有该成分的研究记录。下方观察来自同一作物同一病害的其他研究，例如实验室试验或合并寄主的调查，其结果属于那些条件。")
  :kind==="disease"
  ?t("No study for this exact ingredient is recorded in the crop and disease selected above. The observations below are from another disease on the same crop, and a result against one disease does not establish control of this one.","Tiada kajian bagi perawis ini direkodkan dalam tanaman dan penyakit yang dipilih di atas. Pemerhatian di bawah adalah bagi penyakit lain pada tanaman yang sama, dan keputusan terhadap satu penyakit tidak membuktikan kawalan penyakit ini.","上方所选的作物与病害，本库没有该成分的研究记录。下方观察来自同一作物的其他病害，对一种病害有效不能证明对这一种有效。")
  :t("No study for this exact ingredient is recorded in the crop and disease selected above. The observations below come from other crops, and a result in another crop does not establish control here.","Tiada kajian bagi perawis ini direkodkan dalam tanaman dan penyakit yang dipilih di atas. Pemerhatian di bawah datang daripada tanaman lain, dan keputusan tanaman lain tidak membuktikan kawalan di sini.","上方所选的作物与病害，本库没有该成分的研究记录。下方观察来自其他作物，其他作物的结果不能证明在此有效。");
 }
 if(m.id==="phytophthora"&&a.group.code==="4"&&state.rows.length){
  return t("Biological target match — systemic phenylamides act on oomycete RNA synthesis. Control depends on isolate sensitivity. Metalaxyl-M (mefenoxam) is the enriched R-isomer of metalaxyl, not the same active-ingredient record. Both belong to FRAC 4, with cross-resistance; switching between them is not a rotation. Review crop-specific activity and resistance below.","Sasaran biologi sepadan — fenilamida sistemik bertindak pada sintesis RNA oomiset. Kawalan bergantung pada kepekaan isolat. Metalaxyl-M (mefenoxam) ialah isomer R diperkaya metalaxyl, bukan rekod perawis yang sama. Kedua-duanya FRAC 4 dengan rintangan silang; pertukaran antara keduanya bukan giliran. Semak aktiviti dan kerintangan mengikut tanaman di bawah.","生物靶点匹配——内吸性苯基酰胺作用于卵菌 RNA 合成。防效取决于分离株敏感性。精甲霜灵（metalaxyl-M / mefenoxam）是甲霜灵富集的 R 异构体，并非同一个有效成分记录。两者均属于 FRAC 4，存在交互抗性，互换不算轮换。请查看下方作物特定活性和抗药性。")+' '+evidenceSource({source:"fracphenylamide"});
 }
 if(state.kind==="mismatch"){
  if(m.type==="Virus")return t("Viruses lack these cellular targets. This is not an antiviral treatment.","Virus tiada sasaran sel ini. Bukan rawatan antivirus.","病毒缺少这些细胞靶点。这不是抗病毒治疗。");
  if(m.type==="Bacterium")return t("This disease is caused by a bacterium. Fungicides act on targets that bacteria do not have, so this product cannot control it. Confirm the cause and use crop-specific prevention instead.","Penyakit ini disebabkan bakteria. Fungisid bertindak pada sasaran yang tiada pada bakteria, jadi produk ini tidak boleh mengawalnya. Sahkan punca dan gunakan langkah pencegahan khusus tanaman.","该病害由细菌引起。杀菌剂作用于细菌所没有的靶点，因此这个产品不能防治它。请先确认病因，改用针对该作物的预防措施。");
  if(m.type==="Oomycete"&&a.group.code==="1")return t("Benzimidazoles act on fungal tubulin. FRAC states that they do not control oomycetes such as Pythium and Phytophthora, so do not expect this product to work on this disease.","Benzimidazol bertindak pada tubulin kulat. FRAC menyatakan ia tidak mengawal oomiset seperti Pythium dan Phytophthora, jadi jangan harap produk ini berkesan pada penyakit ini.","苯并咪唑类作用于真菌微管蛋白。FRAC 指出它们不能防治腐霉、疫霉等卵菌，因此不要指望这类药对本病害有效。")+' '+evidenceSource({source:"fracbenzim"});
  if(m.type==="Oomycete"&&a.group.code==="3")return t("Oomycetes lack the conventional CYP51 sterol synthesis target of DMI fungicides. Do not expect this mode to control them.","Oomiset tiada sasaran CYP51 sintesis sterol konvensional fungisid DMI. Jangan anggap berkesan.","卵菌缺少 DMI 杀菌剂作用的常规 CYP51 甾醇合成靶点；不要据此预期防效。")+' '+evidenceSource({source:"steroloom"});
  return t("This fungal or oomycete mechanism is not a primary target match for the selected organism. No efficacy is inferred.","Mekanisme ini bukan sasaran utama organisma dipilih. Keberkesanan tidak disimpulkan.","该杀菌机制与所选生物的主要靶标不匹配；不能推断防效。");
 }
 if(state.kind==="offtarget"){
  if(m.type==="Oomycete")return t("FRAC classifies this group as acting on true fungi. This disease is caused by an oomycete, which is not a true fungus, and this register holds no oomycete record for the ingredient. Do not expect control here. Confirm what is causing the disease before buying anything.","FRAC mengelaskan kumpulan ini sebagai bertindak pada kulat sebenar. Penyakit ini disebabkan oomiset, yang bukan kulat sebenar, dan daftar ini tiada rekod oomiset untuk perawis tersebut. Jangan harapkan kawalan di sini. Sahkan punca penyakit sebelum membeli apa-apa.","FRAC 将该组列为作用于真菌。本病害由卵菌引起，而卵菌并非真菌，本库也没有该成分对卵菌的记录。不要指望在此有防效。购药前请先确认病因。");
  return t("FRAC classifies this group as an oomycete mode of action. This disease is caused by a true fungus and this register holds no record of activity against it. Do not expect control here. Confirm what is causing the disease before buying anything.","FRAC mengelaskan kumpulan ini sebagai mekanisme untuk oomiset. Penyakit ini disebabkan kulat sebenar dan daftar ini tiada rekod aktiviti terhadapnya. Jangan harapkan kawalan di sini. Sahkan punca penyakit sebelum membeli apa-apa.","FRAC 将该组列为针对卵菌的作用机制。本病害由真菌引起，本库没有该成分对它的活性记录。不要指望在此有防效。购药前请先确认病因。");
 }
 if(state.kind==="unknown")return t("No ingredient-specific record for this organism is curated here yet. A matching FRAC group alone is not evidence of control; absence of a record does not prove ineffectiveness.","Belum ada rekod khusus perawis untuk organisma ini. FRAC sahaja bukan bukti kawalan; tiada rekod bukan bermakna tidak berkesan.","本库暂无该成分与该生物的特定记录。FRAC 分组不证明防效；缺少记录不等于无效。");
 if(state.kind==="mixed"||state.kind==="resistance"||state.kind==="limited")return t("Do not assume reliable control. Review the individual study findings, crop, geography, test conditions and resistance history below.","Jangan anggap kawalan boleh dipercayai. Semak kajian, tanaman, lokasi dan sejarah kerintangan.","不要假定防效可靠。请查看各研究结果、作物、地区、试验条件和抗药性历史。");
 if(state.kind==="field")return t("Field research supports activity in the specified crop and conditions, not universal efficacy. Local registration and sensitivity still need confirmation.","Kajian ladang menyokong aktiviti dalam keadaan dinyatakan; pendaftaran dan kerentanan tempatan perlu disahkan.","田间研究支持所述作物与条件下的活性，并不代表普遍有效。仍需确认本地登记和敏感性。");
 if(state.kind==="plant")return t("Plant or tissue experiments support activity under the tested conditions. This is not necessarily a replicated commercial field trial.","Eksperimen tanaman atau tisu menyokong aktiviti dalam keadaan ujian; bukan semestinya ujian ladang komersial.","植株或组织试验支持特定条件下的活性，不一定是重复的商业田间试验。");
 if(state.kind==="guidance")return t("A crop/disease guide or technical use report mentions this ingredient. This is not an independent quantified trial or Malaysian registration.","Panduan tanaman atau laporan penggunaan menyebut perawis ini; bukan ujian kuantitatif atau pendaftaran Malaysia.","作物/病害指南或技术报告提及该成分；不等于独立定量试验或马来西亚登记。");
 return t("Laboratory activity was observed. EC₅₀ is a measurement of sensitivity in that experiment, not a field rate, percent disease control or proof of orchard performance.","Aktiviti makmal diperhatikan. EC₅₀ ialah ukuran kerentanan eksperimen, bukan kadar ladang atau bukti kawalan di kebun.","已观察到实验室活性。EC₅₀ 是该试验的敏感性指标，不是田间用量、防效百分比或果园防效证明。");
}
function evidenceRowsHTML(rows){return rows.map(r=>'<div class="eff-observation">'+evidenceBadge(r.kind)+'<h3>'+esc(r.contextI18n?tr3(r.contextI18n):r.context)+'</h3><p>'+esc(r.findingI18n?tr3(r.findingI18n):r.finding)+'</p>'+evidenceSource(r)+'</div>').join('');}
/* The count belongs to the organism being assessed, so it is rebuilt with the rest of the
   picker when a search changes that organism; otherwise it keeps the last one's number. */
function evidenceCountText(m){
 const beneficial=isBeneficialTarget(m),records=ingredientCatalog().filter(x=>beneficial?protectionFor(m,x).length:evidenceFor(m.id,x.name).length);
 return records.length+' '+(beneficial?t("compatibility records (ingredients)","perawis dengan rekod keserasian","有相容性记录的成分"):t("documented ingredients","perawis dengan rekod","有记录的成分"));
}
function evidencePickerHTML(m,a){
 const beneficial=isBeneficialTarget(m);
 return '<section class="card eff-picker"><div class="eff-title"><div><h2>'+(beneficial?t("Check beneficial microbe compatibility","Semak keserasian mikrob bermanfaat","查询有益微生物相容性"):t("Find a fungicide by pathogen","Cari fungisid mengikut patogen","按病原查询杀菌剂"))+'</h2><p>'+(beneficial?t("Check possible non-target effects before choosing a fungicide.","Semak kemungkinan kesan bukan sasaran sebelum memilih fungisid.","选择杀菌剂前，查看潜在非靶标影响。"):t("Select an organism, then inspect evidence for the exact active ingredient.","Pilih organisma, kemudian semak bukti perawis aktif tertentu.","选择生物，再查看具体有效成分的证据。"))+'</p></div><span class="eff-count" id="eff-record-count">'+evidenceCountText(m)+'</span></div>'+finderControlsHTML(m)+'<div id="eff-picker-rest">'+evidencePickerRestHTML(m,a)+'</div></section>';
}
/* The selects, the target warning and the organism line all describe the assessed organism,
   so they are rebuilt whenever the search changes it, and withheld while it is unsettled. */
function evidencePickerRestHTML(m,a){
 const beneficial=isBeneficialTarget(m);
 finderPickerKey=moaPickerKey();
 if(finderPendingChoice())return '<div class="simulation-select eff-select"><div class="control"><label for="moa-profile">'+t("Pathogen / organism (A–Z)","Patogen / organisma (A–Z)","病原 / 生物（A–Z）")+'</label><select id="moa-profile">'+finderOptionList(m,finderCurrentMatches())+'</select></div></div>';
 return '<div class="simulation-select eff-select"><div class="control"><label for="moa-profile">'+t("Pathogen / organism (A–Z)","Patogen / organisma (A–Z)","病原 / 生物（A–Z）")+'</label><select id="moa-profile">'+finderOptionList(m,finderCurrentMatches())+'</select></div><div class="control"><label for="eff-ingredient">'+t("Exact active ingredient","Perawis aktif tertentu","具体有效成分")+'</label><select id="eff-ingredient">'+ingredientCatalog().map(x=>'<option value="'+esc(x.name)+'" '+(x.name===a.name?'selected':'')+'>'+esc(x.name+' · FRAC '+x.group.code)+((beneficial?protectionFor(m,x).length:evidenceFor(m.id,x.name).length)?' ✓':'')+'</option>').join('')+'</select><small>'+t("✓ = evidence record; not an endorsement","✓ = rekod bukti; bukan pengesyoran","✓ = 有证据记录；不代表推荐")+'</small></div></div>'+protectionWarningHTML(m)+'<div class="eff-crop"><b>'+organismHTML(m)+'</b> · '+L(m.type)+' · '+esc(P(m,'crops'))+' <button class="btn secondary eff-profile-link" data-detail="'+esc(m.id)+'">'+t("View organism profile","Lihat profil organisma","查看生物档案")+'</button></div>';
}
/* An empty list is a finding, not a dead end: it says which crop and category have no record
   and offers the way back to every record this organism has. */
function directoryEmptyHTML(m,context){
 const where=context?t(" for "," bagi ","：")+context:"";
 return '<p class="empty">'+esc(t("No record in this evidence category"+where+".","Tiada rekod dalam kategori bukti ini"+where+".","此类别暂无记录"+where+"。"))+'</p><button class="btn secondary eff-show-all" data-eff-show-all="1">'+t("Show every record for this organism","Tunjuk semua rekod bagi organisma ini","显示该生物的全部记录")+'</button>';
}
function evidenceDirectoryHTML(m){
 const available=ingredientCatalog().filter(a=>evidenceFor(m.id,a.name).length).map(a=>{const st=pairState(m,a);return {a,s:st,view:cropView(m,a,st)};});
 const scope=typeof rotationState==="object"&&rotationState.pathogen===m.id?rotationState.scope:"";
 const unstudied=typeof filterCropUnstudied==="function"?filterCropUnstudied(m):"";
 const context=unstudied?finderCropLabel(unstudied):scope?studyScopeDisplay(scope):"";
 const filters=[["all",t("All records","Semua rekod","全部记录")],["field",t("Field / plant","Ladang / tanaman","田间 / 植株")],["lab",t("Laboratory","Makmal","实验室")],["caution",t("Resistance / limits","Kerintangan / had","抗药性 / 局限")]];
 const matching=available.filter(({view})=>directoryKeeps(view));
 return '<section class="card eff-directory"><h2>'+t("Documented ingredient matches","Rekod padanan perawis","有证据的成分匹配")+'</h2><p class="subtle">'+t("Alphabetical, not a ranking of efficacy. Select a row to inspect its findings.","Abjad, bukan kedudukan keberkesanan. Pilih baris untuk penemuan.","按字母排序，并非防效排名。选择条目查看结果。")+'</p>'+(available.length?'<div class="chips eff-filters">'+filters.map(([id,label])=>'<button data-eff-filter="'+id+'" class="chip '+(id===efficacyFilter?'active':'')+'" aria-pressed="'+(id===efficacyFilter)+'">'+label+'</button>').join('')+'</div>'+(context?'<p class="subtle eff-directory-scope">'+t("Each verdict below is for the crop and disease selected above: ","Setiap penilaian di bawah adalah untuk tanaman dan penyakit yang dipilih di atas: ","下列判定针对上方所选的作物与病害：")+esc(context)+'</p>':'')+'<div class="eff-candidates">'+matching.map(({a,s,view})=>'<button class="eff-candidate '+(a.name===efficacyIngredient?'active':'')+'" data-eff-ingredient="'+esc(a.name)+'" aria-pressed="'+(a.name===efficacyIngredient)+'"><div><b>'+esc(a.name)+'</b><small>FRAC '+esc(a.group.code)+' · '+s.rows.length+' '+t("records","rekod","条记录")+'</small></div><span class="eff-candidate-badges">'+evidenceBadge(view.kind)+(viewCaution(view)?evidenceBadge(viewCaution(view)):'')+'</span><span aria-hidden="true">›</span></button>').join('')+(matching.length?'':directoryEmptyHTML(m,context))+'</div>':'<div class="note">'+t("No exact ingredient records for this organism in the current register. Select any ingredient above to check whether the mechanism is mismatched or the pair is unassessed.","Tiada rekod perawis khusus. Pilih perawis untuk semak sasaran atau pasangan belum dinilai.","本库尚无该生物的具体成分记录。可选择成分查看靶点不匹配或尚未评估的状态。")+'</div>')+'</section>';
}
function durianMixtureNote(m,a){
 if(!a||m.id!=="phytophthora"||!["azoxystrobin","oxathiapiprolin"].includes(a.name.toLowerCase()))return "";
 return '<aside class="eff-related-mixture"><h3>'+t("Related greenhouse evidence — mixture, not single ingredient","Bukti rumah hijau berkaitan — campuran, bukan perawis tunggal","相关温室证据 — 混合制剂，非单一成分")+'</h3><p>'+t("The China durian root-rot study reported 88.89% disease control in its best greenhouse potted-plant treatment using azoxystrobin + oxathiapiprolin against P. palmivora. This result belongs to the tested combination, not either ingredient alone. It is not orchard-field efficacy or a mixing recommendation; the authors call for large-scale field validation.","Kajian reput akar durian di China melaporkan kawalan penyakit 88.89% dalam rawatan pasu rumah hijau terbaik menggunakan azoxystrobin + oxathiapiprolin terhadap P. palmivora. Keputusan untuk campuran yang diuji, bukan setiap perawis tunggal. Ini bukan bukti ladang atau cadangan campuran; pengesahan lapangan berskala besar masih diperlukan.","中国榴莲根腐病研究中，嘧菌酯与氟噻唑吡乙酮混合处理在温室盆栽试验中对 P. palmivora 的最佳防效为 88.89%。结果属于试验组合，不代表任一成分单独使用的防效；并非果园田间防效或混配建议，作者强调仍需大规模田间验证。")+'</p><a class="eff-source" href="https://www.mdpi.com/2076-2607/14/9/2061" target="_blank" rel="noopener noreferrer">'+t("Original study, section 3.4 and Table 1","Kajian asal, bahagian 3.4 dan Jadual 1","原始研究，第 3.4 节及表 1")+' ↗</a></aside>';
}
function efficacyPanel(m,a,state){
 let extra='';
 if(pathogenCautions[m.id])extra='<div class="eff-alert"><b>'+t("Important disease-level limitation","Had penting peringkat penyakit","重要的病害层面局限")+'</b><p>'+esc(pathogenCautions[m.id].text)+'</p>'+evidenceSource(pathogenCautions[m.id])+'</div>';
 /* The badge answers the crop and disease on screen, not the pair's whole file. */
 const view=cropView(m,a,state),warn=viewCaution(view);
 const badges='<div class="eff-title-badges">'+evidenceBadge(view.kind)+(warn?evidenceBadge(warn)+'<span class="eff-badge-note">'+(view.unstudied?t("in another crop","dalam tanaman lain","来自其他作物"):elsewhereNote(view.scope,view.others))+'</span>':'')+'</div>';
 return '<section class="card eff-summary" id="eff-summary"><div class="eff-title"><div><h2>'+esc(a.name)+' <span class="subtle">/ FRAC '+esc(a.group.code)+'</span></h2><p>'+organismHTML(m)+'</p></div>'+badges+'</div>'+selectedStudyBanner(m,a,state)+'<p>'+pairExplanation(m,a,view)+'</p>'+durianMixtureNote(m,a)+extra+(state.rows.length?'<h3>'+t("Evidence observations","Pemerhatian bukti","证据观察")+'</h3><div class="eff-observations">'+evidenceRowsHTML(state.rows.slice().sort((x,y)=>Number(studyScope(y)===rotationState.scope)-Number(studyScope(x)===rotationState.scope)))+'</div>':'')+collateralImpactHTML(a)+rotationPanel(m,a,state)+bioBridgeHTML(m)+
 '<div class="eff-reg"><b>'+t("Malaysia registration: not verified","Pendaftaran Malaysia: belum disahkan","马来西亚登记：未核实")+'</b><p>'+t("Check the exact product, crop, disease and current approved label in SISMARP before use. This register is not a spray prescription.","Semak produk, tanaman, penyakit dan label diluluskan dalam SISMARP sebelum guna. Ini bukan preskripsi semburan.","使用前在 SISMARP 核实具体产品、作物、病害和现行标签。本库不是用药处方。")+'</p><a href="'+esc(refs.sismarp[1])+'" target="_blank" rel="noopener noreferrer">'+t("Open Malaysia DOA SISMARP","Buka SISMARP Jabatan Pertanian","打开马来西亚农业局 SISMARP")+' ↗</a></div>'+

 (m.id==="phytophthora"&&["Metalaxyl","Mancozeb","Fosetyl-Al"].some(x=>x===a.name)?'<details class="eff-related"><summary>'+t("Related field evidence (not species-confirmed here)","Bukti ladang berkaitan (spesies belum disahkan)","相关田间证据（此处未确认物种）")+'</summary>'+relatedDurian.map(r=>'<p>'+esc(r.contextI18n?tr3(r.contextI18n):r.context)+': '+esc(r.findingI18n?tr3(r.findingI18n):r.finding)+'</p>'+evidenceSource(r)).join('')+'</details>':'')+'</section>';
}

// Reverse explorer uses the same exact-ingredient evidence register as the pathogen finder.
let fungicideMode="pathogen",reverseScope="",reverseFilter="all";
function reverseMatches(name){
 const a=ingredientEntry(name);if(!a)return [];
 return [...new Set(efficacyRows.filter(r=>r.ingredient.toLowerCase()===a.name.toLowerCase()).map(r=>r.pathogen))]
  .map(id=>profileById(id)).filter(m=>m?.role==="Pathogen")
  .sort((a,b)=>a.name.localeCompare(b.name))
  .map(m=>({m,state:pairState(m,a)}));
}
function reverseScopes(name){
 return [...new Set(reverseMatches(name).flatMap(x=>x.state.rows.map(studyScope)))].sort((a,b)=>a.localeCompare(b));
}
function reverseRows(name,scope="",filter="all"){
 const matched=reverseMatches(name);
 return matched.map(x=>{
  const rows=x.state.rows.filter(r=>!scope||studyScope(r)===scope);
  const others=x.state.rows.filter(r=>!rows.includes(r));
  const has=k=>rows.some(r=>r.kind===k),flag=x.state.rows.some(r=>["limited","resistance"].includes(r.kind));
  /* With one crop and disease chosen, the headline badge answers that one, as it does in the
     other direction, and a warning from any other context is kept beside it. */
  const positive=["field","plant","lab","guidance"].some(has),caution=["limited","resistance"].some(has);
  const kind=!scope?x.state.kind:!rows.length?"unknown":positive&&caution?"mixed":has("resistance")?"resistance":has("limited")?"limited":has("field")?"field":has("plant")?"plant":has("lab")?"lab":"guidance";
  const warn=["mixed","limited","resistance"].includes(kind)?"":others.some(r=>r.kind==="resistance")?"resistance":others.some(r=>r.kind==="limited")?"limited":"";
  return {...x,rows,others,flag,kind,warn,field:has("field"),plantLab:has("plant")||has("lab"),guidance:has("guidance")};
 }).filter(x=>x.rows.length&&(filter==="all"||filter==="field"&&x.field||filter==="research"&&x.plantLab||filter==="guidance"&&x.guidance||filter==="caution"&&x.flag));
}
function fungicideModeHTML(){
 return '<div class="fungicide-modes" role="group" aria-label="'+t("Lookup direction","Arah carian","查询方向")+'">'+[["pathogen",t("Find fungicide by pathogen","Cari fungisid mengikut patogen","按病原查询杀菌剂")],["ingredient",t("Find pathogens by fungicide","Cari patogen mengikut fungisid","按杀菌剂查询病原")]].map(([id,label])=>'<button type="button" class="btn lookup-mode '+(fungicideMode===id?'active':'')+'" data-fungicide-mode="'+id+'" aria-pressed="'+(fungicideMode===id)+'"><span class="lookup-mark" aria-hidden="true">'+(fungicideMode===id?"✓":"")+'</span>'+label+'</button>').join("")+'</div>';
}
function reverseScopeOptions(name){
 const scopes=reverseScopes(name);
 return '<option value="">'+t("All studied crops / diseases","Semua tanaman / penyakit dikaji","全部已研究作物 / 病害")+'</option>'+scopes.map(s=>'<option value="'+esc(s)+'"'+(s===reverseScope?' selected':'')+'>'+esc(studyScopeDisplay(s))+'</option>').join("");
}
function reversePathogenCard(x,a){
 const groups=[...new Set(x.rows.map(studyScope))];
 const outside=x.state.rows.filter(r=>["limited","resistance"].includes(r.kind)&&!x.rows.includes(r));
 const warnings=x.flag?'<div class="reverse-warning">'+evidenceBadge(x.state.kind==="mixed"?"mixed":x.state.kind)+'<p>'+t("Resistance or reduced activity is documented for this ingredient and pathogen. Review all warnings before interpreting the positive research.","Kerintangan atau aktiviti berkurang direkodkan. Semak semua amaran sebelum mentafsir kajian positif.","该成分与病原已有抗药性或活性降低记录；解读正面研究前请查看所有警示。")+'</p>'+(outside.length?'<details><summary>'+t("Warnings from other study contexts","Amaran daripada konteks kajian lain","其他研究情境中的警示")+'</summary>'+evidenceRowsHTML(outside)+'</details>':'')+'</div>':'';
 const related=groups.includes("Durian · root rot")?durianMixtureNote(x.m,a):"";
 return '<article class="reverse-pathogen" data-reverse-pathogen="'+esc(x.m.id)+'"><div class="eff-title"><div><h3>'+organismHTML(x.m)+'</h3><p class="subtle">'+esc(L(x.m.type))+'</p></div>'+'<div class="eff-title-badges">'+evidenceBadge(x.kind)+(x.warn?evidenceBadge(x.warn)+'<span class="eff-badge-note">'+elsewhereNote(reverseScope,x.others)+'</span>':'')+'</div></div>'+related+warnings+groups.map(scope=>{
  const rows=x.rows.filter(r=>studyScope(r)===scope);
  const kinds=[...new Set(rows.map(r=>r.kind))];
  return '<section class="reverse-context"><h4>'+esc(studyScopeDisplay(scope))+'</h4><div class="reverse-badges">'+kinds.map(evidenceBadge).join("")+'</div><details class="reverse-findings"><summary>'+rows.length+' '+t("study observations · view findings and sources","pemerhatian kajian · lihat penemuan dan sumber","条研究观察 · 查看结果及来源")+'</summary>'+evidenceRowsHTML(rows)+'</details><button class="btn secondary reverse-inspect" data-reverse-pair="'+esc(x.m.id)+'" data-reverse-scope="'+esc(scope)+'">'+t("Inspect match & rotation","Semak padanan dan putaran","查看匹配与轮换")+' →</button></section>';
 }).join("")+'</article>';
}
function reverseResultsHTML(name){
 const all=reverseMatches(name),scoped=reverseRows(name,reverseScope),matches=reverseRows(name,reverseScope,reverseFilter);
 
 const recordCount=matches.reduce((n,x)=>n+x.rows.length,0);
 const totalPathogens=microbes.filter(m=>m.role==="Pathogen").length;
 return '<div class="reverse-stats"><div><b>'+all.length+'</b><span>'+t("Pathogens with records","Patogen dengan rekod","有证据记录的病原")+'</span></div><div><b>'+scoped.filter(x=>x.field).length+'</b><span>'+t("With field trial support","Dengan bukti ujian ladang","有田间试验支持")+'</span></div><div><b>'+scoped.filter(x=>x.flag).length+'</b><span>'+t("With resistance / limitations","Dengan kerintangan / had","有抗药性 / 局限")+'</span></div></div><p class="subtle">'+t("Counts describe this register, not a complete global treatment spectrum. Field and warning counts can overlap.","Kiraan hanya untuk daftar ini, bukan spektrum rawatan global. Kiraan ladang dan amaran boleh bertindih.","计数仅反映本库，并非全球完整防治谱。田间支持与警示可能重叠。")+' '+all.length+' / '+totalPathogens+' '+t("encyclopedia pathogens have records for this ingredient.","patogen ensiklopedia mempunyai rekod untuk perawis ini.","百科病原对此成分有记录。")+'</p>'+
 '<div class="reverse-result-heading"><h3>'+t("Documented pathogen spectrum","Spektrum patogen direkodkan","有记录的病原谱")+'</h3><span class="eff-count">'+matches.length+' / '+scoped.length+' '+t("pathogens","patogen","种病原")+' · '+recordCount+' '+t("observations","pemerhatian","条观察")+'</span></div>'+
 (matches.length?((matches.some(x=>x.field||x.plantLab||x.guidance)?'<h4 class="reverse-group-heading">'+t("Activity or use-context evidence","Bukti aktiviti atau konteks penggunaan","活性或使用背景证据")+'</h4><div class="reverse-pathogens">'+matches.filter(x=>x.field||x.plantLab||x.guidance).map(x=>reversePathogenCard(x,ingredientEntry(name))).join("")+'</div>':'')+
 (matches.some(x=>!x.field&&!x.plantLab&&!x.guidance)?'<h4 class="reverse-group-heading caution">'+t("Limitations only — not supported treatment matches","Had sahaja — bukan padanan rawatan disokong","仅有局限记录 — 非有证据的治疗匹配")+'</h4><div class="reverse-pathogens">'+matches.filter(x=>!x.field&&!x.plantLab&&!x.guidance).map(x=>reversePathogenCard(x,ingredientEntry(name))).join("")+'</div>':'')):'<p class="finder-empty">'+(all.length?t("No records match the selected filters.","Tiada rekod sepadan dengan penapis.","没有符合筛选条件的记录。"):t("No ingredient-specific pathogen observations are curated yet. This is not evidence of ineffectiveness. Do not infer coverage from FRAC alone.","Belum ada pemerhatian khusus perawis. Ini bukan bukti tidak berkesan. Jangan simpulkan daripada FRAC sahaja.","尚无此成分的病原特定观察记录。这不代表无效，不能仅凭 FRAC 推断防治范围。"))+'</p>');
}
function reverseFungicideHTML(){
 const a=ingredientEntry(efficacyIngredient)||ingredientCatalog()[0],g=a.group;
 const options=ingredientCatalog().map(x=>'<option value="'+esc(x.name)+'"'+(x.name===a.name?' selected':'')+'>'+esc(x.name)+' · FRAC '+esc(x.group.code)+' ('+reverseMatches(x.name).length+')</option>').join("");
 const filters=[["all",t("All records","Semua rekod","全部记录")],["field",t("Field support","Bukti ladang","田间支持")],["research",t("Plant / lab support","Bukti tanaman / makmal","植株 / 实验室支持")],["guidance",t("Use context","Konteks penggunaan","使用背景")],["caution",t("Resistance / limits","Kerintangan / had","抗药性 / 局限")]];
 return '<section class="card reverse-finder"><div class="eff-title"><div><h2>'+t("Find pathogens by exact fungicide ingredient","Cari patogen mengikut perawis fungisid","按杀菌剂有效成分查询病原")+'</h2><p>'+t("Choose an active ingredient to see all linked pathogen records, including unsuccessful or resistant results.","Pilih perawis aktif untuk melihat semua rekod patogen, termasuk keputusan lemah atau kerintangan.","选择有效成分，查看全部关联病原记录，包括无效或抗药性结果。")+'</p></div></div><div class="reverse-controls"><div><label for="reverse-ingredient">'+t("Exact active ingredient (A–Z)","Perawis aktif (A–Z)","有效成分（A–Z）")+'</label><select id="reverse-ingredient">'+options+'</select></div><div><label for="reverse-context">'+t("Studied crop / disease","Tanaman / penyakit dikaji","已研究作物 / 病害")+'</label><select id="reverse-context">'+reverseScopeOptions(a.name)+'</select></div><div><label for="reverse-filter">'+t("Evidence setting / warning","Jenis bukti / amaran","证据类型 / 警示")+'</label><select id="reverse-filter">'+filters.map(([id,label])=>'<option value="'+id+'"'+(reverseFilter===id?' selected':'')+'>'+label+'</option>').join("")+'</select></div></div>'+
 '<div class="reverse-moa"><span class="badge">FRAC '+esc(g.code)+'</span> <b>'+esc(L(g.name))+'</b><p>'+esc(L(g.target))+'</p><small>'+t("Mode of action is not a treatment-spectrum claim.","Mekanisme tindakan bukan tuntutan spektrum rawatan.","作用机制不代表防治谱。")+'</small></div>'+collateralImpactHTML(a)+
 '<div class="eff-reg"><b>'+t("Malaysia registration: not verified","Pendaftaran Malaysia: belum disahkan","马来西亚登记：未核实")+'</b><p>'+t("Check the exact product, crop, pathogen and approved label before use; study activity does not guarantee field control.","Semak produk, tanaman, patogen dan label diluluskan sebelum guna; aktiviti kajian bukan jaminan kawalan ladang.","使用前核实具体产品、作物、病原及登记标签；研究活性不保证田间防效。")+'</p><a href="'+esc(refs.sismarp[1])+'" target="_blank" rel="noopener noreferrer">'+t("Open Malaysia DOA SISMARP","Buka SISMARP Jabatan Pertanian","打开马来西亚农业局 SISMARP")+' ↗</a></div><div id="reverse-results">'+reverseResultsHTML(a.name)+'</div></section>';
}
function reverseClick(d){
 if(d.fungicideMode&&["pathogen","ingredient"].includes(d.fungicideMode)){
  fungicideMode=d.fungicideMode;reverseScope="";reverseFilter="all";render();document.querySelector('[data-fungicide-mode="'+fungicideMode+'"]')?.focus?.({preventScroll:true});return true;
 }
 if(d.reversePair){
  const name=efficacyIngredient,m=profileById(d.reversePair);
  if(!m||!evidenceFor(m.id,name).length)return true;
  resetPathogenFinder(m.id);selectEfficacyPathogen(m.id);setEvidenceIngredient(name);fungicideMode="pathogen";
  Object.assign(rotationState,{pathogen:m.id,scope:rotationContexts(m).includes(d.reverseScope)?d.reverseScope:"",first:name,second:""});
  render();$("#eff-summary")?.scrollIntoView?.({block:"start"});return true;
 }
 return false;
}
function bindReverseFungicides(){
 const redraw=()=>{$("#reverse-results").innerHTML=reverseResultsHTML(efficacyIngredient);};
 $("#reverse-ingredient").addEventListener("change",e=>{
  setEvidenceIngredient(e.target.value);reverseScope="";reverseFilter="all";render();$("#reverse-ingredient")?.focus?.({preventScroll:true});
 });
 $("#reverse-context").addEventListener("change",e=>{reverseScope=e.target.value;redraw()});
 $("#reverse-filter").addEventListener("change",e=>{reverseFilter=e.target.value;redraw()});
}
