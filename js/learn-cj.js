'use strict';
/* Conjunctiva/Sclera/External — paraphrased from Wills 9th ed. ch.5 + AAO Conjunctivitis PPP (2023) + Blepharitis PPP (2023). */
Object.assign(SRC,{
  cjp:{n:'AAO Conjunctivitis PPP (2023)',d:'AAO Cornea/External Disease Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/education/preferred-practice-pattern/conjunctivitis-ppp-2023'},
  blp:{n:'AAO Blepharitis PPP (2023)',d:'AAO Cornea/External Disease Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/new-preferredpracticepatternguideline-4'}
});
LIBKEYS.push('cjp','blp');
const CJ=(s,p)=>({k:'cjp',s,p}),BL=(s,p)=>({k:'blp',s,p});
const CJC={id:'cj',t:'Conjunctiva وExternal',lessons:[
{id:'c-viral',t:'Viral وBacterial conjunctivitis',k:'viral conjunctivitis adenovirus ekc follicles preauricular contagious hsv bacterial gonococcal hyperacute ceftriaxone neonatal',src:[W('5.1',298),CJ('Highlights',11)],
 body:`<p><b>Viral (adenovirus):</b> احمرار، ودموع، وإحساس رمل، وغالبًا بيبدأ في عين وينتقل للتانية. <b>Follicles</b> وpreauricular node. وممكن pseudomembranes، وsubepithelial infiltrates (EKC) بعد 1–2 أسبوع.</p>
 <ul><li>العلاج: دموع صناعية، وكمادات باردة، و<b>من غير antibiotic</b>. والـ pseudomembrane تتشال. والستيرويد لو الـ SEIs بتقلل النظر أو فيه pseudomembranes (بحذر وببطء في السحب).</li>
 <li>المرض بيفضل 2–3 أسابيع. <b>معدي جدًا</b>: غسيل إيد، ومن غير مشاركة فوط، ونعقم الأدوات.</li>
 <li><b>HSV:</b> في عين واحدة، وfollicles، وvesicles على الجفن. Antiviral.</li></ul>
 <p><b>Bacterial:</b> إفرازات صديدية، وpapillae. الخفيف غالبًا بيخف لوحده. وantibiotic واسع (trimethoprim/polymyxin أو fluoroquinolone).</p>
 <p><b>Gonococcal (hyperacute):</b> صديد كتير جدًا بيرجع بسرعة بعد ما نمسحه، وchemosis، وخطر <b>perforation</b> القرنية. طوارئ: Gram stain وculture، و<b>ceftriaxone systemic</b> مع تغطية الـ chlamydia، وغسيل بالمحلول، ونفحص القرنية كل يوم.</p>
 <p><b>Neonatal:</b> chemical (أول يوم)، وgonococcal (3–4 أيام، Wills 8.9)، وchlamydia (5–14 يوم، وعلاجها systemic erythromycin عشان الـ pneumonia)، وHSV. والوقاية: erythromycin 0.5% ointment.</p>
 <p><b>الـ Conjunctivitis PPP:</b> ماينفعش نستخدم antibiotic أو ستيرويد عشوائي. والـ conjunctivitis المزمنة أو اللي مش بتستجيب ممكن تكون ورم، أو MMP، أو chlamydia. والتعقيم بـ <b>bleach مخفف 1:10</b> (الـ alcohol والـ hydrogen peroxide مش كفاية). وفيه تطعيم zoster لكل اللي عندهم 50 سنة أو أكتر.</p>
 ${DIFF('<b>مدة العدوى في الـ viral conjunctivitis:</b> Wills بيقول حوالي <b>10–12 يوم</b> من البداية. والـ Conjunctivitis PPP بيقول غالبًا <b>10–14 يوم</b>.')}
 ${DIFF('<b>جرعة الـ ceftriaxone في الـ gonococcal conjunctivitis عند الكبار:</b> Wills بيدّي <b>1 جم IM</b> مرة واحدة مع azithromycin 1 جم بالبُق. والـ Conjunctivitis PPP بيدّي <b>500 مج IM</b> مرة واحدة، وغالبًا مع azithromycin أو doxycycline. ولو القرنية متأثرة، Wills بيدخّل المريض المستشفى ويدّي 1 جم IV.')}`,
 mcq:[{q:'Follicles وpreauricular node واحمرار بدأ في عين وانتقل للتانية:',o:['Bacterial','Adenoviral','Allergic','Gonococcal'],a:1,src:W('5.1',298)},
  {q:'صديد كتير جدًا بيرجع بسرعة، وchemosis:',o:['Viral','Gonococcal، طوارئ','Allergic','Dry eye'],a:1,src:W('5.1',311)},
  {q:'حسب الـ PPP، تعقيم رأس جهاز الضغط من الـ adenovirus:',o:['Alcohol 70%','Bleach مخفف 1:10 أو رؤوس single-use','Hydrogen peroxide 3%','مية'],a:1,src:CJ('Highlights',11)},
  {q:'رضيع عنده conjunctivitis في اليوم العاشر:',o:['Chemical','Chlamydia (علاج systemic)','Gonococcal','طبيعي'],a:1,src:W('5.1',313)}],
 fc:[['ليه نعالج chlamydia الرضيع systemic؟','عشان الـ pneumonia.'],['SEIs بعد adenovirus؟','Subepithelial infiltrates، وستيرويد لو بتقلل النظر.'],['Conjunctivitis مزمنة مش بتستجيب؟','فكّر في ورم، أو MMP، أو chlamydia (PPP).',CJ('Highlights',11)]],
 tf:[['الـ viral conjunctivitis محتاجة antibiotic.',false,'',CJ('Highlights',11)]]},

{id:'c-all',t:'Allergic وVernal/Atopic وChronic conjunctivitis',k:'allergic conjunctivitis antihistamine mast cell vernal shield ulcer trantas atopic cyclosporine chlamydial inclusion trachoma molluscum parinaud oculoglandular slk floppy eyelid',src:[W('5.1',305),W('5.2',314),W('5.3',321),W('5.4',323)],
 body:`<p><b>Allergic:</b> <b>حكة</b>، وchemosis، وpapillae، وإفرازات مائية. العلاج: نبعد عن المسبب، وكمادات باردة، و<b>antihistamine/mast cell stabilizer</b> (olopatadine مثلًا). والستيرويد الخفيف لفترة قصيرة في الشديد.</p>
 <p><b>Vernal:</b> ولاد صغيرين، وفي الربيع والصيف، و<b>giant cobblestone papillae</b> في الجفن الفوقاني، و<b>Horner–Trantas dots</b>، و<b>shield ulcer</b>. <b>Atopic:</b> كبار معاهم eczema، وطول السنة، وscarring، وkeratoconus، وكتاراكت. العلاج: mast cell stabilizer وقائي، وستيرويد في النوبات الشديدة، و<b>cyclosporine</b> أو tacrolimus. والـ shield ulcer ممكن يحتاج debridement.</p>
 <p><b>Chronic conjunctivitis (أكتر من 4 أسابيع):</b></p><ul>
 <li><b>Chlamydial inclusion:</b> شباب، وfollicles في الجفن التحتاني، وsuperior pannus، وممكن معاها إفرازات تناسلية. العلاج: <b>azithromycin 1 جم</b> مرة واحدة أو doxycycline، ونعالج الشريك.</li>
 <li><b>Trachoma:</b> follicles في الجفن الفوقاني، وArlt line، وHerbert pits، وtrichiasis. استراتيجية <b>SAFE</b>.</li>
 <li><b>Molluscum:</b> nodule بسرة في الجفن مع follicular conjunctivitis. نشيلها.</li>
 <li>MMP، والأورام، والـ floppy eyelid (sleep apnea).</li></ul>
 <p><b>Parinaud oculoglandular:</b> granuloma في الملتحمة مع lymph node كبيرة. أشهر سبب: <b>cat-scratch (Bartonella)</b>، وكمان TB، والـ tularemia، والـ syphilis.</p>
 <p><b>Superior limbic keratoconjunctivitis:</b> احمرار وثخانة في الملتحمة العليا، وfilaments. ستات، و<b>thyroid</b> (نعمل TFTs). العلاج: silver nitrate، أو dryness treatment، أو resection.</p>`,
 mcq:[{q:'ولد عنده حكة في الربيع وgiant papillae في الجفن الفوقاني ونقط بيضا عند الـ limbus:',o:['Vernal','Viral','Chlamydia','Trachoma'],a:0,src:W('5.1',307)},
  {q:'Chlamydial inclusion conjunctivitis. العلاج:',o:['قطرة antibiotic بس','Azithromycin 1 جم بالبُق مرة واحدة، ونعالج الشريك','ستيرويد','مفيش'],a:1,src:W('5.2',316)},
  {q:'Parinaud oculoglandular أشهر سبب:',o:['Cat-scratch (Bartonella)','HSV','Adenovirus','Allergy'],a:0,src:W('5.3',321)},
  {q:'SLK مرتبط بـ:',o:['Thyroid','السكر','الضغط','Myopia'],a:0,src:W('5.4',323)}],
 fc:[['Shield ulcer؟','قرحة sterile في القرنية العليا في الـ vernal.'],['SAFE؟','Surgery، وAntibiotics، وFace washing، وEnvironmental improvement (trachoma).'],['Floppy eyelid؟','فكّر في sleep apnea (PPP).',CJ('Highlights',11)]],
 tf:[['الحكة أهم عرض في الـ allergic conjunctivitis.',true,'',W('5.1',305)]]},

{id:'c-scl',t:'Subconj hemorrhage وEpiscleritis وScleritis',k:'subconjunctival hemorrhage episcleritis phenylephrine scleritis diffuse nodular necrotizing scleromalacia posterior rheumatoid gpa anca nsaid immunosuppression',src:[W('5.5',326),W('5.6',329),W('5.7',332)],
 body:`<p><b>Subconjunctival hemorrhage:</b> بقعة دم حمرا من غير ألم. أسباب: Valsalva، وفرك، والضغط، والـ anticoagulants. بتروح في 1–2 أسبوع. ولو بتتكرر: نفحص الضغط والتجلط. ولو بعد إصابة: نستبعد ruptured globe.</p>
 <p><b>Episcleritis:</b> احمرار قطاعي، وألم خفيف أو مفيش. والأوعية <b>بتتحرك بالـ cotton swab</b> و<b>بتبيض مع phenylephrine 2.5%</b>. غالبًا idiopathic. العلاج: دموع صناعية، أو NSAID أو ستيرويد خفيف.</p>
 <p><b>Scleritis:</b> <b>ألم عميق شديد بيصحّي من النوم</b> وبيوصل للوش، واحمرار مايل للبنفسجي. الأوعية العميقة <b>مش بتتحرك ومش بتبيض</b>.</p>
 <ul><li>الأنواع: diffuse، وnodular، و<b>necrotizing</b> (الأخطر)، و<b>scleromalacia perforans</b> (من غير التهاب، ستات كبار عندهم RA قديم)، وposterior (ألم، وchoroidal folds، وserous RD، و<b>T-sign في الـ B-scan</b>).</li>
 <li><b>حوالي نص الحالات مع مرض systemic</b>: RA، وGPA (ANCA)، وSLE، وrelapsing polychondritis، وIBD. وفيه أسباب عدوى (زوستر، وsyphilis، وTB، وبعد العمليات).</li>
 <li>الفحص: CBC، وESR وCRP، وRF، وANA، وANCA، وsyphilis، وصورة صدر، وuric acid.</li>
 <li>العلاج: diffuse أو nodular: <b>NSAID بالبُق</b>. ولو ماستجابش أو necrotizing: <b>steroid systemic</b> و<b>immunosuppressive</b> (مع الروماتيزم). و<b>ممنوع حقن ستيرويد subconjunctival في الـ necrotizing</b>.</li></ul>`,
 mcq:[{q:'احمرار قطاعي بيبيض مع phenylephrine 2.5%:',o:['Episcleritis','Scleritis','Iritis','Conjunctivitis'],a:0,src:W('5.6',330)},
  {q:'ألم عميق بيصحّيه من النوم واحمرار بنفسجي:',o:['Episcleritis','Scleritis','Dry eye','Subconj hemorrhage'],a:1,src:W('5.7',332)},
  {q:'Necrotizing scleritis. العلاج:',o:['Subconjunctival steroid','Steroid systemic وimmunosuppression','NSAID قطرة بس','دموع'],a:1,src:W('5.7',337)},
  {q:'T-sign في الـ B-scan:',o:['Posterior scleritis','RD','Melanoma','Endophthalmitis'],a:0,src:W('5.7',335)},
  {q:'Scleromalacia perforans غالبًا في:',o:['ستات كبار عندهم RA قديم','أطفال','شباب رياضيين','مرضى سكر'],a:0,src:W('5.7',334)}],
 fc:[['أول علاج للـ diffuse scleritis؟','NSAID بالبُق.'],['ANCA في scleritis؟','GPA.'],['Subconj hemorrhage متكرر؟','نفحص الضغط والتجلط.']],
 tf:[['أوعية الـ scleritis بتتحرك بالـ cotton swab.',false,'',W('5.7',333)]],
 match:{title:'وصّل بالوصف',pairs:[['Episcleritis','بيبيض مع phenylephrine'],['Necrotizing scleritis','ألم شديد ورقة في الصلبة'],['Scleromalacia perforans','من غير ألم مع RA'],['Posterior scleritis','T-sign']],src:W('5.7',334)}},

{id:'c-bleph',t:'Blepharitis وMGD وOcular rosacea',k:'blepharitis meibomian gland dysfunction collarettes demodex lotilaner tea tree warm compress lid hygiene doxycycline azithromycin rosacea phlyctenule sebaceous carcinoma',src:[W('5.8',339),W('5.9',343),BL('Highlights',11)],
 body:`<p><b>Blepharitis:</b> حكة، وحرقان، وقشور، وأسوأ <b>الصبح</b>. <b>Anterior</b> (staph أو seborrheic): قشور على الرموش. و<b>collarettes/cylindrical sleeves</b> معناها <b>Demodex</b>. <b>Posterior (MGD)</b>: فتحات الغدد مسدودة، وإفرازات تخينة زي معجون الأسنان، وtear film غير مستقر.</p>
 <ul><li>العلاج: <b>كمادات دافية</b>، وتدليك، ونضافة الجفن (scrubs). والـ <b>Demodex</b>: lotilaner 0.25%، أو tea tree oil (بحذر). وantibiotic ointment على الحافة. والقطرات للـ dry eye.</li>
 <li>الشديد أو الـ MGD: <b>doxycycline</b> بالبُق، أو minocycline، أو azithromycin. (ونتجنب الـ tetracyclines في الحمل والأطفال أقل من 8 سنين).</li>
 <li>المرض مزمن، والهدف السيطرة مش الشفا.</li></ul>
 <p><b>Ocular rosacea:</b> احمرار في الوش، وtelangiectasia، وMGD، و<b>phlyctenules</b>، وممكن corneal thinning أو perforation. العلاج زي الـ MGD، مع doxycycline، وجلدية.</p>
 <p><b>الـ Blepharitis PPP:</b> الأعراض الصباحية أكتر مع الـ blepharitis، وآخر اليوم أكتر مع الـ aqueous-deficient dry eye. و<b>azithromycin بالبُق ممكن يعمل arrhythmia</b> في مرضى القلب. والـ in-office procedures (زي thermal pulsation) مفيش واحد فيهم ثبت إنه أحسن. و<b>blepharitis مش بيستجيب، أو في جنب واحد، أو مع فقدان رموش أو scarring: فكّر في sebaceous carcinoma أو مرض مناعي</b>، وbiopsy.</p>`,
 mcq:[{q:'Cylindrical sleeves على الرموش:',o:['Staph','Demodex','Seborrheic','MGD'],a:1,src:W('5.8',339)},
  {q:'Blepharitis في جنب واحد مش بيستجيب ومعاه فقدان رموش:',o:['زوّد الـ antibiotic','فكّر في sebaceous carcinoma، وbiopsy','Steroid','دموع'],a:1,src:BL('Highlights',11)},
  {q:'حسب الـ Blepharitis PPP، الـ azithromycin بالبُق خطره في:',o:['مرضى القلب (arrhythmia)','الكلى','الكبد','العظام'],a:0,src:BL('Highlights',11)},
  {q:'أعراض أسوأ الصبح:',o:['Blepharitis','Aqueous-deficient dry eye','Allergy','Glaucoma'],a:0,src:BL('Highlights',11)}],
 fc:[['Lotilaner؟','Antiparasitic قطرة للـ Demodex blepharitis.'],['Phlyctenule؟','عقدة التهابية في الـ limbus مع rosacea أو staph.'],['Doxycycline ممنوع في؟','الحمل والأطفال أقل من 8 سنين.']],
 tf:[['الـ blepharitis بيخف نهائيًا مع العلاج.',false,'مزمن والهدف السيطرة.',BL('Highlights',11)]]},

{id:'c-mmp',t:'MMP وSJS/TEN وContact dermatitis',k:'mucous membrane pemphigoid ocular cicatricial symblepharon fornix shortening biopsy immunofluorescence dapsone mycophenolate stevens johnson ten amniotic membrane contact dermatitis',src:[W('5.10',346),W('5.11',350),W('5.12',354)],
 body:`<p><b>Mucous membrane pemphigoid (OCP):</b> كبار، في العينين، وconjunctivitis مزمنة مع <b>fornix shortening</b>، و<b>symblepharon</b>، وtrichiasis، وفي الآخر keratinization وعمى. وممكن bullae في البُق والجلد.</p>
 <ul><li>التشخيص: <b>biopsy للملتحمة مع direct immunofluorescence</b> (linear deposits في الـ basement membrane). والنتيجة السلبية مش بتلغي التشخيص.</li>
 <li>العلاج: <b>systemic immunosuppression</b> (dapsone في الخفيف، وmycophenolate أو methotrexate، وcyclophosphamide أو rituximab في الشديد) مع الروماتيزم. والعمليات بتزوّد الالتهاب، فلازم يبقى هادي قبلها.</li>
 <li>نفرّق عن pseudopemphigoid من القطرات (زي glaucoma drops).</li></ul>
 <p><b>SJS/TEN:</b> بعد أدوية (sulfa، وanticonvulsants، وallopurinol، وNSAIDs) أو عدوى (Mycoplasma). طفح target، وmucositis.</p>
 <ul><li>المرحلة الحادة: <b>نوقف الدوا</b>، ونفحص العين كل يوم، ونفصل الـ symblepharon، ودموع وantibiotic، و<b>amniotic membrane بدري</b> على الجفن والملتحمة بيمنع scarring.</li>
 <li>المزمن: dry eye، وtrichiasis، وlimbal stem cell deficiency، وscleral lens.</li></ul>
 <p><b>Contact dermatitis:</b> جلد الجفن أحمر، وحكة، وbumps، غالبًا من قطرات (neomycin، أو atropine) أو مستحضرات. نوقف المسبب، وكمادات باردة، وستيرويد خفيف على الجلد لفترة قصيرة.</p>`,
 mcq:[{q:'راجل كبير عنده fornix shortening وsymblepharon في العينين. التشخيص يتأكد بـ:',o:['Culture','Biopsy مع direct immunofluorescence','CT','Schirmer'],a:1,src:W('5.10',347)},
  {q:'SJS حاد. علاج بيمنع الـ scarring:',o:['Amniotic membrane بدري','Cyclosporine بس','متابعة','Punctal plugs'],a:0,src:W('5.11',352)},
  {q:'MMP شديد. العلاج:',o:['ستيرويد قطرة بس','Systemic immunosuppression','Antibiotic','جراحة فورًا'],a:1,src:W('5.10',348)}],
 fc:[['Pseudopemphigoid؟','Scarring زي الـ MMP من قطرات طويلة.'],['SJS أشهر الأدوية؟','Sulfa، وanticonvulsants، وallopurinol.']],
 tf:[['الـ biopsy السلبية بتلغي تشخيص الـ MMP.',false,'',W('5.10',347)]]},

{id:'c-tum',t:'Conjunctival tumors وIris melanoma',k:'ossn squamous neoplasia pterygium pinguecula nevus primary acquired melanosis atypia melanoma lymphoma salmon patch kaposi sebaceous iris melanoma',src:[W('5.13',356),W('5.14',365)],
 body:`<p><b>Benign:</b> <b>pinguecula</b> (صفرا، مش بتوصل للقرنية)، و<b>pterygium</b> (بتعدي على القرنية، وممكن تعمل astigmatism، وتتشال مع conjunctival autograft عشان ماترجعش)، وdermoid، وpapilloma (HPV).</p>
 <p><b>OSSN (squamous neoplasia):</b> كتلة gelatinous أو leukoplakic عند الـ limbus، مع أوعية. عوامل الخطر: الشمس، وHPV، و<b>HIV</b>. التشخيص: biopsy أو high-resolution OCT. العلاج: excision بـ no-touch مع cryo، أو <b>topical chemotherapy</b> (5-FU، أو MMC، أو interferon).</p>
 <p><b>Pigmented:</b></p><ul>
 <li><b>Nevus:</b> بيبان في الصغر، وفيه <b>cysts</b>، ومتحرك.</li>
 <li><b>PAM:</b> pigment مسطح مكتسب في عين واحدة عند الكبار. والـ <b>PAM with atypia</b> ممكن تتحول melanoma. اللي بيكبر أو بيتخن: biopsy.</li>
 <li><b>Melanoma:</b> كتلة مرتفعة بأوعية، غالبًا من PAM. Excision وcryo ومتابعة الـ lymph nodes.</li>
 <li><b>Racial melanosis</b>: حوالين الـ limbus، وفي العينين، وbenign.</li></ul>
 <p><b>Lymphoma:</b> <b>salmon patch</b> في الـ fornix. Biopsy وفحص systemic. <b>Kaposi:</b> حمرا، وHIV. <b>Sebaceous carcinoma:</b> ممكن تبان زي blepharitis أو chalazion بيتكرر.</p>
 <p><b>Iris melanoma:</b> كتلة pigmented بتكبر، وممكن ectropion uveae، وhyphema، وجلوكوما. الـ <b>nevus</b> مسطح وثابت. نتابع بالصور وUBM. والعلاج حسب الحجم: excision، أو plaque، أو enucleation.</p>`,
 mcq:[{q:'كتلة gelatinous عند الـ limbus في مريض HIV:',o:['Pinguecula','OSSN','Nevus','Pterygium'],a:1,src:W('5.13',357)},
  {q:'Salmon patch في الـ fornix:',o:['Lymphoma','Nevus','Kaposi','Papilloma'],a:0,src:W('5.13',362)},
  {q:'Pigmented lesion في الملتحمة فيها cysts من الصغر:',o:['Nevus','Melanoma','PAM','Racial melanosis'],a:0,src:W('5.13',359)},
  {q:'PAM ممكن تتحول melanoma لو فيها:',o:['Atypia','Cysts','حركة','Calcium'],a:0,src:W('5.13',360)}],
 fc:[['ليه autograft مع الـ pterygium؟','بيقلل الرجوع.'],['Topical chemo للـ OSSN؟','5-FU، أو MMC، أو interferon.'],['Chalazion بيتكرر في نفس المكان؟','فكّر في sebaceous carcinoma.']],
 tf:[['الـ racial melanosis بتتحول melanoma غالبًا.',false,'Benign.',W('5.13',360)]]}
]};
COURSES.push(CJC);
