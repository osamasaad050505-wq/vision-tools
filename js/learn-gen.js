'use strict';
/* General — paraphrased from Wills 9th ed. ch.13 + AAO Cataract in the Adult Eye PPP. */
Object.assign(SRC,{catp:{n:'AAO Cataract in the Adult Eye PPP',d:'AAO Cataract/Anterior Segment Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/cataract-in-adult-eye-ppp-2021-in-press'}});
LIBKEYS.push('catp');
const CT=(s,p)=>({k:'catp',s,p});
const GEN={id:'gen',t:'General',lessons:[
{id:'g2-cat',t:'Acquired cataract',k:'cataract nuclear cortical posterior subcapsular steroids diabetes glare phaco intracameral antibiotic nsaid cme femtosecond iol monovision',src:[W('13.1',975),CT('Highlights',8)],
 body:`<p><b>الأنواع:</b></p><ul><li><b>Nuclear:</b> بتعمل <b>myopic shift</b> («second sight»: يقرا من غير نضارة).</li><li><b>Cortical:</b> spokes، وglare.</li><li><b>Posterior subcapsular (PSC):</b> glare، وقراية صعبة في النور، وفي الشباب. الأسباب: <b>steroids</b>، والسكر، والإشعاع، والـ uveitis.</li></ul>
 <p><b>الأسباب التانية:</b> السن، والسكر، والإصابة، والـ uveitis، والإشعاع، والـ Wilson (sunflower)، والـ myotonic dystrophy (christmas tree)، وhypocalcemia، والـ atopic.</p>
 <p><b>الفحص:</b> نظر قريب وبعيد، و<b>glare testing</b>، ونفحص أي سبب تاني للنظر الضعيف (الماكيولا والعصب). ولو المريض صغير ومن غير سبب: نفحص systemic (سكر، وكالسيوم، وGalactosemia).</p>
 <p><b>العلاج:</b> النضارة لو كفاية. والجراحة لما <b>تأثر على حياته اليومية</b> وهو عايزها.</p>
 <p><b>الـ Cataract PPP:</b> الأكل والمكملات ملهمش فايدة مثبتة. والـ <b>intracameral antibiotic بيقلل الـ endophthalmitis كتير</b>، والقطرة ممكن ماتزوّدش فايدة. والـ <b>NSAID</b> بيقلل الـ CME البدري، بس الفايدة على المدى الطويل مش مثبتة. والـ <b>femtosecond</b> بيحسّن الـ capsulorrhexis والجروح، بس <b>مش أحسن</b> في النتيجة النهائية ومش cost-effective. والـ MIGS ممكن تزوّد نزول الضغط مع الكتاراكت في الجلوكوما الخفيفة للمتوسطة. ولازم نتكلم مع المريض عن الـ refraction المطلوب (emmetropia، أو monovision) ونوع العدسة (toric، أو multifocal، أو EDOF).</p>
 ${DIFF('<b>متى نعمل الجراحة؟</b> المصدرين متفقين إن الجراحة لما الكتاراكت تأثر على حياة المريض وهو عايزها. بس الـ Cataract PPP بيضيف إن التوقيت يتفق عليه المريض والجراح، ومفيش قراءة نظر معينة لازم توصلها.')}`,
 mcq:[{q:'راجل كبير بقى يقرا من غير نضارة ونظره البعيد قل:',o:['Nuclear cataract (myopic shift)','PSC','Cortical','Presbyopia اتحسنت'],a:0,src:W('13.1',975)},
  {q:'شاب على steroids لفترة طويلة، وglare في النور:',o:['PSC','Nuclear','Cortical','Christmas tree'],a:0,src:W('13.1',976)},
  {q:'حسب الـ Cataract PPP، اللي بيقلل الـ endophthalmitis كتير:',o:['Intracameral antibiotic','Antibiotic قطرة بس','Femtosecond','NSAID'],a:0,src:CT('Highlights',8)},
  {q:'الـ femtosecond-assisted surgery حسب الـ PPP:',o:['أحسن بوضوح في النتيجة','مش أحسن في النتيجة ومش cost-effective','ممنوعة','إجبارية'],a:1,src:CT('Highlights',8)}],
 fc:[['Christmas tree cataract؟','Myotonic dystrophy.'],['Sunflower cataract؟','Wilson أو chalcosis.'],['Second sight؟','Myopic shift من nuclear cataract.']],
 tf:[['المكملات بتمنع الكتاراكت حسب الـ PPP.',false,'',CT('Highlights',8)]]},

{id:'g2-lens',t:'Subluxed lens وWilson وAlbinism',k:'ectopia lentis marfan superotemporal homocystinuria inferonasal weill-marchesani spherophakia trauma pupillary block wilson kayser-fleischer sunflower penicillamine albinism foveal hypoplasia nystagmus transillumination',src:[W('13.2',980),W('13.9',999),W('13.8',997)],
 body:`<p><b>Subluxed/dislocated lens:</b> أشهر سبب: <b>trauma</b>. ومن الأسباب الوراثية:</p><ul>
 <li><b>Marfan:</b> <b>superotemporal</b>، والـ zonules موجودة. لازم <b>echo على القلب</b> (aortic root).</li>
 <li><b>Homocystinuria:</b> <b>inferonasal</b>، وتخلف عقلي، و<b>thrombosis مع التخدير</b>، فلازم نفحص قبل أي عملية.</li>
 <li><b>Weill–Marchesani:</b> قصر، وأصابع قصيرة، و<b>microspherophakia</b>، و<b>pupillary block</b>. وهنا الـ miotics بتسوّء الحالة.</li>
 <li>Pseudoexfoliation، وsyphilis، وEhlers–Danlos، وsulfite oxidase deficiency.</li></ul>
 <p>العلاج: نظارة (aphakic correction لو لزم)، وجراحة لو فيه pupillary block، أو العدسة في الـ AC، أو phacolytic glaucoma، أو النظر ماينفعش يتصحح. والعدسة في الـ AC: طوارئ.</p>
 <p><b>Wilson disease:</b> <b>Kayser–Fleischer ring</b> (نحاس في الـ Descemet، ونشوفه بالـ gonioscopy بدري)، وsunflower cataract. وأعراض كبد وأعصاب. الفحص: ceruloplasmin قليل، ونحاس في البول. العلاج: chelation (penicillamine)، والـ ring بيقل مع العلاج.</p>
 <p><b>Albinism:</b> <b>iris transillumination</b>، و<b>foveal hypoplasia</b>، وnystagmus، ونظر قليل، وmisrouting في الـ chiasm. Ocular (X-linked، وأمهات carriers) أو oculocutaneous. وفيه أنواع خطيرة: <b>Hermansky–Pudlak</b> (نزيف) وChédiak–Higashi (عدوى)، فنسأل على النزيف. العلاج: نظارة، وحماية من الشمس، وlow vision.</p>`,
 mcq:[{q:'Lens subluxated superotemporal في شاب طويل:',o:['Marfan','Homocystinuria','Weill–Marchesani','Trauma'],a:0,src:W('13.2',981)},
  {q:'Lens subluxated inferonasal. قبل أي عملية لازم نخلي بالنا من:',o:['Thrombosis مع التخدير','النزيف','الحساسية','مفيش'],a:0,src:W('13.2',981)},
  {q:'Microspherophakia وpupillary block. الـ miotics:',o:['بتعالج','بتسوّء','ملهاش علاقة','إجبارية'],a:1,src:W('13.2',982)},
  {q:'Albino عنده نزيف بسهولة:',o:['Hermansky–Pudlak','Chédiak–Higashi','Ocular albinism','طبيعي'],a:0,src:W('13.8',998)}],
 fc:[['Kayser–Fleischer؟','نحاس في الـ Descemet في Wilson.'],['Marfan لازم إيه؟','Echo على القلب.'],['Albinism في الـ fovea؟','Foveal hypoplasia.']],
 tf:[['أشهر سبب للـ lens subluxation هو الـ Marfan.',false,'الـ trauma.',W('13.2',980)]]},

{id:'g2-preg',t:'Pregnancy وLyme وVitamin A deficiency',k:'pregnancy preeclampsia serous detachment csc diabetic retinopathy progression glaucoma drugs brimonidine lyme disease vitamin a deficiency xerophthalmia bitot spots night blindness',src:[W('13.3',984),W('13.4',988),W('13.7',994)],
 body:`<p><b>Pregnancy:</b></p><ul>
 <li>طبيعي: الضغط بيقل، والقرنية بتتخن (تأجيل الـ refractive surgery وتغيير الـ CL fitting)، وptosis.</li>
 <li><b>Preeclampsia/eclampsia:</b> زغللة، وvasospasm، و<b>serous RD</b> (بيروح بعد الولادة)، وcortical blindness (PRES).</li>
 <li><b>CSCR</b> بيزيد. و<b>الـ DR بيتطور بسرعة</b>، فنفحص بدري ونتابع. والـ IIH ممكن يظهر أو يسوء.</li>
 <li>أدوية الجلوكوما: <b>brimonidine نتجنبه قرب الولادة والرضاعة</b> (apnea عند الرضيع). والـ CAIs بحذر. والليزر (SLT) بديل كويس.</li></ul>
 <p><b>Lyme:</b> Borrelia من القراد. erythema migrans، وconjunctivitis، و<b>seventh nerve palsy</b> (في الاتنين ممكن)، وuveitis، وoptic neuritis. الفحص: ELISA وWestern blot. العلاج: doxycycline (أو amoxicillin في الأطفال والحمل)، وIV ceftriaxone لو neuro.</p>
 <p><b>Vitamin A deficiency (xerophthalmia):</b> <b>عمى ليلي</b> (أول عرض)، وdryness، و<b>Bitot spots</b>، وkeratomalacia (طوارئ، ممكن perforation). الأسباب: سوء تغذية، وsurgery للمعدة، وmalabsorption، وأكل محدود جدًا. العلاج: <b>vitamin A بجرعات عالية فورًا</b>، ودموع، وantibiotic لو فيه قرحة، وتغذية.</p>`,
 mcq:[{q:'حامل عندها preeclampsia وserous RD:',o:['جراحة فورًا','غالبًا بيروح بعد الولادة','Laser','Anti-VEGF'],a:1,src:W('13.3',985)},
  {q:'قطرة جلوكوما نتجنبها قبل الولادة والرضاعة:',o:['Brimonidine','Timolol','Latanoprost','Pilocarpine'],a:0,src:W('13.3',986)},
  {q:'Lyme مع seventh nerve palsy في الناحيتين:',o:['Doxycycline أو ceftriaxone حسب الحالة','Steroid بس','مفيش علاج','Antiviral'],a:0,src:W('13.4',989)},
  {q:'أول عرض لنقص فيتامين A:',o:['عمى ليلي','Bitot spots','Keratomalacia','ألم'],a:0,src:W('13.7',994)}],
 fc:[['Bitot spots؟','بقع بيضا مزبدة على الملتحمة في نقص فيتامين A.'],['DR في الحمل؟','بيتطور بسرعة، فنفحص بدري.'],['القرنية في الحمل؟','بتتخن، فنأجّل الـ refractive surgery.']],
 tf:[['الـ keratomalacia حالة طوارئ.',true,'',W('13.7',995)]]},

{id:'g2-ci',t:'Convergence insufficiency وAccommodative spasm',k:'convergence insufficiency npc exophoria near base-out pencil push-ups vergence therapy prism accommodative spasm pseudomyopia cycloplegic refraction',src:[W('13.5',990),W('13.6',993)],
 body:`<p><b>Convergence insufficiency:</b> تعب وصداع وزغللة وdiplopia مع القراية، وكلمات بتتحرك. <b>Exophoria في القريب أكبر من البعيد</b>، و<b>NPC بعيد</b> (أكتر من 6–10 سم)، وfusional convergence (base-out) ضعيف.</p>
 <ul><li>نستبعد: refractive error (cycloplegic refraction)، وaccommodative insufficiency، وأسباب عصبية (Parkinson، وإصابات الراس، وMG).</li>
 <li>العلاج: <b>office-based vergence therapy</b> (الأحسن في الدراسات)، أو pencil push-ups في البيت، وbase-in prisms للقراية لو ماستجابش.</li></ul>
 <p><b>Accommodative spasm:</b> زغللة بعيد (<b>pseudomyopia</b>)، وصداع، و<b>miosis</b> مع الـ spasm. الـ manifest refraction أكتر myopia من الـ <b>cycloplegic</b>. غالبًا مع stress أو شغل قريب كتير. العلاج: cycloplegic، ونصحح أي hyperopia، ونقلل الشغل القريب. ونفرّق عن CI والـ convergence spasm (esotropia مع miosis).</p>`,
 mcq:[{q:'Exophoria في القريب أكبر من البعيد وNPC 15 سم:',o:['Convergence insufficiency','Divergence excess','Esotropia','طبيعي'],a:0,src:W('13.5',990)},
  {q:'أحسن علاج مثبت للـ CI:',o:['Office-based vergence therapy','Base-out prisms','Surgery أول حاجة','مفيش'],a:0,src:W('13.5',992)},
  {q:'الـ manifest refraction أكتر myopia بكتير من الـ cycloplegic:',o:['Accommodative spasm','Nuclear cataract','Keratoconus','طبيعي'],a:0,src:W('13.6',993)}],
 fc:[['Pseudomyopia؟','Myopia ظاهرة من accommodative spasm.'],['Base-in prism إمتى؟','للقراية في الـ CI لو العلاج ماتنفعش.']],
 tf:[['الـ CI بيبان أكتر في البعيد.',false,'في القريب.',W('13.5',990)]]},

{id:'g2-misc',t:'Blind painful eye وPhakomatoses',k:'blind painful eye retrobulbar alcohol evisceration enucleation phakomatoses neurofibromatosis lisch nodules sturge-weber port wine glaucoma von hippel-lindau hemangioblastoma tuberous sclerosis astrocytoma',src:[W('13.10',1002),W('13.11',1005)],
 body:`<p><b>Blind painful eye:</b> غالبًا من NVG، أو uveitis مزمن، أو بعد إصابة، أو RD مزمن، أو ورم. <b>نستبعد ورم</b> (B-scan) لو الـ fundus مش باين.</p>
 <ul><li>العلاج على مراحل: <b>cycloplegic وsteroid</b> (atropine وprednisolone)، وعلاج الضغط، وbandage CL للـ bullous keratopathy.</li>
 <li>لو ماستجابش: <b>retrobulbar alcohol أو chlorpromazine</b>، أو cyclodestruction.</li>
 <li>الأخير: <b>evisceration أو enucleation</b>. والـ enucleation لو فيه شك في ورم. ونظارة حماية للعين التانية.</li></ul>
 <p><b>Phakomatoses:</b></p><ul>
 <li><b>NF1:</b> café-au-lait، و<b>Lisch nodules</b>، و<b>optic glioma</b>، وplexiform neurofibroma في الجفن (S-shaped)، وجلوكوما.</li>
 <li><b>NF2:</b> acoustic neuromas في الاتنين، و<b>PSC cataract</b> في السن الصغير.</li>
 <li><b>Sturge–Weber:</b> <b>port-wine stain</b> (V1/V2)، و<b>جلوكوما</b> (في نفس الناحية)، وdiffuse choroidal hemangioma (tomato catsup fundus)، وseizures.</li>
 <li><b>Von Hippel–Lindau:</b> <b>retinal hemangioblastoma</b> (feeding وdraining vessels)، وhemangioblastoma في المخيخ، و<b>renal cell carcinoma</b> وpheochromocytoma. والـ retinal lesions تتعالج بالليزر أو الـ cryo، وفحص systemic دوري.</li>
 <li><b>Tuberous sclerosis:</b> astrocytic hamartoma (mulberry)، وadenoma sebaceum، وseizures، وash-leaf spots.</li>
 <li>Wyburn–Mason: AV malformation في الشبكية والمخ.</li></ul>`,
 mcq:[{q:'Port-wine stain على الوش وجلوكوما في نفس الناحية:',o:['Sturge–Weber','NF1','VHL','TS'],a:0,src:W('13.11',1008)},
  {q:'Retinal hemangioblastoma. لازم نفحص:',o:['الكلى والمخيخ (VHL)','القلب','الرئة','الجلد بس'],a:0,src:W('13.11',1010)},
  {q:'Lisch nodules:',o:['NF1','NF2','TS','VHL'],a:0,src:W('13.11',1005)},
  {q:'Blind painful eye والـ fundus مش باين. قبل evisceration لازم:',o:['B-scan لاستبعاد ورم','مفيش','FA','ERG'],a:0,src:W('13.10',1003)}],
 fc:[['NF2 في العين؟','PSC cataract بدري.'],['Mulberry lesion؟','Astrocytic hamartoma في tuberous sclerosis.'],['Retrobulbar alcohol؟','لتسكين ألم العين العميا.']],
 tf:[['الـ evisceration مناسب لو فيه شك في ورم جوه العين.',false,'الـ enucleation.',W('13.10',1004)]],
 match:{title:'وصّل المتلازمة بالعلامة',pairs:[['NF1','Lisch nodules'],['Sturge–Weber','Port-wine stain'],['VHL','Retinal hemangioblastoma'],['Tuberous sclerosis','Astrocytic hamartoma']],src:W('13.11',1005)}}
]};
COURSES.push(GEN);
