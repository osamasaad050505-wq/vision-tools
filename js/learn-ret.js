'use strict';
/* Retina course — paraphrased from Wills Eye Manual 9th ed. ch.11 + AAO retina PPPs. Pages = PDF pages of each file. */
Object.assign(SRC,{
  amdp:{n:'AAO Age-Related Macular Degeneration PPP',d:'AAO Retina/Vitreous Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/age-related-macular-degeneration-ppp'},
  drp:{n:'AAO Diabetic Retinopathy PPP (2025)',d:'AAO Retina/Vitreous Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/diabetic-retinopathy-ppp'},
  rvop:{n:'AAO Retinal Vein Occlusions PPP (2026)',d:'AAO Retina/Vitreous Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/retinal-vein-occlusions-ppp'},
  mhp:{n:'AAO Idiopathic Macular Hole PPP',d:'AAO Retina/Vitreous Panel. مجاني على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/idiopathic-macular-hole-ppp'}
});
LIBKEYS.push('amdp','drp','rvop','mhp');
const AMP=(s,p)=>({k:'amdp',s,p}),DRP=(s,p)=>({k:'drp',s,p}),RVP=(s,p)=>({k:'rvop',s,p}),MHP=(s,p)=>({k:'mhp',s,p});
const RET={id:'ret',t:'Retina',lessons:[
{id:'r-pvd',t:'PVD وRetinal breaks',k:'posterior vitreous detachment weiss ring shafer sign tobacco dust retinal tear horseshoe lattice laser',src:[W('11.1',719),W('11.2',722)],
 body:`<p><b>PVD:</b> floaters وflashes، و<b>Weiss ring</b> قدام الديسك.</p>
 <ul><li>حوالي <b>10%</b> من الـ PVD الحاد معاه retinal break.</li><li>لو فيه <b>pigment في الـ anterior vitreous (Shafer sign / tobacco dust)</b> أو vitreous hemorrhage، احتمال الـ break أكتر من <b>70%</b>.</li><li>الفحص: indirect مع scleral depression للعينين. ولو الـ VH مغطية: B-scan.</li></ul>
 <p><b>المتابعة:</b> لو مفيش break: نعيد بعد 4–6 أسابيع (خطر break جديد 2–5%). ولو فيه VH خفيف أو نزيف طرفي: بعد 1–2 أسبوع. ولو VH كتير أو pigment: retina specialist بسرعة. ولازم المريض يعرف أعراض الـ RD (ستارة، أو floaters كتير، أو زغللة) ويرجع فورًا.</p>
 <p><b>Retinal break:</b> الحاد بيتعالج بالليزر أو الـ cryo <b>خلال 24 ساعة</b>. بنعالج:</p><ul><li>أي break حاد بأعراض (horseshoe أو operculated).</li><li>break من إصابة (ومنه الـ dialysis).</li><li>break من غير أعراض لو كبير (1.5 مم أو أكتر) أو فوق الخط الأفقي، أو في aphakic أو pseudophakic أو myope عالي، أو العين التانية عملت RD.</li></ul>
 <p>بعد العلاج: نتابع بعد 1–2 أسبوع، و4–6 أسابيع، و3 شهور، و6 شهور.</p>`,
 mcq:[{q:'PVD حاد مع tobacco dust في الـ vitreous. احتمال break:',o:['أقل من 5%','حوالي 10%','أكتر من 70%','100%'],a:2,src:W('11.1',720)},
  {q:'نسبة الـ break مع PVD حاد بأعراض عمومًا:',o:['1%','10%','50%','90%'],a:1,src:W('11.1',720)},
  {q:'Horseshoe tear حاد بأعراض. العلاج:',o:['متابعة بعد 3 شهور','ليزر أو cryo خلال 24 ساعة','Vitrectomy فورًا','مفيش علاج'],a:1,src:W('11.2',724)},
  {q:'PVD من غير break ولا نزيف. المتابعة:',o:['مش محتاج','بعد 4–6 أسابيع مع depression','كل أسبوع','بعد سنة'],a:1,src:W('11.1',722)}],
 fc:[['Shafer sign؟','Pigment cells في الـ anterior vitreous، علامة قوية لـ break.'],['خطر RD جديد بعد PVD حاد من غير RD؟','حوالي 1%.',W('11.1',722)],['مكان الـ photopsia بيدل على مكان الـ break؟','لأ.']],
 tf:[['أي break من غير أعراض في عين pseudophakic يستاهل علاج.',true,'',W('11.2',725)],['الـ white without pressure لازم يتعالج بالليزر.',false,'حاجة benign.',W('11.2',724)]]},

{id:'r-rd',t:'Retinal detachment وRetinoschisis وChoroidal detachment',k:'rhegmatogenous exudative tractional retinal detachment macula off stickler retinoschisis x-linked choroidal effusion kissing',src:[W('11.3',725),W('11.4',735),W('11.27',826)],
 body:`<p><b>3 أنواع:</b></p><ul>
 <li><b>Rhegmatogenous:</b> break وسائل تحت الشبكية مش بيتحرك، والشبكية متموجة، وpigment في الـ vitreous. والمزمن: demarcation line، وcysts، وfixed folds.</li>
 <li><b>Exudative:</b> من غير break، والسائل <b>بيتحرك مع وضع الراس (shifting fluid)</b>، والشبكية ناعمة. الأسباب: VKH، وposterior scleritis، وأورام، وmalignant HTN، وCSCR، وuveal effusion (nanophthalmos)، وعدوى.</li>
 <li><b>Tractional:</b> مقعرة، وثابتة، ومعاها أغشية (PDR، وsickle، وROP، وPVR).</li></ul>
 <p><b>العلاج:</b> الـ RRD اللي <b>بيهدد الماكيولا</b> جراحة عاجلة. والـ <b>macula-off</b> عاجلة بس مش طوارئ، والنتيجة بتفضل زي ما هي لو اتعملت خلال كام يوم. والـ exudative بنعالج السبب. وStickler type 1 (خطر RD 60–70%) ممكن 360° retinopexy.</p>
 <p><b>Retinoschisis:</b></p><ul><li><b>Age-related:</b> قبة ناعمة شفافة، غالبًا inferotemporal، وفي العينين، و<b>absolute scotoma</b> (في الـ RD الـ scotoma relative)، و«snowflakes»، ومن غير pigment في الـ vitreous. متابعة كل 6 شهور، وجراحة لو حصل RD مهم.</li>
 <li><b>X-linked:</b> ولاد، و<b>foveal schisis بشكل petaloid</b> (مش بيسرّب في الـ FA)، وschisis طرفي في 33–60%، والجين RS1. والـ topical CAIs ممكن تقلل السُمك. وراقب الـ amblyopia.</li></ul>
 <p><b>Choroidal detachment:</b> بروز بني برتقالي على شكل فصوص، 360°. <b>Serous:</b> ضغط واطي، وبينوّر بالـ transillumination (leak، أو overfiltration، أو cyclodialysis، أو uveitis، أو أدوية sulfa وtopiramate). <b>Hemorrhagic:</b> ألم، وضغط عالي، ومش بينوّر، والـ drainage أفضل بعد 7–10 أيام (لما الدم يسيح). والـ «kissing» ممكن نستحملها لو مفيش ألم شديد أو ضغط.</p>`,
 mcq:[{q:'RD الشبكية فيه ناعمة، والسائل بيتحرك مع وضع الراس، ومفيش break:',o:['Rhegmatogenous','Exudative','Tractional','Schisis'],a:1,src:W('11.3',731)},
  {q:'RRD macula-on والماكيولا مهددة:',o:['جراحة عاجلة','متابعة أسبوعين','Laser demarcation دايمًا','نستنى'],a:0,src:W('11.3',734)},
  {q:'Absolute scotoma وقبة ناعمة شفافة inferotemporal في العينين:',o:['RRD','Age-related retinoschisis','Choroidal detachment','Tractional RD'],a:1,src:W('11.4',737)},
  {q:'ولد عنده foveal schisis بشكل petaloid ومش بيسرّب في الـ FA:',o:['CME','X-linked retinoschisis','Stargardt','Best'],a:1,src:W('11.4',735)}],
 fc:[['Schwartz–Matsuo؟','RRD مع ضغط عالي من photoreceptor outer segments في الـ TM.',W('11.3',729)],['Drainage للـ hemorrhagic choroidal إمتى أنجح؟','بعد 7–10 أيام لما الدم يسيح.',W('11.27',830)],['Stickler type 1 خطر الـ RD؟','60–70%.']],
 tf:[['Macula-off RRD لازم تتعمل في نفس اليوم دايمًا.',false,'عاجلة بس مش طوارئ، والنتيجة بتفضل زي ما هي خلال كام يوم.',W('11.3',734)],['الـ serous choroidal detachment بينوّر بالـ transillumination.',true,'',W('11.27',827)]],
 match:{title:'وصّل النوع بالوصف',pairs:[['Rhegmatogenous','Break وشبكية متموجة'],['Exudative','Shifting fluid'],['Tractional','مقعرة ومعاها أغشية'],['Schisis','قبة ناعمة وabsolute scotoma']],src:W('11.3',725)}},

{id:'r-art',t:'Cotton-wool spots وCRAO وBRAO',k:'cotton wool spot crao cherry red spot hollenhorst gca stroke center ocular massage brao',src:[W('11.5',739),W('11.6',743),W('11.7',747)],
 body:`<p><b>Cotton-wool spot:</b> ولا واحدة طبيعية. لو مفيش سكر أو ضغط أو RVO، لازم نفحص. الأسباب: السكر (الأشهر)، والضغط، والـ emboli، وأمراض المناعة (SLE)، وGCA، وHIV، والـ hypercoagulable، والإشعاع، وPurtscher، والأورام. وبتختفي في 5–7 أسابيع.</p>
 <p><b>CRAO:</b> فقدان نظر مفاجئ من غير ألم (CF لـ LP في 94%). <b>تبييض في الـ posterior pole</b> و<b>cherry-red spot</b>، وRAPD قوي، وboxcarring. ولو النظر LP أو أقل: فكّر في ophthalmic artery occlusion.</p>
 <ul><li><b>Emboli:</b> كوليسترول (Hollenhorst، لامع عند التفرعات، من الكاروتيد)، وplatelet-fibrin، وكالسيوم (من صمامات القلب).</li>
 <li><b>يتعامل كـ stroke حاد:</b> حسب توصيات AAO 2019 يتحوّل فورًا لطوارئ فيها stroke center.</li>
 <li>لو السن 55 أو أكتر ومفيش embolus: ESR وCRP وplatelets فورًا لـ <b>GCA</b>، وستيرويد عالي لو الشك قوي.</li>
 <li>Carotid Doppler، وecho، وECG.</li>
 <li>المساج والـ paracentesis وتقليل الضغط <b>مش مثبتين</b> ومش standard of care.</li>
 <li>المتابعة بعد 1–4 أسابيع: NV بيحصل في لحد 20% (متوسط 4 أسابيع)، وعلاجه PRP مع أو من غير anti-VEGF.</li></ul>
 <p><b>BRAO:</b> تبييض في قطاع. نفس الفحص والتحويل. ولو معاه disc edema أو retinitis: Bartonella، وsyphilis، وLyme، وtoxo. ومفيش علاج عيني مثبت.</p>`,
 mcq:[{q:'راجل 70 سنة، فقدان نظر مفاجئ، تبييض وcherry-red spot ومفيش embolus. أول حاجة:',o:['FA وبعدين نقرر','تحويل فوري لـ stroke center، وESR وCRP لاستبعاد GCA','مساج ونرجعه البيت','Laser'],a:1,src:W('11.6',746)},
  {q:'Embolus لامع أصفر عند تفرع شريان:',o:['Hollenhorst (cholesterol)','Calcium','Platelet-fibrin','Talc'],a:0,src:W('11.6',745)},
  {q:'نسبة الـ NV بعد CRAO:',o:['لحد 20%، في حوالي 4 أسابيع','أكتر من 80%','مش بيحصل','1%'],a:0,src:W('11.6',747)},
  {q:'Cotton-wool spot واحدة في واحد من غير سكر ولا ضغط:',o:['طبيعي','لازم نفحص سبب systemic','نتجاهلها','Laser'],a:1,src:W('11.5',740)}],
 fc:[['CRAO مع LP أو أقل؟','فكّر في ophthalmic artery occlusion.'],['Calcium emboli منين؟','صمامات القلب.'],['المساج والـ paracentesis في CRAO؟','مش مثبتين في تجارب.']],
 tf:[['الـ CRAO بيتعامل كأنه stroke حاد.',true,'',W('11.6',746)],['الـ BRAO دايمًا بيعمل NV.',false,'نادر.',W('11.7',749)]]},

{id:'r-rvo',t:'CRVO وBRVO',k:'central retinal vein occlusion branch ischemic nonischemic anti-vegf dexamethasone implant prp score',src:[W('11.8',749),W('11.9',754),RVP('Highlights',11)],
 body:`<p><b>CRVO:</b> نزيف في الأربع quadrants، وأوردة متمددة وملتوية، وCWS، وdisc edema، وmacular edema.</p>
 <ul><li><b>Ischemic:</b> نظر أقل من 20/200، وRAPD، وnonperfusion أكتر من 10 DD، وERG b-wave قليل، وخطر NV أعلى.</li><li><b>Nonischemic:</b> نظر أحسن وتغيرات أخف.</li></ul>
 <p><b>الأسباب:</b> <b>الضغط العالي</b> (أشهر سبب systemic)، و<b>الجلوكوما</b> (أشهر سبب عيني)، والـ hypercoagulable (في الشباب)، وأدوية زي حبوب منع الحمل والمدرات.</p>
 <p><b>نفرّق عن OIS:</b> أوردة متمددة بس <b>مش ملتوية</b>، ونزيف في الـ midperiphery، وضغط الـ ophthalmic artery قليل.</p>
 <p><b>العلاج:</b> نوقف حبوب منع الحمل، ونقلل الضغط. ولو NVI أو NVA: <b>PRP</b> (والـ anti-VEGF بيوقف بسرعة). والـ PRP الوقائي غالبًا لأ، إلا لو المتابعة مش مضمونة. والـ ME: anti-VEGF (ranibizumab، أو aflibercept، أو faricimab، وbevacizumab off-label)، أو dexamethasone implant، أو triamcinolone (SCORE: جرعة 1 مج زي 4 مج بآثار أقل). والمتابعة شهرية. وخطر حاجة في العين التانية 8–10%.</p>
 <p><b>BRVO:</b> نزيف في قطاع، <b>مش بيعدّي الخط الأفقي</b>، عند تقاطع شريان مع وريد. الـ ME: <b>anti-VEGF هو الـ gold standard</b>، وحل محل الـ grid laser. والـ NV: sector PRP.</p>
 <p><b>الـ RVO PPP:</b> الـ anti-VEGF علاج أول للـ ME، والستيرويد فعّال بس معاه جلوكوما وكتاراكت. والـ CRVO وhemi-CRVO ليهم علاقة بالجلوكوما وخطر NVG أعلى. ومرضى الـ RVO عندهم خطر أعلى لأمراض القلب والوفاة، فلازم نتحكم في الضغط والسكر والدهون مع الباطنة.</p>`,
 mcq:[{q:'أشهر سبب عيني مرتبط بـ CRVO:',o:['Myopia','الجلوكوما','الكتاراكت','Uveitis'],a:1,src:W('11.8',751)},
  {q:'علاج الـ ME في BRVO دلوقتي:',o:['Grid laser','Anti-VEGF','ملاحظة بس','Vitrectomy'],a:1,src:W('11.9',756)},
  {q:'CRVO مع NVI:',o:['متابعة','PRP، مع anti-VEGF للوقف السريع','Aspirin','Vitrectomy'],a:1,src:W('11.8',753)},
  {q:'أوردة متمددة مش ملتوية، ونزيف في الـ midperiphery، وألم:',o:['CRVO','OIS','DR','HTN'],a:1,src:W('11.8',750)},
  {q:'حسب الـ RVO PPP، مرضى الـ RVO عندهم خطر أعلى لـ:',o:['أمراض القلب والوفاة','الـ keratoconus','الـ RD','الـ AMD'],a:0,src:RVP('Highlights',11)}],
 fc:[['SCORE-CRVO؟','Triamcinolone 1 مج زي 4 مج في الفعالية، بضغط وكتاراكت أقل.',W('11.8',754)],['Ischemic CRVO علاماته؟','نظر أقل من 20/200، وRAPD، وnonperfusion أكتر من 10 DD.'],['الـ BRVO بيعدّي الخط الأفقي؟','لأ غالبًا.']],
 tf:[['الـ aspirin ثبت إنه مفيد في CRVO.',false,'',W('11.8',753)],['الـ PRP الوقائي للـ nonperfusion في CRVO بيتعمل روتينيًا.',false,'غالبًا لأ، إلا لو المتابعة مش مضمونة.',W('11.8',753)]],
 num:[{q:'خطر RVO في العين التانية (الحد الأعلى %):',a:10,tol:0,unit:'%',src:W('11.8',754)}]},

{id:'r-htn',t:'Hypertensive retinopathy وOIS وMacroaneurysm وValsalva',k:'hypertensive retinopathy av nicking macular star elschnig ocular ischemic syndrome carotid macroaneurysm valsalva sub-ilm',src:[W('11.10',757),W('11.11',760),W('11.19',800),W('11.21',807)],
 body:`<p><b>Hypertensive retinopathy:</b> الشرايين ضيقة. والمزمن: AV nicking، وcopper أو silver wiring، وCWS، ونزيف flame. والحاد (malignant): <b>macular star</b>، وdisc edema، وممكن serous RD. و<b>Elschnig spots</b> علامة نوبات قديمة. ولو في عين واحدة بس: فكّر إن الكاروتيد في ناحية العين السليمة مسدود. ولو الضغط 180/110 أو أكتر، أو معاه أعراض (ألم صدر، أو صداع، أو disc swelling): <b>طوارئ</b>.</p>
 <p><b>OIS:</b> من 50 لـ 80 سنة، ورجالة ضعف الستات. ألم، وزغللة بعد النور. أوردة متمددة <b>مش ملتوية</b>، ونزيف midperipheral (80%)، وNVI (66%)، وNVD (35%). السبب stenosis في الكاروتيد غالبًا 90% أو أكتر. نعمل Doppler، والعلاج endarterectomy، وPRP أو anti-VEGF للـ NV.</p>
 <p><b>Retinal arterial macroaneurysm:</b> نزيف في كل الطبقات (تحت الشبكية وجواها وقدامها) مع بقعة صفرا في النص، وhard exudates حواليها. له علاقة بالضغط العالي، وتلت الحالات معاها vein occlusion. الليزر بحذر لو الـ exudate بيهدد المركز، والـ anti-VEGF للـ ME.</p>
 <p><b>Valsalva retinopathy:</b> نزيف <b>تحت الـ ILM</b> في الماكيولا بعد كحة أو ترجيع أو رفع تقيل. التشخيص كويس، وغالبًا بيروح في أيام لأسابيع. ونادرًا YAG membranotomy.</p>`,
 mcq:[{q:'Macular star وdisc edema وضغط 220/130:',o:['متابعة بعد شهر','طوارئ باطنة فورًا','Anti-VEGF','Laser'],a:1,src:W('11.10',760)},
  {q:'Hypertensive retinopathy في عين واحدة بس. فكّر في:',o:['Carotid stenosis في ناحية العين السليمة','Myopia','CRVO','Uveitis'],a:0,src:W('11.10',759)},
  {q:'نزيف في كل طبقات الشبكية مع بقعة صفرا على شريان وhard exudates:',o:['Macroaneurysm','BRVO','DR','Valsalva'],a:0,src:W('11.19',802)},
  {q:'نسبة الـ NVI في OIS تقريبًا:',o:['5%','66%','100%','20%'],a:1,src:W('11.11',761)}],
 fc:[['Elschnig spots؟','Choroidal infarcts قديمة من نوبات ضغط حاد.'],['Valsalva retinopathy مكان النزيف؟','تحت الـ ILM في الماكيولا.'],['OIS سببه؟','Carotid stenosis غالبًا 90% أو أكتر.']],
 tf:[['أوردة الـ OIS ملتوية زي CRVO.',false,'متمددة مش ملتوية.',W('11.11',761)]]},

{id:'r-dr',t:'Diabetic retinopathy',k:'diabetic retinopathy npdr pdr 4-2-1 high risk dme anti-vegf prp screening pregnancy',src:[W('11.12',762),DRP('Highlights',11)],
 body:`<p><b>التصنيف:</b></p><ul><li><b>Mild NPDR:</b> microaneurysms بس.</li><li><b>Moderate:</b> أكتر من كده وأقل من severe.</li><li><b>Severe (4-2-1):</b> نزيف كتير في الأربع quadrants، أو venous beading في 2 أو أكتر، أو IRMA في 1 أو أكتر.</li><li><b>PDR:</b> NV في أي مكان أو VH/preretinal hemorrhage.</li><li><b>DME</b> ممكن في أي مرحلة.</li></ul>
 <p><b>العلاج:</b> HbA1c أقل من 7%، والضغط.</p><ul>
 <li><b>Center-involving DME:</b> anti-VEGF علاج أول. ولو الاستجابة ضعيفة: ستيرويد (dexamethasone أو fluocinolone). والـ focal laser للـ microaneurysms برة المركز. وفي الحمل بيتجنبوا الـ anti-VEGF.</li>
 <li><b>PRP للـ high-risk PDR:</b> NVD أكبر من ربع لتلت الديسك، أو أي NVD مع نزيف، أو NVE أكبر من نص الديسك مع نزيف، أو أي NVI أو NVA.</li>
 <li>الـ anti-VEGF بديل للـ PRP، ومفضّل لو فيه DME أو VH. بس خطر لو المريض مش ملتزم.</li>
 <li><b>Vitrectomy:</b> VH مش بيروح، أو TRD بيمس الماكيولا، أو ERM أو VMT، أو DME مقاوم.</li></ul>
 <p><b>المتابعة (Wills):</b> من غير retinopathy: سنويًا. Mild: 6–12 شهر. Moderate: 6 شهور. Severe: 3–4 شهور. PDR مش high-risk: 2–3 شهور.</p>
 <p><b>الـ DR PPP:</b> type 1 يبدأ الفحص بعد <b>5 سنين</b> من التشخيص. وtype 2 <b>وقت التشخيص</b>، وبعدها سنويًا. والحامل المريضة بالسكر تتفحص بدري وتتابع (والـ gestational مش محتاج). والبلوغ بيسرّع التطور. والتحكم <b>السريع جدًا</b> في السكر (زي الـ semaglutides) ممكن يسرّع الـ DR مؤقتًا. والـ povidone-iodine لازم قبل الحقن.</p>
 ${DIFF('<b>إمتى نعالج الـ center-involving DME؟</b> Wills بيعتبر الـ anti-VEGF علاج أول للـ center-involving DME، من غير ما يحدد نظر معين. أما الـ DR PPP فبيقول إن العين اللي نظرها كويس ومعاها CI-DME ممكن نأجّل علاجها لحد ما النظر يقل لـ <b>20/30 أو أسوأ</b>.')}`,
 keys:[['Severe NPDR (4-2-1)','نزيف 4 quadrants · beading ≥2 · IRMA ≥1'],['HbA1c','أقل من 7%'],['Type 1 screening','بعد 5 سنين (PPP)'],['Type 2 screening','وقت التشخيص (PPP)']],
 mcq:[{q:'Venous beading في 2 quadrants ومفيش NV:',o:['Moderate NPDR','Severe NPDR','PDR','Mild'],a:1,src:W('11.12',763)},
  {q:'High-risk PDR من دول:',o:['NVE صغير من غير نزيف','NVD أكبر من ربع لتلت الديسك','Microaneurysms','CWS'],a:1,src:W('11.12',770)},
  {q:'حسب الـ DR PPP، type 2 يبدأ فحص العين إمتى؟',o:['بعد 5 سنين','وقت التشخيص','بعد 10 سنين','لو النظر قل'],a:1,src:DRP('Highlights',11)},
  {q:'CI-DME ونظر 20/20. حسب الـ DR PPP:',o:['Anti-VEGF فورًا دايمًا','ممكن نأجّل لحد ما النظر يقل لـ 20/30 أو أسوأ','PRP','Vitrectomy'],a:1,src:DRP('Highlights',11)},
  {q:'PDR مع DME. البداية المفضلة:',o:['PRP بس','Anti-VEGF','ملاحظة','Vitrectomy'],a:1,src:W('11.12',770)}],
 fc:[['DCCT؟','التحكم الصارم في السكر بالأنسولين (type 1) بيقلل تطور الـ DR.'],['ليه الحذر مع anti-VEGF من غير PRP؟','عدم الالتزام بيدّي نتايج أسوأ.'],['الـ gestational diabetes محتاج فحص عين؟','لأ حسب الـ PPP.',DRP('Highlights',11)]],
 tf:[['التحكم السريع جدًا في السكر ممكن يسرّع الـ DR مؤقتًا.',true,'',DRP('Highlights',11)],['الـ moderate NPDR بيتابع سنويًا.',false,'كل 6 شهور.',W('11.12',771)]],
 cases:[{t:'مريض سكر نظره قل',stem:'راجل عنده 55 سنة، سكر type 2 من 15 سنة، HbA1c 9.5%. النظر 20/60. فيه NVD قد نص الديسك، ونزيف preretinal صغير، وOCT فيه CI-DME.',
  steps:[{q:'التصنيف؟',o:['Severe NPDR','High-risk PDR مع DME','Moderate NPDR','Mild'],a:1},
   {q:'أنسب بداية؟',o:['Anti-VEGF (بيعالج الـ DME والـ PDR)، وPRP حسب الاستجابة','Focal laser بس','ملاحظة','Vitrectomy فورًا'],a:0,why:'Wills: الـ anti-VEGF مفضل مع وجود DME.'},
   {q:'أهم حاجة systemic؟',o:['HbA1c أقل من 7% والضغط، مع الحذر من التحكم السريع جدًا','مفيش','Aspirin','نوقف الأنسولين'],a:0}],src:[W('11.12',769),DRP('Highlights',11)]}]},

{id:'r-vh',t:'Vitreous hemorrhage وCME',k:'vitreous hemorrhage b-scan terson irvine-gass cystoid macular edema nsaid',src:[W('11.13',772),W('11.14',776)],
 body:`<p><b>Vitreous hemorrhage:</b> فقدان نظر مفاجئ من غير ألم، أو نقط سودا. الأسباب: DR، وPVD مع break، وRD، وBRVO، والـ wet AMD، والـ sickle، والإصابات، وTerson (نزيف في المخ، وغالبًا في العينين). وفي الأطفال: فكّر في الـ shaken baby.</p>
 <ul><li>نفحص الـ NVI قبل التوسيع، وB-scan لو مفيش رؤية.</li><li>Observation: من غير مجهود، والراس مرفوعة، ونراجع الـ anticoagulants. ونعالج السبب.</li><li><b>Vitrectomy:</b> لو معاه RD أو break في الـ B-scan، أو مش بيروح، أو معاه NVI، أو ghost cell glaucoma.</li><li>تلتين الـ VH الـ idiopathic اللي مغطية القاع فيها tears أو RD، فالـ vitrectomy بدري تستاهل تفكير.</li></ul>
 <p><b>CME:</b> الفوفيا متخنة ومعاها cysts. الأسباب: بعد العمليات (<b>Irvine–Gass</b>، الذروة 6–10 أسابيع بعد الكتاراكت، وأكتر مع المضاعفات)، وDR، وRVO، وuveitis، وRP، وقطرات (epinephrine، والـ prostaglandins).</p>
 <ul><li>الـ FA: تسريب petaloid. وفيه pseudo-CME من غير تسريب: nicotinic acid، وtaxanes، وX-linked retinoschisis.</li><li>العلاج: <b>NSAID موضعي مع ستيرويد</b>، ونوقف الـ PG. وبعدها subtenon أو intravitreal steroid، أو anti-VEGF. وفي الـ RP: CAIs.</li></ul>`,
 mcq:[{q:'VH مغطية القاع ومفيش سبب معروف، والـ B-scan فيه RD:',o:['متابعة','Vitrectomy','Laser','Anti-VEGF'],a:1,src:W('11.13',776)},
  {q:'ذروة الـ Irvine–Gass بعد الكتاراكت:',o:['أسبوع','6–10 أسابيع','سنة','يوم'],a:1,src:W('11.14',779)},
  {q:'CME بعد الكتاراكت. أول علاج:',o:['NSAID مع ستيرويد موضعي','Vitrectomy','PRP','مفيش علاج'],a:0,src:W('11.14',780)},
  {q:'نزيف vitreous في العينين بعد صداع شديد ونزيف في المخ:',o:['Terson','Valsalva','DR','Eales'],a:0,src:W('11.13',775)}],
 fc:[['Pseudo-CME أمثلة؟','Nicotinic acid، وtaxanes، وX-linked retinoschisis.'],['قطرات ممكن تعمل CME؟','Epinephrine، وdipivefrin، والـ prostaglandins.'],['VH في رضيع؟','فكّر في shaken baby.']],
 tf:[['الـ angiographic CME بعد الكتاراكت من غير تغير في الـ OCT بيتعالج.',false,'مش بيتعالج.',W('11.14',780)]]},

{id:'r-cscr',t:'CSCR وPolypoidal choroidal vasculopathy',k:'central serous chorioretinopathy smoke stack steroids pdt pcv icga everest planet',src:[W('11.15',781),W('11.18',797)],
 body:`<p><b>CSCR:</b> serous detachment في الماكيولا من غير دم ولا lipid، والحواف بتنزل بالتدريج. زغللة، وmicropsia، وmetamorphopsia. غالبًا <b>رجالة صغيرين لمتوسطين في السن</b>، وفي الستات له علاقة بالحمل.</p>
 <ul><li><b>السبب الأهم: الكورتيزون</b> بكل أشكاله (بخاخ أنف، وكريمات)، والـ stress، وCushing.</li><li>الـ FA: <b>smoke-stack</b> في 10–20%. والـ EDI-OCT: choroid سميك. والـ OCTA لاستبعاد CNV.</li><li>لو فيه دم أو lipid: استبعد CNV.</li></ul>
 <p><b>العلاج:</b> الحاد غالبًا بيروح لوحده. نوقف الستيرويد. والليزر لو مكمّل شهور، أو اتكرر مع ضرر دائم، أو الشغل محتاج. و<b>half-dose PDT</b> للمزمن أو للحاد السريع. والـ eplerenone والـ spironolactone تجارب أكبر شككت فيهم. والمتابعة كل 6–8 أسابيع.</p>
 <p><b>PCV:</b> PEDs serosanguineous متعددة، ونزيف تحت الشبكية. أكتر في الأصول الآسيوية والأفريقية والستات ومرضى الضغط. <b>ICGA هو الـ gold standard</b> (polyps شكل popcorn). العلاج: anti-VEGF مع أو من غير PDT (EVEREST-II وPLANET). والتشخيص أحسن من الـ wet AMD.</p>`,
 mcq:[{q:'راجل 38 سنة بيستخدم بخاخ أنف ستيرويد، serous detachment في الماكيولا من غير دم:',o:['Wet AMD','CSCR','PCV','Best'],a:1,src:W('11.15',783)},
  {q:'الـ gold standard لتشخيص الـ PCV:',o:['FA','ICGA','OCT','B-scan'],a:1,src:W('11.18',799)},
  {q:'CSCR مزمن. علاج مفيد:',o:['Half-dose PDT','ستيرويد','PRP','Vitrectomy'],a:0,src:W('11.15',785)}],
 fc:[['Smoke-stack؟','شكل تسريب في الـ FA في CSCR، في 10–20%.'],['CSCR مع دم أو lipid؟','استبعد CNV.'],['PCV أشهر في مين؟','الأصول الآسيوية والأفريقية.']],
 tf:[['الـ CSCR الحاد غالبًا بيخف لوحده.',true,'',W('11.15',785)]]},

{id:'r-amd',t:'AMD الجاف والمبلول',k:'age related macular degeneration drusen geographic atrophy areds2 pegcetacoplan anti-vegf ranibizumab aflibercept faricimab',src:[W('11.16',786),W('11.17',791),AMP('Highlights',11)],
 body:`<p><b>الجاف:</b> drusen، وتغيرات pigment، وRPE atrophy في العينين، وممكن <b>geographic atrophy</b>. والـ reticular pseudodrusen في الـ OCT بتزوّد الخطر.</p>
 <p><b>AREDS:</b> للـ <b>intermediate</b> (drusen كبيرة 125 ميكرون أو أكتر، أو 20 أو أكتر medium) أو GA، أو advanced في عين. الفيتامينات قللت التطور لـ advanced حوالي <b>25%</b> في 5 سنين. والـ <b>AREDS2</b> (lutein وzeaxanthin بدل الـ beta-carotene) مفضلة، لأن الـ beta-carotene خطر سرطان رئة في المدخنين. وبطّل تدخين. والـ GA: complement inhibitors (pegcetacoplan وavacincaptad).</p>
 <p><b>المبلول:</b> CNV مع fluid أو نزيف. Type 1 occult (تحت الـ RPE)، وType 2 classic (فوق الـ RPE)، وType 3 RAP (جوه الشبكية). وخطر العين التانية <b>10–12% في السنة</b>.</p>
 <ul><li><b>Anti-VEGF:</b> ranibizumab (MARINA وANCHOR: حوالي 40% كسبوا 3 سطور)، وaflibercept 2 و8 مج، وbevacizumab (CATT: مش أقل)، وbrolucizumab (التهاب وvasculitis أكتر)، وfaricimab (لحد كل 16 أسبوع).</li><li>الأنظمة: شهري، أو PRN، أو treat-and-extend. والمتابعة على طول.</li><li>والـ PDT للـ PCV.</li></ul>
 <p><b>الـ AMD PPP:</b> التدخين أهم عامل يتغير. والـ genetic testing مش روتيني. واللي بياخد aspirin بأمر دكتور يكمّل. ومفيش علاج مثبت للـ early AMD، ومفيش فايدة للفيتامينات في الأقل من intermediate ولا للأقارب. و<b>الـ Mediterranean diet</b> مرتبط بخطر أقل. والـ anti-VEGF هو العلاج الأول للمبلول، والاكتشاف بدري بيحسّن النتيجة.</p>`,
 mcq:[{q:'مين ياخد فيتامينات AREDS؟',o:['أي حد عنده drusen صغيرة','Intermediate AMD أو advanced في عين','أقارب مرضى AMD','كل الناس فوق 50'],a:1,src:AMP('Highlights',11)},
  {q:'ليه AREDS2 أفضل للمدخنين؟',o:['من غير beta-carotene (خطر سرطان رئة)','أرخص','أقوى','فيها zinc أكتر'],a:0,src:W('11.16',790)},
  {q:'خطر CNV في العين التانية مع wet AMD في عين:',o:['1% في السنة','10–12% في السنة','50% في السنة','مفيش'],a:1,src:W('11.17',794)},
  {q:'Anti-VEGF ليه نسبة التهاب وvasculitis أعلى:',o:['Ranibizumab','Brolucizumab','Aflibercept','Faricimab'],a:1,src:W('11.17',796)},
  {q:'أهم عامل خطر ممكن يتغير في الـ AMD:',o:['السن','التدخين','الجينات','لون العين'],a:1,src:AMP('Highlights',11)}],
 fc:[['Intermediate AMD تعريفه؟','Druse كبيرة (125 ميكرون أو أكتر) و/أو 20 أو أكتر medium.'],['Faricimab بيستهدف إيه؟','VEGF-A وAng-2.'],['CATT؟','الـ bevacizumab مش أقل من الـ ranibizumab.']],
 tf:[['الـ genetic testing روتيني في الـ AMD.',false,'',AMP('Highlights',11)],['الفيتامينات مفيدة لأقارب مرضى الـ AMD من غير علامات.',false,'',AMP('Highlights',11)]],
 match:{title:'وصّل نوع الـ CNV بمكانه',pairs:[['Type 1 (occult)','تحت الـ RPE'],['Type 2 (classic)','فوق الـ RPE'],['Type 3 (RAP)','جوه الشبكية'],['PCV','Polyps في الـ ICGA']],src:W('11.17',794)}},

{id:'r-myo',t:'High myopia وAngioid streaks وHistoplasmosis وSickle',k:'pathologic myopia lacquer cracks fuchs spot angioid streaks pxe paget histoplasmosis sickle sea fan hbsc',src:[W('11.22',810),W('11.23',813),W('11.24',816),W('11.20',805)],
 body:`<p><b>Pathologic myopia:</b> أكتر من −6 D أو axial length 26.5 مم أو أكتر. Myopic crescent، وtilted disc، و<b>Fuchs spot</b>، و<b>lacquer cracks</b>، وstaphyloma. وخطر CNV وRRD أعلى. والـ CNV: anti-VEGF. وفيلد واحد صعب يفرّق بين الـ myopia والجلوكوما، والتطور من غير زيادة الـ myopia بيرجّح جلوكوما. ونظارة polycarbonate في الرياضة.</p>
 <p><b>Angioid streaks:</b> خطوط بني محمر تحت الشبكية من الديسك (كسور في Bruch)، وpeau d'orange. نص الحالات مع مرض systemic: <b>PXE</b> (الأشهر)، وEhlers–Danlos، وPaget (مسح الـ «PEPSI»)، والـ sickle. والـ CNV: anti-VEGF. وممكن نزيف من إصابة بسيطة، فنظارة حماية.</p>
 <p><b>Ocular histoplasmosis:</b> اتنين من 3: histo spots، وCNV في الماكيولا، وperipapillary atrophy. و<b>مفيش خلايا في الـ vitreous</b>. مش عدوى نشطة، فالـ antifungal ملوش لازمة، والـ CNV: anti-VEGF.</p>
 <p><b>Sickle retinopathy:</b> NV طرفي على شكل <b>sea fan</b>، وsalmon patch، وblack sunburst. Stages: 1 arteriolar occlusion، و2 AV anastomoses، و3 sea fan، و4 VH، و5 RD. و<b>HbSC أشد retinopathy</b> (أكتر من HbSS). العلاج: scatter laser، وPPV للـ VH. ومن غير retinopathy: فحص سنوي.</p>`,
 mcq:[{q:'أكتر نوع sickle بيعمل retinopathy شديدة:',o:['HbSS','HbSC','Trait (AS)','HbAA'],a:1,src:W('11.20',807)},
  {q:'أشهر مرض systemic مع الـ angioid streaks:',o:['PXE','السكر','Marfan','Down'],a:0,src:W('11.23',815)},
  {q:'Histoplasmosis: إيه اللي مش موجود؟',o:['Histo spots','Vitreous cells','Peripapillary atrophy','CNV'],a:1,src:W('11.24',817)},
  {q:'خطوط صفرا تحت الشبكية في myope عالي:',o:['Lacquer cracks','Angioid streaks','Choroidal rupture','Drusen'],a:0,src:W('11.22',811)}],
 fc:[['Sea fan stage كام؟','Stage 3.'],['Fuchs spot؟','بقعة pigment في الماكيولا في الـ pathologic myopia.'],['Histoplasmosis علاجها antifungal؟','لأ.']],
 tf:[['Angioid streaks بتزوّد خطر نزيف تحت الشبكية مع إصابة بسيطة.',true,'',W('11.23',814)]]},

{id:'r-mh',t:'Macular hole وERM وOptic pit وSolar retinopathy',k:'macular hole gass stage vmt watzke allen ilm peel erm macular pucker optic pit solar retinopathy',src:[W('11.25',819),W('11.26',824),W('11.34',857),W('11.35',859),MHP('Highlights',10)],
 body:`<p><b>Macular hole:</b> أكتر في الستات (3 أضعاف) من 60 لـ 80 سنة. النظر حوالي 20/200 في الـ full-thickness. <b>Watzke–Allen</b>: الخط بيتقطع في الثقب الحقيقي.</p>
 <ul><li><b>Gass stages:</b> 1 impending. 2 أقل من 400 µm من غير PVD. 3 من 400 µm أو أكتر من غير PVD. 4 مع PVD كامل.</li><li>Stage 1: <b>متابعة</b> (حوالي نصهم بيقفل لوحده).</li><li>العلاج: <b>PPV مع ILM peel وغاز</b>، ويفضّل خلال 6 شهور. والكتاراكت بتتطور تقريبًا دايمًا.</li><li>الـ PPP: حوالي 90% من الثقوب الحديثة (أقل من 6 شهور) و400 µm أو أقل بتقفل. والـ ILM peel بيزوّد نسبة القفل. وخطر العين التانية <b>10–15% في 5 سنين</b>.</li></ul>
 <p><b>ERM:</b> من cellophane لـ pucker، و20% في العينين. الأسباب: PVD، وbreaks، والعمليات، والـ uveitis، أو idiopathic. والـ PPV مع peel لو النظر قل كتير. ومش طوارئ.</p>
 <p><b>Optic pit:</b> نقرة في الديسك غالبًا temporal، وممكن serous macular detachment أو schisis. لو فيه fluid بيأثر: متابعة أو vitrectomy مع ILM peel وغاز.</p>
 <p><b>Solar retinopathy:</b> بعد النظر للشمس أو الكسوف. بقعة صفرا في الفوفيا، وبعدين lesion حمرا. غالبًا بيتحسن، بس ممكن scotoma تفضل.</p>`,
 mcq:[{q:'Full-thickness hole 450 µm من غير PVD:',o:['Stage 1','Stage 2','Stage 3','Stage 4'],a:2,src:W('11.25',821)},
  {q:'Stage 1 macular hole:',o:['متابعة','PPV فورًا','Laser','Anti-VEGF'],a:0,src:MHP('Highlights',10)},
  {q:'اختبار بيفرّق الـ full-thickness hole عن الـ pseudohole:',o:['Watzke–Allen','Amsler','Seidel','Schirmer'],a:0,src:W('11.25',822)},
  {q:'نسبة القفل لثقب حديث 400 µm أو أقل حسب الـ PPP:',o:['30%','50%','حوالي 90%','100%'],a:2,src:MHP('Highlights',10)}],
 fc:[['أشهر مضاعفة بعد vitrectomy للثقب في phakic؟','الكتاراكت.'],['Optic pit مكانه الأشهر؟','Temporal.'],['خطر الثقب في العين التانية؟','10–15% في 5 سنين (PPP).']],
 tf:[['الـ ERM طوارئ جراحية.',false,'',W('11.26',826)]],
 match:{title:'وصّل الـ stage بالوصف',pairs:[['Stage 1','Impending'],['Stage 2','أقل من 400 µm'],['Stage 3','400 µm أو أكتر من غير PVD'],['Stage 4','مع PVD كامل']],src:W('11.25',821)}},

{id:'r-inh',t:'RP وCone dystrophy وStargardt وBest',k:'retinitis pigmentosa bone spicule usher refsum kearns-sayre lca luxturna cone dystrophy stargardt abca4 best vitelliform eog gyrate choroideremia',src:[W('11.28',830),W('11.29',841),W('11.30',844),W('11.31',849)],
 body:`<p><b>RP:</b> عمى ليلي وفيلد بيضيق (ring scotoma)، و<b>bone spicules</b>، وشرايين رفيعة، وwaxy pallor، وERG قليل. ومعاه CME وPSC cataract. الوراثة: AR الأشهر، وAD الأخف، وX-linked الأشد.</p>
 <ul><li><b>متلازمات:</b> <b>Usher</b> (صمم)، و<b>Refsum</b> (phytanic acid، ودايت)، و<b>Abetalipoproteinemia</b> (فيتامينات A وE وK)، و<b>Kearns–Sayre</b> (ptosis وophthalmoplegia و<b>heart block</b>، فطبيب قلب)، وBardet–Biedl.</li>
 <li><b>LCA:</b> عمى خلقي، وnystagmus، وoculodigital sign، وERG مسطح. و<b>Luxturna</b> للـ RPE65.</li>
 <li>الـ CME في RP: CAIs. والكتاراكت ممكن تتشال.</li>
 <li><b>نفرّق:</b> syphilis، والـ phenothiazines (thioridazine)، والـ rubella (salt-and-pepper)، وpentosan. وأشهر سبب للعمى الليلي: <b>myopia مش متصححة</b>.</li></ul>
 <p><b>Gyrate atrophy:</b> ornithine عالي، ودايت قليل arginine، وB6. <b>Choroideremia:</b> X-linked، وفقدان RPE وchoriocapillaris.</p>
 <p><b>Cone dystrophy:</b> النظر قليل، وphotophobia، وألوان ضعيفة، وأسوأ في النور. القاع في الأول طبيعي، وبعدين bull's eye. والـ photopic ERG قليل.</p>
 <p><b>Stargardt:</b> أطفال وشباب، والنظر أقل من الشكل (ما تتهمهوش إنه بيدّعي). flecks pisciform، و<b>dark choroid</b> في الـ FA، وABCA4، وAR. <b>نتجنب فيتامين A</b>.</p>
 <p><b>Best:</b> lesion شكل <b>صفار البيض</b> في الفوفيا، والـ ERG طبيعي، والـ <b>EOG غير طبيعي</b>. BEST1 وAD. وCNV في 20%.</p>`,
 mcq:[{q:'RP مع ptosis وophthalmoplegia. أهم فحص:',o:['قلب (heart block)','كلى','سمع','جلد'],a:0,src:W('11.28',834)},
  {q:'Stargardt: نتجنب إيه؟',o:['فيتامين A','فيتامين C','Lutein','Zinc'],a:0,src:W('11.30',848)},
  {q:'Lesion صفار بيض في الفوفيا، والـ ERG طبيعي، والـ EOG غير طبيعي:',o:['Best','Stargardt','Pattern dystrophy','AMD'],a:0,src:W('11.31',850)},
  {q:'أول gene therapy معتمدة لأمراض الشبكية الوراثية:',o:['Luxturna (RPE65)','Pegcetacoplan','Ranibizumab','Setmelanotide'],a:0,src:W('11.28',833)},
  {q:'أشهر سبب للعمى الليلي:',o:['RP','Myopia مش متصححة','نقص فيتامين A','CSNB'],a:1,src:W('11.28',839)}],
 fc:[['Dark choroid في الـ FA؟','Stargardt.'],['Refsum علاجه؟','دايت قليل phytanic acid.'],['Cone dystrophy مقابل Stargardt؟','الـ cone: الألوان والـ photopic ERG ضعيفين بدري.']],
 tf:[['الـ autosomal dominant RP هو الأشد.',false,'الأخف، والـ X-linked الأشد.',W('11.28',832)]],
 match:{title:'وصّل المرض بالعلامة',pairs:[['RP','Bone spicules'],['Stargardt','Dark choroid وflecks'],['Best','صفار بيض وEOG غير طبيعي'],['Cone dystrophy','Bull\'s eye وphotopic ERG ضعيف']],src:W('11.28',830)}},

{id:'r-tox',t:'Hydroxychloroquine وCrystalline retinopathy وChoroidal nevus/melanoma',k:'hydroxychloroquine plaquenil bull eye 5 mg/kg 10-2 tamoxifen talc canthaxanthin choroidal nevus melanoma tfsom-dim',src:[W('11.32',851),W('11.33',854),W('11.36',862)],
 body:`<p><b>Hydroxychloroquine/chloroquine:</b> <b>bull's eye maculopathy</b>.</p>
 <ul><li><b>عوامل الخطر:</b> HCQ أكتر من <b>5 مج/كجم</b> (الوزن الحقيقي)، وchloroquine أكتر من 2.3 مج/كجم، والمدة أكتر من 5 سنين، والكلى، والـ tamoxifen، وأمراض الماكيولا.</li>
 <li><b>Baseline</b> في أول سنة. وبعد <b>5 سنين</b> (أو بدري لو فيه عوامل خطر): فحص سنوي، فيلد <b>10-2</b> أبيض، و<b>24-2 أو 30-2 للآسيويين</b> (التسمم عندهم أبعد)، وSD-OCT («flying saucer sign»)، وممكن mfERG وFAF.</li>
 <li>التسمم غالبًا <b>مش بيرجع</b>، وممكن يكمّل حتى بعد إيقاف الدوا.</li></ul>
 <p><b>Crystalline retinopathy:</b> tamoxifen (حوالي الماكيولا، ومش محتاج screening من غير أعراض)، وcanthaxanthin، وtalc (مدمنين وريدي، وممكن NV)، وmethoxyflurane، وBietti، وMacTel type 2.</p>
 <p><b>Choroidal nevus:</b> مسطح أو مرتفع شوية، وأقل من 2 مم، ومعاه drusen. عوامل التحول (<b>TFSOM-DIM</b>): Thickness أكتر من 2 مم، وFluid، وSymptoms، وOrange pigment، وMelanoma hollow في الـ US، وDIaMeter أكتر من 5 مم. لو 4 أو أكتر: أكتر من 50% بيكبر، وغالبًا melanoma صغير. والمتابعة: بعد 3–4 شهور، وبعدين مرة أو مرتين في السنة.</p>
 <p><b>Choroidal melanoma:</b> كتلة رمادي أخضر أو بني، وسائل، وثخانة 2 مم أو أكتر، وorange pigment، وشكل mushroom (كسر Bruch). الـ US: reflectivity قليلة لمتوسطة وchoroidal excavation. وفحص الكبد (إنزيمات وMRI). وأغلبها <b>plaque radiotherapy</b>، والـ anti-VEGF كل 4 شهور لمدة سنتين بيقلل الـ radiation retinopathy.</p>`,
 keys:[['HCQ آمن','5 مج/كجم أو أقل (الوزن الحقيقي)'],['Screening سنوي','بعد 5 سنين'],['Fields','10-2 (و24-2 أو 30-2 للآسيويين)'],['Nevus خطر','TFSOM-DIM']],
 mcq:[{q:'جرعة HCQ اللي فوقها الخطر:',o:['2.3 مج/كجم','5 مج/كجم (الوزن الحقيقي)','10 مج/كجم','400 مج دايمًا'],a:1,src:W('11.32',852)},
  {q:'مريض آسيوي على HCQ. الفيلد المناسب:',o:['10-2 بس','24-2 أو 30-2','Goldmann بس','مش محتاج'],a:1,src:W('11.32',853)},
  {q:'Nevus 2.5 مم، وفيه fluid وorange pigment وأعراض:',o:['Low risk، كل سنتين','High risk، وغالبًا melanoma صغير','طبيعي','CHRPE'],a:1,src:W('11.36',864)},
  {q:'أغلب الـ choroidal melanoma بيتعالج بـ:',o:['Enucleation','Plaque radiotherapy','Anti-VEGF بس','متابعة'],a:1,src:W('11.36',870)}],
 fc:[['Flying saucer sign؟','ترقق الـ photoreceptors حوالي الفوفيا في الـ OCT مع HCQ.'],['Tamoxifen crystals محتاجة screening؟','لأ في اللي من غير أعراض.'],['Melanoma في الـ US؟','Reflectivity قليلة لمتوسطة، وexcavation، وmushroom.']],
 tf:[['تسمم الـ HCQ بيرجع لما نوقف الدوا.',false,'غالبًا لأ، وممكن يكمّل.',W('11.32',854)]],
 num:[{q:'مريضة 60 كجم. أقصى جرعة HCQ يومية آمنة (مج):',a:300,tol:0,unit:'mg'}]}
]};
COURSES.push(RET);
