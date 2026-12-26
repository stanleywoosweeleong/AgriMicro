/* v3.6.2: second coverage audit. Crop identities and exact study contexts
 * remain distinct; international trial evidence is not Malaysian registration. */
Object.assign(refs,{
 legSoyWhite:["University of Minnesota Extension · Sclerotinia stem rot of soybean","https://extension.umn.edu/agriculture/crop-production/soybean/sclerotinia-stem-rot-white-mold-on-soybean","Crop extension · soybean"],
 legSoyRust:["University of Minnesota Extension · Soybean rust","https://extension.umn.edu/agriculture/crop-production/soybean/soybean-rust","Crop extension"],
 legRustMeta:["Dalla Lana et al. (2018) · Decline in fungicide performance for soybean rust in Brazil","https://doi.org/10.1094/PDIS-03-17-0408-RE","250 field trials across a decade"],
 peanutSpots:["Plant Disease · Peanut early and late leaf spot (2020)","https://doi.org/10.1094/PDIS-03-20-0547-RE","Taxon and disease association"],
 peanutLateGenome:["Phytopathology Frontiers (2024) · Nothopassalora personata genome and symptoms","https://doi.org/10.1094/PHYTOFR-10-23-0135-A","Primary research"],
 peanutDMI:["Plant Health Progress (2018) · Relative effects of DMI fungicides on peanut late leaf spot","https://doi.org/10.1094/PHP-09-17-0053-RS","Georgia · multi-year field trials"],
 peanutLate91:["Plant Disease (1991) · Fungicide mode of action and peanut late leaf spot","https://www.apsnet.org/publications/PlantDisease/BackIssues/Documents/1991Articles/PlantDisease75n07_699.pdf","Historical laboratory and field study"],
 peanutManual:["ICRISAT · Groundnut production manual","https://oar.icrisat.org/11529/1/Groundnut%20Production%20Manual_printed%20version.pdf","International crop extension"],
 peanutStem:["Plant Disease · Disease and yield response of peanut cultivars under varying fungicide inputs","https://doi.org/10.1094/PDIS-04-19-0771-RE","Field research · programs, not single-ingredient attribution"],
 maizeSouthMY:["Sarawak DOA · Crop development programme, maize diseases","https://doa.sarawak.gov.my/web/attachment/show/?docid=OWMrT2NpZjhFWDNwVU9ySXNKSXFLdz09OjpBfqLMsSnZ3crfnWL7_6Sk#page=88","Malaysian extension · historical name Helminthosporium maydis"],
 maizeSouthLab:["(2024) · Management of southern corn leaf blight with antagonists, botanicals and fungicides","https://indianjournals.com/article/prj-36-1-013","Laboratory and plant experiments"],
 maizeEar:["University of Minnesota Extension · Corn ear rots and mycotoxins","https://extension.umn.edu/agriculture/crop-production/corn/corn-ear-rots-and-mycotoxins","Crop extension"],
 maizeFumoMY:["(2017) · Fumonisin B1-producing Fusarium species from agricultural crops in Malaysia","https://www.sciencedirect.com/science/article/pii/S0261219417300765","Malaysian isolate research"],
 cabbageClubMY:["World Vegetable Center · Survey of cabbage nurseries in Cameron Highlands, Malaysia","https://worldveg.tind.io/record/73662/files/eb0444.pdf#page=314","Malaysian nursery survey"],
 clubrootMorph:["(2022) · The clubroot pathogen Plasmodiophora brassicae: a profile update","https://pmc.ncbi.nlm.nih.gov/articles/PMC9831288/","Taxonomy and life stages"],
 maizeBipolarisMorph:["(2014) · The genus Bipolaris","https://pmc.ncbi.nlm.nih.gov/articles/PMC4255534/","Morphology and taxonomy"],
 cabbageClub:["University of Minnesota Extension · Clubroot","https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/yard-and-garden-problems/clubroot","Crop extension"],
 cabbageClubAU:["(2014) · Clubroot in Australia: history, impacts and control research","https://doi.org/10.1080/07060661.2013.873482","Historical review · Australian brassica context"],
 cabbageAlt:["University of Minnesota Extension · Alternaria leaf spot and head rot of Brassica crops","https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-management/alternaria-leaf-blight","Crop extension"],
 cabbageSoft:["Utah State University Extension · Bacterial soft rot","https://extension.usu.edu/planthealth/ipm/notes_ag/veg-bacterial-soft-rot","Crop extension · cabbage"],
 cassavaBact:["(2021) · Cassava diseases caused by Xanthomonas phaseoli pv. manihotis and X. cassavae","https://doi.org/10.1111/mpp.13094","Review · pathogen biology"],
 cassavaEPPO:["EPPO · Xanthomonas phaseoli pv. manihotis","https://gd.eppo.int/taxon/XANTMN","Taxon reference"],
 papayaMY:["Sarawak DOA · Papaya diseases and disorders","https://doa.sarawak.gov.my/web/attachment/show/?docid=RFlrNGwvR3hYQkwrK3krNFVZdGlJdz09OjolxxNq7wCazEXZ7ZFVC4P6#page=1","Malaysian crop extension"],
 papayaQLD:["Queensland Government · Papaya Phytophthora diseases","https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/diseases/horticultural/papaya-phytophthora-diseases","Crop extension"],
 potatoLeaf:["University of Minnesota Extension · Potato leaf diseases","https://apps.extension.umn.edu/garden/diagnose/plant/vegetable/potato/leavesspots.html","Symptom reference"],
 tomatoSpot2:["University of Minnesota Extension · Bacterial spot of tomato and pepper","https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-and-insect-management/bacterial-spot-of-tomato-and-pepper","Crop extension"],
 cucAnth2:["University of Minnesota Extension · Anthracnose of cucurbits","https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/disease-management/anthracnose-of-cucurbits","Crop extension"],
 bananaMokoMY:["Malaysia DOA · Invasive alien species fact sheet, Moko disease","https://www.doa.gov.my/doa/resources/aktiviti_sumber/sumber_awam/penerbitan/buku/malaysia_factsheet_invasive_alien_species_agricultural_forestry_sector_2025.pdf#page=29","Malaysia · official disease reference"],
 bananaMokoEPPO:["EPPO · Ralstonia solanacearum species complex in Malaysia","https://gd.eppo.int/taxon/RALSSO/distribution/MY","Malaysia · published occurrence records"]
});
const cropBatch2Ids=[];
function batch2Profile(id,name,crops,shape,ref,ms,zh,desc,mechanism){
 researchProfile(id,name,crops,shape,ref,ms,zh,desc,mechanism);
 cropResearchIds.pop();cropBatch2Ids.push(id);
}
batch2Profile("soyRust","Phakopsora pachyrhizi","Legumes","spores","legSoyRust","Kulat karat kacang soya Asia","亚洲大豆锈菌",
 ["Asian soybean rust pathogen; a distinct rust species can cause very similar symptoms.","Patogen karat kacang soya Asia; spesies karat lain boleh menyebabkan gejala serupa.","亚洲大豆锈病病原；另有锈菌物种可造成相似症状。"],
 ["An obligate parasite of living host tissue; airborne spores initiate infections during favourable wet periods.","Parasit obligat tisu perumah hidup; spora melalui udara memulakan jangkitan sewaktu keadaan lembap sesuai.","专性寄生于活体寄主；潮湿适宜时气传孢子启动侵染。"]);
