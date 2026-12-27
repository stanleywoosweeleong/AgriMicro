/* AgriMicro 3.6 — curated crop–disease audit, batch 1.
 * Disease associations are not diagnosis, efficacy or current product registration.
 * Evidence is indexed by exact ingredient, organism (or explicitly reported isolate set)
 * and study context. Do not transfer results between species, crops or mixtures.
 */
Object.assign(refs,{
 durianDOA:["Malaysia Department of Agriculture · Durian crop protection guide","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf","Malaysian extension · historical guidance"],
 durianDOAcanker:["Malaysia DOA · Durian patch canker (crop protection guide)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf","Historical extension · not a registration check"],
 durianDOAfruit:["Malaysia DOA · Durian Phytophthora fruit rot (crop protection guide)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf","Historical extension · not a registration check"],
 durianDOAleaf:["Malaysia DOA · Rhizoctonia foliar blight (crop protection guide)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf","Historical extension · not a registration check"],
 durianDOAwhite:["Malaysia DOA · White root disease (crop protection guide)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf","Historical extension · not a registration check"],
 durianDOAanth:["Malaysia DOA · Durian leaf anthracnose (crop protection guide)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf","Historical extension · reported taxon name"],
 durianDOAphom:["Malaysia DOA · Phomopsis leaf spot (crop protection guide)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf","Historical extension · not a registration check"],
 durianDOApink:["Malaysia DOA · Pink disease (crop protection guide)","https://epengembangan.doa.gov.my/wp-content/uploads/2023/03/03-DURIAN_compressed.pdf#page=19","Historical extension · not a registration check"],
 durianFruit86:["Lim & Chan (1986) · Fruit rot of durian caused by Phytophthora palmivora","https://psasir.upm.edu.my/id/eprint/2391/1/Fruit_Rot_of_Durian_Caused_by_Phytophthora_palmivora.pdf","Malaysian primary research"],
 durianAnth25:["Apithanasakulngeon and colleagues (2025) · Fungicide resistance in durian anthracnose","https://li01.tci-thaijo.org/index.php/anres/article/view/266994","Thai primary research · 15 Colletotrichum isolates"],
 durianPhom16:["Latent infection of durian leaves and flowers in Thailand (2016)","https://acta.mendelu.cz/pdfs/acu/2016/01/22.pdf","Thai primary research"],
 durianStem21:["Fusarium solani and Lasiodiplodia pseudotheobromae causing durian stem rot (2021)","https://doi.org/10.1002/ndr2.12026","Thai pathogenicity research"],
 mangoStem20:["Lasiodiplodia species causing stem-end rot of mango in Malaysia","https://doi.org/10.1111/jam.14828","Malaysian pathogenicity research"],
 chilliAnth24:["Pathogenic variations in Colletotrichum causing chilli anthracnose in Peninsular Malaysia (2024)","https://doi.org/10.1111/ppa.13925","Malaysian pathogenicity research · five species"],
 riceKB:["IRRI Rice Knowledge Bank · Rice diseases","https://www.knowledgebank.irri.org/step-by-step-production/growth/pests-and-diseases/diseases","International crop extension"],
 riceBrown25:["Field evaluation of systemic fungicides for rice brown leaf spot (2025)","https://www.plantarchives.org/article/411-%20Field%20evaluation%20of%20systemic%20fungicides%20for%20the%20.....pdf","India · field trial in 2023"],
 riceLab25:["Multiple disease management in rice using new fungicides (2025)","https://doi.org/10.5958/2249-8788.2025.00001.0","India · lab and field (single ingredients and mixtures)"],
 riceSheathRot15:["Efficacy of fungicides for sheath rot in rice under field conditions (2015)","https://www.plantarchives.org/PDF%2015%20-%201/119-120%20%282841%29.pdf","India · 2011 field trial"],
 riceFalseSmut17:["Novel fungicides for false smut of rice (2017)","https://ijcmas.com/abstractview.php?ID=5233&SNo=313&vol=6-11-2017","India · 2016 field trial"],
 riceStreak:["EPPO · Xanthomonas oryzae, bacterial leaf streak and blight","https://doi.org/10.1111/j.1365-2338.2007.01162.x","Diagnostic standard"],
 rubberCory:["Malaysian Rubber Board · Corynespora leaf fall research","https://rios.lgm.gov.my/cms/fedDigiContentDetail.jsp?digiCon=true&id=vital1%3A84408&searchText=&selTab=digiCon&type=Article","Malaysian research"],
 rubberCory19:["Field efficacy of fungicides on Corynespora leaf fall in Central Vietnam (2019)","https://doi.org/10.31830/2348-7542.2019.088","Vietnam · field trials on young rubber"],
 palmCurv:["MPOB · Oil palm resistance to Curvularia leaf spot","https://jopr.mpob.gov.my/indication-of-oil-palm-elaeis-guineensis-jacq-resistance-to-curvularia-leaf-spot-disease-by-pr-proteins-producing-ability/","Regional primary research"],
 cocoaVSD:["Vascular streak dieback of cacao in Southeast Asia and Melanesia (2012)","https://pubmed.ncbi.nlm.nih.gov/22208598/","Pathogen identification and disease biology"],
 pineappleBlack:["Sarawak DOA · Pineapple diseases","https://doa.sarawak.gov.my/web/attachment/show/?docid=OGNmQzVOT1c2UUhLclBjcVY0TFRWZz09OjreV1BeqZjkWB_0FOVTFBvO#page=3","Malaysian extension"],
 citrusCanker:["USDA APHIS · Citrus canker","https://www.aphis.usda.gov/web/plant-pests-diseases/citrus-diseases/citrus-canker","Government disease reference"],
 bananaAnthMY:["Colletotrichum species associated with banana anthracnose in Malaysia","https://pmc.ncbi.nlm.nih.gov/articles/PMC3819051/","Malaysian primary research"]
});
const cropResearchIds=[];
// Each profile includes localized disease ecology; morphological diagrams are representative, not diagnostic.
function researchProfile(id,name,crops,shape,ref,ms,zh,desc,mechanism){
 const type=shape==="rod"?"Bacterium":"Fungus";
 const habitats=type==="Bacterium"?["Plant tissues and infected material","Tisu tumbuhan dan bahan dijangkiti","植物组织及受感染材料"]:["Host tissues and infected plant material","Tisu perumah dan bahan tumbuhan dijangkiti","寄主组织及受感染植物材料"];
 const traits=shape==="rod"?["Rod-shaped bacterial cells; laboratory confirmation needed.","Sel bakteria berbentuk rod; pengesahan makmal diperlukan.","杆状细菌细胞，须经实验室确认。"]:shape==="filament"?["Branching fungal hyphae; this illustration cannot resolve species.","Hifa kulat bercabang; ilustrasi tidak membezakan spesies.","分枝菌丝；示意图不能鉴定物种。"]:["Fungal hyphae and spores; morphology varies with culture and life stage.","Hifa dan spora kulat; morfologi berbeza mengikut kultur dan peringkat hidup.","菌丝与孢子；形态随培养条件和生活阶段而异。"];
 const func=["Plant disease association","Kaitan penyakit tumbuhan","植物病害关联"];
 microbes.push({id,name,type,role:"Pathogen",shape,crops,ref,refs:[],ms,zh,desc:desc[0],mechanism:mechanism[0],habitat:habitats[0],trait:traits[0],function:func[0]});
 profileTranslations[id]={ms:{desc:desc[1],mechanism:mechanism[1]},zh:{desc:desc[2],mechanism:mechanism[2]}};
 for(const a of [habitats,traits,func])uiTranslations[a[0]]=a.slice(1);
 cropResearchIds.push(id);
}
researchProfile("duriananthrac","Colletotrichum spp. (durian anthracnose isolates)","Durian","spores","durianAnth25","Isolat antraknos durian","榴莲炭疽病研究分离株",
 ["A study-defined group of 15 anthracnose isolates from eastern Thailand; not an individual species or all Colletotrichum.","Kumpulan 15 isolat antraknos dari timur Thailand dalam kajian; bukan satu spesies atau semua Colletotrichum.","泰国东部研究中的15株炭疽病分离株；并非单一物种或全部炭疽菌。"],
 ["Anthracnose fungi can enter susceptible tissues and form lesions; sensitivity differed among the isolates.","Kulat antraknos boleh memasuki tisu rentan dan membentuk lesi; kepekaan isolat berbeza.","炭疽菌可侵入易感组织形成病斑；不同分离株的药剂敏感性有差异。"]);
