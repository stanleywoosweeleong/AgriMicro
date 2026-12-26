/* AgriMicro v3: original evidence-linked educational summaries. */
Object.assign(refs,{
 papayadieb:["Erwinia mallotivora associated with papaya dieback in Peninsular Malaysia","https://pmc.ncbi.nlm.nih.gov/articles/PMC3039941/","Malaysian primary research"],
 papayadoa:["Sarawak Department of Agriculture: bacterial dieback of papaya","https://doa.sarawak.gov.my/web/subpage/webpage_view/510","Malaysian extension"],
 pineapplebhr:["UiTM/USM research: bacterial heart rot in pineapple MD2","https://ejournal.usm.my/tlsr/article/view/tlsr_vol33-no-1-2022_5","Malaysian research"],
 pinephot:["Queensland Government: bacterial heart rot and fruit collapse of pineapple","https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/priority-pest-disease/bacterial-rot-collapse-pineapple","Extension / photographs"],
 papayaprsv:["University of Hawai‘i: papaya ringspot virus and anthracnose","https://cms.ctahr.hawaii.edu/uhmgpd/Diagnose/Fruits/Papaya/Spots-on-fruit","Extension / photographs"],
 mangoanth09:["Pacific Pests, Pathogens & Weeds: Mango anthracnose (009)","https://apps.lucidcentral.org/ppp_v9/text/web_full/entities/mango_anthracnose_009.htm","Extension fact sheet"],
 bbtv:["NSW Government: banana bunchy top virus","https://www.nsw.gov.au/regional-and-primary-industries/biosecurity/plant-biosecurity/plant-pest-disease-library/banana-bunch-top-virus","Extension / photographs"],
 slcmv:["Cassava mosaic disease in Southeast Asia","https://doi.org/10.1094/PHYTO-12-22-0457-V","Review"],
 slcmvvn:["First report of Sri Lankan cassava mosaic virus in Vietnam","https://doi.org/10.1094/PDIS-05-18-0805-PDN","Regional disease note"],
 methyl:["Methylobacterium in plant–microbe interactions","https://www.jstage.jst.go.jp/article/plantbiotechnology/42/3/42_25.0309a/_article","Review"],
 chlororaphis:["Pseudomonas chlororaphis metabolites in biocontrol","https://pubmed.ncbi.nlm.nih.gov/33978868/","Review"],
 serendipita:["Serendipita indica: agricultural review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9787873/","Review"],
 trichoreview:["Trichoderma: a plant-beneficial microorganism for sustainable agriculture","https://www.nature.com/articles/s41579-022-00819-5","Review"],
 asperellum:["Trichoderma species in plant disease biocontrol","https://pmc.ncbi.nlm.nih.gov/articles/PMC9921048/","Review"],
 pochonia:["Pochonia chlamydosporia and nematode biocontrol","https://pmc.ncbi.nlm.nih.gov/articles/PMC3625126/","Review"],
 alpha:["NCI Bioinformatics: alpha diversity and rarefaction","https://bioinformatics.ccr.cancer.gov/docs/qiime2/Lesson5/","Analysis learning resource"],
 beta:["NCI Bioinformatics: beta diversity","https://bioinformatics.ccr.cancer.gov/docs/qiime2/Lesson6/","Analysis learning resource"]
});
const v3rows=[
// id, name, type, role, shape, habitat, desc, mechanism, crops, ref, zh, ms, function, trait, ms desc, ms mech, zh desc, zh mech
["erwinia","Erwinia mallotivora","Bacterium","Pathogen","rod","Papaya tissues","A bacterial pathogen documented in papaya dieback in Peninsular Malaysia.","Systemic and localized disease can damage leaves, stems and crowns.","Papaya","papayadieb","木瓜枯梢病相关欧文氏菌","Bakteria mati rosot betik","Papaya dieback","Rod-shaped bacterium; laboratory confirmation distinguishes related species.","Patogen bakteria yang dilaporkan menyebabkan mati rosot betik di Semenanjung Malaysia.","Penyakit setempat dan sistemik boleh merosakkan daun, batang dan pucuk.","马来西亚半岛已有该细菌导致木瓜枯梢病的研究记录。","局部及系统性侵染可损伤叶、茎和顶芽。"],
["dickeya","Dickeya zeae","Bacterium","Pathogen","rod","Susceptible plant tissues","A bacterial species associated with pineapple heart rot in Malaysian research.","Tissue maceration and decay disrupt the developing heart of the plant.","Pineapple, maize","pineapplebhr","玉米迪基氏菌","Bakteria reput jantung nanas","Bacterial soft rot / heart rot","Rod-shaped bacterium; species-level diagnosis requires testing.","Spesies bakteria yang dikaitkan dengan reput jantung nanas dalam penyelidikan Malaysia.","Pereputan tisu menjejaskan bahagian tengah tumbuhan yang sedang berkembang.","马来西亚研究记录了该细菌与菠萝心腐病的关联。","组织软化和腐烂损害植株生长中心。"],
["prsv","Papaya ringspot virus (PRSV)","Virus","Pathogen","virus-flex","Living host cells","A plant virus associated with fruit ring patterns, leaf mosaic and stunting in papaya.","Viral infection disturbs host cell function; symptoms vary with the isolate and host.","Papaya","papayaprsv","木瓜环斑病毒","Virus bintik cincin betik","Viral disease","Conceptual flexible viral particle; not visible in normal light microscopy.","Virus tumbuhan yang dikaitkan dengan corak cincin buah, mozek daun dan pertumbuhan terbantut pada betik.","Jangkitan virus mengganggu fungsi sel perumah; gejala berbeza mengikut isolat dan perumah.","与木瓜果实环斑、叶片花叶及矮化相关的植物病毒。","病毒侵染扰乱宿主细胞功能；症状因分离株和宿主而异。"],
["bbtv","Banana bunchy top virus (BBTV)","Virus","Pathogen","virus-round","Living banana cells","Associated with narrow upright leaves, vein streaking and reduced growth in banana.","Viral infection affects developing leaves and overall plant growth.","Banana","bbtv","香蕉束顶病毒","Virus pucuk berumpun pisang","Viral disease","Conceptual rounded viral particles; not a light micrograph.","Dikaitkan dengan daun pisang sempit tegak, jalur urat daun dan pertumbuhan berkurang.","Jangkitan virus menjejaskan daun yang berkembang dan pertumbuhan tumbuhan.","与香蕉狭窄直立的新叶、叶脉条纹和生长受阻有关。","病毒侵染影响叶片发育和植株生长。"],
["slcmv","Sri Lankan cassava mosaic virus (SLCMV)","Virus","Pathogen","virus-twin","Living plant cells","A begomovirus associated with cassava mosaic disease in Southeast Asia.","Infection interferes with plant growth and leaf development.","Cassava","slcmv","斯里兰卡木薯花叶病毒","Virus mozek ubi kayu Sri Lanka","Viral disease","Conceptual paired geminate particles; not a light micrograph.","Begomovirus yang dikaitkan dengan penyakit mozek ubi kayu di Asia Tenggara.","Jangkitan mengganggu pertumbuhan tumbuhan dan perkembangan daun.","与东南亚木薯花叶病相关的双生病毒。","侵染影响植株生长和叶片发育。"],
["methyl","Methylobacterium / Methylorubrum spp.","Bacterium","Variable","rod","Phyllosphere and plant tissues","Pink-pigmented methylotrophic bacteria include strains studied for plant growth effects.","Some members use one-carbon compounds associated with plants and interact with hormone and nutrient pathways.","Rice, vegetables, fruit trees","methyl","甲基杆菌及近缘属","Bakteria metilotrof berpigmen merah jambu","Phyllosphere / growth promotion","Rod-shaped bacteria; strain and taxonomy matter.","Bakteria metilotrof berpigmen merah jambu termasuk strain yang dikaji untuk pertumbuhan tumbuhan.","Sesetengah ahli menggunakan sebatian satu karbon berkaitan tumbuhan dan berinteraksi dengan laluan hormon dan nutrien.","粉红色甲基营养细菌中，有菌株被研究其促生长作用。","部分成员利用植物相关的一碳化合物，并参与激素和营养互作。"],
["chlororaphis","Pseudomonas chlororaphis","Bacterium","Beneficial","rod","Rhizosphere","Certain strains are studied as plant-associated biological control agents.","Competition and antimicrobial metabolites contribute to strain-specific interactions.","Vegetables, cereals","chlororaphis","绿针假单胞菌","Pseudomonas chlororaphis","Biocontrol / rhizosphere competition","Rod-shaped bacterium; activity varies by strain.","Strain tertentu dikaji sebagai agen kawalan biologi berkaitan tumbuhan.","Persaingan dan metabolit antimikrob menyumbang kepada interaksi khusus strain.","部分菌株被研究用作植物相关生防菌。","竞争和抗微生物代谢物参与菌株特异性互作。"],
["serendipita","Serendipita indica","Fungus","Beneficial","myco","Plant roots","A root-associated endophytic fungus studied for growth and stress responses in several crops.","Root association may modify nutrient acquisition and host physiological responses.","Vegetables, maize, cereals","serendipita","印度梨形孢菌","Kulat endofit Serendipita indica","Root symbiosis / growth promotion","Hyphae and thick-walled spores; not an arbuscular mycorrhizal fungus.","Kulat endofit akar yang dikaji untuk pertumbuhan dan tindak balas tekanan beberapa tanaman.","Hubungan akar mungkin mengubah pemerolehan nutrien dan fisiologi perumah.","在多种作物中被研究其促生长及抗逆反应的根内生真菌。","根部关联可能改变养分吸收和宿主生理反应。"],
["asperellum","Trichoderma asperellum","Fungus","Beneficial","tricho","Soil and rhizosphere","Some isolates show promising antagonism and plant interaction in agricultural research.","Competition, interaction with other fungi and plant-mediated responses vary by isolate.","Vegetables, fruit trees, oil palm","asperellum","棘孢木霉","Kulat Trichoderma asperellum","Biocontrol / fungal antagonism","Branching conidiophores; identification needs more than appearance.","Sesetengah isolat menunjukkan antagonisme dan interaksi tumbuhan dalam penyelidikan pertanian.","Persaingan, interaksi dengan kulat lain dan tindak balas tumbuhan berbeza mengikut isolat.","部分分离株在农业研究中表现出拮抗和植物互作潜力。","竞争、与其他真菌的互作及植物介导反应因分离株而异。"],
["pochonia","Pochonia chlamydosporia","Fungus","Beneficial","spores","Soil and rhizosphere","A fungus studied for management of plant-parasitic nematodes.","Certain isolates interact with nematode eggs and the root environment; effectiveness depends on the system.","Vegetables, cereals","pochonia","厚垣普可尼亚菌","Kulat Pochonia chlamydosporia","Nematode biocontrol","Thick-walled spores and hyphae; strain identity matters.","Kulat yang dikaji untuk pengurusan nematod parasit tumbuhan.","Isolat tertentu berinteraksi dengan telur nematod dan persekitaran akar; keberkesanan bergantung pada sistem.","用于研究植物寄生线虫管理的真菌。","部分分离株与线虫卵及根际互作；效果取决于具体系统。"]
];
for(const [id,name,type,role,shape,habitat,desc,mechanism,crops,ref,zh,ms,func,trait,md,mm,zd,zm] of v3rows){
 microbes.push({id,name,type,role,shape,habitat,desc,mechanism,crops,ref,zh,ms,function:func,trait});
 profileTranslations[id]={ms:{desc:md,mechanism:mm},zh:{desc:zd,mechanism:zm}};
}
microbes.find(m=>m.id==="tricho").refs.push("trichoreview");
microbes.find(m=>m.id==="erwinia").refs=["papayadoa"];
microbes.find(m=>m.id==="dickeya").refs=["pinephot"];
microbes.find(m=>m.id==="slcmv").refs=["slcmvvn"];
cropAtlas.push(
 {key:"Papaya",ms:"Betik",zh:"木瓜",latin:"Carica papaya",icon:"🟠",description:"Tropical fruit crop with bacterial, viral and fungal disease challenges.",disease:"Bacterial dieback and ringspot",microbe:"erwinia",clues:"Record water-soaked crown or leaf injury, mottled leaves and fruit ring patterns.",different:"Other fruit rots, abiotic injury and virus diseases may overlap.",sources:["papayadieb","papayadoa","papayaprsv"],beneficial:["bacillus","mycorrhiza"],related:["erwinia","prsv","phytophthora","colletotrichum"]},
 {key:"Cassava",ms:"Ubi kayu",zh:"木薯",latin:"Manihot esculenta",icon:"🍠",description:"A tropical root crop with important viral diseases in parts of Southeast Asia.",disease:"Cassava mosaic disease",microbe:"slcmv",clues:"Observe patchy leaf colour, deformation and growth reduction.",different:"Nutrient problems, other viruses and noninfectious leaf injury require differentiation.",sources:["slcmv","slcmvvn"],beneficial:["mycorrhiza","bacillus"],related:["slcmv"]},
 {key:"Mango",ms:"Mangga",zh:"芒果",latin:"Mangifera indica",icon:"🥭",description:"Orchard crop where flower and fruit health influence production.",disease:"Anthracnose",microbe:"colletotrichum",clues:"Record dark lesions on fruit and injury to floral tissues.",different:"Other fruit rots, sap injury and physical damage may look similar.",sources:["papayaprsv","mangoBacillus"],beneficial:["velezensis","methyl","mycorrhiza"],related:["colletotrichum"]}
);
Object.assign(atlasTranslations,{
 Papaya:[["Tanaman buah tropika dengan penyakit bakteria, virus dan kulat.","Mati rosot bakteria dan bintik cincin","Catat kerosakan berair pada pucuk atau daun, daun mozek dan corak cincin buah.","Reput buah lain, kecederaan abiotik dan penyakit virus boleh menyerupai gejala."],["面临细菌、病毒及真菌病害的热带水果作物。","细菌性枯梢病与环斑病","记录顶芽或叶片水渍状损伤、叶片花斑及果实环纹。","其他果腐、非生物损伤及病毒病可能表现相似。"]],
 Cassava:[["Tanaman berubi tropika dengan penyakit virus penting di sebahagian Asia Tenggara.","Penyakit mozek ubi kayu","Perhatikan warna daun bertompok, perubahan bentuk dan pertumbuhan berkurang.","Masalah nutrien, virus lain dan kecederaan bukan jangkitan perlu dibezakan."],["东南亚部分地区面临重要病毒病的热带根茎作物。","木薯花叶病","观察叶片颜色斑驳、变形和生长受阻。","需区分营养问题、其他病毒和非感染性叶片损伤。"]],
 Mango:[["Tanaman dusun yang bergantung pada kesihatan bunga dan buah.","Antraknos","Catat lesi gelap pada buah dan kecederaan tisu bunga.","Reput buah lain dan kecederaan fizikal mungkin serupa."],["开花和果实健康影响产量的果园作物。","炭疽病","记录果实深色病斑及花组织受损情况。","其他果腐及物理损伤可能有相似表现。"]]
});
const pine=cropAtlas.find(c=>c.key==="Pineapple");pine.related.push("dickeya");pine.sources.push("pineapplebhr","pinephot");
cropAtlas.find(c=>c.key==="Banana").related.push("bbtv");
cropAtlas.find(c=>c.key==="Banana").sources.push("bbtv");
const v3Symptoms={
 Leaf:["Daun","叶片"],Root:["Akar","根部"],Stem:["Batang","茎干"],Fruit:["Buah","果实"],Crown:["Pucuk / kanopi","顶芽／树冠"],Wilt:["Layu","萎蔫"]
};
// Disease, localized title, profile, anatomical parts, observation (en, ms, zh), alternatives, reference keys.
const conditions=[
 ["palmrot","Oil palm",["Basal stem rot","Reput pangkal batang","基腐病"],"ganoderma",["Root","Stem","Crown"],["Progressive canopy decline with possible decay at the stem base or fungal brackets.","Kanopi merosot secara beransur; reput pangkal batang atau jasad buah kulat mungkin kelihatan.","树冠逐渐衰弱，茎基可能腐烂或出现菌盖。"],"Nutrient stress, root injury, other stem rots.",["ganoderma2","ganoderma3"]],
 ["durianrot","Durian",["Phytophthora diseases","Penyakit Phytophthora","疫霉病害"],"phytophthora",["Root","Stem","Fruit","Wilt"],["Root decline, stem lesions or fruit rot; compare orchard history.","Akar merosot, lesi batang atau reput buah; semak sejarah dusun.","根系衰弱、茎部病斑或果腐；结合果园历史。"],"Poor drainage, physical injury, other pathogens.",["durian","phytomy"]],
 ["riceblast","Rice",["Rice blast","Karah padi","稻瘟病"],"pyricularia",["Leaf","Stem"],["Pointed or spindle-like lesions with paler centres may occur on leaves.","Lesi runcing atau berbentuk gelendong dengan pusat lebih pucat mungkin kelihatan pada daun.","叶片可能出现中心较浅、两端尖的纺锤形病斑。"],"Brown spot, nutrient or chemical injury.",["blast"]],
 ["ricesheath","Rice",["Sheath blight","Hawar seludang","纹枯病"],"rhizoctonia",["Leaf","Stem"],["Oval lesions on the sheath near the waterline may expand into the canopy.","Lesi bujur pada seludang berhampiran paras air boleh meluas ke kanopi.","近水面的叶鞘可出现椭圆病斑并向上扩展。"],"Stem rot and stem-borer injury.",["sheath"]],
 ["riceblight","Rice",["Bacterial leaf blight","Hawar daun bakteria","白叶枯病"],"xoo",["Leaf","Wilt"],["Leaf discoloration and drying; progression and field pattern are informative.","Daun berubah warna dan kering; perkembangan dan corak di sawah berguna.","叶片变色和枯干；病程与田间分布有助于评估。"],"Other blights, abiotic desiccation, nutrient stress.",["xoo"]],
 ["rubberrot","Rubber",["White root rot","Reput akar putih","白根病"],"rigidoporus",["Root","Crown","Wilt"],["Root-associated white fungal material may accompany progressive canopy decline.","Bahan kulat putih pada akar mungkin hadir bersama kemerosotan kanopi.","根部白色菌丝状物可能伴随树冠逐渐衰弱。"],"Other root rots and noninfectious decline.",["rubber","rubber2"]],
 ["bananatr4","Banana",["Fusarium wilt TR4","Layu Fusarium TR4","镰刀菌枯萎病 TR4"],"tr4fusarium",["Root","Leaf","Wilt"],["Yellowing and progressive wilting can occur; specialist confirmation is essential.","Kekuningan dan layu beransur boleh berlaku; pengesahan pakar penting.","可出现黄化和逐渐萎蔫；须由专业人员确认。"],"Other wilt lineages, bacterial wilt and water stress.",["tr4"]],
 ["blackstreak","Banana",["Black Sigatoka","Sigatoka hitam","黑叶斑病"],"sigatoka",["Leaf"],["Dark streaks and later leaf necrosis may reduce green leaf area.","Jalur gelap dan nekrosis daun boleh mengurangkan kawasan daun hijau.","深色条斑及后期坏死可减少绿色叶面积。"],"Other leaf spots or injury.",["sigatoka"]],
 ["bananatop","Banana",["Banana bunchy top","Pucuk berumpun pisang","香蕉束顶病"],"bbtv",["Leaf","Crown"],["New leaves may become crowded, erect and narrow, with dark vein markings.","Daun baharu mungkin rapat, tegak dan sempit dengan tanda gelap pada urat.","新叶可能密集直立且狭窄，并有深色叶脉标记。"],"Other viral disorders or stunting from abiotic stress.",["bbtv"]],
 ["pepperanth","Chilli",["Anthracnose","Antraknos","炭疽病"],"cnymphaeae",["Fruit"],["Sunken fruit lesions; note whether damage changes during ripening.","Lesi buah tenggelam; catat perubahan semasa pemasakan.","果实凹陷病斑；记录成熟期间损伤变化。"],"Multiple Colletotrichum species, other fruit rots.",["anthracnose"]],
 ["pepperphy","Chilli",["Phytophthora rot","Reput Phytophthora","疫霉腐烂"],"pcapsici",["Root","Stem","Fruit","Wilt"],["Root, crown or fruit injury and wilt may appear together.","Kerosakan akar, pangkal atau buah mungkin hadir bersama layu.","根、茎基或果实损伤可能与萎蔫同时出现。"],"Other root rots, waterlogging, vascular disease.",["capsici","peppers"]],
 ["pepperwilt","Chilli",["Bacterial wilt","Layu bakteria","青枯病"],"ralstonia",["Wilt","Stem"],["Wilt may develop even when leaves are initially green.","Layu boleh berlaku walaupun daun pada awalnya masih hijau.","即使叶片初期仍为绿色，也可能发生萎蔫。"],"Fungal wilts, root damage, heat or water stress.",["wilt"]],
 ["cocoapod","Cocoa",["Black pod","Reput buah hitam","黑果病"],"phytophthora",["Fruit"],["Darkening and rotting of pods; observe distribution of lesions.","Buah koko menjadi gelap dan reput; perhatikan taburan lesi.","果荚变暗腐烂；观察病斑分布。"],"Other pod pathogens and physical injury.",["phytomy","phytopalm"]],
 ["pineheart","Pineapple",["Bacterial heart rot","Reput jantung bakteria","细菌性心腐病"],"dickeya",["Crown","Fruit","Stem"],["Water-soaked basal leaf tissue or heart decay; fruits may also be affected.","Tisu pangkal daun berair atau reput jantung; buah mungkin terjejas.","叶基部水渍状损伤或心部腐烂，也可能影响果实。"],"Phytophthora rot and other tissue injuries.",["pineapplebhr","pinephot"]],
 ["pinephy","Pineapple",["Phytophthora heart/root rot","Reput jantung/akar Phytophthora","疫霉心腐／根腐病"],"pnicotianae",["Crown","Root"],["Central leaf decline or root injury; distinguish from bacterial rot.","Daun tengah merosot atau akar rosak; bezakan daripada reput bakteria.","中心叶衰弱或根损伤；需与细菌性腐烂区分。"],"Bacterial heart rot, other rots and water stress.",["pineapple","phytomy"]],
 ["hlb","Citrus",["Huanglongbing (HLB)","Penyakit penghijauan sitrus","柑橘黄龙病"],"liberibacter",["Leaf","Fruit","Crown"],["Uneven leaf mottling, distorted fruits and canopy decline may occur.","Belang daun tidak sekata, buah cacat dan kanopi merosot mungkin berlaku.","可能出现不均匀斑驳、果实畸形和树冠衰弱。"],"Nutrient deficiency and other citrus disorders.",["citrus"]],
 ["papayad","Papaya",["Bacterial dieback","Mati rosot bakteria","细菌性枯梢病"],"erwinia",["Leaf","Crown","Stem"],["Greasy-looking or water-soaked lesions and crown decline.","Lesi kelihatan berminyak atau berair serta pucuk merosot.","油渍状或水渍状病斑与顶芽衰弱。"],"Other bacterial diseases, fungal rot or abiotic injury.",["papayadieb","papayadoa"]],
 ["papayav","Papaya",["Papaya ringspot","Bintik cincin betik","木瓜环斑病"],"prsv",["Leaf","Fruit"],["Fruit rings and leaf mosaic or distortion may accompany stunting.","Cincin pada buah dan mozek atau perubahan bentuk daun boleh hadir bersama pertumbuhan terbantut.","果实环斑、叶片花叶或变形可能伴随矮化。"],"Other viruses and noninfectious leaf distortion.",["papayaprsv"]],
 ["cassavam","Cassava",["Cassava mosaic","Mozek ubi kayu","木薯花叶病"],"slcmv",["Leaf","Crown"],["Patchy leaf colour, misshapen leaves and reduced growth.","Warna daun bertompok, daun berubah bentuk dan pertumbuhan berkurang.","叶片斑驳、变形及生长受阻。"],"Other mosaic viruses and nutrient or chemical injury.",["slcmv","slcmvvn"]],
 ["mangoanth","Mango",["Anthracnose","Antraknos","炭疽病"],"colletotrichum",["Fruit","Leaf"],["Dark or sunken fruit lesions may become evident as fruit matures. Young leaves can carry small black irregular spots that enlarge and drop out, and flowers can blight in wet weather.","Lesi gelap atau tenggelam mungkin jelas apabila buah masak. Daun muda boleh membawa bintik hitam kecil tidak sekata yang membesar dan gugur, dan bunga boleh hangus dalam cuaca basah.","果实成熟时可能出现深色或凹陷病斑。嫩叶上可能出现不规则的小黑斑，扩大后脱落；潮湿天气下花朵可能枯焦。"],"Other fruit rots, sap or physical injury.",["mangoanth09"]]
].map(([id,crop,title,organism,parts,clue,alternatives,sources])=>({id,crop,title,organism,parts,clue,alternatives,sources}));
sections.splice(sections.findIndex(s=>s[0]==="crops")+1,0,["conditions","✚","Crop conditions","Keadaan tanaman","作物病症"]);
sections.splice(sections.findIndex(s=>s[0]==="lab")+1,0,["microbiome","▥","Microbiome data","Data mikrobiom","微生物组数据"]);
modules.unshift(["conditions","✚","Crop condition explorer","Browse evidence-linked crop conditions and observation clues."],["microbiome","▥","Microbiome data workspace","Compare sample composition and diversity from abundance tables."]);
Object.assign(uiTranslations,{
 "Virus":["Virus","病毒"],
 "Viral disease":["Penyakit virus","病毒病"],
 "Browse evidence-linked crop conditions and observation clues.":["Terokai keadaan tanaman dan petunjuk pemerhatian berasaskan bukti.","探索有文献支持的作物病症与观察线索。"],
 "Compare sample composition and diversity from abundance tables.":["Bandingkan komposisi dan kepelbagaian sampel daripada jadual kelimpahan.","通过丰度表比较样品组成与多样性。"],
 "Crop condition explorer":["Peneroka keadaan tanaman","作物病症查阅"],
 "Select crop":["Pilih tanaman","选择作物"],
 "Plant part or sign":["Bahagian tumbuhan atau tanda","植物部位或表现"],
 "All plant parts":["Semua bahagian tumbuhan","所有部位"],
 "Search conditions...":["Cari keadaan...","搜索病症…"],
 "Observations to look for":["Pemerhatian yang berguna","观察线索"],
 "Similar appearances":["Rupa yang serupa","相似表现"],
 "Record an observation":["Rekod pemerhatian","记录观察"],
 "Open condition explorer":["Buka peneroka keadaan","打开病症查阅"],
 "Matching conditions":["Keadaan sepadan","匹配病症"],
 "No matching conditions.":["Tiada keadaan sepadan.","没有匹配病症。"],
 "Browse reference conditions, not a diagnosis.":["Terokai keadaan rujukan, bukan diagnosis.","仅供查阅参考，不能确诊。"],
 "Virus particle illustration — not visible in a conventional light microscope.":["Ilustrasi zarah virus — tidak kelihatan dengan mikroskop cahaya biasa.","病毒颗粒示意图——普通光学显微镜无法观察。"],
 "Search field observations...":["Cari pemerhatian lapangan...","搜索田间观察…"],
 "Follow-up status":["Status susulan","跟进状态"],
 "Recorded":["Direkodkan","已记录"],
 "Follow-up":["Susulan","待跟进"],
 "Reviewed":["Disemak","已复核"],
 "All statuses":["Semua status","所有状态"],
 "Plants inspected":["Tumbuhan diperiksa","检查株数"],
 "Plants showing signs":["Tumbuhan menunjukkan tanda","出现症状株数"],
 "Observed incidence":["Insiden diperhatikan","观察到的发生率"],
 "Use sample data":["Guna data contoh","使用示例数据"],
 "Analyse table":["Analisis jadual","分析表格"],
 "Import CSV":["Import CSV","导入 CSV"],
 "Relative composition":["Komposisi relatif","相对组成"],
 "Within-sample diversity":["Kepelbagaian dalam sampel","样品内多样性"],
 "Between-sample dissimilarity":["Ketaksamaan antara sampel","样品间差异"],
 "Export diversity CSV":["Eksport CSV kepelbagaian","导出多样性 CSV"],
 "Export distance CSV":["Eksport CSV jarak","导出距离 CSV"],
 "Fictional example data":["Data contoh rekaan","虚构示例数据"]
});