batch2Profile("peanutEarly","Passalora arachidicola","Legumes","spores","peanutSpots","Kulat bintik daun awal kacang tanah","落花生尾孢菌",
 ["A cause of early leaf spot of groundnut (peanut); symptoms overlap late leaf spot.","Punca bintik daun awal kacang tanah; gejala bertindih dengan bintik daun lewat.","花生早斑病病原之一；症状可与晚斑病重叠。"],
 ["Leaf infection produces necrotic lesions and can contribute to canopy loss; confirm the pathogen rather than relying on lesion colour.","Jangkitan daun menghasilkan lesi nekrotik dan kehilangan kanopi; sahkan patogen, bukan warna lesi sahaja.","叶部侵染产生坏死病斑并可导致落叶；需确认病原而非仅凭病斑颜色。"]);
batch2Profile("peanutLate","Nothopassalora personata","Legumes","spores","peanutLateGenome","Kulat bintik daun lewat kacang tanah","花生晚斑病菌",
 ["Late leaf spot of groundnut; older research uses Cercosporidium personatum.","Bintik daun lewat kacang tanah; kajian lama menggunakan nama Cercosporidium personatum.","花生晚斑病病原；旧研究使用 Cercosporidium personatum 名称。"],
 ["Necrotic leaf spots may merge, reducing photosynthetic area and causing early defoliation.","Bintik daun nekrotik boleh bercantum, mengurangkan luas fotosintesis dan menyebabkan luruhan daun awal.","坏死叶斑可融合，减少光合面积并导致提早落叶。"]);
batch2Profile("peanutRust","Puccinia arachidis","Legumes","spores","peanutManual","Kulat karat kacang tanah","花生柄锈菌",
 ["Rust pathogen of groundnut; orange to brown pustules are a useful observation but not a laboratory identification.","Patogen karat kacang tanah; pustul jingga hingga perang ialah petunjuk, bukan pengenalpastian makmal.","花生锈病病原；橙至褐色孢子堆是观察线索而非实验室鉴定。"],
 ["Rust infection produces pustules containing spores; damaged leaf tissue can dry and lose photosynthetic function.","Jangkitan karat menghasilkan pustul berspora; tisu daun rosak boleh kering dan hilang fungsi fotosintesis.","锈病侵染形成含孢子的孢子堆；受害叶组织可干枯并失去光合功能。"]);
batch2Profile("maizeMaydis","Bipolaris maydis","Maize","spores","maizeSouthMY","Kulat hawar daun selatan jagung","玉米小斑病菌",
 ["Causes southern corn leaf blight; older Malaysian guidance calls it Helminthosporium maydis.","Menyebabkan hawar daun selatan jagung; panduan lama Malaysia menamakannya Helminthosporium maydis.","引起玉米小斑病；马来西亚旧指南采用 Helminthosporium maydis 名称。"],
 ["Infection produces elongated leaf lesions and may affect other plant tissues; distinguish from northern leaf blight.","Jangkitan menghasilkan lesi daun memanjang dan boleh menjejaskan tisu lain; bezakan daripada hawar daun utara.","侵染产生长形叶斑，也可影响其他组织；需区别于玉米大斑病。"]);
batch2Profile("fusVert","Fusarium verticillioides","Maize","fusarium","maizeEar","Kulat reput tongkol Fusarium","串珠镰刀菌",
 ["A member of the Fusarium fujikuroi species complex associated with maize ear rot; some isolates can produce fumonisins.","Ahli kompleks spesies Fusarium fujikuroi berkaitan reput tongkol jagung; sesetengah isolat menghasilkan fumonisin.","属于镰刀菌复合群，与玉米穗腐病相关；部分分离株可产生伏马菌素。"],
 ["Colonization of kernels may take place with little visible mold. Mycotoxin contamination cannot be determined from appearance alone.","Pengkolonian biji boleh berlaku dengan sedikit kulapuk kelihatan. Pencemaran mikotoksin tidak boleh ditentukan daripada rupa sahaja.","籽粒定殖时霉菌可能不明显；不能仅凭外观判断真菌毒素污染。"]);
