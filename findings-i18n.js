/* Malay and 中文 for the study contexts, findings and limits in the evidence
   registers. Keyed on the English text, so a record with no entry still reads in
   English rather than coming out blank, and a reworded record falls back safely.
   Loaded after the data files and before app.js. */
const FINDING_I18N={
 /* ---- Findings ---- */
 "Mycelial inhibition was documented; EC₅₀ 0.000018–0.00028 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.000018–0.00028 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.000018–0.00028 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.012–0.013 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.012–0.013 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.012–0.013 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.08–0.99 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.08–0.99 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.08–0.99 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.08–0.78 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.08–0.78 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.08–0.78 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.14–0.18 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.14–0.18 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.14–0.18 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.20–0.56 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.20–0.56 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.20–0.56 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.13–0.28 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.13–0.28 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.13–0.28 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.21–1.23 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.21–1.23 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.21–1.23 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 0.58–1.50 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 0.58–1.50 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 0.58–1.50 微克/毫升。此试验不能得出果园田间结论。"],
 "Mycelial inhibition was documented; EC₅₀ 1.02–1.98 µg/mL in tested isolates. No orchard-field conclusion from this assay.":
  ["Perencatan miselium direkodkan; EC₅₀ 1.02–1.98 µg/mL pada pencilan yang diuji. Ujian ini tidak memberi kesimpulan untuk kebun.","已记录菌丝抑制；受试菌株的 EC₅₀ 为 1.02–1.98 微克/毫升。此试验不能得出果园田间结论。"],
 "Lower sensitivity than several other ingredients in the same experiment (EC₅₀ 1.74–11.13 µg/mL).":
  ["Kepekaan lebih rendah daripada beberapa perawis lain dalam eksperimen yang sama (EC₅₀ 1.74–11.13 µg/mL).","在同一试验中，敏感性低于其他几种成分（EC₅₀ 1.74–11.13 微克/毫升）。"],
 "Relatively weak inhibition in this experiment (EC₅₀ 7.96–16.52 µg/mL).":
  ["Perencatan agak lemah dalam eksperimen ini (EC₅₀ 7.96–16.52 µg/mL).","在此试验中抑制作用较弱（EC₅₀ 7.96–16.52 微克/毫升）。"],
 "24 of 40 isolates were classified resistant using the authors’ threshold.":
  ["24 daripada 40 pencilan dikelaskan rintang mengikut ambang penulis.","按作者设定的阈值，40 株菌株中有 24 株被列为抗性。"],
 "25 of 40 isolates were classified resistant using the authors’ threshold.":
  ["25 daripada 40 pencilan dikelaskan rintang mengikut ambang penulis.","按作者设定的阈值，40 株菌株中有 25 株被列为抗性。"],
 "All 40 isolates had EC₅₀ above 1,000 mg/L in vitro. This assay does not measure host-mediated protection.":
  ["Kesemua 40 pencilan mempunyai EC₅₀ melebihi 1,000 mg/L in vitro. Ujian ini tidak mengukur perlindungan melalui tanaman.","40 株菌株的离体 EC₅₀ 均超过 1,000 毫克/升。此试验不测量通过植株产生的保护作用。"],
 "Table 4 counts 33 of the 81 southern isolates and 28 of the 60 eastern isolates as sensitive to metalaxyl-M (EC₅₀ below 1 mg/L). The paper’s own results text says 38 eastern isolates were sensitive, and the two figures are not reconciled, so read the sensitive share as about four in ten. This is isolate sensitivity in the laboratory, not a treated-orchard trial.":
  ["Jadual 4 mengira 33 daripada 81 pencilan selatan dan 28 daripada 60 pencilan timur sebagai peka kepada metalaxyl-M (EC₅₀ bawah 1 mg/L). Teks keputusan makalah itu pula menyebut 38 pencilan timur yang peka, dan kedua-dua angka itu tidak diselaraskan, jadi anggap bahagian yang peka lebih kurang empat daripada sepuluh. Ini kepekaan pencilan di makmal, bukan ujian di kebun yang dirawat.","表 4 记录南部 81 株中有 33 株、东部 60 株中有 28 株对 metalaxyl-M 敏感（EC₅₀ 低于 1 mg/L）。该文结果正文却写东部有 38 株敏感，两处数字未作统一，所以敏感比例按十中四左右理解。这是实验室菌株敏感性，不是施药果园的试验。"],
 "In the southern collection 47 of 81 isolates were resistant to metalaxyl-M, with EC₅₀ above 100 mg/L, and one was moderately resistant. In the east 5 of 60 were resistant and 27 moderately resistant (EC₅₀ 1.15–89.93 mg/L). The authors report fungicide resistance emerging in both regions. A laboratory EC₅₀ is not orchard failure, but this is the strongest resistance signal in these records.":
  ["Dalam kumpulan selatan, 47 daripada 81 pencilan rintang kepada metalaxyl-M dengan EC₅₀ melebihi 100 mg/L, dan satu rintang sederhana. Di timur, 5 daripada 60 rintang dan 27 rintang sederhana (EC₅₀ 1.15–89.93 mg/L). Penulis melaporkan kerintangan fungisid yang sedang muncul di kedua-dua kawasan. EC₅₀ makmal bukan kegagalan di kebun, tetapi ini isyarat kerintangan paling kuat dalam rekod di sini.","南部 81 株菌株中有 47 株对 metalaxyl-M 表现抗性，EC₅₀ 超过 100 mg/L，另有 1 株为中度抗性。东部 60 株中有 5 株抗性、27 株中度抗性（EC₅₀ 1.15–89.93 mg/L）。作者认为两地的杀菌剂抗性正在出现。实验室 EC₅₀ 不等于果园失效，但这是本库中最强的抗性信号。"],
 "All 81 southern isolates and 51 of the 60 eastern isolates were sensitive to dimethomorph in the laboratory, including isolates that Table 4 counts as resistant (52 of 141) or moderately resistant (28 of 141) to metalaxyl-M.":
  ["Kesemua 81 pencilan selatan dan 51 daripada 60 pencilan timur peka kepada dimethomorph di makmal, termasuk pencilan yang menurut Jadual 4 rintang (52 daripada 141) atau sederhana rintang (28 daripada 141) kepada metalaxyl-M.","实验室条件下，南部全部 81 株和东部 60 株中的 51 株对 dimethomorph 敏感，其中包括表 4 中对 metalaxyl-M 为抗性（141 株中 52 株）或中度抗性（141 株中 28 株）的菌株。"],
 "Nine of 60 eastern isolates were classified moderately resistant to dimethomorph in the laboratory; this does not establish field failure.":
  ["Sembilan daripada 60 pencilan timur dikelaskan sederhana rintang kepada dimethomorph di makmal; ini tidak membuktikan kegagalan di ladang.","实验室中东部 60 株里有 9 株对 dimethomorph 为中度抗性；这并不证明田间会失效。"],
 "Metalaxyl-M alone reduced root rot in the reported field trials. In the 2006 test, plant survival at first commercial harvest was 97.9–99.4% in the two metalaxyl-M-only treatments versus 70.2% untreated (Table 5; significant difference). This is historical papaya evidence, not proof of durian orchard efficacy.":
  ["Metalaxyl-M sahaja mengurangkan reput akar dalam ujian ladang yang dilaporkan. Dalam ujian 2006, kemandirian pokok pada tuaian komersial pertama ialah 97.9–99.4% bagi dua rawatan metalaxyl-M sahaja berbanding 70.2% tanpa rawatan (Jadual 5; perbezaan bererti). Ini bukti betik terdahulu, bukan bukti keberkesanan di kebun durian.","在所报告的田间试验中，单用 metalaxyl-M 降低了根腐病。2006 年试验中，首次商业采收时两个单用处理的植株存活率为 97.9–99.4%，未处理为 70.2%（表 5，差异显著）。这是早年的木瓜证据，不能证明在榴莲果园有效。"],
 "The 2005 field trial found significantly less root rot in phosphonate-only treatments than untreated plots; final survival was 75.87–92.53% versus 23.71% untreated (Table 4). This crop-specific result does not establish a rotation or mixing program.":
  ["Ujian ladang 2005 mendapati reput akar jauh lebih rendah pada rawatan fosfonat sahaja berbanding petak tanpa rawatan; kemandirian akhir ialah 75.87–92.53% berbanding 23.71% tanpa rawatan (Jadual 4). Keputusan khusus tanaman ini tidak menetapkan program giliran atau campuran.","2005 年田间试验中，单用膦酸盐处理的根腐病显著少于未处理小区；最终存活率为 75.87–92.53%，未处理为 23.71%（表 4）。这一针对特定作物的结果不能作为轮换或混配方案的依据。"],
 "The MARDI conference abstract describes control of feeder-root rot with a granular metalaxyl formulation on mature trees, but little or no control with the liquid formulation. Historical abstract only; it identifies metalaxyl, not metalaxyl-M, and does not establish current registration or efficacy.":
  ["Abstrak persidangan MARDI memerihalkan kawalan reput akar penyerap dengan formulasi metalaxyl berbutir pada pokok matang, tetapi kawalan yang sedikit atau tiada dengan formulasi cecair. Abstrak terdahulu sahaja; ia menyebut metalaxyl, bukan metalaxyl-M, dan tidak menetapkan pendaftaran atau keberkesanan semasa.","MARDI 会议摘要称，成龄树上颗粒剂 metalaxyl 可防治吸收根腐病，液剂则效果很小或没有效果。仅为早年摘要；其所指为 metalaxyl 而非 metalaxyl-M，也不代表当前的登记或药效。"],
 "Metalaxyl reduced lesions for sensitive and moderately resistant isolates; no significant reduction was found for the resistant-isolate group (Table 3). This tissue assay is not an orchard field trial and tested metalaxyl, not metalaxyl-M.":
  ["Metalaxyl mengurangkan lesi bagi pencilan peka dan sederhana rintang; tiada pengurangan bererti bagi kumpulan pencilan rintang (Jadual 3). Ujian tisu ini bukan ujian ladang dan menguji metalaxyl, bukan metalaxyl-M.","对敏感和中度抗性菌株，metalaxyl 使病斑减少；抗性菌株组没有显著减少（表 3）。这是组织试验而非果园田间试验，所测为 metalaxyl 而非 metalaxyl-M。"],
 "Plant protection was reported even though direct growth inhibition was poor; infection-stage action matters.":
  ["Perlindungan tanaman dilaporkan walaupun perencatan pertumbuhan langsung lemah; tindakan pada peringkat jangkitan penting.","尽管对菌体生长的直接抑制较弱，仍报告了对植株的保护作用；作用发生在侵染阶段。"],

 "Disease severity was 11.87% compared with 32.96% in untreated plots; historical local experiment, not a guarantee.":
  ["Keterukan penyakit ialah 11.87% berbanding 32.96% pada petak tanpa rawatan; eksperimen tempatan terdahulu, bukan jaminan.","病情指数为 11.87%，未处理小区为 32.96%；早年的本地试验，不是保证。"],
 "Disease severity was 11.94% compared with 32.96% in untreated plots; historical local experiment, not a guarantee.":
  ["Keterukan penyakit ialah 11.94% berbanding 32.96% pada petak tanpa rawatan; eksperimen tempatan terdahulu, bukan jaminan.","病情指数为 11.94%，未处理小区为 32.96%；早年的本地试验，不是保证。"],
 "Disease severity was 17.29% compared with 32.96% in untreated plots; historical local experiment, not a guarantee.":
  ["Keterukan penyakit ialah 17.29% berbanding 32.96% pada petak tanpa rawatan; eksperimen tempatan terdahulu, bukan jaminan.","病情指数为 17.29%，未处理小区为 32.96%；早年的本地试验，不是保证。"],
 "Treatment reduced disease incidence and severity across the rice cultivars tested; yield response varied by cultivar.":
  ["Rawatan mengurangkan kejadian dan keterukan penyakit pada semua kultivar padi yang diuji; tindak balas hasil berbeza mengikut kultivar.","处理降低了所测各水稻品种的发病率和病情程度；产量反应因品种而异。"],
 "Treated sheaths showed impaired hyphal penetration and growth compared with untreated tissues.":
  ["Seludang yang dirawat menunjukkan penembusan dan pertumbuhan hifa yang terjejas berbanding tisu tanpa rawatan.","与未处理组织相比，施药叶鞘上菌丝的侵入和生长受到抑制。"],
 "The authors reported disease control in their pepper efficacy evaluation. The abstract does not give ingredient-specific field effect sizes.":
  ["Penulis melaporkan kawalan penyakit dalam penilaian keberkesanan lada benggala mereka. Abstrak tidak memberikan saiz kesan ladang khusus perawis.","作者在辣椒防效评价中报告了防病效果。摘要未给出各成分在田间的具体防效数值。"],
 "59% of isolates from sampled locations were classified resistant to mefenoxam; local sensitivity cannot be assumed.":
  ["59% pencilan dari lokasi yang disampel dikelaskan rintang kepada mefenoxam; kepekaan tempatan tidak boleh diandaikan.","采样地点的菌株中有 59% 被列为对 mefenoxam 抗性；不能据此推断当地的敏感性。"],
 "EC₅₀ 0.17 mg/L in the tested isolate.":
  ["EC₅₀ 0.17 mg/L pada pencilan yang diuji.","受试菌株的 EC₅₀ 为 0.17 毫克/升。"],
 "Severity score fell to 1 at day 45 versus 3 in the untreated plots.":
  ["Skor keterukan turun kepada 1 pada hari ke-45 berbanding 3 pada petak tanpa rawatan.","第 45 天病情级数降至 1，未处理小区为 3。"],
 "EC₅₀ 5.3 mg/L in the tested isolate.":
  ["EC₅₀ 5.3 mg/L pada pencilan yang diuji.","受试菌株的 EC₅₀ 为 5.3 毫克/升。"],
 "Moderate control was reported.":
  ["Kawalan sederhana dilaporkan.","报告为中等防效。"],
 "No effective direct mycelial inhibition was reported.":
  ["Tiada perencatan miselium langsung yang berkesan dilaporkan.","未报告对菌丝有有效的直接抑制作用。"],
 "Moderate field control was reported despite poor in vitro activity.":
  ["Kawalan ladang sederhana dilaporkan walaupun aktiviti in vitro lemah.","尽管离体活性较弱，仍报告了中等的田间防效。"],
 "Less effective than the other treatments in the trial.":
  ["Kurang berkesan berbanding rawatan lain dalam ujian itu.","在该试验中，效果不如其他处理。"],
 "Sensitive and resistant isolates were found; the study observed cross-resistance between the two DMIs.":
  ["Pencilan peka dan rintang ditemui; kajian memerhatikan kerintangan silang antara dua DMI itu.","既发现敏感菌株也发现抗性菌株；该研究观察到两种 DMI 之间存在交互抗性。"],
 "The working group lists this ingredient in reported DMI use; sensitivity varies by region, and this is not a trial result.":
  ["Kumpulan kerja menyenaraikan perawis ini dalam penggunaan DMI yang dilaporkan; kepekaan berbeza mengikut kawasan, dan ini bukan keputusan ujian.","工作组把该成分列入已报告的 DMI 使用范围；各地敏感性不同，这不是试验结果。"],
 "Injection has been investigated, but the review found evidence of poor control; no established cure for infected palms.":
  ["Suntikan telah dikaji, tetapi ulasan mendapati bukti kawalan yang lemah; tiada rawatan yang terbukti bagi pokok yang telah dijangkiti.","已有注射试验，但综述显示防效不佳；对已感染的植株没有确立的治疗方法。"],
 "Widespread resistant strains were reported in California; the guidance says mefenoxam is no longer effective there.":
  ["Strain rintang yang meluas dilaporkan di California; panduan menyatakan mefenoxam tidak lagi berkesan di sana.","加州报告抗性菌系普遍存在；该指南指出 mefenoxam 在当地已不再有效。"],
 "Listed as a disease-control option in the regional guide, not a universal efficacy or registration claim.":
  ["Disenaraikan sebagai pilihan kawalan penyakit dalam panduan serantau, bukan dakwaan keberkesanan atau pendaftaran sejagat.","在该地区指南中列为一种防治选择，并非普遍有效或已登记的声明。"],
 "Preventive activity was observed in the tested plants; field performance and current resistance are separate questions.":
  ["Aktiviti pencegahan diperhatikan pada tanaman yang diuji; prestasi ladang dan kerintangan semasa adalah soal berasingan.","在受试植株上观察到预防作用；田间表现和当前抗性情况是另外的问题。"],
 "Sulfur is listed for management; sensitive varieties and hot conditions can lead to crop injury.":
  ["Sulfur disenaraikan untuk pengurusan; varieti yang sensitif dan cuaca panas boleh menyebabkan kecederaan tanaman.","硫磺被列为防治手段；敏感品种和高温条件下可能产生药害。"],
 "Group 11 resistance is reported in the regional disease complex. This is a group-level warning, not an ingredient-specific assay.":
  ["Kerintangan Kumpulan 11 dilaporkan dalam kompleks penyakit serantau. Ini amaran peringkat kumpulan, bukan ujian khusus perawis.","该地区的病害复合群中已报告第 11 组抗性。这是针对整组的提醒，不是针对单一成分的试验。"],
 "Listed in the regional disease guide; species, crop and resistance must be verified.":
  ["Disenaraikan dalam panduan penyakit serantau; spesies, tanaman dan kerintangan mesti disahkan.","列于该地区的病害指南；物种、作物和抗性情况仍须核实。"],
 "Resistant phenotypes were found; regional frequencies differed. Laboratory resistance can undermine field control.":
  ["Fenotip rintang ditemui; kekerapan berbeza mengikut kawasan. Kerintangan makmal boleh menjejaskan kawalan di ladang.","发现了抗性表型，各地区出现频率不同。实验室抗性可能削弱田间防效。"],
 "No fludioxonil-resistant isolates were found among the tested populations in that survey.":
  ["Tiada pencilan rintang fludioxonil ditemui dalam populasi yang diuji dalam tinjauan itu.","在该调查所测群体中，未发现对 fludioxonil 有抗性的菌株。"],
 "The authors identified 29 isolates with low, medium or high fludioxonil resistance.":
  ["Penulis mengenal pasti 29 pencilan dengan kerintangan fludioxonil rendah, sederhana atau tinggi.","作者鉴定出 29 株对 fludioxonil 为低、中或高抗性的菌株。"],
 "Sensitive strains showed much stronger suppression than multiresistant strains; the assay demonstrates strain dependence rather than a field guarantee.":
  ["Strain peka menunjukkan penindasan jauh lebih kuat berbanding strain multirintang; ujian ini menunjukkan pergantungan pada strain, bukan jaminan di ladang.","敏感菌系受到的抑制远强于多重抗性菌系；该试验说明效果取决于菌系，而不是田间的保证。"],
 "Reduced sensitivity was found in isolates. A historical alternation program was effective, but is not evidence for the ingredient alone.":
  ["Kepekaan berkurang ditemui pada pencilan. Program penggiliran terdahulu berkesan, tetapi itu bukan bukti bagi perawis itu sendiri.","在菌株中发现敏感性下降。早年的轮换方案有效，但这不能作为该成分单用有效的证据。"],
 "Mean baseline EC₅₀ was 0.33 µg/mL; baseline sensitivity is not evidence of current isolate sensitivity.":
  ["Purata EC₅₀ asas ialah 0.33 µg/mL; kepekaan asas bukan bukti kepekaan pencilan semasa.","基线 EC₅₀ 平均为 0.33 微克/毫升；基线敏感性不代表当前菌株的敏感性。"],
 "Mean baseline EC₅₀ was 0.38 µg/mL; baseline sensitivity is not evidence of current isolate sensitivity.":
  ["Purata EC₅₀ asas ialah 0.38 µg/mL; kepekaan asas bukan bukti kepekaan pencilan semasa.","基线 EC₅₀ 平均为 0.38 微克/毫升；基线敏感性不代表当前菌株的敏感性。"],
 "Mean baseline EC₅₀ was 0.31 µg/mL; baseline sensitivity is not evidence of current isolate sensitivity.":
  ["Purata EC₅₀ asas ialah 0.31 µg/mL; kepekaan asas bukan bukti kepekaan pencilan semasa.","基线 EC₅₀ 平均为 0.31 微克/毫升；基线敏感性不代表当前菌株的敏感性。"],
 "Field and laboratory experiments documented increasing boscalid resistance.":
  ["Eksperimen ladang dan makmal merekodkan kerintangan boscalid yang semakin meningkat.","田间和实验室试验都记录到对 boscalid 的抗性在上升。"],
 "Among the most effective tested treatments in this study for disease suppression and yield.":
  ["Antara rawatan diuji paling berkesan dalam kajian ini bagi menekan penyakit dan hasil.","在本研究中，属于抑病和产量表现最好的处理之一。"],
 "Mycelial inhibition EC₅₀ ranged from 0.0019 to 0.0337 µg/mL; results are for rapeseed isolates.":
  ["EC₅₀ perencatan miselium antara 0.0019 hingga 0.0337 µg/mL; keputusan ini bagi pencilan sawi minyak.","菌丝抑制 EC₅₀ 为 0.0019–0.0337 微克/毫升；结果来自油菜上的菌株。"],
 "Resistance was documented in peach isolates; the results cannot establish efficacy or resistance frequency in chilli.":
  ["Kerintangan direkodkan pada pencilan pic; keputusan itu tidak boleh menetapkan keberkesanan atau kekerapan kerintangan pada cili.","在桃树菌株中记录到抗性；该结果不能用来判断辣椒上的药效或抗性比例。"],
 "The peach isolates were reported sensitive; this does not establish chilli field control.":
  ["Pencilan pic dilaporkan peka; ini tidak menetapkan kawalan di ladang cili.","桃树菌株被报告为敏感；这不能说明在辣椒田间有防效。"],
 "EC₅₀ of 0.06 µg/mL was reported for C. nymphaeae in this experiment. Do not transfer this to chilli field efficacy.":
  ["EC₅₀ 0.06 µg/mL dilaporkan bagi C. nymphaeae dalam eksperimen ini. Jangan pindahkan keputusan ini kepada keberkesanan ladang cili.","本试验中 C. nymphaeae 的 EC₅₀ 为 0.06 微克/毫升。不要把它套用到辣椒的田间药效上。"],
 "Phosphonate treatments reduced canker progression relative to the untreated trees; the trial evaluated Agri-Fos phosphonate. This is canker evidence, not a root-rot application recommendation.":
  ["Rawatan fosfonat mengurangkan perkembangan kanker berbanding pokok tanpa rawatan; ujian itu menilai fosfonat Agri-Fos. Ini bukti kanker, bukan saranan penggunaan bagi reput akar.","与未处理的树相比，膦酸盐处理减缓了溃疡的发展；试验所用为 Agri-Fos 膦酸盐。这是溃疡病的证据，不是根腐病的用药建议。"],
 "The single-active treatment reduced sheath blight in the reported comparison. The trial also tested mixtures; their effects are not attributed to individual components.":
  ["Rawatan perawis tunggal mengurangkan hawar seludang dalam perbandingan yang dilaporkan. Ujian itu turut menguji campuran; kesannya tidak boleh dikaitkan dengan komponen tunggal.","在所报告的比较中，单一成分处理减轻了纹枯病。试验也测试了混配，其效果不能归到单个成分上。"],
 "A field study found tebuconazole effective and comparable to propiconazole and hexaconazole under its conditions.":
  ["Satu kajian ladang mendapati tebuconazole berkesan dan setanding dengan propiconazole dan hexaconazole dalam keadaan kajian itu.","一项田间研究表明，在该研究条件下 tebuconazole 有效，与 propiconazole 和 hexaconazole 相当。"],
 "The study reported disease control in field trials and differing performance among tested fungicides.":
  ["Kajian melaporkan kawalan penyakit dalam ujian ladang dan prestasi berbeza antara fungisid yang diuji.","该研究报告了田间试验的防病效果，各受试杀菌剂表现不同。"],
 "The authors report earlier resistance to jinggangmycin (validamycin). Historical warning; local sensitivity is not established.":
  ["Penulis melaporkan kerintangan terdahulu kepada jinggangmycin (validamycin). Amaran terdahulu; kepekaan tempatan belum ditetapkan.","作者提到此前已出现对井冈霉素（validamycin）的抗性。属早年提醒；当地敏感性尚未确定。"],
 "Copper is a contact bactericide protectant with partial control; it does not cure established infection. Historical regional guidance, not Malaysia product approval.":
  ["Kuprum ialah bakterisid sentuh yang melindungi dengan kawalan separa; ia tidak menyembuhkan jangkitan yang sudah berlaku. Panduan serantau terdahulu, bukan kelulusan produk Malaysia.","铜制剂是触杀型保护性杀菌剂，只有部分防效，不能治愈已发生的侵染。属早年的地区指南，不代表马来西亚的产品批准。"],
 "Copper resistance has been reported. A copper combination in guidance is not evidence that its other component works alone.":
  ["Kerintangan kuprum telah dilaporkan. Campuran kuprum dalam panduan bukan bukti bahawa komponen lainnya berkesan secara bersendirian.","已有对铜的抗性报告。指南中的含铜混配不能证明其中另一成分单用也有效。"],
 "Copper is listed as a protectant with partial control; copper-tolerant populations are common.":
  ["Kuprum disenaraikan sebagai pelindung dengan kawalan separa; populasi toleran kuprum adalah lazim.","铜制剂被列为只有部分防效的保护剂；耐铜群体很常见。"],
 "Reduced copper susceptibility is reported. Do not assume protection for a particular isolate.":
  ["Kepekaan kuprum yang berkurang dilaporkan. Jangan andaikan perlindungan bagi sesuatu pencilan tertentu.","已报告对铜的敏感性下降。不要假定对某一特定菌株仍有保护作用。"],
 /* ---- Biological-control records ---- */
 "The selected rice-associated isolates inhibited R. solani in laboratory and leaf tests and reduced sheath blight in field experiments. Performance was weaker in the repeat year.":
  ["Pencilan terpilih yang berkaitan padi merencat R. solani dalam ujian makmal dan daun serta mengurangkan hawar seludang dalam eksperimen ladang. Prestasi lebih lemah pada tahun ulangan.","所选水稻相关菌株在实验室和叶片试验中抑制立枯丝核菌，并在田间试验中减轻纹枯病。重复年份的表现较弱。"],
 "Repeat-year field trial · Louisiana, USA":
  ["Ujian ladang tahun ulangan · Louisiana, Amerika Syarikat","重复年份田间试验 · 美国路易斯安那州"],
 "Antagonism and inhibition of resting-structure germination":
  ["Antagonisme dan perencatan percambahan struktur rehat","拮抗作用并抑制休眠结构萌发"],
 "Species assignments were ambiguous across genetic markers; storage-associated loss of activity was proposed. No mixture or generic Bacillus efficacy is inferred.":
  ["Penetapan spesies tidak jelas merentas penanda genetik; kehilangan aktiviti akibat penyimpanan dicadangkan. Tiada keberkesanan campuran atau Bacillus am yang disimpulkan.","不同遗传标记给出的种级归属不一致；作者推测活性在贮存中下降。不能据此推断混配或一般芽孢杆菌产品有效。"],
 "Research strains showed bacterial panicle blight suppression, but repeat-year efficacy declined.":
  ["Strain penyelidikan menunjukkan penindasan hawar tangkai bakteria, tetapi keberkesanan menurun pada tahun ulangan.","研究菌系抑制了细菌性谷枯病，但重复年份的效果下降。"],
 "Bacterial antagonism":
  ["Antagonisme bakteria","细菌拮抗"],
 "Study isolates differ genetically; field effect cannot be assigned to every commercial Bacillus product.":
  ["Pencilan kajian berbeza dari segi genetik; kesan ladang tidak boleh dikaitkan dengan setiap produk Bacillus komersial.","研究菌株在遗传上各不相同；田间效果不能套用到所有市售芽孢杆菌产品上。"],
 "Field disease severity and incidence improved with the study treatments. Soil-only treatment was least effective; in the glasshouse it did not significantly reduce disease.":
  ["Keterukan dan kejadian penyakit di ladang bertambah baik dengan rawatan kajian. Rawatan tanah sahaja paling kurang berkesan; di rumah kaca ia tidak mengurangkan penyakit dengan bererti.","研究中的处理改善了田间的病情和发病率。仅施于土壤的处理效果最差，在温室中未显著减轻病害。"],
 "Field / glasshouse · India":
  ["Ladang / rumah kaca · India","田间 / 温室 · 印度"],
 "Antagonism (mechanism not fully established in this study)":
  ["Antagonisme (mekanisme tidak sepenuhnya ditetapkan dalam kajian ini)","拮抗作用（本研究未完全阐明机理）"],
 "The accessible abstract does not identify a strain code. Treatment-dependent outcome, not a generic use recommendation.":
  ["Abstrak yang boleh diakses tidak menyatakan kod strain. Keputusan bergantung pada rawatan, bukan saranan penggunaan am.","可查到的摘要未给出菌株编号。结果取决于具体处理，不是通用的使用建议。"],
 "The powder formulation decreased disease incidence relative to the inoculated untreated rice in greenhouse testing.":
  ["Formulasi serbuk mengurangkan kejadian penyakit berbanding padi diinokulasi tanpa rawatan dalam ujian rumah hijau.","温室试验中，粉剂使发病率低于接种但未处理的水稻。"],
 "Greenhouse · Thailand · rice RD41":
  ["Rumah hijau · Thailand · padi RD41","温室 · 泰国 · 水稻 RD41"],
 "Direct antagonism (dual culture)":
  ["Antagonisme langsung (kultur berganda)","直接拮抗（对峙培养）"],
 "Controlled rice plants, not replicated field evidence; formulation and isolate identity matter.":
  ["Pokok padi terkawal, bukan bukti ladang berulang; formulasi dan identiti pencilan penting.","为受控条件下的水稻植株，不是重复的田间证据；制剂和菌株身份都很重要。"],
 "The tested isolate inhibited R. solani in culture.":
  ["Pencilan yang diuji merencat R. solani dalam kultur.","受试菌株在培养基上抑制立枯丝核菌。"],
 "In vitro · Indonesia":
  ["In vitro · Indonesia","离体试验 · 印度尼西亚"],
 "Direct inhibition of pathogen growth":
  ["Perencatan langsung pertumbuhan patogen","直接抑制病原生长"],
 "No plant or field performance follows from plate inhibition.":
  ["Perencatan pada piring tidak menunjukkan prestasi pada tanaman atau di ladang.","平板上的抑制不能说明在植株或田间的表现。"],
 "The authors reported 6.20% disease incidence for BS013-treated plants and inhibition of P. palmivora in vitro.":
  ["Penulis melaporkan kejadian penyakit 6.20% bagi tanaman dirawat BS013 dan perencatan P. palmivora in vitro.","作者报告 BS013 处理植株的发病率为 6.20%，并在离体条件下抑制棕榈疫霉。"],
 "Greenhouse · Nakhon Si Thammarat, Thailand":
  ["Rumah hijau · Nakhon Si Thammarat, Thailand","温室 · 泰国洛坤府"],
 "Growth inhibition in culture; mechanism not established in planta":
  ["Perencatan pertumbuhan dalam kultur; mekanisme belum ditetapkan dalam tanaman","培养基上的生长抑制；在植株体内的机理尚未确定"],
 "This is incidence in the study treatment, not 93.8% control. No orchard efficacy or registered product is established.":
  ["Ini kejadian dalam rawatan kajian, bukan kawalan 93.8%. Tiada keberkesanan kebun atau produk berdaftar yang ditetapkan.","这是该处理下的发病率，不是 93.8% 的防效。既不代表果园药效，也不代表有登记产品。"],
 "The study recorded a disease severity index of 0.75% in the BS006 treatment and inhibition in culture.":
  ["Kajian merekodkan indeks keterukan penyakit 0.75% dalam rawatan BS006 dan perencatan dalam kultur.","研究记录 BS006 处理的病情指数为 0.75%，并在培养基上有抑制作用。"],
 "Greenhouse · Thailand":
  ["Rumah hijau · Thailand","温室 · 泰国"],
 "Direct antagonism (in vitro)":
  ["Antagonisme langsung (in vitro)","直接拮抗（离体）"],
 "Severity index is not incidence or percent control. Genus-level identity; greenhouse results only.":
  ["Indeks keterukan bukan kejadian atau peratus kawalan. Identiti peringkat genus; keputusan rumah hijau sahaja.","病情指数不等于发病率，也不等于防效百分比。仅鉴定到属，且只有温室结果。"],
 "In culture, BS003 inhibited P. palmivora growth by 68.60% in the authors' assay.":
  ["Dalam kultur, BS003 merencat pertumbuhan P. palmivora sebanyak 68.60% dalam ujian penulis.","在作者的试验中，培养基上 BS003 对棕榈疫霉生长的抑制率为 68.60%。"],
 "In vitro · Thailand":
  ["In vitro · Thailand","离体试验 · 泰国"],
 "Direct growth inhibition":
  ["Perencatan pertumbuhan langsung","直接抑制生长"],
 "This is laboratory inhibition, not orchard disease reduction. Species identity not assigned here.":
  ["Ini perencatan makmal, bukan pengurangan penyakit di kebun. Identiti spesies tidak ditetapkan di sini.","这是实验室中的抑制，不是果园里的减病。此处未定到种。"],
 "The study reported 65.20% pathogen inhibition in culture; BS011 also persisted in soil in the greenhouse experiment.":
  ["Kajian melaporkan perencatan patogen 65.20% dalam kultur; BS011 juga kekal dalam tanah dalam eksperimen rumah hijau.","研究报告培养基上对病原的抑制率为 65.20%；温室试验中 BS011 还能在土壤中存活。"],
 "Persistence is not demonstrated disease control; this record is graded only for direct inhibition.":
  ["Kekal dalam tanah bukan bukti kawalan penyakit; rekod ini dinilai bagi perencatan langsung sahaja.","能存活不等于已证明防病；本记录只按直接抑制评级。"],
 "FA 1132 reduced severity in inoculated seedlings compared with the infected untreated group.":
  ["FA 1132 mengurangkan keterukan pada anak benih diinokulasi berbanding kumpulan dijangkiti tanpa rawatan.","与接种但未处理的一组相比，FA 1132 减轻了接种苗的病情。"],
 "Artificially infected oil palm seedlings · Malaysia":
  ["Anak benih kelapa sawit dijangkiti secara buatan · Malaysia","人工接种的油棕苗 · 马来西亚"],
 "Plant disease suppression; exact causal mechanism not established":
  ["Penindasan penyakit pada tanaman; mekanisme sebenar belum ditetapkan","对植株病害的抑制；确切作用机理尚未确定"],
 "Seedling DSI is not mature palm cure. FA 1166 and the two-isolate mixture did poorly in the same experiment.":
  ["DSI anak benih bukan penyembuhan pokok matang. FA 1166 dan campuran dua pencilan menunjukkan prestasi lemah dalam eksperimen yang sama.","苗期病情指数不等于能治好成龄树。同一试验中，FA 1166 和两菌株混配表现都不好。"],
 "FA 1166 alone did not provide effective disease suppression in the reported experiment.":
  ["FA 1166 sahaja tidak memberikan penindasan penyakit yang berkesan dalam eksperimen yang dilaporkan.","在所报告的试验中，单用 FA 1166 没有有效抑制病害。"],
 "No effective suppression demonstrated":
  ["Tiada penindasan berkesan ditunjukkan","未显示有效抑制"],
 "Another isolate of the same species performed better; do not transfer results between strains.":
  ["Pencilan lain daripada spesies yang sama menunjukkan prestasi lebih baik; jangan pindahkan keputusan antara strain.","同一物种的另一菌株表现更好；不要把结果在菌株之间套用。"],
 "The mixture was ineffective and reduced FA 1132 performance relative to the successful single-isolate treatment.":
  ["Campuran itu tidak berkesan dan menurunkan prestasi FA 1132 berbanding rawatan pencilan tunggal yang berjaya.","混配无效，而且使 FA 1132 的表现低于单用时的效果。"],
 "Mixture performance evaluated; interaction mechanism unresolved":
  ["Prestasi campuran dinilai; mekanisme interaksi belum jelas","评估了混配的表现；相互作用机理尚不清楚"],
 "Adding strains does not necessarily improve efficacy. This is not a compatibility test for other products.":
  ["Menambah strain tidak semestinya meningkatkan keberkesanan. Ini bukan ujian keserasian bagi produk lain.","多加菌株不一定更有效。这也不是其他产品的相容性试验。"],
 "The local T. virens treatment reduced disease by 57.73% in the authors' experiment.":
  ["Rawatan T. virens tempatan mengurangkan penyakit sebanyak 57.73% dalam eksperimen penulis.","在作者的试验中，本地绿木霉处理使病害减少 57.73%。"],
 "Oil palm seedling experiment · Malaysia · 2025":
  ["Eksperimen anak benih kelapa sawit · Malaysia · 2025","油棕苗试验 · 马来西亚 · 2025 年"],
 "Disease suppression in planta":
  ["Penindasan penyakit dalam tanaman","在植株体内抑制病害"],
 "Not established for plantations or mature palms; isolate code not captured in this summary.":
  ["Belum ditetapkan bagi ladang besar atau pokok matang; kod pencilan tidak direkodkan dalam ringkasan ini.","尚未在大面积种植园或成龄树上得到验证；本摘要未收录菌株编号。"],
 "The T. asperellum single-isolate arm showed 41.82% disease reduction in the reported study.":
  ["Lengan pencilan tunggal T. asperellum menunjukkan pengurangan penyakit 41.82% dalam kajian yang dilaporkan.","在所报告的研究中，棘孢木霉单菌株处理使病害减少 41.82%。"],
 "Seedlings only; do not infer that a retail formulation behaves identically.":
  ["Anak benih sahaja; jangan simpulkan bahawa formulasi di pasaran berkelakuan sama.","仅为苗期结果；不要据此推断市售制剂表现相同。"],
 "S170 was selected after screening and showed suppression of leaf and neck blast under field conditions.":
  ["S170 dipilih selepas saringan dan menunjukkan penindasan karah daun dan leher dalam keadaan ladang.","S170 经筛选选出，在田间条件下抑制了叶瘟和穗颈瘟。"],
 "Field and greenhouse rice · China":
  ["Padi ladang dan rumah hijau · China","田间与温室水稻 · 中国"],
 "Antagonism of Magnaporthe/Pyricularia in culture and leaves":
  ["Antagonisme Magnaporthe/Pyricularia dalam kultur dan daun","在培养基和叶片上拮抗稻瘟菌"],
 "One research programme, not universal efficacy in Malaysian rice.":
  ["Satu program penyelidikan, bukan keberkesanan menyeluruh pada padi Malaysia.","只是一项研究计划，不代表在马来西亚水稻上普遍有效。"],
 "S9 reduced rice blast in greenhouse and field experiments.":
  ["S9 mengurangkan karah padi dalam eksperimen rumah hijau dan ladang.","温室和田间试验中，S9 减轻了稻瘟病。"],
 "Antagonism in culture and leaf assays":
  ["Antagonisme dalam kultur dan ujian daun","在培养基和叶片试验中的拮抗作用"],
 "Exact isolate and field environment matter; no registered formulation inferred.":
  ["Pencilan tepat dan persekitaran ladang penting; tiada formulasi berdaftar disimpulkan.","具体菌株和田间环境都很关键；不代表有已登记的制剂。"],
 "The isolate reduced leaf blast in a field test. Its extract inhibited conidial germination; the authors found siderophore production unlikely to explain control.":
  ["Pencilan itu mengurangkan karah daun dalam ujian ladang. Ekstraknya merencat percambahan konidia; penulis mendapati penghasilan siderofor tidak mungkin menjelaskan kawalan itu.","该菌株在田间试验中减轻了叶瘟。其提取物抑制分生孢子萌发；作者认为铁载体的产生不足以解释防效。"],
 "Upland rice field · Philippines · 1992":
  ["Ladang padi bukit · Filipina · 1992","旱稻田 · 菲律宾 · 1992 年"],
 "Antibiotic-mediated antagonism":
  ["Antagonisme melalui antibiotik","通过抗生素实现的拮抗"],
 "Historical study; taxonomy, formulation and present availability require review.":
  ["Kajian terdahulu; taksonomi, formulasi dan ketersediaan semasa perlu disemak.","早年的研究；分类、制剂和目前是否还能买到都需要重新核实。"],
 "The researchers observed reduced blast severity, root colonisation and changes in defence-associated glucanase gene expression.":
  ["Penyelidik memerhatikan keterukan karah berkurang, kolonisasi akar dan perubahan ekspresi gen glukanase berkaitan pertahanan.","研究者观察到稻瘟病情减轻、根部定殖，以及与防御有关的葡聚糖酶基因表达变化。"],
 "Greenhouse · rice BRS.MG Caçula · Brazil":
  ["Rumah hijau · padi BRS.MG Caçula · Brazil","温室 · 水稻 BRS.MG Caçula · 巴西"],
 "Root colonisation and plant defence responses":
  ["Kolonisasi akar dan tindak balas pertahanan tanaman","根部定殖与植株防御反应"],
 "Pot experiment; no field suppression implied.":
  ["Eksperimen pasu; tiada penindasan di ladang disiratkan.","盆栽试验；不代表田间也能抑病。"],
 "Field experiments reported lesion length reductions up to 38.3% and reduced disease-associated yield loss.":
  ["Eksperimen ladang melaporkan pengurangan panjang lesi sehingga 38.3% dan pengurangan kehilangan hasil akibat penyakit.","田间试验报告病斑长度最多减少 38.3%，因病造成的产量损失也减少。"],
 "Two seasons, SS1 and KD18 rice · Vietnam":
  ["Dua musim, padi SS1 dan KD18 · Vietnam","两季，水稻 SS1 与 KD18 · 越南"],
 "Selective antagonism of X. oryzae pv. oryzae":
  ["Antagonisme terpilih terhadap X. oryzae pv. oryzae","对稻黄单胞菌水稻致病变种的选择性拮抗"],
 "Maximum study effects are not average expected performance; no product approval established.":
  ["Kesan maksimum kajian bukan prestasi purata yang dijangka; tiada kelulusan produk ditetapkan.","研究中的最好结果不是平均可预期的表现；也不代表有产品获批。"],
 "The treated group had lower wilt incidence in the experimental field; research does not establish pathogen eradication.":
  ["Kumpulan yang dirawat mempunyai kejadian layu lebih rendah di ladang eksperimen; kajian tidak menetapkan pembasmian patogen.","试验田中处理组的枯萎病发病率较低；研究并未证明能根除病原。"],
 "Experimental infested field · India":
  ["Ladang eksperimen yang dijangkiti · India","人工带菌试验田 · 印度"],
 "Antifungal activity and plant defence responses":
  ["Aktiviti antikulat dan tindak balas pertahanan tanaman","抗真菌活性与植株防御反应"],
 "TR4 is a biosecurity priority. An experimental reduction in disease cannot justify moving infected material or replanting contaminated land.":
  ["TR4 ialah keutamaan biosekuriti. Pengurangan penyakit dalam eksperimen tidak membenarkan pemindahan bahan dijangkiti atau penanaman semula tanah tercemar.","TR4 属生物安全重点防控对象。试验中病害减轻并不能作为移动带病材料或在污染土地复种的理由。"],
 "The tested combination reduced internal wilt scores relative to the study control.":
  ["Kombinasi yang diuji mengurangkan skor layu dalaman berbanding kawalan kajian.","与研究对照相比，受试组合降低了内部枯萎的评分。"],
 "Tissue-cultured banana plant experiment · India":
  ["Eksperimen pokok pisang kultur tisu · India","香蕉组培苗试验 · 印度"],
 "Antagonism and reduced internal wilt symptoms":
  ["Antagonisme dan gejala layu dalaman berkurang","拮抗作用与内部枯萎症状减轻"],
 "The mixture's effect cannot establish individual efficacy, field control, or elimination of TR4.":
  ["Kesan campuran itu tidak boleh menetapkan keberkesanan individu, kawalan ladang, atau penghapusan TR4.","混配的效果不能证明单一成分有效、田间有防效，或能清除 TR4。"],
 "Toe2 was among the isolates with inhibitory activity against TR4 in culture.":
  ["Toe2 antara pencilan yang menunjukkan aktiviti perencatan terhadap TR4 dalam kultur.","Toe2 属于在培养基上对 TR4 有抑制活性的菌株之一。"],
 "In vitro · India":
  ["In vitro · India","离体试验 · 印度"],
 "Inhibition of germination and mycelial growth":
  ["Perencatan percambahan dan pertumbuhan miselium","抑制萌发与菌丝生长"],
 "Laboratory screening alone does not establish field management or biosecurity clearance.":
  ["Saringan makmal sahaja tidak menetapkan pengurusan ladang atau kelulusan biosekuriti.","仅凭实验室筛选不能确定田间防治方案，也不等于通过生物安全审批。"],
 "PsL reduced severity in infested soil and performed better than the metalaxyl arm under the tested greenhouse conditions.":
  ["PsL mengurangkan keterukan dalam tanah dijangkiti dan menunjukkan prestasi lebih baik daripada lengan metalaxyl dalam keadaan rumah hijau yang diuji.","在带菌土壤中 PsL 减轻了病情，在所测温室条件下表现优于 metalaxyl 处理。"],
 "Sweet pepper greenhouse experiment":
  ["Eksperimen rumah hijau lada benggala","甜椒温室试验"],
 "Mycelial inhibition in culture; plant disease suppression":
  ["Perencatan miselium dalam kultur; penindasan penyakit tanaman","培养基上抑制菌丝；并抑制植株病害"],
 "This same-study result is not a comparison of all biocontrol and fungicides. No field equivalence or label claim.":
  ["Keputusan dalam kajian yang sama ini bukan perbandingan semua biokawalan dan fungisid. Tiada kesetaraan ladang atau dakwaan label.","这只是同一研究内的比较，不是所有生防菌与杀菌剂之间的比较。既不代表田间等效，也不是标签声明。"],
 "Ps reduced disease severity in the experiment and outperformed the tested metalaxyl arm under its greenhouse conditions.":
  ["Ps mengurangkan keterukan penyakit dalam eksperimen dan mengatasi lengan metalaxyl yang diuji dalam keadaan rumah hijaunya.","试验中 Ps 减轻了病情，在其温室条件下表现优于所测的 metalaxyl 处理。"],
 "In vitro antagonism; plant disease suppression":
  ["Antagonisme in vitro; penindasan penyakit tanaman","离体拮抗；并抑制植株病害"],
 "No inference to other isolates, cultivars, metalaxyl formulations or field conditions.":
  ["Tiada kesimpulan untuk pencilan lain, kultivar, formulasi metalaxyl atau keadaan ladang.","不能推及其他菌株、品种、metalaxyl 制剂或田间条件。"],
 "The isolate inhibited P. capsici in culture and reduced disease severity in pepper grown in infested soil.":
  ["Pencilan itu merencat P. capsici dalam kultur dan mengurangkan keterukan penyakit pada lada benggala yang ditanam dalam tanah dijangkiti.","该菌株在培养基上抑制辣椒疫霉，并减轻了种在带菌土壤中辣椒的病情。"],
 "In vitro antagonism; disease suppression":
  ["Antagonisme in vitro; penindasan penyakit","离体拮抗；抑制病害"],
 "The study was not a field trial; Bt insecticidal products are not interchangeable with IMC8.":
  ["Kajian itu bukan ujian ladang; produk racun serangga Bt tidak boleh digantikan dengan IMC8.","该研究不是田间试验；市售 Bt 杀虫产品不能等同于 IMC8。"],
 "The study observed late blight reductions of 40.79% and 37.67% in consecutive field trials.":
  ["Kajian memerhatikan pengurangan hawar lewat sebanyak 40.79% dan 37.67% dalam ujian ladang berturut-turut.","连续两年的田间试验中，研究观察到晚疫病分别减少 40.79% 和 37.67%。"],
 "2018 and 2019 field trials · China":
  ["Ujian ladang 2018 dan 2019 · China","2018 与 2019 年田间试验 · 中国"],
 "Surfactin detection and antagonism":
  ["Pengesanan surfaktin dan antagonisme","检出表面活性素并有拮抗作用"],
 "These are research trial effects; not a registered spray plan or proof of compatibility with arbitrary fungicides.":
  ["Ini kesan ujian penyelidikan; bukan pelan semburan berdaftar atau bukti keserasian dengan sebarang fungisid.","这些是研究试验的效果；不是已登记的喷药方案，也不能证明与任意杀菌剂相容。"],
 "30B-B6 reduced late blight severity throughout the evaluated crop season in a pilot field experiment.":
  ["30B-B6 mengurangkan keterukan hawar lewat sepanjang musim tanaman yang dinilai dalam eksperimen ladang perintis.","在一项小规模田间试验中，30B-B6 在整个受评生长季都减轻了晚疫病。"],
 "Pilot field trial · Belgium":
  ["Ujian ladang perintis · Belgium","小规模田间试验 · 比利时"],
 "Antagonism; exact field mechanism unresolved":
  ["Antagonisme; mekanisme sebenar di ladang belum jelas","拮抗作用；田间的确切机理尚不清楚"],
 "Pilot trial; not all field-tested isolates performed equally well.":
  ["Ujian perintis; bukan semua pencilan yang diuji di ladang menunjukkan prestasi sama baik.","小规模试验；并非所有田间受试菌株表现都一样好。"],
 "YF reduced disease severity indices in tissue and potted plant tests and increased defence-enzyme activity.":
  ["YF mengurangkan indeks keterukan penyakit dalam ujian tisu dan pokok dalam pasu serta meningkatkan aktiviti enzim pertahanan.","在组织试验和盆栽植株试验中，YF 降低了病情指数，并提高了防御酶活性。"],
 "Excised tissue and potted potato plants · 2025":
  ["Tisu terpisah dan pokok kentang dalam pasu · 2025","离体组织与盆栽马铃薯 · 2025 年"],
 "Antagonism, colonisation and defence-associated enzymes":
  ["Antagonisme, kolonisasi dan enzim berkaitan pertahanan","拮抗、定殖与防御相关酶"],
 "No field trial established in the paper.":
  ["Tiada ujian ladang ditetapkan dalam kertas itu.","该论文没有田间试验。"],
 "HT inhibited P. infestans in culture; YF, not HT, was selected for later plant testing.":
  ["HT merencat P. infestans dalam kultur; YF, bukan HT, dipilih untuk ujian tanaman kemudian.","HT 在培养基上抑制致病疫霉；后续植株试验选用的是 YF，不是 HT。"],
 "Laboratory · 2025":
  ["Makmal · 2025","实验室 · 2025 年"],
 "Inhibition of mycelium and sporangia germination":
  ["Perencatan miselium dan percambahan sporangia","抑制菌丝与孢子囊萌发"],
 "Do not transfer YF's plant results to HT.":
  ["Jangan pindahkan keputusan tanaman YF kepada HT.","不要把 YF 在植株上的结果套用到 HT。"],
 "The isolate reduced foliar severity in California and in three of six Alabama disease ratings.":
  ["Pencilan itu mengurangkan keterukan pada daun di California dan dalam tiga daripada enam penilaian penyakit di Alabama.","该菌株在加州降低了叶部病情，在阿拉巴马州六次病情调查中有三次降低。"],
 "Field trials · Alabama and California, USA":
  ["Ujian ladang · Alabama dan California, Amerika Syarikat","田间试验 · 美国阿拉巴马州与加利福尼亚州"],
 "Plant resistance induction (greenhouse selection; field effect variable)":
  ["Aruhan rintangan tanaman (pemilihan rumah hijau; kesan ladang berubah-ubah)","诱导植株抗性（温室筛选；田间效果不稳定）"],
 "Variation between assessments; no cure for an established systemic bacterial infection is inferred.":
  ["Perbezaan antara penilaian; tiada penyembuhan bagi jangkitan bakteria sistemik yang sudah berlaku.","各次调查之间差异较大；不能据此认为能治愈已发生的系统性细菌侵染。"],
 "89B-61 suppressed bacterial spot significantly in two Alabama field trials.":
  ["89B-61 menindas bintik bakteria dengan bererti dalam dua ujian ladang di Alabama.","在阿拉巴马州的两次田间试验中，89B-61 显著抑制了细菌性斑点病。"],
 "Two field trials · Alabama, USA":
  ["Dua ujian ladang · Alabama, Amerika Syarikat","两次田间试验 · 美国阿拉巴马州"],
 "Plant resistance induction (proposed from greenhouse work)":
  ["Aruhan rintangan tanaman (dicadangkan daripada kerja rumah hijau)","诱导植株抗性（根据温室工作提出）"],
 "Historical Xanthomonas complex identities; other strains and regions need evaluation.":
  ["Identiti kompleks Xanthomonas terdahulu; strain dan kawasan lain perlu dinilai.","所用为早年的黄单胞菌复合群分类；其他菌系和地区仍须评估。"],
 "SE34 significantly suppressed bacterial spot in the two Alabama experiments.":
  ["SE34 menindas bintik bakteria dengan bererti dalam dua eksperimen di Alabama.","在阿拉巴马州的两次试验中，SE34 显著抑制了细菌性斑点病。"],
 "Plant-associated disease suppression":
  ["Penindasan penyakit melalui tanaman","通过植株实现的病害抑制"],
 "Specific strain and disease complex; not general antimicrobial or registration evidence.":
  ["Strain dan kompleks penyakit tertentu; bukan bukti antimikrob am atau pendaftaran.","针对特定菌系和特定病害复合群；不是普遍抗菌或已登记的证据。"],
 "The tested phage mixture reduced D. solani infection in the field and greenhouse compared with untreated inoculated controls.":
  ["Campuran fag yang diuji mengurangkan jangkitan D. solani di ladang dan rumah hijau berbanding kawalan diinokulasi tanpa rawatan.","与接种但未处理的对照相比，受试噬菌体组合在田间和温室都减少了 D. solani 的侵染。"],
 "Experimental field and greenhouse · Czech Republic":
  ["Ladang eksperimen dan rumah hijau · Republik Czech","试验田与温室 · 捷克"],
 "Host-specific bacteriophage infection (experimental)":
  ["Jangkitan bakteriofaj khusus perumah (eksperimen)","寄主专一的噬菌体侵染（试验性）"],
 "Experimental mixture, host range and timing matter; no approved remedy for infected tubers is established. Clean seed and sanitation remain essential.":
  ["Campuran eksperimen, julat perumah dan masa penggunaan penting; tiada rawatan diluluskan bagi ubi yang dijangkiti. Benih bersih dan sanitasi tetap penting.","属试验性组合，寄主范围和施用时机都很关键；对已感染的薯块没有获批的处理方法。清洁种薯和卫生管理仍然是关键。"],
 "In the multi-treatment study, the C. minitans treatment reduced disease severity index by 68.5% and soil sclerotia by 95.3%.":
  ["Dalam kajian pelbagai rawatan itu, rawatan C. minitans mengurangkan indeks keterukan penyakit sebanyak 68.5% dan sklerotia tanah sebanyak 95.3%.","在该多处理研究中，C. minitans 处理使病情指数下降 68.5%，土壤菌核减少 95.3%。"],
 "Two field locations · Michigan, USA":
  ["Dua lokasi ladang · Michigan, Amerika Syarikat","两个田间地点 · 美国密歇根州"],
 "Sclerotial parasitism / inoculum suppression":
  ["Parasitisme sklerotia / penindasan inokulum","寄生菌核 / 抑制侵染源"],
 "Soil application in the study, not curative foliar efficacy; formulation and registration require review.":
  ["Penggunaan pada tanah dalam kajian, bukan keberkesanan penyembuhan pada daun; formulasi dan pendaftaran perlu disemak.","研究中为土壤施用，不是叶面治疗效果；制剂与登记情况仍须核实。"],
 "The tested treatment reduced soybean disease severity index by 43.1% and soil sclerotia by 90.6%.":
  ["Rawatan yang diuji mengurangkan indeks keterukan penyakit kacang soya sebanyak 43.1% dan sklerotia tanah sebanyak 90.6%.","受试处理使大豆病情指数下降 43.1%，土壤菌核减少 90.6%。"],
 "Soil inoculum suppression in the experiment":
  ["Penindasan inokulum tanah dalam eksperimen itu","试验中对土壤侵染源的抑制"],
 "Not equivalent to a 90.6% reduction in crop disease. Field results apply to the tested formulation.":
  ["Bukan bersamaan pengurangan penyakit tanaman sebanyak 90.6%. Keputusan ladang terpakai bagi formulasi yang diuji sahaja.","这不等于作物病害减少 90.6%。田间结果只适用于所测的那种制剂。"],
 "T-22 treatment reduced severity index by 38.5% and sclerotia in soil by 70.8%.":
  ["Rawatan T-22 mengurangkan indeks keterukan sebanyak 38.5% dan sklerotia dalam tanah sebanyak 70.8%.","T-22 处理使病情指数下降 38.5%，土壤中菌核减少 70.8%。"],
 "Strain-specific, formulation-specific. Soil inoculum and crop severity are distinct endpoints.":
  ["Khusus strain, khusus formulasi. Inokulum tanah dan keterukan tanaman ialah dua ukuran berbeza.","结果只对该菌株、该制剂成立。土壤侵染源和作物病情是两个不同的指标。"],
 "QST 713 had only a marginal effect on Sclerotinia in the reported soybean field comparison.":
  ["QST 713 hanya memberi kesan kecil terhadap Sclerotinia dalam perbandingan ladang kacang soya yang dilaporkan.","在所报告的大豆田间比较中，QST 713 对核盘菌的作用很小。"],
 "Marginal disease suppression in this study":
  ["Penindasan penyakit yang kecil dalam kajian ini","本研究中对病害的抑制很小"],
 "A limited result in soybean does not prove inactivity on other diseases; names may be reclassified over time.":
  ["Keputusan terhad pada kacang soya tidak membuktikan ketiadaan aktiviti terhadap penyakit lain; nama boleh dikelaskan semula dari semasa ke semasa.","在大豆上效果有限，并不说明对其他病害也无效；菌名也可能随分类修订而改变。"],
 "Although parasitism was observed, aerial treatment did not control disease in glasshouse or field. Sclerotia production was lower.":
  ["Walaupun parasitisme diperhatikan, rawatan pada bahagian atas tanaman tidak mengawal penyakit di rumah kaca atau ladang. Penghasilan sklerotia lebih rendah.","虽然观察到寄生现象，但地上部施用在温室和田间都没有防住病害。菌核的形成量有所减少。"],
 "Glasshouse and field aerial treatment · 1982":
  ["Rawatan bahagian atas tanaman di rumah kaca dan ladang · 1982","温室与田间地上部施用 · 1982 年"],
 "Observed hyperparasitism without aerial disease control":
  ["Hiperparasitisme diperhatikan tanpa kawalan penyakit pada bahagian atas tanaman","观察到重寄生，但地上部未控住病害"],
 "Direct mechanism observations do not guarantee disease control; distinguish soil and leaf environments.":
  ["Pemerhatian mekanisme langsung tidak menjamin kawalan penyakit; bezakan persekitaran tanah dan daun.","观察到作用机理不等于能防住病害；要区分土壤环境和叶面环境。"],
 "BB11 was among strains that reduced bacterial wilt and improved yield in the multi-location study.":
  ["BB11 antara strain yang mengurangkan layu bakteria dan meningkatkan hasil dalam kajian pelbagai lokasi itu.","在该多点研究中，BB11 属于减轻青枯病并提高产量的菌系之一。"],
 "Four locations in Jiangsu and Hebei · China":
  ["Empat lokasi di Jiangsu dan Hebei · China","江苏与河北四个地点 · 中国"],
 "Rhizosphere-associated disease suppression":
  ["Penindasan penyakit berkaitan rizosfera","与根际有关的病害抑制"],
 "Historical Ralstonia species-complex identification; no claim for all lineages or climates.":
  ["Pengenalan kompleks spesies Ralstonia terdahulu; tiada dakwaan bagi semua keturunan atau iklim.","所用为早年的青枯菌复合种鉴定；不代表适用于所有谱系或气候。"],
 "J3 provided disease suppression in multiple field trials; 73.6% reduction was reported at one of the locations.":
  ["J3 memberikan penindasan penyakit dalam beberapa ujian ladang; pengurangan 73.6% dilaporkan di salah satu lokasi.","J3 在多次田间试验中抑制了病害；其中一个地点报告减少 73.6%。"],
 "One-site result is not an across-site average; species not assigned here.":
  ["Keputusan satu lokasi bukan purata merentas lokasi; spesies tidak ditetapkan di sini.","单个地点的结果不是各地点的平均值；此处未定到种。"],
 "A formulation of NBAII-63 significantly decreased bacterial wilt incidence in the authors' field and greenhouse tests.":
  ["Satu formulasi NBAII-63 mengurangkan kejadian layu bakteria dengan bererti dalam ujian ladang dan rumah hijau penulis.","在作者的田间和温室试验中，NBAII-63 的一种制剂显著降低了青枯病发病率。"],
 "Greenhouse and field · India":
  ["Rumah hijau dan ladang · India","温室与田间 · 印度"],
 "Antagonism and root-associated growth promotion":
  ["Antagonisme dan penggalakan pertumbuhan berkaitan akar","拮抗作用与根际促生"],
 "This was a particular multi-route research protocol, not a generic application prescription.":
  ["Ini protokol penyelidikan pelbagai laluan yang tertentu, bukan preskripsi penggunaan am.","这是一套特定的多途径研究方案，不是通用的施用处方。"],
 "The tested Bacillus isolates reduced fungal growth and disease severity on inoculated strawberry tissue and seedlings. MN17 also showed toxin detoxification in assays.":
  ["Pencilan Bacillus yang diuji mengurangkan pertumbuhan kulat dan keterukan penyakit pada tisu dan anak benih strawberi yang diinokulasi. MN17 juga menunjukkan penyahtoksikan toksin dalam ujian.","受试芽孢杆菌菌株减少了接种草莓组织和幼苗上的真菌生长与病情。试验中 MN17 还表现出对毒素的降解作用。"],
 "Inoculated strawberry fruits and seedlings":
  ["Buah dan anak benih strawberi yang diinokulasi","接种的草莓果实与幼苗"],
 "Antagonism; MN17 toxin detoxification observed":
  ["Antagonisme; penyahtoksikan toksin MN17 diperhatikan","拮抗作用；观察到 MN17 对毒素的降解"],
 "Results are not separate efficacy estimates for each isolate or evidence in chilli, mango or peach.":
  ["Keputusan ini bukan anggaran keberkesanan berasingan bagi setiap pencilan, dan bukan bukti pada cili, mangga atau pic.","结果不是各菌株单独的防效估计，也不能作为辣椒、芒果或桃树上的证据。"],
 "The isolate inhibited grey mould in tomato plant and fruit experiments; researchers observed changes in fungal morphology.":
  ["Pencilan itu merencat kulapuk kelabu dalam eksperimen pokok dan buah tomato; penyelidik memerhatikan perubahan morfologi kulat.","该菌株在番茄植株和果实试验中抑制了灰霉病；研究者观察到真菌形态发生变化。"],
 "Tomato plant and postharvest fruit assays":
  ["Ujian pokok tomato dan buah lepas tuai","番茄植株与采后果实试验"],
 "Hydrolytic enzymes and volatile antifungal compounds observed":
  ["Enzim hidrolitik dan sebatian antikulat meruap diperhatikan","观察到水解酶与挥发性抗真菌物质"],
 "Not a replicated commercial field trial; experimental materials are not approved postharvest treatments.":
  ["Bukan ujian ladang komersial berulang; bahan eksperimen bukan rawatan lepas tuai yang diluluskan.","不是有重复的商业田间试验；试验材料也不是获批的采后处理剂。"],
 "Cell-free filtrate reduced incidence and severity of grey mould in inoculated fruit.":
  ["Turasan tanpa sel mengurangkan kejadian dan keterukan kulapuk kelabu pada buah yang diinokulasi.","无细胞滤液降低了接种果实上灰霉病的发病率和病情。"],
 "Postharvest tomato fruit assay":
  ["Ujian buah tomato lepas tuai","番茄采后果实试验"],
 "Filtrate inhibition and fruit defence-associated enzymes":
  ["Perencatan oleh turasan dan enzim pertahanan buah","滤液的抑制作用与果实防御相关酶"],
 "Filtrate results cannot be assigned to live bacteria or a retail formulation; food-contact approvals unverified.":
  ["Keputusan turasan tidak boleh dikaitkan dengan bakteria hidup atau formulasi di pasaran; kelulusan sentuhan makanan belum disahkan.","滤液的结果不能套用到活菌或市售制剂上；是否获准接触食品也未核实。"],
 "The investigators found reduced severity with strain-derived lipopeptides, observed leaf colonisation and detected surfactin production.":
  ["Penyelidik mendapati keterukan berkurang dengan lipopeptida daripada strain itu, memerhatikan kolonisasi daun dan mengesan penghasilan surfaktin.","研究者发现该菌系产生的脂肽使病情减轻，观察到叶面定殖，并检出表面活性素。"],
 "Greenhouse · banana cv. Williams":
  ["Rumah hijau · pisang kultivar Williams","温室 · 香蕉威廉斯品种"],
 "Lipopeptide antibiosis and leaf colonisation":
  ["Antibiosis lipopeptida dan kolonisasi daun","脂肽抗生作用与叶面定殖"],
 "This record grades the mechanistic greenhouse study, not referenced field work. Cells and metabolites are not interchangeable.":
  ["Rekod ini menilai kajian mekanisme di rumah hijau, bukan kerja ladang yang dirujuk. Sel dan metabolit tidak boleh saling menggantikan.","本记录评的是温室机理研究，不是文中引用的田间工作。菌体和代谢产物不能相互替代。"],
 /* ---- Non-target (beneficial microbe) records ---- */
 "Colombia · laboratory growth assay":
  ["Colombia · ujian pertumbuhan makmal","哥伦比亚 · 实验室生长试验"],
 "The tested single-active product was classified as compatible with growth of Bs006 in Table 3. This finding concerns the tested formulation and isolate, not bacterial survival or compatibility of other products.":
  ["Produk perawis tunggal yang diuji dikelaskan serasi dengan pertumbuhan Bs006 dalam Jadual 3. Dapatan ini mengenai formulasi dan pencilan yang diuji, bukan kemandirian bakteria atau keserasian produk lain.","表 3 把所测的单一成分产品列为与 Bs006 生长相容。该结论只针对所测制剂和菌株，不涉及细菌存活率，也不代表其他产品相容。"],
 "The researchers classified the tested single-active product as moderately compatible with Bs006 growth. Some inhibition occurred; do not assume that biological activity is preserved.":
  ["Penyelidik mengelaskan produk perawis tunggal yang diuji sebagai sederhana serasi dengan pertumbuhan Bs006. Sedikit perencatan berlaku; jangan andaikan aktiviti biologi kekal.","研究者把所测单一成分产品列为与 Bs006 生长中等相容。存在一定抑制；不要假定生防活性仍然保持。"],
 "The tested product suppressed growth of Bs006 sufficiently to be classified as incompatible. Growth inhibition is not necessarily cell death.":
  ["Produk yang diuji menekan pertumbuhan Bs006 sehingga dikelaskan tidak serasi. Perencatan pertumbuhan tidak semestinya kematian sel.","所测产品对 Bs006 生长的抑制足以被列为不相容。生长受抑制不一定等于菌体死亡。"],
 "Laboratory growth assay · purified active ingredients":
  ["Ujian pertumbuhan makmal · perawis aktif tulen","实验室生长试验 · 纯化有效成分"],
 "The tested compound strongly inhibited growth of this strain under the experimental conditions. This does not establish sensitivity of every Bacillus strain or commercial formulation.":
  ["Sebatian yang diuji merencat pertumbuhan strain ini dengan kuat dalam keadaan eksperimen. Ini tidak menetapkan kepekaan setiap strain Bacillus atau formulasi komersial.","在试验条件下，所测化合物强烈抑制该菌系生长。这并不说明所有芽孢杆菌菌系或市售制剂都同样敏感。"],
 "Laboratory growth assay · purified active ingredient":
  ["Ujian pertumbuhan makmal · perawis aktif tulen","实验室生长试验 · 纯化有效成分"],
 "No growth inhibition was reported at the specified experimental concentration. This is not a field application rate or proof of compatibility.":
  ["Tiada perencatan pertumbuhan dilaporkan pada kepekatan eksperimen yang dinyatakan. Ini bukan kadar penggunaan ladang atau bukti keserasian.","在所述试验浓度下未报告生长抑制。该浓度不是田间用量，也不能作为相容性的证据。"],
 "New Zealand · spore germination assay and glasshouse pot trial":
  ["New Zealand · ujian percambahan spora dan ujian pasu rumah kaca","新西兰 · 孢子萌发试验与温室盆栽试验"],
 "Mancozeb strongly inhibited spore germination; sensitivity was also observed in the glasshouse study. Other isolates and products may respond differently.":
  ["Mancozeb merencat percambahan spora dengan kuat; kepekaan turut diperhatikan dalam kajian rumah kaca. Pencilan dan produk lain mungkin bertindak balas berbeza.","Mancozeb 强烈抑制孢子萌发；温室研究中也观察到敏感性。其他菌株和产品的反应可能不同。"],
 "New Zealand · laboratory spore germination assay":
  ["New Zealand · ujian percambahan spora makmal","新西兰 · 实验室孢子萌发试验"],
 "The tested fungicide strongly suppressed germination of C52 spores. This does not quantify effects on field populations.":
  ["Fungisid yang diuji menekan percambahan spora C52 dengan kuat. Ini tidak mengukur kesan pada populasi di ladang.","所测杀菌剂强烈抑制 C52 孢子萌发。这并未量化对田间种群的影响。"],
 "New Zealand · laboratory and glasshouse pot trial":
  ["New Zealand · ujian makmal dan pasu rumah kaca","新西兰 · 实验室与温室盆栽试验"],
 "C52 was comparatively insensitive to the tested captan treatment in the germination experiment and relatively tolerant in the glasshouse. Do not generalize to other strains or a tank mixture.":
  ["C52 agak tidak peka kepada rawatan captan yang diuji dalam eksperimen percambahan dan agak toleran di rumah kaca. Jangan am-kan kepada strain lain atau campuran tangki.","在萌发试验中 C52 对所测 captan 处理相对不敏感，在温室中也较耐受。不要推及其他菌系或桶混使用。"],
 "Controlled in vitro potato root assay":
  ["Ujian akar kentang in vitro terkawal","受控的马铃薯根系离体试验"],
 "Spore germination and root colonization were not impaired at the studied threshold; at higher experimental exposure, external hyphal growth and spore production declined. The study threshold is not a recommended field rate.":
  ["Percambahan spora dan kolonisasi akar tidak terjejas pada ambang yang dikaji; pada pendedahan eksperimen lebih tinggi, pertumbuhan hifa luaran dan penghasilan spora menurun. Ambang kajian bukan kadar ladang yang disarankan.","在所研究的浓度下，孢子萌发和根部定殖未受影响；暴露浓度更高时，根外菌丝生长和产孢量下降。研究所用浓度不是推荐的田间用量。"],
 "Root colonization and arbuscule formation decreased in the experiment, even though germination and external hyphal development were not affected at the studied threshold.":
  ["Kolonisasi akar dan pembentukan arbuskul menurun dalam eksperimen itu, walaupun percambahan dan perkembangan hifa luaran tidak terjejas pada ambang yang dikaji.","试验中根部定殖和丛枝形成减少，尽管在所研究的浓度下萌发和根外菌丝发育未受影响。"],
 /* ---- Management notes held in English in the data files ---- */
 "Clean seed and sanitation":
  ["Benih bersih dan sanitasi","清洁种苗与卫生管理"],
 "Use certified/tested planting material, prevent cross-contamination of equipment, manage wet conditions and avoid tuber injury. Seek local diagnostic advice.":
  ["Gunakan bahan tanaman yang disahkan/diuji, elak pencemaran silang peralatan, urus keadaan basah dan elak kecederaan ubi. Dapatkan nasihat diagnostik tempatan.","使用经检测认证的种苗，防止器具交叉污染，管理积水，避免薯块受伤。请就近寻求诊断建议。"],
 "Bacteriophages · experimental":
  ["Bakteriofaj · eksperimen","噬菌体 · 试验阶段"],
 "Specific phages reduced disease in greenhouse and field research; this is a research pathway, not an available or approved farmer product.":
  ["Fag tertentu mengurangkan penyakit dalam penyelidikan rumah hijau dan ladang; ini laluan penyelidikan, bukan produk petani yang ada atau diluluskan.","特定噬菌体在温室和田间研究中减轻了病害；这是研究方向，不是农民买得到或已获批的产品。"],
 "No established chemical cure":
  ["Tiada rawatan kimia yang terbukti","没有确立的化学治疗方法"],
 "D. solani belongs to the bacterial blackleg/soft rot complex. Published research describes no effective chemical cure; avoid assuming a copper or antifungal product will work on an internally infected tuber.":
  ["D. solani tergolong dalam kompleks kaki hitam/reput lembut bakteria. Penyelidikan yang diterbitkan tidak menerangkan sebarang rawatan kimia berkesan; jangan andaikan produk kuprum atau antikulat berkesan pada ubi yang dijangkiti di dalam.","D. solani 属于细菌性黑胫病/软腐病复合群。已发表研究未提出有效的化学治疗方法；不要以为铜制剂或杀真菌剂能处理已从内部感染的薯块。"],
 "Disease prevention":
  ["Pencegahan penyakit","病害预防"],
 "Use virus-tested stock or resistant cultivars when available; check how this virus spreads, maintain hygiene and consult crop-specific vector or sanitation guidance. Fungicides cannot cure a virus-infected plant.":
  ["Gunakan bahan tanaman yang diuji virus atau kultivar rintang jika ada; semak cara virus ini merebak, jaga kebersihan dan rujuk panduan vektor atau sanitasi khusus tanaman. Fungisid tidak boleh menyembuhkan tanaman yang dijangkiti virus.","尽量使用经病毒检测的种苗或抗病品种；了解该病毒的传播途径，做好卫生管理，并查阅针对该作物的媒介昆虫或卫生指导。杀菌剂不能治愈已感染病毒的植株。"],
 "Biological control research · Trichoderma harzianum":
  ["Penyelidikan biokawalan · Trichoderma harzianum","生物防治研究 · 哈茨木霉"],
 "Rice sheath blight suppression was observed with strain- and delivery-dependent results in glasshouse and field experiments.":
  ["Penindasan hawar seludang padi diperhatikan dengan keputusan bergantung pada strain dan cara penggunaan dalam eksperimen rumah kaca dan ladang.","温室和田间试验中观察到对水稻纹枯病的抑制，效果取决于菌株和施用方式。"],
 "Biological control research · Bacillus strains":
  ["Penyelidikan biokawalan · strain Bacillus","生物防治研究 · 芽孢杆菌菌系"],
 "Rice-associated strains suppressed sheath blight in a field study, but efficacy was weaker in a repeat year. Strain identity and storage matter.":
  ["Strain berkaitan padi menindas hawar seludang dalam satu kajian ladang, tetapi keberkesanan lebih lemah pada tahun ulangan. Identiti strain dan penyimpanan penting.","一项田间研究中，水稻相关菌系抑制了纹枯病，但重复年份效果较弱。菌系身份和贮存条件都很关键。"],
 "Compatibility needs testing":
  ["Keserasian perlu diuji","相容性需要试验"],
 "A greenhouse study investigated particular Streptomyces and Bacillus strains with chemical fungicides. It does not prove that other products can be mixed or used together.":
  ["Satu kajian rumah hijau mengkaji strain Streptomyces dan Bacillus tertentu bersama fungisid kimia. Ia tidak membuktikan produk lain boleh dicampur atau digunakan bersama.","一项温室研究考察了特定链霉菌和芽孢杆菌菌系与化学杀菌剂的配合。这不能证明其他产品可以混用或同时使用。"],
 "Bacterial disease management":
  ["Pengurusan penyakit bakteria","细菌性病害管理"],
 "Use disease-free planting materials, avoid spreading contaminated water or equipment, and use crop-specific preventive guidance. Copper is partial protection, not a systemic cure.":
  ["Gunakan bahan tanaman bebas penyakit, elak menyebarkan air atau peralatan tercemar, dan ikut panduan pencegahan khusus tanaman. Kuprum ialah perlindungan separa, bukan rawatan sistemik.","使用无病种苗，避免带菌的水或器具扩散病害，并按该作物的预防指导操作。铜制剂只有部分保护作用，不是内吸性的治疗手段。"],
 "Integrated orchard management":
  ["Pengurusan kebun bersepadu","果园综合管理"],
 "Improve drainage and hygiene, manage disease inoculum and confirm which tissue is diseased. Historical field results on canker do not establish control of every form of rot.":
  ["Perbaiki saliran dan kebersihan, urus inokulum penyakit dan sahkan tisu mana yang berpenyakit. Keputusan ladang terdahulu mengenai kanker tidak menetapkan kawalan bagi setiap bentuk reput.","改善排水与园区卫生，减少侵染源，并确认到底是哪个部位发病。早年关于溃疡病的田间结果，不能说明各种腐病都能防住。"],
 "Disease-specific guidance":
  ["Panduan khusus penyakit","针对该病害的指导"],
 "Bacterial disease, not a fungal target":
  ["Penyakit bakteria, bukan sasaran kulat","细菌性病害，不是真菌靶标"],
 "No exact supported chemical rotation is curated here. Confirm the diagnosis and consult crop-specific local guidance on disease prevention, clean planting material and any approved bactericide. Do not use copper or antibiotics by default.":
  ["Tiada giliran kimia yang disokong dikumpulkan di sini. Sahkan diagnosis dan rujuk panduan tempatan khusus tanaman tentang pencegahan penyakit, bahan tanaman bersih dan sebarang bakterisid diluluskan. Jangan guna kuprum atau antibiotik secara lalai.","此处没有收录有证据支持的化学轮换方案。请先确诊，并查阅当地针对该作物的预防、清洁种苗和已批准杀细菌剂的指导。不要默认使用铜制剂或抗生素。"],
 "Non-target organism":
  ["Organisma bukan sasaran","非靶标生物"],
 "Avoid choosing a pesticide just to inhibit a beneficial or variable-role microbe. Confirm the actual disease-causing organism and the impact on beneficial microbes.":
  ["Elak memilih racun perosak semata-mata untuk merencat mikrob bermanfaat atau yang peranannya berubah-ubah. Sahkan organisma penyebab penyakit sebenar dan kesan pada mikrob bermanfaat.","不要只为了抑制有益微生物或作用因菌株而异的微生物去选农药。先确认真正的致病生物，以及对有益微生物的影响。"],
 "Integrated disease management":
  ["Pengurusan penyakit bersepadu","病害综合管理"],
 "When evidence is missing or limited, confirm the crop and diagnosis, and seek local disease management advice before applying chemicals. Use appropriate cultural measures to reduce disease pressure.":
  ["Apabila bukti tiada atau terhad, sahkan tanaman dan diagnosis, dan dapatkan nasihat pengurusan penyakit tempatan sebelum menggunakan bahan kimia. Gunakan amalan agronomi yang sesuai untuk mengurangkan tekanan penyakit.","证据缺乏或有限时，先确认作物和诊断，用药前就近寻求病害管理建议。配合适当的栽培措施降低发病压力。"],
 "Trichoderma harzianum (study isolate)":["Trichoderma harzianum (pencilan kajian)","Trichoderma harzianum（研究菌株）"],
 "Coniothyrium minitans (study isolate)":["Coniothyrium minitans (pencilan kajian)","Coniothyrium minitans（研究菌株）"],
 /* ---- Study contexts: crop and disease · place · kind of study ---- */
 "Durian fruit, stem and branch rot · Thailand · laboratory sensitivity of 141 field isolates":
  ["Reput buah, batang dan dahan durian · Thailand · kepekaan makmal 141 pencilan ladang","榴莲果、茎、枝腐病 · 泰国 · 141 株田间菌株的实验室敏感性"],
 "Durian root rot · China · in vitro mycelial growth":
  ["Reput akar durian · China · pertumbuhan miselium in vitro","榴莲根腐病 · 中国 · 离体菌丝生长试验"],
 "Durian rot · eastern/southern Thailand · 40 isolates":
  ["Reput durian · timur/selatan Thailand · 40 pencilan","榴莲腐病 · 泰国东部/南部 · 40 株菌株"],
 "Papaya root rot · North Queensland, Australia · 2005–2006 field trials":
  ["Reput akar betik · Queensland Utara, Australia · ujian ladang 2005–2006","木瓜根腐病 · 澳大利亚北昆士兰 · 2005–2006 年田间试验"],
 "Durian feeder root rot · Selangor, Malaysia · historical orchard report":
  ["Reput akar penyerap durian · Selangor, Malaysia · laporan kebun terdahulu","榴莲吸收根腐病 · 马来西亚雪兰莪 · 早年果园报告"],
 "Durian rot · Thailand · detached Monthong leaf assay":
  ["Reput durian · Thailand · ujian daun Monthong terpisah","榴莲腐病 · 泰国 · 金枕离体叶片试验"],
 "Rice blast · Japan · treated rice plants":
  ["Karah padi · Jepun · pokok padi dirawat","稻瘟病 · 日本 · 施药水稻植株"],
 "Rice blast · India · field trial":
  ["Karah padi · India · ujian ladang","稻瘟病 · 印度 · 田间试验"],
 "Rice sheath blight · Louisiana · 2003–2005 field plots":
  ["Hawar seludang padi · Louisiana · petak ladang 2003–2005","水稻纹枯病 · 美国路易斯安那州 · 2003–2005 年田间小区"],
 "Rice sheath blight · Japan · inoculated sheaths":
  ["Hawar seludang padi · Jepun · seludang diinokulasi","水稻纹枯病 · 日本 · 接种叶鞘"],
 "Pepper Phytophthora blight · crop research (2015)":
  ["Hawar Phytophthora lada benggala · penyelidikan tanaman (2015)","辣椒疫病 · 作物研究（2015）"],
 "Bell pepper · North Carolina · field isolates":
  ["Lada benggala · North Carolina · pencilan ladang","甜椒 · 美国北卡罗来纳州 · 田间菌株"],
 "Pineapple heart rot · Thailand · in vitro":
  ["Reput jantung nanas · Thailand · in vitro","菠萝心腐病 · 泰国 · 离体试验"],
 "Pineapple heart rot · Thailand · field trial":
  ["Reput jantung nanas · Thailand · ujian ladang","菠萝心腐病 · 泰国 · 田间试验"],
 "Banana black Sigatoka · isolate sensitivity":
  ["Sigatoka hitam pisang · kepekaan pencilan","香蕉黑条叶斑病 · 菌株敏感性"],
 "Banana black Sigatoka · international industry monitoring":
  ["Sigatoka hitam pisang · pemantauan industri antarabangsa","香蕉黑条叶斑病 · 国际产业监测"],
 "Oil palm basal stem rot · management review":
  ["Reput pangkal batang kelapa sawit · ulasan pengurusan","油棕基腐病 · 防治综述"],
 "Tomato late blight · California extension":
  ["Hawar lewat tomato · panduan pengembangan California","番茄晚疫病 · 加州推广资料"],
 "Tomato late blight · plant efficacy tests (2002)":
  ["Hawar lewat tomato · ujian keberkesanan pada tanaman (2002)","番茄晚疫病 · 植株防效试验（2002）"],
 "Cucumber downy mildew · plant efficacy tests (2002)":
  ["Kulapuk berbulu timun · ujian keberkesanan pada tanaman (2002)","黄瓜霜霉病 · 植株防效试验（2002）"],
 "Cucurbit powdery mildew · California extension (includes P. xanthii)":
  ["Kulapuk berdebu kukurbit · panduan pengembangan California (termasuk P. xanthii)","瓜类白粉病 · 加州推广资料（含 P. xanthii）"],
 "Cucurbit powdery mildew · California extension":
  ["Kulapuk berdebu kukurbit · panduan pengembangan California","瓜类白粉病 · 加州推广资料"],
 "Greenhouse tomato · Greece · isolate survey":
  ["Tomato rumah hijau · Greece · tinjauan pencilan","温室番茄 · 希腊 · 菌株调查"],
 "Tomato and strawberry · Greece · isolate survey":
  ["Tomato dan strawberi · Greece · tinjauan pencilan","番茄与草莓 · 希腊 · 菌株调查"],
 "Greenhouse tomato · Liaoning, China · 206 isolates":
  ["Tomato rumah hijau · Liaoning, China · 206 pencilan","温室番茄 · 中国辽宁 · 206 株菌株"],
 "Detached tomato leaves · Germany":
  ["Daun tomato terpisah · Jerman","番茄离体叶片 · 德国"],
 "Potato early blight · Wisconsin · field and isolate research":
  ["Hawar awal kentang · Wisconsin · penyelidikan ladang dan pencilan","马铃薯早疫病 · 美国威斯康星州 · 田间与菌株研究"],
 "Potato early blight · USA · baseline spore germination assay":
  ["Hawar awal kentang · Amerika Syarikat · ujian percambahan spora asas","马铃薯早疫病 · 美国 · 孢子萌发基线试验"],
 "Potato early blight · Sweden · 2014–2017 studies":
  ["Hawar awal kentang · Sweden · kajian 2014–2017","马铃薯早疫病 · 瑞典 · 2014–2017 年研究"],
 "Dry bean white mold · Ontario, Canada · four field experiments":
  ["Kulapuk putih kacang kering · Ontario, Kanada · empat eksperimen ladang","干豆菌核病 · 加拿大安大略省 · 四项田间试验"],
 "Rapeseed stem rot · Henan, China · 191 isolates":
  ["Reput batang sawi minyak · Henan, China · 191 pencilan","油菜菌核病 · 中国河南 · 191 株菌株"],
 "Peach anthracnose · China · 140 isolates (NOT chilli)":
  ["Antraknos pic · China · 140 pencilan (BUKAN cili)","桃炭疽病 · 中国 · 140 株菌株（不是辣椒）"],
 "Peach anthracnose · China · isolate survey (NOT chilli)":
  ["Antraknos pic · China · tinjauan pencilan (BUKAN cili)","桃炭疽病 · 中国 · 菌株调查（不是辣椒）"],
 "Apple anthracnose · South Korea · lab (NOT chilli)":
  ["Antraknos epal · Korea Selatan · makmal (BUKAN cili)","苹果炭疽病 · 韩国 · 实验室（不是辣椒）"],
 "Durian patch canker · Davao, Philippines · orchard experiment":
  ["Kanker tompok durian · Davao, Filipina · eksperimen kebun","榴莲斑块溃疡病 · 菲律宾达沃 · 果园试验"],
 "Rice sheath blight · India · field trial":
  ["Hawar seludang padi · India · ujian ladang","水稻纹枯病 · 印度 · 田间试验"],
 "Rice sheath blight · China · 2010–2011 field trials":
  ["Hawar seludang padi · China · ujian ladang 2010–2011","水稻纹枯病 · 中国 · 2010–2011 年田间试验"],
 "Rice sheath blight · China · study background":
  ["Hawar seludang padi · China · latar belakang kajian","水稻纹枯病 · 中国 · 研究背景"],
 "Tomato bacterial spot · California extension":
  ["Bintik bakteria tomato · panduan pengembangan California","番茄细菌性斑点病 · 加州推广资料"],
 "Tomato bacterial speck · California extension":
  ["Bintik halus bakteria tomato · panduan pengembangan California","番茄细菌性斑疹病 · 加州推广资料"]
};

