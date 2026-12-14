'use strict';
/* Uveitis/Endophthalmitis — paraphrased from Wills 9th ed. ch.12. Pages = PDF pages of the user's file. (مفيش PPP مجاني للـ uveitis) */
const UV={id:'uv',t:'Uveitis',lessons:[
{id:'u-ant',t:'Anterior uveitis وHLA-B27',k:'anterior uveitis iritis cells flare kp granulomatous mutton fat synechiae cycloplegic prednisolone hla-b27 ankylosing reactive arthritis fuchs posner-schlossman herpetic jia workup',src:[W('12.1',878),W('12.6',916)],
 body:`<p><b>الأعراض:</b> ألم، واحمرار (<b>ciliary flush</b>)، وحساسية نور، ونظر بيقل. <b>cells وflare</b>، وKP، وposterior synechiae، والضغط ممكن يقل أو يعلى.</p>
 <ul><li><b>Granulomatous</b> (mutton-fat KP، وKoeppe وBusacca nodules): sarcoid، وTB، وsyphilis، وVKH، وsympathetic.</li>
 <li><b>Non-granulomatous:</b> <b>HLA-B27</b> (الأشهر)، وidiopathic، وherpetic، وPosner–Schlossman، وFuchs.</li></ul>
 <p><b>الفحص:</b> أول نوبة، في عين واحدة، non-granulomatous، والقصة مش بتدل على حاجة: غالبًا <b>مش لازم فحص</b>. ولو متكرر، أو في العينين، أو granulomatous، أو posterior: فحص موجّه (HLA-B27، وsyphilis serology <b>دايمًا</b>، وsarcoid (صورة صدر وACE وlysozyme)، وTB (IGRA)).</p>
 <p><b>HLA-B27:</b> نوبات حادة في عين واحدة بتتبادل، وممكن <b>fibrin</b> وhypopyon. ankylosing spondylitis (ألم ضهر الصبح)، وreactive arthritis، وIBD، وpsoriasis.</p>
 <p><b>أنواع مميزة:</b></p><ul><li><b>Herpetic:</b> ضغط عالي، و<b>sectoral iris atrophy</b>، وcorneal scar. Antiviral مع الـ steroid.</li><li><b>Posner–Schlossman:</b> ضغط عالي جدًا مع التهاب خفيف، ونوبات (CMV).</li><li><b>Fuchs heterochromic:</b> stellate KP منتشرة، وheterochromia، ومن غير synechiae، وكتاراكت وجلوكوما. <b>الـ steroid مش مفيد</b>.</li><li><b>JIA:</b> بنات، وANA+، و<b>عين هادية من غير أعراض</b>، فـ screening بالـ slit lamp بانتظام.</li></ul>
 <p><b>العلاج:</b> <b>cycloplegic</b> (بيقلل الألم ويمنع synechiae)، و<b>prednisolone acetate 1%</b> كل 1–6 ساعات حسب الشدة، وبعدين taper ببطء. والضغط: aqueous suppressants (ونتجنب PG لو أمكن). والمقاوم: periocular أو systemic أو immunomodulatory.</p>`,
 keys:[['Granulomatous','Sarcoid، TB، syphilis، VKH'],['Syphilis serology','في أي uveitis بيتفحص'],['Fuchs','Stellate KP، ومن غير synechiae، والـ steroid مش مفيد'],['JIA','عين هادية، وscreening']],
 mcq:[{q:'أول نوبة iritis، non-granulomatous، في عين واحدة، والقصة مش بتدل على حاجة:',o:['فحص شامل','غالبًا مش لازم فحص','MRI','Biopsy'],a:1,src:W('12.1',885)},
  {q:'Mutton-fat KP. فكّر في:',o:['HLA-B27','Sarcoid أو TB أو syphilis','Fuchs','Posner–Schlossman'],a:1,src:W('12.1',879)},
  {q:'Iritis مع ضغط عالي وsectoral iris atrophy:',o:['Herpetic','HLA-B27','Fuchs','JIA'],a:0,src:W('12.1',883)},
  {q:'بنت عندها JIA وANA+. العين:',o:['حمرا ومؤلمة','غالبًا هادية من غير أعراض، فلازم screening','مش بتتأثر','Hypopyon دايمًا'],a:1,src:W('12.1',882)},
  {q:'Stellate KP منتشرة، وheterochromia، ومن غير synechiae:',o:['Fuchs heterochromic iridocyclitis','HLA-B27','Sarcoid','Herpetic'],a:0,src:W('12.1',883)}],
 fc:[['ليه cycloplegic في iritis؟','بيقلل الألم ويمنع الـ posterior synechiae.'],['HLA-B27 بيعمل إيه؟','نوبات حادة بتتبادل، وممكن fibrin وhypopyon.'],['Posner–Schlossman؟','ضغط عالي جدًا مع التهاب خفيف.']],
 tf:[['الـ steroid بيفيد في الـ Fuchs heterochromic iridocyclitis.',false,'',W('12.1',884)]]},

{id:'u-int',t:'Intermediate وPosterior uveitis وVasculitis وVKH وSympathetic',k:'intermediate uveitis pars planitis snowballs snowbanks multiple sclerosis posterior uveitis retinal vasculitis behcet vkh sunset glow serous detachment sympathetic ophthalmia dalen-fuchs white dot mewds birdshot apmppe serpiginous',src:[W('12.2',891),W('12.3',897),W('12.4',904),W('12.5',910),W('12.7',918),W('12.8',923)],
 body:`<p><b>Intermediate uveitis:</b> floaters، و<b>snowballs</b> و<b>snowbanks</b> (pars planitis)، وperiphlebitis، وCME (أشهر سبب لقلة النظر). الأسباب: idiopathic، و<b>MS</b>، وsarcoid، وLyme، وsyphilis. والعلاج لو النظر قل أو فيه CME: periocular أو intravitreal steroid، وsystemic، أو immunomodulatory.</p>
 <p><b>Posterior uveitis وpanuveitis:</b> الأسباب: toxo، وsyphilis، وTB، وsarcoid، وBehçet، وVKH، وsympathetic، وviral، وlymphoma (masquerade في الكبار).</p>
 <p><b>Retinal vasculitis:</b> sheathing، وnonperfusion. <b>Behçet:</b> occlusive vasculitis، وقرح في البُق والأعضاء التناسلية، وhypopyon بيتحرك. العلاج: immunomodulators (anti-TNF).</p>
 <p><b>VKH:</b> أصول آسيوية أو لاتينية أو متوسطية. panuveitis في العينين، و<b>serous RDs متعددة</b>، وdisc edema، وصداع، وطنين، وmeningismus. وبعدين vitiligo، وpoliosis، وalopecia، و<b>sunset glow fundus</b>. العلاج: <b>steroid systemic عالي بدري</b>، وimmunomodulators.</p>
 <p><b>Sympathetic ophthalmia:</b> panuveitis granulomatous في العينين بعد إصابة مخترقة أو عملية في عين واحدة، و<b>Dalen–Fuchs nodules</b>. العلاج: steroid وimmunosuppression. والـ enucleation الوقائي بس للعين المدمرة اللي مش بتتصلح.</p>
 <p><b>White dot syndromes:</b> MEWDS (ستات شابات، وعين واحدة، وبيخف لوحده)، وAPMPPE، وbirdshot (<b>HLA-A29</b>، ومحتاج immunomodulation)، وserpiginous (TB، ونشط).</p>`,
 mcq:[{q:'Snowballs وsnowbanks في شاب:',o:['Pars planitis، وفكّر في MS','Toxo','VKH','CMV'],a:0,src:W('12.2',891)},
  {q:'Panuveitis في العينين مع serous RDs متعددة، وصداع، وطنين:',o:['VKH','Sympathetic','Toxo','Birdshot'],a:0,src:W('12.7',918)},
  {q:'Birdshot مرتبط بـ:',o:['HLA-A29','HLA-B27','HLA-B51','HLA-DR4'],a:0,src:W('12.8',926)},
  {q:'Uveitis في العينين بعد إصابة مخترقة في عين واحدة:',o:['Sympathetic ophthalmia','VKH','Endophthalmitis','HLA-B27'],a:0,src:W('12.4',906)}],
 fc:[['Sunset glow fundus؟','VKH المزمن.'],['أشهر سبب لقلة النظر في intermediate uveitis؟','CME.'],['Behçet HLA؟','HLA-B51.']],
 tf:[['الـ MEWDS غالبًا بيخف لوحده.',true,'',W('12.8',925)]]},

{id:'u-inf',t:'Toxoplasmosis وSyphilis وCMV وARN',k:'toxoplasmosis headlight in fog satellite lesion pyrimethamine trimethoprim sulfamethoxazole syphilis neurosyphilis penicillin cmv retinitis cd4 pizza ganciclovir acute retinal necrosis valacyclovir',src:[W('12.9',932),W('12.10',938),W('12.12',943),W('12.13',949)],
 body:`<p><b>Toxoplasmosis:</b> <b>أشهر سبب لـ posterior uveitis</b>. retinochoroiditis بيضا جنب scar قديمة (<b>satellite</b>)، وvitritis شديد (<b>headlight in the fog</b>).</p>
 <ul><li>نعالج لو قريبة من الماكيولا أو الديسك، أو vitritis شديد، أو نظر بيقل، أو مناعة ضعيفة.</li>
 <li>العلاج: pyrimethamine مع folinic acid وsulfadiazine، أو <b>TMP-SMX</b> بديل. والـ steroid بعد 24 ساعة على الأقل من الـ antimicrobial، و<b>مش لوحده أبدًا</b>. ومش pyrimethamine في الحمل (spiramycin).</li>
 <li>TMP-SMX وقائي ممكن يقلل التكرار.</li></ul>
 <p><b>Syphilis («the great imitator»):</b> أي شكل uveitis، وplacoid chorioretinitis. الفحص: treponemal test، ونعمل HIV. <b>الـ ocular syphilis بيتعالج كـ neurosyphilis</b>: penicillin G IV كل 4 ساعات لمدة 14 يوم.</p>
 <p><b>CMV retinitis:</b> مناعة ضعيفة (HIV مع <b>CD4 أقل من 50</b>). نزيف مع تبييض (<b>pizza pie</b>)، أو granular طرفي، و<b>vitritis قليل</b>. العلاج: <b>valganciclovir</b> بالبُق، أو ganciclovir أو foscarnet، وحقن intravitreal لو قريبة من المركز. والـ ART. وفيه immune recovery uveitis.</p>
 <p><b>ARN:</b> ناس طبيعيين المناعة. necrotizing retinitis طرفي بيمشي بسرعة <b>حوالين الشبكية</b>، وvasculitis، وvitritis كتير. VZV أو HSV. خطر <b>RRD</b> كبير. العلاج <b>عاجل</b>: acyclovir IV أو valacyclovir بالبُق بجرعة عالية، وintravitreal ganciclovir أو foscarnet. والـ PORN في الـ HIV: vitritis قليل، وبيمشي بسرعة جدًا.</p>`,
 mcq:[{q:'Retinochoroiditis بيضا جنب scar قديمة، وvitritis شديد:',o:['Toxoplasmosis','CMV','ARN','Syphilis'],a:0,src:W('12.9',932)},
  {q:'Ocular syphilis. العلاج:',o:['Penicillin IM مرة واحدة','زي neurosyphilis: penicillin G IV 14 يوم','Doxycycline أسبوع','Steroid بس'],a:1,src:W('12.10',941)},
  {q:'مريض HIV والـ CD4 = 30، نزيف مع تبييض، وvitritis قليل:',o:['CMV retinitis','Toxo','ARN','Syphilis'],a:0,src:W('12.12',944)},
  {q:'Toxo: الـ steroid يتدّي إمتى؟',o:['لوحده','بعد 24 ساعة على الأقل من الـ antimicrobial','قبل الـ antimicrobial','ممنوع دايمًا'],a:1,src:W('12.9',936)},
  {q:'أهم مضاعفة متأخرة للـ ARN:',o:['RRD','Cataract','Glaucoma','Ptosis'],a:0,src:W('12.13',953)}],
 fc:[['Headlight in fog؟','Toxo مع vitritis.'],['Pizza pie؟','CMV retinitis.'],['Toxo في الحمل؟','Spiramycin، ومن غير pyrimethamine.',W('12.9',936)]],
 tf:[['الـ syphilis serology بتتعمل في أي uveitis مش واضح سببه.',true,'',W('12.1',886)]],
 match:{title:'وصّل العدوى بالعلامة',pairs:[['Toxoplasmosis','Satellite lesion'],['CMV','Pizza pie وvitritis قليل'],['ARN','Necrosis طرفي ومناعة طبيعية'],['Syphilis','Placoid chorioretinitis']],src:W('12.9',932)}},

{id:'u-endo',t:'Endophthalmitis',k:'acute postoperative endophthalmitis hypopyon evs tap and inject vancomycin ceftazidime vitrectomy light perception cutibacterium acnes chronic traumatic bacillus endogenous candida',src:[W('12.14',955),W('12.15',959),W('12.16',965),W('12.17',967),W('12.18',971)],
 body:`<p><b>Acute postoperative:</b> خلال 1–2 أسبوع (غالبًا 3–7 أيام) بعد العملية. ألم، ونظر بيقل، و<b>hypopyon</b>، وvitritis، وجفن منفوخ. الأسباب: <b>Staph epidermidis</b> (الأشهر)، وstaph aureus، وstrep.</p>
 <ul><li><b>Tap and inject فورًا</b>: عينة vitreous، و<b>vancomycin 1 مج</b> مع <b>ceftazidime 2.2 مج</b> intravitreal.</li>
 <li><b>EVS:</b> بعد الكتاراكت، لو النظر <b>LP بس</b>: vitrectomy فورًا. ولو HM أو أحسن: tap and inject كفاية. وsystemic antibiotics مافرقتش في الـ EVS.</li>
 <li>نتابع كل 12–24 ساعة، والألم بيقل كأول علامة استجابة.</li></ul>
 <p><b>Chronic:</b> <b>Cutibacterium (P.) acnes</b>: uveitis بيرجع بعد شهور، و<b>white plaque على الكبسولة</b>، وبيستجيب للـ steroid مؤقتًا. العلاج: intravitreal vancomycin، وممكن vitrectomy مع capsulectomy أو شيل العدسة. وكمان fungal. والـ bleb-related: strep، وعدواني.</p>
 <p><b>Traumatic:</b> <b>Bacillus cereus</b> (تربة)، وسريع جدًا. Antibiotic systemic (يغطي Bacillus) وintravitreal.</p>
 <p><b>Endogenous:</b> مناعة ضعيفة، وقسطرة، وتعاطي وريدي، وسكر. البكتيري: blood cultures، وIV antibiotics. والفطري: <b>Candida</b> (عقد بيضا شكل <b>string of pearls</b> في الـ vitreous)، وفحص كل مريض candidemia. والعلاج: antifungal systemic (fluconazole أو voriconazole) وintravitreal.</p>`,
 keys:[['Intravitreal','Vancomycin 1 مج + ceftazidime 2.2 مج'],['EVS LP','Vitrectomy فورًا'],['EVS HM أو أحسن','Tap and inject'],['Chronic','C. acnes، وwhite capsular plaque']],
 mcq:[{q:'بعد كتاراكت بـ 4 أيام: ألم وhypopyon، والنظر HM. حسب الـ EVS:',o:['Vitrectomy فورًا','Tap and inject','Steroid قطرة بس','متابعة'],a:1,src:W('12.14',957)},
  {q:'نفس الحالة والنظر LP بس:',o:['Tap and inject','Vitrectomy فورًا','Antibiotic بالبُق','متابعة'],a:1,src:W('12.14',957)},
  {q:'Uveitis بترجع بعد 3 شهور من الكتاراكت، وwhite plaque على الكبسولة:',o:['Cutibacterium acnes','Staph aureus','Candida','TASS'],a:0,src:W('12.15',960)},
  {q:'إصابة بجسم ملوث بالتربة، وendophthalmitis سريع جدًا:',o:['Bacillus cereus','Staph epidermidis','Candida','C. acnes'],a:0,src:W('12.16',965)},
  {q:'String of pearls في الـ vitreous في مريض عنده قسطرة:',o:['Candida','Toxo','CMV','Sarcoid'],a:0,src:W('12.18',971)}],
 fc:[['أشهر بكتيريا في الـ acute postop؟','Staph epidermidis.'],['أول علامة استجابة؟','الألم بيقل.',W('12.14',959)],['TASS؟','التهاب sterile بعد العملية بساعات، ومن غير ألم كتير، وبيستجيب للـ steroid.']],
 tf:[['الـ EVS لقت إن الـ systemic antibiotics فرقت في النتيجة.',false,'',W('12.14',958)]],
 cases:[{t:'ألم بعد الكتاراكت',stem:'راجل 70 سنة عمل phaco من 5 أيام. جه بألم شديد، والنظر HM، وhypopyon 2 مم، والـ fundus مش باين.',
  steps:[{q:'التشخيص؟',o:['Acute postoperative endophthalmitis','TASS','Iritis عادي','Glaucoma'],a:0},
   {q:'الخطوة؟',o:['Tap وinject (vancomycin وceftazidime) فورًا','Steroid قطرة ومتابعة بكرة','Vitrectomy إجباري','Antibiotic بالبُق'],a:0,why:'EVS: النظر HM أو أحسن، فالـ tap and inject كفاية.'},
   {q:'المتابعة؟',o:['كل 12–24 ساعة','بعد أسبوع','بعد شهر','مش لازم'],a:0}],src:[W('12.14',957)]}]}
]};
COURSES.push(UV);
