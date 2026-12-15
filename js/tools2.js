'use strict';
/* ================= v2.4 tools: Kestenbaum, Amblyopia plan, Pediatric IOL target, Corneal diameter, Schober (movable cross + 9 gazes) ================= */

/* ---------- Kestenbaum / low-vision near planner (calc framework) ---------- */
CALC.kst={f:[['num','الإبصار للبعيد: البسط (6 أو 20)',6],['den','المقام',60],['goal','القراية المطلوبة',1,[[0.8,'0.8M (كلام صغير)'],[1,'1M (جرنال)'],[1.6,'1.6M'],[2,'2M (كتب الطباعة الكبيرة)']]],['res','احتياطي للقراية المريحة',1,[[1,'من غير'],[2,'ضعف (مريح)']]]],
  c:v=>{const k=v.den/(v.num||6),a=k/(v.goal||1)*(v.res||1),r=x=>Math.round(x*4)/4,A=r(a),wd=100/A;
    const dev=A<=4?'نضارة قراية أو bifocal عادي':A<=12?'نضارة high-add، وفي العينين الاتنين ضيف base-in prism (حوالي الـ add + 2 Δ لكل عدسة)':A<=20?'نضارة high-add لعين واحدة، أو مكبّر إيد أو مكبّر بحامل':'مكبّر بحامل قوي أو مكبّر إلكتروني (CCTV)';
    return[['Kestenbaum (1M)',sg(r(k))+' D'],['الـ add المقترح',sg(A)+' D'],['مسافة القراية',r1(wd,0)+' cm'],['التكبير (D/4)',r1(A/4,1)+'×'],['الأداة الأنسب (تقريبي)',`<span style="font-size:15px">${dev}</span>`]]},
  n:'قاعدة Kestenbaum: مقلوب كسر الـ Snellen للبعيد = قوة الـ add بالديوبتر اللي المفروض تخلّي المريض يقرا 1M (حجم كلام الجرنال تقريبًا). مثال: 6/60 = +10 D. ولو عايز قراية مريحة لفترة طويلة، ضاعف القوة (احتياطي للقراية). كل ما الـ add يزيد، مسافة القراية بتقرب (100 ÷ الـ add). ده نقطة بداية، وجرّب المريض بالعدسات قبل ما تكتب. المصادر: AOA (Kestenbaum ومضاعفة القوة)، وHealio/Primary Care Optometry (الـ base-in prism = الـ add + 2 Δ).'};

