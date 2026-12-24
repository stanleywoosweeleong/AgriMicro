const refs={
pgpr:["Plant growth-promoting rhizobacteria in grain legumes","https://www.mdpi.com/2223-7747/9/11/1596"],
ganoderma:["Basal stem rot of oil palm: pathogen, disease and control","https://doi.org/10.1094/PDIS-02-22-0358-FE"],
tricho:["Trichoderma and fungal biocontrol: review","https://doi.org/10.1038/nrmicro.2017.69"],
myco:["FAO: Soil biodiversity","https://www.fao.org/soils-portal/soil-biodiversity/en/"],
taxonomy:["NCBI Taxonomy","https://www.ncbi.nlm.nih.gov/taxonomy"],
cabi:["CABI Crop Protection Compendium","https://www.cabi.org/crop-protection-compendium/"],
microeco:["microeco — microbial ecology analysis (GPL-3.0)","https://github.com/ChiLiubio/microeco"],
qiime:["QIIME 2 — microbiome analysis","https://github.com/qiime2"]
};
const microbes=[
["bacillus","Bacillus subtilis","Bacterium","Beneficial","rod","Soil and rhizosphere","Some strains support root growth and suppress plant pathogens.","Competition, antimicrobial metabolites and induced plant resistance.","Rice, chilli, vegetables","pgpr","枯草芽孢杆菌","Bakteria bermanfaat"],
["tricho","Trichoderma harzianum","Fungus","Beneficial","tricho","Root surfaces and soil","A species complex containing strains used as biological control agents.","Competition, fungal interactions, enzymes and plant defence priming.","Durian, vegetables, oil palm","myco","哈茨木霉","Kulat biokawalan"],
["rhizobium","Rhizobium leguminosarum","Bacterium","Beneficial","rod","Legume root nodules","Forms nitrogen-fixing symbioses with compatible legumes.","Nitrogenase converts atmospheric nitrogen to reduced nitrogen in nodules.","Pea, vetch, clover","pgpr","豆科根瘤菌","Pengikat nitrogen"],
["azospirillum","Azospirillum brasilense","Bacterium","Beneficial","curved","Grass and cereal roots","Some strains can promote root development.","Associative nitrogen fixation and modulation of plant growth signals.","Rice, maize, grasses","pgpr","巴西固氮螺菌","Bakteria rizosfera"],
["mycorrhiza","Rhizophagus irregularis","Fungus","Beneficial","myco","Root cortex","Arbuscular mycorrhizal fungus that forms symbiotic relationships with many plants.","Hyphal networks improve soil exploration and transfer nutrients, especially phosphorus, in exchange for plant carbon.","Durian, maize, legumes","myco","不规则根孢囊霉","Kulat mikoriza"],
["pseudomonas","Pseudomonas fluorescens group","Bacterium","Variable","rod","Rhizosphere","Some strains support plant health; effects depend on strain.","Siderophore production, competition and other strain-dependent traits.","Vegetables, rice","pgpr","荧光假单胞菌群","Bakteria rizosfera"],
["beauveria","Beauveria bassiana","Fungus","Beneficial","spores","Soil and insects","Certain strains are used in registered microbial insect-control products.","Entomopathogenic fungal interactions with susceptible insects.","Fruit and vegetable crops","cabi","球孢白僵菌","Kulat entomopatogen"],
["metarhizium","Metarhizium anisopliae group","Fungus","Beneficial","spores","Soil and insects","Includes strains used in biological insect control.","Fungal infection of susceptible insect hosts; performance is context-specific.","Oil palm, sugarcane","cabi","绿僵菌群","Kulat entomopatogen"],
["streptomyces","Streptomyces spp.","Bacterium","Variable","filament","Soil organic matter","Diverse filamentous bacteria with decomposers, beneficial and pathogenic members.","Breakdown of complex organic matter and diverse secondary metabolites.","Mixed crops and soils","taxonomy","链霉菌属","Bakteria berfilamen"],
["azotobacter","Azotobacter chroococcum","Bacterium","Beneficial","rod","Aerated soil","Free-living nitrogen-fixing bacterium; contribution varies with environment.","Biological nitrogen fixation when conditions permit.","Agricultural soils","pgpr","褐球固氮菌","Pengikat nitrogen bebas"],
["nitrosomonas","Nitrosomonas spp.","Bacterium","Variable","rod","Soil and water","Ammonia-oxidizing bacteria contribute to nitrification.","Oxidation of ammonia to nitrite; nitrogen losses can occur downstream.","Agricultural soils, wetlands","taxonomy","亚硝化单胞菌属","Bakteria nitrifikasi"],
["nitrospira","Nitrospira spp.","Bacterium","Variable","curved","Soil and water","Includes nitrite oxidizers; some species carry out complete ammonia oxidation.","Conversion of nitrite to nitrate, or complete nitrification in comammox lineages.","Soils and aquatic systems","taxonomy","硝化螺菌属","Bakteria nitrifikasi"],
["fusarium","Fusarium oxysporum species complex","Fungus","Variable","fusarium","Soil and plant tissues","Contains pathogenic and nonpathogenic strains; certain lineages cause vascular wilt.","Pathogenic forms colonize susceptible plant vascular tissues.","Banana, tomato, legumes","cabi","尖孢镰刀菌种复合体","Kulat tanah"],
["ganoderma","Ganoderma boninense","Fungus","Pathogen","filament","Oil palm woody tissue","Major cause of basal stem rot in Southeast Asian oil palm plantations.","White-rot fungus degrades woody root and stem tissue.","Oil palm","ganoderma","油棕灵芝菌","Penyebab reput pangkal batang"],
["phytophthora","Phytophthora palmivora","Oomycete","Pathogen","oomycete","Soil and infected plant tissue","Associated with root rot, stem cankers and fruit diseases in tropical crops.","Water-associated dispersal and colonization of susceptible tissue.","Durian, cacao, papaya","cabi","棕榈疫霉","Patogen oomiset"],
["pyricularia","Pyricularia oryzae","Fungus","Pathogen","spores","Rice foliage","Cause of rice blast; also known as Magnaporthe oryzae in literature.","Infection of susceptible rice tissues produces characteristic lesions.","Rice","cabi","稻瘟病菌","Kulat karah padi"],
["colletotrichum","Colletotrichum spp.","Fungus","Variable","fusarium","Plant and fruit tissues","Some species cause anthracnose; others occur as endophytes.","Pathogenic strains can colonize plant tissue and cause necrotic lesions.","Chilli, mango, tropical fruit","cabi","炭疽菌属","Kulat antraknos"],
["ralstonia","Ralstonia solanacearum species complex","Bacterium","Pathogen","rod","Soil and plant vascular tissue","Some members cause bacterial wilt in a wide range of crops.","Colonization of vascular tissues disrupts water transport.","Chilli, tomato, banana","cabi","青枯雷尔氏菌种复合体","Bakteria layu"]
].map(([id,name,type,role,shape,habitat,desc,mechanism,crops,ref,zh,ms])=>({id,name,type,role,shape,habitat,desc,mechanism,crops,ref,zh,ms}));
const sections=[
["home","⌂","Overview","Gambaran keseluruhan","概览"],["encyclopedia","◉","Microbe encyclopedia","Ensiklopedia mikrob","微生物百科"],["microscope","⚲","Virtual microscopy","Mikroskop maya","虚拟显微镜"],["rhizosphere","♧","Rhizosphere","Rizosfera","根际"],["cycles","↻","Nutrient cycling","Kitar nutrien","养分循环"],["biocontrol","✳","Biological control","Kawalan biologi","生物防治"],["lab","⚗","Virtual laboratory","Makmal maya","虚拟实验室"],["bioinputs","♧","Biological inputs","Input biologi","生物投入品"],["quiz","✓","Knowledge check","Kuiz pengetahuan","知识测验"],["references","▤","Research & sources","Penyelidikan & sumber","研究与来源"]];
const modules=[
["encyclopedia","◉","Explore microbial profiles","Beneficial bacteria, fungi, pathogens and oomycetes in tropical crops."],
["microscope","⚲","Virtual microscope","Inspect illustrative microbial morphology with magnification and staining views."],
["rhizosphere","♧","Root–microbe interactions","Explore how roots, soil microbes and nutrients interact."],
["cycles","↻","Nutrient cycling","Follow nitrogen, phosphorus and carbon through the soil ecosystem."],
["biocontrol","✳","Biological control","Compare competition, antibiosis, and fungal interactions."],
["lab","⚗","Laboratory tools","Calculate CFU from supplied fictional counts and microbial diversity."],["bioinputs","♧","Biofertilisers and biopesticides","Explore biological input groups, mechanisms and evaluation considerations."]
];
