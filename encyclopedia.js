/* Taxon cards are original learning summaries, not imported database entries.
 * Citations distinguish specific disease guides from broad research reviews.
 */
Object.assign(refs,{
 diazophytic:["Agricultural nitrogen-fixing endophytes: beneficial plant–microbe interactions","https://pmc.ncbi.nlm.nih.gov/articles/PMC4265282/","Review"],
 diazoassoc:["Azospirillum and related associative diazotrophs","https://doi.org/10.1016/S0168-6445(00)00036-X","Review"],
 biofertreview:["Biofertilizers and biocontrol agents: microbial strains and traits","https://pmc.ncbi.nlm.nih.gov/articles/PMC8069042/","Review"],
 bacillusreview:["Bacillus spp. in agriculture and B. pumilus biocontrol","https://pmc.ncbi.nlm.nih.gov/articles/PMC10407110/","Review"],
 paraburk:["Paraburkholderia species for crop growth","https://doi.org/10.1007/s11274-025-04256-3","Review"],
 fungalipm:["Oklahoma State Extension: fungi used for pest management","https://extension.okstate.edu/fact-sheets/fungi-used-for-pest-management-in-crop-production","Extension"],
 clonostachys:["Clonostachys ecology and biocontrol mechanisms","https://www.jstage.jst.go.jp/article/ras/14/3/14_86/_article/-char/en","Review"],
 nitrifsoil:["Nitrification in agricultural soils","https://pmc.ncbi.nlm.nih.gov/articles/PMC6728921/","Review"],
 tropicalN:["Nitrogen-cycling microorganisms in tropical soils","https://pmc.ncbi.nlm.nih.gov/articles/PMC4932190/","Review"],
 nitrogencycle:["Microbial nitrogen cycle and crop nutrition","https://pubmed.ncbi.nlm.nih.gov/26505688/","Review"],
 protists:["Predators of soil bacteria and plant health","https://doi.org/10.1094/PBIOMES-11-21-0073-RVW","Review"],
 methaneRice:["Methanotrophs and methanogens in flooded rice","https://pubmed.ncbi.nlm.nih.gov/24410836/","Field ecology study"],
 methaneRice2:["Methanotrophs across Taiwanese rice fields","https://doi.org/10.1016/j.soilbio.2018.05.025","Field ecology study"],
 yeastbc:["Non-Saccharomyces yeasts in agri-food biocontrol","https://www.mdpi.com/2076-2607/11/6/1450","Review"],
 amfr:["Arbuscular mycorrhizal fungi in modern agriculture","https://www.mdpi.com/2223-7747/12/17/3101","Review"],
 sclerotinia:["UC IPM: tomato white mold","https://ipm.ucanr.edu/agriculture/tomato/white-mold/","Extension"],
 athelia:["INRAE: Athelia rolfsii on eggplant and other vegetables","https://ephytia.inrae.fr/en/C/7314/Eggplant-Athelia-rolfsii","Extension"],
 earlyblight:["UC IPM: tomato early blight","https://ipm.ucanr.edu/agriculture/tomato/early-blight/","Extension / photographs"],
 graymold:["UC IPM: tomato gray mold","https://ipm.ucanr.edu/agriculture/tomato/gray-mold/","Extension"],
 lateblight:["UC IPM: tomato late blight","https://ipm.ucanr.edu/agriculture/tomato/late-blight/","Extension"],
 speck:["UC IPM: bacterial speck of tomato","https://ipm.ucanr.edu/agriculture/tomato/bacterial-speck/","Extension"],
 bacterialspot:["UC IPM: pepper bacterial spot","https://ipm.ucanr.edu/agriculture/peppers/bacterial-spot/","Extension"],
 bacterialcanker:["UC IPM: bacterial canker of tomato","https://ipm.ucanr.edu/agriculture/tomato/bacterial-canker/","Extension"],
 blackrot:["UC IPM: black rot of cole crops","https://ipm.ucanr.edu/agriculture/cole-crops/black-rot/","Extension"],
 blackleg:["INRAE: potato blackleg and soft rot","https://ephytia.inrae.fr/en/C/20904/Potato-Pectobacterium-spp-and-Dickeya-spp-Blackleg-and-soft-rot","Extension"],
 downymildew:["UC IPM: cucurbit downy mildew","https://ipm.ucanr.edu/agriculture/cucurbits/downy-mildew/","Extension"],
 powderymildew:["UC IPM: cucurbit powdery mildew","https://ipm.ucanr.edu/agriculture/cucurbits/powdery-mildew/","Extension"],
 brownspot:["IRRI: rice brown spot","https://www.knowledgebank.irri.org/training/fact-sheets/pest-management/diseases/item/brown-spot","Extension / photographs"],
 bakanae:["Rice bakanae factsheet","https://keyserver.lucidcentral.org/key-server/data/0e090d01-0209-460e-810c-0d060708030c/media/Html/Bakanae.htm","Extension"],
 cornsmut:["UC IPM: common smut of maize","https://ipm.ucanr.edu/agriculture/corn/common-smut-boil-smut/","Extension / photographs"],
 cornblight:["University of Minnesota: northern corn leaf blight","https://extension.umn.edu/agriculture/crop-production/corn/northern-corn-leaf-blight","Extension / photographs"],
 cornblights:["PNW handbook: maize leaf spots and blights","https://pnwhandbooks.org/plantdisease/host-disease/corn-zea-mays-leaf-spots-blights","Extension"],
 tobamo:["UC IPM: tobamovirus diseases of tomato","https://ipm.ucanr.edu/agriculture/tomato/tobacco-mosaic/","Extension"],
 cucumovirus:["UC IPM: cucumber mosaic virus","https://ipm.ucanr.edu/agriculture/cucurbits/cucumber-mosaic/","Extension"],
 potyviruses:["UC IPM: cucurbit potyviruses","https://ipm.ucanr.edu/agriculture/cucurbits/potyviruses/","Extension"],
 frac:["FRAC mode-of-action classification","https://www.frac.info/publications/all-downloads/","Technical reference"],
 fracgroups:["FRAC mode-of-action group guidance","https://www.frac.info/fungicide-resistance-management/by-frac-mode-of-action-group/","Resistance guidance"],
 fracres:["FRAC background: resistance and sensitivity baselines","https://www.frac.info/fungicide-resistance-management/background-information/","Technical reference"],
 fracpa:["FRAC phenylamides","https://www.frac.info/frac-teams/expert-fora/phenylamides","Technical reference"],
 fracqoi:["FRAC Qo inhibitors","https://www.frac.info/frac-teams/working-groups/qi-fungicides/qol-fungicides/","Technical reference"],
 fracsdhi:["FRAC SDHI fungicides","https://www.frac.info/frac-teams/working-groups/sdhi-fungicides","Technical reference"]
});
const catalogRows=[
// id | scientific name | group | role | shape | habitat | crops/context | function | significance | mechanism | source key | Chinese alias
["bam","Bacillus amyloliquefaciens","Bacterium","Beneficial","rod","Soil and rhizosphere","Vegetables, cereals","Biocontrol / growth promotion","Selected strains are investigated for plant-associated antagonism.","Root colonization and strain-dependent secreted compounds may limit competitors.","bacillusreview","解淀粉芽孢杆菌"],
["bpum","Bacillus pumilus","Bacterium","Beneficial","rod","Soil, roots and leaves","Vegetables, cereals","Biocontrol","Investigated strains can suppress certain fungal pathogens.","Multiple strain-dependent antagonistic effects are reported.","bacillusreview","短小芽孢杆菌"],
["blic","Bacillus licheniformis","Bacterium","Variable","rod","Soil and organic matter","Agricultural soils, cereals","Decomposition / growth promotion","Some isolates have agriculturally relevant enzyme and plant-associated activities.","Extracellular enzyme activity and root interactions differ among strains.","bacillusreview","地衣芽孢杆菌"],
["bvall","Bacillus vallismortis","Bacterium","Variable","rod","Soil and plant-associated habitats","Agricultural soils, vegetables","Growth promotion / biocontrol","A member of the Bacillus subtilis-related group studied for plant-associated traits.","Spore formation and interactions with other organisms are strain dependent.","bacillusreview","Bacillus vallismortis"],
["bend","Bacillus endophyticus","Bacterium","Variable","rod","Plant-associated niches","Agricultural soils, crops","Growth promotion","Some plant-associated isolates have been investigated for plant growth effects.","Endophytic associations are not universal for every isolate.","bacillusreview","内生芽孢杆菌"],
["bbrev","Brevibacillus laterosporus","Bacterium","Variable","rod","Soil and other habitats","Agricultural soils, vegetables","Biocontrol research","Certain strains are investigated for pest or microbial interactions; not a universal inoculant.","Bioactive molecules and sporulation are strain dependent.","bacillusreview","侧孢短芽孢杆菌"],
["herba","Herbaspirillum seropedicae","Bacterium","Beneficial","curved","Grass roots and internal tissues","Rice, maize, sugarcane","Associative nitrogen fixation","A grass-associated nitrogen fixer studied in several cereals.","Endophytic association and nitrogenase contribute to plant–microbe interactions.","diazophytic","草螺菌"],
["glucono","Gluconacetobacter diazotrophicus","Bacterium","Beneficial","rod","Internal sugarcane tissues","Sugarcane","Associative nitrogen fixation","A sugarcane-associated diazotroph of agricultural interest.","Fixation of nitrogen is an important studied trait; direct crop contribution varies.","diazophytic","固氮葡糖醋杆菌"],
["azoa","Azoarcus spp.","Bacterium","Variable","curved","Grass-associated habitats","Rice, cereals","Associative nitrogen fixation","Some Azoarcus lineages are studied as grass-associated diazotrophs.","Root-associated nitrogen fixation is lineage dependent.","diazoassoc","Azoarcus 属"],
["azamazon","Azospirillum amazonense","Bacterium","Variable","curved","Grass-associated roots","Rice, maize, sugarcane","Associative nitrogen fixation","A grass-associated diazotrophic species studied for beneficial interactions.","Nitrogen fixation and plant interactions depend on ecology and strain.","diazophytic","亚马孙固氮螺菌"],
["paraphy","Paraburkholderia phytofirmans","Bacterium","Beneficial","rod","Plant internal tissues","Rice, tomato, potato","Growth promotion / root association","The PsJN strain is extensively researched for plant growth and stress responses.","Endophytic colonization and physiological interactions can alter host responses.","paraburk","植物定殖副伯克霍尔德菌"],
["bradyj","Bradyrhizobium japonicum","Bacterium","Beneficial","rod","Compatible soybean root nodules","Soybean, legumes","Symbiotic nitrogen fixation","Host-appropriate strains form nitrogen-fixing symbioses with soybean.","Nodule symbiosis converts atmospheric nitrogen into reduced forms.","bnf","日本慢生根瘤菌"],
["ensifer","Ensifer / Sinorhizobium spp.","Bacterium","Beneficial","rod","Legume root nodules","Legumes","Symbiotic nitrogen fixation","Rhizobia in this group can form compatible legume nodules.","Host–strain specificity governs effective nodule formation and fixation.","biofertreview","中华根瘤菌属"],
["nirspira","Nitrosospira spp.","Bacterium","Variable","curved","Soil","Agricultural soils, cereals","Ammonia oxidation","Soil ammonia oxidizers contribute to nitrification.","Ammonia oxidation produces nitrite; it is distinct from nitrogen fixation.","nitrifsoil","亚硝化螺菌属"],
["nirsc","Nitrosococcus spp.","Bacterium","Variable","coccus","Aquatic and saline habitats","Saline soils, water","Ammonia oxidation","Ammonia-oxidizing bacterial lineages illustrate nitrogen cycling across habitats.","Nitrite formation contributes to subsequent transformations of nitrogen.","tropicalN","亚硝化球菌属"],
["nsoa","Nitrososphaera spp.","Archaeon","Variable","coccus","Soil","Agricultural soils","Ammonia oxidation","Archaeal ammonia oxidizers can be active in terrestrial systems.","They oxidize ammonia in a distinct archaeal pathway.","tropicalN","亚硝化球古菌属"],
["nsot","Nitrosotalea spp.","Archaeon","Variable","oval","Acidic soils","Agricultural soils","Ammonia oxidation","An archaeal group associated with acidic nitrifying habitats.","Ammonia oxidation may contribute to nitrification even in acidic systems.","tropicalN","Nitrosotalea 属"],
["nitrocom","Comammox Nitrospira","Bacterium","Variable","curved","Soil, biofilms and water","Agricultural soils","Complete nitrification","Some Nitrospira lineages perform both steps of nitrification.","Ammonia can be oxidized to nitrate by the same organism.","nitrifsoil","完全硝化硝化螺菌"],
["methyloct","Methylocystis spp.","Bacterium","Variable","oval","Rice paddy soil and wetlands","Rice, wetlands","Methane oxidation","Methane oxidizers are documented in rice soils.","They consume methane as part of the carbon cycle; activity varies with conditions.","methaneRice2","甲基胞囊菌属"],
["methylosin","Methylosinus spp.","Bacterium","Variable","curved","Rice soils and wetlands","Rice, wetlands","Methane oxidation","Type II methanotrophic bacteria occur in flooded rice ecosystems.","Methane-consuming metabolism contributes to net methane balance.","methaneRice","甲基弯菌属"],
["methanogen","Methanogenic archaea (functional group)","Archaeon","Variable","coccus","Oxygen-depleted soils","Rice, wetlands","Methane formation","Methanogens produce methane in suitable anaerobic habitats.","Community process is coupled to carbon availability and other soil organisms.","methaneRice","产甲烷古菌"],
["clonoro","Clonostachys rosea","Fungus","Beneficial","tricho","Soil, roots and organic matter","Cocoa, vegetables, cereals","Biocontrol / antagonism","A fungus studied against several plant pathogens.","Competition, interactions with target fungi and host-mediated effects can contribute.","clonostachys","粉红粘帚霉"],
["trivir","Trichoderma virens","Fungus","Beneficial","tricho","Rhizosphere and soil","Vegetables, cereals","Biocontrol / root interactions","A studied Trichoderma species with strain-specific antagonistic traits.","Direct fungal interactions and plant-mediated responses may coexist.","trichoreview","绿色木霉"],
["triatr","Trichoderma atroviride","Fungus","Beneficial","tricho","Rhizosphere, wood and soil","Fruit trees, vegetables","Biocontrol / mycoparasitism","A Trichoderma species frequently studied in fungal antagonism.","Hyphal interactions, competition and secreted molecules differ across isolates.","asperellum","深绿木霉"],
["purp","Purpureocillium lilacinum","Fungus","Variable","tricho","Soil and rhizosphere","Vegetables, fruit trees","Nematode biocontrol research","Selected strains are studied against plant-parasitic nematodes; species identity does not establish safe use.","Interactions with nematode eggs occur in some contexts.","fungalipm","淡紫紫孢菌"],
["akan","Akanthomyces muscarius","Fungus","Beneficial","spores","Insect-associated habitats","Vegetables, greenhouse crops","Insect biocontrol","A fungus historically known as Lecanicillium muscarium, used in some biological pest-control products.","Fungal infection of susceptible arthropods under appropriate biological and environmental contexts.","fungalipm","Akanthomyces muscarius"],
["cordf","Cordyceps fumosorosea","Fungus","Beneficial","spores","Insect-associated habitats","Vegetables, greenhouse crops","Insect biocontrol","Formerly Isaria fumosorosea, it includes strains used for arthropod control.","Infection of susceptible insect hosts differs among strains and target species.","fungalipm","玫烟色虫草"],
["metrob","Metarhizium robertsii","Fungus","Beneficial","spores","Soil, roots and insects","Agricultural soils","Insect biocontrol / root association","A member of the Metarhizium species complex used in entomopathogenic research.","Some strains interact with insect hosts and plant root environments.","fungalipm","罗伯茨绿僵菌"],
["metbrun","Metarhizium brunneum","Fungus","Beneficial","spores","Soil and insects","Agricultural soils, vegetables","Insect biocontrol","One of several related entomopathogenic fungi of agricultural interest.","Fungal development on susceptible insects depends on host and strain.","fungalipm","棕色绿僵菌"],
["aureo","Aureobasidium pullulans","Fungus","Variable","yeast","Plant surfaces and fruit","Fruit trees, postharvest","Postharvest biocontrol","Yeast-like isolates have been studied as fruit-associated antagonists.","Competition for limited space and nutrients and other metabolites may limit spoilage fungi.","yeastbc","出芽短梗霉"],
["metsch","Metschnikowia pulcherrima","Fungus","Beneficial","yeast","Fruit and plant surfaces","Fruit trees, postharvest","Postharvest biocontrol","Some yeast isolates are investigated for control of postharvest diseases.","Competition for iron and other nutrients is one reported pathway.","yeastbc","美极梅奇酵母"],
["metsfr","Metschnikowia fructicola","Fungus","Beneficial","yeast","Fruit surfaces","Fruit trees, postharvest","Postharvest biocontrol","Selected strains are relevant to postharvest biocontrol research.","Surface occupancy and microbial competition can limit some pathogens.","yeastbc","Metschnikowia fructicola"],
["claro","Claroideoglomus etunicatum","Fungus","Beneficial","myco","Plant roots","Cereals, vegetables, legumes","Mycorrhizal nutrient exchange","Arbuscular mycorrhizal fungus investigated in crop systems.","Symbiotic fungal hyphae extend the root nutrient acquisition interface.","amfr","Claroideoglomus etunicatum"],
["acaul","Acaulospora spp.","Fungus","Beneficial","myco","Roots and soil","Cereals, fruit trees, legumes","Mycorrhizal nutrient exchange","A genus of arbuscular mycorrhizal fungi encountered in plant–soil systems.","Root symbiosis and external hyphae facilitate exchange with compatible hosts.","amfr","无梗囊霉属"],
["scut","Scutellospora-related AM fungi","Fungus","Beneficial","myco","Roots and soil","Cereals, horticulture","Mycorrhizal nutrient exchange","A mycorrhizal group with distinct spore structures; taxonomy has changed over time.","Root associations and external mycelium contribute to nutrient transfer.","amfr","盾巨孢囊霉相关类群"],
["protflag","Bacterivorous soil flagellates (functional group)","Protist","Variable","flagellate","Soil water films and rhizosphere","Agricultural soils","Bacterial grazing / nutrient cycling","Mobile unicellular soil eukaryotes can influence bacterial communities.","Grazing may alter nutrient release and community composition; not a predictable biopesticide.","protists","土壤食菌鞭毛原生生物"],
["protciliate","Soil ciliates (functional group)","Protist","Variable","ciliate","Soil water films","Agricultural soils","Bacterial grazing","Ciliated protists are part of the soil microbial food web.","Feeding and movement affect microbial turnover under suitable conditions.","protists","土壤纤毛虫类群"],
["protamoeba","Bacterivorous soil amoebae (functional group)","Protist","Variable","amoeba","Moist soil and rhizosphere","Agricultural soils","Bacterial grazing / nutrient cycling","A diverse group of amoeboid organisms interacts with soil bacteria.","Microbial grazing can shift nutrient flow and bacterial community structure.","protists","土壤食菌变形虫类群"],
["alternaria","Alternaria solani","Fungus","Pathogen","spores","Solanaceous plant tissues","Tomato, potato","Early blight","Associated with early blight and dark leaf lesions in susceptible crops.","Tissue colonization reduces functional leaf area.","earlyblight","茄链格孢"],
["botrytis","Botrytis cinerea","Fungus","Pathogen","spores","Plant leaves, flowers and fruit","Tomato, fruit trees, vegetables","Gray mold","Causes gray mold in many susceptible crops.","Necrotrophic colonization damages living tissues and produces characteristic sporulation.","graymold","灰葡萄孢"],
["sclerot","Sclerotinia sclerotiorum","Fungus","Pathogen","filament","Soil and susceptible plant tissues","Tomato, vegetables, legumes","White mold / stem rot","Associated with white mold and stem decay across many crops.","Tissue colonization and survival structures are central to its ecology.","sclerotinia","核盘菌"],
["athelia","Athelia rolfsii (Sclerotium rolfsii)","Fungus","Pathogen","filament","Soil and stem-base tissues","Chilli, tomato, legumes, vegetables","Southern blight / collar rot","A warm-region soilborne fungus affecting many susceptible crops.","Colonization at the crown and root zone damages structural and transport tissues.","athelia","齐整小核菌"],
["pinfest","Phytophthora infestans","Oomycete","Pathogen","oomycete","Susceptible leaf and tuber tissues","Tomato, potato","Late blight","A major late-blight pathogen of tomato and potato.","Oomycete tissue colonization can cause rapid necrotic lesions.","lateblight","致病疫霉"],
["pseudoper","Pseudoperonospora cubensis","Oomycete","Pathogen","oomycete","Cucurbit leaves","Cucumber, melon, vegetables","Downy mildew","Cucurbit downy mildew affects photosynthetic leaf tissue.","Host-associated growth causes characteristic vein-delimited lesions.","downymildew","古巴假霜霉"],
["podos","Podosphaera xanthii","Fungus","Pathogen","spores","Cucurbit leaf surfaces","Cucumber, melon, vegetables","Powdery mildew","A major cause of cucurbit powdery mildew.","Surface growth and feeding structures interact with living host cells.","powderymildew","单囊壳白粉菌"],
["bipolaris","Bipolaris oryzae","Fungus","Pathogen","spores","Rice tissue","Rice","Brown spot","Associated with rice brown spot and grain discoloration.","Lesions diminish functional leaf area; environmental and plant factors affect disease.","brownspot","稻平脐蠕孢"],
["fujikuroi","Fusarium fujikuroi species complex","Fungus","Pathogen","fusarium","Rice-associated tissues","Rice","Bakanae disease","Pathogenic members cause abnormal seedling or plant development.","Host physiology may be disrupted, including altered growth signals.","bakanae","藤仓镰刀菌复合群"],
["ustilago","Ustilago maydis","Fungus","Pathogen","spores","Maize tissues","Maize","Common smut","Maize common smut produces enlarged gall-like tissues.","Host tissue development is altered during fungal colonization.","cornsmut","玉米黑粉菌"],
["exsero","Exserohilum turcicum","Fungus","Pathogen","spores","Maize leaves","Maize","Northern corn leaf blight","An important maize leaf-blight fungus.","Leaf colonization produces elongated lesions that reduce photosynthetic area.","cornblight","大斑突脐蠕孢"],
["pvsyr","Pseudomonas syringae pv. tomato","Bacterium","Pathogen","rod","Tomato surfaces and tissues","Tomato","Bacterial speck","Associated with small dark lesions on tomato tissues.","Bacterial proliferation in susceptible tissues triggers local disease responses.","speck","丁香假单胞菌番茄致病变种"],
["xcamp","Xanthomonas campestris pv. campestris","Bacterium","Pathogen","rod","Crucifer tissues","Cabbage, vegetables","Black rot","Causes black rot in susceptible brassicas.","Vascular colonization and tissue damage can cause darkened veins.","blackrot","野油菜黄单胞菌"],
["xspot","Xanthomonas bacterial spot complex","Bacterium","Pathogen","rod","Pepper and tomato tissues","Chilli, tomato, vegetables","Bacterial spot","Several Xanthomonas taxa can cause bacterial spot; identification matters.","Localized infection damages leaves and fruit surfaces.","bacterialspot","细菌性斑点病黄单胞菌复合群"],
["clavi","Clavibacter michiganensis","Bacterium","Pathogen","rod","Tomato vascular tissues","Tomato","Bacterial canker","Associated with tomato bacterial canker and wilt.","Systemic vascular disease and local lesions can coexist.","bacterialcanker","密执安棒形杆菌"],
["pecto","Pectobacterium carotovorum group","Bacterium","Pathogen","rod","Plant tissues and tubers","Potato, vegetables","Bacterial soft rot","Related bacteria are associated with soft rot of plant tissues.","Damage to structural polymers softens tissue during disease.","blackleg","胡萝卜软腐果胶杆菌类群"],
["pectoa","Pectobacterium atrosepticum","Bacterium","Pathogen","rod","Potato tissues","Potato","Blackleg / soft rot","Associated with blackleg in susceptible potatoes.","Basal stem and tuber decay can disrupt water movement and growth.","blackleg","黑胫病果胶杆菌"],
["dsolani","Dickeya solani","Bacterium","Pathogen","rod","Potato tissues","Potato","Blackleg / soft rot","A plant-associated bacterial pathogen recognized in potato blackleg.","Tissue decay and systemic disease can cause reduced emergence and wilt.","blackleg","索拉尼迪基氏菌"],
["tmv","Tobacco mosaic virus (TMV)","Virus","Pathogen","virus-rod","Living plant cells","Tomato, tobacco, vegetables","Viral disease","A tobamovirus with a broad crop disease context.","Host cell infection can cause mosaic and growth abnormalities.","tobamo","烟草花叶病毒"],
["tomv","Tomato mosaic virus (ToMV)","Virus","Pathogen","virus-rod","Living plant cells","Tomato","Viral disease","A distinct tobamovirus that may produce mosaic in tomato.","Host cell infection alters leaf development and pigmentation.","tobamo","番茄花叶病毒"],
["cmv","Cucumber mosaic virus (CMV)","Virus","Pathogen","virus-round","Living plant cells","Chilli, cucumber, tomato, vegetables","Viral disease","A cucumovirus infecting many crops; symptoms can overlap other viruses.","Infected host cells contribute to mottled leaves and impaired growth.","cucumovirus","黄瓜花叶病毒"],
["zymv","Zucchini yellow mosaic virus (ZYMV)","Virus","Pathogen","virus-flex","Living plant cells","Cucumber, zucchini, vegetables","Viral disease","A potyvirus associated with yellow mosaic and leaf distortion in cucurbits.","Host cell infection may disrupt growth and fruit development.","potyviruses","西葫芦黄花叶病毒"],
["wmv","Watermelon mosaic virus (WMV)","Virus","Pathogen","virus-flex","Living plant cells","Watermelon, melon, vegetables","Viral disease","A potyvirus associated with mosaic symptoms in cucurbit production.","Viral infection can alter leaf pigmentation and development.","potyviruses","西瓜花叶病毒"]
];
const shapeTraits={rod:"Schematic rod-shaped cells",curved:"Curved or rod-like cells (schematic)",coccus:"Schematic rounded cells",oval:"Schematic oval cells",tricho:"Branching fungal conidiophores",myco:"Hyphae and mycorrhizal structures",spores:"Illustrative fungal spores; actual shape varies",filament:"Illustrative filamentous fungal growth",fusarium:"Illustrative curved macroconidia",oomycete:"Illustrative oomycete filaments and sporangia",yeast:"Illustrative budding or yeast-like cells",flagellate:"Schematic flagellated unicellular organism",ciliate:"Schematic ciliated unicellular organism",amoeba:"Schematic amoeboid shape","virus-rod":"Conceptual rod-like virion; not visible in normal optical microscopy","virus-flex":"Conceptual flexible virion; not visible in normal optical microscopy","virus-round":"Conceptual rounded virion; not visible in normal optical microscopy"};
for(const [id,name,type,role,shape,habitat,crops,func,desc,mechanism,ref,zh] of catalogRows){
 microbes.push({id,name,type,role,shape,habitat,crops,function:func,desc,mechanism,ref,zh:zh||name,ms:name,trait:shapeTraits[shape]||shape,referenceLevel:"Educational taxon/group profile — not a strain-level recommendation"});
}
sections.splice(sections.findIndex(x=>x[0]==="biocontrol")+1,0,["infection","⚔","Infection & defence","Jangkitan & pertahanan","侵染与生防"],["fungicides","⬡","Fungicide mechanisms","Mekanisme fungisid","杀菌剂作用机制"]);
modules.unshift(["infection","⚔","Infection and biological defence","See how pathogens interact with plants and how beneficial microbes can intervene."],["fungicides","⬡","Fungicide mode of action","Explore molecular targets, resistance and the evidence needed to assess efficacy."]);
const microscopyModule=modules.find(x=>x[0]==="microscope");
microscopyModule[2]="Virtual microscopy & 3D";
microscopyModule[3]="Inspect the same specimen in illustrative optical and interactive 3D views.";
Object.assign(uiTranslations,{
 "Inspect the same specimen in illustrative optical and interactive 3D views.":["Periksa spesimen yang sama dalam pandangan optik ilustratif dan 3D interaktif.","在光学示意图与交互式三维模型中观察同一微生物。"],
 "Protist":["Protista","原生生物"],
 "Open 3D model":["Buka model 3D","打开三维模型"],
 "Rotate and explore animated three-dimensional microbial structures.":["Putar dan terokai struktur mikrob tiga dimensi.","旋转并探索动态三维微生物结构。"],
 "See how pathogens interact with plants and how beneficial microbes can intervene.":["Lihat interaksi patogen dengan tumbuhan dan bagaimana mikrob bermanfaat boleh bertindak.","观察病原与植物的互作及有益微生物如何介入。"],
 "Explore molecular targets, resistance and the evidence needed to assess efficacy.":["Terokai sasaran molekul, kerintangan dan bukti keberkesanan.","探索分子靶点、抗药性与评价防效所需的证据。"]
});
const extraCropRows=[
 ["Tomato","Tomato","番茄","Solanum lycopersicum","🍅","Solanaceous vegetable with several fungal, bacterial and oomycete diseases.","Early blight, bacterial canker and late blight","alternaria","Record leaf and stem lesions, wilt and fruit changes.","Nutritional or water stress and other leaf diseases may overlap.",["earlyblight","bacterialcanker","lateblight"],["bacillus","asperellum","serendipita"],["alternaria","botrytis","pinfest","clavi","pvsyr","xspot","ralstonia","tomv","tmv","cmv"]],
 ["Potato","Kentang","马铃薯","Solanum tuberosum","🥔","Tuber crop affected by late blight, vascular disease and bacterial soft rot.","Late blight and bacterial soft rot","pinfest","Record leaf lesions, wilting, basal stem decay and tuber injury.","Other tuber rots and foliage damage require differentiation.",["lateblight","blackleg"],["bacillus","paraphy","tricho"],["pinfest","pecto","pectoa","dsolani","alternaria"]],
 ["Maize","Jagung","玉米","Zea mays","🌽","Cereal crop with diverse root-associated microbes and foliar pathogens.","Common smut and northern corn leaf blight","ustilago","Record gall-like growth, leaf lesions and crop stage.","Other fungal spots and noninfectious injury can resemble foliar diseases.",["cornsmut","cornblight","cornblights"],["herba","azospirillum","mycorrhiza","serendipita"],["ustilago","exsero"]],
 ["Cucumber","Timun","黄瓜","Cucumis sativus","🥒","Cucurbit crop with major foliar and virus diseases.","Powdery mildew, downy mildew and mosaic diseases","pseudoper","Record the side of the leaf involved, pattern of spots and plant development.","Virus symptoms may overlap; powdery and downy mildews are distinct.",["downymildew","powderymildew","cucumovirus","potyviruses"],["bacillus","asperellum"],["pseudoper","podos","cmv","zymv","wmv","pcapsici"]],
 ["Cabbage","Kubis","甘蓝","Brassica oleracea","🥬","Brassica vegetable with bacterial and fungal crop disease challenges.","Black rot","xcamp","Record leaf-edge discoloration, vein darkening and wilt.","Other bacterial diseases and nutrient injury may overlap.",["blackrot"],["bacillus","pseudomonas"],["xcamp","sclerot","pecto"]]
];
for(const [key,ms,zh,latin,icon,description,disease,microbe,clues,different,sources,beneficial,related] of extraCropRows)cropAtlas.push({key,ms,zh,latin,icon,description,disease,microbe,clues,different,sources,beneficial,related});
Object.assign(atlasTranslations,{
 Tomato:[["Tanaman sayuran dengan penyakit kulat, bakteria dan oomiset.","Hawar awal, kanker bakteria dan hawar lewat","Catat lesi daun, batang, layu dan perubahan buah.","Tekanan nutrien, air dan penyakit daun lain boleh kelihatan serupa."],["具有真菌、细菌与卵菌病害的茄科蔬菜。","早疫病、细菌性溃疡病与晚疫病","记录叶和茎病斑、萎蔫及果实变化。","养分、水分胁迫及其他叶部病害可能相似。"]],
 Potato:[["Tanaman ubi dengan hawar lewat, penyakit vaskular dan reput lembut.","Hawar lewat dan reput lembut bakteria","Catat lesi daun, layu, reput pangkal batang dan kerosakan ubi.","Reput ubi lain dan kerosakan daun perlu dibezakan."],["面临晚疫病、维管病害和细菌软腐的块茎作物。","晚疫病与细菌性软腐病","记录叶斑、萎蔫、茎基腐烂和块茎损伤。","需与其他块茎腐烂和叶片损伤区分。"]],
 Maize:[["Tanaman bijirin dengan mikrob akar dan patogen daun pelbagai.","Kulat smut dan hawar daun jagung","Catat bengkak seperti puru, lesi daun dan peringkat tanaman.","Lesi kulat lain dan kecederaan bukan jangkitan mungkin serupa."],["具有多样根部微生物及叶部病原的谷类作物。","玉米黑粉病与大斑病","记录瘤状组织、叶部病斑及生育阶段。","其他真菌叶斑及非感染性损伤可能相似。"]],
 Cucumber:[["Tanaman cucurbit dengan penyakit daun dan virus.","Kulapuk bulu, kulapuk berdebu dan penyakit mozek","Catat sisi daun, corak lesi dan pertumbuhan tumbuhan.","Gejala virus boleh serupa; kulapuk berdebu dan bulu berbeza."],["具有重要叶部和病毒病害的葫芦科作物。","霜霉病、白粉病和花叶病","记录叶片受影响面、病斑模式和生长状态。","病毒症状可能重叠；霜霉与白粉病不同。"]],
 Cabbage:[["Sayuran Brassica dengan penyakit bakteria dan kulat.","Reput hitam","Catat perubahan warna tepi daun, urat gelap dan layu.","Penyakit bakteria lain dan kecederaan nutrien boleh serupa."],["面临细菌和真菌病害的十字花科蔬菜。","黑腐病","记录叶缘变色、叶脉变暗及萎蔫。","其他细菌病害和营养损伤可能相似。"]]
});
const extraConditions=[
 ["tomlate","Tomato",["Late blight","Hawar lewat","晚疫病"],"pinfest",["Leaf","Stem","Fruit"],["Rapidly enlarging dark, water-soaked lesions may occur.","Lesi gelap berair boleh membesar.","可能出现迅速扩大的深色水渍状病斑。"],"Early blight, other foliage diseases and injury.",["lateblight"]],
 ["tomearly","Tomato",["Early blight","Hawar awal","早疫病"],"alternaria",["Leaf","Stem","Fruit"],["Dark leaf spots may develop concentric rings.","Tompok daun gelap mungkin mempunyai gelang.","深色叶斑可能形成同心轮纹。"],"Other leaf spots and late blight.",["earlyblight"]],
 ["tomgray","Tomato",["Gray mold","Kulapuk kelabu","灰霉病"],"botrytis",["Leaf","Fruit","Stem"],["Gray-brown mold may accompany decaying tissues.","Kulapuk kelabu-coklat mungkin kelihatan bersama tisu reput.","腐烂组织可能伴有灰褐色霉层。"],"Other fruit rots or wound-related decay.",["graymold"]],
 ["tomcanker","Tomato",["Bacterial canker","Kanker bakteria","细菌性溃疡病"],"clavi",["Stem","Wilt","Fruit"],["Wilt, leaf firing or stem symptoms may occur.","Layu, daun kering atau gejala batang mungkin berlaku.","可能出现萎蔫、叶片焦枯或茎部症状。"],"Other vascular wilts and abiotic stress.",["bacterialcanker"]],
 ["potsoft","Potato",["Bacterial soft rot","Reput lembut bakteria","细菌性软腐病"],"pecto",["Root","Stem","Wilt"],["Soft, wet tissue decay may affect tubers.","Pereputan tisu lembut dan basah boleh menjejaskan ubi.","块茎可能出现软湿组织腐烂。"],"Other tuber pathogens or physical damage.",["blackleg"]],
 ["potblack","Potato",["Blackleg","Kaki hitam","黑胫病"],"pectoa",["Stem","Wilt"],["Darkened basal stem and plant decline may occur.","Pangkal batang gelap dan tumbuhan merosot.","可能出现茎基变黑及植株衰弱。"],"Dickeya and other stem-base diseases.",["blackleg"]],
 ["maizegall","Maize",["Common smut","Smut biasa","黑粉病"],"ustilago",["Fruit","Stem","Leaf"],["Conspicuous gall-like growth can occur on aboveground organs.","Pertumbuhan seperti puru boleh kelihatan pada bahagian atas tanah.","地上器官可出现明显瘤状组织。"],"Other deformities or injuries.",["cornsmut"]],
 ["maizeblight","Maize",["Northern corn leaf blight","Hawar daun jagung utara","玉米大斑病"],"exsero",["Leaf"],["Elongated leaf lesions may progress across the canopy.","Lesi daun memanjang boleh merebak pada kanopi.","长条叶斑可能逐渐扩展至树冠。"],"Other maize leaf diseases and injury.",["cornblight"]],
 ["cucumberdown","Cucumber",["Downy mildew","Kulapuk bulu","霜霉病"],"pseudoper",["Leaf"],["Angular discoloration bounded by veins may appear.","Perubahan warna bersudut dibatasi urat mungkin muncul.","可见受叶脉限制的角形黄斑。"],"Bacterial leaf spots and other leaf diseases.",["downymildew"]],
 ["cucumberpow","Cucumber",["Powdery mildew","Kulapuk berdebu","白粉病"],"podos",["Leaf"],["White powdery surface growth may develop.","Pertumbuhan berdebu putih mungkin terbentuk.","叶表可能形成白色粉状物。"],"Residues, downy mildew and other foliar disorders.",["powderymildew"]],
 ["cucumbermos","Cucumber",["Mosaic disease","Penyakit mozek","花叶病"],"cmv",["Leaf","Fruit"],["Leaf mottling or distortion and fruit deformation may occur.","Mozek atau ubah bentuk daun dan buah mungkin berlaku.","可能出现叶片花斑、变形和果实畸形。"],"Other cucurbit viruses; visual symptoms cannot identify the virus.",["cucumovirus","potyviruses"]],
 ["cabbageblack","Cabbage",["Black rot","Reput hitam","黑腐病"],"xcamp",["Leaf","Stem"],["Angular or V-shaped leaf-edge discoloration and darker veins may appear.","Warna tepi daun berbentuk V dan urat gelap mungkin kelihatan.","可能出现叶缘角状或 V 形变色及叶脉变暗。"],"Other bacterial diseases or nutrient stress.",["blackrot"]]
];
conditions.push(...extraConditions.map(([id,crop,title,organism,parts,clue,alternatives,sources])=>({id,crop,title,organism,parts,clue,alternatives,sources})));
const extraGlossary=[
 ["Mode of action","Biochemical process through which a control agent acts on a target.","Mekanisme tindakan","作用机制","Proses biokimia melalui mana agen kawalan bertindak pada sasaran.","防治剂作用于靶标的生化过程。"],
 ["FRAC code","A classification of fungicide modes of action used to guide resistance management; not regulatory approval.","Kod FRAC","FRAC 分组","Pengelasan mekanisme fungisid untuk pengurusan kerintangan, bukan kelulusan pendaftaran.","用于抗药性管理的杀菌剂作用机制分类，不等于登记许可。"],
 ["Cross-resistance","Reduced sensitivity to more than one agent due to shared resistance mechanisms.","Kerintangan silang","交互抗性","Kerentanan berkurang terhadap lebih daripada satu agen kerana mekanisme kerintangan yang sama.","因共同抗性机制而对多种药剂的敏感性降低。"],
 ["EC50","A concentration associated with 50% of a measured effect in an assay; not a field application rate.","EC50","半数效应浓度","Kepekatan yang berkaitan dengan 50% kesan diukur dalam ujian; bukan kadar aplikasi ladang.","试验中产生半数测量效应的浓度，不是田间施用量。"],
 ["Multisite fungicide","An agent affecting multiple biochemical processes; this does not prove universal efficacy or safety.","Fungisid berbilang tapak","多位点杀菌剂","Agen yang mempengaruhi pelbagai proses biokimia; bukan bukti keberkesanan atau keselamatan sejagat.","影响多个生化过程的药剂，不代表普遍有效或安全。"],
 ["Comammox","Complete nitrification, where one organism can convert ammonia through to nitrate.","Nitrifikasi lengkap","完全硝化","Nitrifikasi lengkap oleh satu organisma daripada ammonia kepada nitrat.","同一生物将氨逐步氧化为硝酸盐的完整硝化过程。"],
 ["Bray–Curtis dissimilarity","A descriptive measure of differences in feature abundances between samples; 0 means identical vectors.","Ketaksamaan Bray–Curtis","Bray–Curtis 相异度","Ukuran deskriptif perbezaan kelimpahan ciri antara sampel; 0 bermaksud vektor sama.","描述样品特征丰度差异的指标；0 表示向量相同。"],
 ["Virion","A virus particle outside a host cell, not a living microbial cell.","Virion","病毒颗粒","Zarah virus di luar sel perumah, bukan sel mikrob hidup.","宿主细胞外的病毒颗粒，并非活微生物细胞。"]
];
for(const [en,desc,ms,zh,md,zd] of extraGlossary){glossary.push([en,desc,ms,zh]);glossaryTranslations[en]=[md,zd]}

