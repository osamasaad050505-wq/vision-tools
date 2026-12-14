'use strict';
/* ================= v1.5 REFERENCE-BASED TOOLS ================= */
const SRC={
  ppp:{n:'AAO Pediatric Eye Evaluations PPP (2022)',d:'الأكاديمية الأمريكية لطب العيون، اعتماد 9 سبتمبر 2022. النسخة اللي عندك بتاريخ 02.05.26.'},
  parks:{n:'Parks MM. Atlas of Strabismus Surgery (1983)',d:'عن طريق جداول موقع Eyedocs (Strabismus Surgical Planning Tables).'},
  erss:{n:'Randleman JB et al. Am J Ophthalmol 2008;145:813-8',d:'Validation of the Ectasia Risk Score System (Table 1).'},
  pta:{n:'Santhiago MR et al. Am J Ophthalmol 2014;158:87-95',d:'Percent Tissue Altered، ومعاه صفحة EyeWiki: Calculation for LASIK Ablation.'},
  sch:{n:'Friedenwald 1955 conversion table — GIMA Schiotz tonometer manual (gimaitaly.com, ref. 31222)',d:'جدول 1955 (Friedenwald, Kronfeld, Ballantine, Trotter)، القراية 0–20 والأوزان 5.5/7.5/10/15 g. القيم من 3 لـ 10 متطابقة مع Cordero I. Community Eye Health 2014;27(87):57.'}
};
const srcLine=(...k)=>`<p class="note"><b>المرجع:</b> ${k.map(x=>`<span class="en">${SRC[x].n}</span>`).join(' · ')}. <a href="#src">كل المراجع</a></p>`;
const tbl=(head,rows,hi)=>`<table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map((r,i)=>`<tr${hi===i?' style="background:color-mix(in srgb,var(--blue) 14%,transparent)"':''}>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

/* ---------- strabismus surgery dosing (Parks 1983) ---------- */
const PARKS={
  et:[['BMR recession','Bilateral MR recession',[3,4,5,6,7]],['BLR resection','Bilateral LR resection',[4,5,6,7,null]],['R&R','MR recession + LR resection (عين واحدة)',[[3,5],[4,6],[5,7],[6,8],null]]],
  xt:[['BLR recession','Bilateral LR recession',[5,6,7,8,9]],['BMR resection','Bilateral MR resection',[3,4,5,null,null]],['R&R','LR recession + MR resection (عين واحدة)',[[5,3],[6,4],[7,5],[8,6],null]]]
};
const BANDS=['15–20','21–30','31–40','41–50','51–60'];
const band=pd=>pd<15||pd>60?-1:pd<=20?0:pd<=30?1:pd<=40?2:pd<=50?3:4;
function strabTool(el){
  const st=ls.get('stq',{t:'et',pd:30});
  el.innerHTML=`<div class="pad"><div class="form"><label>نوع الحول<select id="tp"><option value="et">Esotropia</option><option value="xt">Exotropia</option></select></label><label>الانحراف (PD)<input id="pd" type="number" inputmode="decimal" value="${st.pd}"></label></div><div class="res" id="rs"></div><div id="tb"></div>
  <p class="note">جداول استرشادية بس. الكمية الفعلية بتعتمد على المريض والجرّاح وطريقة القياس والخياطة، والطريقة الوحيدة لنتايج ثابتة إن الجرّاح يراجع نتايجه باستمرار. المصدر ما حددش القياس من الـ insertion ولا من الـ limbus. الجدول بيبدأ من 15 PD.</p>${srcLine('parks')}</div>`;
  $('#tp').value=st.t;
  const go=()=>{const t=$('#tp').value,pd=parseFloat($('#pd').value),b=isNaN(pd)?-1:band(pd);ls.set('stq',{t,pd:$('#pd').value});
    const R=PARKS[t],fmt=(k,v)=>v==null?'—':Array.isArray(v)?(k==='R&R'?(t==='et'?`MR ${v[0]} + LR ${v[1]} mm`:`LR ${v[0]} + MR ${v[1]} mm`):''):v+' mm';
    if(b<0){$('#rs').innerHTML=`<div><span>النتيجة</span><b style="font-size:20px">خارج الجدول</b><span>الجدول من 15 لـ 60 PD بس</span></div>`;snap=null}
    else{$('#rs').innerHTML=R.map(([k,n,v])=>`<div><span class="en" style="text-align:right">${n}</span><b>${v[b]==null?'مش في الجدول':fmt(k,v[b])}</b></div>`).join('');
      snap=()=>`${t==='et'?'ET':'XT'} ${pd} PD (band ${BANDS[b]}): `+R.map(([k,,v])=>`${k} ${v[b]==null?'n/a':fmt(k,v[b])}`).join(' · ')+' [Parks 1983]'}
    $('#tb').innerHTML=tbl(['PD',...R.map(r=>r[0])],BANDS.map((bd,i)=>[bd,...R.map(([k,,v])=>v[i]==null?'—':Array.isArray(v[i])?v[i].join(' + '):v[i])]),b)};
  el.oninput=go;el.onchange=go;go();
}