/* ---------- Amblyopia treatment planner ---------- */
const AMBV=[[0,'6/6 · 20/20'],[0.1,'6/7.5 · 20/25'],[0.2,'6/9 · 20/30'],[0.3,'6/12 · 20/40'],[0.4,'6/15 · 20/50'],[0.5,'6/19 · 20/63'],[0.6,'6/24 · 20/80'],[0.7,'6/30 · 20/100'],[0.8,'6/38 · 20/125'],[1,'6/60 · 20/200'],[1.3,'6/120 · 20/400'],[1.5,'أسوأ من 20/400']];
function ambTool(el){
  const st=ls.get('ambp',{ag:5,ty:0,va:0.5,fe:0,stg:0,tr:0,hy:0});
  const sel=(id,o)=>`<select id="${id}">${o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`;
  el.innerHTML=`<div class="pad"><div class="form">
   <label>السن (سنين)<input id="ag" type="number" step="0.5" min="0" inputmode="decimal" value="${st.ag}"></label>
   <label>النوع${sel('ty',[[0,'Refractive (anisometropic / isoametropic)'],[1,'Strabismic'],[2,'Mixed'],[3,'Deprivation (كتاراكت، عتامة، ptosis…)']])}</label>
   <label>إبصار العين الكسولة (بالنضارة)${sel('va',AMBV)}</label>
   <label>إبصار العين السليمة${sel('fe',AMBV.slice(0,6))}</label>
   <label>العلاج الحالي${sel('stg',[[0,'لسه مفيش علاج'],[1,'نضارة بس (أقل من 18 أسبوع)'],[2,'نضارة بس (18 أسبوع أو أكتر)'],[3,'Patching'],[4,'Atropine']])}</label>
   <label>الإبصار من آخر زيارة${sel('tr',[[0,'بيتحسن'],[1,'ثابت (وقف التحسن)'],[2,'العين السليمة نزلت سطرين أو أكتر']])}</label>
   <label>العين السليمة hyperopic؟${sel('hy',[[0,'لأ / مش عارف'],[1,'أيوه']])}</label>
  </div><div class="res" id="rs"></div><div id="adv"></div>
  <p class="note">اقتراح بيساعدك تفكر، ومش بديل عن تقييمك للطفل. المصادر: AAO Amblyopia PPP 2022 (ص 17–23)، وWills 9th، القسم 8.5 (ص 492–494). شوف كمان درس «Amblyopia: العلاج والمتابعة».</p></div>`;
  Object.keys(st).forEach(k=>{const e=$('#'+k);if(e)e.value=st[k]});
  const go=()=>{const v={};['ag','ty','va','fe','stg','tr','hy'].forEach(k=>v[k]=parseFloat($('#'+k).value)||0);ls.set('ambp',v);
    const d=Math.round((v.va-v.fe)*10),sev=v.va>=0.7?'شديد (Severe)':v.va>=0.3?'متوسط (Moderate)':'خفيف (Mild)',A=[];
    const push=(t,s)=>A.push(`<li>${t}${s?` <span class="mute">(${s})</span>`:''}</li>`);
    if(v.tr===2){push('<b>وقّف العلاج مؤقتًا وأعد التقييم:</b> نزول العين السليمة ممكن يكون occlusion (reverse) amblyopia. أعد قياس الإبصار وتأكد من الانكسار.','PPP Table 2 ص 23');push('Wills: غطّي العين اللي كانت كسولة فترة قصيرة (يوم لكل سنة من العمر) وأعد الفحص.','Wills 8.5 ص 494')}
    else if(v.ty===3&&v.stg===0){push('<b>الأولوية إزالة السبب:</b> جراحة أو علاج العتامة اللي بتسد المحور، وبعدها تصحيح الانكسار بسرعة والـ occlusion.','PPP ص 18');push('ده أشد نوع وأصعبه في العلاج، فالمتابعة لازم تبقى قريبة.','PPP ص 10')}
    else if(v.stg===0){push('<b>أول خطوة: تصحيح الانكسار كامل،</b> ويتلبس على طول.','PPP ص 18');push('النضارة لوحدها بتحسّن كتير من الحالات: في دراسة على الـ anisometropic من 3 لـ 7 سنين، الإبصار اتحسن سطرين أو أكتر في حوالي التلتين بعد 18 أسبوع.','PPP ص 18');push('Wills بيقول نستنى 6–15 أسبوع تكيف قبل ما نضيف الـ patching.','Wills 8.5 ص 493')}
    else if(v.stg===1&&v.tr===0){push('<b>كمّل النضارة لوحدها</b> طول ما الإبصار بيتحسن، وتابع.','PPP ص 18')}
    else if(v.stg<=2){const h=v.va>=0.7?'6 ساعات في اليوم':'ساعتين في اليوم';
      push(`<b>ضيف علاج للعين السليمة:</b> patching ${h}، لأن الحالة ${sev}.`,'PPP ص 19');
      if(v.va<0.7)push(`أو atropine 1% في العين السليمة مرتين في الأسبوع (زي كل يوم في الـ moderate)${v.hy?'، وهو مناسب أكتر هنا لأن العين السليمة hyperopic':''}.`,'PPP ص 19–20');
      push('الـ patch اللي بيتلزق على الجلد أحسن من اللي على النضارة.','PPP ص 19')}
    else if(v.tr===0){push(`<b>كمّل ${v.stg===3?'الـ patching':'الـ atropine'}</b> بنفس الجرعة طول ما فيه تحسن.`,'PPP ص 22')}
    else if(d<=1){push('<b>الإبصار وقف وبقى في حدود سطر من العين التانية:</b> لو ده ثابت 3–6 شهور، قلّل العلاج تدريجيًا لحد ما توقفه.','PPP ص 22');push('حوالي ربع الأطفال بيرجعلهم الكسل في أول سنة بعد الإيقاف، فتابع كويس.','PPP ص 23')}
    else{push('<b>التحسن وقف والفرق لسه أكتر من سطر:</b> اتأكد من الالتزام ومن النضارة والانكسار (cycloplegic).','اقتراح عام');push('فكّر تزوّد الساعات أو تغيّر من patching لـ atropine أو العكس، أو تجمعهم.','اقتراح عام');push('الـ Bangerter filters وأجهزة الـ dichoptic اختيارات، بس الأدلة عليها لسه محدودة.','PPP ص 21')}
    if(v.tr!==2&&v.stg>=1)push(`<b>المتابعة:</b> بعد 2–3 شهور (PPP)، أو أسبوع لكل سنة من العمر وهو على الـ patching، يعني حوالي ${Math.max(1,Math.round(v.ag))} أسبوع (Wills).`,'PPP ص 22 · Wills ص 493');
    if(v.va>=0.4)push('<b>نضارة حماية polycarbonate</b> طول الوقت، لأن العين الكسولة 20/50 أو أسوأ.','PPP ص 23');
    if(v.ag>=7)push('العلاج ممكن يفيد في الأطفال الأكبر والمراهقين، خصوصًا لو ماتعالجوش قبل كده.','PPP ص 9');
    if(v.ty>=1&&v.ty<=2)push('لو فيه حول، الجراحة غالبًا بعد ما الإبصار يتساوى أو يوصل لأقصاه.','Wills 8.5 ص 494');
    $('#rs').innerHTML=`<div><span>الشدة</span><b style="font-size:20px">${sev}</b></div><div><span>الفرق بين العينين</span><b>${Math.max(0,d)} ${Math.max(0,d)>=3&&Math.max(0,d)<=10?'سطور':'سطر'}</b></div>`;
    $('#adv').innerHTML=`<ul style="line-height:1.7;padding-inline-start:20px">${A.join('')}</ul>`;
    snap=()=>`Amblyopia ${['refractive','strabismic','mixed','deprivation'][v.ty]}, ${sev}, IOD ${d} lines`};
  el.onchange=go;el.oninput=go;go();
}