nameExceptions.duriananthrac=[["Colletotrichum",true],[" spp.",false],[" (durian anthracnose isolates)",false]];
researchProfile("cgloeos","Colletotrichum gloeosporioides species complex","Durian, Banana","spores","durianDOAanth","Kompleks antraknos gloeosporioides","胶孢炭疽菌复合群",
 ["The historic Malaysian durian guide names C. gloeosporioides for leaf anthracnose. Modern species identification requires molecular evidence.","Panduan durian Malaysia menamakan C. gloeosporioides bagi antraknos daun. Pengenalpastian spesies moden memerlukan bukti molekul.","马来西亚榴莲历史指南将叶炭疽病归于胶孢炭疽菌；现代物种鉴定需分子证据。"],
 ["Lesion formation can follow infection of susceptible leaf tissues; related species may look similar.","Lesi boleh terbentuk selepas jangkitan tisu daun rentan; spesies berkaitan mungkin serupa.","易感叶组织受侵染后可出现病斑；近缘物种外观可能相似。"]);
researchProfile("phomdur","Phomopsis durionis","Durian","spores","durianDOAphom","Kulat bintik daun Phomopsis durian","榴莲拟茎点霉",
 ["Reported in durian leaf spot guidance and latent tissue infection studies.","Dilaporkan dalam panduan bintik daun durian dan kajian jangkitan laten.","榴莲叶斑病指南及潜伏感染研究均有报道。"],
 ["Small leaf lesions may develop following infection; symptomless colonization is also possible.","Lesi daun kecil boleh timbul selepas jangkitan; pengkolonian tanpa gejala juga mungkin.","侵染后可能形成小叶斑，也可能无症状定殖。"]);
researchProfile("pinkfungus","Corticium salmonicolor","Durian","filament","durianDOApink","Kulat cendawan angin","粉红病菌",
 ["Name used in the Malaysian durian guide for pink disease; occurs on twigs and branches.","Nama dalam panduan durian Malaysia bagi cendawan angin; terdapat pada ranting dan dahan.","马来西亚榴莲指南中粉红病的病原名称；发生于枝条。"],
 ["Surface fungal growth can form pink crusts; branch damage may progress to dieback.","Pertumbuhan kulat di permukaan boleh menjadi kerak merah jambu; kerosakan dahan boleh menyebabkan mati rosot.","表面菌丝可形成粉红色菌膜，枝条受害可进展为枯梢。"]);
researchProfile("lasioPseudo","Lasiodiplodia pseudotheobromae","Durian, Mango","spores","durianStem21","Kulat reput batang Lasiodiplodia","拟可可毛色二孢菌",
 ["Pathogenic isolates caused durian stem rot in Thailand and mango stem-end rot has been reported in Malaysia.","Isolat patogen menyebabkan reput batang durian di Thailand; reput hujung tangkai mangga dilaporkan di Malaysia.","泰国致病性试验证实可引起榴莲茎腐；马来西亚亦有芒果蒂腐病报道。"],
 ["Colonization of woody or fruit tissues can be associated with necrosis; distinguish from oomycete canker.","Pengkolonian tisu berkayu atau buah boleh menyebabkan nekrosis; bezakan daripada kanker oomiset.","木质或果实组织定殖可伴随坏死；需与卵菌溃疡区分。"]);
profileById("lasioPseudo").refs.push("mangoStem20");
researchProfile("lasioTheo","Lasiodiplodia theobromae","Mango","spores","mangoStem20","Kulat reput tangkai mangga","可可毛色二孢菌",
 ["Reported as a causal agent of mango stem-end rot in Malaysian pathogenicity research.","Dilaporkan sebagai patogen reput hujung tangkai mangga dalam kajian Malaysia.","马来西亚致病性研究报告其为芒果蒂腐病病原。"],
 ["Fruit tissue may decay from the stem end, especially as fruit ripens.","Tisu buah boleh mereput dari hujung tangkai, terutama apabila masak.","果实可从果蒂开始腐烂，尤其在成熟期。"]);
researchProfile("fusSolani","Fusarium solani species complex","Durian","fusarium","durianStem21","Kompleks Fusarium penyebab reput batang","腐皮镰刀菌复合群",
 ["The Thai stem-rot study reports F. solani from durian. This complex contains multiple lineages; do not infer the same host range for all strains.","Kajian reput batang Thailand melaporkan F. solani pada durian. Kompleks ini mempunyai pelbagai garis keturunan; julat perumah tidak sama bagi semua strain.","泰国榴莲茎腐研究报告了腐皮镰刀菌；该复合群含多个谱系，不能推断所有菌株寄主范围相同。"],
 ["Pathogenic isolates can damage stem tissues; microscopy alone cannot identify the lineage.","Isolat patogen boleh merosakkan tisu batang; mikroskopi sahaja tidak mengenal pasti garis keturunan.","致病分离株可损坏茎组织；仅凭显微形态不能确定谱系。"]);
for(const [id,name,ms,zh] of [
 ["cfioriniae","Colletotrichum fioriniae","Antraknos cili fioriniae","菲奥炭疽菌"],
 ["cfructicola","Colletotrichum fructicola","Antraknos cili fructicola","果生炭疽菌"],
 ["cscovillei","Colletotrichum scovillei","Antraknos cili scovillei","斯科维尔炭疽菌"],
 ["csiamense","Colletotrichum siamense","Antraknos cili siamense","暹罗炭疽菌"],
 ["ctruncatum","Colletotrichum truncatum","Antraknos cili truncatum","截形炭疽菌"]
]) researchProfile(id,name,"Chilli","spores","chilliAnth24",ms,zh,
 ["One of five species examined in Malaysian chilli fruit pathogenicity tests in 2024. Tested isolates caused anthracnose on wounded fruits, with variable disease severity.","Salah satu daripada lima spesies dalam ujian kepatogenan buah cili Malaysia pada 2024. Isolat menyebabkan antraknos pada buah terluka dengan keterukan berbeza.","2024年马来西亚辣椒果实致病性试验涉及的五种病原之一；分离株可在伤口果实上造成程度不同的炭疽病。"],
 ["Fruit colonization produces localized necrosis. Species and isolate identity matter for chemical sensitivity; do not transfer results from another Colletotrichum.","Pengkolonian buah menyebabkan nekrosis setempat. Identiti spesies dan isolat penting bagi kepekaan fungisid.","果实定殖可造成局部坏死；药剂敏感性取决于物种和分离株，不应套用其他炭疽菌的结果。"]);
researchProfile("sarocladium","Sarocladium oryzae","Rice","spores","riceSheathRot15","Kulat reput seludang padi","水稻鞘腐病菌",
 ["A fungal cause of rice sheath rot, commonly associated with the uppermost sheath.","Punca kulat reput seludang padi, lazimnya berkaitan seludang paling atas.","水稻鞘腐病真菌病原，常与最上部叶鞘有关。"],
 ["Infection of the upper sheath around the developing panicle can impair panicle emergence and grain development.","Jangkitan seludang atas di sekitar tangkai bunga boleh mengganggu keluarnya tangkai dan perkembangan bijirin.","侵染幼穗周围上部叶鞘可妨碍抽穗与籽粒发育。"]);
researchProfile("falseSmut","Ustilaginoidea virens","Rice","spores","riceFalseSmut17","Kulat bintil palsu padi","稻曲病菌",
 ["Causes rice false smut; individual grains may be replaced by fungal smut balls.","Menyebabkan bintil palsu padi; bijirin tertentu boleh diganti bebola kulat.","引起稻曲病；个别籽粒可被稻曲菌团替代。"],
 ["Floral infection and fungal growth in developing spikelets can produce rounded spore masses.","Jangkitan bunga dan pertumbuhan kulat pada spikelet berkembang boleh menghasilkan jisim spora bulat.","花部侵染和发育小穗中的真菌生长可形成球状孢子团。"]);
researchProfile("xoc","Xanthomonas oryzae pv. oryzicola","Rice","rod","riceStreak","Bakteria jalur daun padi","水稻细菌性条斑病菌",
 ["Causes bacterial leaf streak, distinct from bacterial leaf blight caused by X. oryzae pv. oryzae.","Menyebabkan jalur daun bakteria, berbeza daripada hawar daun bakteria.","引起水稻细菌性条斑病，与白叶枯病病原的致病变种不同。"],
 ["The bacterium colonizes leaf tissue, producing longitudinal interveinal streaks.","Bakteria mengkoloni tisu daun dan menghasilkan jalur memanjang antara urat.","细菌定殖叶组织，形成叶脉之间纵向条斑。"]);