/* ---------- ERSS + PTA + RSB ---------- */
function ectTool(el){
  const st=ls.get('ect',{topo:0,cct:540,ft:110,ad:80,age:28,mrse:-5});
  el.innerHTML=`<div class="pad"><div class="form">
  <label>الطوبوغرافيا<select id="topo"><option value="0">Normal / symmetric bowtie (0)</option><option value="1">Asymmetric bowtie (1)</option><option value="3">Inferior steepening / SRAX (3)</option><option value="4">Abnormal: FFKC / KC / PMD (4)</option></select></label>
  <label>CCT قبل العملية (µm)<input id="cct" type="number" inputmode="decimal" value="${st.cct}"></label>
  <label>سُمك الـ flap (µm)<input id="ft" type="number" inputmode="decimal" value="${st.ft}"></label>
  <label>عمق الـ ablation (µm)<input id="ad" type="number" inputmode="decimal" value="${st.ad}"></label>
  <label>السن (سنة)<input id="age" type="number" inputmode="decimal" value="${st.age}"></label>
  <label>MRSE (D)<input id="mrse" type="number" step="any" inputmode="decimal" value="${st.mrse}"></label></div>
  <div class="res" id="rs"></div><div id="tb"></div>
  <p class="note">RSB = CCT − flap − ablation. PTA = (flap + ablation) ÷ CCT. ERSS من 0 لـ 2 خطر قليل، 3 متوسط، 4 أو أكتر عالي. PTA ‏40% أو أكتر ارتبط بالـ ectasia حتى مع طوبوغرافيا طبيعية. ولا رقم منهم لوحده بيضمن الأمان، والتقييم الكامل (tomography والبيوميكانيكس) للجرّاح.</p>${srcLine('erss','pta')}</div>`;
  $('#topo').value=st.topo;
  const go=()=>{const v={};['topo','cct','ft','ad','age','mrse'].forEach(k=>v[k]=parseFloat($('#'+k).value));ls.set('ect',v);
    const rsb=v.cct-v.ft-v.ad,pta=(v.ft+v.ad)/v.cct*100,my=-v.mrse,notes=[];
    const pR=rsb<240?4:rsb<260?3:rsb<280?2:rsb<300?1:0;
    let pA=v.age>=30?0:v.age>=26?1:v.age>=22?2:3;if(v.age<18)notes.push('السن أقل من 18: برا نطاق جدول ERSS');
    let pC=v.cct>510?0:v.cct>=481?2:v.cct>=451?3:4;if(v.cct>450&&v.cct<451)pC=4;
    let pM=my<=8?0:my<=10?1:my<=12?2:my<=14?3:4;if(v.mrse>0)notes.push('الـ ERSS اتعمل لقصر النظر؛ الـ hyperopia بتاخد 0 هنا');
    const tot=v.topo+pR+pA+pC+pM,cat=tot<=2?['خطر قليل (low)','var(--green)']:tot===3?['خطر متوسط (moderate)','var(--amber)']:['خطر عالي (high)','var(--red)'];
    const ok=[v.cct,v.ft,v.ad,v.age,v.mrse].every(x=>isFinite(x))&&v.cct>0;
    if(!ok){$('#rs').innerHTML='';snap=null;return}
    $('#rs').innerHTML=`<div><span>ERSS</span><b style="color:${cat[1]}">${tot}</b><span>${cat[0]}</span></div><div><span>PTA</span><b style="color:${pta>=40?'var(--red)':'inherit'}">${pta.toFixed(1)}%</b><span>${pta>=40?'40% أو أكتر: عامل خطر':'أقل من 40%'}</span></div><div><span>RSB</span><b>${rsb.toFixed(0)} µm</b></div>${notes.length?`<div><span>ملاحظة</span><b style="font-size:15px;font-family:inherit">${notes.join('<br>')}</b></div>`:''}`;
    $('#tb').innerHTML=tbl(['العامل','القيمة','نقط'],[['Topography','—',v.topo],['RSB',rsb.toFixed(0)+' µm',pR],['Age',v.age,pA],['CCT',v.cct+' µm',pC],['MRSE',v.mrse+' D',pM],['<b>المجموع</b>','','<b>'+tot+'</b>']]);
    snap=()=>`ERSS ${tot} (${['low','low','low','moderate'][tot]||'high'}) · PTA ${pta.toFixed(1)}% · RSB ${rsb.toFixed(0)} µm`};
  el.oninput=go;el.onchange=go;go();
}

/* ---------- Pediatric glasses (PPP Table 2) ---------- */
const PRX={ages:['أقل من سنة','1 لأقل من 2','2 لأقل من 3','3 لأقل من 4'],
  iso:[['Myopia',[5,4,3,2.5]],['Hyperopia (no manifest deviation)',[5,5,4.5,3.5]],['Hyperopia with esotropia',[1.5,1,1,1]],['Astigmatism',[3,2.5,2,1.5]]],
  ani:[['Myopia',[4,3,3,2.5]],['Hyperopia',[2.5,2,1.5,1.5]],['Astigmatism',[2.5,2,2,1.5]]]};