/* ---------- Pediatric IOL target (Trivedi & Wilson, EyeNet 2006) ---------- */
const PIOL=[[1.9/12,10],[3.9/12,9],[5.9/12,8],[11.9/12,7],[1.99,6],[3.99,5],[4.99,4],[5.99,3],[6.99,2],[7.99,1.5],[9.99,1],[13.99,0.5]];
const PIOL_L=['< 2 شهور','2–3.9 شهور','4–5.9 شهور','6–11.9 شهر','1–1.9 سنة','2–3.9 سنين','4–4.9','5–5.9','6–6.9','7–7.9','8–9.9','10–13.9'];
function piolTool(el){
  const st=ls.get('piol',{m:24,fe:0});
  el.innerHTML=`<div class="pad"><div class="form"><label>السن وقت العملية (بالشهور)<input id="m" type="number" step="1" min="0" inputmode="decimal" value="${st.m}"></label>
   <label>العين التانية<select id="fe"><option value="0">سليمة (phakic)</option><option value="1">هتتعمل هي كمان</option></select></label></div>
   <div class="res" id="rs"></div><div id="adv"></div><div id="tb"></div>
   <p class="note">الجدول ده الـ residual refraction المقترح عشان نقلل الـ myopia في الكبر، من Trivedi وWilson في AAO EyeNet (يناير 2006). المقالة بتقول إنها ممكن تكون قديمة، والجراح بيوازن العوامل اللي تحت. بعد ما تختار الـ target، احسب قوة العدسة في أداة SRK/T.</p>
   <p><a class="btn" href="#srk">افتح SRK/T</a></p></div>`;
  $('#fe').value=st.fe;
  const go=()=>{const m=parseFloat($('#m').value)||0,fe=+$('#fe').value,y=m/12;ls.set('piol',{m,fe});
    const i=PIOL.findIndex(r=>y<=r[0]),t=i<0?null:PIOL[i][1];
    $('#rs').innerHTML=`<div><span>Target postoperative refraction</span><b>${t==null?'≈ Emmetropia':'+'+t+' D'}</b><span>${i<0?'14 سنة وأكبر':PIOL_L[i]}</span></div>`;
    const A=[fe?'<b>العينين هيتعملوا:</b> ممكن نسيب hyperopia أكتر، لأن العينين هيبقوا قريبين من بعض ومفيش aniseikonia.':'<b>العين التانية سليمة:</b> الفرق الكبير في الانكسار ممكن يعمل aniseikonia، ويصعّب علاج الـ amblyopia.',
      'لو فيه <b>amblyopia كثيف</b>، ممكن نسيب hyperopia أقل عشان العلاج يبقى أسهل.','لو <b>الالتزام بالنضارة أو العدسات أو الـ patching ضعيف</b>، سيب residual refraction أقل.','لو <b>الأب أو الأم عندهم myopia عالية</b>، العين غالبًا هتطول أكتر، فسيب hyperopia أكتر.','<b>قوة العدسة العالية</b> محتاجة undercorrection أكتر.','في الـ <b>microphthalmia</b> ممكن الـ target مايتحققش، فاستخدم أعلى قوة متاحة.'];
    $('#adv').innerHTML=`<ul style="line-height:1.7;padding-inline-start:20px">${A.map(x=>`<li>${x}</li>`).join('')}</ul>`;
    $('#tb').innerHTML=tbl(['السن','Target'],PIOL.map((r,j)=>[PIOL_L[j],'+'+r[1]+' D']).concat([['≥ 14 سنة','≈ 0']]),i<0?PIOL.length:i);
    snap=()=>`Pediatric IOL: age ${m} mo → target ${t==null?'emmetropia':'+'+t+' D'} (Trivedi & Wilson 2006)`};
  el.oninput=go;el.onchange=go;go();
}