nameExceptions.xoc=[["Xanthomonas oryzae",true],[" pv. ",false],["oryzicola",true]];
researchProfile("corynespora","Corynespora cassiicola","Rubber","spores","rubberCory","Kulat luruhan daun Corynespora","多主棒孢菌",
 ["Important rubber leaf fall pathogen studied in Malaysia and Vietnam; clone susceptibility varies.","Patogen luruhan daun getah penting yang dikaji di Malaysia dan Vietnam; kerentanan klon berbeza.","马来西亚和越南研究的重要橡胶树落叶病原；无性系敏感性不同。"],
 ["Leaf necrosis and defoliation may follow infection; symptoms and severity vary between clones.","Nekrosis daun dan keguguran daun boleh berlaku; gejala dan keterukan berbeza antara klon.","侵染可引起叶片坏死和落叶；症状与严重程度随无性系变化。"]);
researchProfile("palmcurv","Curvularia oryzae","Oil palm","spores","palmCurv","Kulat bintik daun Curvularia sawit","油棕弯孢叶斑病菌",
 ["Reported in oil palm seedling leaf spot research.","Dilaporkan dalam kajian bintik daun anak benih sawit.","油棕幼苗叶斑病研究中有报道。"],
 ["Infected seedling leaves may develop necrotic spots; host resistance is an important research variable.","Daun anak benih dijangkiti mungkin mempunyai bintik nekrotik; ketahanan perumah penting dalam kajian.","受侵幼苗叶片可出现坏死斑；寄主抗性是重要研究变量。"]);
researchProfile("cocoaVsd","Ceratobasidium theobromae","Cocoa","filament","cocoaVSD","Kulat mati rosot jalur vaskular koko","可可维管束条纹枯梢病菌",
 ["Causes vascular streak dieback of cacao in Southeast Asia and Melanesia.","Menyebabkan mati rosot jalur vaskular koko di Asia Tenggara dan Melanesia.","引起东南亚和美拉尼西亚可可维管束条纹枯梢病。"],
 ["Infection of young leaves can extend into xylem; leaf loss and branch dieback may follow.","Jangkitan daun muda boleh meluas ke xilem; daun gugur dan dahan mati rosot.","幼叶侵染可延伸至木质部，引起落叶与枝条枯死。"]);
researchProfile("pineblack","Thielaviopsis paradoxa","Pineapple","spores","pineappleBlack","Kulat reput hitam nanas","菠萝黑腐病菌",
 ["A wound-associated black rot pathogen of pineapple, especially after harvest.","Patogen reput hitam nanas berkaitan luka, khususnya selepas tuai.","菠萝伤口相关黑腐病病原，尤其在采后。"],
 ["Wounds can permit colonization and soft decay of fruit tissue; distinguish from field heart rot.","Luka boleh membenarkan pengkolonian dan reput lembut buah; bezakan daripada reput jantung ladang.","伤口可使病原定殖并导致果实软腐；需与田间心腐病区分。"]);
researchProfile("citrusCanker","Xanthomonas citri subsp. citri","Citrus","rod","citrusCanker","Bakteria kanker sitrus","柑橘溃疡病菌",
 ["Causes citrus canker; raised lesions can appear on leaves, fruit and twigs.","Menyebabkan kanker sitrus; lesi timbul boleh muncul pada daun, buah dan ranting.","引起柑橘溃疡病；叶、果和枝条可出现隆起病斑。"],
 ["Bacterial entry into susceptible tissue can produce corky lesions; confirm locally before management.","Kemasukan bakteria ke tisu rentan boleh menghasilkan lesi bergabus; sahkan secara tempatan.","细菌进入易感组织可形成木栓化病斑；管理前应在当地确认病原。"]);
nameExceptions.citrusCanker=[["Xanthomonas citri",true],[" subsp. ",false],["citri",true]];
researchProfile("cmusae","Colletotrichum musae","Banana","spores","bananaAnthMY","Kulat antraknos pisang","香蕉炭疽菌",
 ["Reported among Colletotrichum associated with banana anthracnose in Malaysia.","Dilaporkan antara Colletotrichum berkaitan antraknos pisang di Malaysia.","马来西亚香蕉炭疽病相关炭疽菌之一。"],
 ["Infection may remain latent and fruit lesions become prominent during ripening.","Jangkitan boleh kekal laten dan lesi buah menjadi jelas semasa masak.","侵染可潜伏，成熟时果实病斑变得明显。"]);