function pedRxTool(el){
  const st=ls.get('prx',{a:2,rs:2,rc:0,ls:2,lc:0,et:false});
  el.innerHTML=`<div class="pad"><div class="form"><label>سن الطفل<select id="ag">${PRX.ages.map((a,i)=>`<option value="${i}">${a} سنة</option>`).join('')}</select></label>
  <label>OD sphere<input id="rsph" type="number" step="0.25" inputmode="decimal" value="${st.rs}"></label><label>OD cyl (أي إشارة)<input id="rcyl" type="number" step="0.25" inputmode="decimal" value="${st.rc}"></label>
  <label>OS sphere<input id="lsph" type="number" step="0.25" inputmode="decimal" value="${st.ls}"></label><label>OS cyl (أي إشارة)<input id="lcyl" type="number" step="0.25" inputmode="decimal" value="${st.lc}"></label>
  <label style="display:flex;gap:8px;align-items:center;flex-direction:row"><input id="et" type="checkbox" style="width:22px;height:22px;min-height:0"${st.et?' checked':''}>فيه esotropia</label></div>
  <div class="res" id="rs"></div><div id="tb"></div>
  <p class="note">الأرقام بالـ cycloplegic refraction. في الـ isoametropia الأداة بتشوف لو العينين الاتنين وصلوا للحد. في الـ anisometropia الرقم هو الفرق بين العينين، والحد بيبقى أقل لو فيه حول أو amblyopia. الأرقام إجماع خبراء ومش مبنية على دراسات، فتتظبط حسب كل طفل. الأصغر سنًا ممكن يحتاجوا متابعة كل 3–6 شهور. أطفال الـ CVI والـ Down syndrome واللي على علاج صرع ممكن يحتاجوا نضارة لـ hyperopia أقل من الجدول. ومفيش أرقام في الجدول بعد 4 سنين.</p>${srcLine('ppp')}</div>`;
  $('#ag').value=st.a;
  const go=()=>{const a=+$('#ag').value,n=k=>parseFloat($('#'+k).value)||0,rs=n('rsph'),ls_=n('lsph'),rc=Math.abs(n('rcyl')),lc=Math.abs(n('lcyl')),et=$('#et').checked;
    ls.set('prx',{a,rs,rc:n('rcyl'),ls:ls_,lc:n('lcyl'),et});
    const T2=(arr,i)=>arr[i][1][a],hits=[];
    if(rs<0&&ls_<0&&Math.min(-rs,-ls_)>=T2(PRX.iso,0))hits.push(`Isometropic myopia ≥ ${T2(PRX.iso,0)} D`);
    if(rs>0&&ls_>0){const h=Math.min(rs,ls_);if(et&&h>=T2(PRX.iso,2))hits.push(`Hyperopia with esotropia ≥ ${T2(PRX.iso,2)} D`);else if(!et&&h>=T2(PRX.iso,1))hits.push(`Isometropic hyperopia ≥ ${T2(PRX.iso,1)} D`)}
    if(Math.min(rc,lc)>=T2(PRX.iso,3))hits.push(`Astigmatism ≥ ${T2(PRX.iso,3)} D`);
    const dS=Math.abs(rs-ls_),dC=Math.abs(rc-lc);
    const mx=Math.max(rs,ls_),mn=Math.min(rs,ls_);
    if(mx<=0&&mn<0){if(dS>=T2(PRX.ani,0))hits.push(`Anisometropia (myopic) ≥ ${T2(PRX.ani,0)} D`)}
    else if(mx>0&&dS>=T2(PRX.ani,1))hits.push(`Anisometropia (hyperopic${mn<0?', antimetropia':''}) ≥ ${T2(PRX.ani,1)} D`);
    if(dC>=T2(PRX.ani,2))hits.push(`Anisometropic astigmatism ≥ ${T2(PRX.ani,2)} D`);
    $('#rs').innerHTML=`<div><span>حسب الجدول</span><b style="font-size:20px;color:${hits.length?'var(--red)':'var(--green)'}">${hits.length?'النضارة مستحقة':'تحت حدود الجدول'}</b><span class="en">${hits.join('<br>')||'—'}</span></div><div><span>الفرق بين العينين</span><b>${dS.toFixed(2)} D</b><span>sphere · cyl ${dC.toFixed(2)} D</span></div>`;
    $('#tb').innerHTML=tbl(['Condition (D)',...PRX.ages],[['<b>Isoametropia</b>','','','',''],...PRX.iso.map(([k,v])=>[k,...v.map(x=>x.toFixed(2))]),['<b>Anisometropia</b>','','','',''],...PRX.ani.map(([k,v])=>[k,...v.map(x=>x.toFixed(2))])]);
    snap=()=>`Peds Rx (age ${['<1','1–2','2–3','3–4'][a]} y): ${hits.join('; ')||'below PPP thresholds'} [AAO PPP 2022 Table 2]`};
  el.oninput=go;el.onchange=go;go();
}

