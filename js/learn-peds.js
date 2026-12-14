'use strict';
/* Pediatric ophthalmology course — rewritten for teaching; every item cites its source */
const W=(s,p)=>({k:'wills',s,p}),PP=(s,p)=>({k:'ppp',s,p}),AM=(s,p)=>({k:'amb',s,p}),EX=(s,p)=>({k:'exo',s,p}),NA=(s,p)=>({k:'nashar',s,p});
const PEDS={id:'peds',t:'Pediatric Ophthalmology',lessons:[
{id:'p-scr',t:'فحص النظر للأطفال حسب السن',k:'screening referral photoscreening',src:[PP('Table 1',9),PP('Table A3-1',37)],tool:'scr',
 body:`<p>الهدف من الفحص المبدئي إننا نلاقي بدري الحاجات اللي ممكن تعمل <b>amblyopia</b> أو تضعف النظر، والطفل لسه في سن ينفع فيه العلاج.</p>
 <p><b>في كل الأعمار:</b> الـ red reflex، والفحص الخارجي (زي ptosis)، والحدقة. ومن 3 شهور لو الطفل متعاون: fix and follow والـ corneal light reflex.</p>
 <p><b>الأجهزة (photoscreening / autorefraction):</b> من 6 شهور لحد 5 سنين، ومفيدة كمان للأطفال اللي عندهم تأخر في النمو. لكن لو الطفل يقدر يقرا لوحة، قياس الإبصار بالرموز أحسن.</p>
 <p><b>قياس الإبصار بعين واحدة:</b> من 3 سنين الحد أسوأ من 20/50 أو فرق سطرين بين العينين، ومن 4 سنين أسوأ من 20/40.</p>
 <p>لو الفحص مش حاسم، يتعاد خلال 6 شهور. ولو فضل مش حاسم، الطفل يتحوّل لكشف كامل.</p>`,
 keys:[['Cover test','من 3 سنين'],['Instrument-based','من 6 شهور'],['VA referral (3–4 y)','أسوأ من 20/50 أو فرق سطرين'],['VA referral (4–5 y فأكبر)','أسوأ من 20/40 أو فرق سطرين'],['Photoscreener: anisometropia','> 1.25 D في كل الأعمار'],['Photoscreener: strabismus','> 8 PD']],
 mcq:[{q:'طفل عنده 4 سنين ونص، إبصاره 20/40 في العينين ومفيش فرق بينهم. حسب جدول 1 في الـ PPP:',o:['يتحوّل عشان أسوأ من 20/50','مش محتاج تحويل على أساس الإبصار ده','يتحوّل عشان أي حاجة أقل من 20/20','يتعاد الفحص بعد سنة'],a:1,why:'الحد من 4 سنين «أسوأ من 20/40»، و20/40 نفسها مش أسوأ منها.',src:PP('Table 1',9)},
  {q:'إمتى نبدأ نستخدم الـ cover test في الفحص المبدئي حسب الجدول؟',o:['من الولادة','من 6 شهور','من سنة','من 3 سنين'],a:3,src:PP('Table 1',9)},
  {q:'حسب معايير AAPOS لأجهزة الفحص، حد الـ astigmatism لطفل عنده 5 سنين:',o:['> 1.00 D','> 1.75 D','> 3.00 D','> 4.00 D'],a:1,src:PP('Table A3-1',37)}],
 fc:[['الفحوص اللي بتتعمل في كل الأعمار من الولادة؟','Red reflex، والفحص الخارجي، والحدقة.'],['الفحص مش حاسم: نعمل إيه؟','نعيده خلال 6 شهور، ولو فضل مش حاسم نحوّل لكشف كامل.'],['حد الـ myopia في أجهزة الفحص؟','أكتر من 3.00 D تحت 4 سنين، وأكتر من 2.00 D من 4 سنين.',PP('Table A3-1',37)]],
 tf:[['أجهزة الـ photoscreening أحسن من قياس الإبصار بالرموز حتى للطفل اللي يقدر يتعاون.',false,'لأ، الإبصار بالرموز مفضّل لو الطفل بيتعاون.'],['الـ USPSTF بتوصي بفحص النظر مرة على الأقل من 3 لـ 5 سنين.',true,'',PP('Highlights',8)]],
 num:[{q:'حد الـ anisometropia في أجهزة الفحص (D)، أكبر من كام؟',a:1.25,tol:0,unit:'D',src:PP('Table A3-1',37)}],
 match:{title:'وصّل الفحص بأول سن يبدأ فيه',pairs:[['Cover test','3 سنين'],['Instrument-based screening','6 شهور'],['VA أسوأ من 20/40','4 سنين'],['Corneal light reflex','3 شهور']],src:PP('Table 1',9)}},

{id:'p-exam',t:'ترتيب الكشف وقياس الإبصار عند الأطفال',k:'bruckner stereo fixation crowding optotypes lea hotv',src:[PP('Section II',20),AM('Examination',13),AM('VA',15)],tool:'va',
 body:`<p><b>الترتيب مهم:</b> الفحوص الحسية (Worth 4-dot والـ stereo) قبل أي حاجة بتفصل العينين زي تغطية عين أو الـ cover test. واتجاه العينين يتقاس <b>قبل</b> القطرة الموسعة، لأنه ممكن يتغير بعدها.</p>
 <p><b>Brückner test:</b> في أوضة ضلمة، الـ ophthalmoscope على 0، ونوره على العينين مع بعض من 45 لـ 75 سم، وقبل التوسيع. المهم يكون الانعكاس <b>متماثل</b>. الـ hyperopia الكبيرة بتعمل هلال أنور تحت، والـ myopia هلال أنور فوق.</p>
 <p><b>الرضيع:</b> نقيّم الـ fixation وهل بيتابع («central, steady, maintained»). الطفل اللي نظره ضعيف في عين بيعترض لما نغطي العين السليمة. ولو مفيش حول، ممكن نعمل induced tropia test ببريزم 10–20 PD.</p>
 <p><b>اللوحات:</b> LEA وHOTV للصغيرين، وSloan بتصميم ETDRS للأكبر. Snellen وAllen والـ Lighthouse أقل في التفضيل، والـ Tumbling E صعبة على الصغيرين.</p>
 <p><b>الـ crowding:</b> في الـ amblyopia الرمز الواحد بيدّي إبصار أحسن من الحقيقة. الأدق سطر كامل، ولو لازم رمز واحد يتحط حواليه crowding bars. والـ Teller cards (preferential looking) بتدّي قراية أحسن من الحقيقة برضه في الـ amblyopia.</p>`,
 mcq:[{q:'الهلال الأنور في Brückner test بيبقى فين في الـ hyperopia الكبيرة؟',o:['فوق','تحت','ناحية الأنف','ناحية الودن'],a:1,src:AM('Brückner',13)},
  {q:'إيه اللي يتعمل الأول في كشف طفل عنده حول؟',o:['Cover test','Stereoacuity','Cycloplegic refraction','Alternate prism cover'],a:1,why:'الفحص الحسي قبل أي حاجة بتفصل العينين.',src:AM('Binocularity',14)},
  {q:'ليه الرمز الواحد مش مثالي لقياس إبصار عين فيها amblyopia؟',o:['لأنه بيدّي إبصار أسوأ من الحقيقة','لأنه بيدّي إبصار أحسن من الحقيقة بسبب الـ crowding','لأنه مش متاح بالـ LEA','لأنه بياخد وقت أطول'],a:1,src:AM('VA',15)},
  {q:'مسافة الـ Brückner test حسب الـ PPP:',o:['15–25 سم','45–75 سم','1–1.5 متر','3 متر'],a:1,src:PP('Brückner',20)}],
 fc:[['Induced tropia test بيتعمل إزاي؟','بريزم 10–20 PD (base-down أو base-in) قدام عين وبعدين التانية، ونشوف التثبيت.'],['ليه اتجاه العينين يتقاس قبل الـ cycloplegia؟','لأن الانحراف ممكن يتغير بعد القطرة.'],['أفضل رموز للطفل الصغير؟','LEA symbols وHOTV، وللأكبر Sloan letters.']],
 tf:[['الـ Teller acuity cards بتدّي قراية أحسن من الإبصار الحقيقي في الـ amblyopia.',true,'',AM('VA',16)],['في Brückner test أهم حاجة لون الانعكاس.',false,'أهم حاجة التماثل، لأن اللون بيختلف حسب صبغة الشبكية.']]},

{id:'p-cyc',t:'القطرات الموسعة والـ cycloplegia',k:'cyclopentolate atropine tropicamide cyclomydril dilating drops',src:[PP('Table 4',24),W('A.1',1051)],
 body:`<p>الأطفال عندهم تكيف قوي، فالانكسار من غير <b>cycloplegia</b> بيطلع myopia أكتر من الحقيقة (في دراسة: 0.65 D في المتوسط).</p>
 <p><b>حسب الـ PPP (Table 4):</b></p><ul><li>من الولادة لـ 3 شهور: Cyclomydril (cyclopentolate 0.2% + phenylephrine 1%).</li><li>من 3 شهور لسنة: cyclopentolate 0.5%.</li><li>من سنة لـ 12 سنة: cyclopentolate 1%، وأحيانًا atropine 1%.</li><li>من 12 سنة: tropicamide 1%.</li></ul>
 <p>الجرعة بتتحدد حسب الوزن ولون القزحية. القزحية الغامقة ممكن تحتاج تكرار أو إضافة phenylephrine 2.5% (مالهاش تأثير cycloplegic). البنج الموضعي قبلها بيقلل الحرقان ويزوّد الامتصاص.</p>
 <p><b>الأعراض الجانبية:</b> حساسية، حرارة، نشفان، سرعة نبض، ترجيع، احمرار، نعاس، ونادرًا delirium. الضغط على الـ puncta بيقللها. لو شديدة: طوارئ، وممكن physostigmine.</p>
 <p><b>Wills (A.1):</b> للأطفال فوق سنة والرضع المكتملين، أي اتنين من phenylephrine 2.5% وtropicamide 1% وcyclopentolate 1–2%. وللمبتسرين وحديثي الولادة phenylephrine 1% وtropicamide 1% وcyclopentolate 0.2–0.5%. القطرات ممنوعة في أغلب أنواع الـ angle closure.</p>`,
 mcq:[{q:'رضيع عنده شهرين. أنسب قطرة حسب Table 4:',o:['Cyclopentolate 1%','Atropine 1%','Cyclopentolate 0.2% + phenylephrine 1%','Tropicamide 1% لوحدها'],a:2,src:PP('Table 4',24)},
  {q:'الانكسار من غير cycloplegia عند أطفال المدارس طلع في المتوسط:',o:['0.65 D hyperopia أكتر','0.65 D myopia أكتر','نفس النتيجة','1.5 D myopia أكتر'],a:1,src:PP('Cycloplegic refraction',24)},
  {q:'إزاي نقلل الامتصاص الـ systemic للقطرة؟',o:['نزوّد عدد النقط','الضغط على الـ lacrimal sac والـ puncta','نستخدم مرهم','ندّي القطرة والطفل نايم'],a:1,src:AM('Atropine',20)}],
 fc:[['Phenylephrine 2.5% ليها تأثير cycloplegic؟','لأ، بتوسّع بس، وبتتضاف للقزحية الغامقة.'],['علاج تسمم الـ cycloplegic الشديد؟','تحويل للطوارئ، وممكن physostigmine.'],['Cyclopentolate 1% بيبدأ من كام؟','من سنة تقريبًا (term infants over 12 months).',AM('Cycloplegia',16)]],
 tf:[['القطرات الموسعة بتشتغل بنفس القوة في القزحية الغامقة.',false,'بتبقى أضعف، وممكن نحتاج تكرار أو قطرة زيادة.',W('A.1',1052)],['البنج الموضعي قبل الـ cyclopentolate بيقلل الحرقان وبيزوّد الامتصاص.',true,'']],
 match:{title:'وصّل السن بالقطرة (PPP Table 4)',pairs:[['حتى 3 شهور','Cyclomydril'],['3 شهور – سنة','Cyclopentolate 0.5%'],['1 – 12 سنة','Cyclopentolate 1%'],['12 سنة فأكبر','Tropicamide 1%']],src:PP('Table 4',24)}},

{id:'p-rx',t:'إمتى الطفل يلبس نضارة؟',k:'glasses prescribe children isoametropia anisometropia table 2',src:[PP('Table 2',10),EX('Refractive errors',16),W('8.5',493)],tool:'prx',
 body:`<p>جدول 2 في الـ PPP بيدّي أقل درجة تستاهل نضارة من الولادة لـ 4 سنين. الأرقام إجماع خبراء، وتتظبط حسب كل طفل. ومفيش أرقام محددة بعد 4 سنين، لأن القرار بيبقى حسب الإبصار والأعراض.</p>
 <p><b>Isoametropia:</b> مثلًا myopia من 5.00 لأقل من سنة لحد 2.50 عند 3–4 سنين. hyperopia من غير حول من 5.00 لحد 3.50. Astigmatism من 3.00 لحد 1.50.</p>
 <p><b>Hyperopia مع esotropia:</b> الحد أقل بكتير: 1.50 تحت سنة، و1.00 بعدها. والـ Esotropia PPP بتقول عمومًا +1.00 D أو أكتر في طفل عنده esotropia جديدة.</p>
 <p><b>Anisometropia:</b> الرقم هو الفرق بين العينين. وحد التصحيح بيبقى أقل لو فيه حول أو amblyopia.</p>
 <p><b>فئات خاصة:</b> أطفال الـ CVI والـ Down syndrome واللي على علاج صرع ممكن يحتاجوا نضارة لـ hyperopia أقل.</p>
 <p><b>ملاحظة على المصادر:</b> Wills (§8.5) بيذكر أرقام مختلفة شوية، كعوامل خطر للـ isoametropic amblyopia، مش كحدود للنضارة. مثلًا hyperopia أكبر من 4–5 D بعد سنة، وmyopia أكبر من 5–6 D، وastigmatism أكبر من 2–3 D.</p>`,
 mcq:[{q:'طفل عنده سنتين ونص، hyperopia +2.00 في العينين، ومفيش حول. حسب جدول 2:',o:['نضارة لازم','تحت حد الجدول (الحد 4.50)','الحد 1.00 فلازم نضارة','مفيش أرقام لسنه'],a:1,src:PP('Table 2',10)},
  {q:'نفس الطفل لو عنده esotropia، الحد يبقى:',o:['4.50 D','3.50 D','1.00 D','2.50 D'],a:2,src:PP('Table 2',10)},
  {q:'حد الـ anisometropic hyperopia من 2 لأقل من 3 سنين:',o:['1.50 D','2.00 D','2.50 D','3.00 D'],a:0,src:PP('Table 2',10)},
  {q:'الأرقام في جدول 2 جاية منين؟',o:['تجارب عشوائية كبيرة','إجماع خبراء من غير بيانات علمية قوية','دراسة واحدة','الـ USPSTF'],a:1,src:PP('Table 2 note',10)}],
 fc:[['حد الـ myopia في العينين عند 3–4 سنين؟','2.50 D أو أكتر.',PP('Table 2',10)],['الأنيسومتروبيا مع حول: الحد بيبقى إزاي؟','أقل من الأرقام اللي في الجدول.'],['ليه أطفال الـ Down ممكن يحتاجوا نضارة لدرجات أقل؟','لأن التكيف عندهم ممكن يكون ضعيف.',PP('Diagnosis & management',26)]],
 tf:[['جدول 2 فيه أرقام للأطفال فوق 4 سنين.',false,'لأ، بعد 4 سنين القرار حسب الإبصار والأعراض.'],['Wills وPPP بيدّوا نفس الأرقام بالظبط.',false,'Wills بيدّي أرقام عوامل خطر للكسل، والـ PPP حدود للنضارة.',W('8.5',493)]],
 num:[{q:'حد الـ astigmatism في العينين لطفل أقل من سنة (D):',a:3,tol:0,unit:'D'},{q:'حد الـ isometropic hyperopia من غير حول من 3 لأقل من 4 سنين (D):',a:3.5,tol:0,unit:'D'}]},

{id:'p-amb1',t:'Amblyopia: الأنواع والتشخيص',k:'amblyopia lazy eye anisometropic strabismic deprivation occlusion',src:[AM('Definition',10),AM('Table 1',17),W('8.5',492)],
 body:`<p><b>Amblyopia</b> نقص في أحسن إبصار بالنضارة، غالبًا في عين واحدة، والعين نفسها سليمة أو العيب فيها ما يفسرش النقص كله. ده اضطراب نمو في المخ بسبب صورة مش واضحة أو مش متطابقة في سن مبكر.</p>
 <p><b>الأنواع:</b></p><ul><li><b>Refractive:</b> anisometropic (الأشهر مع الحول)، أو isoametropic (في العينين).</li><li><b>Strabismic:</b> مع حول ثابت مش متبادل بالتساوي، غالبًا esotropia.</li><li><b>Deprivation:</b> كتاراكت، عتامة قرنية، ptosis، نزيف. الأقل انتشارًا بس الأشد والأصعب في العلاج.</li><li><b>Occlusion (reverse):</b> في العين السليمة بسبب الـ patching أو الـ atropine.</li></ul>
 <p><b>علامات:</b> الحروف المنفردة أسهل من السطر (crowding). وفي الإضاءة القليلة الإبصار بيقل أقل بكتير من عين فيها مرض عضوي (neutral-density filter effect). ولو شديد ممكن trace RAPD.</p>
 <p><b>معايير التشخيص (Amblyopia PPP Table 1):</b> في عين واحدة: فرق سطرين أو أكتر في الـ BCVA، والعين الأحسن طبيعية. وفي العينين: أسوأ من 20/50 عند 3–4 سنين، وأسوأ من 20/40 عند 4–5، وأسوأ من 20/30 من 5 سنين. ولازم يكون فيه سبب amblyogenic.</p>
 <p>لو مفيش حول ولا فرق انكسار ولا عتامة ولا عيب في التركيب، الـ amblyopia نادر، ولازم ندوّر على تشخيص تاني.</p>`,
 keys:[['Unilateral','فرق ≥ سطرين، والعين الأحسن طبيعية'],['Bilateral 3–<4 y','أسوأ من 20/50 في العينين'],['Bilateral 4–<5 y','أسوأ من 20/40'],['Bilateral ≥5 y','أسوأ من 20/30']],
 mcq:[{q:'أشد أنواع الـ amblyopia وأصعبها في العلاج:',o:['Anisometropic','Strabismic','Deprivation','Isoametropic'],a:2,src:AM('Deprivation',10)},
  {q:'طفل عنده 6 سنين، إبصاره 20/40 في العينين، و+6.00 في العينين. حسب Table 1:',o:['مش amblyopia','Bilateral amblyopia (أسوأ من 20/30)','لازم فرق سطرين','محتاج Teller cards'],a:1,src:AM('Table 1',17)},
  {q:'علامة بتفرّق الـ amblyopia عن مرض عضوي في الإضاءة القليلة:',o:['الإبصار بيقل أكتر في الـ amblyopia','الإبصار بيقل أقل في الـ amblyopia','مفيش فرق','الحدقة بتتسع أكتر'],a:1,src:W('8.5',492)},
  {q:'الـ amblyopia اللي بيحصل في العين السليمة من الـ patching اسمه:',o:['Meridional','Occlusion (reverse)','Toxic','Isoametropic'],a:1,src:AM('Occlusion',11)}],
 fc:[['Neutral-density filter effect؟','الإبصار في العين الكسولة بيقل أقل بكتير من عين فيها مرض عضوي لما الإضاءة تقل.',W('8.5',492)],['Amblyopia من غير سبب واضح؟','نادر. ندوّر على تشخيص تاني: optic nerve hypoplasia، أو مشكلة في الماكيولا.',AM('Criteria',17)],['Strabismic amblyopia بيحصل مع أنهي حول غالبًا؟','الحول الثابت المش متبادل، غالبًا esotropia.']],
 tf:[['الـ amblyopia الشديد ممكن يعمل trace RAPD.',true,'',W('8.5',492)],['الـ Deprivation amblyopia في عين واحدة أخف من العينين بنفس الدرجة.',false,'العين الواحدة أشد، لأن المنافسة بين العينين بتزوّد الضرر.',AM('Deprivation',10)]]},

{id:'p-amb2',t:'Amblyopia: العلاج والمتابعة',k:'patching atropine penalization bangerter dichoptic follow up',src:[AM('Management',18),AM('Table 2',23),W('8.5',493)],
 body:`<p><b>أول خطوة دايمًا:</b> تصحيح الانكسار، ويتلبس باستمرار. النضارة لوحدها بتحسّن كتير من الحالات، وفي دراسة الإبصار اتحسن سطرين أو أكتر في ثلثين أطفال الـ anisometropic amblyopia من 3 لـ 7 سنين بعد 18 أسبوع. وWills بيقول نستنى 6–15 أسبوع تكيف قبل الـ patching.</p>
 <p><b>Patching:</b> لصقة على الجلد حول العين السليمة. في الـ moderate (20/40–20/80) ساعتين في اليوم بيدّوا نفس نتيجة 6 ساعات. وفي الـ severe (20/100–20/400) 6 ساعات زي اليوم كله تقريبًا.</p>
 <p><b>Atropine 1%</b> في العين السليمة: فعّال زي الـ patching في الـ mild–moderate، وبيشتغل أحسن لما العين السليمة تكون hyperopic. ومرتين في الأسبوع زي كل يوم. الأعراض: حساسية للنور، وممكن reverse amblyopia.</p>
 <p><b>اختيارات تانية:</b> Bangerter filters، وأجهزة dichoptic (الأدلة لسه محدودة)، والجراحة لو فيه عتامة بتسد المحور.</p>
 <p><b>المتابعة:</b> الـ PPP بتقول بعد 2–3 شهور من بداية العلاج. وWills بيقول أسبوع لكل سنة من عمر الطفل. لو الإبصار وقف تحسن وكان في حدود سطر من العين التانية لمدة 3–6 شهور، نقلل أو نوقف تدريجيًا. وحوالي ربع الأطفال بيرجعلهم الكسل في أول سنة بعد الإيقاف.</p>
 <p><b>الحماية:</b> لو العين الكسولة 20/50 أو أسوأ، نضارة حماية polycarbonate طول الوقت.</p>`,
 keys:[['Moderate (20/40–20/80)','Patching ساعتين/يوم = 6 ساعات'],['Severe (20/100–20/400)','6 ساعات ≈ اليوم كله'],['Atropine','مرتين أسبوعيًا ≈ يوميًا (moderate)'],['أول متابعة','2–3 شهور (PPP) · أسبوع لكل سنة من العمر (Wills)'],['الرجوع بعد الإيقاف','≈ ربع الأطفال في أول سنة']],
 mcq:[{q:'طفل عنده 5 سنين، moderate amblyopia (20/60)، لبس النضارة ووقف التحسن. أنسب بداية للـ patching:',o:['ساعة في الأسبوع','ساعتين في اليوم','كل ساعات الصحيان','12 ساعة في اليوم'],a:1,src:AM('Patching',19)},
  {q:'الـ Atropine penalization بيشتغل أحسن لما:',o:['العين السليمة myopic','العين السليمة hyperopic','العين الكسولة myopic','الطفل أكبر من 15 سنة'],a:1,src:AM('Pharmacological',19)},
  {q:'إبصار العين السليمة نزل سطرين أثناء العلاج. أول خطوة؟',o:['نزوّد الـ patching','نوقف العلاج مؤقتًا ونعيد التقييم','نعمل جراحة','نغيّر لـ atropine'],a:1,src:AM('Table 2',23)},
  {q:'نسبة الأطفال اللي بيرجعلهم الـ amblyopia في أول سنة بعد الإيقاف تقريبًا:',o:['5%','ربع','نص','90%'],a:1,src:AM('Follow-up',23)},
  {q:'حسب Wills، طفل عنده 3 سنين على patching. المتابعة بعد:',o:['أسبوع','3 أسابيع','3 شهور','6 شهور'],a:1,src:W('8.5',493)}],
 fc:[['إمتى نوقف أو نقلل الـ patching؟','لما التحسن يقف والإبصار في حدود سطر من العين التانية لمدة 3–6 شهور.',AM('Follow-up',22)],['Occlusion amblyopia حصل: نعمل إيه حسب Wills؟','نغطي العين التانية فترة قصيرة (يوم لكل سنة من العمر) ونعيد الفحص.',W('8.5',494)],['عين كسولة 20/50 أو أسوأ: نعمل إيه زيادة؟','نضارة حماية polycarbonate طول الوقت.',AM('Protection',23)],['في الحول مع amblyopia، الجراحة إمتى؟','بعد ما الإبصار يتساوى أو يوصل لأقصاه.',W('8.5',494)]],
 tf:[['العلاج ممكن ينفع في الأطفال الأكبر والمراهقين، خصوصًا لو ماتعالجوش قبل كده.',true,'',AM('Highlights',9)],['الـ binocular digital therapy أثبتت إنها أحسن من الـ patching.',false,'الأدلة لسه محدودة ومش كفاية للتوصية بيها.',AM('Dichoptic',21)],['الـ patch على النضارة أحسن من اللي بيتلزق على الجلد.',false,'اللي بيتلزق أحسن، لأن الطفل بيبص من جنب اللي على النضارة.',AM('Patching',19)]],
 num:[{q:'مدة النضارة لوحدها في دراسة الـ anisometropic amblyopia (أسابيع):',a:18,tol:0,unit:'أسبوع',src:AM('Optical correction',18)}],
 cases:[{t:'طفل 5 سنين ونظر ضعيف في عين واحدة',stem:'طفل عنده 5 سنين، اتكشف في المدرسة. إبصاره بالنضارة القديمة 20/80 في الشمال و20/20 في اليمين. مفيش حول. الـ cycloplegic refraction: اليمين +0.50، والشمال +3.50. الفحص العضوي سليم.',
  steps:[{q:'التشخيص الأرجح؟',o:['Strabismic amblyopia','Anisometropic amblyopia','Optic neuropathy','Bilateral refractive amblyopia'],a:1,why:'فرق انكسار 3 D من غير حول، والعين الأضعف هي الأعلى انكسارًا.'},
   {q:'أول خطوة في العلاج؟',o:['Patching 6 ساعات فورًا','النضارة الكاملة، ومتابعة بعد فترة تكيف','Atropine في العين الشمال','جراحة'],a:1,why:'النضارة لوحدها بتحسّن كتير، وبعدها نقيّم.'},
   {q:'بعد فترة النضارة، الإبصار 20/50 ووقف التحسن. الخطوة الجاية؟',o:['Patching ساعتين في اليوم للعين اليمين','Patching للعين الشمال','نوقف كل حاجة','نغيّر النضارة لـ +5.00'],a:0,why:'Moderate amblyopia: ساعتين في اليوم للعين السليمة.'}],src:[AM('Management',18),W('8.5',493)]}]},

{id:'p-cover',t:'Cover tests وقياس الانحراف',k:'cover uncover alternate prism tropia phoria krimsky',src:[W('A.3',1052),EX('Binocular alignment',14)],tool:'cvt',
 body:`<p><b>Cover–uncover:</b> بيكشف الـ <b>tropia</b>. نغطي عين ونبص على التانية. لو اتحركت عشان تثبّت، يبقى فيه tropia. حركة ناحية الودن (temporal) معناها eso، وناحية الأنف (nasal) exo، ولتحت hyper.</p>
 <p><b>Alternate cover:</b> بيفصل العينين ويكشف الانحراف الكلي (tropia + phoria)، بس مش بيفرّق بينهم. يتعمل بعد الـ cover–uncover.</p>
 <p><b>Prism + alternate cover:</b> نحط البريزم وقاعدته في اتجاه حركة العين، ونزوّد لحد ما الحركة توقف. ده بيقيس الانحراف <b>الكلي</b>، وهو اللي بتتحسب عليه كمية الجراحة.</p>
 <p><b>Simultaneous prism cover:</b> بيقيس الانحراف الظاهر بس (manifest)، ومفيد لو المريض عنده fusional vergence، زي الـ monofixation.</p>
 <p>القياس للبعيد والقريب بهدف بيتحكم في التكيف (accommodative target). ولو الطفل مش متعاون: corneal light reflex (Hirschberg / Krimsky).</p>`,
 mcq:[{q:'في الـ cover–uncover، العين المكشوفة اتحركت ناحية الأنف عشان تثبّت. ده:',o:['Esotropia','Exotropia','Hypertropia','Phoria'],a:1,src:W('A.3',1052)},
  {q:'أنهي اختبار بيتحسب عليه كمية جراحة الحول؟',o:['Cover–uncover','Simultaneous prism cover','Prism and alternate cover','Hirschberg'],a:2,src:EX('Binocular alignment',14)},
  {q:'الـ alternate cover test:',o:['بيفرّق بين الـ tropia والـ phoria','مش بيفرّق بين الـ tropia والـ phoria','بيتعمل قبل الـ cover–uncover','بيقيس الـ manifest بس'],a:1,src:W('A.3',1053)}],
 fc:[['اتجاه قاعدة البريزم في الـ prism cover؟','في اتجاه حركة التثبيت بتاعة العين.',W('A.3',1054)],['Simultaneous prism cover بيقيس إيه؟','الانحراف الظاهر (manifest) بس.'],['حركة لتحت في الـ cover–uncover معناها؟','Hyperdeviation.']],
 tf:[['الـ cover–uncover يتعمل قبل الـ alternate cover.',true,'',W('A.3',1053)]],
 match:{title:'وصّل الاختبار باللي بيقيسه',pairs:[['Cover–uncover','وجود tropia'],['Alternate cover','الانحراف الكلي من غير قياس'],['Prism + alternate cover','مقدار الانحراف الكلي'],['Simultaneous prism cover','الانحراف الظاهر']],src:EX('Binocular alignment',14)}},

{id:'p-eso',t:'Esotropia',k:'esotropia infantile accommodative ac/a bifocal convergence excess',src:[EX('Section I',10),W('8.6',495)],tool:'stq',
 body:`<p><b>Infantile:</b> قبل 6 شهور، زاوية كبيرة (غالبًا أكتر من 40 PD) وثابتة، وكتير cross-fixation. ممكن يظهر بعدين DVD أو latent nystagmus أو IO overaction. الحول المتقطع في أول 3 شهور ممكن يختفي لوحده، خصوصًا لو متغيّر أو أقل من 40 PD. الجراحة بدري بتحسّن النتيجة الحسية، والوصول لحدود 10 PD قبل سنتين بيزوّد فرصة الـ binocularity.</p>
 <p><b>Accommodative:</b> غالبًا من سنة لـ 4 سنين (متوسط حوالي سنتين ونص في Wills)، ومعاها hyperopia (في Wills من +3 لـ +10، والمتوسط +4.75). <b>Refractive</b> (AC/A طبيعي): النضارة الكاملة بتعدّل الحول. <b>High AC/A</b>: البعيد مظبوط بالنضارة، بس فيه eso للقريب أكتر بـ 10 PD أو أكتر (convergence excess)، وممكن bifocal +2.50 لـ +3.00.</p>
 <p><b>Partially accommodative:</b> النضارة بتحسّن بس مش بتعدّل كله، والباقي غالبًا جراحة.</p>
 <p><b>Acquired nonaccommodative:</b> نفس الزاوية بعيد وقريب. لو حادة ومعاها علامات عصبية، تقييم وأشعة بسرعة. وWills بيقول في طفل أكبر من 6 سنين نعتبرها posterior fossa لحد ما يثبت العكس.</p>
 <p><b>العلاج:</b> النضارة أولًا. الـ PPP: +1.00 D أو أكتر في طفل عنده esotropia جديدة. ولو الحول مستمر بالنضارة، نعيد الـ cycloplegic refraction قبل الجراحة. علاج الـ amblyopia قبل الجراحة. والزوايا أقل من 12 PD غالبًا مش بتتعمل جراحة.</p>`,
 mcq:[{q:'طفل عنده سنتين، esotropia 25 PD بعيد وقريب، و+4.00 في العينين. أول خطوة:',o:['جراحة BMR recession','النضارة الكاملة بعد cycloplegic refraction','Botulinum','Patching'],a:1,src:EX('Correction of refractive errors',16)},
  {q:'نفس الطفل بالنضارة: مستقيم للبعيد و20 PD eso للقريب. ده:',o:['Partially accommodative','High AC/A (convergence excess)','Divergence insufficiency','Sensory esotropia'],a:1,src:EX('Bifocals',17)},
  {q:'إيه اللي يتعمل قبل ما نقرر إن الـ esotropia فيها جزء nonaccommodative؟',o:['MRI','نعيد الـ cycloplegic refraction','Prism adaptation','نشيل النضارة'],a:1,src:EX('Follow-up',20)},
  {q:'حسب Wills، acquired comitant esotropia حادة في طفل عنده 8 سنين:',o:['نضارة ونتابع','تُعتبر posterior fossa pathology لحد ما يثبت العكس، وأشعة بسرعة','Patching','نستنى 6 شهور'],a:1,src:W('8.6',497)},
  {q:'الـ Infantile esotropia المتقطعة أو الأقل من 40 PD تحت 4 شهور:',o:['دايمًا محتاجة جراحة','ممكن تختفي لوحدها','دايمًا accommodative','دايمًا معاها amblyopia'],a:1,src:EX('Highlights',9)}],
 fc:[['Convergence excess تعريفه؟','Eso للقريب أكتر من البعيد بـ 10 PD أو أكتر، بالنضارة الكاملة.',EX('Bifocals',17)],['قوة الـ bifocal المبدئية في الـ high AC/A؟','+2.50 لـ +3.00 D، وحافته بتقسم الحدقة في الأطفال الصغيرين.',EX('Bifocals',17)],['حد النضارة في طفل عنده esotropia (PPP)؟','+1.00 D أو أكتر.',EX('Prevention',16)],['زاوية الحول اللي غالبًا مش بتتعمل لها جراحة؟','أقل من 12 PD، إلا لو حول مكتسب بأعراض.',EX('Surgery',18)]],
 tf:[['الجراحة بدري في الـ infantile esotropia بتحسّن النتيجة الحسية.',true,'',EX('Choice of therapy',16)],['علاج الـ amblyopia بيتأجل لحد بعد جراحة الحول.',false,'بيبدأ قبل الجراحة غالبًا.',EX('Amblyopia treatment',18)]],
 num:[{q:'متوسط الـ hyperopia في الـ refractive accommodative esotropia حسب Wills (D):',a:4.75,tol:0,unit:'D',src:W('8.6',497)}],
 cases:[{t:'طفلة بدأ عندها حول بعد دور برد',stem:'طفلة عندها سنتين ونص، أهلها لاحظوا حول للداخل متقطع بدأ بعد دور حرارة من شهرين، وبيزيد لما تبص على حاجة قريبة أو تكون تعبانة. الإبصار بالـ LEA كويس في العينين. الحركات كاملة.',
  steps:[{q:'أهم فحص دلوقتي؟',o:['MRI مخ','Cycloplegic refraction','Forced duction','ERG'],a:1,why:'الصورة دي نموذجية للـ accommodative esotropia، والـ hyperopia هي المفتاح.'},
   {q:'الـ refraction: +4.50 في العينين. العلاج؟',o:['النضارة الكاملة طول الوقت','نص النضارة','Bifocal بس','جراحة'],a:0,why:'تحت 6 سنين النضارة الكاملة.'},
   {q:'بعد شهرين: مستقيمة للبعيد، وفيه 18 PD eso للقريب. الاختيار؟',o:['Bifocal +2.50 لـ +3.00','نشيل النضارة','BLR recession','Atropine'],a:0,why:'High AC/A: bifocal اختيار، وفيه اختيارات تانية حسب الجرّاح.'}],src:[EX('Accommodative esotropia',10),W('8.6',499)]}]},

{id:'p-exo',t:'Exotropia',k:'intermittent exotropia control convergence insufficiency divergence excess',src:[EX('Section II',21),W('8.7',501)],tool:'stq',
 body:`<p><b>Intermittent exotropia</b> أشهر نوع عند الأطفال، وغالبًا قبل 3–5 سنين. بتظهر مع التعب أو المرض أو السرحان، والطفل ممكن يقفل عين في الشمس. الـ amblyopia فيها مش شائعة، فلو الإبصار ضعيف من غير سبب واضح ندوّر على تشخيص تاني.</p>
 <p><b>الـ control (Wills):</b> good لو العين بتخرج بعد الـ cover بس وبترجع بسرعة. fair لو بترجع بعد رمشة أو إعادة تثبيت. poor لو بتخرج لوحدها وتفضل فترة.</p>
 <p><b>الأنواع:</b> basic (بعيد = قريب)، true divergence excess (البعيد أكبر حتى بعد تغطية عين)، simulated divergence excess (بيتساووا بعد 30 دقيقة patch test)، وconvergence insufficiency type (القريب أكبر). لو البعيد أكبر بـ 10 PD أو أكتر، نجرب عدسات −2.00 على النضارة. لو البعيد قلّ كتير يبقى high AC/A، وفيه خطر esotropia للقريب بعد الجراحة.</p>
 <p><b>العلاج:</b> الأطفال الصغيرين بـ control كويس نتابعهم من غير جراحة، لأن التدهور قليل. نصحح الـ myopia حتى لو خفيفة، وما نصححش الـ hyperopia الخفيفة. والـ overminus والـ patching ممكن يساعدوا. الجراحة لو بقت ثابتة أو شبه ثابتة، أو الـ stereo قلّ، أو أثرت على الطفل اجتماعيًا. BLR recession والـ unilateral recess-resect الاتنين فعّالين.</p>
 <p><b>Convergence insufficiency:</b> exo للقريب، وNPC بعيد، وأعراض مع القراية. التمارين بتحسّن الأعراض.</p>`,
 mcq:[{q:'طفل عنده 4 سنين، X(T) بـ control كويس و stereo طبيعي. الأنسب:',o:['جراحة فورًا','متابعة من غير جراحة','نضارة +2.00','Botulinum'],a:1,src:EX('Management',24)},
  {q:'إيه اللي نعمله لو الانحراف للبعيد أكبر من القريب بـ 10 PD أو أكتر؟',o:['نضارة plus','عدسات −2.00 فوق النضارة لتقييم الـ AC/A','MRI','نوقف القياس'],a:1,src:EX('Surgery',25)},
  {q:'العين بتخرج بعد الـ cover وبترجع بعد رمشة. الـ control:',o:['Good','Fair','Poor','Phoria'],a:1,src:W('8.7',502)},
  {q:'تصحيح الـ hyperopia الخفيفة في الـ intermittent exotropia:',o:['مستحسن دايمًا','مش مستحسن عمومًا لأنه ممكن يسوء الـ control','لازم overcorrection','ملوش علاقة'],a:1,src:EX('Correction of refractive errors',24)}],
 fc:[['Simulated divergence excess؟','البعيد أكبر في الأول، وبعد patch test يتساووا.',W('8.7',503)],['دواعي الجراحة في الـ X(T)؟','بقت ثابتة أو شبه ثابتة، أو stereo قلّ، أو تأثير اجتماعي.',EX('Highlights',9)],['نسبة التدهور في الأطفال من 12 لـ 35 شهر في 3 سنين متابعة؟','28%، ومن 3 لـ 10 سنين 15%.',EX('Natural history',22)]],
 tf:[['الـ amblyopia الشديدة شائعة في الـ intermittent exotropia.',false,'مش شائعة.',EX('Intermittent exotropia',21)],['BLR recession والـ unilateral recess-resect ليهم نتايج متقاربة في الـ basic X(T).',true,'',EX('Surgery',26)]],
 cases:[{t:'طفل بيقفل عين في الشمس',stem:'طفل عنده 5 سنين، أهله شايفين عينه بتخرج لبرة لما يكون سرحان أو تعبان، وبيقفل عين في الشمس. الإبصار 20/25 في العينين. الانحراف 25 PD للبعيد و10 PD للقريب.',
  steps:[{q:'التشخيص المبدئي؟',o:['Convergence insufficiency','Intermittent exotropia، divergence excess pattern','Sensory exotropia','Duane type 2'],a:1,why:'البعيد أكبر من القريب بأكتر من 10 PD.'},
   {q:'الخطوة الجاية قبل أي قرار جراحي؟',o:['Patch test 30 دقيقة، ثم عدسات −2.00 للقريب','MRI','Atropine','Bifocal'],a:0,why:'نفرّق true من simulated divergence excess، ونستبعد الـ high AC/A.'},
   {q:'بعد الـ patch test القريب بقى 24 PD. ده:',o:['True divergence excess','Simulated divergence excess','High AC/A','Basic'],a:1,why:'القريب بقى قد البعيد بعد التغطية.'}],src:[W('8.7',502),EX('Surgery',25)]}]},

{id:'p-syn',t:'Strabismus syndromes',k:'duane brown mobius monocular elevation deficiency congenital fibrosis',src:[W('8.8',506)],
 body:`<p><b>Duane syndrome:</b> خلقي، غالبًا في عين واحدة (85%). الـ globe بيرجع لورا والفتحة بتضيق مع الـ adduction، وممكن upshoot أو downshoot.</p>
 <ul><li><b>Type 1 (الأشهر):</b> الـ abduction محدود، وغالبًا esotropia، والوش لافف ناحية العين المصابة.</li><li><b>Type 2 (الأقل):</b> الـ adduction محدود، وغالبًا exotropia، والوش لافف بعيد عن العين المصابة.</li><li><b>Type 3:</b> الاتنين محدودين، وglobe retraction واضح.</li></ul>
 <p><b>Brown syndrome:</b> الـ elevation محدود في الـ adduction، وطبيعي في الـ abduction. غالبًا العينين مستقيمين قدام. خلقي غالبًا، وممكن مكتسب حوالين الـ trochlea. في العينين في 10%. والـ forced duction بيأكده.</p>
 <p><b>Monocular elevation deficiency:</b> الـ elevation محدود في كل الاتجاهات. الـ forced duction إيجابي لو السبب IR restriction، وسلبي لو paresis في الـ SR والـ IO.</p>
 <p><b>Möbius:</b> شلل العصب السادس والسابع، وغالبًا esotropia. <b>Congenital fibrosis:</b> العضلات متليّفة، ptosis، والعينين لتحت، والطفل بيرفع دقنه. ويُنصح بتحليل جيني.</p>
 <p>العلاج لو فيه وضع راس واضح أو amblyopia.</p>`,
 mcq:[{q:'طفل عنده esotropia وabduction محدود في عين، والـ globe بيرجع مع الـ adduction، ووشه لافف ناحية العين دي:',o:['Duane type 1','Duane type 2','Sixth nerve palsy','Brown'],a:0,src:W('8.8',506)},
  {q:'Elevation محدود في الـ adduction بس، وطبيعي في الـ abduction:',o:['Brown syndrome','IO palsy فقط','Duane type 3','Möbius'],a:0,src:W('8.8',506)},
  {q:'Monocular elevation deficiency مع forced duction إيجابي معناها:',o:['Inferior rectus restriction','Superior rectus paresis','IO paresis','Brown'],a:0,src:W('8.8',507)}],
 fc:[['Möbius syndrome؟','شلل العصب السادس والسابع، وغالبًا esotropia.'],['Duane في عين واحدة بنسبة كام؟','حوالي 85%.'],['Brown في العينين بنسبة كام؟','حوالي 10%.']],
 match:{title:'وصّل المتلازمة بأهم علامة',pairs:[['Duane type 2','Adduction محدود و exotropia'],['Brown','Elevation محدود في الـ adduction'],['Möbius','شلل العصب السادس والسابع'],['Congenital fibrosis','العينين لتحت ورفع الدقن']],src:W('8.8',506)}},

{id:'p-leuk',t:'Leukocoria وretinoblastoma',k:'leukocoria retinoblastoma coats toxocara pfv white reflex',src:[W('8.1',472)],
 body:`<p><b>Leukocoria</b> انعكاس أبيض من الحدقة، وأول حاجة لازم نستبعدها <b>retinoblastoma</b>.</p>
 <ul><li><b>Retinoblastoma:</b> كتلة بيضا (endophytic أو exophytic أو diffuse)، والعين حجمها طبيعي، والكتاراكت مش شائع. التشخيص غالبًا تحت 5 سنين، والمتوسط 18 شهر. تاريخ عائلي في حوالي 10%. الـ MRI أفضل من الـ CT عشان نقلل الإشعاع. وممنوع الـ AC paracentesis لأنه ممكن ينشر الورم.</li><li><b>Toxocariasis:</b> granuloma أو endophthalmitis، غالبًا عين واحدة، من 6 شهور لـ 10 سنين، وتاريخ لعب مع جراوي أو أكل تراب. والـ ELISA إيجابي.</li><li><b>Coats:</b> aneurysms في الأوعية وexudate أصفر (xanthocoria)، غالبًا ولاد وعين واحدة، ومفيش تاريخ عائلي.</li><li><b>PFV:</b> عين صغيرة، وstalk من العصب للعدسة، وكتاراكت، وغالبًا عين واحدة.</li><li>وكمان: pediatric cataract، وROP، وastrocytoma، وcoloboma، وFEVR، وغيرهم.</li></ul>
 <p><b>الفحص:</b> قطر القرنية (عين صغيرة؟)، والقزحية (neovascularization؟)، وفحص قاع موسّع، وB-scan لو مفيش رؤية (calcification أو stalk)، وEUA لو بنفكر في retinoblastoma.</p>`,
 mcq:[{q:'طفل عنده 18 شهر، leukocoria، العين حجمها طبيعي، وB-scan فيه calcification. الأرجح:',o:['PFV','Retinoblastoma','Coats','Toxocariasis'],a:1,src:W('8.1',472)},
  {q:'إجراء ممنوع لو بنشك في retinoblastoma:',o:['B-scan','MRI','AC paracentesis','EUA'],a:2,src:W('8.1',476)},
  {q:'عين صغيرة مع stalk من العصب لورا العدسة وكتاراكت:',o:['PFV','Retinoblastoma','Coats','ROP'],a:0,src:W('8.1',474)},
  {q:'ولد عنده 6 سنين، xanthocoria وexudate أصفر تحت الشبكية وaneurysms في الأطراف:',o:['Coats disease','Toxocariasis','Retinoblastoma','FEVR'],a:0,src:W('8.1',473)}],
 fc:[['متوسط سن تشخيص الـ retinoblastoma؟','18 شهر، وغالبًا تحت 5 سنين.'],['ليه الـ MRI أفضل في الـ retinoblastoma؟','عشان نقلل الإشعاع بسبب خطر أورام تانية بعدين.'],['تاريخ يخلّيك تفكر في toxocariasis؟','لعب مع جراوي أو أكل تراب.']],
 tf:[['الكتاراكت شائعة في الـ retinoblastoma.',false,'مش شائعة، والعين حجمها طبيعي.',W('8.1',473)],['الـ Coats disease غالبًا في العينين.',false,'نادرًا في العينين.',W('8.1',473)]],
 num:[{q:'نسبة الـ retinoblastoma اللي فيها تاريخ عائلي تقريبًا (%):',a:10,tol:0,unit:'%',src:W('8.1',473)}]},

{id:'p-rop',t:'Retinopathy of prematurity (ROP)',k:'rop prematurity zone stage plus type 1 screening anti-vegf fevr',src:[W('8.2',477),W('8.3',486)],
 body:`<p><b>الخطر:</b> مبتسر، خصوصًا ≤ 30 أسبوع، أو وزن ≤ 1500 جم، والأكسجين، والـ sepsis، وغيرهم.</p>
 <p><b>Zones:</b> Zone I دايرة نص قطرها ضعف المسافة بين الديسك والفوفيا (أسوأ تشخيص). Zone II لحد الـ ora من ناحية الأنف. Zone III الباقي من ناحية الودن.</p>
 <p><b>Stages:</b> 1 demarcation line، 2 ridge، 3 ridge مع neovascularization، 4A انفصال جزئي من غير الفوفيا، 4B جزئي فيه الفوفيا، و5 انفصال كامل. <b>Plus disease:</b> تمدد والتواء الأوعية في الـ posterior pole. والـ aggressive ROP بيجري بسرعة لـ stage 5.</p>
 <p><b>Type 1 (يتعالج):</b> Zone I أي stage مع plus، أو Zone I stage 3 من غير plus، أو Zone II stage 2–3 مع plus. <b>Type 2 (متابعة قريبة):</b> Zone I stage 1–2 من غير plus، أو Zone II stage 3 من غير plus.</p>
 <p><b>الفحص:</b> ≤ 1500 جم أو ≤ 30 أسبوع. أول فحص عند 31–32 أسبوع postmenstrual أو 4 أسابيع بعد الولادة، أيهما أبعد. <b>العلاج:</b> ليزر خلال 48–72 ساعة، أو anti-VEGF خصوصًا للـ aggressive في Zone I أو posterior Zone II، مع متابعة أطول بسبب الرجوع المتأخر.</p>
 <p><b>FEVR</b> شبهها بس وراثية، وغالبًا مش متماثلة، ومن غير تاريخ ولادة مبكرة.</p>`,
 keys:[['Screening','≤ 1500 g أو ≤ 30 أسبوع'],['أول فحص','31–32 أسبوع PMA أو 4 أسابيع بعد الولادة (الأبعد)'],['Type 1','يتعالج خلال 48–72 ساعة'],['Zone I','ضعف مسافة الديسك–الفوفيا حوالين الديسك']],
 mcq:[{q:'مولود 27 أسبوع. أول فحص ROP:',o:['بعد 4 أسابيع من الولادة (31 أسبوع PMA)','عند 31–32 أسبوع PMA أو 4 أسابيع بعد الولادة، أيهما أبعد','عند الخروج من الحضانة','عند 40 أسبوع'],a:1,src:W('8.2',483)},
  {q:'أنهي حالة Type 1 ROP؟',o:['Zone II stage 3 من غير plus','Zone I stage 1 من غير plus','Zone II stage 2 مع plus','Zone III stage 2'],a:2,src:W('8.2',482)},
  {q:'Stage 4B معناها:',o:['انفصال جزئي من غير الفوفيا','انفصال جزئي فيه الفوفيا','انفصال كامل','Ridge مع neovascularization'],a:1,src:W('8.2',479)},
  {q:'حاجة بتفرّق FEVR عن ROP:',o:['وجود neovascularization','تاريخ عائلي ومفيش ولادة مبكرة','الإصابة من ناحية الودن','ممكن تعمل انفصال'],a:1,src:W('8.3',486)}],
 fc:[['Plus disease؟','تمدد والتواء أوردة وشرايين الـ posterior pole.'],['Type 1 ROP بيتعالج خلال قد إيه؟','48–72 ساعة.',W('8.2',483)],['مشكلة الـ anti-VEGF في الـ ROP؟','ممكن الـ ROP يرجع متأخر، فالمتابعة أطول.',W('8.2',484)],['أطفال اتعالجوا من ROP بيتابعوا قد إيه؟','سنويًا طول العمر.',W('8.2',485)]],
 tf:[['Zone I ليها أسوأ تشخيص.',true,'',W('8.2',478)],['الـ cryotherapy مفضّلة على الليزر.',false,'الليزر مفضّل.',W('8.2',483)]],
 match:{title:'وصّل الـ stage بوصفها',pairs:[['Stage 1','Demarcation line مسطحة'],['Stage 2','Ridge'],['Stage 3','Ridge مع neovascularization'],['Stage 5','انفصال كامل']],src:W('8.2',479)},
 cases:[{t:'مولود مبتسر في الحضانة',stem:'مولود 26 أسبوع ووزنه 850 جم، في فحصه عند 34 أسبوع PMA: Zone II، stage 2، والأوعية في الـ posterior pole متمددة وملتوية بوضوح في الربعين.',
  steps:[{q:'التصنيف؟',o:['Type 2 ROP','Type 1 ROP','Pre-plus فقط','مش ROP'],a:1,why:'Zone II stage 2 مع plus = Type 1.'},
   {q:'الخطوة الجاية؟',o:['متابعة بعد أسبوعين','علاج خلال 48–72 ساعة','متابعة بعد 3 أسابيع','نوقف الفحص'],a:1},
   {q:'لو اتعالج بـ anti-VEGF، إيه اللي لازم يتعمل؟',o:['نوقف الفحص بعد أسبوع','متابعة ممتدة بسبب خطر الرجوع المتأخر','MRI','نضارة فورًا'],a:1}],src:[W('8.2',482)]}]},

{id:'p-blind',t:'الرضيع اللي مش بيشوف في العينين',k:'blind infant nystagmus leber optic nerve hypoplasia cvi septo-optic',src:[W('8.4',488)],
 body:`<p><b>العلامات:</b> حركات عين تايهة تبدأ حوالي 4–8 أسابيع، ورد فعل حدقة ضعيف للنور (في الرضع ≥ 31 أسبوع)، ومش بيثبّت ولا بيتابع بعد 4 شهور من العمر المصحح.</p>
 <p><b>والفحص فيه حاجة:</b> retinoblastoma في العينين، وROP، وكتاراكت كثيفة في العينين، وaniridia، وalbinism، و<b>optic nerve hypoplasia</b> (double-ring sign). لو في العينين ممكن septo-optic dysplasia، فنعمل MRI والـ hypothalamic–pituitary area مهمة. وكمان congenital motor nystagmus (الإبصار غالبًا 20/60 أو أحسن).</p>
 <p><b>والفحص طبيعي:</b> <b>Leber congenital amaurosis</b> (الـ ERG مطفي أو مسطح)، وCSNB، وachromatopsia (photophobia، وإبصار حوالي 20/200، والـ photopic ERG ضعيف)، و<b>cortical visual impairment</b> (من أشهر الأسباب في الدول المتقدمة)، وdelayed visual maturation (النظر بيتطور بين 4 و12 شهر).</p>
 <p><b>الفحص:</b> التاريخ، والـ fixation، والحدقة، والـ nystagmus، والـ transillumination، والقاع، والـ cycloplegic refraction، وERG. والـ MRI لو فيه علامات عصبية أو optic nerve hypoplasia أو optic atrophy.</p>`,
 mcq:[{q:'رضيع عنده nystagmus وفحص قاع طبيعي وERG مسطح:',o:['Leber congenital amaurosis','Delayed visual maturation','CVI','Optic nerve hypoplasia'],a:0,src:W('8.4',490)},
  {q:'Optic nerve hypoplasia في العينين. الفحص المهم:',o:['MRI مع اهتمام بالـ hypothalamic–pituitary area','ERG بس','نضارة ونتابع','EUA'],a:0,src:W('8.4',489)},
  {q:'رضيع فحصه العصبي والـ ERG طبيعيين، والنظر بيتحسن تدريجيًا لحد سنة:',o:['Delayed visual maturation','LCA','Achromatopsia','CSNB'],a:0,src:W('8.4',490)}],
 fc:[['Double-ring sign؟','علامة الـ optic nerve hypoplasia.'],['Achromatopsia أهم علاماتها؟','Photophobia شديدة، وإبصار حوالي 20/200، وphotopic ERG ضعيف، والـ scotopic طبيعي.'],['Septo-optic dysplasia بترتبط بإيه؟','Optic nerve hypoplasia في العينين، وعيوب في منتصف المخ، ونقص هرمونات.']],
 tf:[['الـ CVI من أشهر أسباب ضعف النظر عند الأطفال في الدول المتقدمة.',true,'',W('8.4',490)]]},

{id:'p-neo',t:'Ophthalmia neonatorum',k:'neonatal conjunctivitis gonorrhea chlamydia herpes chemical',src:[W('8.9',508)],
 body:`<p>إفرازات من العين في أول شهر مع احمرار. التوقيت بيساعد في التشخيص:</p>
 <ul><li><b>Chemical:</b> خلال ساعات من قطرة الوقاية، وما بتكملش أكتر من 24–36 ساعة.</li><li><b>N. gonorrhoeae:</b> بعد 3–4 أيام. إفرازات كتير، وchemosis، وممكن قرحة وثقب في القرنية بسرعة. Gram-negative intracellular diplococci.</li><li><b>Chlamydia:</b> بعد 1–2 أسبوع. إفرازات mucoid، وممكن pseudomembranes.</li><li><b>HSV:</b> عتامة قرنية، وdendrite ممكن تكبر بسرعة.</li></ul>
 <p><b>الفحص:</b> Gram وGiemsa، ومزارع، وPCR للـ chlamydia، وتقييم عام.</p>
 <p><b>نقط مهمة في العلاج (التفاصيل والجرعات في المرجع):</b> الكلاميديا محتاجة علاج systemic، والقطرة لوحدها مش كفاية، لأن من غير علاج كافي ممكن يحصل otitis أو pneumonia. والسيلان: دخول مستشفى، وفحص للانتشار، وcephalosporin systemic، وغسيل بمحلول ملحي. والـ HSV في حديث الولادة: acyclovir وريدي. والأم وشريكها يتعالجوا.</p>`,
 mcq:[{q:'مولود عمره 3 أيام، إفرازات صديدية كتير وchemosis شديد. الأرجح:',o:['Chemical','N. gonorrhoeae','Chlamydia','HSV'],a:1,src:W('8.9',508)},
  {q:'ليه الكلاميديا عند حديث الولادة محتاجة علاج systemic؟',o:['عشان القرنية','لأن القطرة لوحدها مش فعّالة، وممكن otitis أو pneumonia','عشان الحساسية','مش محتاجة'],a:1,src:W('8.9',510)},
  {q:'Conjunctivitis خلال ساعات من قطرة الوقاية:',o:['Chemical','Chlamydia','Gonococcal','Staph'],a:0,src:W('8.9',508)}],
 fc:[['توقيت الـ chlamydial ophthalmia neonatorum؟','1–2 أسبوع بعد الولادة.'],['Gram stain في السيلان؟','Gram-negative intracellular diplococci.'],['HSV عند حديث الولادة بيتعالج إزاي؟','Acyclovir وريدي، حتى لو الإصابة شكلها في العين بس.',W('8.9',511)]],
 match:{title:'وصّل السبب بتوقيته',pairs:[['Chemical','خلال ساعات'],['N. gonorrhoeae','3–4 أيام'],['Chlamydia','1–2 أسبوع']],src:W('8.9',508)}},

{id:'p-nldo',t:'انسداد مجرى الدمع الخلقي',k:'nasolacrimal duct obstruction probing crigler dacryocele',src:[W('8.10',512)],
 body:`<p>دموع وإفرازات على الرموش، والعين بيضا، وإفرازات بترجع من الـ punctum مع الضغط على الـ sac. بيبدأ في أول 3 شهور، وفي العينين حوالي 20%. السبب غشاء عند الـ valve of Hasner.</p>
 <p><b>لازم نستبعد congenital glaucoma</b>: دموع مع photophobia وblepharospasm وعتامة قرنية وعين كبيرة.</p>
 <p><b>Dacryocele:</b> كتلة زرقا تحت الـ medial canthus في أول أسبوع. لو في أول شهر محتاجة تدخل بسرعة، لخطر sepsis أو meningitis.</p>
 <p><b>العلاج:</b> مساج على الـ sac 4 مرات في اليوم، ومضاد حيوي موضعي لو فيه إفرازات، وsystemic لو dacryocystitis. أغلب الحالات بتفتح لوحدها بين 6 شهور وسنة. الـ probing بعد سنة، أو قبلها لو التهابات متكررة. ومتابعة سنوية 3–4 سنين لخطر الـ anisometropic amblyopia.</p>`,
 mcq:[{q:'إمتى نفكر في الـ probing في انسداد مجرى الدمع الخلقي؟',o:['أول شهر','بعد سنة، أو قبل كده لو التهابات متكررة','بعد 5 سنين','مش محتاج أبدًا'],a:1,src:W('8.10',513)},
  {q:'رضيع عنده دموع وphotophobia وقرنية معتمة. أول حاجة:',o:['مساج','استبعاد congenital glaucoma','Probing','مضاد حيوي'],a:1,src:W('8.10',512)}],
 fc:[['Dacryocele في أول شهر: ليه مستعجلة؟','خطر sepsis أو meningitis.'],['مكان الغشاء في الـ CNLDO؟','عند الـ valve of Hasner.']],
 tf:[['أغلب الحالات بتفتح لوحدها قبل سنة.',true,''],['مفيش علاقة بين الـ CNLDO والـ amblyopia.',false,'فيه خطر anisometropic amblyopia، فالمتابعة سنوية.',W('8.10',513)]]},

{id:'p-ptosis',t:'Congenital ptosis',k:'congenital ptosis levator frontalis blepharophimosis marcus gunn',src:[W('8.11',514)],
 body:`<p><b>Simple congenital:</b> من الولادة وثابتة. الـ levator متليّف، فالـ levator function ضعيفة، والـ ptosis أقل في الـ downgaze، وغالبًا lagophthalmos.</p>
 <p><b>Blepharophimosis syndrome:</b> blepharophimosis وtelecanthus وepicanthus وptosis شديدة في العينين، وautosomal dominant. <b>Marcus Gunn jaw winking:</b> الجفن بيتحرك مع المضغ. <b>Horner:</b> ptosis 2–3 مم وanisocoria، وفي الأطفال ممكن birth trauma أو neuroblastoma.</p>
 <p><b>أهم حاجة:</b> الـ amblyopia، وأشهر سبب ليه مع الـ ptosis هو الـ astigmatism والـ anisometropia، مش الـ occlusion بس. فالـ cycloplegic refraction أساسي.</p>
 <p><b>الجراحة:</b> دواعيها الأساسية الـ amblyopia ووضع الراس. لو الـ levator function ضعيفة: frontalis suspension. ولو متوسطة أو كويسة: levator resection. والـ blepharophimosis: frontalis.</p>`,
 mcq:[{q:'أشهر سبب للـ amblyopia مع الـ congenital ptosis:',o:['Occlusion فقط','Astigmatism / anisometropia','Strabismus','Nystagmus'],a:1,src:W('8.11',516)},
  {q:'Simple congenital ptosis والـ levator function ضعيفة. الجراحة:',o:['Levator resection','Frontalis suspension','Müller resection','مفيش'],a:1,src:W('8.11',516)},
  {q:'الجفن بيرتفع مع المضغ:',o:['Marcus Gunn jaw winking','Horner','Blepharophimosis','Third nerve'],a:0,src:W('8.11',515)}],
 fc:[['الدواعي الأساسية لجراحة الـ congenital ptosis؟','Amblyopia ووضع راس غير طبيعي.'],['Horner خلقي بيرتبط بإيه؟','Iris heterochromia.']],
 tf:[['في الـ simple congenital ptosis الـ ptosis بيزيد في الـ downgaze.',false,'بيقل في الـ downgaze، ومعاه lagophthalmos.',W('8.11',514)]]},

{id:'p-cat',t:'Pediatric cataract',k:'congenital cataract galactosemia rubella lamellar polar timing surgery',src:[W('8.12',517),AM('Deprivation',10),W('8.5',494)],
 body:`<p><b>العلامات:</b> leukocoria، أو red reflex غايب أو مش متماثل، وnystagmus، وحول. الكتاراكت لوحدها مش بتعمل RAPD.</p>
 <p><b>الأسباب:</b> idiopathic (الأشهر)، ووراثي (غالبًا autosomal dominant)، وgalactosemia (oil droplet، وممكن ترجع بالأكل)، وrubella (pearly white nuclear)، وLowe وAlport، وPFV (عين صغيرة).</p>
 <p><b>الأنواع:</b> lamellar (zonular) أشهر نوع خلقي. anterior polar صغيرة ومش بتكبر، بس ممكن تعمل anisometropia. posterior polar ممكن تكبر.</p>
 <p><b>هل مهمة بصريًا؟</b> لو 3 مم أو أكتر غالبًا بتأثر. والـ retinoscopic reflex الباهت علامة إنها مهمة.</p>
 <p><b>التوقيت:</b> Wills بيقول الكتاراكت في عين واحدة تتشال في أول 6 أسابيع، وفي العينين في أول 10 أسابيع. والـ Amblyopia PPP بتقول النتيجة أحسن لو اتشالت والتصحيح البصري بدأ قبل شهرين. وبعدها علاج الـ amblyopia مهم جدًا. والطفل بعد عملية الكتاراكت معرّض للجلوكوما طول عمره.</p>`,
 mcq:[{q:'كتاراكت خلقي كثيفة في عين واحدة. التوقيت المثالي حسب Wills:',o:['أول 6 أسابيع','6 شهور','سنة','بعد 3 سنين'],a:0,src:W('8.5',494)},
  {q:'أشهر نوع كتاراكت خلقي:',o:['Nuclear','Lamellar (zonular)','Posterior subcapsular','Anterior polar'],a:1,src:W('8.12',519)},
  {q:'كتاراكت قطرها 2 مم في طفل:',o:['مش بتعمل أي مشكلة أبدًا','ممكن تعمل amblyopia بسبب anisometropia','لازم تتشال فورًا','بتعمل RAPD'],a:1,src:W('8.12',520)},
  {q:'كتاراكت في العينين: إيه الخطوة المهمة زيادة؟',o:['تقييم عند طبيب أطفال لسبب وراثي أو metabolic','MRI','ERG','لا شيء'],a:0,src:W('8.12',520)}],
 fc:[['Galactosemia شكل الكتاراكت؟','Oil droplet، وممكن ترجع بتغيير الأكل.'],['Rubella: شكل الكتاراكت؟','Pearly white nuclear.'],['بعد عملية كتاراكت أطفال، خطر إيه طول العمر؟','الجلوكوما.',W('8.13',523)]],
 tf:[['الكتاراكت لوحدها بتعمل RAPD.',false,'',W('8.12',518)],['أطفال الـ rubella لازم يتعزلوا عن الحوامل.',true,'',W('8.12',521)]],
 num:[{q:'الكتاراكت في العينين تتشال خلال كام أسبوع (Wills)؟',a:10,tol:0,unit:'أسبوع',src:W('8.5',494)}]},

{id:'p-glc',t:'Congenital / infantile glaucoma',k:'congenital glaucoma buphthalmos haab goniotomy corneal diameter',src:[W('8.13',521)],
 body:`<p><b>الكلاسيكي:</b> دموع، وphotophobia، وblepharospasm، وعتامة قرنية، وعين كبيرة (buphthalmos). وفي العينين في 80%.</p>
 <p><b>العلامات:</b> قطر قرنية أفقي أكبر من 12 مم قبل سنة، وcorneal edema، و<b>Haab striae</b> (شقوق أفقية أو منحنية في الـ Descemet)، وضغط عالي، وcup كبير، وaxial myopia.</p>
 <p><b>التشخيص التفريقي:</b> megalocornea (أكبر من 13 مم وكل الباقي طبيعي)، وforceps injury (شقوق رأسية أو مائلة وقطر طبيعي)، وCHED، وCNLDO (من غير photophobia).</p>
 <p><b>EUA:</b> الـ axial length الطبيعي حوالي 17 مم عند الولادة، و20 مم عند سنة. التخدير ممكن يقلل الضغط (halothane)، والـ ketamine ممكن يزوّده.</p>
 <p><b>العلاج:</b> جراحي أساسًا (goniotomy أو GATT أو trabeculotomy). والأدوية مؤقتة. والـ <b>brimonidine ممنوع تحت سنتين</b> بسبب apnea وhypotension. والـ amblyopia أشهر سبب لضعف النظر في جلوكوما الأطفال.</p>`,
 mcq:[{q:'قطر قرنية 12.5 مم في رضيع 6 شهور مع photophobia:',o:['طبيعي','مؤشر لـ congenital glaucoma','Microcornea','Megalocornea أكيد'],a:1,src:W('8.13',522)},
  {q:'دواء جلوكوما ممنوع تحت سنتين:',o:['Timolol 0.25%','Brimonidine','Dorzolamide','Latanoprost'],a:1,src:W('8.13',525)},
  {q:'شقوق Descemet رأسية بعد ولادة صعبة، والقطر طبيعي:',o:['Haab striae','Forceps injury','CHED','Megalocornea'],a:1,src:W('8.13',522)},
  {q:'الإجراء المفضّل لو القرنية شفافة:',o:['Trabeculectomy','Goniotomy أو GATT','Cyclophotocoagulation','Tube أولًا'],a:1,src:W('8.13',525)}],
 fc:[['Axial length الطبيعي عند سنة؟','حوالي 20 مم (17 مم عند الولادة).',W('8.13',524)],['أشهر سبب لضعف النظر في جلوكوما الأطفال؟','Amblyopia.'],['دواء تخدير بيزوّد الضغط في الـ EUA؟','Ketamine (وكمان succinylcholine والـ intubation).',W('8.13',525)]],
 num:[{q:'الـ congenital glaucoma في العينين بنسبة كام (%)؟',a:80,tol:0,unit:'%'}]},

{id:'p-asd',t:'Anterior segment dysgenesis',k:'axenfeld rieger peters aniridia wagr microspherophakia coloboma',src:[W('8.14',526)],
 body:`<ul><li><b>Posterior embryotoxon:</b> Schwalbe line بارز. ممكن يبقى طبيعي، أو مع Axenfeld–Rieger أو Alagille.</li><li><b>Axenfeld–Rieger:</b> من embryotoxon لحد polycoria وcorectopia. جلوكوما في 50%. الجينات PITX2 وFOXC1. ومعاه سنان صغيرة، وجلد زيادة حوالين السرة.</li><li><b>Peters anomaly:</b> عتامة مركزية بعيب خلفي في القرنية. تلت الحالات معاها مشاكل systemic.</li><li><b>Aniridia:</b> في العينين تقريبًا كاملة، ومعاها جلوكوما وfoveal hypoplasia وnystagmus. PAX6. لو جزء من deletion أكبر: <b>WAGR</b>. الحالات الـ sporadic فيها خطر Wilms حوالي 30%، فنعمل renal US كل 6 شهور لحد 7–8 سنين (كل 3 شهور لو الـ WT1 مشمول).</li><li><b>Microspherophakia:</b> عدسة صغيرة كروية، ممكن تتحرك وتعمل جلوكوما. ومعاها Weill–Marchesani.</li><li><b>Iris coloboma:</b> فجوة inferonasal.</li></ul>
 <p>المتابعة كل 6 شهور طول العمر للجلوكوما.</p>`,
 mcq:[{q:'طفل sporadic aniridia. أهم فحص systemic:',o:['Echo','Renal ultrasound دوري لخطر Wilms','EEG','Hearing test'],a:1,src:W('8.14',530)},
  {q:'نسبة الجلوكوما في Axenfeld–Rieger:',o:['5%','25%','50%','90%'],a:2,src:W('8.14',527)},
  {q:'عدسة صغيرة كروية ممكن تتحرك للـ AC:',o:['Microspherophakia','Lenticonus','Peters type 2','Coloboma'],a:0,src:W('8.14',528)}],
 fc:[['WAGR؟','Wilms tumor، وaniridia، وgenital anomalies، وintellectual disability.'],['Anterior lenticonus بيرتبط بإيه؟','Alport syndrome.',W('8.14',529)],['شكل الـ iris coloboma النموذجي؟','فجوة inferonasal.']],
 tf:[['الـ Pilocarpine علاج أساسي للجلوكوما في الـ anterior segment dysgenesis.',false,'مش فعّال ومش بيتستخدم.',W('8.14',530)]]}
]};