/* ---------- Corneal diameter from photo (camera framework) ---------- */
PH.cd={p:['أول علامة في المقياس','آخر علامة في المقياس','الـ limbus من ناحية','الـ limbus من الناحية التانية'],
  h:'حط مسطرة أو كارت بنك على الخد أو الجبهة، في نفس مستوى العين تقريبًا، وصوّر من قدّام على طول. علّم أول وآخر المقياس، وبعدين الـ limbus من الناحيتين على الخط الأفقي (white-to-white).',
  c:(P,v)=>{const cd=dist(P[2],P[3])*v.ref/dist(P[0],P[1]),a=v.age,R=r1(cd,1);
    let s;if(a<1)s=cd>12?'أكبر من 12 مم قبل سنة: يرجّح congenital glaucoma':cd<9.5?'أصغر من الطبيعي للسن (الطبيعي عند الولادة 9.5–10.5 مم)':'في حدود الطبيعي للسن';
    else s=cd>=13?'13 مم أو أكتر: buphthalmos أو megalocornea (لو IOP طبيعي)':cd<10&&a>=2?'أقل من 10 مم بعد سنتين: microcornea':cd>12&&a<3?'أكبر من الطبيعي للسن: اكشف على الـ IOP':'في حدود الطبيعي للسن';
    return[['قطر القرنية',R+' mm'],['التقييم',`<span style="font-size:15px">${s}</span>`]]},
  f:[['ref','طول المقياس اللي علّمته (mm)',85.6],['age','السن (سنين، 0.5 = 6 شهور)',1]],
  n:'الطبيعي حوالي 9.5–10.5 مم عند الولادة، و11–12 مم عند سنة. أكبر من 12 مم قبل سنة يرجّح الـ congenital glaucoma (Wills 8.13 ص 522). الـ Megalocornea غالبًا 13 مم أو أكتر في العينين والـ IOP طبيعي (Wills ص 522). الـ Microcornea أقل من 10 مم عند سنتين (Wills ص 526). القياس من الصورة تقريبي: الكارت لازم يبقى في نفس مستوى القرنية، والقياس الأدق بالـ caliper. لو كارت بنك سيب الطول 85.6، ولو مسطرة اكتب المسافة بين العلامتين.'};

/* ---------- Schober: movable cross, Δ measurement, 9 gazes ---------- */
const GZ9=['فوق يمين','فوق','فوق شمال','يمين','قدام','شمال','تحت يمين','تحت','تحت شمال'];
function schoberTool(el){
  let d=ls.get('schd',1),re=ls.get('schre',VS.red),gz=4,ox=0,oy=0;const R=ls.get('sch9',{});
  el.innerHTML=`<div class="chart" id="sc" style="background:#000;touch-action:none"></div>
  <div class="ctl"><label>المسافة (م)<input id="sd" type="number" inputmode="decimal" step=".25" value="${d}" style="width:4.5em"></label><label>الأحمر على<select id="re"><option value="0">العين اليمين</option><option value="1">العين الشمال</option></select></label><label>اتجاه النظر<select id="gz">${GZ9.map((g,i)=>`<option value="${i}">${g}</option>`).join('')}</select></label></div>
  <div class="ctl"><button data-m="-1,0">◀</button><button data-m="1,0">▶</button><button data-m="0,-1">▲</button><button data-m="0,1">▼</button><button id="scz0">رجّع الصليب للنص</button><button id="scsv">سجّل</button><button id="sccl">مسح</button></div>
  <div class="pad" style="padding-top:0"><div class="res" id="rs"></div><div id="g9"></div>
  <p class="note">المريض لابس نضارة أحمر/أخضر: العين اللي عليها الأحمر شايفة الصليب، والتانية شايفة الدواير. الدواير على مسافات 2 و4 و6 Δ. حرّك الصليب (بالأسهم أو بالسحب) لحد ما المريض يقول إنه بقى في نص الدواير، وبعدين «سجّل». الإزاحة اللي حرّكتها هي الانحراف. لو الأحمر على اليمين: الصليب كان باين على اليمين (uncrossed) = Eso، وعلى الشمال (crossed) = Exo، ولو كان باين تحت يبقى العين اليمين أعلى (R hyper). نفس منطق الـ Maddox rod والـ Hess (فصل العينين بالأحمر والأخضر). القياس محتاج معايرة الشاشة، والمسافة مظبوطة. ولاتجاهات النظر، المريض يلف راسه والعينين ثابتين على الشاشة.</p></div>`;
  $('#re').value=re;$('#gz').value=gz;
  const u=()=>d*10*S.pxmm; /* px per prism dioptre */
  const meas=()=>{const h=-ox/u(),v=oy/u(),eso=re?h<0:h>0; /* h,v = where the cross appeared, in Δ (right/up positive) */
    const H=Math.abs(h)<0.5?'':`${r1(Math.abs(h),1)} Δ ${eso?'Eso':'Exo'}`,V=Math.abs(v)<0.5?'':`${r1(Math.abs(v),1)} Δ ${(v<0)!==!!re?'R':'L'} hyper`;
    return{H,V,t:[H,V].filter(Boolean).join(' · ')||'Ortho (مفيش انحراف ظاهر)'}};
  const draw=()=>{const c=$('#sc'),W=c.clientWidth,Hh=c.clientHeight,U=u(),cx=W/2,cy=Hh/2,k=RG(),sw=Math.max(3,U*.35);
    c.innerHTML=`<svg width="${W}" height="${Hh}">${[2,4,6].map(p=>`<circle cx="${cx}" cy="${cy}" r="${p*U}" fill="none" stroke="${rgb(k.g)}" stroke-width="${sw}"/>`).join('')}<path d="M${cx+ox-U*1.2} ${cy+oy}H${cx+ox+U*1.2}M${cx+ox} ${cy+oy-U*1.2}V${cy+oy+U*1.2}" stroke="${rgb(k.r)}" stroke-width="${sw}"/></svg>`;
    const m=meas();$('#rs').innerHTML=`<div><span>${GZ9[gz]}</span><b style="font-size:20px">${m.t}</b></div>`;
    $('#g9').innerHTML=Object.keys(R).length?`<table>${[0,3,6].map(r=>`<tr>${[0,1,2].map(j=>`<td style="text-align:center;font-size:13px;${r+j===4?'font-weight:700':''}">${R[r+j]||'·'}</td>`).join('')}</tr>`).join('')}</table>`:'';
    snap=()=>`Schober @${d} m (red ${re?'OS':'OD'}) `+(Object.keys(R).length?GZ9.map((g,i)=>R[i]?`${g}: ${R[i]}`:'').filter(Boolean).join(' | '):`${GZ9[gz]}: ${m.t}`)};
  $('#sd').oninput=e=>{d=+e.target.value||1;ls.set('schd',d);draw()};
  $('#re').onchange=e=>{re=+e.target.value;ls.set('schre',re);draw()};
  $('#gz').onchange=e=>{gz=+e.target.value;ox=oy=0;draw()};
  el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const[a,c]=b.dataset.m.split(',').map(Number),st=u()/2;ox+=a*st;oy+=c*st;draw()});
  $('#scz0').onclick=()=>{ox=oy=0;draw()};
  $('#scsv').onclick=()=>{R[gz]=meas().t;ls.set('sch9',R);toast('اتسجّل: '+GZ9[gz]);draw()};
  $('#sccl').onclick=()=>{Object.keys(R).forEach(k=>delete R[k]);ls.set('sch9',R);draw()};
  let p0=null;const sc=$('#sc');
  sc.onpointerdown=e=>{p0=[e.clientX-ox,e.clientY-oy];sc.setPointerCapture(e.pointerId)};
  sc.onpointermove=e=>{if(p0){ox=e.clientX-p0[0];oy=e.clientY-p0[1];draw()}};
  sc.onpointerup=()=>p0=null;
  ro=new ResizeObserver(draw);ro.observe(sc);
}