batch2Profile("clubroot","Plasmodiophora brassicae","Cabbage","flagellate","cabbageClub","Patogen akar gada kubis","芸薹根肿菌",
 ["A soilborne parasitic protist, not a true fungus. Root clubbing has been reported in Malaysian cabbage production.","Protista parasit bawaan tanah, bukan kulat sebenar. Akar gada dilaporkan dalam pengeluaran kubis Malaysia.","土传寄生原生生物，不是真菌；马来西亚甘蓝生产已有根肿病报道。"],
 ["Motile infection stages invade roots; abnormal growth forms clubs and impairs water uptake. Resting spores can persist in soil.","Peringkat jangkitan bergerak memasuki akar; pertumbuhan abnormal membentuk gada dan mengganggu pengambilan air. Spora rehat boleh kekal dalam tanah.","可运动的侵染阶段进入根部，异常生长形成根肿并妨碍吸水；休眠孢子可在土壤中存留。"]);
{
 const m=profileById("clubroot"),h=["Soil and susceptible crucifer roots","Tanah dan akar krusifer rentan","土壤与感病十字花科根部"],tr=["Conceptual motile protist stage; resting spores and root galls are not represented.","Peringkat protista bergerak secara konsep; spora rehat dan akar gada tidak ditunjukkan.","概念性运动阶段；未呈现休眠孢子及根肿。"];
 Object.assign(m,{type:"Protist",habitat:h[0],trait:tr[0]});uiTranslations[h[0]]=h.slice(1);uiTranslations[tr[0]]=tr.slice(1);
 m.refs.push("cabbageClubMY","clubrootMorph");
}
batch2Profile("altBrass","Alternaria brassicicola","Cabbage","spores","cabbageAlt","Kulat bintik daun Alternaria kubis","甘蓝链格孢菌",
 ["One of the Alternaria species implicated in diseases of Brassica crops; several related fungi can produce similar spots.","Salah satu spesies Alternaria berkaitan penyakit Brassica; beberapa kulat berkaitan menghasilkan bintik serupa.","十字花科链格孢叶斑相关病原之一；多种近缘真菌可造成相似病斑。"],
 ["Colonizes susceptible leaf tissue and can spread via infected material; dark lesions can enlarge and coalesce.","Mengkoloni tisu daun rentan dan boleh merebak melalui bahan dijangkiti; lesi gelap boleh membesar dan bercantum.","定殖易感叶组织，可经受感染材料传播；深色病斑可扩大及融合。"]);
batch2Profile("cassavaXpm","Xanthomonas phaseoli pv. manihotis","Cassava","rod","cassavaBact","Bakteria hawar ubi kayu","木薯细菌性枯萎病菌",
 ["Systemic bacterial blight pathogen of cassava; distinguish nonvascular bacterial necrosis and other leaf diseases.","Patogen hawar bakteria sistemik ubi kayu; bezakan nekrosis bakteria bukan vaskular dan penyakit daun lain.","木薯系统性细菌性枯萎病病原；需区分非维管性细菌坏死及其他叶病。"],
 ["Bacterial colonization can progress from leaf tissue through petioles into stem xylem, leading to wilt and dieback.","Pengkolonian bakteria boleh bergerak dari tisu daun melalui tangkai daun ke xilem batang, menyebabkan layu dan mati rosot.","细菌可从叶组织经叶柄进入茎部木质部，导致萎蔫与枯梢。"]);
nameExceptions.cassavaXpm=[["Xanthomonas phaseoli",true],[" pv. ",false],["manihotis",true]];
batch2Profile("cOrbiculare","Colletotrichum orbiculare","Cucumber","spores","cucAnth2","Kulat antraknos timun","瓜类炭疽菌",
 ["Anthracnose pathogen of cucurbit crops, including cucumber.","Patogen antraknos tanaman labu-labuan, termasuk timun.","瓜类作物炭疽病病原，包括黄瓜。"],
 ["Inoculum may persist in infected crop residues and seed; wet conditions favour lesions on susceptible leaves and fruit.","Inokulum boleh kekal dalam sisa tanaman dan benih dijangkiti; keadaan basah menggalakkan lesi pada daun dan buah rentan.","菌源可存于受感染残体及种子；潮湿条件有利于易感叶和果实病斑形成。"]);
profileById("maizeMaydis").refs.push("maizeBipolarisMorph");
profileById("cassavaXpm").refs.push("cassavaEPPO");
profileById("fusVert").refs.push("maizeFumoMY");
profileById("peanutEarly").refs.push("peanutManual");
profileById("peanutLate").refs.push("peanutSpots","peanutDMI");