profileById("rigidoporus").crops="Rubber, Durian";
(profileById("rigidoporus").refs??=[]).push("durianDOAwhite");
profileById("phomdur").refs.push("durianPhom16");
profileById("corynespora").refs.push("rubberCory19");
profileById("cgloeos").refs.push("bananaAnthMY");
// Explicit scope of the study-defined isolate group; translated names do not duplicate English descriptors.
// The exception is handled in profile-localization.js for the localized taxon reference.
Object.assign(v3Symptoms,{Flower:["Bunga","花部"],Panicle:["Tangkai bunga / malai","穗部"],Seed:["Benih","种子"]});
function researchCondition(id,crop,title,organism,parts,clue,alt,sources,scopes=[]){
 conditions.push({id,crop,title,organism,parts,clue,alternatives:alt[0],sources,scopes});
 conditionAlternativeTranslations[id]={ms:alt[1],zh:alt[2]};
}
const rootAlt=["Other root diseases, waterlogging or physical root injury.","Penyakit akar lain, takungan air atau kecederaan akar.","其他根病、积水或根部机械损伤。"];
const leafAlt=["Other leaf pathogens, nutrient stress or spray injury.","Patogen daun lain, tekanan nutrien atau kecederaan semburan.","其他叶部病原、营养胁迫或药害。"];
const stemAlt=["Other canker or stem-rot pathogens and mechanical injury.","Patogen kanker atau reput batang lain dan kecederaan mekanikal.","其他溃疡或茎腐病原，以及机械损伤。"];
const fruitAlt=["Other fruit rots, bruising or physiological damage.","Reput buah lain, lebam atau kerosakan fisiologi.","其他果腐、碰伤或生理性损害。"];
researchCondition("durianroot","Durian",["Feeder-root rot","Reput akar penyerap","吸收根腐病"],"phytophthora",["Root","Wilt"],["Fine roots may decay with progressive canopy decline; inspect drainage as well.","Akar halus mungkin reput bersama kemerosotan kanopi; periksa saliran.","细根可能腐烂并伴随树冠衰退；同时检查排水。"],rootAlt,["durianmetal93","durianDOA"],["Durian · root rot"]);
researchCondition("duriancanker","Durian",["Patch / stem canker","Kanker tompok / batang","树干溃疡病"],"phytophthora",["Stem","Crown"],["Dark bark lesions and brown exudate can accompany stem damage.","Lesi kulit kayu gelap dan lelehan coklat boleh mengiringi kerosakan batang.","树皮深色病斑与褐色流胶可能伴随茎干受害。"],stemAlt,["durianDOAcanker","cankerph13"],["Durian · patch / stem canker"]);
researchCondition("durianfruit","Durian",["Phytophthora fruit rot","Reput buah Phytophthora","疫霉果腐病"],"phytophthora",["Fruit"],["Brown fruit lesions may expand after wet conditions; rot can develop before harvest.","Lesi coklat pada buah boleh meluas selepas keadaan basah; reput boleh berlaku sebelum tuai.","潮湿条件后褐色果斑可能扩大，采前也可腐烂。"],fruitAlt,["durianFruit86","durianDOAfruit"],["Durian · fruit rot","Durian · fruit / stem / branch rot"]);
researchCondition("durianwhite","Durian",["White root disease","Penyakit akar putih","白根病"],"rigidoporus",["Root","Wilt","Crown"],["White fungal strands on roots and canopy yellowing or decline; the guide uses the historical name R. lignosus.","Jalur kulat putih pada akar dan kekuningan atau kemerosotan kanopi; panduan menggunakan nama lama R. lignosus.","根表白色菌索及树冠黄化衰退；指南使用历史名称 R. lignosus。"],rootAlt,["durianDOAwhite"],["Durian · white root disease"]);
researchCondition("duriananth","Durian",["Leaf anthracnose","Antraknos daun","叶炭疽病"],"duriananthrac",["Leaf"],["Brown necrotic patches may enlarge or merge; multiple Colletotrichum species can cause similar symptoms.","Tompok nekrotik coklat boleh membesar atau bercantum; beberapa spesies Colletotrichum menyebabkan gejala serupa.","褐色坏死斑可能扩大或融合；多种炭疽菌可造成类似症状。"],leafAlt,["durianAnth25","durianDOAanth"],["Durian · leaf anthracnose"]);
conditions.at(-1).additionalOrganisms=["cgloeos"];
researchCondition("durianphom","Durian",["Phomopsis leaf spot","Bintik daun Phomopsis","拟茎点霉叶斑病"],"phomdur",["Leaf"],["Small discoloured leaf spots, sometimes with pale halos; nursery foliage may be affected.","Bintik daun kecil berubah warna, kadangkala dengan lingkaran pucat; dedaun nurseri boleh terjejas.","小型变色叶斑有时带浅色晕圈；苗圃叶片可能受害。"],leafAlt,["durianDOAphom","durianPhom16"],["Durian · Phomopsis leaf spot"]);
researchCondition("durianpink","Durian",["Pink disease","Cendawan angin","粉红病"],"pinkfungus",["Stem","Crown"],["White fungal strands may become pink crusts on twigs or branches, followed by branch dieback.","Jalur kulat putih boleh menjadi kerak merah jambu pada ranting atau dahan, diikuti mati rosot.","枝条白色菌丝可变为粉红菌膜，随后枝条枯死。"],stemAlt,["durianDOApink"],["Durian · pink disease"]);
researchCondition("durianstemfungi","Durian",["Fungal stem rot (non-Phytophthora)","Reput batang kulat (bukan Phytophthora)","真菌性茎腐（非疫霉）"],"lasioPseudo",["Stem","Crown"],["Stem necrosis or dieback can resemble Phytophthora canker; Thai pathogenicity research confirmed two fungi.","Nekrosis batang atau mati rosot boleh menyerupai kanker Phytophthora; kajian Thailand mengesahkan dua kulat patogen.","茎干坏死或枯梢可类似疫霉溃疡；泰国致病性研究确认两种真菌。"],stemAlt,["durianStem21"]);
conditions.at(-1).additionalOrganisms=["fusSolani"];
researchCondition("ricebrown","Rice",["Brown spot","Bintik perang","胡麻叶斑病"],"bipolaris",["Leaf","Seed"],["Rounded or oval brown lesions, sometimes with pale centres; grain may also be affected.","Lesi perang bulat atau bujur, kadangkala berpusat pucat; bijirin juga boleh terjejas.","圆形或椭圆褐斑有时中心较浅，籽粒也可能受害。"],leafAlt,["riceKB","riceBrown25","riceLab25"],["Rice · brown spot"]);
researchCondition("ricebakanae","Rice",["Bakanae disease","Penyakit bakanae","恶苗病"],"fujikuroi",["Seed","Stem","Wilt"],["Abnormally elongated pale seedlings or stunting and wilting may occur.","Anak benih pucat memanjang luar biasa atau terbantut dan layu mungkin berlaku.","幼苗可能异常徒长、发白，或矮化萎蔫。"],["Seedling disorders, nutrient imbalance and other Fusarium diseases.","Gangguan anak benih, ketidakseimbangan nutrien dan penyakit Fusarium lain.","苗期障碍、营养失衡及其他镰刀菌病害。"],["riceKB",profileById("fujikuroi").ref]);
researchCondition("ricepanicle","Rice",["Bacterial panicle blight","Hawar malai bakteria","细菌性穗枯病"],"bglumae",["Panicle","Flower","Seed"],["Discoloured spikelets and poorly filled grains can develop around flowering.","Spikelet berubah warna dan bijirin kurang berisi boleh berlaku sekitar pembungaan.","开花期附近可能出现小穗变色、籽粒不实。"],["Heat injury, sterile spikelets and other panicle pathogens.","Kecederaan haba, spikelet steril dan patogen malai lain.","热害、小穗不育及其他穗部病原。"],[profileById("bglumae").ref]);
researchCondition("ricesheathrot","Rice",["Sheath rot","Reput seludang","鞘腐病"],"sarocladium",["Stem","Panicle","Leaf"],["Lesions on the uppermost sheath enclosing the panicle; panicle may not emerge fully.","Lesi pada seludang paling atas yang membalut malai; malai mungkin tidak keluar sepenuhnya.","包裹幼穗的最上部叶鞘出现病斑，可能抽穗不全。"],["Sheath blight, other sheath-rot agents and insect injury.","Hawar seludang, patogen reput seludang lain dan kecederaan serangga.","纹枯病、其他鞘腐病原及虫害。"],["riceKB","riceSheathRot15"],["Rice · sheath rot"]);
researchCondition("ricefalse","Rice",["False smut","Bintil palsu padi","稻曲病"],"falseSmut",["Panicle","Seed"],["Individual spikelets become rounded yellow-green or dark fungal masses.","Spikelet tertentu menjadi gumpalan kulat bulat kuning-hijau atau gelap.","个别小穗形成黄绿色至深色球状菌团。"],["Other grain infections and abnormal grain development.","Jangkitan bijirin lain dan perkembangan bijirin tidak normal.","其他籽粒感染及异常籽粒发育。"],["riceKB","riceFalseSmut17"],["Rice · false smut"]);
researchCondition("ricestreak","Rice",["Bacterial leaf streak","Jalur daun bakteria","细菌性条斑病"],"xoc",["Leaf"],["Narrow translucent streaks between veins, later brown; symptoms may overlap bacterial blight.","Jalur sempit lut cahaya antara urat, kemudian perang; boleh menyerupai hawar bakteria.","叶脉间狭窄半透明条斑后变褐；可能与白叶枯病相似。"],leafAlt,["riceStreak"]);
researchCondition("rubbercory","Rubber",["Corynespora leaf fall","Luruhan daun Corynespora","棒孢落叶病"],"corynespora",["Leaf","Crown"],["Dark vein-associated lesions or leaf spots with premature leaf fall; clone and season matter.","Lesi gelap berkaitan urat atau bintik daun dengan luruhan awal; klon dan musim penting.","叶脉相关深色病斑或叶斑伴早期落叶；无性系与季节影响表现。"],leafAlt,["rubberCory","rubberCory19"],["Rubber · Corynespora leaf fall"]);
researchCondition("palmleafspot","Oil palm",["Curvularia leaf spot (nursery)","Bintik daun Curvularia (nurseri)","弯孢叶斑病（苗圃）"],"palmcurv",["Leaf"],["Necrotic spots on seedling leaflets; observe spread and nursery conditions.","Bintik nekrotik pada anak daun sawit muda; perhatikan penyebaran dan keadaan nurseri.","幼苗小叶坏死斑；观察扩展及苗圃条件。"],leafAlt,["palmCurv"]);
researchCondition("cocoavsd","Cocoa",["Vascular streak dieback (VSD)","Mati rosot jalur vaskular (VSD)","维管束条纹枯梢病（VSD）"],"cocoaVsd",["Leaf","Stem","Crown"],["Leaf yellowing with green islands, necrotic blotches and dark vascular traces at leaf scars; shoot dieback may follow.","Daun kuning dengan tompok hijau, tompok nekrotik dan jejak vaskular gelap pada parut daun; pucuk boleh mati rosot.","叶片黄化带绿色斑岛、坏死斑及叶痕维管束发黑，随后可能枯梢。"],stemAlt,["cocoaVSD"]);
researchCondition("pinefruitblack","Pineapple",["Black rot (fruit)","Reput hitam buah","果实黑腐病"],"pineblack",["Fruit"],["Soft or dark fruit decay from a wound or cut end, especially after harvest.","Reput buah lembut atau gelap dari luka atau hujung dipotong, terutama selepas tuai.","果实从伤口或切口发生软腐或变黑，尤其在采后。"],fruitAlt,["pineappleBlack"]);
researchCondition("citruscanker","Citrus",["Citrus canker","Kanker sitrus","柑橘溃疡病"],"citrusCanker",["Leaf","Fruit","Stem"],["Raised corky spots, often with a yellow halo; leaves, twigs and fruit can be affected.","Bintik bergabus timbul, sering dengan lingkaran kuning; daun, ranting dan buah boleh terjejas.","隆起木栓化病斑常伴黄色晕圈，叶片、枝条及果实均可受害。"],leafAlt,["citrusCanker"]);
researchCondition("bananaanth","Banana",["Anthracnose (fruit)","Antraknos buah","果实炭疽病"],"cmusae",["Fruit"],["Dark sunken fruit lesions may become more visible during ripening.","Lesi buah gelap dan tenggelam mungkin semakin jelas semasa masak.","果实深色凹陷病斑在成熟时可能更加明显。"],fruitAlt,["bananaAnthMY"]);
researchCondition("mangostemend","Mango",["Stem-end rot","Reput hujung tangkai","蒂腐病"],"lasioTheo",["Fruit"],["Decay begins near the stem end and may spread as harvested fruit ripens.","Reput bermula berhampiran hujung tangkai dan boleh merebak apabila buah masak.","腐烂始于果蒂附近，可随采后成熟而扩展。"],fruitAlt,["mangoStem20"]);
conditions.at(-1).additionalOrganisms=["lasioPseudo"];
const chilliAnthCondition=conditions.find(c=>c.id==="pepperanth");
chilliAnthCondition.additionalOrganisms=["cfioriniae","cfructicola","cscovillei","csiamense","ctruncatum"];
chilliAnthCondition.sources.push("chilliAnth24");
chilliAnthCondition.alternatives="Multiple Colletotrichum species, other fruit rots; species cannot be identified from the lesion alone.";
conditionAlternativeTranslations.pepperanth={ms:"Pelbagai spesies Colletotrichum, reput buah lain; spesies tidak boleh dikenal pasti daripada lesi sahaja.",zh:"多种炭疽菌及其他果腐；不能仅凭病斑确定物种。"};
conditions.find(c=>c.id==="durianrhizo").scopes=["Durian · Rhizoctonia foliar blight"];
conditions.find(c=>c.id==="durianrhizo").sources.push("durianDOAleaf");
conditions.find(c=>c.id==="durianrot").scopes=["Durian · root rot","Durian · patch / stem canker","Durian · fruit / stem / branch rot","Durian · fruit rot"];
conditions.find(c=>c.id==="riceblast").scopes=["Rice · blast"];
conditions.find(c=>c.id==="ricesheath").scopes=["Rice · sheath blight"];
conditions.find(c=>c.id==="blackstreak").scopes=["Banana · black Sigatoka"];
conditions.find(c=>c.id==="pinephy").scopes=["Pineapple · heart rot"];
conditions.find(c=>c.id==="tomlate").scopes=["Tomato · late blight"];
conditions.find(c=>c.id==="tomgray").scopes=["Tomato · grey mould","Tomato · grey mould (detached leaves)"];
conditions.find(c=>c.id==="cucumberdown").scopes=["Cucumber · downy mildew"];
conditions.find(c=>c.id==="pepperphy").scopes=["Pepper · Phytophthora blight"];
// Every disease association is discoverable in the existing related-organism atlas list.
function conditionOrganisms(c){return [...new Set([c.organism,...(c.additionalOrganisms||[])])];}
for(const c of conditions){
 const a=cropAtlas.find(x=>x.key===c.crop);
 for(const id of conditionOrganisms(c))if(!a.related.includes(id)&&id!==a.microbe)a.related.push(id);
 for(const k of c.sources)if(!a.sources.includes(k))a.sources.push(k);
}
// FRAC ingredients added only where an exact ingredient appears in a reviewed trial.
fungicideGroups.find(g=>g.code==="11").ingredients+=", Picoxystrobin";
fungicideGroups.find(g=>g.code==="3").ingredients+=", Epoxiconazole, Imazalil";
Object.assign(refs,{
 chilliFujian21:["Characterization, fungicide sensitivity and efficacy of Colletotrichum from chilli in Fujian (2021)","https://doi.org/10.1016/j.cropro.2021.105572","China · laboratory and greenhouse experiments"],
 bananaAnthCI:["Sensitivity of banana anthracnose Colletotrichum isolates to postharvest fungicides (2018)","https://ijeab.com/detail/sensitivity-of-colletotrichum-species-responsible-for-banana-anthracnose-disease-to-some-fungicides-used-in-postharvest-treatments-in-c-te-d-ivoire/","Côte d’Ivoire · laboratory study"]
});
chilliAnthCondition.scopes=["Chilli · anthracnose"];
function cropEvidence(pathogen,ai,kind,source,scope,context,finding){
 E(pathogen,ai,kind,source,context[0],finding[0]);
 const r=efficacyRows.at(-1);
 r.contextI18n=context;r.findingI18n=finding;
 (studyScopes[pathogen]??={})[source]=scope;
}
const malGuide=["Malaysia · historical DOA crop guide","Malaysia · panduan tanaman DOA terdahulu","马来西亚 · 农业局历史作物指南"];
function guideEntries(id,source,scope,names,extra){
 for(const ai of names)cropEvidence(id,ai,"guidance",source,scope,malGuide,extra||[
 "The historical crop guide lists this ingredient for the named disease. Not a quantified efficacy trial or current approved product label.",
 "Panduan tanaman terdahulu menyenaraikan perawis ini bagi penyakit tersebut. Bukan ujian keberkesanan kuantitatif atau label produk diluluskan semasa.",
 "历史作物指南列出该病害的此成分；不是量化防效试验，也不代表当前产品获准标签。"]);
}
guideEntries("phytophthora","durianDOAcanker","Durian · patch / stem canker",["Metalaxyl","Fosetyl-Al"]);
guideEntries("phytophthora","durianDOAfruit","Durian · fruit rot",["Fosetyl-Al"]);
guideEntries("rhizoctonia","durianDOAleaf","Durian · Rhizoctonia foliar blight",["Carbendazim","Mancozeb"]);
guideEntries("rigidoporus","durianDOAwhite","Durian · white root disease",["Propiconazole"],[
 "The Malaysian guide mentions chemical management of affected sites under the historical name R. lignosus (R. microporus). This does not establish a cure for an infected mature tree.",
 "Panduan Malaysia menyebut pengurusan kimia tapak terjejas di bawah nama lama R. lignosus (R. microporus). Ini bukan bukti penyembuhan pokok matang dijangkiti.",
 "马来西亚指南以历史名 R. lignosus（R. microporus）提及病区化学管理；不表示可治愈已感染的成龄树。"]);