/* ---------- guide entries ---------- */
Object.assign(GD,{
 kst:['يقدّر قوة الـ add اللي ضعيف النظر محتاجها عشان يقرا، من إبصاره للبعيد (قاعدة Kestenbaum).','اكتب أحسن إبصار للبعيد بالنضارة، واختار حجم الكلام اللي عايز يقراه. الأداة بتطلع الـ add، ومسافة القراية، والتكبير، ونوع الأداة المناسب.','ده نقطة بداية: جرّب العدسة على المريض، وزوّد لو محتاج قراية مريحة لفترة طويلة.'],
 amb:['يرتّب خطوات علاج الـ amblyopia حسب الـ PPP وWills: إيه الخطوة الجاية، وإمتى المتابعة، وإمتى نوقف.','اختار السن والنوع، وإبصار العينين، والعلاج الحالي، والإبصار اتغير إزاي من آخر زيارة.','لو العين السليمة نزلت، الأداة بتنبّهك تفكر في occlusion amblyopia الأول.'],
 piol:['يقترح الـ target refraction بعد زرع عدسة في طفل، حسب سنه، عشان نقلل الـ myopia لما يكبر.','اكتب السن وقت العملية بالشهور، وحالة العين التانية. بعدها احسب قوة العدسة في SRK/T بالـ target ده.','الجدول من 2006، ووازن العوامل التانية: الـ amblyopia، والالتزام، ونظر الأهل.'],
 cdm:['قياس قطر القرنية (white-to-white) من صورة، لفرز الـ congenital glaucoma والـ megalocornea والـ microcornea.','صوّر العين وجنبها مسطرة أو كارت في نفس المستوى، وعلّم المقياس والـ limbus من الناحيتين، واكتب السن.','القياس تقريبي، والأدق بالـ caliper. تحت التخدير لو الطفل مش متعاون.'],
 sch:['اختبار Schober: بيقيس الانحراف الذاتي (subjective) بنضارة أحمر/أخضر، في قدام وفي 9 اتجاهات.','عاير الشاشة، واكتب المسافة. المريض يقول الصليب فين، وانت تحرّكه لحد ما يبقى في نص الدواير، وبعدين «سجّل». غيّر اتجاه النظر وكرّر.','لازم المريض يكون عنده نظر في العينين ومفيش suppression، وإلا هيشوف حاجة واحدة بس.']
});
/* v2.6 guide notes */
if(GD.con)GD.con[1]+=' تقدر تختار الرموز من القايمة: حروف Sloan (الأصل)، أو E، أو C، أو أرقام، أو عربي، أو أشكال.';
if(GD.near)GD.near[1]+=' الزرار اللي فوق بيبدّل بين عربي وEnglish وأرقام إنجليزي وأرقام عربي، للي مش بيقرا.';
if(GD.va)GD.va[1]+=' فيه كمان لوحة أرقام عربي (٢–٩) للي مش بيعرف الإنجليزي.';