Object.assign(v3Symptoms,{"Ear / cob":["Tongkol","果穗"],Tuber:["Ubi","块茎"]});
const batch2Conditions=[];
function C2(id,crop,title,organism,parts,clue,alt,sources,scopes=[],biological=[]){
 researchCondition(id,crop,title,organism,parts,clue,alt,sources,scopes);
 batch2Conditions.push(id);if(biological.length)atlasBioScopes[id]=biological;
 const c=conditions.at(-1),a=cropAtlas.find(x=>x.key===crop),m=profileById(organism);
 if(!a.related.includes(organism)&&a.microbe!==organism)a.related.push(organism);
 for(const k of sources)if(!a.sources.includes(k))a.sources.push(k);
 /* The atlas key is capitalised while a profile may already list the crop in lower case,
    so compare without case or the same crop is appended twice. */
 const listed=m.crops.split(/[,;]\s*/).map(x=>x.trim().toLowerCase());
 if(!listed.includes(crop.trim().toLowerCase()))m.crops+=", "+crop;
 return c;
}
const beanAlt=["Other stem rots, bacterial wilt or root injury.","Reput batang lain, layu bakteria atau kecederaan akar.","其他茎腐、细菌性萎蔫或根损伤。"];
const groundAlt=["Early or late leaf spot, rust and non-infectious leaf injury may coexist.","Bintik daun awal atau lewat, karat dan kecederaan bukan jangkitan boleh berlaku bersama.","早斑、晚斑、锈病及非侵染性叶损伤可同时存在。"];
C2("soywhite","Legumes",["Soybean · white mould","Kacang soya · kulapuk putih","大豆 · 菌核病"],"sclerot",["Stem","Wilt"],["Soft stem lesions, white growth and dark resting bodies may occur around flowering.","Lesi batang lembut, pertumbuhan putih dan jasad rehat gelap boleh berlaku sekitar berbunga.","花期附近茎部软腐、白色菌丝及黑色菌核可能出现。"],beanAlt,["legSoyWhite","bioScler12"],[],["Soybean · Sclerotinia stem rot"]);
C2("beanwhite","Legumes",["Dry bean · white mould","Kacang kering · kulapuk putih","菜豆 · 菌核病"],"sclerot",["Stem","Fruit","Wilt"],["Watery lesions and white fungal growth may develop on stems or pods.","Lesi berair dan pertumbuhan kulat putih boleh muncul pada batang atau lenggai.","茎或豆荚可能出现水渍病斑与白色菌丝。"],beanAlt,[profileById("sclerot").ref,"sclero16","bioScler82"],["Dry bean · white mould"],["Bean · white mould"]);
C2("soyrust","Legumes",["Soybean · Asian rust","Kacang soya · karat Asia","大豆 · 亚洲锈病"],"soyRust",["Leaf"],["Small tan to reddish-brown lesions and minute pustules, often on lower leaf surfaces.","Lesi kecil perang muda hingga perang kemerahan dan pustul halus, lazimnya di bawah daun.","浅褐至红褐小斑及细小孢子堆，多见于叶背。"],leafAlt,["legSoyRust","legRustMeta"],["Soybean · Asian rust"]);
C2("peanutels","Legumes",["Groundnut · early leaf spot","Kacang tanah · bintik daun awal","花生 · 早斑病"],"peanutEarly",["Leaf"],["Brown leaf spots, often with yellow halos; visual separation from late leaf spot is unreliable.","Bintik perang daun, sering dengan lingkaran kuning; sukar dibezakan daripada bintik daun lewat melalui rupa sahaja.","褐色叶斑常带黄晕；仅凭外观难可靠区别晚斑。"],groundAlt,["peanutSpots","peanutManual"]);
C2("peanutlls","Legumes",["Groundnut · late leaf spot","Kacang tanah · bintik daun lewat","花生 · 晚斑病"],"peanutLate",["Leaf"],["Dark round spots and sporulation beneath the leaf; extensive defoliation may occur.","Bintik bulat gelap dan sporulasi bawah daun; luruhan daun meluas boleh berlaku.","深色圆斑、叶背产孢，严重时可大量落叶。"],groundAlt,["peanutLateGenome","peanutDMI","peanutLate91"],["Groundnut · late leaf spot"]);
C2("peanutrust","Legumes",["Groundnut · rust","Kacang tanah · karat","花生 · 锈病"],"peanutRust",["Leaf"],["Orange pustules often occur beneath leaflets; leaves may dry but remain attached.","Pustul jingga sering di bawah anak daun; daun boleh kering tetapi kekal melekat.","叶背常有橙色孢子堆；叶片可干枯但仍附着。"],groundAlt,["peanutManual"]);
C2("peanutstem","Legumes",["Groundnut · southern stem rot","Kacang tanah · reput batang selatan","花生 · 白绢病"],"athelia",["Stem","Root","Wilt"],["At the soil line, white fungal growth and small round sclerotia may accompany wilting.","Di aras tanah, pertumbuhan kulat putih dan sklerotia bulat kecil boleh mengiringi layu.","近地表茎部白色菌丝和小球状菌核可伴随萎蔫。"],beanAlt,["peanutManual","peanutStem",profileById("athelia").ref]);
C2("cabbageclub","Cabbage",["Clubroot","Akar gada","根肿病"],"clubroot",["Root","Wilt"],["Thick distorted roots with poor growth or daytime wilting; inspect roots rather than leaves alone.","Akar tebal berubah bentuk dengan pertumbuhan lemah atau layu siang; periksa akar, bukan daun sahaja.","根部粗大畸形并伴随长势差或白天萎蔫；须检查根部，不仅观察叶片。"],["Root-knot nematodes, root injury and other causes of wilting.","Nematod puru akar, kecederaan akar dan punca layu lain.","根结线虫、根损伤及其他萎蔫原因。"],["cabbageClubMY","cabbageClub","cabbageClubAU"],["Cabbage · clubroot"]);
C2("cabbagealt","Cabbage",["Alternaria leaf spot","Bintik daun Alternaria","链格孢叶斑病"],"altBrass",["Leaf","Crown"],["Dark round lesions may show rings, grow together and affect marketable tissue.","Lesi bulat gelap boleh menunjukkan cincin, bercantum dan menjejaskan tisu boleh dipasarkan.","深色圆斑可有轮纹，融合后影响商品组织。"],leafAlt,["cabbageAlt"]);
C2("cabbagesoft","Cabbage",["Bacterial soft rot","Reput lembut bakteria","细菌性软腐病"],"pecto",["Leaf","Crown","Stem"],["Wet, collapsing tissue may appear within the head; multiple bacterial species are possible.","Tisu basah dan runtuh boleh muncul dalam kepala kubis; pelbagai spesies bakteria mungkin terlibat.","球体内部可能湿软崩解；多种细菌均可能参与。"],["Other soft rots, head injury and physiological breakdown.","Reput lembut lain, kecederaan kepala dan kerosakan fisiologi.","其他软腐、球体损伤及生理性组织崩解。"],["cabbageSoft"]);
C2("maizesouth","Maize",["Southern corn leaf blight","Hawar daun selatan jagung","玉米小斑病"],"maizeMaydis",["Leaf","Stem"],["Elongated grey-brown leaf lesions; variable size and shape can overlap other blights.","Lesi daun kelabu perang memanjang; saiz dan bentuk berubah boleh menyerupai hawar lain.","灰褐长形叶斑，大小和形状可与其他叶枯病重叠。"],leafAlt,["maizeSouthMY","maizeSouthLab"],["Maize · southern leaf blight"]);
C2("maizeear","Maize",["Fusarium ear rot","Reput tongkol Fusarium","镰刀菌穗腐病"],"fusVert",["Ear / cob","Seed"],["Scattered whitish or pinkish mold on kernels, sometimes white star-shaped streaks; grain may look healthy despite toxin risk.","Kulapuk putih atau merah jambu bertaburan pada biji, kadangkala jalur putih berbentuk bintang; biji boleh kelihatan sihat walaupun ada risiko toksin.","籽粒散见白色或粉色霉层，有时出现星状白纹；外观正常仍可能存在毒素风险。"],["Other ear rots, insect injury and environmental damage.","Reput tongkol lain, kecederaan serangga dan kerosakan persekitaran.","其他穗腐、虫伤及环境损伤。"],["maizeEar","maizeFumoMY"]);
C2("cassavablight","Cassava",["Bacterial blight","Hawar bakteria ubi kayu","木薯细菌性枯萎病"],"cassavaXpm",["Leaf","Stem","Wilt"],["Angular water-soaked leaf spots may merge; leaf stalks wilt and stem dieback can follow.","Bintik daun berair bersudut boleh bercantum; tangkai daun layu dan batang mungkin mati rosot.","角状水渍叶斑可融合，叶柄萎蔫并可能茎枯。"],["Nonvascular bacterial necrosis, mosaic disease and other leaf or vascular disorders.","Nekrosis bakteria bukan vaskular, penyakit mozek dan gangguan daun atau vaskular lain.","非维管性细菌坏死、花叶病及其他叶部或维管障碍。"],["cassavaBact","cassavaEPPO"]);
C2("papayaroot","Papaya",["Phytophthora root / collar rot","Reput akar / pangkal Phytophthora","疫霉根腐／茎基腐病"],"phytophthora",["Root","Stem","Wilt"],["Root and collar decay with canopy decline, especially where water accumulates.","Reput akar dan pangkal bersama kemerosotan kanopi, khususnya apabila air bertakung.","根部及茎基腐烂伴树冠衰退，积水处尤需注意。"],rootAlt,["papayaMY","papayaQLD","papayaroot08"],["Papaya · root rot"]);
C2("papayafruit","Papaya",["Phytophthora fruit rot","Reput buah Phytophthora","疫霉果腐病"],"phytophthora",["Fruit"],["Water-soaked expanding fruit decay may develop with pale surface growth in wet weather.","Reput buah berair yang berkembang boleh mempunyai pertumbuhan pucat pada permukaan ketika basah.","水渍状果腐扩大，潮湿时表面可出现浅色菌体。"],fruitAlt,["papayaQLD"]);
C2("potlate","Potato",["Late blight","Hawar lewat kentang","马铃薯晚疫病"],"pinfest",["Leaf","Stem","Tuber"],["Rapid dark leaf lesions, pale growth in humid conditions, and firm internal tuber rot can occur.","Lesi gelap daun yang cepat, pertumbuhan pucat ketika lembap dan reput dalaman ubi yang pejal boleh berlaku.","叶片深色病斑快速扩展，潮湿时有浅色菌体，块茎可发生坚实内腐。"],leafAlt,["potatoLeaf",profileById("pinfest").ref,"bioLate21","bioLate18","bioLate25"],[],["Potato · late blight"]);
C2("potearly","Potato",["Early blight","Hawar awal kentang","马铃薯早疫病"],"alternaria",["Leaf","Stem"],["Brown spots with concentric rings and yellowing, often first noticeable on older leaves.","Bintik perang bercincin sepusat dan kekuningan, sering pada daun tua dahulu.","褐斑具同心轮纹并伴黄化，常先见于老叶。"],leafAlt,["potatoLeaf","altqoi08","altsdhi13","altbos21"],["Potato · early blight"]);
C2("tomspot2","Tomato",["Bacterial spot","Bintik bakteria tomato","番茄细菌性斑点病（黄单胞菌）"],"xspot",["Leaf","Fruit","Stem"],["Small dark leaf spots and raised or scabby fruit lesions; several Xanthomonas species can cause the disease.","Bintik daun gelap kecil dan lesi buah timbul atau berkudis; beberapa spesies Xanthomonas boleh menyebabkan penyakit.","小型深色叶斑及隆起或疮痂状果斑；多种黄单胞菌可致病。"],leafAlt,["tomatoSpot2","tomspot","bioTom06"],["Tomato · bacterial spot (complex)"],["Tomato · bacterial spot"]);
C2("tomspeck2","Tomato",["Bacterial speck","Bintik halus bakteria tomato","番茄细菌性斑疹病（丁香假单胞菌）"],"pvsyr",["Leaf","Fruit"],["Small dark specks, sometimes with a yellow halo; fruit spots are often superficial.","Bintik gelap halus, kadangkala dengan lingkaran kuning; bintik buah sering cetek.","细小深色斑点有时带黄晕；果斑多为表浅。"],["Bacterial spot and other leaf or fruit spots.","Bintik bakteria dan bintik daun atau buah lain.","细菌性斑点病及其他叶斑或果斑。"],[profileById("pvsyr").ref,"bioTom06"],["Tomato · bacterial speck"],["Tomato · bacterial speck"]);
C2("tomwilt2","Tomato",["Bacterial wilt","Layu bakteria tomato","番茄青枯病"],"ralstonia",["Root","Stem","Wilt"],["Rapid loss of turgor may occur with vascular discoloration; other wilt causes must be ruled out.","Kehilangan kesegahan dengan cepat boleh berlaku bersama perubahan warna vaskular; pastikan punca layu lain disingkirkan.","可能迅速失去膨压并伴维管束变色；需排除其他萎蔫原因。"],rootAlt,[profileById("ralstonia").ref,"bioWilt04","bioWilt14"],[],["Tomato · bacterial wilt"]);
C2("cucanth2","Cucumber",["Anthracnose","Antraknos timun","黄瓜炭疽病"],"cOrbiculare",["Leaf","Fruit","Stem"],["Leaf lesions may have yellow halos, and fruit may develop sunken dark spots.","Lesi daun mungkin mempunyai lingkaran kuning, dan buah boleh mengalami bintik gelap tenggelam.","叶斑可有黄晕，果实可能出现凹陷深色斑。"],leafAlt,["cucAnth2"]);
C2("bananamoko","Banana",["Moko bacterial wilt","Layu bakteria Moko pisang","香蕉莫科病"],"ralstonia",["Stem","Fruit","Root","Wilt"],["Wilt with vascular browning and brown internal fruit tissue. Malaysian records concern phylotype II lineages.","Layu dengan perang vaskular dan tisu buah dalaman perang. Rekod Malaysia melibatkan garis keturunan filotip II.","萎蔫伴维管束褐变及果肉内部褐变；马来西亚记录涉及系统型 II 谱系。"],["Fusarium wilt TR4, banana blood disease and other vascular disorders; laboratory discrimination is important.","Layu Fusarium TR4, penyakit darah pisang dan gangguan vaskular lain; pembezaan makmal penting.","TR4 镰刀菌枯萎病、香蕉血病及其他维管障碍；需实验室鉴别。"],["bananaMokoMY","bananaMokoEPPO"]);
C2("chillispot2","Chilli",["Bacterial spot","Bintik bakteria cili","辣椒细菌性斑点病"],"xspot",["Leaf","Fruit"],["Dark angular leaf spots or rough fruit spots; pathogen identity requires confirmation.","Bintik daun gelap bersudut atau bintik buah kasar; identiti patogen perlu disahkan.","深色角状叶斑或粗糙果斑；须确认病原。"],leafAlt,["tomatoSpot2"]);