/* Attach what we have. A record only gets its translated finding when its context
   is translated too, so a card never reads half in one language and half in another. */
(function(){
 const look=en=>(en&&FINDING_I18N[en])?[en,FINDING_I18N[en][0],FINDING_I18N[en][1]]:null;
 if(typeof efficacyRows!=='undefined')efficacyRows.forEach(r=>{
  if(r.findingI18n&&r.contextI18n)return;
  const c=r.contextI18n||look(r.context), f=r.findingI18n||look(r.finding);
  if(c&&f){r.contextI18n=c;r.findingI18n=f;}
 });
 if(typeof bioRows!=='undefined')bioRows.forEach(r=>{
  ['setting','mechanism','finding','limit'].forEach(k=>{
   if(!r[k+'I18n']){const v=look(r[k]);if(v)r[k+'I18n']=v;}
  });
 });
 if(typeof protectionRows!=='undefined')protectionRows.forEach(r=>{
  ['setting','finding','note'].forEach(k=>{
   if(!r[k+'I18n']){const v=look(r[k]);if(v)r[k+'I18n']=v;}
  });
 });
})();

/* Source labels, the short line under each reference. Merged into the app's own
   lookup so L() finds them. */
const SOURCE_TYPE_I18N={
 "Historical extension · not a registration check":["Pengembangan terdahulu · bukan semakan pendaftaran","早年推广资料 · 不是登记核查"],
 "Historical extension · reported taxon name":["Pengembangan terdahulu · nama takson yang dilaporkan","早年推广资料 · 所报告的分类名"],
 "Thai primary research · 15 Colletotrichum isolates":["Penyelidikan asal Thailand · 15 pencilan Colletotrichum","泰国原始研究 · 15 株炭疽菌"],
 "Thai primary research":["Penyelidikan asal Thailand","泰国原始研究"],
 "Thai pathogenicity research":["Penyelidikan kepatogenan Thailand","泰国致病性研究"],
 "Malaysian pathogenicity research":["Penyelidikan kepatogenan Malaysia","马来西亚致病性研究"],
 "Malaysian pathogenicity research · five species":["Penyelidikan kepatogenan Malaysia · lima spesies","马来西亚致病性研究 · 五个物种"],
 "International crop extension":["Pengembangan tanaman antarabangsa","国际作物推广资料"],
 "India · field trial in 2023":["India · ujian ladang pada 2023","印度 · 2023 年田间试验"],
 "India · lab and field (single ingredients and mixtures)":["India · makmal dan ladang (perawis tunggal dan campuran)","印度 · 实验室与田间（单剂与混配）"],
 "India · 2011 field trial":["India · ujian ladang 2011","印度 · 2011 年田间试验"],
 "India · 2016 field trial":["India · ujian ladang 2016","印度 · 2016 年田间试验"],
 "Diagnostic standard":["Piawaian diagnostik","诊断标准"],
 "Vietnam · field trials on young rubber":["Vietnam · ujian ladang pada getah muda","越南 · 幼龄橡胶树田间试验"],
 "Pathogen identification and disease biology":["Pengenalan patogen dan biologi penyakit","病原鉴定与病害生物学"],
 "Government disease reference":["Rujukan penyakit kerajaan","政府病害资料"],
 "China · laboratory and greenhouse experiments":["China · eksperimen makmal dan rumah hijau","中国 · 实验室与温室试验"],
 "Côte d’Ivoire · laboratory study":["Côte d’Ivoire · kajian makmal","科特迪瓦 · 实验室研究"],
 "Laboratory and harvested fruit":["Makmal dan buah yang dituai","实验室与采收果实"],
 "Laboratory and field, single isolate and combination":["Makmal dan ladang, pencilan tunggal dan kombinasi","实验室与田间，单菌株及组合"],
 "Field study":["Kajian ladang","田间研究"],
 "Postharvest study":["Kajian lepas tuai","采后研究"],
 "Laboratory and greenhouse":["Makmal dan rumah hijau","实验室与温室"],
 "Crop extension · soybean":["Pengembangan tanaman · kacang soya","作物推广资料 · 大豆"],
 "Crop extension":["Pengembangan tanaman","作物推广资料"],
 "250 field trials across a decade":["250 ujian ladang sepanjang sedekad","十年间 250 次田间试验"],
 "Taxon and disease association":["Kaitan takson dan penyakit","分类单元与病害的关联"],
 "Primary research":["Penyelidikan asal","原始研究"],
 "Georgia · multi-year field trials":["Georgia · ujian ladang pelbagai tahun","佐治亚州 · 多年田间试验"],
 "Historical laboratory and field study":["Kajian makmal dan ladang terdahulu","早年实验室与田间研究"],
 "Field research · programs, not single-ingredient attribution":["Penyelidikan ladang · program, bukan kaitan perawis tunggal","田间研究 · 针对方案，不归因于单一成分"],
 "Malaysian extension · historical name Helminthosporium maydis":["Pengembangan Malaysia · nama terdahulu Helminthosporium maydis","马来西亚推广资料 · 旧名 Helminthosporium maydis"],
 "Laboratory and plant experiments":["Eksperimen makmal dan tanaman","实验室与植株试验"],
 "Malaysian isolate research":["Penyelidikan pencilan Malaysia","马来西亚菌株研究"],
 "Malaysian nursery survey":["Tinjauan nurseri Malaysia","马来西亚苗圃调查"],
 "Taxonomy and life stages":["Taksonomi dan peringkat hidup","分类与生活史阶段"],
 "Morphology and taxonomy":["Morfologi dan taksonomi","形态与分类"],
 "Historical review · Australian brassica context":["Ulasan terdahulu · konteks brassica Australia","早年综述 · 澳大利亚十字花科背景"],
 "Crop extension · cabbage":["Pengembangan tanaman · kubis","作物推广资料 · 甘蓝"],
 "Review · pathogen biology":["Ulasan · biologi patogen","综述 · 病原生物学"],
 "Taxon reference":["Rujukan takson","分类资料"],
 "Malaysian crop extension":["Pengembangan tanaman Malaysia","马来西亚作物推广资料"],
 "Symptom reference":["Rujukan gejala","症状资料"],
 "Malaysia · official disease reference":["Malaysia · rujukan penyakit rasmi","马来西亚 · 官方病害资料"],
 "Malaysia · published occurrence records":["Malaysia · rekod kejadian yang diterbitkan","马来西亚 · 已发表的发生记录"],
 "Peach isolate survey · China":["Tinjauan pencilan pic · China","桃树菌株调查 · 中国"],
 "Lab · apple isolates":["Makmal · pencilan epal","实验室 · 苹果菌株"],
 "Classification, not efficacy":["Pengelasan, bukan keberkesanan","分类依据，不代表药效"],
 "Spectrum statement: oomycetes are not controlled":["Pernyataan spektrum: oomiset tidak dikawal","防治范围说明：不能防治卵菌"],
 "Local registration resource":["Sumber pendaftaran tempatan","本地登记资料"],
 "Same-group cross-resistance and guidance":["Kerintangan silang kumpulan sama dan panduan","同组交互抗性与指导"],
 "Cross-resistance and crop-specific guidance":["Kerintangan silang dan panduan khusus tanaman","交互抗性与作物专用指导"],
 "Australian industry extension":["Pengembangan industri Australia","澳大利亚产业推广资料"],
 "Experimental phage research":["Penyelidikan fag eksperimen","噬菌体试验研究"],
 "Greenhouse and field research · Czech Republic":["Penyelidikan rumah hijau dan ladang · Republik Czech","温室与田间研究 · 捷克"],
 "Prevention and hygiene":["Pencegahan dan kebersihan","预防与卫生管理"],
 "Field research · Davao, Philippines":["Penyelidikan ladang · Davao, Filipina","田间研究 · 菲律宾达沃"],
 "Field research · Vietnam":["Penyelidikan ladang · Vietnam","田间研究 · 越南"],
 "Australian formulation reference, not Malaysian registration":["Rujukan formulasi Australia, bukan pendaftaran Malaysia","澳大利亚制剂资料，不代表马来西亚登记"],
 "Field research · India":["Penyelidikan ladang · India","田间研究 · 印度"],
 "Laboratory and field research · India":["Penyelidikan makmal dan ladang · India","实验室与田间研究 · 印度"],
 "Field trials · China":["Ujian ladang · China","田间试验 · 中国"],
 "Greenhouse compatibility study":["Kajian keserasian rumah hijau","温室相容性研究"],
 "Glasshouse and field research":["Penyelidikan rumah kaca dan ladang","温室与田间研究"],
 "Field study, variable year-to-year response":["Kajian ladang, tindak balas berbeza setiap tahun","田间研究，年度间反应不稳定"],
 "Field trials; repeat-year decline":["Ujian ladang; penurunan pada tahun ulangan","田间试验；重复年份效果下降"],
 "Glasshouse and field":["Rumah kaca dan ladang","温室与田间"],
 "Greenhouse experiment":["Eksperimen rumah hijau","温室试验"],
 "In vitro":["In vitro","离体试验"],
 "Thailand; laboratory and greenhouse":["Thailand; makmal dan rumah hijau","泰国；实验室与温室"],
 "MPOB; seedling experiment":["MPOB; eksperimen anak benih","MPOB；苗期试验"],
 "Malaysia; in planta":["Malaysia; dalam tanaman","马来西亚；植株体内"],
 "Greenhouse and field":["Rumah hijau dan ladang","温室与田间"],
 "Philippines; field and antibiotic study":["Filipina; kajian ladang dan antibiotik","菲律宾；田间与抗生素研究"],
 "Brazil; greenhouse":["Brazil; rumah hijau","巴西；温室"],
 "Vietnam; two-season field study":["Vietnam; kajian ladang dua musim","越南；两季田间研究"],
 "India; experimental field and pot study":["India; kajian ladang eksperimen dan pasu","印度；试验田与盆栽研究"],
 "India; experimental plant and in vitro tests":["India; ujian tanaman eksperimen dan in vitro","印度；植株试验与离体试验"],
 "Greenhouse and laboratory":["Rumah hijau dan makmal","温室与实验室"],
 "China; two seasons of field trials":["China; dua musim ujian ladang","中国；两季田间试验"],
 "Belgium; pilot field and greenhouse studies":["Belgium; kajian ladang perintis dan rumah hijau","比利时；小规模田间与温室研究"],
 "Laboratory and potted plant study":["Kajian makmal dan tanaman dalam pasu","实验室与盆栽研究"],
 "USA; multi-location field trials":["Amerika Syarikat; ujian ladang pelbagai lokasi","美国；多点田间试验"],
 "Michigan; two field sites":["Michigan; dua tapak ladang","密歇根州；两个田间地点"],
 "Laboratory, glasshouse and field; limitation":["Makmal, rumah kaca dan ladang; batasan","实验室、温室与田间；附局限说明"],
 "China; four field trials":["China; empat ujian ladang","中国；四次田间试验"],
 "India; field and greenhouse":["India; ladang dan rumah hijau","印度；田间与温室"],
 "Fruit and seedling experiments":["Eksperimen buah dan anak benih","果实与幼苗试验"],
 "Plant and fruit studies":["Kajian tanaman dan buah","植株与果实研究"],
 "Postharvest fruit assay":["Ujian buah lepas tuai","采后果实试验"],
 "Greenhouse and mechanistic investigation":["Penyiasatan rumah hijau dan mekanisme","温室与机理研究"],
 "Laboratory study":["Kajian makmal","实验室研究"],
 "Laboratory and glasshouse study":["Kajian makmal dan rumah kaca","实验室与温室研究"],
 "Controlled in vitro study":["Kajian in vitro terkawal","受控离体研究"],
 "Malaysian extension · historical guidance":["Pengembangan Malaysia · panduan terdahulu","马来西亚推广资料 · 早年指导"],
 "Strain study":["Kajian strain","菌系研究"],
 "Pot study":["Kajian pasu","盆栽研究"],
 "Seedling experiment":["Eksperimen anak benih","苗期试验"],
 "Research news":["Berita penyelidikan","研究报道"],
 "Disease index":["Indeks penyakit","病害索引"],
 "Diagnostic review":["Ulasan diagnostik","诊断综述"],
 "Malaysian extension":["Panduan pengembangan Malaysia","马来西亚推广资料"],
 "Extension / photographs":["Pengembangan / gambar","推广资料 / 照片"],
 "Extension fact sheet":["Lembaran fakta pengembangan","推广资料说明页"],
 "Regional disease note":["Nota penyakit serantau","地区病害说明"],
 "Analysis learning resource":["Sumber pembelajaran analisis","分析学习资源"],
 "Malaysian extension · symptoms and photographs":["Pengembangan Malaysia · gejala dan gambar","马来西亚推广资料 · 症状与照片"],
 "Peninsular Malaysia primary research":["Penyelidikan asal Semenanjung Malaysia","马来西亚半岛原始研究"],
 "Regional primary research":["Penyelidikan asal serantau","地区原始研究"],
 "Thailand · leaf assay, not orchard efficacy":["Thailand · ujian daun, bukan keberkesanan kebun","泰国 · 叶片试验，不是果园药效"],
 "Field ecology study":["Kajian ekologi ladang","田间生态研究"],
 "Technical reference":["Rujukan teknikal","技术参考资料"],
 "Resistance guidance":["Panduan kerintangan","抗药性指导"],
 "Virus taxonomy and morphology":["Taksonomi dan morfologi virus","病毒分类与形态"],
 "Research presentation · field photographs":["Pembentangan penyelidikan · gambar ladang","研究报告 · 田间照片"],
 "Extension · symptom photographs":["Pengembangan · gambar gejala","推广资料 · 症状照片"],
 "Malaysian extension · symptom photographs":["Pengembangan Malaysia · gambar gejala","马来西亚推广资料 · 症状照片"],
 "Resistance-management guidance":["Panduan pengurusan kerintangan","抗药性治理指导"],
 "MARDI conference abstract · Selangor, Malaysia":["Abstrak persidangan MARDI · Selangor, Malaysia","MARDI 会议摘要 · 马来西亚雪兰莪"],
 "Detached-leaf trial · Thailand":["Ujian daun terpisah · Thailand","离体叶片试验 · 泰国"],
 "Government research report · field trials, Australia":["Laporan penyelidikan kerajaan · ujian ladang, Australia","政府研究报告 · 澳大利亚田间试验"],
 "Field study · Thailand":["Kajian ladang · Thailand","田间研究 · 泰国"],
 "Isolate survey · Thailand":["Tinjauan pencilan · Thailand","菌株调查 · 泰国"],
 "Laboratory sensitivity · China":["Kepekaan makmal · China","实验室敏感性 · 中国"],
 "Target biology review":["Ulasan biologi sasaran","靶标生物学综述"],
 "Plant experiment · Japan":["Eksperimen tanaman · Jepun","植株试验 · 日本"],
 "Field trial · India":["Ujian ladang · India","田间试验 · 印度"],
 "Field trials · Louisiana, USA":["Ujian ladang · Louisiana, Amerika Syarikat","田间试验 · 美国路易斯安那州"],
 "Crop efficacy research":["Penyelidikan keberkesanan pada tanaman","作物防效研究"],
 "Lab and field research · Thailand":["Penyelidikan makmal dan ladang · Thailand","实验室与田间研究 · 泰国"],
 "Sensitivity and cross-resistance":["Kepekaan dan kerintangan silang","敏感性与交互抗性"],
 "Technical use and monitoring report":["Laporan penggunaan teknikal dan pemantauan","技术使用与监测报告"],
 "Review · oil palm":["Ulasan · kelapa sawit","综述 · 油棕"],
 "International phytosanitary guidance":["Panduan fitosanitari antarabangsa","国际植物检疫指导"],
 "Extension · California":["Pengembangan · California","推广资料 · 加利福尼亚州"],
 "Plant efficacy tests":["Ujian keberkesanan pada tanaman","植株防效试验"],
 "Isolate survey · Greece":["Tinjauan pencilan · Greece","菌株调查 · 希腊"],
 "Detached leaf and plant experiments · Germany":["Eksperimen daun terpisah dan tanaman · Jerman","离体叶片与植株试验 · 德国"],
 "Isolate survey · China":["Tinjauan pencilan · China","菌株调查 · 中国"],
 "Isolate survey · USA":["Tinjauan pencilan · Amerika Syarikat","菌株调查 · 美国"],
 "Field and isolate research · Wisconsin":["Penyelidikan ladang dan pencilan · Wisconsin","田间与菌株研究 · 威斯康星州"],
 "Isolate research · USA":["Penyelidikan pencilan · Amerika Syarikat","菌株研究 · 美国"],
 "Laboratory and field studies · Sweden":["Kajian makmal dan ladang · Sweden","实验室与田间研究 · 瑞典"],
 "Four field trials · Ontario, Canada":["Empat ujian ladang · Ontario, Kanada","四次田间试验 · 加拿大安大略省"],
 "Lab and field · Henan, China":["Makmal dan ladang · Henan, China","实验室与田间 · 中国河南"],
};
if(typeof uiTranslations!=='undefined')Object.assign(uiTranslations,SOURCE_TYPE_I18N);

/* Pick the reader's language for a string that a data file holds only in English. */
function trText(en){
 const v=en&&FINDING_I18N[en];
 if(!v)return en;
 return lang==="ms"?v[0]:lang==="zh"?v[1]:en;
}
