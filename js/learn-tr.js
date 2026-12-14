'use strict';
/* Trauma — paraphrased from Wills Eye Manual 9th ed. ch.3. Pages = PDF pages of the user's file. */
const TRA={id:'tra',t:'Trauma',lessons:[
{id:'t-chem',t:'Chemical وThermal burns',k:'chemical burn alkali acid irrigation ph litmus limbal ischemia roper-hall dua amniotic membrane thermal',src:[W('3.1',65),W('3.2',71)],
 body:`<p><b>الـ chemical burn طوارئ حقيقية:</b> <b>الغسيل قبل أي فحص</b>، حتى قبل قياس النظر.</p>
 <ul><li>بمحلول ملح أو Ringer لاكتات (ولو مش موجود، أي مية نضيفة) لمدة 30 دقيقة على الأقل، مع speculum وقلب الجفن.</li>
 <li><b>نستنى 5–10 دقايق</b> بعد ما نوقف، ونقيس الـ <b>pH</b> في الـ fornices بالـ litmus، ونكمّل لحد ما يوصل <b>7.0–7.4</b>.</li>
 <li><b>متعادلش حمض بقلوي أو العكس أبدًا</b> (التفاعل نفسه بيعمل حرق).</li>
 <li>ننضف الـ fornices من الجزيئات (خصوصًا الجير)، وبـ cotton tip مبلول.</li></ul>
 <p><b>القلوي أخطر من الحمض</b> لأنه بيخترق. والـ <b>limbal ischemia</b> (الـ blanching) هي أهم علامة للتشخيص.</p>
 <p><b>الخفيف:</b> cycloplegic، وantibiotic، وستيرويد موضعي لأسبوع (حتى لو فيه epithelial defect، وخصوصًا القلوي)، ومسكنات، وعلاج الضغط لو عالي.</p>
 <p><b>الشديد:</b> نفس العلاج، وكمان doxycycline وفيتامين C بالبُق (بيقللوا الـ collagenase وذوبان القرنية)، وamniotic membrane، وbandage CL. وبعد 10–14 يوم نقلل الستيرويد عشان الـ melting. والمضاعفات: symblepharon، وlimbal stem cell deficiency، وجلوكوما.</p>
 <p><b>Thermal:</b> نبرّد، وantibiotic ointment، وcycloplegic. والحروق الكبيرة: نحمي القرنية من الـ exposure.</p>`,
 mcq:[{q:'مريض جه بحرق جير في العين. أول حاجة:',o:['نقيس النظر','غسيل فوري قبل أي فحص','Fluorescein','نحوّل'],a:1,src:W('3.1',65)},
  {q:'بعد الغسيل، نقيس الـ pH إمتى؟',o:['فورًا','بعد 5–10 دقايق','بعد ساعة','مش لازم'],a:1,src:W('3.1',66)},
  {q:'أهم علامة لشدة الـ chemical burn:',o:['Chemosis','Limbal ischemia (blanching)','احمرار','دموع'],a:1,src:W('3.1',68)},
  {q:'في الحرق الشديد، ليه doxycycline وفيتامين C؟',o:['مضاد بكتيريا بس','بيقللوا الـ collagenase وذوبان القرنية','بيقللوا الضغط','مسكنات'],a:1,src:W('3.1',69)}],
 fc:[['الـ pH المطلوب؟','7.0–7.4.'],['ليه القلوي أخطر؟','بيخترق الأنسجة (saponification).'],['ممكن نعادل القلوي بحمض؟','لأ أبدًا.']],
 tf:[['لازم نقيس النظر قبل غسيل الـ chemical burn.',false,'الغسيل الأول.',W('3.1',65)]],
 num:[{q:'أقل pH طبيعي نوقف عنده الغسيل:',a:7,tol:0,unit:'',src:W('3.1',66)}]},

{id:'t-abr',t:'Corneal abrasion وForeign body وConjunctival laceration',k:'corneal abrasion contact lens pseudomonas patch foreign body rust ring seidel conjunctival laceration iofb',src:[W('3.3',74),W('3.4',78),W('3.5',82)],
 body:`<p><b>Corneal abrasion:</b> ألم، وحساسية نور، وإحساس بجسم غريب. Fluorescein، ونقلب الجفن نشوف جسم غريب. ونفرّق عن recurrent erosion والـ HSV.</p>
 <ul><li>العلاج: antibiotic (ointment أو قطرة)، وcycloplegic لو فيه ألم أو iritis. والمسكنات بالبُق.</li>
 <li><b>لابس عدسات: متقفلش العين (no patch)</b>، ونغطي الـ <b>Pseudomonas</b> (fluoroquinolone أو aminoglycoside).</li>
 <li>المتابعة: الكبيرة أو اللي في النص بكرة. ولابس العدسات لحد ما يخف.</li>
 <li><b>متدّيش anesthetic drops للبيت أبدًا</b>.</li></ul>
 <p><b>Foreign body:</b> نسأل على الآلة (طرق معدن على معدن: <b>IOFB</b>). ونسأل على الـ tetanus. نقلب الجفن، ونعمل Seidel لو فيه شك.</p>
 <ul><li>نشيله بـ needle أو spud تحت الـ slit lamp، والـ <b>rust ring</b> بالـ burr (ممكن يتساب في المحور البصري لو عميق).</li>
 <li>لو فيه شك في اختراق أو جسم معدني: <b>CT</b> (مش MRI).</li>
 <li>أجسام كتير تحت الجفن: vertical streaks في الـ fluorescein.</li></ul>
 <p><b>Conjunctival laceration:</b> لازم نستبعد <b>ruptured globe وIOFB</b> (نفحص الصلبة تحت الجرح، وDFE، وCT لو شك). أغلبها بتخف من غير خياطة. والكبيرة (1–1.5 سم أو أكتر) ممكن تتخيط.</p>`,
 mcq:[{q:'Abrasion في واحد لابس عدسات:',o:['Patch وantibiotic','من غير patch، ومضاد يغطي Pseudomonas','ستيرويد','Anesthetic للبيت'],a:1,src:W('3.3',76)},
  {q:'Foreign body معدني بعد طرق حديد على حديد. التصوير:',o:['MRI','CT','مش لازم','X-ray صدر'],a:1,src:W('3.4',79)},
  {q:'Vertical linear staining في الـ fluorescein:',o:['Foreign body تحت الجفن الفوقاني','HSV','Dry eye','Exposure'],a:0,src:W('3.4',79)}],
 fc:[['Anesthetic للبيت؟','لأ أبدًا (بيأخر الالتئام ويعمل قرحة).'],['Rust ring عميق في المحور؟','ممكن يتساب ويتشال بعدين.'],['Conjunctival laceration، أهم حاجة نستبعدها؟','Ruptured globe وIOFB.',W('3.5',83)]],
 tf:[['أغلب الـ conjunctival lacerations محتاجة خياطة.',false,'',W('3.5',83)]]},

{id:'t-hyp',t:'Traumatic iritis وHyphema وAngle recession',k:'traumatic iritis hyphema microhyphema rebleed sickle cell iop shield cycloplegic angle recession iridodialysis cyclodialysis',src:[W('3.6',84),W('3.7',85),W('3.8',93)],
 body:`<p><b>Traumatic iritis:</b> ألم، وحساسية نور، وcells في الـ AC بعد ضربة. العلاج: cycloplegic مع أو من غير ستيرويد. ومتابعة مع gonioscopy بعد كام أسبوع.</p>
 <p><b>Hyphema:</b> لازم نستبعد <b>ruptured globe</b> الأول.</p>
 <ul><li>نسأل على الـ <b>sickle cell</b> (Sickledex)، والـ anticoagulants، والـ bleeding.</li>
 <li><b>العلاج:</b> الراس مرفوعة (30–45°)، و<b>shield</b> على طول، و<b>من غير patch</b> (عشان نلاحظ الـ rebleed)، وcycloplegic، ونتجنب aspirin والـ NSAIDs، وacetaminophen بس، وستيرويد لو فيه iritis.</li>
 <li><b>الضغط:</b> مش sickle: علاج لو 30 أو أكتر (beta-blocker الأول، وبعدين alpha-agonist أو CAI، ونتجنب PG والـ miotics). و<b>sickle: علاج لو 24 أو أكتر</b>. نبدأ بـ beta-blocker، ونتجنب الـ dorzolamide والـ diuretics (بيزوّدوا الـ sickling). ولو محتاجين CAI: methazolamide.</li>
 <li>الـ <b>rebleed</b> غالبًا في أول أيام، وبيكون أسوأ.</li>
 <li><b>Surgical evacuation:</b> لو الضغط عالي ومش بيتظبط، أو corneal blood staining، أو hyphema كلي. وفي الـ sickle بحدود أقل (لو الضغط 24 أو أكتر لأكتر من 24 ساعة).</li>
 <li>مفيش مجهود لمدة أسبوع على الأقل. وبعد <b>4 أسابيع: gonioscopy وDFE مع depression</b>. والـ <b>angle recession</b> بتعمل جلوكوما متأخرة، فمتابعة سنوية.</li></ul>
 <p><b>Iridodialysis:</b> انفصال الـ iris root، وممكن polycoria. <b>Cyclodialysis:</b> انفصال الـ ciliary body، و<b>hypotony</b>. العلاج: atropine، وبعدين laser أو خياطة.</p>`,
 keys:[['Hyphema، مش sickle','علاج الضغط لو 30 أو أكتر'],['Hyphema، sickle','علاج الضغط لو 24 أو أكتر'],['Sickle','نتجنب dorzolamide والـ diuretics'],['4 أسابيع','Gonioscopy وDFE']],
 mcq:[{q:'Hyphema في مريض sickle trait، والضغط 26:',o:['مفيش علاج','يتعالج (الحد 24)، ونبدأ بـ beta-blocker','Dorzolamide أول حاجة','Acetazolamide'],a:1,src:W('3.7',88)},
  {q:'ليه منحطش patch في الـ hyphema؟',o:['عشان نلاحظ الـ rebleed','بيعمل عدوى','بيرفع الضغط','مش مريح'],a:0,src:W('3.7',88)},
  {q:'متابعة الـ hyphema بعد 4 أسابيع لازم فيها:',o:['Gonioscopy وDFE مع depression','ERG','MRI','مفيش'],a:0,src:W('3.7',91)},
  {q:'مسكن مناسب في الـ hyphema:',o:['Aspirin','Ibuprofen','Acetaminophen','Naproxen'],a:2,src:W('3.7',88)}],
 fc:[['Cyclodialysis؟','انفصال الـ ciliary body مع hypotony.'],['Angle recession خطرها؟','جلوكوما متأخرة.'],['Sickle وCAI؟','Methazolamide بدل acetazolamide، وبحذر.']],
 tf:[['الـ prostaglandins كويسة للضغط في الـ hyphema.',false,'بتزوّد الالتهاب.',W('3.7',88)]]},

{id:'t-open',t:'Corneal laceration وRuptured globe وIOFB',k:'corneal laceration seidel ruptured globe open globe shield npo ct cefazolin vancomycin iofb endophthalmitis siderosis chalcosis sympathetic ophthalmia',src:[W('3.9',95),W('3.10',98),W('3.11',102)],
 body:`<p><b>Corneal laceration:</b> الـ <b>Seidel</b> إيجابي يعني full-thickness. والـ partial thickness ممكن bandage CL أو glue.</p>
 <p><b>علامات الـ ruptured globe:</b> جرح full-thickness، و<b>subconjunctival hemorrhage 360° bullous</b>، والـ AC أعمق أو أضحل من التانية، و<b>peaked pupil</b>، وuveal prolapse، وضغط واطي، وحركة محدودة في اتجاه القطع.</p>
 <p><b>لما نشخّص، نوقف الفحص:</b></p><ul>
 <li><b>Hard shield</b>، و<b>من غير patch</b>، ومن غير ضغط على العين ولا قطرات.</li>
 <li><b>CT</b> للمخ والـ orbits (قطاعات 1 مم) للـ IOFB. ومن غير B-scan لو الجرح الأمامي واضح.</li>
 <li><b>NPO</b> ودخول مستشفى، وراحة.</li>
 <li><b>Antibiotic systemic خلال 6 ساعات</b> (cefazolin مع vancomycin مثلًا).</li>
 <li><b>Tetanus</b>، ومضاد قيء ومسكن (القيء بيزوّد الضغط).</li>
 <li>الإصلاح في العمليات بأسرع وقت.</li></ul>
 <p><b>IOFB:</b> <b>CT</b>. و<b>MRI ممنوع لو فيه احتمال معدن</b>. والخشب والزجاج ممكن مايبانوش في CT. خطر <b>endophthalmitis</b> (وخصوصًا Bacillus والتربة). والحديد بيعمل <b>siderosis</b> (iris غامق، وERG بيقل)، والنحاس بيعمل <b>chalcosis</b> (Kayser-Fleischer وsunflower cataract). والعلاج: جراحة بدري.</p>
 <p><b>Sympathetic ophthalmia:</b> نادرة، وبتعمل uveitis في العينين بعد إصابة مخترقة. وده سبب نفكّر في enucleation بدري (خلال 2 أسبوع) للعين المدمرة اللي مش بتشوف.</p>`,
 mcq:[{q:'Subconjunctival hemorrhage 360° bullous وpeaked pupil بعد ضربة:',o:['Hyphema بس','Ruptured globe','Iritis','Abrasion'],a:1,src:W('3.10',99)},
  {q:'Ruptured globe. الصح:',o:['Pressure patch','Hard shield وNPO وantibiotic خلال 6 ساعات','B-scan بالضغط','قطرات موسعة'],a:1,src:W('3.10',100)},
  {q:'IOFB حديد مش متشال لفترة طويلة:',o:['Chalcosis','Siderosis','Endophthalmitis بس','مفيش'],a:1,src:W('3.11',103)},
  {q:'تصوير ممنوع لو فيه شك في IOFB معدني:',o:['CT','MRI','B-scan','X-ray'],a:1,src:W('3.11',104)}],
 fc:[['Seidel إيجابي؟','Full-thickness leak.'],['Chalcosis علاماتها؟','Kayser-Fleischer ring وsunflower cataract.'],['ليه مضاد قيء في الـ open globe؟','القيء بيزوّد الضغط ويطلّع محتويات العين.']],
 tf:[['نعمل B-scan روتيني في كل ruptured globe.',false,'لأ لو الجرح الأمامي واضح.',W('3.10',100)]],
 cases:[{t:'ضربة بشاكوش',stem:'شاب بيطرق حديد على حديد، حس بحاجة خبطت عينه. النظر 20/60، وجرح صغير في القرنية الـ Seidel فيه إيجابي، وثقب في الـ iris.',
  steps:[{q:'أهم شك؟',o:['IOFB معدني','Abrasion','Conjunctivitis','Iritis'],a:0},
   {q:'التصوير؟',o:['CT orbits (قطاعات 1 مم)','MRI','مفيش','OCT'],a:0},
   {q:'الإجراءات؟',o:['Shield وNPO وantibiotic IV خلال 6 ساعات وtetanus وجراحة','Patch وantibiotic قطرة','ستيرويد بس','متابعة'],a:0}],src:[W('3.10',100),W('3.11',104)]}]},

{id:'t-post',t:'Commotio retinae وChoroidal rupture وSclopetaria وPurtscher وAbusive head trauma',k:'commotio retinae berlin edema choroidal rupture cnv sclopetaria purtscher pancreatitis shaken baby retinal hemorrhages',src:[W('3.13',108),W('3.14',111),W('3.15',114),W('3.16',116),W('3.17',119)],
 body:`<ul>
 <li><b>Commotio retinae (Berlin edema):</b> تبييض في الشبكية بعد ضربة، والأوعية سليمة. النظر مش دايمًا بيتماشى مع شكلها. غالبًا بتروح لوحدها في أسابيع. ومتابعة بعد 1–2 أسبوع.</li>
 <li><b>Choroidal rupture:</b> خط أصفر أبيض على شكل <b>هلال حوالين الديسك</b>. ممكن يتغطى بدم في الأول. خطرها <b>CNV</b> بعدين (أكتر لو طويلة أو قريبة من الفوفيا)، فـ Amsler وOCT، والـ CNV يتعالج بـ anti-VEGF.</li>
 <li><b>Sclopetaria:</b> كسر في الشبكية والـ choroid من مقذوف سريع عدّى جنب العين من غير ما يخترقها. RD نادر، وغالبًا متابعة.</li>
 <li><b>Purtscher:</b> CWS ونزيف، و<b>Purtscher flecken</b> في العينين بعد <b>إصابة بعيدة عن العين</b> (ضغط على الصدر، أو كسور عظام طويلة). والـ <b>Purtscher-like</b>: pancreatitis، وlupus، وTTP، والولادة. مفيش علاج مثبت.</li>
 <li><b>Abusive head trauma (shaken baby):</b> طفل غالبًا أقل من 3 سنين، <b>نزيف في الشبكية كتير في كل الطبقات لحد الأطراف</b>، وممكن <b>retinoschisis</b> (macular)، وsubdural hematoma، وكسور. لازم <b>فريق حماية الطفل</b>، وتصوير، وتوثيق بالصور. والقصة مش متماشية مع الإصابة.</li></ul>`,
 mcq:[{q:'خط أصفر على شكل هلال حوالين الديسك بعد ضربة:',o:['Commotio','Choroidal rupture','Angioid streaks','Lacquer crack'],a:1,src:W('3.14',111)},
  {q:'أهم خطر متأخر للـ choroidal rupture:',o:['RD','CNV','Glaucoma','Cataract'],a:1,src:W('3.14',113)},
  {q:'CWS ونزيف في العينين بعد حادثة عربية فيها ضغط على الصدر:',o:['Purtscher','DR','HTN','CRVO'],a:0,src:W('3.16',117)},
  {q:'رضيع عنده نزيف كتير في كل طبقات الشبكية لحد الأطراف وretinoschisis:',o:['ولادة طبيعية','Abusive head trauma، وفريق حماية الطفل','Leukemia بس','ROP'],a:1,src:W('3.17',120)}],
 fc:[['Berlin edema؟','Commotio retinae في الماكيولا.'],['Purtscher-like أسبابه؟','Pancreatitis، وlupus، وTTP، والـ fat embolism.'],['Sclopetaria؟','كسر شبكية وchoroid من مقذوف جنب العين.']],
 tf:[['الـ commotio retinae محتاجة ليزر.',false,'غالبًا بتروح لوحدها.',W('3.13',110)]]},

{id:'t-lid',t:'Eyelid laceration',k:'eyelid laceration canalicular laceration probing lid margin repair levator orbital fat tetanus animal bite rabies',src:[W('3.18',122)],
 body:`<p><b>الأول:</b> نستبعد <b>ruptured globe</b>، والـ <b>IOFB</b>، والـ orbital FB. ونسأل على الـ tetanus، وعضة الحيوان (rabies وantibiotic).</p>
 <ul><li>أي جرح <b>nasal للـ punctum</b>، حتى لو مش واضح إنه وصل: <b>probing وirrigation</b> لاستبعاد <b>canalicular laceration</b>.</li>
 <li>لو <b>orbital fat</b> ظاهر في جرح الجفن الفوقاني: يعني اختراق للـ septum، وخطر على الـ levator، وCT.</li>
 <li>الـ ptosis مع الجرح: levator injury.</li></ul>
 <p><b>الإصلاح:</b> البسيط في الطوارئ. والـ <b>lid margin</b> بخياطة دقيقة عشان مايحصلش notching. والـ canalicular بـ stent، ويفضّل خلال 24–48 ساعة. والحالات المعقدة (levator، أو tissue loss، أو medial canthus) في العمليات. والإصلاح ممكن يتأجل لحد 24–48 ساعة لو مفيش موارد، مع تغطية الجرح.</p>`,
 mcq:[{q:'جرح في الجفن التحتاني nasal للـ punctum:',o:['خياطة جلد بس','Probing وirrigation لاستبعاد canalicular laceration','متابعة','Antibiotic بس'],a:1,src:W('3.18',123)},
  {q:'Orbital fat ظاهر في جرح الجفن الفوقاني يعني:',o:['جرح سطحي','اختراق للـ septum، وممكن levator injury','طبيعي','Chalazion'],a:1,src:W('3.18',124)}],
 fc:[['أول حاجة في أي eyelid laceration؟','نستبعد ruptured globe وIOFB.'],['Canalicular repair؟','بـ stent، ويفضّل خلال 24–48 ساعة.']],
 tf:[['أي eyelid laceration لازم تتصلح في نفس الساعة.',false,'ممكن تتأجل 24–48 ساعة مع تغطيتها.',W('3.18',126)]]},

{id:'t-orb',t:'Blowout fracture وRetrobulbar hemorrhage وTON وOrbital FB',k:'orbital blowout fracture white-eyed entrapment oculocardiac reflex 1-2 weeks retrobulbar hemorrhage compartment syndrome canthotomy cantholysis traumatic optic neuropathy crash steroids',src:[W('3.19',131),W('3.20',140),W('3.21',149),W('3.22',155)],
 body:`<p><b>Blowout fracture:</b> diplopia (خصوصًا في الـ upgaze)، وتنميل في الخد (infraorbital nerve)، وenophthalmos، وsubcutaneous emphysema. نعمل CT orbits (axial وcoronal).</p>
 <ul><li><b>White-eyed blowout fracture</b> (أطفال وشباب): العين مش حمرا، بس فيه <b>entrapment</b> وألم وغثيان وقيء وبطء نبض (<b>oculocardiac reflex</b>). <b>جراحة عاجلة خلال 24–48 ساعة</b>.</li>
 <li><b>جراحة خلال 1–2 أسبوع:</b> diplopia مستمرة في الـ primary أو الـ downgaze ومش بتتحسن، أو enophthalmos أكتر من 2 مم، أو كسر كبير (أكتر من نص الـ floor).</li>
 <li>نمنع <b>نفخ الأنف</b>، وdecongestants 3 أيام، وتلج. والـ antibiotic اختياري. وكل كسور الـ orbit تتفحص خلال 48 ساعة.</li></ul>
 <p><b>Retrobulbar hemorrhage (orbital compartment syndrome):</b> proptosis، وعين قاسية، وضغط عالي، وRAPD، ونظر بيقل. <b>Canthotomy وcantholysis فورًا قبل الـ CT</b> لو فيه optic neuropathy أو الضغط عالي جدًا (مثلًا أكتر من 40).</p>
 <p><b>Traumatic optic neuropathy:</b> RAPD بعد إصابة، والديسك طبيعي في الأول. نعمل CT لاستبعاد كسر ضاغط أو hematoma. والـ <b>high-dose steroids</b> بعد CRASH: <b>متدّيهاش</b> لو فيه TBI أو الإصابة أقدم من 8 ساعات. وأغلب الحالات متابعة.</p>
 <p><b>Orbital FB:</b> الخشب خطر عدوى، فيتشال. والمعادن الخاملة ممكن تتساب. والـ MRI ممنوع لو معدن.</p>`,
 mcq:[{q:'طفل بعد ضربة، العين بيضا من غير احمرار، بس الـ upgaze محدود وعنده قيء وبطء نبض:',o:['متابعة أسبوعين','White-eyed blowout، جراحة عاجلة','Concussion بس','Antibiotic'],a:1,src:W('3.19',136)},
  {q:'Proptosis وعين قاسية وضغط 50 وRAPD بعد ضربة:',o:['CT الأول','Canthotomy وcantholysis فورًا','Mannitol بس','متابعة'],a:1,src:W('3.20',143)},
  {q:'TON مع TBI. الـ high-dose steroids:',o:['لازم','متدّيهاش (CRASH)','بعد 24 ساعة','بالبُق بس'],a:1,src:W('3.21',153)},
  {q:'Blowout fracture: النصيحة المهمة:',o:['ممنوع نفخ الأنف','نفخ الأنف كتير','Patch','قطرات ستيرويد'],a:0,src:W('3.19',137)}],
 fc:[['Oculocardiac reflex؟','بطء نبض أكتر من 20% مع ضغط على العين أو شد العضلة.'],['Enophthalmos يستاهل جراحة؟','أكتر من 2 مم.'],['Canthotomy قبل CT؟','أيوه لو النظر مهدد.']],
 tf:[['الـ antibiotic إجباري في كل orbital fracture.',false,'',W('3.19',137)]],
 match:{title:'وصّل الحالة بالتوقيت',pairs:[['White-eyed blowout','خلال 24–48 ساعة'],['Diplopia مستمرة','خلال 1–2 أسبوع'],['Retrobulbar hemorrhage','Canthotomy فورًا'],['Ruptured globe','Antibiotic خلال 6 ساعات']],src:W('3.19',138)}}
]};
COURSES.push(TRA);