// Context-specific field observations; do not attribute mixture results to their components.
Object.assign(studyScopeLabels,{
 "Soybean · Asian rust":["Kacang soya · karat Asia","大豆 · 亚洲锈病"],
 "Groundnut · late leaf spot":["Kacang tanah · bintik daun lewat","花生 · 晚斑病"],
 "Cabbage · clubroot":["Kubis · akar gada","甘蓝 · 根肿病"],
 "Maize · southern leaf blight":["Jagung · hawar daun selatan","玉米 · 小斑病"],
 "Dry bean · white mould":["Kacang kering · kulapuk putih","菜豆 · 菌核病"],
 "Bean · white mould":["Kacang · kulapuk putih","菜豆 · 菌核病"],
 "Soybean · Sclerotinia stem rot":["Kacang soya · reput batang Sclerotinia","大豆 · 菌核病"],
 "Potato · early blight":["Kentang · hawar awal","马铃薯 · 早疫病"],
 "Potato · late blight":["Kentang · hawar lewat","马铃薯 · 晚疫病"],
 "Tomato · bacterial spot (complex)":["Tomato · bintik bakteria (kompleks)","番茄 · 细菌性斑点病（复合群）"],
 "Tomato · bacterial spot":["Tomato · bintik bakteria","番茄 · 细菌性斑点病"],
 "Tomato · bacterial speck":["Tomato · bintik halus bakteria","番茄 · 细菌性斑疹病"],
 "Tomato · bacterial wilt":["Tomato · layu bakteria","番茄 · 青枯病"],
 "Papaya · root rot":["Betik · reput akar","木瓜 · 根腐病"]
});
const soySetting=["Brazil · synthesis of 250 field trials over ten years","Brazil · sintesis 250 ujian ladang selama sepuluh tahun","巴西 · 十年250项田间试验综合分析"];
for(const ai of ["Azoxystrobin","Cyproconazole","Tebuconazole"]){
 cropEvidence("soyRust",ai,"field","legRustMeta","Soybean · Asian rust",soySetting,
 ["The single-active treatment was included in the field-trial meta-analysis. The three single-active treatments collectively had estimated control in the 56–62% range; the range is not an ingredient-specific value.","Rawatan perawis tunggal dimasukkan dalam meta-analisis ladang. Ketiga-tiga perawis tunggal secara kolektif mempunyai anggaran kawalan 56–62%; julat bukan nilai khusus satu perawis.","该单剂纳入田间试验荟萃分析；三种单剂整体估计防效范围为56–62%，并非该成分单独的数值。"]);
 cropEvidence("soyRust",ai,"limited","legRustMeta","Soybean · Asian rust",soySetting,
 ["Performance declined significantly over the study period. Historical field activity does not establish present susceptibility; resistance in pathogen populations was a likely contributor.","Prestasi menurun dengan ketara sepanjang tempoh kajian. Aktiviti ladang sejarah tidak membuktikan kepekaan semasa; kerintangan populasi patogen mungkin menyumbang.","研究期间表现显著下降；历史田间活性不代表当前敏感性，病原群体抗药性可能是原因之一。"]);
}
const peanutField=["USA, Georgia · 2007, 2008 and 2016 field experiments","AS, Georgia · eksperimen ladang 2007, 2008 dan 2016","美国佐治亚州 · 2007、2008、2016年田间试验"];
cropEvidence("peanutLate","Chlorothalonil","field","peanutDMI","Groundnut · late leaf spot",peanutField,
 ["The tested chlorothalonil treatments provided better late leaf spot control than the tested tebuconazole and propiconazole treatments in every trial. Historical field results are not a local label or cross-study ranking.","Rawatan chlorothalonil diuji memberi kawalan lebih baik berbanding tebuconazole dan propiconazole dalam semua ujian. Hasil ladang sejarah bukan label tempatan atau kedudukan antara kajian.","各次试验中受试百菌清的晚斑防效均优于受试戊唑醇和丙环唑；历史田间结果不是当地标签或跨研究排名。"]);