/* ---------- Schiotz: Friedenwald 1955 table (GIMA manual), scale 0-20 step 0.5, 4 weights ---------- */
const SCHZ={0:[41.5,59.1,81.7,127.5],0.5:[37.8,54.2,75.1,117.9],1:[34.5,49.8,69.3,109.3],1.5:[31.6,45.8,64.0,101.4],2:[29.0,42.5,59.1,94.3],2.5:[26.6,38.3,54.7,88.0],3:[24.4,35.8,50.6,81.8],3.5:[22.4,33.0,46.9,76.2],4:[20.6,30.4,43.4,71.0],4.5:[18.9,28.0,40.2,66.2],5:[17.3,25.8,37.2,61.8],5.5:[15.9,23.8,34.4,57.6],6:[14.6,21.9,31.8,53.6],6.5:[13.4,20.1,29.4,49.9],7:[12.2,18.5,27.2,46.5],7.5:[11.2,17.0,25.1,43.2],8:[10.2,15.6,23.1,40.2],8.5:[9.4,14.3,21.3,38.1],9:[8.5,13.1,19.6,34.6],9.5:[7.8,12.0,18.0,32.0],10:[7.1,10.9,16.5,29.6],10.5:[6.5,10.0,15.1,27.4],11:[5.9,9.0,13.8,25.3],11.5:[5.3,8.3,12.6,23.3],12:[4.9,7.5,11.5,21.4],12.5:[4.4,6.8,10.5,19.7],13:[4.0,6.2,9.5,18.1],13.5:[null,5.6,8.6,16.5],14:[null,5.0,7.8,15.1],14.5:[null,4.5,7.1,13.7],15:[null,4.0,6.4,12.6],15.5:[null,null,5.8,11.4],16:[null,null,5.2,10.4],16.5:[null,null,4.7,9.4],17:[null,null,4.2,8.5],17.5:[null,null,null,7.7],18:[null,null,null,6.9],18.5:[null,null,null,6.2],19:[null,null,null,5.6],19.5:[null,null,null,4.9],20:[null,null,null,4.5]};
const SCHW=['5.5','7.5','10','15'];
function schTool(el){
  const st=ls.get('schz',{w:0,r:5});
  el.innerHTML=`<div class="pad"><div class="form"><label>الوزن<select id="w">${SCHW.map((g,i)=>`<option value="${i}">${g} g</option>`).join('')}</select></label><label>قراءة المؤشر (scale)<input id="r" type="number" step="0.5" min="0" max="20" inputmode="decimal" value="${st.r}"></label></div><div class="res" id="rs"></div><div id="tb"></div>
  <p class="note">الجدول: Friedenwald 1955 (المعتمد، ومنقول من دليل جهاز GIMA)، القراية من 0 لـ 20 كل نص درجة. القراية الأعلى معناها ضغط أقل. لو القراية أقل من 3، الأدق تزوّد الوزن وتقيس تاني. الخانات الفاضية في الجدول معناها إن الوزن ده مش مناسب للقراية دي. الجدول بيفترض scleral rigidity متوسطة، فالنتيجة ممكن تطلع أقل من الحقيقة في الـ high myopia وبعد جراحات الشبكية أو الـ miotics، وأعلى في الـ high hyperopia. الـ Goldmann أدق.</p>${srcLine('sch')}</div>`;
  $('#w').value=st.w>3?0:st.w;
  const keys=Object.keys(SCHZ);
  const go=()=>{const w=+$('#w').value,r=parseFloat($('#r').value);ls.set('schz',{w,r});
    const k=keys.find(x=>+x===r),row=k!=null?SCHZ[k]:null,v=row?row[w]:null;
    $('#rs').innerHTML=v!=null?`<div><span>IOP</span><b>${v} mmHg</b><span>${SCHW[w]} g · scale ${r}</span></div>`
      :`<div><span>IOP</span><b style="font-size:20px">برة الجدول</b><span>${row?'الوزن ده مالوش قيمة عند القراية دي، جرّب وزن أتقل':'القراية لازم تكون من 0 لـ 20 كل نص درجة'}</span></div>`;
    snap=v!=null?()=>`Schiotz ${r} / ${SCHW[w]} g = ${v} mmHg (Friedenwald 1955)`:null;
    $('#tb').innerHTML=tbl(['Scale',...SCHW.map(g=>g+' g')],keys.map(x=>[x,...SCHZ[x].map(y=>y==null?'–':y)]),row?keys.indexOf(k):-1)};
  el.oninput=go;el.onchange=go;go();
}

/* ---------- Screening & referral (PPP Table 1) ---------- */
const SCRA=['حديث الولادة – 6 شهور','6–12 شهر','1–3 سنين','3–4 سنين','4–5 سنين','كل سنة لسنتين بعد 5 سنين'];
const SCRT=[['Red reflex test','غايب، أبيض، باهت، معتم، أو مش متماثل',[1,1,1,1,1,1]],['External inspection','عيب في التركيب (زي ptosis)',[1,1,1,1,1,1]],['Pupillary exam','شكل غير منتظم، حجم مختلف، أو استجابة ضعيفة أو مختلفة للنور',[1,1,1,1,1,1]],
 ['Fix and follow','مش بيثبّت ويتابع',[2,1,1,0,0,0]],['Corneal light reflection','مش متماثل أو مزاح',[2,1,1,1,1,1]],['Instrument-based screening','مش عادي معايير الجهاز',[0,3,1,1,1,1]],['Cover test','حركة تثبيت في العين المكشوفة',[0,0,0,1,1,1]],
 ['Distance VA (monocular)','أسوأ من 20/50 في أي عين، أو فرق سطرين بين العينين',[0,0,0,1,1,1]],['Distance VA (monocular)','أسوأ من 20/40 في أي عين، أو فرق سطرين بين العينين',[0,0,0,0,1,1]]];
