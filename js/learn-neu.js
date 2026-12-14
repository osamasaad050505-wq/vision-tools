'use strict';
/* Neuro-ophthalmology — paraphrased from Wills Eye Manual 9th ed. ch.10. Pages = PDF pages of the user's file. (مفيش PPP مجاني للـ neuro من AAO) */
const NEU={id:'neu',t:'Neuro-ophthalmology',lessons:[
{id:'n-pup',t:'Anisocoria وHorner وAdie وArgyll Robertson',k:'anisocoria horner apraclonidine cocaine hydroxyamphetamine adie tonic pilocarpine argyll robertson carotid dissection',src:[W('10.1',614),W('10.2',616),W('10.3',620),W('10.4',622)],
 body:`<p><b>الخطوة الأولى:</b> نقيس الفرق في النور وفي الضلمة.</p><ul><li>الفرق <b>أكبر في الضلمة</b>: البؤبؤ الصغير هو الغلط (Horner، أو physiologic، أو miotics).</li><li>الفرق <b>أكبر في النور</b>: البؤبؤ الكبير هو الغلط (Adie، أو third nerve، أو قطرات، أو إصابة sphincter).</li><li>الـ <b>physiologic</b>: الفرق ثابت تقريبًا (غالبًا أقل من 1 مم) ومن غير ptosis.</li></ul>
 <p><b>Horner:</b> miosis، وptosis خفيف، وupside-down ptosis، و<b>dilation lag</b>، وممكن anhidrosis.</p>
 <ul><li><b>التأكيد:</b> <b>apraclonidine</b> (الـ Horner pupil بيوسع والـ ptosis بيتحسن، يعني reversal) أو cocaine 10% (الـ Horner مش بيوسع).</li>
 <li><b>Hydroxyamphetamine 1%</b>: لو مش بيوسع يبقى 3rd-order. ونستنى 24–48 ساعة بعد الـ cocaine أو الـ apraclonidine.</li>
 <li><b>Horner مؤلم وجديد مع ألم رقبة: carotid dissection لحد ما يثبت العكس</b>. نعمل MRA أو CTA للراس والرقبة فورًا، والعلاج غالبًا antiplatelet.</li>
 <li>نعمل كمان MRI للمخ والرقبة، وصورة صدر لـ Pancoast. وفي الأطفال: neuroblastoma. والـ congenital: heterochromia.</li></ul>
 <p><b>Adie (tonic) pupil:</b> بؤبؤ كبير بيستجيب للنور قليل أو مش بيستجيب، وبيستجيب للقرب ببطء (<b>light-near dissociation</b>)، وvermiform movements، و<b>supersensitive لـ pilocarpine 0.125%</b>. غالبًا ستات من 20 لـ 50 سنة. ولو طفل أقل من سنة: تحويل neuro.</p>
 <p><b>Argyll Robertson:</b> بؤبؤ صغير وغير منتظم في العينين، ومفيش استجابة للنور، وفيه استجابة للقرب. لازم <b>syphilis serology</b> (FTA-ABS)، وممكن LP.</p>
 <p><b>Pharmacologic mydriasis:</b> بؤبؤ كبير جدًا ومش بيضيق مع pilocarpine 1%.</p>`,
 keys:[['أكبر في الضلمة','الصغير هو الغلط (Horner)'],['أكبر في النور','الكبير هو الغلط'],['Apraclonidine','Horner بيوسع (reversal)'],['Pilocarpine 0.125%','Adie بيضيق'],['Pilocarpine 1% ومفيش ضيق','Pharmacologic']],
 mcq:[{q:'Horner مؤلم جديد بعد ألم في الرقبة. أهم خطوة:',o:['متابعة','MRA أو CTA للراس والرقبة فورًا (dissection)','Cocaine test بس','نظارة'],a:1,src:W('10.2',619)},
  {q:'بؤبؤ كبير بيضيق مع pilocarpine 0.125%:',o:['Adie','Pharmacologic','Third nerve','طبيعي'],a:0,src:W('10.4',623)},
  {q:'بؤبؤ كبير ومش بيضيق مع pilocarpine 1%:',o:['Adie','Pharmacologic mydriasis','Horner','Argyll Robertson'],a:1,src:W('10.1',615)},
  {q:'الفرق بين البؤبؤين أكبر في الضلمة. الغلط في:',o:['البؤبؤ الكبير','البؤبؤ الصغير','الاتنين','ولا واحد'],a:1,src:W('10.1',614)},
  {q:'بؤبؤين صغيرين غير منتظمين بيستجيبوا للقرب ومش للنور:',o:['Argyll Robertson','Adie','Horner','Physiologic'],a:0,src:W('10.3',620)}],
 fc:[['Apraclonidine في Horner؟','بيوسّع الـ Horner pupil (reversal) من الـ denervation supersensitivity.'],['Hydroxyamphetamine مش بيوسع؟','Lesion في الـ 3rd-order neuron.',W('10.2',618)],['Horner مع heterochromia؟','Congenital.']],
 tf:[['ممكن نعمل hydroxyamphetamine بعد cocaine بساعة.',false,'نستنى 24–48 ساعة.',W('10.1',614)],['الـ Adie بيستجيب للقرب أحسن من النور.',true,'',W('10.4',622)]],
 match:{title:'وصّل التشخيص بالاختبار',pairs:[['Horner','Apraclonidine reversal'],['Adie','Pilocarpine 0.125%'],['Pharmacologic','مفيش ضيق مع pilocarpine 1%'],['Argyll Robertson','Syphilis serology']],src:W('10.1',614)},
 cases:[{t:'بؤبؤ صغير ووجع رقبة',stem:'راجل 42 سنة، ptosis خفيف وبؤبؤ صغير في الشمال من يومين، بعد ما عمل تمارين رقبة عنيفة، ومعاه ألم في الرقبة والوش. الفرق أكبر في الضلمة.',
  steps:[{q:'التشخيص الأقرب؟',o:['Horner من carotid dissection','Physiologic','Adie','Third nerve'],a:0},
   {q:'أول خطوة؟',o:['MRA أو CTA للراس والرقبة عاجل','متابعة بعد شهر','Hydroxyamphetamine','نظارة'],a:0,why:'الـ dissection بيعرّض المريض لـ stroke.'},
   {q:'العلاج غالبًا؟',o:['Antiplatelet (مع الأعصاب)','ستيرويد','جراحة ptosis','مفيش'],a:0}],src:[W('10.2',619)]}]},

{id:'n-cn3',t:'Third nerve palsy وAberrant regeneration',k:'third nerve palsy oculomotor pcom aneurysm pupil involving pupil sparing microvascular aberrant regeneration',src:[W('10.5',624),W('10.6',629)],
 body:`<p><b>العلامات:</b> ptosis، والعين <b>down and out</b>، وضعف في الـ adduction والـ elevation والـ depression. والبؤبؤ ممكن يكون كبير.</p>
 <p><b>أهم سبب خطير:</b> <b>aneurysm في الـ PCom</b>، وغالبًا معاه بؤبؤ كبير وصداع. وفي الكبار: microvascular (سكر، وضغط) وغالبًا pupil-sparing ويخف في 3 شهور. وكمان: tumor، وtrauma، وuncal herniation، وGCA.</p>
 <ul><li><b>Wills:</b> <b>تصوير فوري للمخ (MRI/MRA أو CTA) لكل third nerve palsy</b>، pupil-involving أو sparing. والاستثناء الممكن: complete pupil sparing مع إصابة كاملة لباقي العضلات في مريض أكبر من 50 سنة عنده vasculopathy.</li>
 <li>الـ <b>pupil-involving</b> ولو التصوير مش حاسم: <b>catheter angiography</b>. ولو كله سلبي: LP.</li>
 <li>لو السن 55 أو أكتر: ESR وCRP لـ GCA. وكمان سكر وضغط، وice test لـ MG.</li></ul>
 <p><b>Aberrant regeneration:</b> الجفن بيرتفع مع الـ adduction أو الـ depression (pseudo-von Graefe)، والبؤبؤ بيضيق مع الحركة. <b>مش بيحصل بعد microvascular</b>. لو ظهر من غير palsy قبله (primary)، فكّر في <b>mass في الـ cavernous sinus</b> (meningioma أو aneurysm)، ونعمل تصوير.</p>`,
 mcq:[{q:'Third nerve palsy مع بؤبؤ كبير وصداع شديد:',o:['Microvascular، متابعة','PCom aneurysm، تصوير وعيّة دموية فوري','MG','Thyroid'],a:1,src:W('10.5',627)},
  {q:'Aberrant regeneration من غير third nerve palsy قبلها:',o:['طبيعي','فكّر في mass في الـ cavernous sinus','Microvascular','MG'],a:1,src:W('10.6',630)},
  {q:'الـ microvascular third nerve palsy غالبًا بتخف خلال:',o:['أسبوع','3 شهور','سنتين','مش بتخف'],a:1,src:W('10.5',628)}],
 fc:[['العين في third nerve palsy؟','Down and out مع ptosis.'],['Aberrant regeneration بعد microvascular؟','مش بيحصل، فلازم نشك في سبب compressive.'],['Third nerve palsy فوق 55 سنة؟','نفكّر كمان في GCA (ESR وCRP).']],
 tf:[['الـ pupil-sparing third nerve palsy مش محتاج تصوير أبدًا.',false,'Wills: تصوير لكل الحالات، إلا استثناء ضيق.',W('10.5',627)]]},

{id:'n-cn46',t:'Fourth وSixth وSeventh nerve palsies',k:'fourth nerve superior oblique three step parks bielschowsky head tilt sixth abducens raised icp seventh bell palsy ramsay hunt exposure',src:[W('10.7',631),W('10.8',637),W('10.9',641)],
 body:`<p><b>Fourth nerve:</b> vertical أو oblique diplopia، والعين المصابة أعلى، والـ hypertropia بتزيد لما يبص للناحية التانية ولما الراس تميل <b>لنفس الناحية</b>. والمريض بيميّل راسه <b>للناحية التانية</b>.</p>
 <ul><li><b>Three-step test (Parks–Bielschowsky)</b>. والـ <b>double Maddox rod</b>: excyclotorsion، ولو أكتر من 10° فكّر في bilateral.</li>
 <li>الأسباب: <b>trauma</b> (الأشهر، وممكن bilateral)، وcongenital (decompensated، وفيه vertical fusional amplitude كبير، وصور قديمة فيها head tilt)، وmicrovascular.</li><li>نفرّق عن skew deviation (فيه علامات brainstem) وTED وMG.</li></ul>
 <p><b>Sixth nerve:</b> esotropia أكتر في البعيد وفي ناحية العصب، والـ forced duction سلبي. الأسباب: microvascular، و<b>زيادة ضغط المخ (false localizing)</b>، وtumor، وtrauma، وGradenigo في الأطفال (otitis). وفي الطفل: MRI. وفي أي حد مش vasculopathic أو مع علامات تانية: MRI. ونفرّق عن Duane (خلقي، وglobe retraction مع الـ adduction) وTED وMG.</p>
 <p><b>Seventh nerve:</b> peripheral (كل الوش) مقابل central (الجبهة سليمة). Bell palsy تشخيص استبعاد. وRamsay Hunt (vesicles في الودن، وantivirals). والعين: <b>exposure keratopathy</b>، فدموع، ومرهم، وtaping، وممكن tarsorrhaphy أو gold weight. والستيرويد خلال 72 ساعة في Bell.</p>`,
 mcq:[{q:'Right hypertropia بتزيد في left gaze وright head tilt:',o:['Right SO palsy (fourth nerve)','Left SO palsy','Right IR palsy','Sixth nerve'],a:0,src:W('10.7',633)},
  {q:'Sixth nerve palsy في الاتنين مع صداع وpapilledema:',o:['Microvascular','زيادة ضغط المخ (false localizing)','MG','Duane'],a:1,src:W('10.8',640)},
  {q:'أشهر سبب لـ fourth nerve palsy مكتسب:',o:['Trauma','Aneurysm','Tumor','MG'],a:0,src:W('10.7',634)},
  {q:'شلل في الوش والجبهة سليمة:',o:['Peripheral seventh','Central (supranuclear)','Bell','Ramsay Hunt'],a:1,src:W('10.9',641)}],
 fc:[['Excyclotorsion أكتر من 10°؟','فكّر في bilateral fourth nerve palsy.'],['Gradenigo؟','Sixth nerve palsy، وألم في الوش، وotitis media (petrous apex).'],['Duane type 1؟','ضعف abduction، وglobe retraction وضيق الفتحة مع الـ adduction، وغالبًا من غير diplopia.',W('10.8',638)]],
 tf:[['المريض بـ fourth nerve palsy بيميّل راسه لنفس ناحية العين المصابة.',false,'للناحية التانية.',W('10.7',633)]]},

{id:'n-cav',t:'Cavernous sinus وMyasthenia وCPEO وINO',k:'cavernous sinus carotid cavernous fistula tolosa hunt myasthenia gravis ice test rest test achr thymoma cpeo kearns sayre ino mlf multiple sclerosis',src:[W('10.10',647),W('10.11',655),W('10.12',661),W('10.13',663)],
 body:`<p><b>Cavernous sinus syndrome:</b> أكتر من عصب (3، و4، و6، وV1 وV2) مع أو من غير Horner. الأسباب: tumors (meningioma، وnasopharyngeal ca، وmets، وpituitary apoplexy)، و<b>carotid-cavernous fistula</b> (corkscrew vessels، وbruit، وضغط عالي، وproptosis)، وthrombosis، و<b>Tolosa–Hunt</b> (ألم وبيستجيب للستيرويد، وتشخيص استبعاد)، و<b>mucormycosis</b> (سكر أو مناعة ضعيفة، وطوارئ).</p>
 <p><b>Myasthenia gravis:</b> ptosis وdiplopia <b>بيتغيروا ويزيدوا مع التعب</b> وآخر اليوم، و<b>Cogan lid twitch</b>، و<b>orbicularis ضعيف</b>، و<b>البؤبؤ مش بيتأثر أبدًا</b>.</p>
 <ul><li>الفحص: <b>ice test</b>، وrest test، أو sleep test في الطفل. وAChR وanti-MuSK antibodies. وsingle-fiber EMG (الأكثر حساسية). وCT صدر للـ <b>thymoma</b>، وthyroid.</li>
 <li>لو فيه صعوبة بلع أو تنفس: <b>دخول مستشفى</b> وplasmapheresis أو IVIG. والعلاج: pyridostigmine، وستيرويد، وimmunosuppressants، وthymectomy، مع neurologist.</li></ul>
 <p><b>CPEO:</b> ptosis وضعف حركة في العينين ببطء، ومن غير diplopia غالبًا، والبؤبؤ طبيعي، والـ orbicularis ضعيف. <b>Kearns–Sayre</b>: قبل 20 سنة مع pigmentary retinopathy و<b>heart block</b>، فـ ECG وطبيب قلب.</p>
 <p><b>INO:</b> ضعف adduction في ناحية الـ <b>MLF</b> المصاب، مع nystagmus في العين التانية وهي بتعمل abduction، والـ convergence غالبًا سليم. في الشباب (وخصوصًا لو في العينين): <b>MS</b>. وفي الكبار: stroke. نعمل MRI. ولو INO مع gaze palsy لنفس الناحية: one-and-a-half syndrome.</p>`,
 mcq:[{q:'Ptosis بيتغير خلال اليوم، والبؤبؤ سليم، والـ orbicularis ضعيف:',o:['Third nerve','Myasthenia gravis','Horner','CPEO'],a:1,src:W('10.11',656)},
  {q:'MG مع صعوبة في البلع والتنفس:',o:['Pyridostigmine في البيت','دخول مستشفى وplasmapheresis أو IVIG','Ice test بس','متابعة'],a:1,src:W('10.11',659)},
  {q:'شاب عنده INO في العينين:',o:['Stroke','Multiple sclerosis','MG','Microvascular'],a:1,src:W('10.13',664)},
  {q:'CPEO مع pigmentary retinopathy قبل سن 20. لازم:',o:['ECG وطبيب قلب','Ice test','MRI بس','مفيش'],a:0,src:W('10.12',661)},
  {q:'سكري عنده ketoacidosis، وophthalmoplegia، ونسيج أسود في الأنف:',o:['Tolosa–Hunt','Mucormycosis (طوارئ)','CCF','MG'],a:1,src:W('10.10',650)}],
 fc:[['أكثر اختبار حساس للـ ocular MG؟','Single-fiber EMG.',W('10.11',659)],['MG بيأثر على البؤبؤ؟','لأ أبدًا.'],['CCF علاماته؟','Corkscrew vessels، وbruit، وproptosis، وضغط عالي.']],
 tf:[['الـ Tolosa–Hunt تشخيص استبعاد.',true,'',W('10.10',653)]]},

{id:'n-on',t:'Optic neuritis',k:'optic neuritis multiple sclerosis ontt methylprednisolone mri nmosd mog uhthoff pain on eye movement',src:[W('10.14',667)],
 body:`<p><b>الصورة:</b> نظر بيقل في ساعات أو أيام، و<b>ألم مع حركة العين</b>، وRAPD، وضعف في الألوان. والديسك طبيعي في الـ retrobulbar (التلتين) أو منفوخ. ست شابة من 18 لـ 45 سنة. وفيه <b>Uhthoff</b>: النظر بيسوء مع الحرارة.</p>
 <p><b>Atypical (فكّر في NMOSD أو MOGAD):</b> سن كبير، ونظر قليل جدًا ومش بيتحسن، وفي العينين في نفس الوقت أو ورا بعض. وNMOSD وMOGAD لازم يتفكر فيهم في كل الحالات (AQP4 وMOG antibodies).</p>
 <p><b>الفحص:</b> <b>MRI للمخ والـ orbits بالصبغة</b> (white matter lesions).</p>
 <p><b>العلاج (ONTT):</b></p><ul>
 <li>لو الـ MRI فيه lesion أو أكتر: <b>Methylprednisolone 1 جم/يوم في الوريد 3 أيام</b>، وبعدين prednisone 1 مج/كجم 11 يوم، وبعدين taper في 4 أيام. خلال 14 يوم من بداية الأعراض، ومع حماية المعدة.</li>
 <li>الستيرويد <b>بيسرّع رجوع النظر بس، ومش بيغيّر النظر النهائي</b>، وبيأخر الـ MS سنتين.</li>
 <li><b>متدّيش prednisone بالبُق لوحده أبدًا</b>: الـ ONTT لقت إنه بيزوّد الرجوع.</li>
 <li>الـ MRI سليم: خطر الـ MS قليل (<b>25% في 15 سنة</b>)، والمتابعة معقولة. ولو فيه lesions، نحوّل لـ neurology لـ disease-modifying therapy.</li></ul>`,
 keys:[['IVMP','1 جم/يوم × 3 أيام، وبعدين prednisone'],['Oral prednisone لوحده','ممنوع (recurrence)'],['MRI سليم','خطر MS 25% في 15 سنة']],
 mcq:[{q:'Optic neuritis والـ MRI فيه lesions. العلاج حسب الـ ONTT:',o:['Prednisone بالبُق لوحده','IV methylprednisolone وبعدين oral taper','مفيش علاج أبدًا','Plasmapheresis أول حاجة'],a:1,src:W('10.14',671)},
  {q:'الستيرويد في الـ optic neuritis:',o:['بيحسّن النظر النهائي','بيسرّع الرجوع بس','بيمنع الـ MS للأبد','ملوش لازمة'],a:1,src:W('10.14',672)},
  {q:'ليه منديش prednisone بالبُق لوحده؟',o:['غالي','بيزوّد الرجوع (ONTT)','بيعمل كتاراكت','مش بيتمص'],a:1,src:W('10.14',672)},
  {q:'Optic neuritis في العينين ورا بعض بسرعة، ونظر قليل جدًا. فكّر في:',o:['Typical MS','NMOSD أو MOGAD','Migraine','Functional'],a:1,src:W('10.14',668)}],
 fc:[['Uhthoff؟','النظر بيسوء مع الحرارة أو المجهود.'],['خطر MS لو الـ MRI سليم؟','25% في 15 سنة.',W('10.14',672)]],
 tf:[['الـ optic neuritis الـ typical غالبًا من غير ألم.',false,'فيه ألم مع حركة العين.',W('10.14',667)]],
 cases:[{t:'شابة نظرها قل',stem:'ست عندها 28 سنة، نظر العين اليمين قل في 3 أيام لـ 20/100، مع ألم لما تحرك العين، وRAPD يمين. الديسك طبيعي.',
  steps:[{q:'التشخيص؟',o:['Retrobulbar optic neuritis','NAION','CRAO','Functional'],a:0},
   {q:'أهم فحص؟',o:['MRI مخ وorbits بالصبغة','ESR بس','FA','مفيش'],a:0},
   {q:'الـ MRI فيه 3 periventricular lesions. العلاج؟',o:['IVMP 3 أيام وبعدين oral taper، وتحويل neurology','Prednisone بالبُق لوحده','متابعة بس','Antibiotics'],a:0,why:'ONTT: الـ IV بيأخر الـ MS سنتين، والـ oral لوحده ممنوع.'}],src:[W('10.14',671)]}]},

{id:'n-pap',t:'Papilledema وIIH',k:'papilledema idiopathic intracranial hypertension pseudotumor cerebri mri mrv lumbar puncture opening pressure acetazolamide weight loss optic nerve sheath fenestration',src:[W('10.15',674),W('10.16',678)],
 body:`<p><b>Papilledema</b> = تورم الديسك من <b>ارتفاع ضغط المخ</b>. غالبًا في العينين، مع صداع، وغثيان، و<b>transient visual obscurations</b> لثواني مع تغيير الوضع، وdiplopia (sixth nerve). والنظر غالبًا كويس في الأول. وblind spot كبير.</p>
 <p><b>نفرّق عن pseudopapilledema</b> (drusen، وB-scan، وFAF) وعن الأسباب في عين واحدة.</p>
 <p><b>الفحص:</b> قياس الضغط، و<b>MRI مع MRV (طوارئ)</b> لاستبعاد mass أو venous sinus thrombosis. ولو سليم: <b>LP</b> بـ opening pressure وتحليل CSF.</p>
 <p><b>IIH:</b> غالبًا ستات في سن الإنجاب وزنهم زايد. papilledema، وMRI/MRV سليم، وopening pressure عالي، وCSF طبيعي، ومن غير علامات عصبية غير sixth nerve. الأسباب الثانوية: tetracyclines، وفيتامين A، وretinoids، ووقف الستيرويد.</p>
 <ul><li>العلاج: <b>نزول الوزن</b>، و<b>acetazolamide</b> (250 مج 4 مرات وبتزيد لحد 4 جم/يوم، وبحذر مع حساسية الـ sulfa)، ونوقف الدوا السبب.</li>
 <li>لو النظر بيضيع: optic nerve sheath fenestration، أو shunt، أو venous stenting.</li>
 <li>الحمل: acetazolamide بعد 20 أسبوع مع النسا، ومن غير نزول وزن عنيف.</li>
 <li>المتابعة بفيلد متكرر، لأن النظر المركزي بيتأثر متأخر.</li></ul>`,
 mcq:[{q:'تورم الديسك في العينين وصداع. أول فحص:',o:['LP قبل أي حاجة','MRI مع MRV عاجل','FA','EMG'],a:1,src:W('10.15',678)},
  {q:'علاج دوائي أول للـ IIH:',o:['Acetazolamide','Prednisone طويل','Pilocarpine','Timolol'],a:0,src:W('10.16',680)},
  {q:'دوا ممكن يعمل IIH:',o:['Tetracyclines','Paracetamol','Timolol','Insulin'],a:0,src:W('10.16',679)}],
 fc:[['Transient obscurations؟','غياب نظر لثواني مع تغيير الوضع في الـ papilledema.'],['IIH التشخيص؟','Papilledema، وMRI/MRV سليم، وopening pressure عالي، وCSF طبيعي.']],
 tf:[['الـ papilledema غالبًا بيقلل النظر المركزي بدري.',false,'النظر بيفضل كويس لحد متأخر.',W('10.15',675)]]},

{id:'n-ion',t:'AION (GCA) وNAION وPION',k:'giant cell arteritis arteritic ischemic optic neuropathy esr crp temporal artery biopsy tocilizumab naion disc at risk pion',src:[W('10.17',681),W('10.18',686),W('10.19',689)],
 body:`<p><b>Arteritic AION (GCA):</b> فوق 55 سنة، وفقدان نظر مفاجئ شديد، مع <b>صداع، وألم في الفك مع المضغ (jaw claudication)</b>، وألم الفروة، وPMR، ونقص وزن. الديسك <b>منفوخ وباهت (chalky white)</b>. وممكن CRAO أو cilioretinal occlusion أو diplopia. وESR وCRP والـ platelets عاليين.</p>
 <ul><li><b>ستيرويد فورًا لما نشك</b>، من غير ما نستنى الـ biopsy: methylprednisolone 250 مج IV كل 6 ساعات لـ 12 جرعة، وبعدين prednisone 80–100 مج (أقصى 1 مج/كجم).</li>
 <li><b>Temporal artery biopsy خلال أسبوع</b> من بدء الستيرويد (ممكن تطلع إيجابية لحد شهر)، وعينة 2–3 سم.</li>
 <li>من غير علاج، <b>العين التانية ممكن تتأثر في 1–7 أيام</b>. ومعاه حماية معدة وعظام. والـ <b>tocilizumab</b> بيقلل جرعة الستيرويد.</li></ul>
 <p><b>NAION:</b> فقدان نظر مفاجئ من غير ألم، غالبًا الصبح. ديسك منفوخ (غالبًا segmental) وفيه flame hemorrhages، و<b>altitudinal defect</b>، وESR وCRP طبيعيين. و<b>disc at risk</b> (الـ cup صغير أو مش موجود) في العين التانية. عوامل الخطر: ضغط، وسكر، وsleep apnea، وnocturnal hypotension. ولحد 35% progressive.</p>
 <ul><li>العلاج: <b>مفيش علاج مثبت</b>. نتحكم في عوامل الخطر، ونتجنب دوا الضغط بالليل، ونفحص sleep apnea.</li><li>لحد 40% بيتحسنوا شوية.</li><li>لازم نستبعد GCA في أي حد كبير.</li></ul>
 <p><b>PION:</b> الديسك طبيعي في الأول. بعد عمليات كبيرة (spine أو قلب) مع نزيف وhypotension، أو GCA. تشخيص استبعاد.</p>`,
 mcq:[{q:'راجل 75 سنة، فقدان نظر مفاجئ، وألم في الفك مع المضغ، وديسك باهت منفوخ. أول خطوة:',o:['نستنى الـ biopsy','ستيرويد فورًا، وbiopsy خلال أسبوع','Aspirin','متابعة'],a:1,src:W('10.17',684)},
  {q:'NAION مع ESR وCRP طبيعيين. العلاج:',o:['ستيرويد IV','مفيش علاج مثبت، ونتحكم في عوامل الخطر','Anti-VEGF','Laser'],a:1,src:W('10.18',688)},
  {q:'من غير علاج في GCA، العين التانية ممكن تتأثر خلال:',o:['1–7 أيام','سنة','مش بتتأثر','10 سنين'],a:0,src:W('10.17',685)},
  {q:'Disc at risk يعني:',o:['Cup كبير','Cup صغير أو مش موجود','Disc pallor','Drusen'],a:1,src:W('10.18',687)}],
 fc:[['Biopsy بعد الستيرويد بكام؟','خلال أسبوع، وممكن تطلع إيجابية لحد شهر.',W('10.17',684)],['طول عينة الـ biopsy؟','2–3 سم.'],['NAION الـ field؟','Altitudinal غالبًا.']],
 tf:[['الـ NAION غالبًا مؤلم.',false,'',W('10.18',686)],['الـ tocilizumab بيقلل احتياج الستيرويد في الـ GCA.',true,'',W('10.17',686)]],
 match:{title:'وصّل النوع بالوصف',pairs:[['Arteritic AION','ديسك باهت جدًا وESR عالي'],['NAION','Disc at risk وaltitudinal'],['PION','ديسك طبيعي بعد عملية ونزيف'],['Optic neuritis','ألم مع حركة العين في سن صغير']],src:W('10.17',681)},
 cases:[{t:'ست كبيرة وصداع',stem:'ست عندها 78 سنة، نظر العين الشمال راح فجأة (CF). عندها صداع جديد في الصدغ من أسبوعين، وألم في الفك وهي بتاكل. الديسك منفوخ وباهت جدًا.',
  steps:[{q:'التشخيص الأقرب؟',o:['Arteritic AION (GCA)','NAION','Optic neuritis','CRVO'],a:0},
   {q:'الخطوة الأولى؟',o:['ESR وCRP وplatelets وستيرويد فورًا','نستنى الـ biopsy','MRI بس','متابعة بعد أسبوع'],a:0,why:'العين التانية في خطر خلال أيام.'},
   {q:'إمتى الـ biopsy؟',o:['خلال أسبوع من الستيرويد','قبل الستيرويد إجباري','بعد 6 شهور','مش لازمة'],a:0}],src:[W('10.17',684)]}]},

{id:'n-misc',t:'Optic neuropathies تانية وNystagmus',k:'toxic nutritional optic neuropathy ethambutol methanol leber hereditary compressive nystagmus infantile downbeat upbeat see-saw spasmus nutans',src:[W('10.20',690),W('10.21',694)],
 body:`<p><b>Optic neuropathies تانية:</b></p><ul>
 <li><b>Compressive:</b> تدريجي، ونظر وألوان بيقلوا، وممكن optic atrophy أو shunt vessels. نعمل MRI لأي optic atrophy مش واضح سببه.</li>
 <li><b>Toxic/nutritional:</b> في العينين، و<b>central أو cecocentral scotoma</b>. ethambutol، وisoniazid، وamiodarone، وmethanol، ونقص B12، والكحول والتدخين.</li>
 <li><b>Leber hereditary (LHON):</b> شاب، وعين ورا التانية في أسابيع لشهور، وtelangiectatic microangiopathy حوالين الديسك، وmitochondrial (11778 الأشهر). مفيش علاج أكيد، وidebenone اتجرب.</li>
 <li>Infiltrative (ورم، ولوكيميا، وsarcoid)، وradiation، وtraumatic.</li></ul>
 <p><b>Nystagmus:</b></p><ul>
 <li><b>Infantile:</b> بيبدأ في أول شهور، وبيقل مع الـ convergence، وفيه <b>null point</b> ومعاه head turn. نفحص الأسباب الحسية: albinism، وaniridia، وLCA (ERG)، وoptic nerve hypoplasia، وcataract.</li>
 <li><b>Spasmus nutans:</b> سنة أو سنتين، وhead nodding، وtorticollis، وnystagmus رفيع. لازم MRI لاستبعاد glioma.</li>
 <li><b>Downbeat:</b> craniocervical junction (Chiari)، وأدوية (lithium، وanticonvulsants). <b>Upbeat:</b> brainstem أو cerebellum. <b>See-saw:</b> parasellar (pituitary).</li>
 <li><b>Convergence-retraction:</b> dorsal midbrain (Parinaud، وpinealoma).</li>
 <li>Nystagmus مكتسب: MRI، ونسأل على الأدوية والكحول وWernicke (thiamine).</li></ul>`,
 mcq:[{q:'مريض TB على علاج، نظره قل في العينين وعنده cecocentral scotoma:',o:['Ethambutol toxicity','Optic neuritis','Glaucoma','LHON'],a:0,src:W('10.20',691)},
  {q:'Downbeat nystagmus، فكّر في:',o:['Craniocervical junction (Chiari)','Pituitary','Midbrain','Retina'],a:0,src:W('10.21',697)},
  {q:'See-saw nystagmus مرتبط بـ:',o:['Parasellar lesion','Cerebellum','Medulla','Myopia'],a:0,src:W('10.21',697)},
  {q:'Spasmus nutans. لازم:',o:['MRI لاستبعاد glioma','مفيش','نظارة','Botox'],a:0,src:W('10.21',698)}],
 fc:[['LHON الطفرة الأشهر؟','11778.'],['Null point؟','الاتجاه اللي الـ nystagmus فيه أقل، فالمريض بيلف راسه.'],['Convergence-retraction nystagmus؟','Dorsal midbrain (Parinaud).']],
 tf:[['الـ infantile nystagmus بيقل مع الـ convergence.',true,'',W('10.21',695)]]},

{id:'n-tvl',t:'Transient visual loss وVBI وCortical blindness وFunctional',k:'amaurosis fugax transient monocular visual loss carotid embolic stroke workup vertebrobasilar cortical blindness anton nonphysiologic functional',src:[W('10.22',700),W('10.23',703),W('10.24',705),W('10.25',706)],
 body:`<p><b>Transient monocular visual loss (amaurosis fugax):</b> فقدان نظر في عين واحدة لدقايق (غالبًا 2–30 دقيقة) زي ستارة. أشهر سبب: <b>emboli من الكاروتيد</b>. وده <b>TIA</b> ويتعامل كـ stroke risk عاجل: Doppler أو CTA للكاروتيد، وecho، وECG، ودهون، وسكر. ولو فوق 55: ESR وCRP لـ GCA.</p>
 <ul><li>ثواني في العينين مع تغيير الوضع: papilledema.</li><li>10–50 دقيقة مع scintillations: migraine aura.</li><li>Stenosis كبيرة بأعراض: endarterectomy مع vascular surgery.</li></ul>
 <p><b>VBI:</b> زغللة في العينين لفترة قصيرة، مع vertigo، وdysarthria، وتنميل حوالين البُق، وdrop attacks.</p>
 <p><b>Cortical blindness:</b> فقدان نظر في العينين، و<b>البؤبؤ بيستجيب طبيعي</b>، والقاع طبيعي. السبب stroke في الـ occipital في الاتنين. وممكن <b>Anton syndrome</b> (بينكر إنه أعمى).</p>
 <p><b>Nonphysiologic (functional) visual loss:</b> تشخيص استبعاد. علامات: <b>مفيش RAPD</b> مع فقدان نظر في عين واحدة، وoptokinetic drum بيعمل nystagmus، والمراية، وfogging، وtubular field (مش بيكبر مع البعد)، وstereo أحسن من المتوقع. ولازم نستبعد أسباب عضوية خفية (retrobulbar، أو cone dystrophy، أو early Stargardt) بـ OCT وERG.</p>`,
 mcq:[{q:'فقدان نظر في عين واحدة لـ 5 دقايق زي ستارة في راجل 68 سنة:',o:['Amaurosis fugax، وفحص stroke عاجل (carotid وقلب)','Migraine، مفيش فحص','Functional','Dry eye'],a:0,src:W('10.22',702)},
  {q:'فقدان نظر كامل في العينين، والبؤبؤ بيستجيب طبيعي، والقاع طبيعي:',o:['Cortical blindness','Optic neuritis','CRAO','Glaucoma'],a:0,src:W('10.24',705)},
  {q:'Tubular field مش بيكبر مع البعد:',o:['Nonphysiologic','Glaucoma','RP','Stroke'],a:0,src:W('10.25',707)}],
 fc:[['Anton syndrome؟','Cortical blindness والمريض بينكر إنه أعمى.'],['Amaurosis fugax مدته؟','دقايق، غالبًا أقل من 30.']],
 tf:[['فقدان نظر شديد في عين واحدة من غير RAPD بيوحي بسبب functional أو media.',true,'',W('10.25',707)]]},

{id:'n-ha',t:'Headache وMigraine وCluster',k:'headache red flags thunderclap gca migraine aura scintillating scotoma retinal migraine cluster horner oxygen triptan',src:[W('10.26',709),W('10.27',713),W('10.28',716)],
 body:`<p><b>Red flags في الصداع:</b> أول أو أسوأ صداع في حياته (<b>thunderclap</b>، فكّر في subarachnoid hemorrhage)، وصداع جديد فوق 50 سنة (GCA)، وصداع بيصحّيه من النوم أو بيزيد مع الكحة (ضغط مخ)، ومع حمى أو stiff neck، أو علامات عصبية، أو papilledema. وكمان <b>acute angle closure</b> بيعمل صداع وقيء، فقيس الضغط.</p>
 <p><b>Migraine:</b> صداع نابض في ناحية، مع غثيان، وحساسية للنور والصوت. والـ <b>aura</b> (scintillating scotoma، أو fortification spectra) بتكبر في 10–30 دقيقة وتخلص في أقل من ساعة، وبتبقى في الـ homonymous field (العينين). والـ <b>acephalgic</b>: aura من غير صداع. والـ <b>retinal migraine</b>: في عين واحدة، تشخيص استبعاد بعد فحص الـ emboli.</p>
 <ul><li>العلاج: نتجنب المحفزات (أكل، ونوم، وضغط نفسي، وحبوب منع الحمل)، وabortive (NSAIDs، وtriptans)، ووقائي (beta-blockers، وtopiramate، وamitriptyline، وCGRP). والـ triptans ممنوعة في أمراض القلب.</li>
 <li>Migraine مع aura وحبوب منع الحمل: خطر stroke.</li></ul>
 <p><b>Cluster headache:</b> رجالة، وألم شديد جدًا حوالين العين، 15 دقيقة لـ 3 ساعات، وكل يوم في نفس الوقت لأسابيع. وفيه دموع، واحمرار، وانسداد أنف، و<b>Horner مؤقت</b> في نفس الناحية. العلاج الحاد: <b>أكسجين 100%</b> وtriptans. والوقائي: verapamil.</p>`,
 mcq:[{q:'صداع مفاجئ «أسوأ صداع في حياتي»:',o:['Migraine','Thunderclap، وفكّر في SAH (طوارئ)','Cluster','Tension'],a:1,src:W('10.26',710)},
  {q:'Scintillating scotoma بتكبر في 20 دقيقة وبعدها صداع:',o:['Migraine with aura','Amaurosis fugax','RD','Papilledema'],a:0,src:W('10.27',713)},
  {q:'ألم شديد حوالين العين كل ليلة في نفس الميعاد، مع دموع وptosis مؤقت:',o:['Cluster headache','Migraine','GCA','Sinusitis'],a:0,src:W('10.28',716)},
  {q:'علاج نوبة الـ cluster الحادة:',o:['أكسجين 100%','Acetazolamide','Timolol','مفيش'],a:0,src:W('10.28',717)}],
 fc:[['Retinal migraine؟','Aura في عين واحدة، تشخيص استبعاد.'],['Cluster وHorner؟','Horner مؤقت في نفس الناحية.'],['صداع جديد فوق 50 سنة؟','استبعد GCA.']],
 tf:[['الـ migraine aura بتبقى في عين واحدة بس.',false,'غالبًا homonymous (في العينين)، والـ retinal هي الاستثناء.',W('10.27',713)]]}
]};
COURSES.push(NEU);
