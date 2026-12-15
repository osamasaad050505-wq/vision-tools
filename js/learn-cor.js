'use strict';
/* Cornea course — paraphrased from Wills Eye Manual 9th ed. ch.4 + AAO Cornea PPPs. Pages = PDF pages of each file. */
Object.assign(SRC,{
  bkp:{n:'AAO Bacterial Keratitis PPP (2023)',d:'AAO Cornea/External Disease Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/education/preferred-practice-pattern/bacterial-keratitis-ppp-2023'},
  dep:{n:'AAO Dry Eye Disease PPP (2026 update)',d:'AAO Cornea/External Disease Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/education/preferred-practice-pattern/dry-eye-syndrome-ppp-2023'},
  cep:{n:'AAO Corneal Ectasia PPP (2023)',d:'AAO Cornea/External Disease Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/education/preferred-practice-pattern/corneal-ectasia-ppp-2023'}
});
LIBKEYS.push('bkp','dep','cep');
const BK=(s,p)=>({k:'bkp',s,p}),DE=(s,p)=>({k:'dep',s,p}),CE=(s,p)=>({k:'cep',s,p});
const COR={id:'cor',t:'Cornea',lessons:[
{id:'c-spk',t:'SPK وRecurrent erosion وUV keratopathy وThygeson',k:'superficial punctate keratopathy recurrent erosion ebmd uv welder thygeson',src:[W('4.1',161),W('4.2',166),W('4.7',183),W('4.8',185)],
 body:`<p><b>SPK:</b> نقط بتصبغ بالفلورسين. لو الألم راح بقطرة البنج، يبقى السبب من الـ epithelium. <b>ممنوع نهائيًا</b> نكتب قطرة بنج للمريض، لأنها بتمنع الالتئام وبتعمل قرح.</p>
 <p><b>مكان الصبغة بيدّي فكرة عن السبب:</b></p><ul><li><b>فوق:</b> عدسات لاصقة، أو جسم غريب تحت الجفن (خطوط رأسية)، أو floppy eyelid، أو SLK، أو vernal.</li><li><b>في نص الفتحة:</b> dry eye، أو neurotrophic، أو UV.</li><li><b>تحت:</b> blepharitis، أو exposure، أو toxicity من القطرات (حتى الدموع الصناعي اللي فيها مواد حافظة)، أو trichiasis.</li></ul>
 <p>لابس العدسات وعنده SPK كتير: يوقف العدسة، ومضاد حيوي يغطي Pseudomonas. و<b>ممنوع الـ patch</b> لأنه ممكن يقلب قرحة.</p>
 <p><b>Recurrent erosion:</b> ألم بيصحّي المريض أو بيجي مع فتح العين الصبح، وغالبًا عنده تاريخ خدش قديم أو EBMD (map-dot-fingerprint). في الحاد: cycloplegic ومرهم مضاد حيوي، وممكن NaCl 5%. وبعد الالتئام: مرهم بالليل <b>3–6 شهور</b>. ولو بيتكرر: doxycycline، أو bandage CL، أو anterior stromal puncture (برة محور الرؤية)، أو diamond burr أو PTK (نجاح لحد 90%، وممكن hyperopic shift).</p>
 <p><b>UV keratopathy:</b> لحام أو sunlamp، والأعراض بعد <b>6–12 ساعة</b>، في العينين. SPK كثيفة في نص الفتحة. العلاج: cycloplegic ومرهم مضاد حيوي ومسكن.</p>
 <p><b>Thygeson:</b> في العينين، بيروح ويرجع. عتامات epithelial نجمية رمادية مرتفعة شوية، و<b>العين مش حمرا</b>. العلاج حسب الأعراض: دموع صناعي، أو ستيرويد خفيف بتقليل بطيء جدًا، أو cyclosporine أو lifitegrast.</p>`,
 mcq:[{q:'مريض SPK. إيه اللي ممنوع نكتبه؟',o:['دموع صناعي من غير مواد حافظة','قطرة بنج للبيت','مرهم مضاد حيوي','Cycloplegic'],a:1,src:W('4.1',162)},
  {q:'SPK في الجزء التحتاني. الأرجح:',o:['Floppy eyelid','Blepharitis أو exposure','Vernal','SLK'],a:1,src:W('4.1',163)},
  {q:'لحام جه بألم شديد في العينين بعد 8 ساعات من الشغل، وSPK كثيفة في نص الفتحة:',o:['Thygeson','UV keratopathy','HSV','Acanthamoeba'],a:1,src:W('4.7',183)},
  {q:'بعد ما الـ recurrent erosion تلتئم، المرهم بالليل لمدة:',o:['أسبوع','شهر','3–6 شهور','سنتين'],a:2,src:W('4.2',168)},
  {q:'عتامات epithelial نجمية مرتفعة في العينين، والعين مش حمرا، وبتروح وترجع:',o:['Thygeson','Adenovirus','Dry eye','EBMD'],a:0,src:W('4.8',185)}],
 fc:[['ليه ممنوع الـ patch مع لابس العدسات؟','ممكن يقلب قرحة ملتهبة بسرعة (Pseudomonas).',W('4.1',165)],['أشهر dystrophy بتعمل recurrent erosion؟','EBMD (map-dot-fingerprint).'],['عيب الـ PTK في الـ erosion؟','Hyperopic shift لو الـ ablation عميق.',W('4.2',169)]],
 tf:[['الألم اللي بيروح بقطرة البنج بيدل على سبب في الـ epithelium.',true,'',W('4.1',162)],['Thygeson بيعمل احمرار شديد.',false,'مفيش احمرار تقريبًا.',W('4.8',186)]],
 match:{title:'وصّل مكان الصبغة بالسبب',pairs:[['فوق','العدسات اللاصقة أو جسم غريب تحت الجفن'],['نص الفتحة','Dry eye أو UV'],['تحت','Blepharitis أو exposure'],['خطوط رأسية فوق','جسم غريب تحت الجفن']],src:W('4.1',163)}},

{id:'c-dry',t:'Dry eye وFilamentary keratopathy',k:'dry eye schirmer tbut cyclosporine lifitegrast punctal plug sjogren filament acetylcysteine',src:[W('4.3',169),W('4.4',174),DE('Highlights',11),DE('Table 1',19)],
 body:`<p><b>الأعراض:</b> حرقان وإحساس جسم غريب، وزغللة بتتغير، وأحيانًا دموع كتير. والأعراض غالبًا أكتر من العلامات.</p>
 <p><b>العلامات:</b> الـ tear meniscus أقل من 0.5 مم، و<b>TBUT أقل من 10 ثواني</b>، وصبغة في نص الفتحة أو تحت.</p>
 <p><b>الأنواع:</b> evaporative (MGD، والأعراض أكتر الصبح)، وaqueous deficient (أكتر آخر اليوم)، ومختلط. والـ PPP بيقول إن الـ evaporative من الـ MGD أشهر من الـ aqueous لوحده.</p>
 <p><b>أسباب مهمة:</b> Sjögren وأمراض المناعة، وندبات الملتحمة (pemphigoid وSJS)، وأدوية (antihistamines، وβ-blockers، وantidepressants، وretinoids…)، ونقص فيتامين A، وبعد LASIK والكتاراكت.</p>
 <p><b>العلاج المتدرج (Wills):</b></p><ul><li><b>Mild:</b> دموع صناعي 4 مرات (يفضّل من غير مواد حافظة).</li><li><b>Moderate:</b> دموع أكتر (من غير مواد حافظة لو أكتر من 4 مرات)، وجل بالليل، وcyclosporine (بتاخد 1–3 شهور، وممكن ستيرويد خفيف شهر في الأول)، أو lifitegrast، أو perfluorohexyloctane، أو varenicline بخاخ أنف، وبعدها punctal plugs.</li><li><b>Severe:</b> زائد moisture chamber، وacetylcysteine للخيوط، وautologous serum، و<b>scleral lens</b>، وآخر حاجة tarsorrhaphy.</li></ul>
 <p><b>الـ PPP:</b> مفيش اختبار واحد بيشخّص، والتشخيص بالفحص ومجموعة الاختبارات. والأدوية المعتمدة (loteprednol 0.25%، وlifitegrast، وcyclosporine، وvarenicline، وperfluorohexyloctane) مفيش منها واحد اتثبت إنه أحسن من التاني. وحوالي 10% من الـ aqueous deficiency وراها Sjögren، فنفحص قبل أي عملية انكسار أو كتاراكت.</p>
 ${DIFF('<b>Schirmer:</b> Wills بيفضّل الطريقة <i>بالبنج</i>: 5 مم أو أقل في 5 دقايق غير طبيعي، ومن غير بنج الطبيعي 15 مم أو أكتر. أما الـ Dry Eye PPP فبيقول إن Schirmer I <i>من غير بنج</i> أقل من 5.5 مم في 5 دقايق بيشخّص الـ aqueous deficiency، وSchirmer II (بتحفيز الأنف) أقل من 15 مم في دقيقتين غير طبيعي.')}
 <p><b>Filamentary keratopathy:</b> خيوط بتصبغ متعلقة بالقرنية. أشهر سبب الـ dry eye الشديد، وكمان SLK والـ patching والـ ptosis. العلاج: نشيل الخيوط، وacetylcysteine 10%، ونعالج السبب.</p>`,
 mcq:[{q:'TBUT غير طبيعي لو أقل من:',o:['3 ثواني','5 ثواني','10 ثواني','20 ثانية'],a:2,src:W('4.3',170)},
  {q:'حسب الـ Dry Eye PPP، أنهي دواء أثبت إنه أحسن من الباقي؟',o:['Cyclosporine','Lifitegrast','Varenicline','مفيش واحد اتثبت إنه أحسن في مقارنة مباشرة'],a:3,src:DE('Highlights',11)},
  {q:'نسبة Sjögren وسط مرضى الـ aqueous deficiency حسب الـ PPP تقريبًا:',o:['1%','10%','50%','80%'],a:1,src:DE('Highlights',11)},
  {q:'أشهر سبب للـ filamentary keratopathy:',o:['SLK','Dry eye شديد','Patching','Ptosis'],a:1,src:W('4.4',175)},
  {q:'Cyclosporine بيبان أثره بعد قد إيه؟',o:['يوم','أسبوع','1–3 شهور','سنة'],a:2,src:W('4.3',172)}],
 fc:[['إمتى الدموع الصناعي لازم تبقى من غير مواد حافظة؟','لو هتتحط أكتر من 4 مرات في اليوم.',W('4.3',174)],['Lifitegrast أعراضه؟','حرقان، وزغللة دقايق، وطعم معدني.'],['Sjögren بيزوّد خطر إيه؟','Lymphoma.',W('4.3',174)],['التشخيص في الـ PPP؟','بالفحص ومجموعة اختبارات، مفيش اختبار واحد كفاية.',DE('Highlights',11)]],
 tf:[['أعراض الـ evaporative dry eye غالبًا أكتر الصبح.',true,'',W('4.3',170)],['الـ PPP بيقول إن أعراض الجفاف بعد العمليات بتكمّل بعد 3 شهور عند حوالي تلت المرضى.',true,'',DE('Highlights',11)],['الـ dry eye الشديد مناسب لعمليات الـ LASIK.',false,'نبعّده عن LASIK وPRK وSMILE.',W('4.3',174)]],
 num:[{q:'Schirmer بالبنج: غير طبيعي لو أقل من أو يساوي كام مم في 5 دقايق (Wills)؟',a:5,tol:0,unit:'mm',src:W('4.3',172)},{q:'الـ tear meniscus الطبيعي على الأقل كام مم؟',a:0.5,tol:0,unit:'mm',src:W('4.3',170)}]},

{id:'c-exp',t:'Exposure وNeurotrophic keratopathy',k:'exposure lagophthalmos bell palsy neurotrophic cenegermin tarsorrhaphy corneal sensation',src:[W('4.5',177),W('4.6',180)],
 body:`<p><b>Exposure:</b> الجفن مش بيقفل كويس، فالقرنية بتنشف. والصبغة في التلت التحتاني أو شريط أفقي. والأعراض أكتر الصبح. الأسباب: شلل العصب السابع، والتخدير أو الغيبوبة، وتشوهات الجفن، والـ nocturnal lagophthalmos، والـ proptosis، وبعد عمليات الجفن، وfloppy eyelid.</p>
 <p><b>الفحص:</b> الجفن بيقفل إزاي، وBell phenomenon، و<b>إحساس القرنية قبل البنج</b>، لأن لو قليل يبقى الخطر أعلى.</p>
 <p><b>العلاج:</b> الوقاية أهم حاجة (أي مريض متخدر لازم يتعالج). دموع ومرهم، وtaping بالليل، وamniotic membrane. ولو فشل: tarsorrhaphy، أو gold أو platinum weight، أو إصلاح الجفن، أو orbital decompression.</p>
 <p><b>Neurotrophic keratopathy:</b> فقدان إحساس القرنية، والألم <b>أقل</b> من المتوقع. epithelial defect مش بيلتئم بحواف ملفوفة، غالبًا تحت، وممكن ينزل لـ descemetocele أو perforation.</p>
 <p><b>الأسباب:</b> HSV وVZV، وبعد العمليات (LASIK، والزرع)، وأورام العصب الخامس (acoustic neuroma)، والسكر، والعدسات المزمنة، والـ PRP، وإساءة استخدام قطرة البنج، والـ crack cocaine، وأدوية زي NSAIDs وtimolol.</p>
 <p><b>العلاج حسب الشدة:</b> دموع ومرهم وplugs، وبعدها bandage CL مع مضاد حيوي، وبعدها tarsorrhaphy أو amniotic membrane. وdoxycycline وفيتامين C بيبطّأوا الـ melt، وautologous serum. و<b>Cenegermin</b> (nerve growth factor) 6 مرات يوميًا لمدة 8 أسابيع. وscleral lens، وcorneal neurotization.</p>
 <p>لو neurotrophic ومعاه exposure، غالبًا مش هيتحسن من غير tarsorrhaphy.</p>`,
 mcq:[{q:'Epithelial defect مش بيلتئم بحواف ملفوفة وألم قليل بعد HZO:',o:['Exposure','Neurotrophic keratopathy','Acanthamoeba','Thygeson'],a:1,src:W('4.6',180)},
  {q:'إيه اللي لازم يتقاس قبل البنج في مريض exposure؟',o:['الضغط','إحساس القرنية','Schirmer','الـ TBUT'],a:1,src:W('4.5',179)},
  {q:'مدة كورس الـ cenegermin:',o:['أسبوعين','8 أسابيع','6 شهور','سنة'],a:1,src:W('4.6',183)},
  {q:'Acoustic neuroma ممكن يعمل keratopathy شديدة لأنه:',o:['بيأثر على العصب الخامس والسابع مع بعض','بيرفع الضغط','بيعمل proptosis','بيأثر على الدموع بس'],a:0,src:W('4.6',181)}],
 fc:[['Bell phenomenon؟','العين بتطلع لفوق لما الجفن يتقفل بقوة، وغيابه بيزوّد الخطر.'],['دوا بيبطّأ الـ stromal melt؟','Doxycycline (collagenase inhibitor) وفيتامين C.'],['Neurotrophic مع exposure؟','غالبًا محتاج tarsorrhaphy عشان يتحسن.',W('4.6',183)]],
 tf:[['أي مريض متخدر أو في غيبوبة معرّض لـ exposure keratopathy.',true,'',W('4.5',179)],['الألم في الـ neurotrophic بيبقى أشد من شكل القرنية.',false,'أقل من المتوقع.',W('4.6',180)]]},

{id:'c-ptr',t:'Pterygium وPinguecula وSalzmann وBand keratopathy وDelle',k:'pterygium pinguecula conjunctival autograft mitomycin salzmann band keratopathy edta delle',src:[W('4.9',187),W('4.10',191),W('4.11',193),W('4.24',258)],
 body:`<p><b>Pterygium:</b> نسيج fibrovascular على شكل جناح من الملتحمة للقرنية، غالبًا nasal عند 3 أو 9. ومن غير ترقق تحته. و<b>Stocker line</b> (حديد) قدامه بتدل إنه قديم. <b>Pinguecula:</b> صفرا وبيضا جنب الليمبس ومش بتدخل القرنية. الاتنين ليهم علاقة بالشمس والتراب.</p>
 <p><b>الـ pterygium مش نموذجي</b> (calcification، أو leukoplakia، أو مكان غريب، أو نمو سريع) محتاج تصوير أو biopsy لاستبعاد OSSN أو melanoma. و<b>pseudopterygium</b> بعد إصابة أو قرحة، وتحته ترقق.</p>
 <p><b>العلاج:</b> نظارة شمس ودموع، وستيرويد خفيف أو NSAID لو ملتهب (من غير ستيرويد طويل). والجراحة لو بيقرّب من المحور، أو بيعمل astigmatism، أو بيقيّد الحركة، أو مضايق، أو قبل الكتاراكت أو الانكسار. وbare sclera مع <b>conjunctival autograft</b> أو amniotic membrane بيقلل الرجوع، والـ MMC كمان (بس بيزوّد خطر الترقق، فغالبًا للحالات اللي رجعت).</p>
 <p><b>Salzmann:</b> عقد بيضا مرتفعة ناعمة، أكتر في الستات، مع تاريخ التهاب مزمن أو عدسات. ممكن تعمل irregular astigmatism. العلاج: superficial keratectomy أو PTK، وممكن MMC.</p>
 <p><b>Band keratopathy:</b> كالسيوم عند الـ Bowman في الفتحة، وبينه وبين الليمبس قرنية سليمة، وشكله «Swiss cheese». الأسباب: uveitis مزمن (JIA)، وphthisis، وsilicone oil، وأقل: hypercalcemia (parathyroid، والكلى، وsarcoid، وفيتامين D). العلاج: <b>EDTA chelation</b> بعد إزالة الـ epithelium (10–60 دقيقة)، وbandage CL.</p>
 <p><b>Delle:</b> ترقق بيضاوي جنب حاجة مرتفعة (pterygium، أو bleb، أو chemosis، أو بعد عملية حول) بسبب الجفاف. الفلورسين بيتجمّع. العلاج: مرهم كل 2–4 ساعات، ونعالج السبب. وبيرجع طبيعي غالبًا في أيام.</p>`,
 mcq:[{q:'أقل طريقة بتسبب رجوع الـ pterygium:',o:['Bare sclera لوحده','Bare sclera مع conjunctival autograft','ستيرويد بس','Cautery'],a:1,src:W('4.9',190)},
  {q:'Pterygium فيه leukoplakia ونمو سريع:',o:['متابعة كل سنتين','تصوير أو biopsy لاستبعاد OSSN','دموع صناعي','EDTA'],a:1,src:W('4.9',189)},
  {q:'علاج الـ band keratopathy الشديدة:',o:['Natamycin','EDTA chelation','Cyclosporine','Mitomycin بس'],a:1,src:W('4.11',195)},
  {q:'ترقق بيضاوي جنب bleb، والفلورسين بيتجمع ومفيش infiltrate:',o:['Delle','Mooren','Terrien','Furrow'],a:0,src:W('4.24',258)}],
 fc:[['Stocker line؟','خط حديد قدام الـ pterygium، علامة إنه قديم.'],['Band keratopathy من غير سبب عيني؟','نفحص الكالسيوم والفوسفات والـ PTH ووظائف الكلى.',W('4.11',195)],['الفرق بين pterygium وpseudopterygium؟','الـ pseudo بعد إصابة أو قرحة، وتحته ترقق.']],
 tf:[['الـ pinguecula بتدخل القرنية.',false,'',W('4.9',187)],['الـ MMC بيقلل رجوع الـ pterygium بس بيزوّد خطر الترقق.',true,'',W('4.9',190)]]},

{id:'c-bk',t:'Bacterial keratitis',k:'bacterial keratitis corneal ulcer fortified pseudomonas culture moxifloxacin steroids scut',src:[W('4.12',196),W('4.12 Treatment',201),BK('Highlights',11),BK('Table 3',17)],
 body:`<p><b>العلامات:</b> infiltrate أبيض في الـ stroma مع epithelial defect وترقق، ومعاه AC reaction وأحيانًا hypopyon (غالبًا sterile لو مفيش perforation).</p>
 <p><b>عوامل الخطر:</b> الـ PPP بيقول إن العدسات اللاصقة هي <b>رقم 1 في أمريكا</b> (والنوم بيها والـ ortho-k أخطر)، والـ <b>trauma</b> رقم 1 في أماكن كتير تانية من العالم.</p>
 <p><b>ميكروبات مميزة (Wills):</b> Staph: infiltrate محدد. Strep: صديدي أو crystalline. <b>Pseudomonas:</b> سريع ونخري مع العدسات. Moraxella: تحت وبطيء في الضعاف.</p>
 <p><b>العلاج (Wills):</b> كل قرحة تتعامل إنها بكتيريا لحد ما يثبت العكس، والعلاج يبقى واسع.</p><ul>
 <li><b>Low risk</b> (صغير، peripheral، من غير صبغة): fluoroquinolone كل 1–2 ساعة وهو صاحي.</li>
 <li><b>Borderline</b> (1–1.5 مم أو مع defect): fluoroquinolone كل ساعة ليل ونهار، مع loading dose.</li>
 <li><b>Vision threatening</b> (أكبر من 1.5–2 مم، أو في المحور، أو مش بيستجيب): <b>Fortified</b> tobramycin 15 mg/mL بالتبادل مع cefazolin 50 mg/mL (أو vancomycin 25 للمقاوم أو الحساسية)، يعني نقطة كل نص ساعة.</li>
 <li>Loading: نقطة كل 5 دقايق × 5، وبعدين كل 30–60 دقيقة.</li>
 <li>Cycloplegic، و<b>shield من غير patch</b>، ومفيش عدسات. Doxycycline وفيتامين C لو فيه ترقق.</li>
 <li>Neisseria وHaemophilus: علاج systemic كمان.</li></ul>
 <p><b>المتابعة:</b> يوميًا في الأول. أول علامة تحسن غالبًا الألم بيقل. والـ PPP بينبّه إن Pseudomonas والـ gram-negative ممكن يبانوا أسوأ في أول 24–48 ساعة رغم العلاج الصح. ومنحطش المضاد الحيوي تحت الجرعة الدنيا. ولو مفيش استجابة: نعيد المزارع، وممكن biopsy.</p>
 ${DIFF('<b>إمتى نعمل مزرعة؟</b> Wills بيعمل مزرعة لو الـ infiltrate أكبر من 1–2 مم، أو في المحور، أو مش بيستجيب، أو فيه شك في ميكروب غريب. أما الـ Bacterial Keratitis PPP (Table 3) فبيقول المزرعة اختيارية للصغير الطرفي من غير melting، ولازمة للكبير أو المركزي أو اللي فيه melting أو المزمن أو الشكل الغريب أو اللي بيهدد النظر أو بعد العمليات.')}
 ${DIFF('<b>الستيرويد:</b> الـ PPP بيقول ممكن نفكر فيه بعد <b>48 ساعة</b> من المضاد الحيوي، لو الميكروب معروف و/أو العدوى بتستجيب، ونتجنبه لو شك في Acanthamoeba أو Nocardia أو فطريات. وWills مش بيحدد مدة، وبيقول بعد ما الميكروب يتعرف والعدوى تتحكم والالتهاب لسه شديد، وبيحذّر من الفطريات والـ atypical mycobacteria والـ Nocardia والـ Pseudomonas.')}`,
 keys:[['Fortified tobramycin','15 mg/mL'],['Fortified cefazolin','50 mg/mL'],['Fortified vancomycin','25 mg/mL'],['Loading','كل 5 دقايق × 5']],
 mcq:[{q:'قرحة 3 مم في محور الرؤية مع لابس عدسات. البداية حسب Wills:',o:['Fluoroquinolone كل 2 ساعة وهو صاحي','Fortified tobramycin مع cefazolin بالتبادل، بعد loading','Steroid مع مضاد حيوي','Patch'],a:1,src:W('4.12',203)},
  {q:'أول علامة تحسن غالبًا:',o:['الـ infiltrate بيصغر','الألم بيقل','الـ hypopyon بيختفي','الـ defect بيقفل'],a:1,src:W('4.12',205)},
  {q:'إمتى ممكن نفكر في الستيرويد حسب الـ PPP؟',o:['من أول يوم','بعد 48 ساعة من المضاد الحيوي والعدوى بتستجيب','أبدًا','بعد شهر'],a:1,src:BK('Highlights',11)},
  {q:'حسب الـ PPP، أشهر عامل خطر في أماكن كتير برة أمريكا:',o:['العدسات','الـ trauma','السكر','الستيرويد'],a:1,src:BK('Highlights',11)},
  {q:'قرحة Pseudomonas بانت أسوأ في أول 24 ساعة رغم العلاج الصح. ده:',o:['معناه فشل أكيد','ممكن يحصل في أول 24–48 ساعة','معناه فطريات','لازم ستيرويد'],a:1,src:BK('Highlights',11)},
  {q:'Infiltrate صغير طرفي من غير melting. المزرعة حسب الـ PPP:',o:['لازمة','اختيارية','ممنوعة','biopsy بدلها'],a:1,src:BK('Table 3',17)}],
 fc:[['Moxifloxacin مقابل ciprofloxacin؟','Moxi وbesi أحسن للـ gram-positive، وgati وcipro أحسن لـ Pseudomonas وSerratia.',W('4.12',202)],['Hypopyon في bacterial keratitis غالبًا؟','Sterile لو مفيش perforation.'],['ليه ممنوع الـ patch على قرحة؟','بيزوّد العدوى، ونستخدم shield بس.'],['Neisseria محتاجة إيه زيادة؟','Ceftriaxone systemic.',W('4.12',204)]],
 tf:[['الـ hypopyon في القرحة البكتيرية دايمًا بيدل على endophthalmitis.',false,'غالبًا sterile.',W('4.12',197)],['ننزّل المضاد الحيوي تحت الجرعة الدنيا (3–4 مرات) لما يتحسن.',false,'منحطش تحت الجرعة الدنيا عشان المقاومة.',W('4.12',205)]],
 num:[{q:'تركيز الـ fortified cefazolin (mg/mL):',a:50,tol:0,unit:'mg/mL',src:W('4.12',203)},{q:'تركيز الـ fortified tobramycin (mg/mL):',a:15,tol:0,unit:'mg/mL'}],
 cases:[{t:'لابسة عدسات ونايمة بيها',stem:'بنت عندها 22 سنة بتنام بالعدسات، جت بعين حمرا وألم شديد وإفرازات من يومين. فيه infiltrate 3.5 مم مركزي مع epithelial defect، وhypopyon 1 مم.',
  steps:[{q:'أول خطوة؟',o:['ستيرويد','مزرعة وsmear، وبعدين علاج واسع فورًا','نستنى المزرعة','Patch'],a:1},
   {q:'العلاج المبدئي؟',o:['Fortified tobramycin وcefazolin بالتبادل بعد loading','Fluoroquinolone 4 مرات','Natamycin','Acyclovir'],a:0,why:'كبيرة ومركزية: vision threatening.'},
   {q:'المزرعة طلعت Pseudomonas، وبعد 48 ساعة بتتحسن والالتهاب شديد. الستيرويد؟',o:['ممنوع دايمًا','ممكن نفكر فيه بحذر ومع متابعة قريبة','لازم بجرعة عالية فورًا','بدل المضاد الحيوي'],a:1,why:'الـ PPP: بعد 48 ساعة مع ميكروب معروف واستجابة. وWills بيحذّر مع Pseudomonas، فبحذر.'}],src:[W('4.12',196),BK('Highlights',11)]}]},

{id:'c-fun',t:'Fungal وAcanthamoeba وCrystalline keratopathy',k:'fungal keratitis fusarium candida natamycin voriconazole acanthamoeba phmb chlorhexidine miltefosine crystalline',src:[W('4.13',206),W('4.14',209),W('4.15',214)],
 body:`<p><b>Fungal keratitis:</b> بعد إصابة بنبات (فرع شجرة)، أو عدسات، أو ستيرويد مزمن. أبطأ من البكتيريا.</p><ul>
 <li><b>Filamentous</b> (Fusarium وAspergillus): infiltrate حوافه feathery، وsatellite lesions، وممكن الـ epithelium يبقى سليم ومرتفع. أكتر في الجو الحر الرطب.</li>
 <li><b>Candida:</b> في عيون مريضة أصلًا، وشكلها زي البكتيريا.</li></ul>
 <p><b>العلاج:</b> <b>Natamycin 5%</b> (خصوصًا Fusarium، والوحيد المتاح تجاريًا)، وamphotericin 0.15% (Candida)، وvoriconazole 1% (لغير Fusarium). كل 1–2 ساعة. <b>ممنوع الستيرويد</b>. وممكن oral antifungal، وdebridement، وintrastromal voriconazole. والاستجابة بطيئة، والـ epithelium لما يقفل مش دايمًا علامة تحسن. والـ PK العلاجي قبل ما يوصل الليمبس، والـ lamellar ممنوع نسبيًا.</p>
 <p><b>Acanthamoeba:</b> لابسي العدسات، وغسيلها بمية الحنفية، والسباحة. ألم <b>أشد بكتير من الشكل</b>.</p><ul>
 <li>بدري: pseudodendrites وepithelial irregularity، و<b>radial keratoneuritis</b>.</li>
 <li>متأخر (3–8 أسابيع): <b>ring infiltrate</b>.</li>
 <li>أول تشخيص تفريقي HSV. وأي HSV في لابس عدسات مش بيستجيب: فكّر في Acanthamoeba.</li></ul>
 <p><b>العلاج:</b> PHMB 0.02% أو chlorhexidine 0.02% كل ساعة، مع propamidine (أو PHMB 0.08% لوحده). وmiltefosine بالفم 50 مج 3 مرات لمدة 4 أسابيع (ممنوع في الحمل). وcycloplegic وNSAIDs للألم. والستيرويد بعد حوالي 6 أسابيع من العلاج. ويستمر العلاج 3 شهور بعد ما الالتهاب يروح. والزرع بعد 6–12 شهر لو فشل.</p>
 <p><b>Crystalline keratopathy:</b> المعدية غالبًا <b>Strep viridans</b> في قرنية مزروعة على مسار غرزة مع ستيرويد مزمن (منوقفش الستيرويد فجأة، نقلّله). وأسباب تانية: Schnyder (كوليسترول)، وBietti، وcystinosis، وأمراض الدم (multiple myeloma).</p>`,
 mcq:[{q:'مزارع عنده قرحة بعد فرع شجرة، حوافها feathery ومعاها satellite lesions:',o:['Pseudomonas','Filamentous fungus','Acanthamoeba','HSV'],a:1,src:W('4.13',206)},
  {q:'العلاج الأول للـ Fusarium:',o:['Amphotericin','Natamycin 5%','Fluconazole قطرة','Chlorhexidine'],a:1,src:W('4.13',208)},
  {q:'لابس عدسات، ألم شديد جدًا وشكل القرنية بسيط وradial keratoneuritis:',o:['Acanthamoeba','Bacterial','Fungal','Thygeson'],a:0,src:W('4.14',211)},
  {q:'Ring infiltrate في الـ Acanthamoeba بيظهر بعد:',o:['يوم','3–8 أسابيع','سنة','ساعات'],a:1,src:W('4.14',211)},
  {q:'Crystalline keratopathy في قرنية مزروعة على مسار غرزة. الأرجح:',o:['Strep viridans','Candida','Schnyder','Cystinosis'],a:0,src:W('4.15',216)}],
 fc:[['ليه الـ lamellar keratoplasty ممنوعة نسبيًا في الفطريات؟','خطر رجوع العدوى عالي.',W('4.13',209)],['Miltefosine محاذيره؟','الحمل ممنوع، وتحاليل كبد وكلى قبلها.'],['HSV في لابس عدسات مش بيستجيب؟','فكّر في Acanthamoeba.']],
 tf:[['الـ epithelium لما يقفل في الفطريات دايمًا معناه تحسن.',false,'مش دايمًا.',W('4.13',209)],['الستيرويد ممنوع في الـ fungal keratitis.',true,'',W('4.13',208)],['Natamycin هو الـ antifungal الوحيد المتاح تجاريًا (في أمريكا).',true,'',W('4.13',209)]],
 cases:[{t:'لابس عدسات وقرحة مش بتخف',stem:'شاب لابس soft CL، بيغسلها بمية الحنفية، وبيعوم بيها. عنده ألم شديد من 3 أسابيع، واتعالج كـ HSV بـ acyclovir ومفيش تحسن. فيه ring infiltrate.',
  steps:[{q:'التشخيص الأرجح؟',o:['Acanthamoeba','HSV مقاوم','Pseudomonas','Thygeson'],a:0},
   {q:'التأكيد؟',o:['Scraping (Giemsa وPAS وcalcofluor) أو confocal أو biopsy','PCR لـ HSV بس','Schirmer','الضغط'],a:0},
   {q:'العلاج؟',o:['PHMB أو chlorhexidine مع propamidine، وممكن miltefosine','ستيرويد فورًا','Natamycin','Fortified vancomycin بس'],a:0}],src:[W('4.14',209)]}]},

{id:'c-hsv',t:'HSV keratitis',k:'herpes simplex dendrite geographic stromal keratitis disciform endotheliitis acyclovir valacyclovir ganciclovir',src:[W('4.16',217)],
 body:`<p><b>الأشكال:</b></p><ul>
 <li><b>Blepharoconjunctivitis:</b> vesicles على قاعدة حمرا، وfollicular conjunctivitis في عين واحدة.</li>
 <li><b>Epithelial (عدوى نشطة):</b> <b>dendrite</b> متفرع وفي آخره terminal bulbs (pathognomonic)، أو geographic ulcer. والحواف بتصبغ rose bengal، والنص بيصبغ fluorescein. وإحساس القرنية ممكن يقل.</li>
 <li><b>Stromal من غير ulceration</b> (مناعي): haze أو whitening. العلاج ستيرويد.</li>
 <li><b>Stromal necrotizing:</b> ترقق ومعاه defect، ولازم نستبعد العدوى التانية.</li>
 <li><b>Endothelial (disciform):</b> edema دايري مع KP.</li>
 <li><b>Neurotrophic ulcer</b>، و<b>uveitis</b> (ضغط عالي وpatchy TIDs).</li></ul>
 <p><b>التفريق:</b> الـ pseudodendrites في VZV مرتفعة ومن غير ulcer ومن غير bulbs. والـ Acanthamoeba مرتفعة. والـ abrasion اللي بيلتئم شكله dendritiform.</p>
 <p><b>العلاج (Wills):</b></p><ul>
 <li><b>Dendritic:</b> بالفم (acyclovir 400 خمس مرات، أو valacyclovir 500 مرتين لـ 3، أو famciclovir) 7–10 أيام، أو موضعي (ganciclovir gel 5 مرات لحد ما يلتئم، وبعدها 3 مرات أسبوع). والـ topical مايزيدش عن 14–21 يوم بسبب الـ toxicity. والستيرويد يتوقف بسرعة لو بياخده.</li>
 <li><b>Stromal من غير ulcer:</b> prednisolone 1% 6–8 مرات، مع antiviral وقائي بالفم، ونقلّل الستيرويد ببطء شديد (شهور لسنين).</li>
 <li><b>Stromal مع ulcer:</b> ستيرويد قليل، وantiviral بجرعة علاجية.</li>
 <li><b>Endothelial:</b> ستيرويد علاجي وantiviral علاجي.</li></ul>
 <p><b>نقط مهمة:</b> الستيرويد ممنوع في الـ epithelial النشط. ونتجنب الـ prostaglandins. ونظبط جرعة الـ antivirals في الكلى. والـ valacyclovir بحذر مع HIV. وdefect مش بيلتئم بعد 1–2 أسبوع: فكّر في Acanthamoeba أو bacterial أو toxicity. وبعد نوبات متكررة: acyclovir 400 مرتين يوميًا على المدى الطويل. وقبل الزرع العين لازم تبقى هادية 3–6 شهور، والوقاية سنة على الأقل بعده.</p>`,
 mcq:[{q:'Lesion متفرعة وفي آخرها terminal bulbs:',o:['HSV dendrite','VZV pseudodendrite','Acanthamoeba','Healing abrasion'],a:0,src:W('4.16',219)},
  {q:'Stromal HSV من غير ulceration. العلاج:',o:['Antiviral موضعي بس','ستيرويد علاجي مع antiviral وقائي بالفم','ستيرويد بس من غير antiviral','مضاد حيوي'],a:1,src:W('4.16',223)},
  {q:'الـ topical antiviral مايزيدش عن:',o:['3 أيام','14–21 يوم','3 شهور','مفيش حد'],a:1,src:W('4.16',226)},
  {q:'Defect بتاع HSV مش بيقفل بعد أسبوعين رغم العلاج:',o:['نزوّد الـ trifluridine','نفكّر في Acanthamoeba أو bacterial أو toxicity','ستيرويد قوي','نكمل زي ما احنا'],a:1,src:W('4.16',223)},
  {q:'قطرة ضغط نتجنبها في herpetic uveitis:',o:['Timolol','Latanoprost','Brimonidine','Dorzolamide'],a:1,src:W('4.16',224)}],
 fc:[['Disciform keratitis؟','Endothelial HSV: edema دايري مع KP.'],['Valacyclovir مقابل acyclovir؟','الـ valacyclovir bioavailability أعلى.'],['الوقاية بعد الزرع لـ HSV؟','Antiviral بالفم سنة على الأقل، وغالبًا على طول.',W('4.16',226)]],
 tf:[['الستيرويد ممنوع في الـ HSV epithelial keratitis النشطة.',true,'',W('4.16',225)],['الـ HSV stromal keratitis أساسًا عدوى نشطة.',false,'أساسًا رد فعل مناعي.',W('4.16',220)]],
 match:{title:'وصّل شكل الـ HSV بعلاجه',pairs:[['Dendrite','Antiviral (بالفم أو موضعي)'],['Stromal من غير ulcer','ستيرويد مع antiviral وقائي'],['Endothelial (disciform)','ستيرويد وantiviral علاجي'],['Neurotrophic ulcer','علاج الـ neurotrophic']],src:W('4.16',222)}},

{id:'c-hzo',t:'HZO وInterstitial keratitis',k:'herpes zoster ophthalmicus hutchinson sign valacyclovir zeds interstitial keratitis syphilis cogan',src:[W('4.17',226),W('4.18',234)],
 body:`<p><b>HZO:</b> rash مع vesicles على V1، في ناحية واحدة و<b>بيحترم الخط النص</b>. <b>Hutchinson sign</b> (طرف المناخير، nasociliary) بيزوّد احتمال إصابة العين. والقرنية ممكن تتأثر بعد الطفح بأيام أو شهور.</p>
 <p><b>في العين:</b> conjunctivitis، وpseudodendrites (mucous plaques مرتفعة)، وimmune stromal keratitis، وuveitis (ضغط)، وneurotrophic، وscleritis، ونادرًا retinitis (ARN، أو PORN في ضعاف المناعة) أو شلل أعصاب.</p>
 <p><b>العلاج:</b> antiviral بالفم <b>خلال 72 ساعة</b> (Wills: أقل من 4 أيام ومعاه lesions نشطة): acyclovir 800 خمس مرات، أو valacyclovir 1 جم 3 مرات، أو famciclovir 500 3 مرات، لمدة 7–10 أيام. وفي Wills كل مريض عنده إصابة عين بياخد antiviral بالفم. والحالات الشديدة أو ضعاف المناعة: acyclovir وريدي. وضعاف المناعة مياخدوش ستيرويد systemic.</p>
 <ul><li>Stromal keratitis وuveitis: ستيرويد موضعي يتقلل على شهور لسنين.</li><li>الضغط: aqueous suppressants، ونتجنب الـ PG.</li><li><b>ZEDS</b> (Cohen وزملاؤه، JAMA Ophthalmol 2025): valacyclovir 1 جم يوميًا لمدة سنة بعد keratitis أو iritis نشطة. الهدف الأساسي عند 12 شهر ما وصلش لدلالة إحصائية (HR 0.77، P = 0.09)، بس الفايدة بقت واضحة عند 18 شهر (HR 0.73، P = 0.03) وفي أهداف تانية. وتوصية الدراسة: سنة valacyclovir للكبار اللي مناعتهم سليمة ومش حوامل وكلاهم كويسة.</li><li>Postherpetic neuralgia: gabapentin أو pregabalin، وamitriptyline.</li><li>تطعيم الـ shingles لكل اللي عندهم 50 سنة أو أكتر.</li></ul>
 <p><b>Interstitial keratitis:</b> التهاب في الـ stroma من غير ulcer، وغالبًا معاه أوعية. وفي المزمن <b>ghost vessels</b>. الأسباب: أشهرها <b>HSV</b>، وبعده VZV، و<b>syphilis الخلقي</b> (في العينين في 80%)، والمكتسب، والـ TB (sectoral في عين واحدة)، وأقل: Lyme وEBV وleprosy و<b>Cogan</b> (IK مع دوخة وطنين وفقدان سمع). الفحص: FTA-ABS وRPR، وQuantiFERON، وغيرهم. والعلاج: ستيرويد وcycloplegic، ونعالج السبب.</p>`,
 mcq:[{q:'Hutchinson sign معناها:',o:['إصابة طرف المناخير، فاحتمال إصابة العين أعلى','الطفح في الناحيتين','إصابة V2','Retinitis'],a:0,src:W('4.17',226)},
  {q:'نتيجة ZEDS:',why:'عند 12 شهر الفرق ما كانش له دلالة إحصائية (P = 0.09)، وعند 18 شهر بقى واضح (P = 0.03)، فالتوصية سنة valacyclovir.',o:['Valacyclovir 1 جم يوميًا لمدة سنة قلل النوبات، والفايدة وضحت أكتر عند 18 شهر','الـ antiviral ملوش فايدة','الستيرويد systemic أحسن','التطعيم ممنوع'],a:0,src:W('4.17',231)},
  {q:'IK مع دوخة وطنين وفقدان سمع والـ syphilis سلبي:',o:['Cogan syndrome','TB','Lyme','Leprosy'],a:0,src:W('4.18',235)},
  {q:'أشهر سبب للـ interstitial keratitis:',o:['Syphilis','HSV','TB','Cogan'],a:1,src:W('4.18',235)},
  {q:'قطرة ضغط نتجنبها في زوستر مع uveitis:',o:['Timolol','Latanoprost','Brimonidine','Dorzolamide'],a:1,src:W('4.17',231)}],
 fc:[['Ghost vessels؟','أوعية في الـ stroma من غير دم، علامة IK مزمن.'],['Syphilis خلقي وIK؟','في العينين في 80%.'],['الطفح في HSV مقابل VZV؟','HSV حوالين العين ومش dermatomal، وVZV dermatomal وبيحترم الخط النص.']],
 tf:[['ضعاف المناعة مع HZO ياخدوا ستيرويد systemic.',false,'لأ.',W('4.17',229)],['الـ VZV معدي للي ماخدش جديري أو تطعيم.',true,'',W('4.17',232)]]},

{id:'c-puk',t:'Staph marginal keratitis وPhlyctenulosis وPUK',k:'staphylococcal hypersensitivity marginal keratitis phlyctenule puk mooren terrien pellucid furrow rheumatoid',src:[W('4.19',237),W('4.20',240),W('4.23',252)],
 body:`<p><b>Staph hypersensitivity (marginal keratitis):</b> infiltrates طرفية، وبينها وبين الليمبس <b>مسافة سليمة</b>، واحمرار في قطاع، وAC هادية تقريبًا، ومعاها blepharitis. رد فعل مناعي (type IV) مش عدوى. العلاج: تنظيف الجفن، ومضاد حيوي، وستيرويد خفيف (مع مضاد حيوي، مش لوحده). ولو بيتكرر: doxycycline (ممنوع تحت 8 سنين والحمل والرضاعة، والبديل erythromycin).</p>
 <p><b>Phlyctenulosis:</b> عقدة بيضا ملتهبة عند الليمبس، وفي القرنية بتمشي لجوه ووراها أوعية وندبة على شكل wedge. غالبًا أطفال. رد فعل لـ Staph، ونادرًا <b>TB</b> (نعمل PPD أو IGRA لو مفيش blepharitis أو فيه خطر). العلاج: ستيرويد، ومضاد حيوي، وتنظيف الجفن.</p>
 <p><b>Peripheral corneal thinning:</b></p><ul>
 <li><b>PUK:</b> مع أمراض المناعة (RA، وGPA، وpolychondritis، وPAN، وSLE)، وممكن الـ sclera تتأثر، وممكن تكون <b>أول علامة</b> للمرض. محتاج تحاليل (ANCA وRF وANA…) ومتابعة مع روماتيزم. العلاج: ستيرويد systemic ومثبطات مناعة. و<b>الستيرويد الموضعي بحذر</b> بسبب خطر الثقب (ماعدا الـ polychondritis).</li>
 <li><b>Mooren:</b> مؤلم، ومن غير sclera، وحافة undermined. تشخيص بالاستبعاد، وممكن له علاقة بـ hepatitis C.</li>
 <li><b>Terrien:</b> فوق، ورجالة، ومش مؤلم، وخط lipid، وagainst-the-rule astigmatism.</li>
 <li><b>Pellucid:</b> تحت من 4 لـ 8، من غير التهاب، والقرنية بارزة فوق الترقق.</li>
 <li><b>Furrow:</b> ورا الـ arcus عند الكبار، ومش محتاج علاج.</li></ul>`,
 mcq:[{q:'Infiltrates طرفية بينها وبين الليمبس مسافة سليمة، مع blepharitis، والـ AC هادية:',o:['Bacterial keratitis','Staph marginal keratitis','Mooren','Acanthamoeba'],a:1,src:W('4.19',238)},
  {q:'طفل عنده phlyctenule ومفيش blepharitis. فحص مهم:',o:['PPD أو IGRA لـ TB','MRI','Schirmer','Topography'],a:0,src:W('4.20',242)},
  {q:'PUK مع scleritis في مريض RA. أهم خطوة:',o:['ستيرويد موضعي قوي لوحده','تقييم وعلاج systemic مع الروماتيزم','Patch','مضاد فطريات'],a:1,src:W('4.23',256)},
  {q:'ترقق فوق، مش مؤلم، وخط lipid، في راجل:',o:['Terrien','Pellucid','Mooren','Furrow'],a:0,src:W('4.23',254)},
  {q:'Doxycycline ممنوع في:',o:['الكبار','الأطفال تحت 8 سنين والحمل والرضاعة','مرضى الضغط','مرضى السكر'],a:1,src:W('4.19',240)}],
 fc:[['Mooren مقابل PUK؟','Mooren من غير sclera وتشخيص بالاستبعاد.'],['Pellucid مكانه؟','تحت من 4 لـ 8، و1–2 مم من الليمبس.'],['الستيرويد الموضعي في الترقق الشديد؟','بحذر لخطر الثقب، ماعدا الـ relapsing polychondritis.',W('4.23',257)]],
 tf:[['الـ PUK ممكن تكون أول علامة لمرض مناعي.',true,'',W('4.23',253)],['الـ furrow degeneration محتاجة علاج.',false,'',W('4.23',257)]],
 match:{title:'وصّل نوع الترقق بالوصف',pairs:[['Terrien','فوق، وخط lipid، ورجالة'],['Pellucid','تحت من 4 لـ 8 ومن غير التهاب'],['Mooren','مؤلم وحافة undermined'],['Furrow','ورا الـ arcus عند الكبار']],src:W('4.23',254)}},

{id:'c-cl',t:'مشاكل العدسات اللاصقة وGPC',k:'contact lens tight lens clare corneal warpage limbal stem cell deficiency gpc giant papillary',src:[W('4.21',243),W('4.22',249)],
 body:`<p><b>القاعدة:</b> أي لابس عدسات بألم أو احمرار يقلعها فورًا، ولازم نستبعد العدوى (bacterial وfungal وAcanthamoeba) الأول. ونعمل مزرعة لو الـ infiltrate أكبر من 1 مم، أو في المحور، أو فيه شك في ميكروب غريب. و<b>ممنوع الـ patch</b>.</p>
 <p><b>المشاكل:</b></p><ul>
 <li><b>Toxicity أو hypersensitivity للمحاليل:</b> احمرار بعد التركيب، وSPK، وfollicles. نوقف ونرجع لعدسات daily disposable أو hydrogen peroxide.</li>
 <li><b>Tight lens:</b> في أول 1–2 يوم، والعدسة مش بتتحرك، وأثرها في الملتحمة، وممكن hypopyon sterile. ونعيد التركيب بعدسة أوسع (flatter) والأكسجين أعلى.</li>
 <li><b>CLARE:</b> عين حمرا مع infiltrates hypoxic بعد النوم بالعدسة.</li>
 <li><b>Corneal warpage:</b> PMMA قديمة، والنضارة بتزغلل. نوقف، وممكن النظر يفضل ضعيف 2–6 أسابيع.</li>
 <li><b>Neovascularization:</b> نزوّد الأكسجين.</li>
 <li><b>Limbal stem cell deficiency:</b> epitheliopathy على شكل whorl جنب الليمبس فوق. والحالات المتقدمة محتاجة زرع.</li>
 <li><b>Pseudo-SLK:</b> من المواد الحافظة (thimerosal).</li></ul>
 <p><b>GPC:</b> papillae 1 مم أو أكتر في الملتحمة الفوقانية (لازم نقلب الجفن)، وحكة، ومخاط، والعدسة بتطلع لفوق. العلاج: عدسات daily disposable، وتنظيف بـ peroxide، ونقلل الوقت. وفي الشديد نوقفها 1–4 شهور، وmast cell stabilizer، وستيرويد قصير (من غير عدسات). وكمان ممكن من غرزة مكشوفة أو عين صناعية.</p>
 <p><b>نصيحة Wills للعناية:</b> daily disposable لو ينفع. ولو لأ: تنظيف وتطهير يومي، ومن غير نوم بيها حتى لو «extended wear»، وhydrogen peroxide.</p>`,
 mcq:[{q:'بعد عدسات جديدة بيوم: ألم، والعدسة مش بتتحرك، وأثر في الملتحمة، وhypopyon صغير والـ epithelium سليم:',o:['Bacterial ulcer','Tight lens syndrome','Acanthamoeba','GPC'],a:1,src:W('4.21',244)},
  {q:'حكة ومخاط والعدسة بتطلع لفوق، وpapillae كبيرة فوق:',o:['GPC','Vernal','Toxicity','CLARE'],a:0,src:W('4.22',249)},
  {q:'إمتى نعمل مزرعة في لابس عدسات؟',o:['دايمًا','Infiltrate أكبر من 1 مم أو في المحور أو ميكروب غريب','أبدًا','بعد أسبوع من العلاج'],a:1,src:W('4.21',246)},
  {q:'Whorl epitheliopathy جنب الليمبس فوق في لابس عدسات قديم:',o:['Limbal stem cell deficiency','Thygeson','HSV','Dry eye'],a:0,src:W('4.21',245)}],
 fc:[['Corneal warpage بيحصل مع أنهي عدسات؟','PMMA الصلبة القديمة.'],['تنظيف العدسات الأفضل؟','Hydrogen peroxide، أو daily disposable.'],['GPC من غير عدسات؟','غرزة مكشوفة أو عين صناعية.']],
 tf:[['لابس العدسات اللي عنده abrasion ينفع نعمله pressure patch.',false,'ممنوع.',W('4.21',246)],['الـ hypopyon في الـ tight lens syndrome مع epithelium سليم ومن غير infiltrate مش لازم مزرعة.',true,'',W('4.21',247)]]},

{id:'c-kc',t:'Keratoconus ومضاعفات عمليات الانكسار',k:'keratoconus cross-linking cxl hydrops vogt fleischer munson pellucid ectasia lasik dlk pisk epithelial ingrowth smile prk',src:[W('4.25',259),W('4.31',285),CE('Highlights',10),CE('CXL',20)],tool:'ect',
 body:`<p><b>Keratoconus:</b> ترقق وبروز paracentral (غالبًا تحت)، وirregular astigmatism. العلامات: <b>Vogt striae</b>، و<b>Fleischer ring</b>، و<b>Munson</b>، و<b>Rizzuti</b>، وscissors reflex. وفي التصوير: inferior steepening وposterior elevation. في العينين بس مش متماثل. ومعاه حك العين، وsleep apnea، وfloppy eyelid، وDown، والـ atopy، وEhlers–Danlos.</p>
 <p><b>العلاج:</b> بطّل تحك. نضارة أو soft CL في البداية، وبعدها RGP أو scleral أو hybrid. والـ ICRS ممكن ترجّعه للعدسات. و<b>CXL</b> للمرض اللي بيتطور. والزرع (DALK أو PK) لو العدسات فشلت.</p>
 <p><b>Hydrops:</b> قطع في الـ Descemet ومعاه edema مفاجئة. بيلتئم غالبًا في حوالي 3 شهور. العلاج: NaCl 5%، وcycloplegic، وbrimonidine، وغاز intracameral ممكن يسرّع. و<b>مش</b> دافع لزرع طارئ.</p>
 <p><b>الـ Corneal Ectasia PPP:</b> أي انكسار مش مستقر يتفحص للـ ectasia. والـ CDVA لوحده مش كفاية، ولازم topography وtomography. وقبل عمليات الانكسار نوقف العدسات فترة الأول. وخطر الـ ectasia بعد PRK وSMILE أقل من LASIK. والـ CXL هو العلاج الموصى بيه للـ keratoconus اللي بيتطور، وأقل فعالية في الـ ectasia بعد الـ LASIK. والعدسات الخاصة تتجرب قبل الزرع. والـ DALK من غير خطر endothelial rejection.</p>
 ${DIFF('<b>سن الـ CXL:</b> Wills بيقول إن الـ CXL معتمد من FDA من 14 سنة، وبيتعمل أصغر من كده off-label. والـ Corneal Ectasia PPP بيعرض تجربة على أطفال من 10 لـ 16 سنة وقفت التطور عند أغلبهم في 18 شهر، وبتقترح الـ CXL كعلاج أول في المرض اللي بيتطور، ومع إن المتابعة الطويلة لسه ناقصة.')}
 <p><b>مضاعفات عمليات الانكسار (Wills 4.31):</b></p><ul>
 <li><b>LASIK بدري:</b> الجفاف (الأشهر)، والـ flap اتحرك (إصلاح عاجل، والـ striae نرفعها خلال 24 ساعة)، و<b>DLK</b> («sands of the Sahara» في أول 5 أيام، وعلاجه ستيرويد كل ساعة)، والعدوى، وCTK.</li>
 <li><b>متأخر:</b> epithelial ingrowth، وirregular astigmatism، والـ ectasia (CXL).</li>
 <li><b>PISK:</b> ضغط عالي من الستيرويد بيعمل fluid في الـ interface وشكله زي DLK. والضغط بيتقرا أقل غلط، فنقيس برة الـ flap. وعلاجه <b>عكس</b> الـ DLK: نوقف الستيرويد ونضيف قطرات ضغط.</li>
 <li><b>PRK:</b> haze (ستيرويد، وPTK مع MMC). <b>SMILE:</b> زي LASIK بس الجفاف بيرجع أسرع. <b>RK:</b> hyperopic shift متأخر، وخطر قطع الـ globe مع الإصابات.</li></ul>`,
 mcq:[{q:'خط حديد حوالين قاعدة الـ cone:',o:['Vogt striae','Fleischer ring','Munson','Stocker line'],a:1,src:W('4.25',260)},
  {q:'Hydrops حاد في keratoconus. الخطة:',o:['زرع طارئ','علاج تحفظي (NaCl 5% وcycloplegic)، وبيلتئم في شهور','CXL فورًا','Patch'],a:1,src:W('4.25',263)},
  {q:'حسب الـ PPP، أي عملية خطر الـ ectasia بعدها أعلى؟',o:['PRK','SMILE','LASIK','كلهم زي بعض'],a:2,src:CE('Highlights',10)},
  {q:'بعد LASIK بـ 3 أسابيع مع ستيرويد: fluid في الـ interface وضغط Goldmann طبيعي غلط:',o:['DLK وستيرويد أكتر','PISK ونوقف الستيرويد وقطرات ضغط','Epithelial ingrowth','عدوى'],a:1,src:W('4.31',291)},
  {q:'«Sands of the Sahara» في أول 5 أيام بعد LASIK:',o:['DLK','CTK','PISK','Ingrowth'],a:0,src:W('4.31',289)},
  {q:'حسب Wills، الـ CXL معتمد من FDA من سن:',o:['10','14','18','21'],a:1,src:W('4.25',263)}],
 fc:[['Munson sign؟','الجفن التحتاني بيتقوّس لما يبص لتحت.'],['DALK ميزته؟','مفيش endothelial rejection، وخطر قطع أقل من PK.',CE('Highlights',10)],['قبل تقييم عملية انكسار لابس عدسات؟','يوقف العدسات فترة الأول.',CE('Highlights',10)],['RK على المدى الطويل؟','Hyperopic shift، وضعف قدام الإصابات.']],
 tf:[['الـ CXL بيحسّن النظر بشكل كبير.',false,'بيوقف التطور أساسًا.',W('4.25',263)],['الـ PISK بيتعالج بزيادة الستيرويد زي الـ DLK.',false,'العكس: نوقف الستيرويد ونضيف قطرات ضغط.',W('4.31',292)]],
 match:{title:'وصّل المضاعفة بعلاجها',pairs:[['DLK','ستيرويد كل ساعة، وممكن نرفع ونغسل'],['PISK','نوقف الستيرويد وقطرات ضغط'],['Flap dislocation','إعادة عاجلة'],['Post-LASIK ectasia','CXL']],src:W('4.31',292)},
 cases:[{t:'شاب نظارته بتتغير كل شوية',stem:'شاب عنده 17 سنة، بيحك عينه كتير وعنده حساسية، ونظارته اتغيرت 3 مرات في سنة. الـ astigmatism زاد، والـ topography فيها inferior steepening، والـ CCT 470.',
  steps:[{q:'التشخيص؟',o:['Keratoconus','Pellucid','Corneal warpage','Terrien'],a:0},
   {q:'أهم علاج دلوقتي لأن المرض بيتطور؟',o:['CXL','PK','LASIK','متابعة بس'],a:0,why:'Wills والـ PPP: الـ CXL للمرض اللي بيتطور.'},
   {q:'لو عايز يعمل LASIK بعدين؟',o:['ممنوع، خطر ectasia','ينفع عادي','ينفع بعد سنة','PRK عادي'],a:0,why:'الـ keratoconus موانع لعمليات الانكسار (ويتحسب الـ ERSS في الأداة).'}],src:[W('4.25',259),CE('Highlights',10)]}]},

{id:'c-dys',t:'Corneal dystrophies وFuchs وBullous keratopathy',k:'dystrophy ebmd lattice granular macular avellino schnyder ppcd ched fuchs guttae dmek dsek pseudophakic bullous',src:[W('4.26',264),W('4.27',273),W('4.28',277)],
 body:`<p>الـ dystrophies غالبًا في العينين، وبتتطور، ومن غير التهاب ولا أوعية. وأغلبها autosomal dominant، <b>ماعدا</b> الـ macular، والـ lattice type 3، والـ CHED (recessive).</p>
 <ul><li><b>EBMD (map-dot-fingerprint):</b> الأشهر في الـ anterior، وبتعمل recurrent erosions.</li>
 <li><b>Meesmann:</b> vesicles epithelial صغيرة. <b>Reis–Bücklers وThiel–Behnke</b> (TGFBI): عتامات شبكية subepithelial، وerosions، وبترجع في الزرع.</li>
 <li><b>Lattice type 1:</b> خطوط متفرعة، والأطراف سليمة، وبترجع خلال 5 سنين. و<b>Type 2 (Meretoja):</b> amyloidosis systemic.</li>
 <li><b>Granular type 1:</b> شكل «bread crumbs»، وبينها مسافات سليمة. و<b>Type 2 (Avellino):</b> granular مع lattice.</li>
 <li><b>Macular:</b> عتامات بحواف مش واضحة لحد الليمبس، والمسافات بينها عكرة، والقرنية أرق. Recessive.</li>
 <li><b>Schnyder:</b> كريستالات وarcus، ونفحص الدهون.</li>
 <li><b>PPCD:</b> vesicles عند الـ Descemet، وممكن corectopia وجلوكوما. <b>CHED:</b> edema في العينين من الولادة والقطر طبيعي والضغط طبيعي.</li></ul>
 <p><b>Fuchs:</b> <b>guttae</b> مع stromal أو epithelial edema، والزغللة أكتر الصبح، وغالبًا من 50 لـ 60 سنة. نفحص بالـ pachymetry والـ specular والـ tomography. العلاج: NaCl 5%، ومجفف شعر الصبح، ونقلل الضغط، والـ bullae المقطوعة زي الـ erosion. والجراحة <b>DMEK أو DSEK</b> لما النظر يقل، وPK لو فيه ندبة، وDSO للحالات الخفيفة. والتدخين والشمس ممكن يسرّعوه.</p>
 <p><b>Pseudophakic / aphakic bullous keratopathy:</b> edema بعد الكتاراكت، ومعاه احتمال CME. نفحص مكان العدسة، والـ vitreous، والضغط. ونتجنب الـ PG والـ epinephrine (خطر CME). والعلاج: NaCl، وbandage CL للـ bullae، وDMEK أو DSEK أو PK، وممكن نعدّل العدسة.</p>`,
 mcq:[{q:'Dystrophy recessive من دول:',o:['Granular','Lattice type 1','Macular','Reis–Bücklers'],a:2,src:W('4.26',264)},
  {q:'عتامات «bread crumbs» بينها مسافات سليمة:',o:['Macular','Granular type 1','Lattice','Schnyder'],a:1,src:W('4.26',269)},
  {q:'Lattice مع amyloidosis systemic وشلل أعصاب:',o:['Meretoja (type 2)','Avellino','Type 1','Type 3'],a:0,src:W('4.26',268)},
  {q:'مريضة Fuchs النظر قل بسبب الـ edema. الجراحة الأنسب:',o:['DMEK أو DSEK','PK دايمًا','LASIK','PTK'],a:0,src:W('4.27',276)},
  {q:'Schnyder dystrophy محتاجة فحص إيه؟',o:['دهون الدم','الكالسيوم','الغدة','السكر'],a:0,src:W('4.26',271)}],
 fc:[['Fuchs الزغللة إمتى أكتر؟','الصبح.'],['Endothelial dystrophy (guttae من غير edema)؟','ممكن تتطور لـ Fuchs على سنين.',W('4.27',274)],['ليه نتجنب الـ PG في الـ pseudophakic bullous؟','خطر CME.',W('4.28',278)]],
 tf:[['الـ dystrophies غالبًا معاها التهاب وأوعية.',false,'',W('4.26',264)],['الـ granular والـ lattice ممكن يرجعوا في الزرع أو بعد الـ PTK خلال 5 سنين.',true,'',W('4.26',268)]],
 match:{title:'وصّل الـ dystrophy بشكلها',pairs:[['EBMD','Maps وdots وfingerprints'],['Lattice','خطوط متفرعة'],['Granular','Bread crumbs'],['Macular','عتامات لحد الليمبس والمسافات عكرة']],src:W('4.26',265)}},

{id:'c-graft',t:'Graft rejection وEpithelial downgrowth',k:'graft rejection khodadoust line krachmer spots endothelial rejection epithelial downgrowth ingrowth',src:[W('4.29',279),W('4.30',283)],
 body:`<p><b>Graft rejection:</b> بعد الزرع بشهور أو سنين، وغالبًا بعد ما الستيرويد يقل أو يتوقف. وممكن من غير أعراض.</p>
 <ul><li><b>Endothelial (الأخطر):</b> KP جديدة على الـ endothelium المزروع بس، وخط <b>Khodadoust</b>، وedema.</li>
 <li><b>Stromal أو subepithelial:</b> <b>Krachmer spots</b>.</li>
 <li><b>Epithelial:</b> خط epithelial مرتفع.</li></ul>
 <p><b>نفرّق عن:</b> عدوى أو abscess على غرزة (نشيل الغرزة ونعمل مزرعة)، والـ uveitis (KP مش محصورة على الزرعة، بس نعالجها كأنها rejection)، والضغط العالي، والـ epithelial downgrowth (مش بيستجيب للستيرويد).</p>
 <p><b>العلاج:</b></p><ul><li><b>Endothelial:</b> prednisolone 1% كل ساعة أو difluprednate كل ساعتين. ولو شديد: prednisone بالفم، أو methylprednisolone وريدي، أو subconjunctival. وcycloplegic، والضغط، وcyclosporine موضعي.</li><li><b>Epithelial أو stromal:</b> نضاعف الستيرويد.</li><li>نبدأ <b>فورًا</b>، ونتابع كل 3–7 أيام، ونقلل ببطء شديد (شهور لسنين).</li></ul>
 <p><b>Epithelial downgrowth:</b> خلايا epithelium دخلت جوه العين بعد عملية أو جرح. على القزحية: الـ crypts بتختفي ولون رمادي. وعلى الـ endothelium: خط متموج. وممكن ضغط عالي، وSeidel إيجابي. والـ argon الضعيف بيبيّض الـ downgrowth بس (تشخيص). والعلاج صعب: نقفل الـ fistula، أو جراحة، أو 5-FU أو methotrexate جوه العين. و<b>epithelial ingrowth</b> غيره: ده تحت الـ flap بعد LASIK.</p>`,
 mcq:[{q:'خط KP على الـ endothelium المزروع بس وedema:',o:['Endothelial rejection (Khodadoust line)','Uveitis','Epithelial downgrowth','Suture abscess'],a:0,src:W('4.29',281)},
  {q:'علاج الـ endothelial rejection:',o:['Prednisolone 1% كل ساعة فورًا','نستنى أسبوع','مضاد حيوي بس','نوقف كل القطرات'],a:0,src:W('4.29',282)},
  {q:'Subepithelial infiltrates في الزرعة:',o:['Krachmer spots','Khodadoust line','Hudson–Stähli','Ghost dendrites'],a:0,src:W('4.29',281)},
  {q:'خط على الـ endothelium مش بيستجيب للستيرويد بعد جرح، وSeidel إيجابي:',o:['Epithelial downgrowth','Rejection','Fuchs','PPCD'],a:0,src:W('4.30',284)}],
 fc:[['أهم سبب لـ rejection جديدة؟','الستيرويد اتقلل أو اتوقف قريب.'],['Argon على القزحية في الـ downgrowth؟','بيبيّض الـ downgrowth بس، فبيأكد التشخيص.'],['Downgrowth مقابل ingrowth؟','Downgrowth جوه العين، وingrowth تحت الـ flap.']],
 tf:[['الـ uveitis بعد الزرع نعالجها كأنها rejection.',true,'',W('4.29',282)],['الـ epithelial downgrowth بيستجيب كويس للستيرويد.',false,'',W('4.29',282)]]}
]};
COURSES.push(COR);