function scrTool(el){
  let a=ls.get('scra',3);
  el.innerHTML=`<div class="pad"><div class="form"><label>سن الطفل<select id="ag">${SCRA.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select></label></div><div id="ls"></div>
  <p class="note">توصيات بإجماع اللجنة. لو الفحص مش حاسم، يتعاد خلال 6 شهور. ولو فضل مش حاسم أو ماينفعش يتعاد، الطفل يتحوّل لكشف كامل. فحص الإبصار بالـ optotypes أفضل من الأجهزة لو الطفل بيتعاون، والرموز المفضلة LEA وHOTV وSloan.</p>${srcLine('ppp')}</div>`;
  $('#ag').value=a;
  const go=()=>{a=+$('#ag').value;ls.set('scra',a);const L=SCRT.filter(r=>r[2][a]);
    $('#ls').innerHTML=`<div style="display:grid;gap:8px;margin-top:14px">${L.map(([m,ref,v])=>`<div style="background:var(--card);border-radius:14px;padding:12px 14px"><b class="en" style="display:block;text-align:right">${m}</b><span style="color:var(--mute);font-size:14px">حوّل لو: ${ref}${v[a]===2?' (من عمر 3 شهور ولو متعاون)':v[a]===3?' (من عمر 6 شهور ولو متعاون)':''}</span></div>`).join('')}</div>`;
    snap=()=>`Screening for ${['0–6 m','6–12 m','1–3 y','3–4 y','4–5 y','>5 y'][a]}: `+L.map(r=>r[0]).join(', ')};
  $('#ag').onchange=go;go();
}

/* ---------- Instrument-based screening thresholds (PPP Table A3-1) ---------- */
function ibsTool(el){
  el.innerHTML=`<div class="pad"><p style="margin-top:0">الحدود اللي المفروض أجهزة الفحص (photoscreener / autorefractor) تكشفها كعوامل خطر للـ amblyopia:</p>
  ${tbl(['','أقل من 4 سنين','4 سنين أو أكتر'],[['Myopia','> 3.00 D','> 2.00 D'],['Hyperopia','> 4.00 D','> 4.00 D'],['Astigmatism','> 3.00 D','> 1.75 D'],['Anisometropia','> 1.25 D','> 1.25 D'],['Media opacity','> 0.1 mm','> 0.1 mm'],['Manifest strabismus','> 8 PD','> 8 PD']])}
  <p class="note">دي معايير AAPOS الموحدة (2021). حدود التحويل في كل جهاز بيحددها المُصنّع وممكن تختلف. الحساسية الأعلى بتزوّد التحويلات الزيادة، والعكس.</p>${srcLine('ppp')}</div>`;
}

