'use strict';
/* Optics & Refraction course — paraphrased from Al-Nashar (pages = PDF pages of the user's copy) */
const OPTICS={id:'opt',t:'Optics & Refraction',lessons:[
{id:'o-prism',t:'البريزمات',k:'prism prentice deviation centrad maddox vector',src:[NA('Prisms',34),NA('Uses of prisms',39)],tool:'prr',
 body:`<p>البريزم جزء من وسط شفاف بين سطحين مسطحين مايلين على بعض. الضوء بيتكسر <b>ناحية القاعدة</b>، والصورة بتبان متزحزحة <b>ناحية الرأس (apex)</b>. واتجاه البريزم بيتوصف بمكان القاعدة: base-in أو base-out أو up أو down.</p>
 <p><b>زاوية الانحراف</b> بتعتمد على معامل انكسار المادة، وزاوية الرأس، وزاوية سقوط الشعاع. وفي البريزمات الرفيعة من الزجاج (n = 1.5)، الانحراف تقريبًا <b>نص زاوية الرأس</b>.</p>
 <p><b>Prentice position:</b> سطح واحد عمودي على الشعاع، فكل الانحراف بيحصل في السطح التاني، وقوته بتبقى أكبر من وضع الـ minimum deviation. بريزمات الـ trial (الزجاج) معايرة على Prentice position، والـ prism bars (البلاستيك) على الـ minimum deviation.</p>
 <p><b>الوحدات:</b> الـ prism diopter = زحزحة 1 سم على بعد 1 متر. والـ centrad زحزحة 1 سم من قوس نصف قطره 1 متر.</p>
 <p><b>جمع البريزمات (vector):</b> مربع المحصلة = مجموع مربعات الاتنين. مثال: 4Δ base-in و3Δ base-up = 5Δ مايل حوالي 37°.</p>
 <p><b>استخدامات تشخيصية:</b> قياس الحول بالـ prism cover، و<b>4Δ base-out test</b> للـ microtropia، والـ Maddox rod للـ heterophoria.</p>`,
 mcq:[{q:'الصورة اللي بتتشاف من خلال بريزم بتتزحزح ناحية:',o:['القاعدة','الرأس (apex)','مش بتتزحزح','حسب اللون'],a:1,src:NA('Prisms',34)},
  {q:'بريزم زجاج رفيع زاوية رأسه 10°. الانحراف تقريبًا:',o:['2.5°','5°','10°','20°'],a:1,src:NA('Minimum deviation',35)},
  {q:'4Δ base-in مع 3Δ base-up. المحصلة:',o:['7Δ','5Δ','1Δ','12Δ'],a:1,src:NA('Vector addition',37)},
  {q:'الـ trial lens prisms (الزجاج) معايرة على أنهي وضع؟',o:['Minimum deviation','Prentice position','Frontal plane','مش معايرة'],a:1,src:NA('Prentice position',35)}],
 fc:[['Prism diopter؟','بريزم بيزحزح صورة جسم على بعد 1 متر بمقدار 1 سم.'],['4Δ base-out test بيكشف إيه؟','Microtropia: البريزم قدام العين الحولة ما بيعملش حركة لأن الصورة جوه الـ scotoma.',NA('4Δ test',39)],['الـ Maddox rod مصنوع من إيه؟','سلسلة cylinders محدبة قوية حمرا جنب بعض.',NA('Maddox rod',39)]],
 tf:[['قوة البريزم في Prentice position أكبر منها في الـ minimum deviation.',true,''],['الـ prism bars البلاستيك معايرة على Prentice position.',false,'على الـ minimum deviation.']],
 num:[{q:'محصلة 6Δ base-in و8Δ base-up (Δ):',a:10,tol:0.05,unit:'Δ',src:NA('Vector addition',37)}]},

{id:'o-ametr',t:'Hypermetropia وMyopia',k:'hypermetropia hyperopia myopia far point latent manifest facultative absolute angle alpha',src:[NA('Hypermetropia',55),NA('Myopia',59)],tool:'vtx',
 body:`<p><b>Hypermetropia:</b> الأشعة المتوازية بتتجمع <b>ورا</b> الشبكية والتكيف مرتاح. الـ far point ورا العين (تخيلي). الأنواع: axial (الأشهر، العين قصيرة)، وcurvature، وindex.</p>
 <p><b>مكونات الـ hypermetropia (Al-Nashar):</b></p><ul><li><b>Total:</b> بالـ atropine، أقوى عدسة موجبة بتدّي أحسن إبصار.</li><li><b>Manifest:</b> من غير atropine، أقوى عدسة موجبة بتدّي أحسن إبصار.</li><li><b>Latent</b> = Total − Manifest، ودي اللي بيغطيها الـ tone بتاع العضلة الهدبية.</li><li><b>Facultative:</b> الجزء اللي التكيف يقدر يصححه = Manifest − Absolute.</li><li><b>Absolute:</b> اللي التكيف ما يقدرش عليه = أضعف عدسة موجبة بتدّي أحسن إبصار من غير atropine.</li></ul>
 <p>في الأطفال كل الـ hypermetropia facultative، ومع السن بيتحول جزء لـ absolute. والتكيف الزيادة ممكن يعمل esotropia. والـ angle alpha بيكبر فممكن يبان pseudo-exotropia.</p>
 <p><b>Myopia:</b> الأشعة بتتجمع <b>قدام</b> الشبكية. كل 1 مم زيادة في طول العين ≈ 3 D myopia. الـ far point قدام العين على مسافة محددة. الـ angle alpha أصغر وممكن سالب، فممكن يبان pseudo-esotropia. والتقارب أقل، فممكن exotropia حقيقي.</p>
 <p><b>الـ vertex:</b> العدسة الموجبة لما تبعد عن العين بتبقى أقوى، فالـ hyperope محتاج نضارة أضعف من الـ CL. والعكس في الـ myope: النضارة أقوى من الـ CL. مثال الكتاب: −10 D نضارة على 13 مم = حوالي −8.85 D عدسة لاصقة، و+8 D = حوالي +8.9 D.</p>`,
 mcq:[{q:'الـ Latent hypermetropia بتتحسب إزاي؟',o:['Total − Manifest','Manifest − Absolute','Total − Absolute','Manifest + Absolute'],a:0,src:NA('Hypermetropia',56)},
  {q:'الجزء اللي التكيف يقدر يصححه اسمه:',o:['Latent','Facultative','Absolute','Total'],a:1,src:NA('Hypermetropia',56)},
  {q:'زيادة 1 مم في طول العين تعمل myopia حوالي:',o:['1 D','3 D','6 D','0.5 D'],a:1,src:NA('Myopia',59)},
  {q:'Myope −10 D نضارة على 13 مم. قوة العدسة اللاصقة تقريبًا:',o:['−11.5 D','−10 D','−8.85 D','−7 D'],a:2,src:NA('Myopia',61)},
  {q:'Pseudo-esotropia ممكن تبان في:',o:['Hypermetropia بسبب angle alpha كبير','Myopia بسبب angle alpha صغير أو سالب','Astigmatism','Aphakia'],a:1,src:NA('Myopia',59)}],
 fc:[['Absolute hypermetropia بتتقاس إزاي؟','أضعف عدسة موجبة بتدّي أحسن إبصار من غير atropine.',NA('Hypermetropia',56)],['Hypermetropia مع السن بتتغير إزاي؟','جزء أكبر بيبقى absolute لأن التكيف بيضعف.'],['التكيف في الـ myopia؟','بيزوّد الغلط، وبيبقى التقارب أقل.']],
 tf:[['في الأطفال كل الـ hypermetropia بتبقى facultative.',true,'',NA('Hypermetropia',56)],['الـ hyperope بيحتاج عدسة لاصقة أضعف من النضارة.',false,'بيحتاج لاصقة أقوى شوية من النضارة.',NA('Hypermetropia',58)]],
 num:[{q:'Hyperope +8.00 D نضارة على 13 مم. قوة العدسة اللاصقة (D، رقمين عشريين):',a:8.93,tol:0.05,unit:'D',src:NA('Hypermetropia',58)},{q:'Myope −4.00 D عند الـ principal plane. قوة النضارة على 13 مم (D):',a:-4.2,tol:0.06,unit:'D',src:NA('Myopia',61)}]},

{id:'o-astig',t:'Astigmatism وSturm conoid',k:'astigmatism sturm conoid with the rule against oblique simple compound mixed',src:[NA('Astigmatism',62),NA('Sturm',64)],tool:'trn',
 body:`<p><b>Regular astigmatism:</b> الـ meridians الأساسيين متعامدين، والتغيير بينهم تدريجي، والصورة بتطلع <b>Sturm conoid</b>، أي خطين (focal lines) بينهم <b>interval of Sturm</b> اللي بيمثّل مقدار الـ astigmatism. وفي النص الـ circle of least confusion.</p>
 <p><b>With-the-rule:</b> الـ vertical meridian أكثر تحدبًا، وده الأشهر. <b>Against-the-rule:</b> العكس. و<b>oblique:</b> الـ meridians مايلين بس متعامدين.</p>
 <p><b>التصنيف حسب مكان الخطين:</b></p><ul><li><b>Simple:</b> خط على الشبكية والتاني قدامها (myopic) أو وراها (hypermetropic).</li><li><b>Compound:</b> الخطين قدام الشبكية أو الاتنين وراها.</li><li><b>Mixed:</b> خط قدام وخط ورا.</li></ul>
 <p><b>الأسباب:</b> curvature (الأشهر)، وindex (زي بداية الكتاراكت)، وobliquity (subluxation للعدسة، أو staphyloma).</p>
 <p><b>Irregular:</b> الـ meridians مش متعامدين ومش منتظمين، زي الـ keratoconus والندبات. التشخيص بالـ Placido والـ topography، والتصحيح بـ hard CL، وفي الحالات المتأخرة keratoplasty.</p>
 <p><b>التصحيح:</b> محور الـ cylinder يتحط عمودي على الـ meridian اللي محتاج تصحيح. وفي الـ compound والـ mixed: sphere يحوّلها لـ simple، وبعدين cylinder.</p>`,
 mcq:[{q:'With-the-rule astigmatism معناه:',o:['الـ horizontal meridian أكثر تحدبًا','الـ vertical meridian أكثر تحدبًا','الـ meridians مايلين','Irregular'],a:1,src:NA('Astigmatism',62)},
  {q:'خط focus قدام الشبكية وخط وراها:',o:['Compound myopic','Simple myopic','Mixed','Compound hypermetropic'],a:2,src:NA('Astigmatism',63)},
  {q:'إيه اللي بيمثّل مقدار الـ astigmatism؟',o:['Circle of least confusion','Interval of Sturm','الـ far point','الـ near point'],a:1,src:NA('Sturm',64)},
  {q:'علاج الـ irregular astigmatism في البداية:',o:['Toric glasses','Hard contact lens','Cross cylinder','Pinhole'],a:1,src:NA('Irregular astigmatism',65)}],
 fc:[['Bi-oblique astigmatism؟','الـ meridians مايلين ومش متعامدين، بس التغيير بينهم منتظم.',NA('Astigmatism',63)],['استخدامات Sturm conoid في العيادة؟','الـ fogging، والـ cross cylinder، والـ spherical equivalent.',NA('Sturm',64)]],
 match:{title:'وصّل النوع بمكان الـ focal lines',pairs:[['Simple myopic','خط على الشبكية وخط قدامها'],['Compound hypermetropic','الخطين ورا الشبكية'],['Mixed','خط قدام وخط ورا'],['Compound myopic','الخطين قدام الشبكية']],src:NA('Sturm',64)}},

{id:'o-aniso',t:'Anisometropia وaniseikonia',k:'anisometropia aniseikonia worth four dot friend test binocular alternating',src:[NA('Anisometropia',73),NA('Aniseikonia',75)],tool:'w4d',
 body:`<p><b>Anisometropia:</b> فرق انكسار واضح بين العينين. كل <b>0.25 D</b> فرق بيعمل حوالي <b>0.5%</b> فرق في حجم الصورة على الشبكية، والحد المعتاد اللي العين تستحمله للرؤية بالعينين حوالي <b>5%</b>.</p>
 <p><b>أنواع الرؤية:</b> binocular (لو الفرق صغير)، وalternating (عين للبعيد وعين للقريب، زي myope في عين)، وuniocular (عين amblyopic).</p>
 <p><b>Worth 4-dot</b> (أحمر قدام اليمين، أخضر قدام الشمال): 4 نقط طبيعي. 2 حمر يعني suppression الشمال. 3 خضر يعني suppression اليمين. 5 نقط diplopia. وبالتناوب يعني alternating. وممكن 4 نقط مع حول ظاهر لو فيه ARC.</p>
 <p><b>التصحيح:</b> الدرجات الصغيرة (أقل من 4 D فرق) مع binocular vision: نضارة. الدرجات الكبيرة: CL أو refractive surgery. ولو عين amblyopic في طفل: صحح وعالج الـ amblyopia.</p>
 <p><b>Aniseikonia:</b> فرق في حجم أو شكل الصورة بين العينين، optical (زي aphakia في عين مصححة بنضارة) أو anatomical. الأعراض: زغللة، وصداع، وdiplopia. والتصحيح: CL، أو IOL، أو refractive surgery.</p>`,
 mcq:[{q:'كل 0.25 D فرق انكسار بيعمل فرق في حجم الصورة حوالي:',o:['0.1%','0.5%','2%','5%'],a:1,src:NA('Anisometropia',73)},
  {q:'في Worth 4-dot (أحمر يمين) المريض شاف 3 نقط خضرا:',o:['Suppression اليمين','Suppression الشمال','Diplopia','طبيعي'],a:0,src:NA('Worth 4 dot',74)},
  {q:'المريض شاف 5 نقط:',o:['Diplopia','Normal','ARC','Alternating'],a:0,src:NA('Worth 4 dot',74)}],
 fc:[['حد اختلاف حجم الصور اللي العين تستحمله؟','حوالي 5%.'],['FRIEND test بيفرّق بين إيه؟','Binocular، وalternating، وuniocular vision.',NA('Color test',74)]],
 tf:[['4 نقط في Worth test دايمًا معناها binocular vision طبيعي.',false,'ممكن مع ARC في حول ظاهر.',NA('Worth 4 dot',74)]],
 num:[{q:'فرق 2.00 D بين العينين. فرق حجم الصورة التقريبي (%):',a:4,tol:0,unit:'%',src:NA('Anisometropia',73)}]},

{id:'o-acc',t:'التكيف والـ presbyopia',k:'accommodation amplitude near point far point presbyopia add reserve',src:[NA('Accommodation',77),NA('Presbyopia',80)],tool:'add',
 body:`<p><b>التكيف:</b> العضلة الهدبية بتنقبض، والـ zonules بترتخي، والعدسة بتبقى أكثر كروية، وأغلب التغيير في سطحها الأمامي.</p>
 <p><b>التعريفات:</b> الـ far point أبعد نقطة واضحة والتكيف مرتاح (∞ في الـ emmetrope). والـ near point أقرب نقطة بأقصى تكيف. والـ <b>range</b> المسافة بينهم. والـ <b>amplitude</b> الفرق بالـ diopters: <b>A = P − R</b>.</p>
 <p><b>مثال:</b> emmetrope الـ near point بتاعه 10 سم: P = 10، R = 0، فـ A = 10 D. وفي الـ hypermetropia الـ far point ورا العين فقيمته سالبة.</p>
 <p><b>طرق القياس:</b> dynamic retinoscopy، والـ card test (لحد ما يزغلل)، وأقوى عدسة سالبة لسه بيقرا بيها 6/6، وScheiner experiment.</p>
 <p><b>Presbyopia:</b> الـ near point بيبعد بسبب sclerosis للعدسة وتغيير الـ capsule. في الرضيع حوالي 14 D، وبعد 60 سنة حوالي 1 D أو أقل. عشان يقرا مريح لازم يسيب <b>تلت</b> التكيف احتياطي، فالـ emmetrope بيبدأ يتعب على 25 سم لما الـ amplitude يقل لحد 6 D، وده غالبًا بين 40 و45 سنة.</p>
 <p><b>حساب الـ add:</b> emmetrope الـ near point بتاعه 33 سم، يعني A = 3 D، يستخدم تلتين منه = 2 D. عايز يقرا على 25 سم محتاج 4 D، فالـ add = 4 − 2 = <b>+2.00 D</b>.</p>`,
 mcq:[{q:'Emmetrope الـ near point بتاعه 20 سم. الـ amplitude:',o:['2 D','5 D','20 D','0.2 D'],a:1,src:NA('Accommodation',78)},
  {q:'كام من الـ amplitude لازم يتساب احتياطي للقراية المريحة؟',o:['ربع','تلت','نص','مفيش'],a:1,src:NA('Presbyopia',80)},
  {q:'Emmetrope amplitude 3 D وعايز يقرا على 25 سم. الـ add:',o:['+1.00','+2.00','+3.00','+4.00'],a:1,src:NA('Presbyopia',80)},
  {q:'أغلب تغيير التحدب أثناء التكيف بيحصل في:',o:['السطح الخلفي للعدسة','السطح الأمامي للعدسة','القرنية','الاتنين بالتساوي'],a:1,src:NA('Accommodation',77)}],
 fc:[['A = ؟','P − R (قيمة الـ near point ناقص قيمة الـ far point بالـ diopters).'],['Amplitude الرضيع تقريبًا؟','حوالي 14 D.',NA('Presbyopia',80)],['Strongest concave lens test بيقيس إيه؟','الـ near point of accommodation.',NA('Accommodation',78)]],
 tf:[['الـ far point في الـ hypermetropia قيمته سالبة.',true,'',NA('Accommodation',79)]],
 num:[{q:'Emmetrope amplitude 4.5 D وعايز يقرا على 33 سم. الـ add (D):',a:0,tol:0.01,unit:'D',src:NA('Presbyopia',80)},{q:'Emmetrope الـ near point بتاعه 50 سم. الـ amplitude (D):',a:2,tol:0,unit:'D'}]},

{id:'o-conv',t:'التقارب والـ AC/A',k:'convergence npc ac/a ratio heterophoria gradient method',src:[NA('Convergence',81),NA('AC/A',82)],tool:'aca',
 body:`<p><b>Near point of convergence (NPC):</b> أقرب نقطة العينين يقدروا يتقاربوا عليها من غير diplopia، والطبيعي حوالي 7–8 سم. بيتقاس بهدف بيقرب من 40 سم لحد ما يتشاف اتنين.</p>
 <p><b>Amplitude of convergence:</b> positive: أقوى بريزم base-out من غير diplopia. وnegative: أقوى base-in.</p>
 <p><b>AC/A ratio:</b> مقدار التقارب (Δ) لكل 1 D تكيف، والطبيعي من 3:1 لـ 5:1.</p>
 <p><b>Heterophoria method:</b> AC/A = IPD (سم) + (Dn − Dd) / D، حيث D قيمة مسافة القريب بالـ diopters، والـ eso موجب والـ exo سالب. أدق من الـ gradient.</p>
 <p><b>Gradient method:</b> عدسة سالبة تحفّز التكيف بدل الهدف القريب: AC/A = (D′ − D) / قوة العدسة، وقيمته عادةً أقل.</p>
 <p>الـ AC/A العالي سبب الـ convergence excess esotropia، والقليل في الـ convergence insufficiency.</p>`,
 mcq:[{q:'NPC الطبيعي حسب Al-Nashar تقريبًا:',o:['2–3 سم','7–8 سم','20 سم','40 سم'],a:1,src:NA('Convergence',81)},
  {q:'الـ AC/A الطبيعي:',o:['1:1','3:1 لـ 5:1','8:1 لـ 10:1','15:1'],a:1,src:NA('AC/A',82)},
  {q:'الـ positive fusional convergence بيتقاس بـ:',o:['Base-in','Base-out','Base-up','Base-down'],a:1,src:NA('Convergence',81)}],
 fc:[['أدق طريقة لحساب الـ AC/A؟','الـ heterophoria method.',NA('AC/A',82)],['في معادلة الـ AC/A، الـ eso إشارته؟','موجبة، والـ exo سالبة.']],
 num:[{q:'IPD 6 سم، eso البعيد 0، eso القريب على 33 سم = 6Δ. الـ AC/A (heterophoria):',a:8,tol:0.1,unit:'Δ/D',src:NA('AC/A',82)}]},

{id:'o-ret',t:'Retinoscopy',k:'retinoscopy skiascopy neutral point with against working distance reflex',src:[NA('Retinoscopy',102),NA('Neutral point',112),NA('Recording',116)],tool:'ret',
 body:`<p>Retinoscopy قياس <b>objective</b> للانكسار. الـ streak retinoscope فيه مصدر نور، وعدسة مكثّفة، ومراية بزاوية 45°.</p>
 <p><b>Neutral point:</b> الفكرة إننا نخلّي العين myopic بقيمة مسافة الفاحص، فالفاحص يبقى عند الـ far point بتاعها. ساعتها الانعكاس مالوش حركة، والحدقة كلها منورة مرة واحدة.</p>
 <p><b>الحركة (بالمراية المسطحة):</b> <i>with</i> معناها الـ far point ورا الفاحص (hyperope، أو emmetrope، أو myope أقل من مسافة الشغل)، فنزوّد plus. و<i>against</i> معناها myopia أكتر من مسافة الشغل، فنزوّد minus.</p>
 <p><b>الانعكاس:</b> بيبقى أبطأ وأبهت كل ما الغلط يكبر، وأسرع وأنور قرب الـ neutral. والحدقة الواسعة ممكن تعمل aberrations (scissors) بسبب الـ spherical aberration.</p>
 <p><b>التسجيل:</b> نحسب نتيجة كل meridian، ونطرح الـ working distance: <b>−1.50 D</b> لو 67 سم، و<b>−1.00 D</b> لو متر. وبعد الـ cycloplegia بيتطرح كمان حوالي 0.5–1.0 D لتأثير الـ tone الهدبي عند البعض. والـ subjective بعد يومين لو mydriatic قصير، أو بعد حوالي 3 أسابيع لو atropine.</p>`,
 mcq:[{q:'Retinoscopy على 67 سم، الـ neutral بـ +3.00. النتيجة بعد طرح المسافة:',o:['+3.00','+1.50','+4.50','+2.00'],a:1,src:NA('Recording',116)},
  {q:'حركة against بالمراية المسطحة معناها:',o:['Hypermetropia','Myopia أكبر من قيمة مسافة الشغل','Emmetropia','Myopia أقل من مسافة الشغل'],a:1,src:NA('Retinoscopy',104)},
  {q:'جنب الـ neutral الانعكاس بيبقى:',o:['بطيء وباهت','سريع ونوره عالي','مش موجود','أحمر غامق'],a:1,src:NA('Red reflex',109)},
  {q:'سبب الـ scissors reflex في الحدقة الواسعة:',o:['Spherical aberration','Chromatic aberration','Coma','Diffraction'],a:0,src:NA('Neutral point',112)}],
 fc:[['Working distance لمتر واحد؟','−1.00 D.'],['Working distance لـ 67 سم؟','−1.50 D.'],['حركة with معناها نضيف إيه؟','Plus.']],
 tf:[['في الـ neutral point الفاحص عند الـ far point بتاع العين.',true,'',NA('Neutral point',112)],['الانعكاس بيبقى أنور في الغلط الكبير.',false,'أبهت وأبطأ.',NA('Red reflex',109)]],
 num:[{q:'Retinoscopy على متر: الـ neutral بـ −2.00. الانكسار الحقيقي (D):',a:-3,tol:0,unit:'D'}],
 cases:[{t:'Retinoscopy لطفل بعد cycloplegia',stem:'طفل عنده 6 سنين، اتعمله retinoscopy على 67 سم بعد cyclopentolate. الـ horizontal meridian وصل neutral بـ +4.50، والـ vertical بـ +5.50.',
  steps:[{q:'الـ horizontal بعد طرح مسافة الشغل؟',o:['+4.50','+3.00','+6.00','+2.50'],a:1,why:'4.50 − 1.50 = +3.00.'},
   {q:'الـ vertical بعد الطرح؟',o:['+4.00','+5.50','+7.00','+3.50'],a:0,why:'5.50 − 1.50 = +4.00.'},
   {q:'الوصفة (plus cylinder):',o:['+3.00 / +1.00 × 180','+3.00 / +1.00 × 90','+4.00 / −1.00 × 180','+3.50 DS'],a:0,why:'الـ vertical أقوى بـ 1 D، فالـ plus cyl يتحط بمحور 180 (القوة في الـ vertical).'}],src:[NA('Recording',116)]}]},

{id:'o-subj',t:'Subjective refraction: fogging والـ cross cylinder',k:'fogging cross cylinder jackson duochrome stenopaeic slit astigmatic dial',src:[NA('Subjective',118),NA('Cross cylinder',120),NA('Stenopaeic slit',121)],tool:'cyl',
 body:`<p><b>Astigmatic dial و fogging:</b> الخط الأوضح على الدايرة بيبقى اللي الـ focal line بتاعه أقرب للشبكية. وعشان التكيف ما يلخبطش النتيجة، نحط plus زيادة (fog) يحوّل العين لـ myopic astigmatism، وبعدين نقفل الـ interval بالـ cylinder.</p>
 <p><b>Jackson cross cylinder (مثلًا −0.50 DS / +1.00 DC):</b> cylinder موجب وسالب متعامدين. متاح بـ 0.25 و0.50 D. والمريض بيبص على سطر فوق أصغر سطر بيقراه بسطرين.</p>
 <ul><li><b>المحور الأول:</b> الـ handle على محور الـ trial cylinder، نقلب ونسأل أنهي أحسن، ونلف المحور ناحية المحور اللي من نفس العلامة في الوضع المفضّل.</li><li><b>بعدين القوة:</b> محور الـ cross cylinder على محور الـ trial، مرة بنفس العلامة ومرة بعكسها.</li><li><b>التأكد إن مفيش cylinder:</b> نجرب عند 90 و180 و45 و135.</li></ul>
 <p><b>Duochrome:</b> لضبط الـ sphere في الآخر.</p>
 <p><b>Stenopaeic slit:</b> زي pinhole طويل بيلغي خط من الاتنين. نلفه لأحسن وضع ونصحح بـ sphere، وبعدين نلفه 90° ونصحح تاني. الـ cylinder = الفرق بين الاتنين، ومحوره اتجاه الـ slit الأول.</p>`,
 mcq:[{q:'في الـ cross cylinder، نبدأ بإيه؟',o:['القوة','المحور','الـ sphere','الـ duochrome'],a:1,src:NA('Cross cylinder',120)},
  {q:'ليه بنعمل fogging مع الـ astigmatic dial؟',o:['عشان نوسّع الحدقة','عشان نمنع التكيف من إنه يغيّر مكان الـ focal lines','عشان الـ duochrome','عشان نقيس الـ PD'],a:1,src:NA('Subjective',118)},
  {q:'Stenopaeic slit: −1.00 في اتجاه و−3.00 بعد ما لفينا 90°. الـ cylinder:',o:['−1.00','−2.00','−3.00','−4.00'],a:1,src:NA('Stenopaeic slit',121)}],
 fc:[['المريض بيبص على أنهي سطر في الـ cross cylinder؟','سطرين فوق أصغر سطر بيقراه.',NA('Cross cylinder',120)],['قوى الـ cross cylinder المتاحة؟','0.25 و0.50 D.']],
 tf:[['المحور بيتلف ناحية المحور اللي من نفس العلامة في الوضع المفضّل.',true,'',NA('Cross cylinder',120)]]},

{id:'o-spec',t:'النضارات: transposition والـ Prentice',k:'transposition spherical equivalent prentice decentration bifocal back vertex',src:[NA('Spherical equivalent',124),NA('Transposition',125),NA('Prentice',134)],tool:'pre',
 body:`<p><b>Spherical equivalent:</b> نضيف نص الـ cylinder على الـ sphere. بيُستخدم في الـ soft CL للـ astigmatism الصغير، أو لتقليل وصفة cylinder عالية مع الحفاظ على نفس الـ SE.</p>
 <p><b>Simple transposition (sph/cyl):</b> الـ sphere الجديد = sphere + cyl، والـ cylinder نفس القوة بالإشارة العكسية، والمحور يتلف 90°. مثال: +3.00 / −4.00 × 180 = −1.00 / +4.00 × 90.</p>
 <p><b>Toric transposition:</b> بتعرّف العدسة بقوة سطوحها. والـ base curve أضعف meridian في السطح الـ toric.</p>
 <p><b>Back vertex power:</b> مقلوب الـ back focal length، وهو اللي بيتقاس بالـ lensmeter. بيختلف عن الـ equivalent power في العدسات العالية.</p>
 <p><b>Prentice rule:</b> <b>Δ = c (سم) × D</b>. أي نقطة بعيدة عن المركز البصري بتعمل prism. مثال: −6.00 D والمركز متحرك 5 مم = 3Δ.</p>
 <p><b>البايفوكال:</b> الـ NVP حوالي 2 مم nasal و8 مم تحت الـ DVP. وحافة الجزء القريب عادةً مماسة للـ lower limbus. وفي الأطفال اللي عندهم convergence excess esotropia: الحافة عند حرف الحدقة التحتاني عشان يستخدم القريب دايمًا.</p>
 <p><b>التعرّف على العدسة:</b> لو حركناها والصورة اتحركت <i>عكسها</i> يبقى convex. ولو <i>معاها</i> يبقى concave.</p>`,
 mcq:[{q:'Transposition لـ +2.00 / −3.00 × 90:',o:['−1.00 / +3.00 × 180','+5.00 / +3.00 × 180','−1.00 / −3.00 × 180','+2.00 / +3.00 × 180'],a:0,src:NA('Transposition',125)},
  {q:'الـ SE لـ −3.00 / −2.00 × 90:',o:['−3.00','−4.00','−5.00','−2.00'],a:1,src:NA('Spherical equivalent',124)},
  {q:'عدسة +4.00 والمريض بيبص من نقطة 5 مم فوق المركز. الـ prism:',o:['0.5Δ','2Δ','20Δ','4Δ'],a:1,src:NA('Prentice',134)},
  {q:'عدسة لما حركناها الصورة اتحركت معاها:',o:['Convex','Concave','Plano','Cylinder'],a:1,src:NA('Identification',128)},
  {q:'مكان حافة البايفوكال في طفل عنده convergence excess:',o:['عند الـ lower limbus','عند حرف الحدقة التحتاني','عند منتصف الحدقة بالظبط','تحت الحدقة بـ 8 مم'],a:1,src:NA('Bifocals',134)}],
 fc:[['Prentice rule؟','Δ = المسافة بالسم × القوة بالـ diopters.'],['الـ NVP فين بالنسبة للـ DVP؟','حوالي 2 مم nasal و8 مم تحت.',NA('Prentice',134)],['الـ lensmeter بيقيس أنهي power؟','الـ back vertex power.']],
 tf:[['الـ SE = الـ sphere + الـ cylinder كله.',false,'الـ sphere + نص الـ cylinder.'],['في الـ transposition المحور يتلف 90°.',true,'']],
 num:[{q:'−8.00 D والمركز متحرك 4 مم. الـ prism (Δ):',a:3.2,tol:0.01,unit:'Δ',src:NA('Prentice',134)},{q:'SE لـ +1.50 / −1.00 × 180 (D):',a:1,tol:0,unit:'D'}],
 match:{title:'وصّل المصطلح بتعريفه',pairs:[['Spherical equivalent','Sphere + نص الـ cyl'],['Prentice rule','Δ = c × D'],['Back vertex power','مقلوب الـ back focal length'],['Base curve (toric)','أضعف meridian في السطح الـ toric']],src:NA('Spectacles',124)}},

{id:'o-iol',t:'حساب قوة الـ IOL',k:'iol power srk binkhorst regression a constant axial length keratometry',src:[NA('IOL formulas',148)],tool:'srk',
 body:`<p><b>Theoretical formulas</b> (زي Binkhorst): مبنية على بصريات العين النظرية، وبتستخدم الـ axial length وعمق الـ AC بعد العملية.</p>
 <p><b>Regression (SRK):</b> مبنية على بيانات عيون كتير اتعملها IOL: <b>P = A − 2.5 L − 0.9 K</b>. P قوة العدسة للـ emmetropia، وL الـ axial length بالـ مم، وK متوسط الـ keratometry، وA ثابت لكل نوع عدسة.</p>
 <p>الـ SRK الأصلية بتشتغل كويس في الـ axial length من 22 لـ 24.5 مم. وفي العيون الطويلة أو القصيرة جدًا بتغلط أكتر، وعشان كده ظهرت أجيال أحدث.</p>
 <p><b>انكسار مستهدف غير الصفر:</b> المعادلة بتتعدل بطرح الانكسار المطلوب مضروب في ثابت (D في معادلة الكتاب).</p>
 <p><b>AC IOL:</b> بتبقى قدام أكتر، فالـ A constant أقل، والقوة المكافئة غالبًا أضعف بحوالي 2 D من الـ PC IOL.</p>`,
 mcq:[{q:'معادلة SRK:',o:['P = A − 2.5L − 0.9K','P = A + 2.5L + 0.9K','P = 2.5A − L − K','P = A − 0.9L − 2.5K'],a:0,src:NA('IOL formulas',148)},
  {q:'A = 118.4، L = 23.5، K = 44. قوة الـ IOL للـ emmetropia تقريبًا:',o:['20 D','25 D','22 D','18 D'],a:0,why:'118.4 − 58.75 − 39.6 = 20.05 تقريبًا 20 D.',src:NA('IOL formulas',148)},
  {q:'الـ AC IOL مقارنة بالـ PC IOL:',o:['أقوى','أضعف عادةً','نفس القوة','مالهاش A constant'],a:1,src:NA('IOL formulas',148)}],
 fc:[['الـ SRK الأصلية أدق في أنهي axial length؟','من 22 لـ 24.5 مم.'],['زيادة 1 مم في الـ axial length بتغير القوة كام في SRK؟','تقلل حوالي 2.5 D.']],
 num:[{q:'SRK: A = 118، L = 24، K = 43. P (D):',a:19.3,tol:0.05,unit:'D',src:NA('IOL formulas',148)}]},

{id:'o-lva',t:'Low vision aids',k:'low vision magnifier telescope galilean keplerian magnification',src:[NA('Low vision aids',153)],tool:'lv',
 body:`<p><b>العدسة المكبّرة:</b> الجسم جوه الـ focal length، فالصورة virtual ومعدولة وأكبر. والـ magnification المعتاد للـ loupe = <b>F / 4</b>، مثلًا +16 D = 4×.</p>
 <p><b>الأنواع:</b> hand-held (المسافة بتتغير بسهولة)، وFresnel membrane رقيقة، وstand magnifiers (المسافة ثابتة)، وpaperweight (بتتحط على الورق)، وneck-held، وspectacle-borne (عدسات قراية قوية، single vision أو bifocal).</p>
 <p><b>Galilean telescope:</b> objective محدب وeyepiece مقعّر، والمسافة بينهم = فرق الـ focal lengths. الصورة معدولة، والجهاز خفيف وصغير. <b>M = −Fe / Fo</b>. صعب نجمع فيه البعيد والقريب في نفس الجهاز.</p>
 <p>الـ Keplerian (العدستين محدبين) أطول وبيدّي صورة مقلوبة لو مفيش prism يعدلها، بس الـ field أوسع.</p>`,
 mcq:[{q:'Magnifier +20 D. الـ magnification:',o:['2×','4×','5×','20×'],a:2,src:NA('Low vision aids',153)},
  {q:'الـ Galilean telescope مكون من:',o:['عدستين محدبين','objective محدب وeyepiece مقعّر','objective مقعّر وeyepiece محدب','عدستين مقعّرين'],a:1,src:NA('Low vision aids',154)},
  {q:'Galilean: Fo = +10، Fe = −30. الـ magnification:',o:['2×','3×','0.33×','40×'],a:1,src:NA('Low vision aids',154)}],
 fc:[['ميزة الـ Galilean؟','الصورة معدولة، وخفيف وصغير.'],['معادلة magnification الـ loupe؟','F / 4.']],
 num:[{q:'Magnifier بيكبّر 3×. قوته (D):',a:12,tol:0,unit:'D'}]}
]};
const COURSES=[PEDS,OPTICS];