/* Durian foliar blight: local Malaysian evidence and independent regional research.
 * Keep host association separate from chemical efficacy / product registration. */
Object.assign(refs,{
 durianRhizoDOA:["Malaysia Department of Agriculture · Durian pest management guide, Rhizoctonia foliar blight (p. 12)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf#page=13","Malaysian extension · symptoms and photographs"],
 durianRhizoMY:["Etiology and control of durian foliar blight and dieback caused by Rhizoctonia solani (1987)","https://doi.org/10.1111/j.1744-7348.1987.tb01456.x","Peninsular Malaysia primary research"],
 durianRhizoVN:["Thuan et al. (2008) · First report of R. solani AG 1-ID causing leaf blight on durian in Vietnam","https://pubmed.ncbi.nlm.nih.gov/30769621/","Regional primary research"],
 durianRhizoThai:["Preecha (2014) · Leaf assay screening antagonistic microorganisms against durian leaf web blight","https://doi.org/10.17660/ActaHortic.2014.1024.40","Thailand · leaf assay, not orchard efficacy"]
});
{
 const m=microbes.find(x=>x.id==="rhizoctonia");
 m.crops="Rice, durian, vegetables";
 m.desc="Causes rice sheath blight and Rhizoctonia foliar blight (leaf web blight) and dieback of durian. Some other groups cause seedling diseases.";
 m.mechanism="Hyphae invade susceptible tissues. In humid durian canopies, fungal threads may join adjacent leaves; host range depends on the anastomosis group (AG). Durian AG 1-ID is documented in Vietnam.";
 m.function="Sheath blight / durian foliar blight / damping-off";
 m.refs=[...new Set([...(m.refs||[]),"durianRhizoDOA","durianRhizoMY","durianRhizoVN","durianRhizoThai"])];
 profileTranslations.rhizoctonia={
  ms:{desc:"Penyebab hawar seludang padi serta hawar daun berjaring dan mati rosot durian. Kumpulan lain boleh menyerang anak benih.",mechanism:"Hifa menjangkiti tisu rentan. Dalam kanopi durian lembap, benang kulat boleh menghubungkan daun bersebelahan; julat perumah bergantung pada kumpulan anastomosis (AG). AG 1-ID dilaporkan pada durian di Vietnam."},
  zh:{desc:"导致水稻纹枯病、榴莲丝核菌叶枯病（蛛网状叶枯病）及枝梢枯死。其他部分群体可引起幼苗病害。",mechanism:"菌丝侵染易感组织。在潮湿的榴莲树冠中，菌丝可连接相邻叶片；宿主范围取决于菌丝融合群（AG）。越南榴莲已报道 AG 1-ID。"}
 };
 const d=cropAtlas.find(x=>x.key==="Durian");
 d.disease="Phytophthora root, stem and fruit diseases; Rhizoctonia foliar blight";
 d.clues="Distinguish root decline, stem lesions and fruit rot from water-soaked leaf spots that merge into brown patches. In humid conditions fungal threads can join neighbouring leaves; severe foliar blight may cause leaf fall and twig dieback.";
 d.different="Other fungal leaf blights, canopy injury, drainage stress and root diseases may overlap. Symptoms alone do not establish the pathogen.";
 d.related=[...new Set([...d.related,"rhizoctonia"])];
 d.sources=[...new Set([...d.sources,"durianRhizoDOA","durianRhizoMY","durianRhizoVN","durianRhizoThai"])];
 atlasTranslations.Durian[0][1]="Penyakit akar, batang dan buah Phytophthora; hawar daun Rhizoctonia";
 atlasTranslations.Durian[0][2]="Bezakan kemerosotan akar, lesi batang dan reput buah daripada bintik daun berair yang bercantum menjadi tompok perang. Dalam keadaan lembap, benang kulat boleh melekatkan daun bersebelahan; hawar teruk boleh menyebabkan daun gugur dan ranting mati.";
 atlasTranslations.Durian[0][3]="Hawar daun kulat lain, kecederaan kanopi, masalah saliran dan penyakit akar boleh kelihatan serupa. Gejala sahaja tidak mengesahkan patogen.";
 atlasTranslations.Durian[1][1]="疫霉根腐、茎腐及果腐病；丝核菌叶枯病";
 atlasTranslations.Durian[1][2]="区分根系衰弱、茎部病斑及果腐与叶片水渍状斑点融合形成的褐色斑块。潮湿时菌丝可能使相邻叶片粘连；严重叶枯可导致落叶和枝梢枯死。";
 atlasTranslations.Durian[1][3]="其他真菌叶枯病、树冠损伤、排水胁迫和根病可能有类似表现。仅凭症状不能确定病原。";
 conditions.splice(2,0,{id:"durianrhizo",crop:"Durian",title:["Rhizoctonia foliar blight (leaf web blight)","Hawar daun Rhizoctonia","榴莲丝核菌叶枯病（蛛网状叶枯）"],organism:"rhizoctonia",parts:["Leaf","Crown","Stem"],clue:["Initially water-soaked leaf spots can merge into irregular brown patches. In humid canopies, pale fungal threads may bind neighbouring leaves. Severe cases may show defoliation or twig dieback. Seedlings and established trees may be affected.","Bintik daun berair boleh bercantum menjadi tompok perang tidak sekata. Dalam kanopi lembap, benang kulat pucat boleh melekatkan daun bersebelahan. Serangan teruk boleh menyebabkan daun gugur atau ranting mati. Anak benih dan pokok dewasa boleh terjejas.","初期水渍状叶斑可融合成不规则褐色斑块。潮湿树冠中浅色菌丝可能使相邻叶片粘连。严重时可落叶或枝梢枯死。幼苗和成年树均可能受害。"],alternatives:"Other fungal foliar blights, leaf injury or canopy decline associated with root disease. Confirm with a plant pathology service.",sources:["durianRhizoDOA","durianRhizoMY","durianRhizoVN","durianRhizoThai"]});
}