/* ---------- Knowledge base (paraphrased, cited) ---------- */
const KB=[
 {t:'إمتى الطفل يلبس نضارة؟',k:'نضارة نظارة اطفال طفل glasses prescribe children refractive correction table 2 جدول حد',a:'جدول 2 في الـ PPP بيحدد أقل درجة تستاهل نضارة للأطفال من سن الولادة لحد 4 سنين، مقسّمة على isoametropia وanisometropia. مثال: myopia في العينين 3.00 D أو أكتر في سن 2 لـ 3 سنين، وhyperopia مع esotropia 1.00 D أو أكتر من سن سنة. افتح أداة «نضارة الأطفال» للجدول كامل.',s:'ppp',p:'Table 2 · P231/P248',go:'prx'},
 {t:'أطفال محتاجين نضارة لدرجات أقل من الجدول',k:'down syndrome cvi cerebral صرع epilepsy seizure hyperopia accommodation تكيف اقل',a:'أطفال الـ cerebral visual impairment والـ Down syndrome، والأطفال اللي بياخدوا علاج للصرع، ممكن يبقى التكيف عندهم ضعيف، فيحتاجوا تصحيح لدرجات hyperopia أقل من الطفل العادي.',s:'ppp',p:'P247'},
 {t:'متابعة الأطفال الصغيرين بعد النضارة',k:'متابعة follow up كل شهور progression صغير infant',a:'للأطفال الأصغر سنًا ممكن يكون مطلوب تقييم كل 3 لـ 6 شهور لمتابعة التغيّر. والأطفال عمومًا محتاجين يغيّروا النضارة أكتر من الكبار بسبب نمو العين.',s:'ppp',p:'P247–P248'},
 {t:'Anisometropia مع حول أو كسل',k:'anisometropia تفاوت حول كسل amblyopia strabismus threshold lower',a:'الأرقام في جدول الأنيسومتروبيا هي أقل فرق بين العينين يستدعي نضارة لو مفيش مشاكل تانية. لو الطفل عنده حول أو amblyopia، حد التصحيح لازم يبقى أقل.',s:'ppp',p:'Table 2 footnote'},
 {t:'إمتى أحوّل الطفل بعد الفحص المبدئي؟',k:'تحويل referral screening فحص مبدئي red reflex cover test vision 20/50 20/40 table 1',a:'جدول 1 بيحدد الفحوص حسب السن وإمتى نحوّل. أمثلة: red reflex والفحص الخارجي والحدقة في كل الأعمار. Cover test من 3 سنين. الإبصار أسوأ من 20/50 أو فرق سطرين بين العينين من 3 سنين، وأسوأ من 20/40 من 4 سنين. افتح أداة «فحص الأطفال حسب السن».',s:'ppp',p:'Table 1 · P230',go:'scr'},
 {t:'حدود أجهزة الـ photoscreening',k:'photoscreener photoscreening autorefraction جهاز instrument spot aapos',a:'معايير AAPOS: myopia أكتر من 3.00 D تحت 4 سنين و2.00 D من 4 سنين. hyperopia أكتر من 4.00 D. astigmatism أكتر من 3.00 D تحت 4 سنين و1.75 D من 4 سنين. anisometropia أكتر من 1.25 D. حول ظاهر أكتر من 8 PD، وعتامة أكبر من 0.1 مم.',s:'ppp',p:'Table A3-1 · P258',go:'ibs'},
 {t:'أنهي لوحة إبصار للأطفال؟',k:'optotype لوحة chart lea hotv sloan snellen allen lighthouse tumbling e اطفال',a:'الرموز المفضلة LEA symbols وHOTV للصغيرين، وSloan letters للأكبر، بتصميم ETDRS (logMAR). Snellen أقل في التفضيل لأن الحروف مش بنفس الصعوبة والمسافات مش قياسية. Allen figures والـ Lighthouse والـ Kindergarten chart مش متحقق منهم. والـ Tumbling E محتاج مهارة اتجاهات مش كل الأطفال عندهم.',s:'ppp',p:'P242–P243, P251'},
 {t:'رمز واحد ولا سطر كامل؟ (crowding)',k:'crowding رمز واحد single optotype bars amblyopia كسل سطر',a:'في الـ amblyopia، الرمز الواحد بيدّي إبصار أحسن من الحقيقة بسبب ظاهرة الـ crowding. الأدق سطر كامل (5 رموز). ولو لازم رمز واحد، يتحط حواليه crowding bars من فوق وتحت والجنبين.',s:'ppp',p:'P243'},
 {t:'مواصفات لوحة الإبصار القياسية',k:'تصميم لوحة chart design who spacing logmar 5 per line مسافة',a:'5 رموز في كل سطر، والمسافة بين الرموز قد عرض الرمز، والمسافة بين السطور قد ارتفاع السطر اللي تحت، والأحجام بتقل 0.1 logMAR كل سطر. ده اللي بيدّي شكل الهرم المقلوب.',s:'ppp',p:'Appendix 2 · P251'},
 {t:'Brückner test',k:'bruckner بروكنر red reflex انعكاس احمر crescent hyperopia myopia',a:'الأوضة تبقى ضلمة، والـ ophthalmoscope على 0، والنور على العينين مع بعض من 45 لـ 75 سم، وقبل توسيع الحدقة. الطبيعي انعكاس متماثل. الـ hyperopia الكبيرة بتظهر هلال أنور تحت، والـ myopia هلال أنور فوق. المهم التماثل مش اللون.',s:'ppp',p:'P241'},
 {t:'ترتيب الفحص عند الأطفال',k:'ترتيب الفحص order exam sensory stereo قبل cycloplegia dissociating',a:'الفحوص الحسية (زي الـ stereo) تتعمل قبل أي حاجة بتفصل العينين زي تغطية عين. وفحص اتجاه العينين يتعمل قبل القطرة الموسعة، لأن الانحراف ممكن يتغيّر بعدها.',s:'ppp',p:'P241–P242'},
 {t:'قطرات الـ cycloplegia حسب السن',k:'cycloplegic cyclopentolate atropine tropicamide cyclomydril قطرة موسعة توسيع سن',a:'جدول 4: من الولادة لـ 3 شهور Cyclomydril (cyclopentolate 0.2% + phenylephrine 1%). من 3 شهور لسنة cyclopentolate 0.5%. من سنة لـ 12 سنة cyclopentolate 1% أو atropine 1%. من 12 سنة tropicamide 1%. نقطتين بينهم 5 دقايق في الأغلب، والأتروبين مرتين في اليوم لمدة 3 أيام. الجرعة تتحدد حسب الوزن ولون القزحية.',s:'ppp',p:'Table 4 · P245'},
 {t:'أعراض جانبية للقطرة الموسعة',k:'اعراض جانبية side effects cyclopentolate delirium physostigmine punctal',a:'نادرًا: حساسية، حرارة، نشفان بُق، سرعة ضربات القلب، ترجيع، احمرار، نعاس، وتغيّر في السلوك. الضغط على فتحة الدمع بيقلّلها. لو الأعراض شديدة يتحوّل للطوارئ، وممكن يتدّي physostigmine.',s:'ppp',p:'P245'},
 {t:'الفحص من غير قطرة بيدّي myopia زيادة',k:'non cycloplegic بدون قطرة myopia زيادة 0.65',a:'دراسة على أطفال المدارس لقت إن الفحص من غير cycloplegia بيدّي في المتوسط 0.65 D قصر نظر أكتر من الفحص بالقطرة.',s:'ppp',p:'P245'},
 {t:'الحدقة: anisocoria وRAPD',k:'حدقة pupil anisocoria rapd horner adie امبليوبيا',a:'فرق أكتر من 1 مم بين الحدقتين ممكن يبقى مرضي (Horner، Adie، شلل العصب التالت). الـ RAPD الواضح (0.3 log أو أكتر) مش متوقع في الـ amblyopia، فلو موجود ندوّر على سبب في العصب أو الشبكية.',s:'ppp',p:'P244'},
 {t:'قياس الضغط عند الأطفال',k:'ضغط iop اطفال icare tono-pen glaucoma جلوكوما',a:'مش لازم لكل طفل لأن الجلوكوما نادرة، لكن يتقاس لو فيه جلوكوما أو خطر ليها. الـ iCare مش محتاج بنج موضعي بس ساعات بيدّي قراية أعلى. وسُمك القرنية بيأثّر على القراية.',s:'ppp',p:'P246–P247'},
 {t:'عمى الألوان',k:'عمى الوان color vision ishihara 8% ذكور',a:'حوالي 8% من الذكور وأقل من 1% من الإناث عندهم ضعف في تمييز الألوان. الفحص مش روتيني، لكن مفيد لو فيه أعراض أو تاريخ عائلي، ومفيد المدرّسين يعرفوا.',s:'ppp',p:'P246'},
 {t:'تقييم الـ fixation preference',k:'fixation preference تثبيت induced tropia 10 diopter',a:'في الحول، بنشوف العين غير المفضلة بتمسك التثبيت قد إيه: مش بتمسك، لحظة، كام ثانية، أو بتبدّل لوحدها. وفي الحول الصغير أو من غير حول ممكن نعمل induced tropia test ببريزم 10 لـ 20 PD. الاختبارات دي لوحدها مش دقيقة كفاية.',s:'ppp',p:'P242'},
 {t:'نسبة الكسل مع الحول والأنيسومتروبيا',k:'amblyopia كسل odds risk anisometropia strabismus نسبة',a:'احتمال الـ amblyopia بيزيد من 6.5 لـ 26 مرة مع الـ anisometropia، ومن 2.7 لـ 18 مرة مع الحول. والكسل مش شائع مع الـ intermittent exotropia.',s:'ppp',p:'P234'},
 {t:'Convergence وaccommodative insufficiency',k:'convergence insufficiency تقارب تكيف accommodative قراية',a:'في دراسة حديثة، الـ convergence insufficiency كانت في 2% لـ 6% من أطفال الصف الخامس والسادس، والـ accommodative insufficiency في 10%. قياس نقطة التقارب والتكيف مفيد للأطفال اللي عندهم مشاكل في القراية.',s:'ppp',p:'P246'},
 {t:'فحص الأطفال من 3 لـ 5 سنين',k:'uspstf screening 3 5 سنين فحص مرة',a:'الـ USPSTF بتوصي بفحص النظر مرة واحدة على الأقل لكل الأطفال من 3 لـ 5 سنين، عشان نكشف الـ amblyopia أو عوامل الخطر بتاعتها.',s:'ppp',p:'P229'},
 {t:'Randleman ERSS',k:'ectasia ليزك lasik erss randleman risk score تمدد قرنية',a:'نقط على 5 عوامل: الطوبوغرافيا، والـ RSB، والسن، والـ CCT، والـ MRSE. المجموع من 0 لـ 2 خطر قليل، 3 متوسط، و4 أو أكتر عالي. افتح أداة «خطر الـ Ectasia».',s:'erss',p:'Table 1',go:'ect'},
 {t:'PTA وRSB',k:'pta percent tissue altered rsb residual stromal bed 40% flap ablation',a:'PTA = (سُمك الـ flap + عمق الـ ablation) ÷ CCT. لو 40% أو أكتر، ده ارتبط بالـ ectasia حتى في عيون طوبوغرافيتها طبيعية. RSB = CCT − ablation − flap.',s:'pta',p:'2014',go:'ect'},
 {t:'جرعات عمليات الحول (Parks)',k:'حول جراحة عملية strabismus surgery recession resection parks mm جرعة esotropia exotropia et xt حول داخلي خارجي بريزم prism pd',a:'جداول استرشادية بالمللي حسب الانحراف (من 15 لـ 60 PD) لـ ET وXT. مثال: ET من 21 لـ 30 PD = BMR recession ‏4 مم. افتح أداة «جرعات الحول».',s:'parks',p:'Tables 1–6',go:'stq'},
 {t:'Schiøtz',k:'schiotz شوتز tonometer ضغط وزن scale',a:'قراءة المؤشر الأعلى معناها ضغط أقل. أوزان 5.5 و7.5 و10 جم. الجدول المتاح من 3 لـ 10. مثال: 5 بوزن 5.5 جم = 17.3 mmHg. لو القراءة صغيرة جدًا، زوّد الوزن.',s:'sch',p:'Table 1',go:'scz'}
];
const norm=s=>String(s).toLowerCase().replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ـ/g,'');
const toks=s=>norm(s).split(/[^\p{L}\p{N}.%/]+/u).filter(w=>w.length>1).map(w=>w.replace(/^(وال|بال|فال|لل|ال)(?=..)/,''));
const STOP=new Set(['هو','هي','ايه','اي','ازاي','امتي','ليه','في','من','علي','عن','مع','لو','هل','ده','دي','دا','اللي','الي','او','و','يا','كام','what','is','the','a','an','of','in','for','to','how','when','with','and','does','do']);
function kbSearch(q){const Q=[...new Set(toks(q))].filter(w=>!STOP.has(w));if(!Q.length)return[];
  const sc=KB.map(e=>{const H=toks(e.t+' '+e.k),B=toks(e.a);let s=0;Q.forEach(w=>{if(H.includes(w))s+=3;else if(B.includes(w))s+=1;else if(w.length>2&&H.some(h=>h.length>2&&(h.startsWith(w)||w.startsWith(h))))s+=1.5});return{e,s}}).filter(x=>x.s>=2).sort((a,b)=>b.s-a.s);
  return sc.filter(x=>x.s>=sc[0]?.s*.6).slice(0,3).map(x=>x.e)}