guideEntries("cgloeos","durianDOAanth","Durian · leaf anthracnose",["Carbendazim","Mancozeb"],[
 "The historical guide uses the name C. gloeosporioides. This is disease guidance, not molecularly resolved efficacy for every species in the complex.",
 "Panduan terdahulu menggunakan nama C. gloeosporioides. Ini panduan penyakit, bukan bukti keberkesanan bagi semua spesies kompleks yang dikenal pasti secara molekul.",
 "历史指南使用 C. gloeosporioides 名称；这是病害指导，不代表该复合群所有物种均具有经分子鉴定的防效证据。"]);
guideEntries("phomdur","durianDOAphom","Durian · Phomopsis leaf spot",["Carbendazim","Mancozeb"],[
 "The guide mentions this ingredient if control is needed, particularly in nurseries. This is not proof of a field trial or a need to spray every leaf spot.",
 "Panduan menyebut perawis ini jika kawalan diperlukan, khususnya di nurseri. Ini bukan bukti ujian ladang atau keperluan menyembur setiap bintik daun.",
 "指南在需要防治时提及该成分，尤其是苗圃；不等于田间试验证据，也不表示每个叶斑都需喷药。"]);
guideEntries("pinkfungus","durianDOApink","Durian · pink disease",["Carbendazim","Copper oxychloride"]);
const anthScope="Durian · leaf anthracnose", thaiLab=["Durian anthracnose · Eastern Thailand · 15 isolates, mycelial assay","Antraknos durian · Timur Thailand · 15 isolat, ujian miselium","榴莲炭疽病 · 泰国东部 · 15株分离株菌丝试验"], thaiLeaves=["Durian anthracnose · Eastern Thailand · detached leaves","Antraknos durian · Timur Thailand · daun terpisah","榴莲炭疽病 · 泰国东部 · 离体叶片"];
for(const ai of ["Difenoconazole","Prochloraz"])cropEvidence("duriananthrac",ai,"lab","durianAnth25",anthScope,thaiLab,[
 "All 15 isolates were classified sensitive in the authors’ mycelial-growth test. This isolate set does not establish individual species efficacy or orchard control.",
 "Kesemua 15 isolat diklasifikasi rentan dalam ujian pertumbuhan miselium. Kumpulan ini tidak membuktikan keberkesanan spesies individu atau kawalan dusun.",
 "作者的菌丝生长试验中15株均被判为敏感；该分离株集合不能证明单个物种防效或果园防效。"]);
cropEvidence("duriananthrac","Pyraclostrobin","lab","durianAnth25",anthScope,thaiLab,[
 "Six of 15 isolates were classified sensitive; EC₅₀ values ranged from 0.09 to above 100 µg/mL. Results vary substantially across isolates.",
 "Enam daripada 15 isolat diklasifikasi rentan; EC₅₀ antara 0.09 hingga melebihi 100 µg/mL. Keputusan berbeza antara isolat.",
 "15株中6株判为敏感；EC₅₀从0.09至超过100 µg/mL，各分离株差异显著。"]);
cropEvidence("duriananthrac","Pyraclostrobin","limited","durianAnth25",anthScope,thaiLab,[
 "Only six of 15 isolates were sensitive. A positive result for one isolate is not reliable for all isolates.",
 "Hanya enam daripada 15 isolat rentan. Keputusan positif satu isolat tidak mewakili semua isolat.",
 "15株中仅6株敏感；单株的正面结果不能代表全部分离株。"]);
for(const [ai,n] of [["Chlorothalonil",11],["Mancozeb",6]])cropEvidence("duriananthrac",ai,"resistance","durianAnth25",anthScope,thaiLab,[
 n+" of 15 isolates were classified resistant under the study criteria. This is not a measured Malaysian orchard resistance frequency.",
 n+" daripada 15 isolat diklasifikasi rintang menurut kriteria kajian. Ini bukan kadar kerintangan dusun Malaysia.",
 "按该研究标准，15株中"+n+"株判为抗药；并非马来西亚果园实测抗药比例。"]);