cropEvidence("peanutLate","Tebuconazole","field","peanutLate91","Groundnut · late leaf spot",["USA · historical field trial (1991)","AS · ujian ladang sejarah (1991)","美国 · 1991年历史田间试验"],
 ["The historical study reported effective field control against the pathogen under its older name Cercosporidium personatum. More recent field studies report reduced performance.","Kajian sejarah melaporkan kawalan ladang berkesan terhadap patogen bernama lama Cercosporidium personatum. Kajian ladang lebih terkini melaporkan prestasi berkurang.","历史研究报告对旧称 Cercosporidium personatum 的病原有田间防效；较新试验报道表现下降。"]);
for(const ai of ["Tebuconazole","Propiconazole"])cropEvidence("peanutLate",ai,"limited","peanutDMI","Groundnut · late leaf spot",peanutField,
 ["In each field trial, control was inferior to the tested chlorothalonil treatment. This is documented reduced relative performance; it does not by itself establish a specific resistance mutation.","Dalam setiap ujian ladang, kawalan lebih rendah daripada rawatan chlorothalonil diuji. Ini prestasi relatif berkurang; bukan bukti mutasi kerintangan tertentu.","每次田间试验的防效均低于受试百菌清；属相对表现下降记录，本身不证明特定抗性突变。"]);