/* ================= v2.7: patient education — more original illustrations ================= */
const EDS={
 front:(o={})=>{const ves=o.red?[[60,100,120,92,150,104],[70,125,115,130,152,120],[340,100,285,90,250,104],[330,126,290,132,250,120],[95,85,120,70,160,82],[305,85,280,70,240,82]].map(([a,b,c,d,e,f])=>`<path d="M${a} ${b}Q${c} ${d} ${e} ${f}" stroke="#d62828" stroke-width="2.2" fill="none"/>`).join(''):'';
   const pull=o.pull?'<path d="M200 200l-26 18h52z" fill="#e8c39e"/><text x="200" y="240" text-anchor="middle" font-size="14" fill="#10131a">شد الجفن التحتاني لتحت</text>':'';
   return `<svg viewBox="0 ${o.drop?-60:0} 400 ${o.pull?310:220}" style="width:100%;max-width:520px">${o.pull?'<path d="M60 120Q200 260 340 120" fill="#f2a7a0" stroke="#10131a" stroke-width="2"/>':''}<path d="M40 110Q200 -10 360 110Q200 230 40 110Z" fill="${o.red?'#fde2df':'#fff'}" stroke="#10131a" stroke-width="3"/>${ves}<circle cx="200" cy="110" r="48" fill="#7a9a5f"/><circle cx="200" cy="110" r="19" fill="#10131a"/><circle cx="214" cy="96" r="7" fill="#fff" opacity=".9"/>${o.dry?[[180,92],[222,124],[196,132],[230,100],[170,118],[208,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffd34d"/>`).join(''):''}<path d="M40 110Q200 -10 360 110" fill="none" stroke="#10131a" stroke-width="6"/>${o.cha?'<ellipse cx="262" cy="40" rx="26" ry="16" fill="#e98a7a" stroke="#10131a" stroke-width="2"/>':''}${pull}${o.drop?'<rect x="182" y="-58" width="36" height="40" rx="6" fill="#0a5cff"/><path d="M190 -18h20l-6 14h-8z" fill="#fff" stroke="#10131a"/><path d="M200 4c-6 9-6 15 0 15s6-6 0-15z" fill="#5bc0eb"/>':''}</svg>`},
 side:(o={})=>{const cor=o.kc?'M118 108Q78 150 118 192':'M118 100A100 100 0 0 0 118 200';
   const ret=o.rd?'<path d="M298 118A94 94 0 0 1 257 231" stroke="#e8885a" stroke-width="5" fill="none"/><path d="M257 69Q226 112 298 118" stroke="#e8885a" stroke-width="5" fill="none"/><path d="M257 69A94 94 0 0 1 298 118" stroke="#e6261f" stroke-width="2" stroke-dasharray="4 4" fill="none"/><text x="262" y="40" text-anchor="middle" font-size="13" fill="#e6261f">الشبكية انفصلت</text>':'<path d="M257 69A94 94 0 0 1 257 231" stroke="#e8885a" stroke-width="5" fill="none"/>';
   const lens=o.iol?'<ellipse cx="150" cy="150" rx="11" ry="30" fill="#bfe3ff" stroke="#0a5cff" stroke-width="2"/><path d="M150 120q-26-22 -8-40M150 180q-26 22 -8 40" stroke="#0a5cff" stroke-width="2" fill="none"/><text x="160" y="278" font-size="13" fill="#0a5cff">عدسة صناعية</text>':`<ellipse cx="150" cy="150" rx="16" ry="38" fill="${o.cat?'#d9c27a':'#e6f2ff'}" stroke="#10131a" stroke-width="2"/>`;
   const nd=o.inj?'<path d="M140 38L178 86" stroke="#10131a" stroke-width="4"/><rect x="100" y="8" width="40" height="18" rx="4" transform="rotate(52 120 17)" fill="#5bc0eb" stroke="#10131a"/><text x="186" y="80" font-size="13" fill="#10131a">إبرة رفيعة جدًا</text>':'';
   return `<svg viewBox="0 0 400 300" style="width:100%;max-width:520px"><circle cx="210" cy="150" r="100" fill="#fff" stroke="#10131a" stroke-width="3"/><path d="${cor}" fill="${o.kc?'#e6f2ff':'none'}" stroke="#0a5cff" stroke-width="4"/>${lens}${ret}<path d="M304 150H370" stroke="#f2c14e" stroke-width="12"/>${nd}${o.kc?'<text x="110" y="80" text-anchor="middle" font-size="13" fill="#0a5cff">القرنية بقت مخروطية</text>':''}</svg>`},
 patch:()=>`<svg viewBox="0 0 400 220" style="width:100%;max-width:520px"><circle cx="200" cy="110" r="100" fill="#f6d2b3" stroke="#10131a" stroke-width="3"/><circle cx="160" cy="95" r="18" fill="#fff" stroke="#10131a" stroke-width="2"/><circle cx="160" cy="95" r="8" fill="#10131a"/><rect x="212" y="70" width="56" height="48" rx="22" fill="#ffe08a" stroke="#10131a" stroke-width="2"/><path d="M240 80l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f77f00"/><path d="M165 160q35 25 70 0" stroke="#10131a" stroke-width="4" fill="none"/></svg>`,
 warm:()=>`<svg viewBox="0 0 400 220" style="width:100%;max-width:520px"><path d="M40 120Q200 60 360 120" fill="none" stroke="#10131a" stroke-width="6"/><path d="M60 128q20 10 30 0M110 136q20 10 30 0M260 136q20 10 30 0M310 128q20 10 30 0" stroke="#10131a" stroke-width="2" fill="none"/><rect x="70" y="60" width="260" height="70" rx="20" fill="#ffb4a2" opacity=".85" stroke="#10131a" stroke-width="2"/>${[130,190,250].map(x=>`<path d="M${x} 52q-10-14 0-26q10-12 0-24" stroke="#e63946" stroke-width="3" fill="none"/>`).join('')}<text x="200" y="102" text-anchor="middle" font-size="16" fill="#10131a">فوطة دافية (مش سخنة)</text></svg>`
};
const _sceneSVG=sceneSVG;
sceneSVG=function(eff){
  if(!eff&&EDlast&&EDlast.ns)return '';
  if(!['floaters','curtain','kc','dry'].includes(eff))return _sceneSVG(eff);
  const fl='<g fill="#222" opacity=".55"><circle cx="120" cy="70" r="5"/><circle cx="140" cy="84" r="3"/><circle cx="270" cy="120" r="4"/><path d="M200 50q20 30 -6 60q-20 26 10 50" stroke="#222" stroke-width="3" fill="none"/><path d="M300 60q-24 10 -14 34" stroke="#222" stroke-width="2.5" fill="none"/></g>';
  let s=_sceneSVG(eff==='kc'?'ast':eff==='dry'?'blur(1.2px)':'');
  const add=eff==='floaters'?fl:eff==='curtain'?'<path d="M0 0H400V70Q300 110 200 80T0 96Z" fill="#2b2b2b" opacity=".92"/>'+fl:eff==='kc'?'<g opacity=".3" transform="translate(-9 -6)" style="filter:blur(2px)"><rect width="400" height="240" fill="#bfe3ff" opacity=".4"/></g><circle cx="330" cy="50" r="40" fill="#fff6c2" opacity=".45"/>':'<rect width="400" height="240" fill="#fff" opacity=".12"/>';
  return s.replace(/<\/svg>$/,add+'</svg>')};
let EDlast=null;const _eyeSVG=eyeSVG;
eyeSVG=function(o){EDlast=o;return o&&o.k?EDS[o.k](o):_eyeSVG(o)};
EDU.push(
 ['dry','جفاف العين','الدموع مش كفاية أو بتتبخّر بسرعة، فسطح العين بيتعب: حرقان، رملة، احمرار، والنظر يتغبّش وبعدين يروق لما ترمش. بيزيد مع الشاشات والتكييف والسن.<br>• ارمش كتير، وكل 20 دقيقة شاشة بص لحاجة بعيدة 20 ثانية.<br>• الدموع الصناعية زي ما الدكتور قال، ولو هتستعملها كتير يبقى من غير مواد حافظة.<br>• بعّد هوا التكييف والمروحة عن وشك.',{k:'front',dry:1},'dry'],
 ['conj','التهاب الملتحمة (الرمد)','الغشا الشفاف اللي على بياض العين بيلتهب، فالعين تحمر ويبقى فيه إفرازات أو دموع وحكة. ممكن يكون فيروس أو بكتيريا أو حساسية. الفيروسي والبكتيري بيتعدوا بسهولة.<br>• اغسل إيدك كتير ومتلمسش عينك.<br>• فوطتك ومخدتك لوحدك.<br>• ارجع للدكتور فورًا لو فيه وجع شديد، أو النظر قل، أو خوف من النور.',{k:'front',red:1},''],
 ['kc','القرنية المخروطية','القرنية بتضعف وتتمط لقدام على شكل مخروط بدل ما تبقى مدوّرة، فالنظر يبقى مغبّش ومزدوج والنضارة بتتغير كتير. غالبًا بتبدأ في الشباب.<br>• متدعكش عينك أبدًا، ده بيزوّد المشكلة.<br>• فيه علاج بيقوّي القرنية (cross-linking) عشان يوقف الزيادة، وعدسات لاصقة خاصة بتحسّن النظر.<br>• المتابعة المنتظمة بالأشعة على القرنية مهمة.',{k:'side',kc:1},'kc'],
 ['flo','العوائم (الذباب الطاير)','الجل اللي جوه العين بيتغير مع السن ويبقى فيه خيوط ونقط بتعمل ضل على الشبكية، فتشوف حاجات بتتحرك لما تحرّك عينك. أغلبها مش خطير.<br>• لازم كشف بتوسيع الحدقة لو ظهرت فجأة أو كتير.<br>• <b>روح للدكتور في نفس اليوم</b> لو معاها ومضات نور أو ستارة على جزء من النظر.',{k:'side'},'floaters'],
 ['rd','انفصال الشبكية','الشبكية بتتفصل عن جدار العين من جوه، وده <b>طوارئ</b> لأن النظر ممكن يضيع لو اتأخر العلاج. العلامات: عوائم كتير فجأة، ومضات نور، وستارة أو ضل بيغطي جزء من النظر وبيكبر.<br>• روح لدكتور عيون فورًا، متستناش لبكرة.<br>• العلاج بالليزر أو الجراحة حسب الحالة.',{k:'side',rd:1},'curtain'],
 ['catop','عملية المياه البيضا','الدكتور بيشيل العدسة المعتمة من فتحة صغيرة جدًا ويحط مكانها عدسة صناعية شفافة جوه نفس الكيس. العملية غالبًا بمخدر موضعي وبتاخد وقت قصير.<br>• القطرات بعد العملية بمواعيدها بالظبط.<br>• متدعكش عينك، والبس الواقي بالليل زي ما الدكتور قال.<br>• ارجع فورًا لو فيه وجع شديد أو احمرار بيزيد أو النظر بيقل.',{k:'side',iol:1,ns:1},''],
 ['inj','الحقن جوه العين','دوا بيتحط جوه العين بإبرة رفيعة جدًا، لأمراض زي ضمور الماكيولا الرطب ومياه على الشبكية من السكر. العين بتتخدّر بقطرة وبتتعقّم قبلها، والحقنة نفسها ثواني.<br>• عادي يبقى فيه إحساس رملة أو بقعة حمرا صغيرة على البياض.<br>• ارجع فورًا لو فيه وجع بيزيد، أو احمرار شديد، أو النظر بيقل في الأيام اللي بعدها.<br>• غالبًا محتاج أكتر من حقنة على مواعيد، فالالتزام مهم.',{k:'side',inj:1,ns:1},''],
 ['drops','إزاي تحط القطرة صح','<br>• اغسل إيدك، ورجّ القطرة لو مكتوب عليها كده.<br>• ميّل راسك لورا وبص لفوق.<br>• شد الجفن التحتاني لتحت يعمل جيب صغير، ونقّط نقطة واحدة فيه من غير ما البزبوز يلمس عينك.<br>• غمّض عينك (من غير ما تعصرها) واضغط بصباعك على الركن الداخلي جنب المناخير دقيقة أو اتنين.<br>• لو عندك أكتر من قطرة، استنى 5 دقايق على الأقل بين كل واحدة والتانية.',{k:'front',pull:1,drop:1,ns:1},''],
 ['lid','الكمادات وتنظيف الجفون','تنفع في التهاب حافة الجفن (blepharitis) والكيس الدهني (chalazion)، لأنها بتلين الدهون اللي سادّة الغدد.<br>• فوطة دافية (مش سخنة) على العين المغمّضة 5–10 دقايق، مرتين في اليوم.<br>• بعدها دلّك حافة الجفن بالراحة.<br>• نضّف حافة الرموش بقطنة أو شاش وشامبو أطفال مخفف أو منظف جفون.<br>• ده علاج طويل، فكمّل عليه حتى لو اتحسنت.',{k:'warm',ns:1},''],
 ['ptc','رقعة العين للطفل','الرقعة بتتلزق على العين <b>السليمة</b> عشان المخ يضطر يستعمل العين الكسولة ويقوّيها.<br>• التزم بعدد الساعات اللي الدكتور قالها بالظبط.<br>• الرقعة اللي بتتلزق على الجلد أحسن من اللي على النضارة، عشان الطفل ما يبصش من جنبها.<br>• خلي وقت الرقعة وقت لعب قريب، زي رسم أو تلوين أو بازل.<br>• لو الجلد اتهيّج غيّر مكان اللزق شوية، ولو فيه مشكلة كلّم الدكتور قبل ما توقف.',{k:'patch',ns:1},'']
);