const kbCard=e=>`<div style="background:var(--card);border-radius:14px;padding:14px;margin-top:10px"><b style="display:block;font-size:17px">${e.t}</b><p style="margin:8px 0;line-height:1.7">${e.a}</p><span style="color:var(--mute);font-size:13px">المصدر: <span class="en">${SRC[e.s].n}</span> · ${e.p}</span>${e.go?` · <a href="#${e.go}">افتح الأداة</a>`:''}</div>`;
function kbTool(el){
  el.innerHTML=`<div class="pad"><p style="margin-top:0">اكتب سؤالك، والإجابة هتطلع من المراجع اللي ضفناها بس، ومعاها اسم المرجع ورقم الصفحة. لو ملقتش إجابة في المراجع، هقولك كده.</p>
  <div style="display:flex;gap:8px"><input id="q2" type="search" placeholder="مثلًا: طفل سنتين عنده myopia يلبس نضارة؟" style="flex:1"><button id="ask" class="on">اسأل</button></div><div id="ans"></div>
  <h3 style="font-size:17px;margin:22px 0 4px">المواضيع</h3><div id="all"></div></div>`;
  const run=()=>{const q=$('#q2').value.trim();if(!q){$('#ans').innerHTML='';return}const r=kbSearch(q);ls.set('kbq',q);
    $('#ans').innerHTML=r.length?r.map(kbCard).join(''):`<div style="background:var(--card);border-radius:14px;padding:14px;margin-top:10px"><b>ملقتش إجابة في المراجع اللي عندي.</b><p class="note" style="margin-top:6px">جرّب كلمات تانية (عربي أو إنجليزي). ولو الموضوع محتاج مرجع جديد، ابعته وأضيفه.</p></div>`;
    snap=r.length?()=>`Q: ${q} → ${r[0].t} [${SRC[r[0].s].n}, ${r[0].p}]`:null};
  $('#ask').onclick=run;$('#q2').onkeydown=e=>{if(e.key==='Enter')run()};
  $('#all').innerHTML=KB.map((e,i)=>`<button data-i="${i}" style="display:block;width:100%;text-align:start;margin-top:6px;min-height:48px">${e.t}</button>`).join('');
  el.querySelectorAll('#all [data-i]').forEach(b=>b.onclick=()=>{$('#ans').innerHTML=kbCard(KB[+b.dataset.i]);$('#ans').scrollIntoView({block:'nearest'})});
}
function srcTool(el){
  el.innerHTML=`<div class="pad"><p style="margin-top:0">المراجع اللي أرقام الأدوات والإجابات جاية منها. لما تضيف إصدار أحدث من أي مرجع في «المكتبة»، التطبيق بيسألك: تمسح القديم ولا تحتفظ بالاتنين.</p>
  ${Object.entries(SRC).map(([k,s])=>`<div style="background:var(--card);border-radius:14px;padding:12px 14px;margin-top:8px"><b class="en" style="display:block;text-align:right">${s.n}</b>${s.u?`<a href="${s.u}" target="_blank" rel="noopener" style="font-size:14px">الرابط الرسمي</a><br>`:''}<span style="color:var(--mute);font-size:14px">${s.d}</span></div>`).join('')}
  <p class="note">ملف AAO «Diagnose This» مش مستخدم كمصدر، لأنه حالات وأسئلة بصور مرضى ومن غير جداول.</p></div>`;
}