for(const ai of ["Azoxystrobin","Propiconazole"])cropEvidence("maizeMaydis",ai,"lab","maizeSouthLab","Maize · southern leaf blight",
 ["2024 · in vitro growth inhibition","2024 · perencatan pertumbuhan in vitro","2024年 · 体外生长抑制"],
 ["Growth inhibition was observed in the laboratory. The reported plant efficacy of a different mixture cannot be assigned to this ingredient.","Perencatan pertumbuhan diperhatikan dalam makmal. Keberkesanan tanaman campuran lain tidak boleh dikaitkan dengan perawis ini.","实验室观察到生长抑制；其他混合制剂的植株防效不可归于该单剂。"]);
cropEvidence("clubroot","Fluazinam","guidance","cabbageClubAU","Cabbage · clubroot",
 ["Australia · historical review (2014)","Australia · ulasan sejarah (2014)","澳大利亚 · 2014年历史综述"],
 ["The review describes historical Australian use on brassicas including cabbage. It does not establish a current Malaysian label or quantified cabbage-specific efficacy trial.","Ulasan menghuraikan penggunaan sejarah Australia pada Brassica termasuk kubis. Ia tidak membuktikan label Malaysia semasa atau keberkesanan ujian khusus kubis terukur.","综述记载澳大利亚曾用于包括甘蓝在内的十字花科蔬菜；不证明马来西亚现行标签或量化甘蓝专项田间防效。"]);