for(const ai of ["Pyraclostrobin","Difenoconazole","Mancozeb"])cropEvidence("duriananthrac",ai,"plant","durianAnth25",anthScope,thaiLeaves,[
 "The detached-leaf assay reported disease reduction for susceptible isolates but not for resistant isolates. Detached tissue is not a treated-orchard field trial.",
 "Ujian daun terpisah melaporkan pengurangan penyakit bagi isolat rentan tetapi bukan isolat rintang. Ini bukan ujian ladang dusun.",
 "离体叶片试验报告敏感分离株病害减轻，而抗药株未见同样效果；并非果园田间试验。"]);
const riceSheathField=["Rice sheath rot · Raipur, India · 2011 field experiment","Reput seludang padi · Raipur, India · ujian ladang 2011","水稻鞘腐病 · 印度赖布尔 · 2011田间试验"];
for(const ai of ["Hexaconazole","Tebuconazole","Carbendazim","Propiconazole","Mancozeb"])cropEvidence("sarocladium",ai,"field","riceSheathRot15","Rice · sheath rot",riceSheathField,[
 "This standalone formulation significantly reduced sheath rot intensity and increased yield in the trial. Study location and season limit transferability.",
 "Formulasi tunggal ini mengurangkan keterukan reput seludang dengan ketara serta meningkatkan hasil dalam ujian. Lokasi dan musim mengehadkan pemindahan keputusan.",
 "该单成分制剂在试验中显著降低鞘腐病严重度并增产；地点与季节限制结果外推。"]);
const riceFalseField=["Rice false smut · Karnataka, India · 2016 field trial","Bintil palsu padi · Karnataka, India · ujian ladang 2016","稻曲病 · 印度卡纳塔克邦 · 2016田间试验"];
for(const ai of ["Propiconazole","Azoxystrobin","Difenoconazole","Tebuconazole"])cropEvidence("falseSmut",ai,"field","riceFalseSmut17","Rice · false smut",riceFalseField,[
 "The single-active treatment showed disease-control efficacy and enhanced yield in the trial. Mixture results are not attributed to single ingredients.",
 "Rawatan perawis tunggal menunjukkan kawalan penyakit dan peningkatan hasil dalam ujian. Keputusan campuran tidak dikaitkan dengan perawis tunggal.",
 "该单成分处理在试验中显示病害控制效果及增产；混剂结果不归因于单一成分。"]);
for(const ai of ["Propiconazole","Hexaconazole"])cropEvidence("bipolaris",ai,"field","riceBrown25","Rice · brown spot",["Rice brown spot · Prayagraj, India · 2023 field trial","Bintik perang padi · Prayagraj, India · ujian ladang 2023","水稻胡麻叶斑病 · 印度普拉亚格拉杰 · 2023田间试验"],[
 "Disease intensity decreased significantly in the reported standalone treatment of basmati rice (pathogen named Helminthosporium oryzae in the paper). Not proof of Malaysian field performance.",
 "Keamatan penyakit berkurang dengan ketara dalam rawatan tunggal padi basmati (patogen dinamakan Helminthosporium oryzae dalam artikel). Bukan bukti prestasi ladang Malaysia.",
 "该印度香米单剂处理显著降低病情（文献使用病原旧名 Helminthosporium oryzae）；不代表马来西亚田间防效。"]);
for(const [id,scope] of [["bipolaris","Rice · brown spot"],["rhizoctonia","Rice · sheath blight"]]){
 for(const ai of ["Picoxystrobin","Hexaconazole"]){
  cropEvidence(id,ai,"lab","riceLab25",scope,["Rice pathogens · Punjab, India · mycelial growth assay","Patogen padi · Punjab, India · ujian pertumbuhan miselium","水稻病原 · 印度旁遮普 · 菌丝生长试验"],[
  "This single-active formulation inhibited mycelial growth of the named organism. The trial also tested mixtures; their results are not attributed to this ingredient.",
  "Formulasi perawis tunggal ini merencat pertumbuhan miselium organisma tersebut. Kajian juga menguji campuran; hasil campuran tidak dikaitkan dengan perawis ini.",
  "该单成分制剂抑制了所列病原菌丝生长；研究还测试混剂，混剂结果不归于该成分。"]);
  cropEvidence(id,ai,"field","riceLab25",scope,["Rice diseases · Punjab, India · field comparison","Penyakit padi · Punjab, India · perbandingan ladang","水稻病害 · 印度旁遮普 · 田间比较"],[
  "The study reports disease reduction with all tested formulations, including this standalone treatment. It does not provide an ingredient-specific percentage for this disease in the abstract.",
  "Kajian melaporkan pengurangan penyakit dengan semua formulasi termasuk rawatan tunggal ini. Abstrak tidak memberikan peratus khusus perawis untuk penyakit ini.",
  "研究报告所有受试制剂（含该单剂）减轻病害；摘要未给出该成分对此病害的具体百分比。"]);
 }
}
const rubberField=["Rubber Corynespora leaf fall · Central Vietnam · 2018 field experiments on two-year-old trees","Luruhan daun getah Corynespora · Vietnam Tengah · ujian ladang 2018, pokok umur dua tahun","橡胶棒孢落叶病 · 越南中部 · 2018年两年生树田间试验"];
cropEvidence("corynespora","Difenoconazole","field","rubberCory19","Rubber · Corynespora leaf fall",rubberField,[
 "Difenoconazole had the highest reported efficacy (64.4–71.5%) in two ecological zones. Results are historical and crop-specific.",
 "Difenoconazole mencatat keberkesanan tertinggi dilaporkan (64.4–71.5%) di dua zon ekologi. Keputusan terdahulu khusus tanaman.",
 "两个生态区试验中苯醚甲环唑报告防效最高（64.4–71.5%）；属于历史、特定作物结果。"]);
for(const ai of ["Tebuconazole","Epoxiconazole"])cropEvidence("corynespora",ai,"field","rubberCory19","Rubber · Corynespora leaf fall",rubberField,[
 "The authors report moderate or high efficacy across tested fungicides, including this single-active treatment. The abstract does not give its individual efficacy percentage.",
 "Pengarang melaporkan keberkesanan sederhana atau tinggi bagi fungisid diuji, termasuk rawatan tunggal ini. Abstrak tidak memberi peratus khusus.",
 "作者报告受试药剂（含此单剂）具有中等或较高防效；摘要未给具体百分比。"]);
for(const id of ["cfructicola","ctruncatum","cscovillei"]){
 for(const ai of ["Pyraclostrobin","Difenoconazole"]){
 cropEvidence(id,ai,"lab","chilliFujian21","Chilli · anthracnose",["Chilli anthracnose · Fujian, China · multi-species isolate assay","Antraknos cili · Fujian, China · ujian isolat beberapa spesies","辣椒炭疽病 · 中国福建 · 多物种分离株试验"],[
 "This species was among the four identified species; all tested isolates were sensitive to this active in mycelial tests. The aggregate EC₅₀ range is not a species-specific value.",
 "Spesies ini antara empat spesies dikenal pasti; semua isolat diuji rentan kepada perawis ini dalam ujian miselium. Julat EC₅₀ agregat bukan nilai khusus spesies.",
 "该物种是鉴定出的四种之一；全部受试分离株在菌丝试验中对此成分敏感。总体EC₅₀范围并非物种特异数值。"]);
 cropEvidence(id,ai,"plant","chilliFujian21","Chilli · anthracnose",["Chilli anthracnose · Fujian, China · greenhouse preventive trial","Antraknos cili · Fujian, China · ujian pencegahan rumah hijau","辣椒炭疽病 · 中国福建 · 温室预防试验"],[
 "This standalone active showed preventive efficacy against the four species in the greenhouse trial. Greenhouse protection is not a Malaysian field trial.",
 "Perawis tunggal ini menunjukkan keberkesanan pencegahan terhadap empat spesies dalam ujian rumah hijau. Bukan ujian ladang Malaysia.",
 "该单成分在温室试验中对四种病原显示预防效果；并非马来西亚田间试验。"]);
 }
}
cropEvidence("cmusae","Imazalil","lab","bananaAnthCI","Banana · fruit anthracnose",["Banana anthracnose · Côte d’Ivoire · sensitivity test","Antraknos pisang · Côte d’Ivoire · ujian kepekaan","香蕉炭疽病 · 科特迪瓦 · 敏感性试验"],[
 "C. musae isolates were reported sensitive to imazalil. A laboratory observation does not establish postharvest effectiveness or authorization in Malaysia.",
 "Isolat C. musae dilaporkan rentan kepada imazalil. Pemerhatian makmal tidak membuktikan keberkesanan lepas tuai atau kelulusan Malaysia.",
 "研究报告香蕉炭疽菌分离株对抑霉唑敏感；实验室观察不代表马来西亚采后防效或登记。"]);
