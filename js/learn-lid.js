'use strict';
/* Eyelid/Lacrimal (Wills ch.6) + Orbit (Wills ch.7) — paraphrased. Pages = PDF pages of the user's file. */
const LID={id:'lid',t:'Eyelid وLacrimal',lessons:[
{id:'l-ptosis',t:'Ptosis',k:'ptosis mrd1 levator function aponeurotic congenital third nerve horner myasthenia pseudoptosis amblyopia',src:[W('6.1',369)],
 body:`<p><b>القياسات:</b> <b>MRD1</b> (من الـ light reflex لحافة الجفن، والطبيعي 4–5 مم)، و<b>levator function</b> (حركة الجفن من تحت لفوق مع تثبيت الحاجب، والطبيعي 12 مم أو أكتر)، وارتفاع الـ lid crease.</p>
 <ul><li><b>Aponeurotic (involutional):</b> الأشهر في الكبار. والـ levator function <b>كويسة</b>، والـ crease عالي. وبعد العدسات أو العمليات.</li>
 <li><b>Congenital (myogenic):</b> الـ levator function <b>ضعيفة</b>، و<b>lid lag</b> في الـ downgaze. وخطر <b>amblyopia</b> (من الـ occlusion أو الـ astigmatism).</li>
 <li><b>Neurogenic:</b> third nerve (مع حركة وبؤبؤ)، وHorner (خفيف، والبؤبؤ صغير)، وMarcus Gunn jaw-winking.</li>
 <li><b>Myasthenia:</b> بيتغير، ومعاه fatigue، وCogan twitch. نعمل ice test.</li>
 <li><b>Mechanical:</b> chalazion أو ورم أو dermatochalasis.</li>
 <li><b>Pseudoptosis:</b> enophthalmos، أو hypotropia، أو retraction في العين التانية.</li></ul>
 <p><b>Red flags:</b> ptosis جديد مع بؤبؤ أو diplopia أو ألم: third nerve أو Horner مؤلم، وتصوير عاجل.</p>
 <p><b>العلاج:</b> aponeurotic: levator advancement. والـ levator function قليل جدًا: <b>frontalis sling</b>. وفي الأطفال: نعالج الـ amblyopia، والجراحة بدري لو بتغطي المحور.</p>`,
 mcq:[{q:'Ptosis عند واحدة كبيرة، والـ levator function 14 مم، والـ crease عالي:',o:['Congenital','Aponeurotic','MG','Third nerve'],a:1,src:W('6.1',371)},
  {q:'طفل ptosis خلقي بيغطي البؤبؤ. أهم خطر:',o:['Amblyopia','Glaucoma','Cataract','Dry eye'],a:0,src:W('6.1',372)},
  {q:'Levator function 2 مم. العملية المناسبة:',o:['Levator advancement','Frontalis sling','Müller resection','Blepharoplasty'],a:1,src:W('6.1',374)}],
 fc:[['MRD1 الطبيعي؟','4–5 مم.'],['Congenital ptosis في الـ downgaze؟','Lid lag.'],['Jaw-winking؟','Marcus Gunn: الجفن بيرتفع مع حركة الفك.']],
 tf:[['الـ levator function في الـ aponeurotic ptosis ضعيفة.',false,'كويسة.',W('6.1',371)]]},

{id:'l-mal',t:'Ectropion وEntropion وTrichiasis وFloppy eyelid وBlepharospasm',k:'ectropion entropion involutional cicatricial lateral tarsal strip trichiasis epilation electrolysis floppy eyelid sleep apnea blepharospasm botulinum hemifacial spasm',src:[W('6.2',375),W('6.3',377),W('6.4',380),W('6.5',382),W('6.6',384)],
 body:`<ul><li><b>Ectropion:</b> الجفن مقلوب لبرة. Involutional (الأشهر، من ارتخاء)، وcicatricial (scarring في الجلد)، وparalytic (seventh nerve)، وmechanical. العلاج: مرطبات، وبعدين <b>lateral tarsal strip</b>، والـ cicatricial: skin graft.</li>
 <li><b>Entropion:</b> الجفن مقلوب لجوه، والرموش بتحك في القرنية. Involutional، وcicatricial (MMP، وtrachoma، وSJS، وchemical)، وspastic. العلاج مؤقتًا: taping أو bandage CL، وبعدين جراحة.</li>
 <li><b>Trichiasis:</b> رموش طالعة غلط من مكان طبيعي. نشيلها (epilation، وبترجع في 4–6 أسابيع)، أو electrolysis، أو cryo، أو جراحة. ونفكّر في الـ distichiasis (صف رموش زيادة).</li>
 <li><b>Floppy eyelid:</b> الجفن الفوقاني بيتقلب بسهولة، وpapillary conjunctivitis، والعين اللي بينام عليها أسوأ. رجالة زيادة وزن، و<b>sleep apnea</b> (نحوّل للـ sleep study). العلاج: shield بالليل، وتقصير الجفن.</li>
 <li><b>Benign essential blepharospasm:</b> غمض لاإرادي في العينين، وبيختفي في النوم. نستبعد dry eye وblepharitis. العلاج: <b>Botulinum toxin</b> كل 3–4 شهور. و<b>Hemifacial spasm</b>: في ناحية واحدة، فـ MRI (ضغط وعائي على العصب السابع).</li></ul>`,
 mcq:[{q:'أشهر نوع ectropion:',o:['Involutional','Cicatricial','Paralytic','Congenital'],a:0,src:W('6.2',375)},
  {q:'Floppy eyelid. لازم نفكّر في:',o:['Sleep apnea','Diabetes','Thyroid','Asthma'],a:0,src:W('6.5',382)},
  {q:'Spasm في نص الوش بس:',o:['Hemifacial spasm، وMRI','Blepharospasm','Myokymia','Tic'],a:0,src:W('6.6',385)},
  {q:'علاج الـ benign essential blepharospasm:',o:['Botulinum toxin','Antibiotic','Steroid','Pilocarpine'],a:0,src:W('6.6',385)}],
 fc:[['Lateral tarsal strip؟','عملية لشد الجفن في الـ involutional ectropion وentropion.'],['Distichiasis؟','صف رموش زيادة من فتحات الـ meibomian.'],['Epilation بترجع إمتى؟','4–6 أسابيع.']],
 tf:[['الـ blepharospasm بيفضل أثناء النوم.',false,'بيختفي.',W('6.6',384)]]},

{id:'l-chal',t:'Chalazion وMalignant eyelid tumors',k:'chalazion hordeolum warm compress steroid injection bcc scc sebaceous carcinoma melanoma merkel mohs madarosis',src:[W('6.7',386),W('6.8',389)],
 body:`<p><b>Hordeolum:</b> التهاب حاد مؤلم (عدوى غدة). <b>Chalazion:</b> عقدة مزمنة من غير ألم (lipogranuloma). العلاج: <b>كمادات دافية</b> وتدليك. ولو مستمر: ستيرويد حقن أو <b>incision and curettage</b>. ولو معاه preseptal cellulitis: antibiotic بالبُق. و<b>الـ chalazion اللي بيتكرر في نفس المكان: biopsy</b> (sebaceous carcinoma).</p>
 <p><b>الأورام الخبيثة:</b> علامات: <b>madarosis</b> (فقدان رموش)، وتغير في شكل الحافة، وقرحة، وأوعية (telangiectasia).</p>
 <ul><li><b>BCC:</b> <b>الأشهر</b> (حوالي 90%)، والجفن التحتاني والـ medial canthus. حواف <b>pearly</b> وقرحة في النص. نادرًا بيعمل metastasis، بس بيدمّر محليًا.</li>
 <li><b>SCC:</b> أعدى، وممكن perineural وlymph nodes.</li>
 <li><b>Sebaceous carcinoma:</b> كبار، والجفن الفوقاني، وبيتقلّد بـ chalazion متكرر أو <b>blepharoconjunctivitis في جنب واحد</b>. Pagetoid spread، فـ map biopsies. وخطير (metastasis).</li>
 <li>Melanoma، وMerkel cell (أحمر بنفسجي، وسريع).</li></ul>
 <p><b>العلاج:</b> biopsy، وبعدين excision مع <b>frozen section أو Mohs</b>، وreconstruction. وفي الحالات المتقدمة: فحص الـ lymph nodes والتصوير.</p>`,
 mcq:[{q:'أشهر ورم خبيث في الجفن:',o:['BCC','SCC','Sebaceous','Melanoma'],a:0,src:W('6.8',389)},
  {q:'Chalazion بيرجع في نفس المكان في ست كبيرة:',o:['كمادات تاني','Biopsy لاستبعاد sebaceous carcinoma','Antibiotic','Steroid injection تاني'],a:1,src:W('6.7',388)},
  {q:'Blepharoconjunctivitis مزمن في عين واحدة مش بيستجيب:',o:['Sebaceous carcinoma لحد ما يثبت العكس','Allergy','Dry eye','Viral'],a:0,src:W('6.8',391)}],
 fc:[['Madarosis؟','فقدان الرموش، علامة لورم خبيث.'],['BCC شكله؟','حواف pearly وقرحة وtelangiectasia.'],['Map biopsies؟','في الـ sebaceous carcinoma بسبب الـ pagetoid spread.']],
 tf:[['الـ BCC بيعمل metastasis كتير.',false,'نادر، بس بيدمر محليًا.',W('6.8',390)]]},

{id:'l-lac',t:'Preseptal cellulitis وCanaliculitis وDacryocystitis',k:'preseptal cellulitis orbital cellulitis differentiation amoxicillin clavulanate canaliculitis actinomyces sulfur granules pouting punctum dacryocystitis nasolacrimal duct obstruction dcr',src:[W('6.9',396),W('6.10',403),W('6.11',406)],
 body:`<p><b>Preseptal cellulitis:</b> الجفن أحمر ومنفوخ، و<b>من غير</b> proptosis أو ألم مع حركة العين أو ضعف في الحركة أو RAPD. لو أي علامة من دول موجودة: orbital cellulitis.</p>
 <ul><li>العلاج: <b>amoxicillin/clavulanate</b> بالبُق (أو cephalexin، ولو MRSA: TMP-SMX أو doxycycline). ومتابعة بعد 24–48 ساعة.</li>
 <li>دخول المستشفى وIV: لو أطفال صغيرين، أو ماستجابش، أو حالته وحشة، أو مش ملتزم. ولو الجفن منفوخ جدًا ومش عارفين نفحص: CT.</li></ul>
 <p><b>Canaliculitis:</b> احمرار حوالين الـ punctum، و<b>pouting punctum</b>، وإفرازات بالضغط، و<b>sulfur granules</b> (Actinomyces). بتتشخص غلط كـ conjunctivitis مزمنة. العلاج: <b>curettage للـ canaliculus</b> (أو canaliculotomy) مع antibiotic.</p>
 <p><b>Dacryocystitis:</b> ألم واحمرار وورم <b>تحت الـ medial canthal tendon</b>، والصديد بيطلع من الـ punctum بالضغط. السبب <b>NLD obstruction</b>.</p>
 <ul><li>العلاج: antibiotic بالبُق (أو IV لو شديد)، وكمادات دافية. ومنعملش probing في المرحلة الحادة. والـ abscess ممكن تتفتح.</li>
 <li>بعد ما يهدى: <b>DCR</b>. ولو فيه دم في الدموع أو كتلة <b>فوق</b> الـ medial canthal tendon: فكّر في ورم، وCT.</li>
 <li>في الأطفال: congenital NLDO، ومساج (Crigler)، وprobing لو مستمر بعد سنة.</li></ul>`,
 mcq:[{q:'جفن منفوخ أحمر وفيه proptosis وألم مع حركة العين:',o:['Preseptal','Orbital cellulitis','Chalazion','Allergy'],a:1,src:W('6.9',396)},
  {q:'Pouting punctum وsulfur granules:',o:['Canaliculitis (Actinomyces)','Dacryocystitis','Conjunctivitis','Chalazion'],a:0,src:W('6.10',403)},
  {q:'كتلة فوق الـ medial canthal tendon مع دم في الدموع:',o:['Dacryocystitis عادي','فكّر في ورم في الـ lacrimal sac، وCT','Chalazion','Canaliculitis'],a:1,src:W('6.11',408)},
  {q:'العلاج النهائي للـ dacryocystitis بعد ما يهدى:',o:['DCR','Probing في الكبار','Antibiotic طول العمر','Punctal plug'],a:0,src:W('6.11',409)}],
 fc:[['Probing في الـ dacryocystitis الحاد؟','لأ.'],['Preseptal أول antibiotic؟','Amoxicillin/clavulanate.'],['Canaliculitis علاجها؟','Curettage للـ canaliculus مع antibiotic.']],
 tf:[['الـ canaliculitis بتتشخص غلط كـ conjunctivitis مزمنة.',true,'',W('6.10',403)]],
 match:{title:'وصّل بالعلامة',pairs:[['Preseptal','من غير proptosis أو ألم في الحركة'],['Orbital cellulitis','Proptosis وحركة محدودة'],['Canaliculitis','Pouting punctum'],['Dacryocystitis','ورم تحت الـ medial canthal tendon']],src:W('6.9',396)}}
]};
const ORB={id:'orb',t:'Orbit',lessons:[
{id:'o-ted',t:'Thyroid eye disease',k:'thyroid eye disease graves lid retraction lid lag proptosis restrictive myopathy compressive optic neuropathy clinical activity score selenium teprotumumab steroids decompression smoking',src:[W('7.1',412),W('7.2.1',416)],
 body:`<p><b>TED:</b> <b>أشهر سبب لـ proptosis في الكبار</b>، سواء في عين واحدة أو الاتنين. ومش لازم الغدة تكون مش مظبوطة (ممكن euthyroid أو hypothyroid).</p>
 <ul><li>العلامات: <b>lid retraction</b> (أشهر علامة)، و<b>lid lag</b> في الـ downgaze، وproptosis، وrestrictive strabismus (الـ <b>IR</b> أشهر عضلة، وبعدها الـ MR)، وexposure keratopathy.</li>
 <li>الـ CT: <b>العضلات متخنة والـ tendons سليمة</b> (في الـ myositis الـ tendon متأثر).</li>
 <li><b>Compressive optic neuropathy:</b> نظر وألوان بتقل، وRAPD، وفيلد. <b>طوارئ</b>: steroid IV، أو radiation، أو <b>orbital decompression</b>.</li>
 <li>المرض بيمر بـ <b>active phase</b> (1–3 سنين)، وبعدين stable. والـ <b>clinical activity score</b> بيقيس الالتهاب.</li></ul>
 <p><b>العلاج:</b> <b>وقف التدخين</b> (بيزوّد الخطورة)، وتظبيط الغدة (والـ radioactive iodine ممكن يسوّء العين، فيتدّي معاه steroid). ودموع ومرطبات للـ exposure. والخفيف: <b>selenium</b>. والـ active المتوسط للشديد: steroid IV، أو <b>teprotumumab</b> (IGF-1R inhibitor). والجراحة بعد ما المرض يهدى بالترتيب: <b>decompression، وبعدين strabismus، وبعدين الجفن</b>.</p>`,
 mcq:[{q:'أشهر سبب لـ proptosis في الكبار:',o:['Lymphoma','TED','Cavernous hemangioma','Mets'],a:1,src:W('7.2.1',416)},
  {q:'TED مع RAPD وضعف ألوان:',o:['متابعة','Compressive optic neuropathy، طوارئ (steroid IV أو decompression)','Selenium','Strabismus surgery'],a:1,src:W('7.2.1',420)},
  {q:'ترتيب الجراحات في TED:',o:['جفن، وبعدين strabismus، وبعدين decompression','Decompression، وبعدين strabismus، وبعدين الجفن','Strabismus الأول','كلهم مع بعض'],a:1,src:W('7.2.1',423)},
  {q:'أشهر عضلة متأثرة في TED:',o:['IR','LR','SO','SR'],a:0,src:W('7.2.1',417)}],
 fc:[['TED في الـ CT؟','العضلات متخنة والـ tendons سليمة.'],['Teprotumumab؟','IGF-1R inhibitor للـ TED النشط.',W('7.2.1',421)],['Selenium؟','بيقلل الخطورة في الخفيف.',W('7.2.1',422)]],
 tf:[['التدخين بيزوّد خطورة الـ TED.',true,'',W('7.2.1',418)]],
 cases:[{t:'ست عينها بارزة',stem:'ست عندها 45 سنة، Graves ومدخنة. عندها proptosis في العينين، وlid retraction، وdiplopia في الـ upgaze. ومن أسبوع ألوانها بقت باهتة في العين اليمين، وفيه RAPD يمين.',
  steps:[{q:'المشكلة العاجلة؟',o:['Compressive optic neuropathy','Exposure بس','Strabismus','Ptosis'],a:0},
   {q:'العلاج؟',o:['Steroid IV، ولو ماستجابتش orbital decompression','Selenium بس','Strabismus surgery','متابعة'],a:0},
   {q:'نصيحة مهمة؟',o:['وقف التدخين','Radioactive iodine من غير steroid','مفيش','Patch'],a:0}],src:[W('7.2.1',420)]}]},

{id:'o-inf',t:'Orbital inflammation وOrbital cellulitis وMucormycosis',k:'idiopathic orbital inflammatory syndrome myositis pseudotumor igg4 orbital cellulitis sinusitis subperiosteal abscess vancomycin ceftriaxone mucormycosis diabetic ketoacidosis dacryoadenitis',src:[W('7.2.2',423),W('7.3.1',429),W('7.3.2',437),W('7.3.3',439)],
 body:`<p><b>Idiopathic orbital inflammation:</b> ألم مفاجئ، وproptosis، واحمرار، وdiplopia. ممكن myositis (والـ <b>tendon متأثر</b>)، أو dacryoadenitis، أو منتشر. بيستجيب <b>بسرعة للـ steroid</b> (أيام). ولو ماستجابش أو رجع: <b>biopsy</b> (lymphoma، وIgG4، وsarcoid، وGPA). وفي الأطفال: استبعد rhabdomyosarcoma.</p>
 <p><b>Orbital cellulitis:</b> proptosis، وحركة محدودة ومؤلمة، وchemosis، وحمى، وممكن RAPD. السبب الأشهر: <b>ethmoid sinusitis</b>.</p>
 <ul><li><b>CT orbits وsinuses</b>، ودخول مستشفى، و<b>IV antibiotics</b> (مثلًا vancomycin مع ceftriaxone)، وENT.</li>
 <li><b>Subperiosteal abscess:</b> الأطفال الصغيرين والـ abscess الصغير ممكن antibiotic بس. والكبار، أو الكبير، أو الـ optic nerve متأثر: drainage.</li>
 <li>المضاعفات: cavernous sinus thrombosis، وmeningitis، وabscess في المخ، وفقدان نظر.</li></ul>
 <p><b>Mucormycosis:</b> <b>سكري (خصوصًا ketoacidosis)</b> أو مناعة ضعيفة. ophthalmoplegia، و<b>نسيج أسود</b> في الأنف أو الحلق، وألم. <b>طوارئ تهدد الحياة</b>: amphotericin B، و<b>debridement جراحي</b>، وتظبيط السكر، وممكن exenteration.</p>
 <p><b>Acute dacryoadenitis:</b> ورم واحمرار في الجزء الخارجي من الجفن الفوقاني (<b>S-shaped lid</b>). viral (mumps، وEBV) أو بكتيري. ولو مزمن: biopsy.</p>`,
 mcq:[{q:'Orbital pain وproptosis، والـ CT فيه عضلة متخنة مع الـ tendon، واستجابة سريعة للـ steroid:',o:['TED','Orbital myositis (idiopathic inflammation)','Lymphoma','Cellulitis'],a:1,src:W('7.2.2',424)},
  {q:'أشهر مصدر للـ orbital cellulitis:',o:['Ethmoid sinusitis','الأسنان','الجروح','الدم'],a:0,src:W('7.3.1',429)},
  {q:'سكري عنده ketoacidosis وophthalmoplegia ونسيج أسود في الأنف:',o:['Orbital cellulitis عادي','Mucormycosis، amphotericin وdebridement','TED','Tolosa–Hunt'],a:1,src:W('7.3.1',434)},
  {q:'S-shaped lid:',o:['Dacryoadenitis','Chalazion','Ptosis','Entropion'],a:0,src:W('7.3.3',439)}],
 fc:[['Idiopathic inflammation مش بتستجيب؟','Biopsy.'],['Subperiosteal abscess صغير في طفل؟','ممكن antibiotic IV بس مع متابعة.'],['Myositis مقابل TED؟','في الـ myositis الـ tendon متأثر، وفي TED سليم.']],
 tf:[['الـ orbital cellulitis بيتعالج بالبُق في البيت.',false,'دخول مستشفى وIV.',W('7.3.1',432)]]},

{id:'o-tum',t:'Orbital tumors في الأطفال والكبار',k:'orbital tumors children dermoid infantile hemangioma propranolol rhabdomyosarcoma lymphangioma optic nerve glioma nf1 neuroblastoma adults cavernous venous malformation lymphoma meningioma metastasis breast',src:[W('7.4.1',444),W('7.4.2',453),W('7.6',464)],
 body:`<p><b>الأطفال:</b></p><ul>
 <li><b>Dermoid cyst:</b> كتلة ثابتة من غير ألم في الـ <b>superotemporal</b> غالبًا. Excision كاملة (لو انفجرت بتعمل التهاب).</li>
 <li><b>Infantile (capillary) hemangioma:</b> بيبان في أول أسابيع، وبيكبر في أول 6–9 شهور، وبعدين بيصغر ببطء. خطر <b>amblyopia</b>. العلاج: <b>propranolol</b> (الاختيار الأول دلوقتي).</li>
 <li><b>Rhabdomyosarcoma:</b> <b>proptosis سريع</b> في طفل (حوالي 7 سنين). طوارئ: biopsy عاجلة وعلاج.</li>
 <li><b>Lymphangioma (venolymphatic):</b> proptosis مفاجئ بعد نزيف أو برد. «chocolate cysts» والـ MRI فيه fluid levels.</li>
 <li><b>Optic nerve glioma:</b> مع <b>NF1</b>، وfusiform enlargement. وكمان neuroblastoma (ecchymosis حوالين العين، وmets).</li></ul>
 <p><b>الكبار:</b></p><ul>
 <li><b>Cavernous venous malformation (hemangioma):</b> <b>أشهر ورم benign في الـ orbit في الكبار</b>. ستات متوسطين في السن، وproptosis بطيء، وجوه الـ cone، وواضح الحدود.</li>
 <li><b>Lymphoma:</b> كبار، وكتلة <b>بتشكّل نفسها على العين والعظم</b> (molding)، وممكن salmon patch. Biopsy وفحص systemic.</li>
 <li><b>Optic nerve sheath meningioma:</b> ستات، وفقدان نظر بطيء، و<b>optociliary shunt vessels</b>، و<b>tram-track</b> في الـ CT.</li>
 <li><b>Metastasis:</b> breast (الأشهر في الستات، وممكن <b>enophthalmos</b> مع scirrhous)، وlung، وprostate.</li>
 <li><b>Lacrimal gland:</b> pleomorphic adenoma (بطيء ومن غير ألم، ويتشال كامل من غير biopsy)، وadenoid cystic carcinoma (ألم، وperineural، وعدواني).</li></ul>`,
 mcq:[{q:'طفل 7 سنين proptosis زاد بسرعة في أسابيع:',o:['Dermoid','Rhabdomyosarcoma، biopsy عاجلة','Hemangioma','TED'],a:1,src:W('7.4.1',446)},
  {q:'علاج الـ infantile hemangioma اللي بيهدد النظر:',o:['Propranolol','Radiation','جراحة دايمًا','متابعة بس'],a:0,src:W('7.4.1',451)},
  {q:'أشهر ورم benign في الـ orbit في الكبار:',o:['Cavernous venous malformation','Lymphoma','Meningioma','Dermoid'],a:0,src:W('7.4.2',454)},
  {q:'Tram-track في الـ CT وoptociliary shunts:',o:['Optic nerve sheath meningioma','Glioma','Lymphoma','Hemangioma'],a:0,src:W('7.4.2',458)},
  {q:'كتلة في الـ lacrimal gland مؤلمة وفيها perineural invasion:',o:['Pleomorphic adenoma','Adenoid cystic carcinoma','Dermoid','Lymphoma'],a:1,src:W('7.6',466)}],
 fc:[['Pleomorphic adenoma biopsy؟','لأ، يتشال كامل (الـ biopsy بتعمل رجوع وتحول).'],['Breast mets ممكن تعمل؟','Enophthalmos (scirrhous).'],['Optic glioma مرتبط بـ؟','NF1.']],
 tf:[['الـ lymphoma في الـ orbit بتشكّل نفسها على العين والعظم.',true,'',W('7.4.2',456)]],
 match:{title:'وصّل الورم بالمريض',pairs:[['Rhabdomyosarcoma','طفل وproptosis سريع'],['Cavernous venous malformation','ست متوسطة السن وبطيء'],['Optic glioma','طفل عنده NF1'],['Dermoid','Superotemporal وثابت']],src:W('7.4.1',444)}}
]};
COURSES.push(LID,ORB);