/* Plant virus educational visual references and translations.
 * The card art represents crop symptoms and family-level capsid shapes.
 * It is NOT an electron micrograph, diagnostic specimen or atomic model. */
Object.assign(refs,{
 virusPotyMorph:["ICTV · Potyvirus morphology (flexuous filaments)","https://elliot1.ictv.global/report/chapter/potyviridae/potyviridae/potyvirus","Virus taxonomy and morphology"],
 virusNanoMorph:["ICTV · Nanoviridae morphology (small isometric particles)","https://ictv.global/report/chapter/nanoviridae/nanoviridae","Virus taxonomy and morphology"],
 virusGeminiMorph:["ICTV · Geminiviridae (geminate capsids)","https://ictv.global/report/chapter/geminiviridae/geminiviridae","Virus taxonomy and morphology"],
 virusTobamoMorph:["ICTV · Virgaviridae / Tobamovirus (rigid rods)","https://ictv.global/report_9th/RNApos/Virgaviridae","Virus taxonomy and morphology"],
 virusCucumoMorph:["ICTV · Cucumovirus (icosahedral virions)","https://ictv.global/report/chapter/bromoviridae/bromoviridae/cucumovirus","Virus taxonomy and morphology"],
 virusCassavaPhotos:["ACIAR / CIAT · SLCMV symptom variation in Cambodia","https://research.aciar.gov.au/cassavavaluechains/wp-content/uploads/2018/01/2.-180115-SRA-ACIAR-Mid-Year-Review-meeting-Nami-CIAT-JPEG.pdf#page=7","Research presentation · field photographs"],
 virusCucurbitPhotos:["UC IPM · Cucurbit virus symptom photographs","https://ipm.ucanr.edu/PMG/C116/m116fpppestdamage.html","Extension · symptom photographs"],
 virusMYPhotos:["Malaysia Department of Agriculture · mosaic virus symptoms in vegetables","https://www.doa.gov.my/doa/resources/aktiviti_sumber/sumber_awam/penerbitan/kertas_pembentangan/seminar_teknologi_fertigasi_2021/kertas_pembentangan3.pdf#page=24","Malaysian extension · symptom photographs"]
});
const virusVisualInfo={
 prsv:{morph:"virusPotyMorph",photos:["papayaprsv"],ms:"Virus bintik cincin betik"},
 bbtv:{morph:"virusNanoMorph",photos:["bbtv"],ms:"Virus pucuk berumpun pisang"},
 slcmv:{morph:"virusGeminiMorph",photos:["virusCassavaPhotos"],ms:"Virus mozek ubi kayu Sri Lanka"},
 tmv:{morph:"virusTobamoMorph",photos:["tobamo"],ms:"Virus mozek tembakau"},
 tomv:{morph:"virusTobamoMorph",photos:["tobamo"],ms:"Virus mozek tomato"},
 cmv:{morph:"virusCucumoMorph",photos:["cucumovirus","virusCucurbitPhotos","virusMYPhotos"],ms:"Virus mozek timun"},
 zymv:{morph:"virusPotyMorph",photos:["virusCucurbitPhotos","virusMYPhotos"],ms:"Virus mozek kuning zucchini"},
 wmv:{morph:"virusPotyMorph",photos:["virusCucurbitPhotos","virusMYPhotos"],ms:"Virus mozek tembikai"}
};
Object.assign(profileTranslations,{
 tmv:{ms:{desc:"Tobamovirus dengan julat tanaman perumah yang luas, termasuk tembakau dan tomato.",mechanism:"Jangkitan sel perumah boleh menyebabkan mozek daun dan pertumbuhan tidak normal."},zh:{desc:"一种宿主范围较广的烟草花叶病毒属病毒，可侵染烟草、番茄等作物。",mechanism:"侵染宿主细胞后可引起叶片花叶和生长异常。"}},
 tomv:{ms:{desc:"Tobamovirus berbeza yang boleh menyebabkan mozek pada tomato.",mechanism:"Jangkitan sel perumah mengubah perkembangan dan pigmentasi daun."},zh:{desc:"与烟草花叶病毒不同的一种烟草花叶病毒属病毒，可导致番茄花叶病。",mechanism:"感染宿主细胞后可影响叶片发育和色素分布。"}},
 cmv:{ms:{desc:"Cucumovirus yang menjangkiti banyak tanaman; gejala boleh menyerupai virus lain.",mechanism:"Sel perumah yang dijangkiti boleh menyebabkan daun berbintik mozek dan pertumbuhan terbantut."},zh:{desc:"一种可侵染多种作物的黄瓜花叶病毒属病毒，症状可能与其他病毒病重叠。",mechanism:"宿主细胞受感染后可出现叶片斑驳、花叶和生长受阻。"}},
 zymv:{ms:{desc:"Potyvirus yang menyebabkan mozek kuning serta perubahan bentuk daun pada tanaman labu-labuan.",mechanism:"Jangkitan sel tumbuhan boleh mengganggu pertumbuhan dan perkembangan buah."},zh:{desc:"一种与葫芦科作物黄花叶、叶片畸形及果实发育异常相关的马铃薯Y病毒属病毒。",mechanism:"感染宿主细胞可影响植株生长与果实发育。"}},
 wmv:{ms:{desc:"Potyvirus yang dikaitkan dengan gejala mozek pada tembikai dan tanaman labu-labuan lain.",mechanism:"Jangkitan virus boleh mengubah pigmentasi dan perkembangan daun."},zh:{desc:"一种与西瓜及其他葫芦科作物花叶病相关的马铃薯Y病毒属病毒。",mechanism:"病毒侵染可影响叶片色素分布和发育。"}}
});
const virusMorphologyText={
 virusPotyMorph:["Long, flexible helical filaments; non-enveloped particles.","Filamen heliks panjang dan lentur; zarah tanpa selaput.","细长、柔性的螺旋丝状颗粒；无包膜。"],
 virusNanoMorph:["Small, individual, approximately isometric particles.","Zarah individu kecil, hampir isometrik.","小型、独立、近等轴病毒颗粒。"],
 virusGeminiMorph:["Characteristic paired (geminate) capsid with two incomplete icosahedral halves.","Kapsid kembar dengan dua bahagian ikosahedron yang tidak lengkap.","典型双生衣壳，由两个不完整的二十面体半部构成。"],
 virusTobamoMorph:["Rigid, straight helical rods with a central channel.","Rod heliks lurus dan tegar dengan saluran tengah.","刚性直杆状螺旋衣壳，具有中央通道。"],
 virusCucumoMorph:["Approximately spherical, icosahedral, non-enveloped particles.","Zarah ikosahedron hampir bulat, tanpa selaput.","近球形二十面体颗粒，无包膜。"]
};
for(const [id,info] of Object.entries(virusVisualInfo)){
 const m=microbes.find(x=>x.id===id),morph=virusMorphologyText[info.morph];
 m.ms=info.ms;m.trait=morph[0];
 m.refs=[...new Set([...(m.refs||[]),info.morph,...info.photos])].filter(key=>key!==m.ref);
 profileTranslations[id].ms.trait=morph[1];profileTranslations[id].zh.trait=morph[2];
}