conditions.find(c=>c.id==="bananaanth").scopes=["Banana · fruit anthracnose"];
// Link existing biological records only when the disease context is directly documented.
const atlasBioScopes={durianrot:["Durian · root / stem rot"],palmrot:["Oil palm · basal stem rot"],riceblast:["Rice · blast"],ricesheath:["Rice · sheath blight"],riceblight:["Rice · bacterial leaf blight"],ricepanicle:["Rice · bacterial panicle blight"],bananatr4:["Banana · Fusarium wilt TR4"],blackstreak:["Banana · black Sigatoka"],pepperphy:["Pepper · Phytophthora blight"],tomgray:["Tomato · grey mould"]};
function atlasBioRows(d,id){return bioFor(id).filter(r=>(atlasBioScopes[d.id]||[]).includes(r.context));}
// The atlas shows exactly matching crop/disease studies, never inferred FRAC coverage.
function atlasConditionRows(c,id){
 const scopes=c.scopes||[];
 return efficacyRows.filter(r=>r.pathogen===id&&scopes.includes(studyScope(r)));
}
function atlasDiseaseSummary(c){
 const rows=conditions.filter(d=>d.crop===c.key);
 const ids=[...new Set(rows.flatMap(conditionOrganisms))];
 const evidence=rows.filter(d=>conditionOrganisms(d).some(id=>atlasConditionRows(d,id).length));
 const field=rows.filter(d=>conditionOrganisms(d).some(id=>atlasConditionRows(d,id).some(r=>r.kind==="field")));
 return {rows,ids,evidence,field};
}
function atlasDiseaseRegister(c){
 const {rows,ids,evidence,field}=atlasDiseaseSummary(c);
 const summary=(n,label)=>'<div><strong>'+n+'</strong><small>'+label+'</small></div>';
 const cards=rows.slice().sort((a,b)=>cTitle(a).localeCompare(cTitle(b),lang==="zh"?"zh":"en")).map(d=>{
  const profileLinks=conditionOrganisms(d).map(id=>{
   const m=profileById(id),records=atlasConditionRows(d,id),scopes=[...new Set(records.map(studyScope))],bioScopes=[...new Set(atlasBioRows(d,id).map(r=>r.context))];
   return '<div class="atlas-disease-organism"><button type="button" class="textbtn" data-detail="'+esc(id)+'">'+organismHTML(m)+'</button>'+
    (scopes.length?'<div class="atlas-evidence-actions">'+scopes.map(s=>{
      const n=records.filter(r=>studyScope(r)===s),kinds=[...new Set(n.map(r=>r.kind))],label=kinds.includes("field")?t("Field evidence","Bukti ladang","田间证据"):kinds.includes("plant")?t("Plant experiment","Eksperimen tanaman","植株实验"):kinds.includes("lab")?t("Laboratory evidence","Bukti makmal","实验室证据"):kinds.includes("guidance")?t("Historical / extension guidance","Panduan sejarah / pengembangan","历史／推广指导"):t("Caution records","Rekod amaran","警示记录");
      return fungiFold(id,s,label);
    }).join("")+'</div>':'<small class="atlas-gap">'+t("No exact crop–disease ingredient study linked yet","Belum ada kajian perawis khusus tanaman–penyakit dipautkan","尚无已关联的作物—病害成分研究")+'</small>')+bioScopes.map(s=>bioFold(id,s,t("Biological control research","Kajian kawalan biologi","生物防治研究"))).join("")+'</div>';
  }).join("");
  return '<article class="atlas-disease-card"><div class="part-tags">'+d.parts.map(p=>'<span>'+esc(partDisplay(p))+'</span>').join("")+'</div><h3>'+esc(cTitle(d))+'</h3><p>'+esc(cClue(d))+'</p>'+profileLinks+cropFieldNoteHTML(d)+'<details><summary>'+t("Similar appearances & sources","Rupa serupa & sumber","相似症状与来源")+'</summary><p>'+esc(conditionAlternative(d))+'</p>'+refList(d.sources)+'</details></article>';
 }).join("");
 return '<section class="card atlas-disease-register"><h2>'+t("Crop disease directory","Direktori penyakit tanaman","作物病害目录")+'</h2><p>'+t("Explore documented conditions, their associated organisms and evidence for the same crop and disease. The catalogue is growing; an absent entry or zero studies does not mean the disease or an effective treatment is absent.","Terokai keadaan direkodkan, organisma berkaitan dan bukti tanaman serta penyakit yang sama. Ketiadaan entri atau kajian bukan bermaksud penyakit atau rawatan berkesan tiada.","查阅已记录病害、相关生物及相同作物病害的证据；目录仍在扩充，缺少条目或研究不等于病害或有效措施不存在。")+'</p><div class="atlas-coverage">'+summary(rows.length,t("Condition records","Rekod keadaan","病害记录"))+summary(ids.length,t("Associated organisms","Organisma berkaitan","相关生物"))+summary(evidence.length,t("Conditions with ingredient evidence","Keadaan dengan bukti perawis","有成分证据的病害"))+summary(field.length,t("Conditions with field trials","Keadaan dengan ujian ladang","有田间试验的病害"))+'</div>'+
 (rows.length?'<div class="atlas-disease-grid">'+cards+'</div>':'<div class="note">'+t("No detailed condition records yet for this crop. See the linked crop profile and sources below.","Belum ada rekod terperinci tanaman ini. Lihat profil dan sumber di bawah.","该作物暂无详细病害记录，请参阅下方关联档案及来源。")+'</div>')+
 '<p class="subtle">'+t("Evidence links are research references, not spray recommendations. Verify the current local product label and protect beneficial microorganisms.","Pautan bukti ialah rujukan penyelidikan, bukan syor semburan. Semak label produk tempatan semasa dan lindungi mikroorganisma bermanfaat.","证据链接为研究参考，并非施药建议。核实当前当地产品标签，保护有益微生物。")+'</p></section>';
}
const studyScopeLabels={
 "Apple · anthracnose":["Epal · antraknos","苹果 · 炭疽病"],
 "Cucurbits · powdery mildew":["Kukurbit · kulapuk berdebu","瓜类 · 白粉病"],
 "Durian · rot (site unspecified)":["Durian · reput (bahagian tidak dinyatakan)","榴莲 · 腐病（部位未说明）"],
 "Peach · anthracnose":["Pic · antraknos","桃 · 炭疽病"],
 "Rapeseed · stem rot":["Sawi minyak · reput batang","油菜 · 菌核病"],
 "Tomato/strawberry · grey mould (mixed hosts)":["Tomato/strawberi · kulapuk kelabu (perumah bercampur)","番茄／草莓 · 灰霉病（混合寄主）"],
 "Durian · root / stem rot":["Durian · reput akar / batang","榴莲 · 根／茎腐病"],
 "Rice · bacterial panicle blight":["Padi · hawar malai bakteria","水稻 · 细菌性穗枯病"],
 "Rice · bacterial leaf blight":["Padi · hawar daun bakteria","水稻 · 白叶枯病"],
 "Oil palm · basal stem rot":["Kelapa sawit · reput pangkal batang","油棕 · 基腐病"],
 "Banana · Fusarium wilt TR4":["Pisang · layu Fusarium TR4","香蕉 · 镰刀菌枯萎病 TR4"],
 "Durian · root rot":["Durian · reput akar","榴莲 · 根腐病"],
 "Durian · patch / stem canker":["Durian · kanker tompok / batang","榴莲 · 树干溃疡病"],
 "Durian · fruit rot":["Durian · reput buah","榴莲 · 果腐病"],
 "Durian · fruit / stem / branch rot":["Durian · reput buah / batang / dahan","榴莲 · 果／茎／枝腐病"],
 "Durian · Rhizoctonia foliar blight":["Durian · hawar daun Rhizoctonia","榴莲 · 丝核菌叶枯病"],
 "Durian · white root disease":["Durian · penyakit akar putih","榴莲 · 白根病"],
 "Durian · leaf anthracnose":["Durian · antraknos daun","榴莲 · 叶炭疽病"],
 "Durian · Phomopsis leaf spot":["Durian · bintik daun Phomopsis","榴莲 · 拟茎点霉叶斑病"],
 "Durian · pink disease":["Durian · cendawan angin","榴莲 · 粉红病"],
 "Rice · sheath blight":["Padi · hawar seludang","水稻 · 纹枯病"],
 "Rice · sheath rot":["Padi · reput seludang","水稻 · 鞘腐病"],
 "Rice · blast":["Padi · karah","水稻 · 稻瘟病"],
 "Rice · brown spot":["Padi · bintik perang","水稻 · 胡麻叶斑病"],
 "Rice · false smut":["Padi · bintil palsu","水稻 · 稻曲病"],
 "Chilli · anthracnose":["Cili · antraknos","辣椒 · 炭疽病"],
 "Rubber · Corynespora leaf fall":["Getah · luruhan daun Corynespora","橡胶 · 棒孢落叶病"],
 "Banana · fruit anthracnose":["Pisang · antraknos buah","香蕉 · 果实炭疽病"],
 "Banana · black Sigatoka":["Pisang · Sigatoka hitam","香蕉 · 黑叶斑病"],
 "Pineapple · heart rot":["Nanas · reput jantung","菠萝 · 心腐病"],
 "Pepper · Phytophthora blight":["Cili · hawar Phytophthora","辣椒 · 疫霉病"],
 "Tomato · late blight":["Tomato · hawar lewat","番茄 · 晚疫病"],
 "Tomato · grey mould":["Tomato · kulapuk kelabu","番茄 · 灰霉病"],
 "Tomato · grey mould (detached leaves)":["Tomato · kulapuk kelabu (daun terpisah)","番茄 · 灰霉病（离体叶片）"],
 "Cucumber · downy mildew":["Timun · kulapuk bulu","黄瓜 · 霜霉病"]
};
function studyScopeDisplay(s){return lang==="en"?s:studyScopeLabels[s]?.[lang==="ms"?0:1]||s;}
function atlasCoverageAudit(){
 const entries=cropAtlas.map(c=>({c,...atlasDiseaseSummary(c)}));
 return '<details class="card atlas-audit"><summary>'+t("Coverage across all crops","Liputan semua tanaman","全部作物覆盖情况")+'</summary><p>'+t("Counts reflect curated records, not the true number of diseases or a measure of control effectiveness.","Kiraan ialah rekod terpilih, bukan bilangan penyakit sebenar atau ukuran keberkesanan kawalan.","计数仅反映收录记录，并非实际病害数量或防效指标。")+'</p><div class="atlas-audit-grid">'+entries.map(({c,rows,evidence,field})=>'<button type="button" class="atlas-audit-crop '+(atlasKey===c.key?'active':'')+'" data-atlas="'+esc(c.key)+'"><b>'+esc(cropName(c))+'</b><span>'+rows.length+' '+t("conditions","keadaan","项病害")+' · '+evidence.length+' '+t("with ingredient evidence","dengan bukti perawis","有成分证据")+' · '+field.length+' '+t("field-supported","bukti ladang","项有田间证据")+'</span></button>').join("")+'</div></details>';
}
function selectedStudyBanner(m,a,state){
 const scope=rotationState.pathogen===m.id?rotationState.scope:"",scopes=rotationContexts(m);
 if(!scope||!scopes.length)return "";
 const view=typeof cropView==="function"?cropView(m,a,state):{rows:state.rows.filter(r=>studyScope(r)===scope),others:[],unstudied:""};
 const rows=view.rows,kinds=[...new Set(rows.map(r=>r.kind))];
 const field=kinds.includes("field"),research=kinds.some(k=>["lab","plant"].includes(k)),guidance=kinds.includes("guidance");
 const msg=field?t("Field trial evidence is recorded in this exact study context.","Bukti ladang direkodkan dalam konteks kajian ini.","该研究情境有田间试验证据。"):research?t("Laboratory or plant experiment evidence only; no field support linked in this context.","Bukti makmal atau eksperimen tanaman sahaja; tiada bukti ladang dipautkan.","仅有实验室或植株实验；此情境尚无关联田间证据。"):guidance?t("Guidance only — not a measured efficacy trial.","Panduan sahaja — bukan ujian keberkesanan terukur.","仅有指导资料，并非实测防效试验。"):rows.length?t("Only caution or reduced-sensitivity observations are recorded here.","Hanya pemerhatian amaran atau kepekaan berkurang direkodkan.","此情境仅有警示或敏感性降低记录。")
 /* Where the other records are on this same crop, saying "other crops" would send the reader
    looking for a record of this crop that they already have in front of them. */
 /* A crop the reader filtered for that has no study at all is never "another disease on this
    crop", whatever context the card fell back to. */
 :view.unstudied?t("No evidence for this exact ingredient in the crop you filtered for. Results from other crops do not establish effectiveness here.","Tiada bukti perawis ini bagi tanaman yang anda tapis. Keputusan tanaman lain tidak membuktikan keberkesanan di sini.","你筛选的作物没有该成分的证据；其他作物的结果不能证明在此有效。")
 /* And where the crop and the disease are both the same, only the study differs. */
 :otherContextWords(scope,view.others||[])==="study"?t("No evidence for this exact ingredient in this study context. The other records are from another study of the same crop and disease, under its own conditions.","Tiada bukti perawis ini bagi konteks kajian ini. Rekod lain datang daripada kajian lain bagi tanaman dan penyakit yang sama, dalam keadaannya sendiri.","该成分在这个研究情境中暂无证据；其他记录来自同一作物同一病害的其他研究，条件各不相同。")
 :otherContextWords(scope,view.others||[])==="disease"?t("No evidence for this exact ingredient in the selected crop/disease context. A result against another disease on this crop does not establish effectiveness here.","Tiada bukti perawis ini bagi konteks tanaman/penyakit dipilih. Keputusan terhadap penyakit lain pada tanaman ini tidak membuktikan keberkesanan di sini.","该成分在所选作物病害情境中暂无证据；该作物其他病害的结果不能证明在此有效。")
 :t("No evidence for this exact ingredient in the selected crop/disease context. Results from other crops do not establish effectiveness here.","Tiada bukti perawis ini bagi konteks tanaman/penyakit dipilih. Keputusan tanaman lain tidak membuktikan keberkesanan di sini.","该成分在所选作物病害情境中暂无证据；其他作物结果不能证明在此有效。");
 /* Where the chosen crop has no record, the crops the studies do come from are named here,
    so a rice result is never read as support for durian. */
 const elsewhere=[...new Set((view.others||[]).map(r=>studyScopeDisplay(studyScope(r))))];
 /* A study that covered two crops together proves nothing for either crop on its own. */
 const shared=rows.length&&typeof scopeCropKeys==="function"&&scopeCropKeys(scope).length>1
  ?'<p class="eff-scope-shared">'+esc(t("This study covered "+scopeCropKeys(scope).map(finderCropLabel).join(" and ")+" together. A combined result does not establish control in either crop on its own.","Kajian ini meliputi "+scopeCropKeys(scope).map(finderCropLabel).join(" dan ")+" bersama. Keputusan gabungan tidak membuktikan kawalan bagi mana-mana tanaman secara berasingan.","该研究把"+scopeCropKeys(scope).map(finderCropLabel).join("与")+"合在一起，合并结果不能证明单独在其中任一作物上有效。"))+'</p>':'';
 const unstudied=typeof filterCropUnstudied==="function"?filterCropUnstudied(m):"";
 const filterNote=unstudied?'<p class="eff-scope-filter">'+esc(t("You filtered for "+finderCropLabel(unstudied)+". This organism has no study on record for that crop, so the context below is another one.","Anda menapis untuk "+finderCropLabel(unstudied)+". Organisma ini tiada kajian direkodkan bagi tanaman itu, jadi konteks di bawah ialah konteks lain.","你筛选的是"+finderCropLabel(unstudied)+"。本库没有该生物在这个作物上的研究，所以下方是另一个情境。"))+'</p>':'';
 const fromOthers=!rows.length&&elsewhere.length?'<p class="eff-scope-from">'+esc(t("The observations below come from: ","Pemerhatian di bawah datang daripada: ","下方观察来自：")+elsewhere.join(" · "))+'</p>':'';
 return '<div class="eff-scope-context'+(rows.length?'':' warn')+'"><label for="eff-study-scope">'+t("Assess a specific crop / disease","Nilai tanaman / penyakit tertentu","评估特定作物／病害")+'</label><select id="eff-study-scope">'+scopes.map(s=>'<option value="'+esc(s)+'"'+(s===scope?' selected':'')+'>'+esc(studyScopeDisplay(s))+'</option>').join("")+'</select>'+filterNote+'<p><b>'+esc(msg)+'</b></p>'+shared+fromOthers+'<div class="atlas-scope-badges">'+kinds.map(evidenceBadge).join("")+'</div>'+(state.rows.some(r=>studyScope(r)!==scope)?'<p class="subtle">'+t("Other study contexts are retained below for transparency; do not transfer their outcomes.","Konteks kajian lain dikekalkan di bawah; jangan pindahkan keputusannya.","下方保留其他研究情境供查证；不可套用其结果。")+'</p>':'')+'</div>';
}