// Context-specific field precautions, rather than unsupported prescriptions.
// Display them in the atlas and condition explorer independently of the selected fungicide.
const cropFieldNotes={
 tomspot2:["These two tomato diseases look alike in the field, and Chinese sources do not use the same names for them: some pair 番茄细菌性斑点病 with Xanthomonas, others with Pseudomonas syringae pv. tomato. Go by the pathogen named in the record, not by the Chinese name, and get a diagnosis before you choose a product.","Kedua-dua penyakit tomato ini kelihatan serupa di ladang, dan sumber bahasa Cina tidak menggunakan nama yang sama untuknya: ada yang memadankan 番茄细菌性斑点病 dengan Xanthomonas, ada yang dengan Pseudomonas syringae pv. tomato. Ikut patogen yang dinamakan dalam rekod, bukan nama Cina, dan dapatkan diagnosis sebelum memilih produk.","这两种番茄病害在田间很像，中文资料的叫法也不一致：有的把「番茄细菌性斑点病」归为黄单胞菌，有的归为丁香假单胞菌番茄致病变种。请以记录中列出的病原为准，不要以中文名称为准，并在选药前先做诊断。"],
 tomspeck2:["These two tomato diseases look alike in the field, and Chinese sources do not use the same names for them: some pair 番茄细菌性斑点病 with Xanthomonas, others with Pseudomonas syringae pv. tomato. Go by the pathogen named in the record, not by the Chinese name, and get a diagnosis before you choose a product.","Kedua-dua penyakit tomato ini kelihatan serupa di ladang, dan sumber bahasa Cina tidak menggunakan nama yang sama untuknya: ada yang memadankan 番茄细菌性斑点病 dengan Xanthomonas, ada yang dengan Pseudomonas syringae pv. tomato. Ikut patogen yang dinamakan dalam rekod, bukan nama Cina, dan dapatkan diagnosis sebelum memilih produk.","这两种番茄病害在田间很像，中文资料的叫法也不一致：有的把「番茄细菌性斑点病」归为黄单胞菌，有的归为丁香假单胞菌番茄致病变种。请以记录中列出的病原为准，不要以中文名称为准，并在选药前先做诊断。"],
 durianroot:["The study behind these records confirmed two causes in the same roots: Phytophthora palmivora as the main one and the Fusarium incarnatum-equiseti complex (FIESC) as a secondary one, and roots carrying both declined faster. A product aimed only at the oomycete may not stop the decline, so confirm what is present and check drainage before buying anything.","Kajian di sebalik rekod ini mengesahkan dua punca pada akar yang sama: Phytophthora palmivora sebagai punca utama dan kompleks Fusarium incarnatum-equiseti (FIESC) sebagai punca sekunder, dan akar yang membawa kedua-duanya merosot lebih cepat. Produk yang hanya menyasarkan oomiset mungkin tidak menghentikan kemerosotan, jadi sahkan apa yang ada dan periksa saliran sebelum membeli apa-apa.","这些记录所依据的研究在同一批根系上确认了两种病因：主要病原为棕榈疫霉（Phytophthora palmivora），次要病原为肉色镰孢—木贼镰孢复合群（FIESC）；两者同时存在时根系衰退更快。只针对卵菌的药剂可能无法阻止衰退，所以买药之前先确认到底是什么，并检查排水。"],
 cabbageclub:["Protect clean nursery stock and avoid moving contaminated soil; confirm root symptoms before planning control. Clubroot is not a true fungus. Historical chemical guidance alone is not a measured field result.","Lindungi anak benih bersih dan elakkan pemindahan tanah tercemar; sahkan gejala akar sebelum merancang kawalan. Akar gada bukan kulat sebenar; panduan kimia sejarah bukan hasil ladang terukur.","保护清洁苗木，避免搬运污染土壤；防治前核实根部症状。根肿菌不是真菌，历史用药指导不等于实测田间防效。"],
 maizeear:["Separate suspected damaged grain for professional food/feed safety assessment. Visual appearance cannot establish fumonisin concentration; testing is necessary before deciding suitability.","Asingkan biji disyaki rosak untuk penilaian keselamatan makanan/makanan ternakan profesional. Rupa tidak menentukan kepekatan fumonisin; ujian diperlukan sebelum menentukan kesesuaian.","将疑似受损籽粒分开，进行专业食品或饲料安全评估；外观无法确定伏马菌素浓度，须检测后判断适用性。"],
 bananamoko:["Treat suspected Moko as a biosecurity concern: seek local plant health advice before moving planting material, soil or equipment from affected areas. Tomato bacterial-wilt studies cannot establish banana control.","Anggap Moko disyaki sebagai isu biosekuriti: dapatkan nasihat kesihatan tumbuhan tempatan sebelum memindahkan bahan tanaman, tanah atau peralatan. Kajian layu tomato tidak membuktikan kawalan pisang.","疑似莫科病应视为生物安全问题；从受害区转移种植材料、土壤或设备前咨询当地植保机构。番茄青枯病研究不能证明香蕉防效。"],
 cassavablight:["Use traceable healthy planting material and seek confirmation before moving cuttings from suspected infected fields. Fungicide mode of action is not proof of a bacterial disease treatment.","Gunakan bahan tanaman sihat yang boleh dijejaki dan dapatkan pengesahan sebelum memindahkan keratan daripada ladang disyaki dijangkiti. Mekanisme fungisid bukan bukti rawatan penyakit bakteria.","使用来源可追溯的健康种植材料；从疑似病田转移插条前先确认病害。杀菌剂作用机制不证明可防治细菌病。"],
 soyrust:["Historical trials show performance decline. Do not use the same FRAC group as independent resistance rotation options; verify current susceptibility and crop label.","Ujian sejarah menunjukkan prestasi menurun. Jangan anggap kumpulan FRAC sama sebagai pilihan putaran bebas; sahkan kepekaan semasa dan label tanaman.","历史试验显示防效下降；同 FRAC 组不能作为独立抗性轮换选项，须核实当前敏感性和作物标签。"],
 peanutlls:["Historical tebuconazole activity and later reduced DMI performance illustrate why a single old result is not enough; inspect all records and current label before deciding.","Aktiviti sejarah tebuconazole dan prestasi DMI kemudian berkurang menunjukkan satu hasil lama tidak mencukupi; semak semua rekod dan label semasa sebelum membuat keputusan.","戊唑醇历史活性和之后 DMI 防效下降说明单一旧结果不足以支持选择；决定前检查全部记录及现行标签。"]
};
const cropFieldNoteHTML=d=>cropFieldNotes[d.id]?'<aside class="crop-field-note"><b>'+t("Field priority","Keutamaan ladang","田间重点")+'</b><p>'+esc(tr3(cropFieldNotes[d.id]))+'</p></aside>':"";
// The symptom explorer unfolds the same scoped research records as Crop Atlas.
function conditionEvidenceHTML(d){
 const buttons=conditionOrganisms(d).flatMap(id=>{
  const chem=[...new Set(atlasConditionRows(d,id).map(studyScope))],bio=[...new Set(atlasBioRows(d,id).map(r=>r.context))];
  return [...chem.map(s=>fungiFold(id,s)),...bio.map(s=>bioFold(id,s))];
 });
 return buttons.length?'<div class="atlas-evidence-actions condition-evidence">'+buttons.join("")+'</div>':"";
}
