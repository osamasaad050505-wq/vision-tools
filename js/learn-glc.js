'use strict';
/* Glaucoma course — paraphrased from Wills Eye Manual 9th ed., chapter 9 (pages = full-book PDF pages) */
Object.assign(SRC,{
  poagp:{n:'AAO Primary Open-Angle Glaucoma PPP (2026)',d:'AAO Glaucoma Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/primary-open-angle-glaucoma-ppp'},
  pacdp:{n:'AAO Primary Angle-Closure Disease PPP',d:'AAO Glaucoma Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/primary-angle-closure-disease-ppp'}
});
LIBKEYS.push('poagp','pacdp');
const PG=(s,p)=>({k:'poagp',s,p}),PA=(s,p)=>({k:'pacdp',s,p});
const DIFF=(t)=>`<div style="background:color-mix(in srgb,var(--amber) 14%,transparent);border-radius:12px;padding:10px 12px;margin-top:12px"><b>اختلاف بين المصادر:</b> ${t}</div>`;
const GLC={id:'glc',t:'Glaucoma',lessons:[
{id:'g-poag1',t:'POAG: التشخيص والفحص',k:'poag open angle glaucoma cupping ddls visual field cct oct',src:[W('9.1',532),W('9.1 Workup',537),PG('Highlights',11)],tool:'iop',
 body:`<p>غالبًا من غير أعراض لحد مراحل متأخرة، وفي العينين بس ممكن يبقى مش متماثل.</p>
 <p><b>الضغط:</b> الطبيعي من 10 لـ 21 mmHg، بس تقريبًا <b>نص</b> المرضى بيطلع ضغطهم 21 أو أقل في أي قياس واحد. فالضغط الطبيعي مش بينفي التشخيص.</p>
 <p><b>الـ gonioscopy:</b> الزاوية مفتوحة لحد الـ scleral spur، ومفيش PAS.</p>
 <p><b>العصب البصري:</b> rim بيرق (غالبًا تحت، وبعدين فوق، ونادرًا nasal أو temporal)، وnotching، ونزيف Drance على حافة الديسك، وacquired pit، وفرق C/D بين العينين أكبر من 0.2 من غير سبب، وbayoneting، وC/D أكبر من 0.6 (أقل تحديدًا)، ودرجة DDLS أعلى.</p>
 <p><b>المجال البصري:</b> nasal step، وparacentral scotoma، وarcuate، وaltitudinal. الـ defects بتحترم الخط الأفقي. والـ temporal wedge نادر.</p>
 <p><b>الفحص الأساسي لأي حد مشكوك فيه:</b> VA، وRAPD، وفيلد (24-2، و10-2 لو الـ defect قريب من المركز أو المرض متقدم)، وapplanation، وgonioscopy، وفحص عصب موسّع، وتوثيق العصب (صور أو OCT أو HRT)، و<b>CCT</b>.</p>
 <p><b>الـ CCT:</b> المتوسط 535–545 ميكرون. القرنية الرقيقة بتقلل قراءة الضغط، والسميكة بتزوّدها، والرقيقة نفسها عامل خطر مستقل. وعمليات LASIK وPRK وSMILE بتقلل الـ CCT فبتقلل القراءة.</p>
 <p><b>عوامل الخطر (POAG PPP 2026):</b> الضغط العالي، والسن، والعائلة، والأصول الأفريقية أو اللاتينية، والسكر، وضغط الدم الواطي وضغط الـ perfusion القليل، والـ myopia، والقرنية الرقيقة، و<b>corneal hysteresis</b> قليلة، ونزيف الديسك، وC/D كبير، وPSD عالي في الفيلد. والـ PPP بيأكد إن OCT للـ RNFL والـ ganglion cell layer مع الفيلد بيكمّلوا بعض في المتابعة، وإن تغيير برنامج الفيلد (30 و24 و10 درجة) وحجم الهدف (III وV) بيساعد.</p>
 <p><b>علامات تخليك تدوّر على سبب تاني:</b> شحوب العصب أكتر من الـ cupping، أو فيلد أسوأ من المتوقع، أو defect بيحترم الخط الرأسي، أو تدهور في عين واحدة رغم ضغط متساوي، أو VA أو ألوان قليلة. ساعتها ممكن تحاليل وMRI.</p>`,
 keys:[['الضغط الطبيعي','10–21 mmHg'],['فرق C/D مريب','> 0.2'],['متوسط CCT','535–545 µm'],['الفيلد الأساسي','24-2 (و10-2 للمتقدم)']],
 mcq:[{q:'نسبة مرضى POAG اللي ضغطهم 21 أو أقل في قياس واحد تقريبًا:',o:['5%','ربع','نص','90%'],a:2,src:W('9.1',532)},
  {q:'القرنية الرقيقة بتأثر على قراءة الـ applanation إزاي؟',o:['بتزوّدها','بتقللها','مالهاش تأثير','بتخليها متذبذبة بس'],a:1,src:W('9.1 CCT',539)},
  {q:'أنهي حاجة تخليك تشك إن المشكلة مش جلوكوما؟',o:['Inferior notching','Drance hemorrhage','Field defect بيحترم الخط الرأسي','فرق C/D 0.3'],a:2,src:W('9.1 Workup',539)},
  {q:'أكتر مكان بيرق فيه الـ rim في الجلوكوما:',o:['Inferior','Nasal','Temporal','Superior'],a:0,src:W('9.1',532)},
  {q:'إمتى نستخدم فيلد 10-2؟',o:['في كل الحالات بدل 24-2','لو defect قريب من المركز أو المرض متقدم','للأطفال بس','بعد الجراحة بس'],a:1,src:W('9.1 Workup',538)}],
 fc:[['Bayoneting؟','زاوية حادة في الأوعية عند حافة الـ cup.'],['Drance hemorrhage؟','نزيف splinter بيعدّي حافة الديسك، علامة نشاط المرض.'],['Physiologic cupping بيتفرق إزاي؟','C/D كبير ثابت من غير notching ولا NFL loss ولا فيلد، وغالبًا ديسك كبير وعائلي.',W('9.1 DDx',536)],['Optic nerve drusen بيتأكد إزاي؟','B-scan (calcification) أو CT أو autofluorescence.',W('9.1 DDx',536)]],
 tf:[['القرنية السميكة بتخلي الضغط يتقرا أعلى من الحقيقي.',true,'',W('9.1 CCT',539)],['الـ temporal wedge من أشهر defects الجلوكوما.',false,'نادر.',W('9.1',534)],['الألوان المتأثرة (red–green) ممكن تكون علامة على optic neuropathy تانية.',true,'',W('9.1 Workup',539)]],
 num:[{q:'فرق C/D بين العينين اللي يعتبر مريب من غير سبب (أكبر من):',a:0.2,tol:0,unit:'',src:W('9.1',532)}],
 match:{title:'وصّل العلامة بمعناها',pairs:[['Drance hemorrhage','مرض نشط'],['Nasal step','Field defect جلوكوما'],['Pallor أكتر من cupping','دوّر على سبب تاني'],['Thin CCT','عامل خطر وقراءة أقل']],src:W('9.1',532)}},

{id:'g-poag2',t:'POAG: العلاج والمتابعة',k:'target iop prostaglandin timolol brimonidine dorzolamide netarsudil slt light trabeculectomy migs',src:[W('9.1 Treatment',540),W('9.1 Meds',542),W('9.1 Follow-up',544),PG('Highlights',11),PG('Initial therapy',46)],tool:'iop',
 body:`<p><b>نعالج مين؟</b> لو فيه ضرر واضح (rim رقيق أو notching، أو فيلد مميز، أو NFL، أو DDLS أكبر من 5). ونفكر في العلاج حتى من غير ضرر لو الضغط أكبر من 30 أو الفرق بين العينين أكبر من 6 mmHg.</p>
 <p><b>الهدف:</b> تقليل الضغط هو الطريقة الوحيدة المثبتة. خفض <b>30% على الأقل</b> بيدّي أحسن فرصة، وأكتر لو الضرر شديد أو بيتدهور.</p>
 ${DIFF('<b>الـ target IOP:</b> Wills بيقول خفض <b>30% على الأقل</b> بيدّي أحسن فرصة، وأكتر لو الضرر شديد. أما الـ POAG PPP 2026 فبيقول إن هدف مبدئي معقول هو خفض <b>20–30%</b> من الـ baseline، وبعدين نزوّد أو نقلل حسب الشدة والتطور.')}
 <p><b>البداية:</b> قطرة واحدة أو SLT. والـ POAG PPP 2026 بيعتبر الـ SLT علاج أول، وكفاءته قريبة من الـ prostaglandins. ولو المرض متقدم، الـ trabeculectomy كبداية ممكن تدّي ضغط أقل وتدهور أقل من الأدوية (CIGTS وMoorfields وTAGS).</p>
 <p> تجربة <b>LiGHT</b> بتقول إن الـ SLT كبداية ممكن يقلل التدهور والحاجة لجراحة، وحوالي 70% فضلوا تحت الهدف بالـ SLT لوحده. وممكن يتعاد. والجراحة من الأول لو الضرر متقدم أو التدهور سريع.</p>
 <p><b>القطرات وأهم المحاذير:</b></p><ul>
 <li><b>Prostaglandins</b> (latanoprost بالليل): بحذر مع uveitis نشط أو CME أو تاريخ HSV، وممنوعة في الحمل. بتغيّر لون القزحية (خصوصًا العيون العسلي والرمادي) وبتطوّل الرموش.</li>
 <li><b>β-blockers</b> (timolol): نتجنبها مع الربو وCOPD وheart block والـ bradycardia وheart failure غير مستقر والاكتئاب والـ myasthenia.</li>
 <li><b>Brimonidine:</b> ممنوع مع MAOIs، وبحذر شديد تحت 5 سنين (وممنوع تحت سنتين).</li>
 <li><b>Topical CAIs</b> (dorzolamide): نتجنبها (مش ممنوعة) مع حساسية السلفا، وبحذر مع Fuchs وبعد زرع القرنية.</li>
 <li><b>Rho kinase</b> (netarsudil): احمرار في 50–60%، وcornea verticillata في حوالي ربع المرضى بعد سنة، وبترجع لما نوقفها.</li>
 <li><b>Pilocarpine:</b> مش بيتستخدم روتينيًا (spasm تكيف، وخطر RD وuveitis).</li>
 <li><b>Systemic CAIs:</b> بحذر في الفشل الكلوي، ونراقب البوتاسيوم مع مدرات تانية أو ديجوكسين.</li></ul>
 <p><b>نصيحة للمريض:</b> يضغط على الكانثس الداخلي 10 ثواني بعد القطرة، أو يقفل عينه دقيقة لاتنين، عشان يقل الامتصاص.</p>
 <p><b>المتابعة:</b> بعد 4–6 أسابيع من أي قطرة جديدة، وبعد ما يوصل للهدف كل 3–6 شهور. Gonioscopy سنويًا، والفيلد والـ OCT كل 4–12 شهر، وفحص قاع موسّع سنويًا. ولو فيه تدهور، نتأكد الأول إنه ملتزم بالقطرة.</p>`,
 keys:[['هدف خفض الضغط','30% على الأقل'],['علاج من غير ضرر','IOP > 30 أو فرق > 6 mmHg'],['متابعة قطرة جديدة','4–6 أسابيع'],['بعد الاستقرار','كل 3–6 شهور']],
 mcq:[{q:'مريض عنده ربو وPOAG جديد. أنسب أول قطرة من دول:',o:['Timolol','Latanoprost','Levobunolol','Carteolol'],a:1,src:W('9.1 Meds',542)},
  {q:'قطرة جلوكوما ممنوعة مع مريض بياخد MAOI:',o:['Latanoprost','Brimonidine','Dorzolamide','Netarsudil'],a:1,src:W('9.1 Meds',542)},
  {q:'حسب Wills، خفض الضغط بنسبة كام بيدّي أحسن فرصة لوقف الضرر؟',o:['10%','20%','30% على الأقل','50% دايمًا'],a:2,src:W('9.1 Treatment',540)},
  {q:'حسب الـ POAG PPP 2026، هدف خفض الضغط المبدئي المعقول:',o:['10%','20–30% من الـ baseline','50% دايمًا','لحد 10 mmHg'],a:1,src:PG('Highlights',11)},
  {q:'إيه اللي تجربة LiGHT بتقوله؟',o:['القطرة أحسن من الـ SLT دايمًا','الـ SLT كبداية ممكن يقلل التدهور والحاجة للجراحة','الـ SLT ممنوع في OAG','الجراحة لازم تبقى الأول'],a:1,src:W('9.1 Treatment',541)},
  {q:'أنهي عيون أكتر عرضة لتغيير لون القزحية مع الـ prostaglandins؟',o:['الزرقا','البني الغامق','العسلي والرمادي','كلهم بنفس الدرجة'],a:2,src:W('9.1 Meds',542)},
  {q:'مريض مستقر بقطرة. أول خطوة لو الفيلد اتدهور؟',o:['نزوّد قطرة فورًا','نتأكد إنه ملتزم بالقطرة','جراحة','نوقف كل القطرات'],a:1,src:W('9.1 Follow-up',545)}],
 fc:[['Cornea verticillata مع أنهي قطرة؟','Rho kinase inhibitors (netarsudil)، وبترجع لما نوقفها.',W('9.1 Meds',543)],['Topical CAI وحساسية السلفا؟','نتجنبها، بس مش ممنوعة تمامًا.'],['نجاح ALT؟','70–80% في الأول، وبينزل لحوالي 50% بعد 2–5 سنين.',W('9.1 ALT',544)],['مضاعفات الـ antimetabolites في الـ trabeculectomy؟','Bleb leak وhypotony أكتر.',W('9.1 Surgery',544)]],
 tf:[['الـ prostaglandins ممنوعة في الحمل.',true,'',W('9.1 Meds',542)],['تقليل الضغط هو الطريقة الوحيدة المثبتة لوقف ضرر العصب.',true,'',W('9.1 Treatment',540)],['الـ pilocarpine بيتستخدم روتينيًا كخط أول.',false,'مش بيتستخدم روتينيًا بسبب أعراضه.',W('9.1 Meds',543)]],
 num:[{q:'ضغط 27 mmHg. الهدف بعد خفض 30% (mmHg تقريبًا):',a:18.9,tol:0.2,unit:'mmHg'},{q:'متابعة قطرة جديدة بعد كام أسبوع (الحد الأدنى في Wills)؟',a:4,tol:0,unit:'أسبوع',src:W('9.1 Follow-up',544)}],
 match:{title:'وصّل القطرة بأهم محذور',pairs:[['Timolol','الربو والـ bradycardia'],['Brimonidine','MAOIs والأطفال الصغيرين'],['Latanoprost','الحمل وCME وHSV'],['Dorzolamide','Fuchs وبعد زرع القرنية']],src:W('9.1 Meds',542)}},

{id:'g-ntg',t:'Normal tension glaucoma وOcular hypertension',k:'normal tension low tension ocular hypertension ohts cntgs',src:[W('9.2',545),W('9.3',548)],
 body:`<p><b>Normal tension glaucoma:</b> زي POAG بس الضغط دايمًا أقل من 22. نزيف الديسك أكتر، والـ field defects أكثف وأقرب للمركز، والـ dense nasal paracentral defect نموذجي.</p>
 <p><b>قبل التشخيص:</b> نتأكد إنه مش POAG بقراءة ضغط غلط (قرنية رقيقة أو تذبذب)، ولا ضغط بيعلى أحيانًا (angle closure أو Posner–Schlossman)، ولا ضرر قديم خلص سببه (ستيرويد أو trauma)، ولا shock-related neuropathy بعد هبوط ضغط الدم، ولا neuropathy تانية.</p>
 <p><b>الفحص الإضافي:</b> تاريخ migraine أو Raynaud أو هبوط ضغط أو أنيميا، وألوان، وgonioscopy، وdiurnal IOP، وقياس ضغط الدم 24 ساعة. والأشعة (CT/MRI) لو VA أو ألوان قليلة، أو شحوب أكتر من الـ cupping، أو عين واحدة، أو فيلد مش نموذجي، أو السن أقل من 50.</p>
 <p><b>العلاج (CNTGS):</b> خفض 30% قلل التدهور في 5 سنين من 35% لـ 12%. وفيه أدلة إن brimonidine ممكن يكون أحسن من timolol في الـ NTG. ونتجنب أدوية الضغط بالليل لو ينفع.</p>
 <p><b>Ocular hypertension:</b> ضغط أكبر من 21 في زيارتين أو أكتر، والزاوية مفتوحة، والعصب والفيلد سليمين. لو أقل من 24 ومفيش حاجة مريبة: متابعة بس. ومن 24 لـ 30 بفحص طبيعي: مرشح للعلاج حسب عوامل الخطر (السن، والـ CCT، والضغط، وشكل العصب، والعائلة). تجربة <b>OHTS</b>: العلاج قلل تحوّلهم لجلوكوما في 5 سنين من 9.5% لـ 4.4% بخفض متوسطه 20%.</p>
 <p>لو الفيلد فيه حاجة في OHT، نعيده بعد 2–4 أسابيع قبل الحكم (learning effect).</p>`,
 mcq:[{q:'نتيجة CNTGS بخفض الضغط 30%:',o:['التدهور نزل من 35% لـ 12% في 5 سنين','مفيش فرق','التدهور نزل من 50% لـ 40%','الفيلد اتحسن'],a:0,src:W('9.2',547)},
  {q:'نتيجة OHTS في 5 سنين:',o:['من 9.5% لـ 4.4%','من 20% لـ 10%','من 35% لـ 12%','مفيش فرق'],a:0,src:W('9.3',549)},
  {q:'إمتى نعمل أشعة في NTG؟',o:['في كل المرضى','لو السن أقل من 50 أو عين واحدة أو فيلد مش نموذجي','أبدًا','لو الضغط 21'],a:1,src:W('9.2 Workup',547)},
  {q:'OHT بضغط 22 وفحص طبيعي تمامًا:',o:['علاج فوري','متابعة بس عادةً','جراحة','SLT إجباري'],a:1,src:W('9.3',549)}],
 fc:[['Defect نموذجي في NTG؟','Dense nasal paracentral، قريب من المركز.'],['أدوية الضغط في NTG؟','الصبح أحسن، ونتجنبها بالليل لو ينفع.',W('9.2',548)],['فيلد غير طبيعي في OHT أول مرة؟','نعيده بعد 2–4 أسابيع.']],
 tf:[['نزيف الديسك أكتر في الـ NTG، وبيدل على تدهور.',true,'',W('9.2',548)],['تعديل عوامل الخطر القلبية ثبت إنه بيحسّن الجلوكوما.',false,'مفيد لصحته عمومًا، بس ما ثبتش إنه بيفيد الجلوكوما.',W('9.2',547)]],
 num:[{q:'تعريف OHT: الضغط أكبر من كام mmHg؟',a:21,tol:0,unit:'mmHg'}]},

{id:'g-aac',t:'Acute angle closure attack',k:'acute angle closure pupillary block mannitol acetazolamide iridotomy topiramate',src:[W('9.4',549),W('9.4 Treatment',554),PA('Highlights',11)],
 body:`<p><b>الأعراض:</b> ألم، وزغللة، وهالات ملونة حوالين النور، وصداع أمامي، وغثيان وترجيع.</p>
 <p><b>العلامات:</b> زاوية مقفولة، وضغط عالي فجأة، وmicrocystic corneal edema، وحدقة ثابتة في النص، واحمرار. والعين التانية زاويتها ضيقة في الـ primary.</p>
 <p><b>الآلية الأساسية (pupillary block):</b> العين القصيرة، والعدسة السميكة، والزاوية الضيقة. عوامل الخطر: السن، وأصل شرق آسيوي، والستات، والـ hyperopia، والعائلة. والمحفزات: القطرات الموسعة، وأدوية anticholinergic، والقراية، والضلمة.</p>
 <p><b>أسباب ثانوية مهمة:</b> NVG، وICE، وعدسة كبيرة (phacomorphic)، وpseudophakic block، و<b>Topiramate / sulfa</b> (في العينين، myopia مفاجئة، خلال أول أسبوعين أو بعد زيادة الجرعة).</p>
 <p><b>العلاج الفوري:</b> لو الإبصار HM أو أحسن، فالموضوع مستعجل.</p><ul>
 <li>Compression gonioscopy: بتشخّص وممكن تكسر النوبة.</li>
 <li>كل القطرات: β-blocker وα2 وCAI وPG وRho kinase. وفي الحالات المستعجلة 3 جولات بينهم 15 دقيقة.</li>
 <li>Steroid موضعي للـ edema.</li>
 <li>Acetazolamide 500 وريدي أو بالفم. <b>ممنوع</b> في sulfa-induced وفي الـ sickle cell.</li>
 <li>نقيس بعد ساعة. ولو مفيش استجابة: mannitol وريدي (ممنوع مع heart failure والفشل الكلوي والنزيف في المخ).</li>
 <li>Paracentesis بينزّل الضغط فورًا.</li></ul>
 <p><b>الـ pilocarpine:</b> بقى أقل استخدامًا. وممنوع في الـ pseudophakic block والـ topiramate. وفي الـ topiramate: نوقف الدوا، وatropine، وsteroids، ومن غير PI.</p>
 <p><b>العلاج النهائي:</b> الـ PAC PPP بيقول بعد ما الضغط ينزل: LPI أو iridectomy جراحي أو شيل العدسة. وWills بيبدأ بالـ YAG PI بعد ما القرنية تروق (غالبًا 1–5 أيام). و<b>العين التانية</b> لازم PI، لأن احتمال النوبة فيها 40–80% في 5–10 سنين. ولو النوبات اتكررت رغم PI مفتوح، فكّر في plateau iris. وتلت لنص أقارب الدرجة الأولى زاويتهم ضيقة، فلازم يتفحصوا.</p>`,
 keys:[['Acetazolamide','ممنوع في sulfa-induced والـ sickle cell'],['Mannitol','1–2 g/kg وريدي في 45 دقيقة'],['العين التانية من غير PI','40–80% نوبة في 5–10 سنين'],['PI النهائي','لما القرنية تروق، 1–5 أيام']],
 mcq:[{q:'مريضة بدأت topiramate من 10 أيام، وعندها angle closure في العينين وmyopia مفاجئة. الخطوة الصح:',o:['Laser PI في العينين','نوقف الدوا، وcycloplegia، وsteroids','Pilocarpine 2%','Acetazolamide'],a:1,src:W('9.4 Treatment',555)},
  {q:'احتمال النوبة في العين التانية من غير PI:',o:['5–10%','20%','40–80% في 5–10 سنين','100%'],a:2,src:W('9.4',556)},
  {q:'مريض عنده sickle cell ونوبة حادة. إيه اللي نتجنبه؟',o:['Timolol','Acetazolamide','Brimonidine','Steroid موضعي'],a:1,src:W('9.4 Treatment',554)},
  {q:'إيه اللي بيكسر النوبة ويشخّص في نفس الوقت؟',o:['B-scan','Compression gonioscopy','OCT','Fundus photo'],a:1,src:W('9.4 Treatment',554)},
  {q:'Glaukomflecken معناها:',o:['نوبات سابقة','PXF','Pigment dispersion','Uveitis'],a:0,src:W('9.4 Workup',553)}],
 fc:[['Mannitol ممنوع في؟','Heart failure، والفشل الكلوي، والنزيف في المخ.'],['إمتى نعمل PI للعين المصابة؟','لما القرنية تروق والالتهاب يهدى، غالبًا 1–5 أيام.'],['إيه العلامات اللي بتخلي خفض الضغط أكثر استعجالًا؟','الإبصار بيقل، أو spontaneous arterial pulsations، أو cupping واضح.',W('9.4 Workup',553)],['Angle closure من غير ضغط عالي ممكن؟','أيوه، شك فيها لو نوبات ألم وزغللة مع قرنية مورّمة وزوايا ضيقة.',W('9.4',557)]],
 tf:[['الـ PI في الـ topiramate-induced closure مفيد.',false,'مش مفيد، الآلية ciliary effusion مش pupillary block.',W('9.4 Treatment',555)],['ممكن نعمل PI للعين التانية الأول لو المصابة ملتهبة.',true,'',W('9.4',556)],['تلت لنص أقارب الدرجة الأولى ممكن زاويتهم تبقى ضيقة.',true,'',W('9.4',557)]],
 num:[{q:'جرعة الـ mannitol (g/kg، الحد الأقصى):',a:2,tol:0,unit:'g/kg',src:W('9.4 Treatment',554)},{q:'مريض 70 كجم، mannitol 1.5 g/kg. كام جرام؟',a:105,tol:0,unit:'g'}],
 cases:[{t:'ست عندها صداع وترجيع بالليل',stem:'ست عندها 62 سنة، hyperope، جت الطوارئ بصداع شديد وعين حمرا وزغللة بعد فيلم في السينما. الإبصار CF، والضغط 58، والقرنية مورّمة، والحدقة نص مفتوحة ومش بتستجيب، والعين التانية AC ضحلة.',
  steps:[{q:'التشخيص؟',o:['Acute angle closure (primary)','Uveitic glaucoma','Neovascular glaucoma','Posner–Schlossman'],a:0},
   {q:'أول خطوات العلاج؟',o:['YAG PI فورًا والقرنية مورّمة','قطرات الضغط كلها + acetazolamide + compression gonioscopy','Pilocarpine 4% بس','نستنى للصبح'],a:1},
   {q:'بعد ساعة الضغط 24 والقرنية بدأت تروق. الخطة؟',o:['YAG PI للعينين لما القرنية تروق','نوقف كل حاجة','Trabeculectomy فورًا','متابعة بعد 6 شهور'],a:0,why:'الـ PI علاج نهائي للمصابة وبيمنع النوبة في التانية.'}],src:[W('9.4',549)]}]},

{id:'g-cacg',t:'Chronic angle closure وPlateau iris',k:'chronic angle closure pas iridoplasty plateau iris double hump ubm',src:[W('9.5',557),W('9.12',582),PA('Highlights',11),PA('PACS',24),PA('EAGLE',25)],
 body:`<p><b>Chronic angle closure:</b> غالبًا من غير أعراض. فيه PAS عريضة في الزاوية (أو iridotrabecular contact)، ومعاها تغييرات جلوكوما في العصب والفيلد. وهي أشهر في ذوي الأصول الأفريقية، عكس النوبة الحادة.</p>
 <p><b>العلاج:</b> زي POAG، مع كام فرق:</p><ul><li>الـ <b>LT ممنوع</b> لأنه بيزوّد التليف.</li><li>Laser PI لأي pupillary block ولمنع PAS جديدة، بشرط إن القفل مش 360°. وخد بالك من ارتفاع الضغط بعد الليزر.</li><li>Iridoplasty ممكن تأجّل، بس غالبًا مؤقتة.</li><li>بعد كده جراحة (trabeculectomy أو tube) مع شيل الكتاراكت. والـ MIGS عادةً ممنوعة طالما الزاوية مقفولة.</li></ul>
 <p><b>تصنيف الـ PACD (PAC PPP):</b></p><ul><li><b>PACS:</b> iridotrabecular contact (ITC) 180° أو أكتر، من غير ضغط عالي ولا PAS ولا ضرر عصب.</li><li><b>PAC:</b> ITC 180° أو أكتر مع PAS و/أو ضغط عالي، من غير ضرر عصب.</li><li><b>PACG:</b> زي PAC ومعاه glaucomatous optic neuropathy.</li></ul>
 <p>الـ PPP بيوصي بـ <b>dark-room dynamic gonioscopy</b>، والـ UBM أدق من الـ AS-OCT في الـ plateau iris. وفي الـ PACS، الـ LPI قلل خطر التطور حوالي 45% في 5 سنين في تجربة سنغافورة، بس خطر التطور من غيره قليل (في تجربة Zhongshan حوالي 4% في 6 سنين)، فممكن نعمل LPI أو نتابع حسب كل مريض.</p>
 ${DIFF('<b>العلاج الأساسي:</b> Wills بيبدأ بالـ laser PI، وبعدين iridoplasty، والجراحة بعدها مع شيل الكتاراكت. أما الـ PAC PPP فبيعرض تجربة <b>EAGLE</b>: شيل العدسة الشفافة بدري (في PAC بضغط 30 أو أكتر، أو PACG بضغط 21 أو أكتر) ادّى تحكم أحسن في الضغط وجودة حياة أحسن من الـ LPI، وبيقول إن شيل العدسة علاج فعّال في الحالات دي.')}
 <p><b>Plateau iris:</b> الزاوية بتفضل ملامسة <b>رغم PI مفتوح</b>. السبب ciliary body لافف لقدام (بيبان في الـ UBM). وفي الـ indentation gonioscopy بيبان <b>double hump sign</b>.</p>
 <ul><li><b>Configuration:</b> شكل تشريحي، والـ PI بيساعد بس مش بيعالج.</li><li><b>Syndrome:</b> الزاوية بتقفل والضغط بيعلى بعد التوسيع رغم PI مفتوح. العلاج iridoplasty، وبعدها pilocarpine ضعيف كخط تاني، وبعدها شيل العدسة.</li></ul>
 <p>لو لازم نوسّع مريض plateau iris: tropicamide 0.5%، ونحذّره، ونقيس الضغط كل كام ساعة لحد ما الحدقة ترجع.</p>
 <p><b>المتابعة:</b> بعد الـ PI: أسبوع، وشهر، و3 شهور، وبعدها سنويًا. والـ configuration من غير نوبة كل 6 شهور، ونوسّع بحذر كل سنتين تقريبًا عشان نتأكد إن الـ PI كفاية.</p>`,
 mcq:[{q:'أنهي حاجة ممنوعة في الـ chronic angle closure؟',o:['Laser PI','Laser trabeculoplasty','Iridoplasty','Trabeculectomy'],a:1,src:W('9.5',559)},
  {q:'ITC 270° مع PAS وضغط 26 وعصب سليم. التصنيف حسب الـ PPP:',o:['PACS','PAC','PACG','AACC'],a:1,src:PA('Highlights',11)},
  {q:'نتيجة تجربة EAGLE:',o:['الـ LPI أحسن من شيل العدسة','شيل العدسة الشفافة بدري ادّى تحكم أحسن في الضغط من الـ LPI','مفيش فرق','الـ SLT أحسن'],a:1,src:PA('EAGLE',25)},
  {q:'Double hump sign في الـ indentation gonioscopy علامة إيه؟',o:['Pupillary block','Plateau iris','Angle recession','PXF'],a:1,src:W('9.12',584)},
  {q:'الضغط علي بعد التوسيع رغم PI مفتوح. التشخيص والعلاج:',o:['Plateau iris syndrome، وiridoplasty','Malignant glaucoma، وatropine','PI مقفول، ونعيده','Pigmentary، وSLT'],a:0,src:W('9.12',585)},
  {q:'أنسب قطرة توسيع لمريض plateau iris:',o:['Atropine 1%','Cyclopentolate 2%','Tropicamide 0.5%','Phenylephrine 10%'],a:2,src:W('9.12',585)}],
 fc:[['آلية الـ plateau iris في الـ UBM؟','Ciliary body لافف لقدام.'],['الـ chronic angle closure أشهر في مين؟','ذوي الأصول الأفريقية، عكس النوبة الحادة.',W('9.5',559)],['Second line في plateau iris syndrome؟','Pilocarpine ضعيف (0.5–1%).']],
 tf:[['الـ PI بيعالج الـ plateau iris syndrome نهائيًا.',false,'بيشيل جزء الـ pupillary block بس.'],['الـ MIGS عادةً ممنوعة في الزاوية المقفولة.',true,'',W('9.5',559)]],
 match:{title:'وصّل الحالة بشكل الـ AC',pairs:[['Pupillary block','Iris bombé والأطراف ضحلة أكتر'],['Plateau iris','المركز عميق نسبيًا، والزاوية ملامسة رغم PI'],['Aqueous misdirection','ضحلة كلها، مركز وأطراف']],src:W('9.12',583)}},

{id:'g-sec',t:'Pigmentary وExfoliative وSteroid-response',k:'pigment dispersion krukenberg pseudoexfoliation sampaolesi steroid response fluorometholone',src:[W('9.9',568),W('9.10',573),W('9.8',566)],
 body:`<p><b>Pigment dispersion / Pigmentary glaucoma:</b> الـ iris بيتقوّس لورا (reverse pupillary block) ويحتك بالـ zonules، فالـ pigment بيتحرر. غالبًا <b>شباب رجالة myopes</b> من 20 لـ 45 سنة.</p>
 <ul><li><b>العلامات:</b> spoke-like midperipheral TIDs، وKrukenberg spindle، وTM pigment كثيف ومنتظم 360°، وZentmayer (Scheie) line (pathognomonic)، وSampaolesi line.</li>
 <li>الضغط بيعلى بعد الرياضة أو التوسيع، والزغللة بتيجي مع هالات.</li>
 <li>حوالي 14% عندهم lattice، فالـ miotics خطر، والـ RD أكتر.</li>
 <li>الـ SLT بطاقة أقل أو 180° بس لكل جلسة، لأن الضغط ممكن يعلى بعده. والـ PI لسه مختلف عليه. وفي الجراحة نتجنب الـ overfiltration (خطر hypotony maculopathy عند الـ myopes الشباب).</li></ul>
 <p><b>Pseudoexfoliation:</b> مرض systemic. مادة بيضا رمادية على حافة الحدقة والـ capsule (منطقة مركزية، وواضحة في النص، وطرفية متعكّرة). Peripupillary TIDs، وpigment مش منتظم أكتر تحت، وSampaolesi line. <b>أشهر جلوكوما ثانوية</b> في الأوروبيين، وأكتر في عين من التانية. لحد 44% ممكن يحتاجوا علاج.</p>
 <ul><li>الضغط متقلب جدًا، والمرض ممكن يتدهور بسرعة في شهور.</li><li>الـ LT فعّال، بس ممكن spike بعده.</li><li>الـ zonules ضعيفة: مضاعفات في الكتاراكت، وممكن الـ IOL تتخلخل متأخر. والكتاراكت مش بتعالج الجلوكوما.</li><li>PXF من غير جلوكوما: متابعة كل 6–12 شهر. وبجلوكوما: كل 1–3 شهور.</li></ul>
 <p><b>Steroid response:</b> الضغط بيعلى غالبًا بعد <b>2–4 أسابيع</b> من الستيرويد الموضعي أو داخل العين. وكل طرق الإعطاء ممكن (حتى بخاخ الأنف وكريمات الجلد). Dexamethasone وdifluprednate أخطر من fluorometholone وloteprednol. أكتر في مرضى POAG، والعائلة، والسكر، والأصول الأفريقية، والـ myopia العالية.</p>
 <p><b>العلاج:</b> نوقف أو نقلل أو نغيّر لستيرويد أضعف أو NSAID، ونضيف قطرات. والـ SLT ممكن ينفع. وبعد ستيرويد depot ممكن نشيله. وبعد LASIK، الـ applanation ممكن تقرا أقل (فلويد تحت الفلاب).</p>`,
 mcq:[{q:'راجل 28 سنة، myope، زغللة وهالات بعد الجري، وspoke-like TIDs:',o:['PXF','Pigment dispersion','Uveitic','Angle recession'],a:1,src:W('9.9',569)},
  {q:'علامة pathognomonic للـ pigment dispersion:',o:['Krukenberg spindle','Zentmayer (Scheie) line','Sampaolesi line','TM pigment'],a:1,src:W('9.9',572)},
  {q:'أشهر جلوكوما ثانوية في الأوروبيين:',o:['Pigmentary','Pseudoexfoliation','Steroid','NVG'],a:1,src:W('9.10',573)},
  {q:'الضغط بيعلى غالبًا بعد قد إيه من الستيرويد الموضعي؟',o:['ساعات','2–4 أسابيع','6 شهور','سنة'],a:1,src:W('9.8',566)},
  {q:'ليه الـ miotics خطر في الـ pigment dispersion؟',o:['بتعمل uveitis','حوالي 14% عندهم lattice، فخطر RD','بتزوّد الـ pigment','مش فعّالة'],a:1,src:W('9.9',572)},
  {q:'ستيرويد أقل في رفع الضغط:',o:['Dexamethasone','Difluprednate','Loteprednol','Prednisolone acetate'],a:2,src:W('9.8',567)}],
 fc:[['Bilateral acute depigmentation of the iris؟','بعد دور شبه الإنفلونزا أو moxifloxacin بالفم، ومتماثل في العينين.',W('9.9',571)],['شكل الـ capsule في PXF؟','منطقة مركزية، وواضحة في النص، وطرفية متعكّرة.'],['هل الكتاراكت بتعالج PXF glaucoma؟','لأ.',W('9.10',577)],['قراءة الضغط بعد LASIK مع ستيرويد؟','ممكن تطلع أقل غلط، فنقيس برة الفلاب.',W('9.8',568)]],
 tf:[['الـ pigment في الـ TM في الـ PXF منتظم 360°.',false,'مش منتظم (splotchy)، وأكتر تحت. المنتظم في الـ pigment dispersion.',W('9.10',575)],['الـ SLT في الـ pigmentary بطاقة أقل أو 180° بس.',true,'',W('9.9',572)],['بخاخ الأنف الستيرويد ممكن يرفع ضغط العين.',true,'',W('9.8',566)]],
 num:[{q:'نسبة مرضى PXF اللي ممكن يحتاجوا علاج جلوكوما (لحد %):',a:44,tol:0,unit:'%',src:W('9.10',573)}],
 match:{title:'وصّل العلامة بالمرض',pairs:[['Spoke-like midperipheral TIDs','Pigment dispersion'],['Peripupillary TIDs ومادة بيضا','PXF'],['ضغط بعد 2–4 أسابيع من قطرة','Steroid response'],['Krukenberg spindle','Pigment dispersion']],src:W('9.9',570)}},

{id:'g-uv',t:'Uveitic glaucoma وAngle recession',k:'uveitic glaucoma posner schlossman fuchs heterochromic angle recession trauma',src:[W('9.7',562),W('9.6',560)],
 body:`<p><b>Uveitic glaucoma:</b> ضغط عالي مع uveitis، والزاوية مفتوحة أو فيها PAS (بتبدأ من تحت). والـ NFL في الـ OCT ممكن تبان طبيعية في الأول بسبب الورم.</p>
 <ul><li><b>Posner–Schlossman:</b> نوبات في عين واحدة عند الشباب أو الكبار في السن المتوسط. الضغط عالي جدًا (40–60) مع التهاب خفيف جدًا، والزاوية مفتوحة من غير PAS. ممكن له علاقة بـ CMV.</li>
 <li><b>Herpetic keratouveitis:</b> كلاسيكيًا ضغط عالي في عين واحدة في الأول، عكس أسباب تانية بتقلل الضغط بسبب ciliary shutdown.</li>
 <li><b>Fuchs heterochromic:</b> عين واحدة أفتح، وأوعية دقيقة في الزاوية بتنزف (Amsler sign)، ومش neovascular، ومن غير PAS.</li></ul>
 <p><b>العلاج:</b> steroid موضعي حسب الالتهاب (مع الحذر لو عدوى)، وcycloplegic، وقطرات الضغط. ونتجنب الـ PG والـ pilocarpine في الالتهاب النشط. ولو HSV: antiviral. ولو الضغط خطير: mannitol أو paracentesis. والجراحة: الـ <b>tube أفضل</b> لأن الـ trabeculectomy بتفشل كتير. ولو الضغط فضل عالي بعد ما الالتهاب هدي، فكّر في steroid response.</p>
 <p><b>Angle recession glaucoma:</b> بعد trauma بشهور أو سنين، وفي عين واحدة. الـ gonioscopy: ciliary body band عريض، وiris processes مقطوعة، وscleral spur أبيض أوي. قارن بالعين التانية.</p>
 <ul><li>الـ pilocarpine ممكن يرفع الضغط، والـ ALT والـ SLT نادرًا ما ينفعوا. وممكن نحتاج filtering surgery.</li>
 <li><b>العين التانية:</b> حوالي 50% بيجيلها OAG متأخر، فلازم نتابع العينين. والـ recession من غير جلوكوما: متابعة سنوية.</li></ul>`,
 mcq:[{q:'ضغط 52 في عين واحدة، التهاب خفيف جدًا، زاوية مفتوحة، نوبات متكررة:',o:['Posner–Schlossman','Acute angle closure','NVG','PXF'],a:0,src:W('9.7',564)},
  {q:'أنسب جراحة جلوكوما في الـ uveitic glaucoma:',o:['Trabeculectomy دايمًا','Tube shunt غالبًا','SLT','Iridoplasty'],a:1,src:W('9.7',565)},
  {q:'في الـ angle recession، العين التانية:',o:['مش محتاجة متابعة','حوالي 50% بيجيلها OAG متأخر','لازم PI','لازم SLT وقائي'],a:1,src:W('9.6',562)},
  {q:'الـ pilocarpine في الـ angle recession:',o:['خط أول','ممكن يرفع الضغط','بيعالج نهائيًا','ملوش تأثير'],a:1,src:W('9.6',562)}],
 fc:[['Amsler sign؟','أوعية دقيقة في الزاوية بتنزف في Fuchs heterochromic iridocyclitis.'],['شكل الـ gonioscopy في الـ angle recession؟','Ciliary body band عريض، وiris processes مقطوعة، وspur أبيض.'],['ضغط عالي بعد ما الـ uveitis هدي؟','فكّر في steroid response.']],
 tf:[['الـ PG ممنوعة تمامًا في أي uveitis.',false,'بحذر في الالتهاب النشط، وممكن بعد ما العين تهدى.',W('9.7',565)],['الـ PAS في الـ uveitis بتبدأ غالبًا من فوق.',false,'من تحت.',W('9.7',563)]],
 num:[{q:'نسبة OAG في العين التانية مع الـ angle recession (%):',a:50,tol:0,unit:'%',src:W('9.6',562)}]},

{id:'g-lens',t:'Lens-related وNeovascular وICE',k:'phacolytic lens particle phacomorphic neovascular glaucoma nvi ice chandler cogan reese essential iris atrophy',src:[W('9.11',577),W('9.13',586),W('9.14',591)],
 body:`<p><b>Lens-related:</b></p><ul>
 <li><b>Phacolytic:</b> كتاراكت mature أو hypermature، والـ capsule <b>سليمة</b>. Iridescent particles ومادة بيضا في الـ AC، ومن غير KP، والزاوية مفتوحة. العلاج: نهدّي الضغط والالتهاب، وبعدها نشيل الكتاراكت بسرعة (24–48 ساعة لو الضغط مش متحكم فيه).</li>
 <li><b>Lens particle:</b> الـ capsule مقطوعة بعد trauma أو عملية، وقطع cortex في الـ AC. لازم نستبعد الـ endophthalmitis.</li>
 <li><b>Phacoantigenic:</b> granulomatous uveitis بعد sensitization، وفيه KP. ونفكّر في sympathetic ophthalmia.</li>
 <li><b>Phacomorphic:</b> عدسة كبيرة بتقفل الزاوية. الـ AC ضحلة بشكل منتظم أكتر. الـ PI مؤقت، والحل شيل الكتاراكت.</li>
 <li><b>Dislocation:</b> أشهر آلية pupillary block. نعمل PI، ولو العدسة قدام: cycloplegics والمريض نايم على ضهره. ونتجنب الـ miotics.</li></ul>
 <p><b>Neovascular glaucoma (NVG):</b> غشاء fibrovascular بسبب VEGF من الـ ischemia. أسبابه: السكر، والـ CRVO الـ ischemic، والـ CRAO، والـ ocular ischemic syndrome، وغيرهم.</p>
 <ul><li><b>Stage 1:</b> أوعية مش radial على حافة الحدقة أو الـ TM، والضغط طبيعي.</li><li><b>Stage 2:</b> نفس الكلام وضغط عالي (open angle).</li><li><b>Stage 3:</b> زاوية مقفولة بالغشاء (PAS عالية لحد Schwalbe).</li></ul>
 <p><b>العلاج:</b> steroid وatropine، وقطرات الضغط (من غير pilocarpine، والـ PG بنتجنبها في الحاد)، و<b>PRP و/أو anti-VEGF</b> للسبب (الـ anti-VEGF مهم في stage 1–2 قبل ما الزاوية تقفل). الجراحة: tube أو trabeculectomy لما الـ NV يهدى، وcyclophotocoagulation لو الرؤية ضعيفة. والعين اللي مش بتشوف: steroid وcycloplegic للألم كفاية. والـ NVI مع ضغط عالي محتاجة تدخل خلال 1–2 يوم.</p>
 <p><b>ICE syndrome:</b> عين واحدة، ستات 20–50 سنة، مش وراثي. Endothelium بشكل beaten-bronze، وPAS عالية مش منتظمة بتعدّي Schwalbe، وAC عميقة.</p>
 <ul><li><b>Essential iris atrophy:</b> ثقوب في القزحية وcorectopia.</li><li><b>Chandler:</b> تغيرات القرنية أوضح، وedema حتى بضغط طبيعي. حوالي 50% من الحالات.</li><li><b>Cogan–Reese:</b> عقد pigmented على القزحية، وغالبًا أسوأ تشخيص.</li></ul>
 <p>الـ specular microscopy بتبيّن ICE cells. والـ LT والـ PI مش بيفيدوا. والـ tube أفضل، ويدخل جوه الـ AC بعيد عن الغشاء.</p>`,
 mcq:[{q:'كتاراكت hypermature، وضغط 48، وiridescent particles، والـ capsule سليمة:',o:['Phacolytic','Lens particle','Phacoantigenic','Phacomorphic'],a:0,src:W('9.11',577)},
  {q:'NVG stage 2 معناها:',o:['NV من غير ضغط','NV مع ضغط عالي والزاوية مفتوحة','زاوية مقفولة بالغشاء','Ectropion uveae بس'],a:1,src:W('9.13',588)},
  {q:'قطرة ممنوعة في NVG:',o:['Timolol','Pilocarpine','Brimonidine','Dorzolamide'],a:1,src:W('9.13',590)},
  {q:'نوع ICE فيه قرنية مورّمة حتى بضغط طبيعي وحوالي نص الحالات:',o:['Essential iris atrophy','Chandler','Cogan–Reese','PPCD'],a:1,src:W('9.14',593)},
  {q:'الـ anti-VEGF في الـ NVG مفيد أكتر في:',o:['Stage 3 بس','Stage 1–2 والزاوية لسه مفتوحة','العين العامية بس','مش مفيد'],a:1,src:W('9.13',591)}],
 fc:[['فرق phacolytic عن lens particle؟','Phacolytic: الـ capsule سليمة. Lens particle: مقطوعة بعد trauma أو عملية.'],['ICE مع tube shunt؟','الـ tube يدخل جوه الـ AC بعيد عشان الغشاء ما يسدهوش.',W('9.14',594)],['Ectropion uveae في؟','NVG (الغشاء بيشد حافة الحدقة).'],['ICE وراثي؟','لأ، وده بيفرقه عن Axenfeld–Rieger وPPCD.']],
 tf:[['الألم في الـ NVG المزمن سببه الضغط أساسًا.',false,'مش أساسًا، وممكن نكتفي بالستيرويد والـ cycloplegic للراحة.',W('9.13',591)],['الـ laser PI بيعالج الـ ICE.',false,'الـ LT والـ PI مش بيفيدوا.',W('9.14',594)],['في الـ phacolytic مفيش KP.',true,'',W('9.11',577)]],
 cases:[{t:'راجل عنده سكر وعين حمرا',stem:'راجل عنده 58 سنة، سكر من 20 سنة ومش منتظم، عنده ألم وزغللة في العين الشمال. الضغط 44، وأوعية رفيعة مش radial على حافة الحدقة، والزاوية مفتوحة في الـ gonioscopy بس فيها أوعية.',
  steps:[{q:'التشخيص والمرحلة؟',o:['NVG stage 2','NVG stage 3','Uveitic glaucoma','POAG'],a:0,why:'NV مع ضغط عالي والزاوية لسه مفتوحة.'},
   {q:'أهم علاج للسبب دلوقتي؟',o:['Anti-VEGF وPRP','Pilocarpine','SLT','Iridoplasty'],a:0,why:'بيوقف الـ NV قبل ما الزاوية تقفل.'},
   {q:'قطرة نتجنبها هنا؟',o:['Pilocarpine','Timolol','Brimonidine','Dorzolamide'],a:0}],src:[W('9.13',586)]}]},

{id:'g-postop',t:'جلوكوما بعد العمليات وMalignant glaucoma',k:'postoperative pupillary block ugh syndrome aqueous misdirection malignant glaucoma atropine',src:[W('9.15',594),W('9.16',598)],
 body:`<p><b>بعد الكتاراكت:</b> الضغط ممكن يعلى بعد العملية بساعات، وغالبًا يرجع خلال أسبوع. الأسباب: viscoelastic، أو قطع عدسة، أو pupillary block، أو hyphema، أو التهاب. أغلب العيون السليمة بتستحمل لحد 30 لشهور، بس العين اللي فيها ضرر محتاجة علاج لأي ارتفاع. وأغلب العيون اللي ضغطها فوق 30 تتعالج. والـ PG بنتجنبها بعد العملية.</p>
 <p><b>Postoperative pupillary block:</b> ضغط عالي، وiris bombé، ومفيش PI مفتوح. العلاج YAG PI (وغالبًا أكتر من واحد لأنه بيقفل). ولو القرنية مش رايقة: mydriatic وقطرات الضغط وacetazolamide وsteroid، وبعدين PI.</p>
 <p><b>UGH syndrome:</b> uveitis، وglaucoma، وhyphema من IOL في مكان غلط بيحتك بالقزحية أو الـ ciliary body. العلاج: atropine وsteroid وقطرات الضغط. ولو بيتكرر: نعدّل مكان العدسة أو نغيّرها.</p>
 <p><b>Aqueous misdirection (malignant glaucoma):</b> الـ AC ضحلة أو مسطحة <b>كلها</b>، والضغط عالي، <b>رغم PI مفتوح</b>، ومن غير choroidal detachment ولا iris bombé. غالبًا بعد عملية في عين صغيرة (hyperope، nanophthalmos، angle closure). وممكن بعد الـ miotics.</p>
 <ul><li><b>نفرّق عن:</b> pupillary block (bombé)، والـ overfiltration أو الـ wound leak (الضغط واطي)، والـ suprachoroidal hemorrhage (B-scan).</li>
 <li><b>العلاج:</b> نتأكد إن الـ PI مفتوح، وبعدين <b>atropine وphenylephrine</b>، وacetazolamide، وtimolol، وα2، وmannitol لو لازم. والـ miotics <b>ممنوعة</b>. ولو النوبة اتكسرت: atropine يوميًا على طول.</li>
 <li><b>لو فشل:</b> YAG للـ anterior hyaloid والـ capsule في الـ pseudophakic، أو vitrectomy مع irido-zonulo-hyaloidectomy. الهدف عين unicameral.</li>
 <li>العين التانية لو زاويتها ضيقة: PI خلال أسبوع.</li></ul>`,
 mcq:[{q:'بعد trabeculectomy: AC مسطحة كلها، وضغط 38، وPI مفتوح، والـ B-scan سليم:',o:['Aqueous misdirection','Pupillary block','Overfiltration','Wound leak'],a:0,src:W('9.16',598)},
  {q:'أنهي قطرة ممنوعة في الـ malignant glaucoma؟',o:['Atropine','Pilocarpine','Timolol','Phenylephrine'],a:1,src:W('9.16',599)},
  {q:'AC ضحلة بعد العملية والضغط 4:',o:['Malignant glaucoma','Overfiltration أو wound leak','Pupillary block','Suprachoroidal hemorrhage'],a:1,src:W('9.16',598)},
  {q:'سبب الـ UGH syndrome:',o:['Steroid','IOL في مكان غلط بتحتك','PXF','Pigment dispersion'],a:1,src:W('9.15',597)}],
 fc:[['ليه نعمل أكتر من PI في الـ postoperative block؟','لأن الـ PI بيميل يقفل.'],['بعد ما الـ malignant glaucoma تتحل؟','Atropine يوميًا على طول.',W('9.16',599)],['الهدف الجراحي في الـ aqueous misdirection؟','عين unicameral (فتح الـ hyaloid والـ zonules).']],
 tf:[['أغلب العيون السليمة بتستحمل ضغط 30 لشهور.',true,'',W('9.15',595)],['الـ PG مفضلة بعد الكتاراكت مباشرة.',false,'بنتجنبها لأنها بتزوّد الالتهاب وبطيئة.',W('9.15',595)]],
 match:{title:'وصّل التشخيص بالشكل',pairs:[['Pupillary block','Iris bombé ومفيش PI مفتوح'],['Aqueous misdirection','AC ضحلة كلها رغم PI مفتوح'],['Wound leak','AC ضحلة وضغط واطي وSeidel إيجابي'],['Suprachoroidal hemorrhage','ألم شديد مفاجئ والـ B-scan إيجابي']],src:W('9.16',598)}},

{id:'g-bleb',t:'مضاعفات عمليات الجلوكوما: bleb وblebitis وhypotony',k:'bleb leak blebitis hypotony seidel overfiltration flat chamber cyclodialysis suture lysis',src:[W('9.17',600),W('9.18',606),W('9.19',609)],
 body:`<p><b>درجات ضحالة الـ AC:</b> I تلامس قزحية طرفية مع القرنية. II القزحية كلها لامسة. III العدسة (أو الـ IOL) لامسة القرنية، وده <b>طوارئ جراحية</b>.</p>
 <p><b>ضغط عالي بعد الـ trabeculectomy:</b></p><ul>
 <li>AC مسطحة: suprachoroidal hemorrhage، أو malignant glaucoma، أو pupillary block.</li>
 <li>AC عميقة: انسداد داخلي (قزحية أو دم أو fibrin أو vitreous) أو خارجي (flap مقفول جامد).</li>
 <li>العلاج بعد الـ gonioscopy: ضغط خفيف على العين (Carlo Traverso)، أو laser suture lysis، أو شيل releasable sutures. ولو القزحية في الفتحة: <b>ممنوع</b> الضغط. وtPA للـ fibrin. والـ tube قبل شهر ممكن ينزل فجأة لو فتحناه.</li></ul>
 <p><b>ضغط واطي:</b> أقل من 7 مرتبط بـ AC مسطحة وchoroidal detachment، وأقل من 4 بـ hypotony maculopathy.</p><ul>
 <li>bleb كبير وAC عميقة: نستنى لو مستقر، وبعد 6–8 أسابيع ممكن atropine أو viscoelastic أو autologous blood.</li>
 <li>مفيش bleb وAC مسطحة: <b>Seidel</b>. لو إيجابي: suppressants وbandage CL أو خياطة. ولو سلبي: دوّر على cyclodialysis cleft أو choroidal.</li></ul>
 <p><b>Blebitis:</b> عدوى في الـ bleb، ممكن بعد أيام أو سنين. أكتر مع الـ antimetabolites والـ leak.</p>
 <ul><li><b>Grade 1:</b> الـ bleb لبني من غير AC ولا vitreous. مضاد حيوي fortified أو fluoroquinolone جيل رابع كل ساعة، ونعيد الفحص بعد 6–12 ساعة.</li>
 <li><b>Grade 2:</b> زائد AC reaction. نفس العلاج وcycloplegic، والستيرويد بعد 24–48 ساعة لو بيتحسن.</li>
 <li><b>Grade 3:</b> زائد vitreous. يتعالج كـ endophthalmitis (tap and inject)، والـ PPV بدري أفضل لأنها أشرس من عدوى بعد الكتاراكت.</li>
 <li>الميكروب: بدري Staph، ومتأخر Strep وH. influenzae وغيرهم.</li></ul>
 <p><b>Hypotony:</b> غالبًا الضغط 5 أو أقل (وممكن لحد 10). علاماته: قرنية بثنيات، وAC ضحلة، وhypotony maculopathy، وchorioretinal folds، وchoroidal detachment. الأسباب: leak، أو overfiltration، أو cyclodialysis cleft، أو uveitis، أو RD، أو أدوية، أو أسباب systemic. الضغط الواطي لو مفيش مشكلة ممكن نتابعه بس.</p>
 <p><b>Drainage للـ choroidal لو:</b> kissing choroidals، أو lens–cornea touch (طوارئ)، أو AC مسطحة مستمرة مع bleb بيفشل أو عين ملتهبة، أو القرنية decompensated.</p>`,
 keys:[['Grade III flat AC','طوارئ جراحية'],['IOP < 4','Hypotony maculopathy وcorneal edema'],['Blebitis grade 3','زي endophthalmitis، والـ PPV بدري'],['Hypotony','غالبًا ≤ 5 mmHg']],
 mcq:[{q:'Bleb لبني وhyperemia شديد، والـ AC والـ vitreous سليمين:',o:['Blebitis grade 1','Grade 2','Grade 3','Episcleritis'],a:0,src:W('9.18',607)},
  {q:'بعد trabeculectomy: مفيش bleb، AC مسطحة، ضغط 3. أول فحص؟',o:['B-scan','Seidel test','OCT macula','Visual field'],a:1,src:W('9.17',605)},
  {q:'إمتى ممنوع نضغط على العين لفتح الـ sclerostomy؟',o:['لو الـ flap جامد','لو القزحية سادّة الفتحة','لو فيه دم','دايمًا مسموح'],a:1,src:W('9.17',603)},
  {q:'Grade III flat chamber معناها:',o:['القزحية الطرفية لامسة','القزحية كلها لامسة','العدسة لامسة القرنية، وطوارئ','AC عميقة'],a:2,src:W('9.17',601)},
  {q:'سبب hypotony في العينين مع مريض عنده سكر مش متحكم فيه:',o:['Wound leak','Hyperglycemia (hypertonicity)','Cyclodialysis','PXF'],a:1,src:W('9.19',610)}],
 fc:[['Kissing choroidals؟','دواعي drainage للـ choroidal.'],['أشهر ميكروب blebitis بدري؟','Staph epidermidis وaureus.'],['Seidel سلبي ومفيش bleb وAC مسطحة؟','دوّر على cyclodialysis cleft (gonioscopy وUBM) أو choroidal.',W('9.17',605)],['Hypotony maculopathy بتتشاف إزاي؟','OCT: RPE متموّج (ripples).',W('9.19',611)]],
 tf:[['الـ bleb الكبير في أول أسابيع بعد الـ trabeculectomy ممكن يبقى مفيد.',true,'',W('9.17',604)],['الـ blebitis grade 3 أهدى من endophthalmitis بعد الكتاراكت.',false,'أشرس، والـ PPV بدري أفضل.',W('9.18',609)],['ضغط 2 mmHg لازم يتعالج دايمًا.',false,'لو مفيش مشاكل ولا أعراض ممكن نتابع.',W('9.19',611)]],
 num:[{q:'ضغط أقل من كام بيرتبط أكتر بالـ hypotony maculopathy؟',a:4,tol:0,unit:'mmHg',src:W('9.17',604)}],
 match:{title:'وصّل الـ grade بالوصف',pairs:[['Blebitis 1','Bleb لبني من غير AC'],['Blebitis 2','زائد AC reaction'],['Blebitis 3','زائد vitreous'],['Flat AC III','العدسة لامسة القرنية']],src:W('9.18',606)},
 cases:[{t:'دموع كتير بعد عملية الجلوكوما',stem:'راجل عنده 66 سنة، عامل trabeculectomy مع MMC من 3 أسابيع، بيشتكي من «دموع كتير» وزغللة. الضغط 3، والـ AC ضحلة grade I، والـ bleb مسطح.',
  steps:[{q:'أول اختبار؟',o:['Seidel test','Gonioscopy بس','ERG','Visual field'],a:0,why:'Bleb مسطح وضغط واطي: لازم نستبعد leak.'},
   {q:'الـ Seidel إيجابي على الـ bleb. البداية؟',o:['Aqueous suppressants وbandage CL، وممكن خياطة','Pilocarpine','نزوّد الستيرويد بس','SLT'],a:0},
   {q:'بعد يومين: الـ AC grade III. إيه المطلوب؟',o:['متابعة بعد أسبوع','إصلاح عاجل وتكوين الـ AC','نزوّد الـ atropine بس','قطرة ضغط'],a:1,why:'Lens–cornea touch طوارئ.'}],src:[W('9.17',604),W('9.19',611)]}]}
]};
COURSES.push(GLC);
