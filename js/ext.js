'use strict';
/* ================= v1.4 EXTENSIONS ================= */
const RG=()=>ls.get('rg',{r:[255,0,0],g:[0,230,0]});
const rgb=a=>`rgb(${a[0]},${a[1]},${a[2]})`;
const onWin=(ev,f)=>{addEventListener(ev,f);CL.push(()=>removeEventListener(ev,f))};
let FLp=null;
const faceLM=()=>FLp||(FLp=(async()=>{const V='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0',m=await import(V+'/vision_bundle.mjs'),fs=await m.FilesetResolver.forVisionTasks(V+'/wasm'),o=d=>({baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',delegate:d},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});try{return await m.FaceLandmarker.createFromOptions(fs,o('GPU'))}catch(e){return await m.FaceLandmarker.createFromOptions(fs,o('CPU'))}})().catch(e=>{FLp=null;throw e}));
async function faceRun(v,facing,onR,msg){
  if(!await startLive(v,facing)){msg(LIVE_MSG);return false}
  msg('بيحمّل نموذج التعرّف على الوش (أول مرة بس، محتاج نت)…');let fl;
  try{fl=await faceLM()}catch(e){msg('مقدرتش أحمّل النموذج. اتأكد من النت وجرّب تاني.');return false}
  if(!stream)return false;msg('');let lt=-1;
  const loop=()=>{if(!stream)return;if(v.readyState>=2&&v.currentTime!==lt){lt=v.currentTime;try{onR(fl.detectForVideo(v,performance.now()),v.videoWidth,v.videoHeight)}catch(e){}}raf=requestAnimationFrame(loop)};loop();return true}
const P2=(l,a,b,W,H)=>Math.hypot((l[a].x-l[b].x)*W,(l[a].y-l[b].y)*H);
function faceDist(l,W,H){const f=Math.max(W,H)/2/Math.tan(32.5*RAD),ir=(P2(l,469,471,W,H)+P2(l,474,476,W,H))/2,pd=P2(l,468,473,W,H),dI=f*11.7/ir,dP=f*ls.get('ipd',63)/pd;return (dI<700?(dI+dP)/2:dP)/10*ls.get('camk',1)}
const fmtD=d=>d<100?d.toFixed(0)+' cm':(d/100).toFixed(2)+' m';
const camBox=(mirror=true)=>`<div class="chart" id="cbx" style="background:#000;flex-direction:column"><video id="vd" playsinline muted style="max-width:100%;max-height:58vh;${mirror?'transform:scaleX(-1)':''}"></video><p id="msg" style="color:#ccc;position:absolute;inset:auto 0 0 0;padding:12px 16px;margin:0;text-align:center"></p></div>`;
const msgTo=()=>m=>{const e=$('#msg');if(e)e.textContent=m};

function distTool(el){
  let d=null;const tgt=()=>+$('#tg').value||40;
  el.innerHTML=camBox()+`<div class="ctl"><button id="go" class="on">شغّل الكاميرا الأمامية</button><div class="lbl" id="lb"><b>—</b><span>المسافة من الشاشة</span></div></div>
  <div class="pad"><div class="form"><label>المسافة المطلوبة (سم)<input id="tg" type="number" inputmode="decimal" value="${S.near}"></label><label>المسافة الحقيقية دلوقتي، للمعايرة (سم)<input id="kn" type="number" inputmode="decimal" value="40"></label><label>PD المريض (mm)<input id="ipd" type="number" inputmode="decimal" value="${ls.get('ipd',63)}"></label></div>
  <div class="ctl" style="border:0;justify-content:flex-start;padding:10px 0 0"><button id="cb">عاير على المسافة دي</button><button id="cr">رجّع المعايرة</button></div>
  <p class="note">الكاميرا الأمامية بتحسب البُعد من حجم القزحية والمسافة بين البؤبؤين. للدقة: امسك الموبايل على مسافة معروفة بالمسطرة (40 سم مثلًا) ودوس «عاير» مرة واحدة. أدق حاجة لحد حوالي متر ونص.</p></div>`;
  $('#ipd').oninput=e=>ls.set('ipd',+e.target.value||63);
  $('#cb').onclick=()=>{if(!d){toast('شغّل الكاميرا الأول');return}ls.set('camk',ls.get('camk',1)*(+$('#kn').value||40)/d);d=null;toast('اتعايرت')};
  $('#cr').onclick=()=>{ls.set('camk',1);d=null;toast('رجعت للافتراضي')};
  $('#go').onclick=()=>faceRun($('#vd'),'user',(r,W,H)=>{const l=r.faceLandmarks&&r.faceLandmarks[0];if(!l){$('#lb span').textContent='مش شايف وش';return}const x=faceDist(l,W,H);d=d?d*.8+x*.2:x;const t=tgt(),ok=Math.abs(d-t)/t<.1;
    $('#lb').innerHTML=`<b style="color:${ok?'var(--green)':'var(--red)'}">${fmtD(d)}</b><span>${ok?'مضبوط':d<t?'بعّد شوية':'قرّب شوية'} · المطلوب ${t} cm</span>`;snap=()=>`Viewing distance ${fmtD(d)} (target ${t} cm)`},msgTo());
}

function headTool(el){
  let z=null,v={r:0,y:0,p:0};
  el.innerHTML=camBox()+`<div class="ctl"><button id="go" class="on">شغّل الكاميرا</button><button id="zr">صفّر (المريض باصص قدام)</button></div><div class="pad" style="padding-top:0"><div class="res" id="rs"></div><p class="note">ثبّت الموبايل قدام المريض على مستوى العين. الميل محسوب من خط العينين، واللف وحركة الدقن تقريبيين، فدوس «صفّر» والمريض باصص قدام مستقيم. الأرقام بالدرجات.</p></div>`;
  const show=()=>{const a=x=>Math.abs(x).toFixed(0)+'°';$('#rs').innerHTML=`<div><span>ميل الراس (head tilt)</span><b>${a(v.r)}</b><span>${Math.abs(v.r)<2?'مستقيم':v.r>0?'ناحية الكتف اليمين':'ناحية الكتف الشمال'}</span></div><div><span>لف الوش (face turn)</span><b>${a(v.y)}</b><span>${Math.abs(v.y)<2?'قدام':v.y<0?'لليمين':'للشمال'}</span></div><div><span>الدقن (chin)</span><b>${a(v.p)}</b><span>${Math.abs(v.p)<2?'مستقيم':v.p<0?'لفوق':'لتحت'}</span></div>`;
    snap=()=>`Head posture: tilt ${a(v.r)} ${v.r>0?'R':'L'}, turn ${a(v.y)} ${v.y<0?'R':'L'}, chin ${a(v.p)} ${v.p<0?'up':'down'}`};
  $('#zr').onclick=()=>{z=null;toast('اتصفّر')};
  $('#go').onclick=()=>faceRun($('#vd'),'user',(r,W,H)=>{const l=r.faceLandmarks&&r.faceLandmarks[0];if(!l)return;
    const roll=-Math.atan2((l[263].y-l[33].y)*H,(l[263].x-l[33].x)*W)/RAD,ed=P2(l,33,263,W,H),mx=(l[33].x+l[263].x)/2*W,my=(l[33].y+l[263].y)/2*H,rx=(l[1].x*W-mx)/ed,ry=(l[1].y*H-my)/ed;
    if(!z)z={rx,ry};const yw=Math.atan((rx-z.rx)/.44)/RAD,pt=Math.asin(Math.max(-1,Math.min(1,(ry-z.ry)/.44)))/RAD;
    v={r:v.r*.7+roll*.3,y:v.y*.7+yw*.3,p:v.p*.7+pt*.3};show()},msgTo());
  show();
}

function blinkTool(el){
  let n=0,closed=false,run=false,left=60;
  el.innerHTML=camBox()+`<div class="ctl"><button id="go" class="on">شغّل الكاميرا</button><button id="st">ابدأ دقيقة</button><div class="lbl" id="lb"><b>0</b><span>رمشة</span></div></div><div class="pad" style="padding-top:0"><div style="height:10px;border-radius:5px;background:var(--card);overflow:hidden"><div id="bar" style="height:100%;width:0;background:var(--blue)"></div></div><p class="note">المريض يبص للشاشة عادي ويتكلم أو يقرا. الطبيعي تقريبًا 12–20 رمشة في الدقيقة، وبيقل جدًا مع الشاشات وجفاف العين.</p></div>`;
  const tick=()=>{if(!run)return;left--;$('#st').textContent=left+' ث';if(left<=0){run=false;$('#st').textContent='ابدأ تاني';$('#lb').innerHTML=`<b>${n}</b><span>رمشة/دقيقة</span>`;snap=()=>`Blink rate ${n}/min`;beep()}else later(tick,1000)};
  $('#st').onclick=()=>{if(!stream){toast('شغّل الكاميرا الأول');return}n=0;left=60;run=true;$('#lb').innerHTML='<b>0</b><span>رمشة</span>';later(tick,1000)};
  $('#go').onclick=()=>faceRun($('#vd'),'user',r=>{const b=r.faceBlendshapes&&r.faceBlendshapes[0];if(!b)return;const g=k=>(b.categories.find(c=>c.categoryName===k)||{score:0}).score,s=Math.max(g('eyeBlinkLeft'),g('eyeBlinkRight'));
    $('#bar').style.width=(s*100).toFixed(0)+'%';if(!closed&&s>.5){closed=true;if(run){n++;$('#lb b').textContent=n}}else if(closed&&s<.3)closed=false},msgTo());
}

function g9Tool(el){
  const G9=[['ur','فوق يمين'],['u','فوق'],['ul','فوق شمال'],['r','يمين'],['c','قدام'],['l','شمال'],['dr','تحت يمين'],['d','تحت'],['dl','تحت شمال']];
  const im={};let i=0;
  el.innerHTML=`<div class="pad"><p style="margin-top:0">صوّر عين المريض في الـ 9 اتجاهات. الاتجاهات من ناحية المريض، والترتيب زي ما إنت شايفه قدامك (يمين المريض على شمالك).</p><div id="g" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;direction:ltr"></div>
  <div id="lvb" hidden style="margin-top:10px;background:#000;border-radius:12px;overflow:hidden"><video id="vd" playsinline muted style="display:block;width:100%;max-height:50vh;object-fit:contain"></video><div class="ctl" style="background:var(--bg)"><button id="cap" class="on"></button><button id="fl">بدّل الكاميرا</button></div></div>
  <div class="ctl" style="border:0;padding:12px 0 0"><button id="lv">تصوير لايف بالترتيب</button><button id="mk" class="on">اعمل لوحة الـ 9</button><button id="cl">مسح</button></div><div id="out"></div></div>`;
  let facing='environment';
  const grid=()=>{$('#g').innerHTML=G9.map(([k,n])=>`<label style="aspect-ratio:4/3;border-radius:10px;background:${im[k]?`#000 url(${im[k]}) center/cover`:'var(--card)'};display:flex;align-items:flex-end;justify-content:center;cursor:pointer;overflow:hidden"><span style="background:rgb(0 0 0/.55);color:#fff;font-size:12px;padding:2px 6px;border-radius:6px;margin:4px">${n}</span><input type="file" accept="image/*" capture="environment" data-k="${k}" hidden></label>`).join('');
    el.querySelectorAll('[data-k]').forEach(inp=>inp.onchange=e=>{const f=e.target.files[0];if(f){im[inp.dataset.k]=URL.createObjectURL(f);grid()}});
    const nx=G9.findIndex(x=>!im[x[0]]);i=nx<0?0:nx;const c=$('#cap');if(c)c.textContent=nx<0?'خلصت كل الاتجاهات':'صوّر: '+G9[i][1]};
  const torch=()=>{try{if(VS.gzFlash&&stream){const tr=stream.getVideoTracks()[0];tr.applyConstraints({advanced:[{torch:true}]}).catch(()=>{})}}catch(e){}};
  $('#lv').onclick=async()=>{$('#lvb').hidden=false;if(!await startLive($('#vd'),facing)){$('#lvb').hidden=true;toast(LIVE_MSG)}else torch()};
  $('#fl').onclick=()=>startLive($('#vd'),facing=facing==='user'?'environment':'user').then(torch);
  $('#cap').onclick=()=>{const v=$('#vd');if(!v.videoWidth)return;im[G9[i][0]]=frameOf(v);if(!VS.gzMute)beep(700,.06);grid();if(G9.every(x=>im[x[0]])){stopStream();$('#lvb').hidden=true}};
  $('#cl').onclick=()=>{G9.forEach(x=>delete im[x[0]]);$('#out').innerHTML='';grid()};
  $('#mk').onclick=async()=>{const cw=480,chh=360,c=document.createElement('canvas');c.width=cw*3;c.height=chh*3;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);
    for(let j=0;j<9;j++){const k=G9[j][0];if(!im[k])continue;const g=new Image();g.src=im[k];await g.decode().catch(()=>{});const s=Math.max(cw/g.width,chh/g.height),w=g.width*s,h=g.height*s;x.save();x.beginPath();x.rect((j%3)*cw,Math.floor(j/3)*chh,cw,chh);x.clip();x.drawImage(g,(j%3)*cw+(cw-w)/2,Math.floor(j/3)*chh+(chh-h)/2,w,h);x.restore()}
    x.strokeStyle='#fff';x.lineWidth=3;for(let j=1;j<3;j++){x.beginPath();x.moveTo(j*cw,0);x.lineTo(j*cw,c.height);x.moveTo(0,j*chh);x.lineTo(c.width,j*chh);x.stroke()}
    if(VS.gzDate){const t=new Date(),ds=t.toLocaleDateString('en-GB')+' '+t.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});x.font='bold 28px sans-serif';const tw=x.measureText(ds).width;x.fillStyle='rgba(0,0,0,.6)';x.fillRect(c.width-tw-30,c.height-50,tw+20,40);x.fillStyle='#fff';x.fillText(ds,c.width-tw-20,c.height-20)}
    const u=c.toDataURL('image/jpeg',.9);$('#out').innerHTML=`<img src="${u}" alt="لوحة 9 اتجاهات" style="width:100%;border-radius:12px;margin-top:12px"><div class="ctl" style="border:0">${STANDALONE?'<button id="dlg" class="on">نزّل الصورة</button>':'<span class="note">اضغط مطوّل على الصورة واحفظها</span>'}</div>`;
    if($('#dlg'))$('#dlg').onclick=()=>{const a=document.createElement('a');a.href=u;a.download=`nine-gaze-${new Date().toISOString().slice(0,10)}.jpg`;document.body.appendChild(a);a.click();a.remove()};snap=()=>'9-gaze photo montage made'};
  grid();
}

function torTool(el){
  let th=0,flip=ls.get('torf',1),tg=ls.get('tora',90),thShot=null,P=[],got=false;
  el.innerHTML=`<div class="chart" id="tc" style="background:#000;touch-action:none"><video id="vd" playsinline muted style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"></video><img id="im" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:none"><svg id="ov" style="position:absolute;inset:0;width:100%;height:100%"></svg></div>
  <div class="ctl"><button id="go" class="on">كاميرا + ميزان</button><button id="sh">صوّر</button>${fbtn('gal','من المعرض','image/*')}<label>المحور المطلوب<input id="tg" type="number" inputmode="decimal" value="${tg}" style="width:5em"></label></div>
  <div class="ctl"><div class="lbl" id="lb"><b>—</b><span>ميل الجهاز</span></div><button id="fl">الخط بيلف عكس؟</button></div>
  <p class="note pad">قبل العملية: امسك الموبايل بالطول والكاميرا الخلفية على عين المريض وهو قاعد. الخط الأخضر بيفضل أفقي مع الأرض والأصفر على المحور المطلوب، فتعلّم عليهم. بعد العملية: صوّر العين والموبايل مستقيم، والمس علامتين على علامات العدسة، وهيطلعلك المحور والفرق عن المطلوب. الزوايا من ناحية الفاحص (TABO).</p>`;
  const ov=$('#ov'),tc=$('#tc');
  const draw=()=>{const W=tc.clientWidth,H=tc.clientHeight,cx=W/2,cy=H/2,R=Math.hypot(W,H);
    if(thShot===null){ov.innerHTML=`<g transform="rotate(${-th} ${cx} ${cy})"><line x1="${cx-R}" x2="${cx+R}" y1="${cy}" y2="${cy}" stroke="#00e040" stroke-width="2"/><g transform="rotate(${-tg} ${cx} ${cy})"><line x1="${cx-R}" x2="${cx+R}" y1="${cy}" y2="${cy}" stroke="#ffb400" stroke-width="3" stroke-dasharray="14 8"/></g></g><circle cx="${cx}" cy="${cy}" r="6" fill="none" stroke="#fff"/>`;
      $('#lb').innerHTML=got?`<b>${th.toFixed(1)}°</b><span>ميل الجهاز · المحور ${tg}°</span>`:'<b>—</b><span>الميزان لسه ما اشتغلش</span>'}
    else{ov.innerHTML=P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="none" stroke="#ffb400" stroke-width="3"/>`).join('')+(P.length===2?`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[1][0]}" y2="${P[1][1]}" stroke="#ffb400" stroke-width="2"/>`:'');
      if(P.length===2){const a=-Math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0])/RAD,w=((a-thShot)%180+180)%180,df=((w-tg+90)%180+180)%180-90;
        $('#lb').innerHTML=`<b>${w.toFixed(0)}°</b><span>محور العدسة · الفرق ${df>0?'+':''}${df.toFixed(0)}° عن ${tg}°</span>`;snap=()=>`Toric IOL axis ${w.toFixed(0)}° (target ${tg}°, ${df>0?'+':''}${df.toFixed(0)}°)`}
      else $('#lb').innerHTML=`<b>${P.length}/2</b><span>المس علامتين على العدسة</span>`}};
  const motion=e=>{const g=e.accelerationIncludingGravity;if(!g||g.x==null)return;got=true;const s=Math.sign(g.y)||1;th=th*.8+(Math.atan2(-s*g.x,s*g.y)/RAD*flip)*.2};
  const loop=()=>{draw();raf=requestAnimationFrame(loop)};
  $('#go').onclick=async()=>{thShot=null;P=[];$('#im').style.display='none';
    try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission)await DeviceMotionEvent.requestPermission()}catch(e){}
    onWin('devicemotion',motion);later(()=>{if(!got)toast('حساس الحركة مش متاح هنا. جرّب نسخة الموبايل المستقلة.')},2000);
    if(!await startLive($('#vd'),'environment'))toast(LIVE_MSG);cancelAnimationFrame(raf);loop()};
  $('#sh').onclick=()=>{const v=$('#vd');if(!v.videoWidth){toast('شغّل الكاميرا الأول');return}const u=frameOf(v);thShot=got?th:0;stopStream();cancelAnimationFrame(raf);$('#im').src=u;$('#im').style.display='block';P=[];draw()};
  $('#gal').onchange=e=>{const f=e.target.files[0];if(!f)return;stopStream();cancelAnimationFrame(raf);$('#im').src=URL.createObjectURL(f);$('#im').style.display='block';thShot=0;P=[];draw();toast('صورة من المعرض: اتأكد إنها متصوّرة والموبايل مستقيم')};
  ov.onpointerdown=e=>{if(thShot===null)return;const r=ov.getBoundingClientRect();if(P.length>=2)P=[];P.push([e.clientX-r.left,e.clientY-r.top]);draw()};
  $('#tg').oninput=e=>{tg=((+e.target.value||0)%180+180)%180;ls.set('tora',tg);draw()};
  $('#fl').onclick=()=>{flip=-flip;ls.set('torf',flip);toast('اتعكس')};
  ro=new ResizeObserver(draw);ro.observe(tc);
}

function rgcTool(el){
  const c=RG();
  el.innerHTML=`<div class="chart" id="rc" style="background:#000;gap:8%"><div id="rq" style="width:30%;aspect-ratio:1;border-radius:12px"></div><div id="gq" style="width:30%;aspect-ratio:1;border-radius:12px"></div></div>
  <div class="pad"><div class="form"><label>الأحمر: قوة<input id="r0" type="range" min="80" max="255" value="${c.r[0]}"></label><label>الأحمر: ميل للأصفر<input id="r1" type="range" min="0" max="90" value="${c.r[1]}"></label><label>الأخضر: قوة<input id="g1" type="range" min="80" max="255" value="${c.g[1]}"></label><label>الأخضر: ميل للأزرق<input id="g2" type="range" min="0" max="140" value="${c.g[2]}"></label></div>
  <div class="ctl" style="border:0;justify-content:flex-start;padding:12px 0 0"><button id="sv2" class="on">حفظ</button><button id="df">الافتراضي</button></div>
  <p class="note">البس النضارة (الأحمر على العين اليمين). غمّض الشمال: المربع الأخضر لازم يختفي تقريبًا، ولو لسه باين قلّل قوة الأخضر أو زوّد ميله للأزرق. غمّض اليمين: المربع الأحمر لازم يختفي، ولو باين قلّل قوة الأحمر. الألوان دي هتتستخدم في Worth 4 dot والـ stereo والـ Schober.</p></div>`;
  const get=()=>({r:[+$('#r0').value,+$('#r1').value,0],g:[0,+$('#g1').value,+$('#g2').value]});
  const draw=()=>{const v=get();$('#rq').style.background=rgb(v.r);$('#gq').style.background=rgb(v.g)};
  el.querySelectorAll('input[type=range]').forEach(i=>i.oninput=draw);draw();
  $('#sv2').onclick=()=>{ls.set('rg',get());toast('اتحفظت الألوان')};
  $('#df').onclick=()=>{ls.set('rg',{r:[255,0,0],g:[0,230,0]});route()};
}

function schoberTool(el){
  let d=ls.get('schd',1);
  el.innerHTML=`<div class="chart" id="sc" style="background:#000"></div><div class="ctl"><label>المسافة (م)<input id="sd" type="number" inputmode="decimal" step=".25" value="${d}" style="width:5em"></label></div><p class="note pad">مع نضارة أحمر/أخضر (الأحمر على اليمين). العين اليمين شايفة الصليب الأحمر والشمال شايفة الدواير الخضرا. لو الصليب في نص الدواير = مفيش انحراف ظاهر. مكان الصليب بالنسبة للدواير بيدّي اتجاه وحجم الانحراف تقريبًا: الدواير على 2 و4 و6 بريزم على المسافة اللي اخترتها.</p>`;
  const draw=()=>{const c=$('#sc'),W=c.clientWidth,H=c.clientHeight,u=d*10*S.pxmm,cx=W/2,cy=H/2,k=RG();
    c.innerHTML=`<svg width="${W}" height="${H}">${[2,4,6].map(p=>`<circle cx="${cx}" cy="${cy}" r="${p*u}" fill="none" stroke="${rgb(k.g)}" stroke-width="${Math.max(3,u*.35)}"/>`).join('')}<path d="M${cx-u*1.2} ${cy}H${cx+u*1.2}M${cx} ${cy-u*1.2}V${cy+u*1.2}" stroke="${rgb(k.r)}" stroke-width="${Math.max(3,u*.35)}"/></svg>`};
  $('#sd').oninput=e=>{d=+e.target.value||1;ls.set('schd',d);draw()};
  ro=new ResizeObserver(draw);ro.observe($('#sc'));
}

function casTool(el){
  const Q=['ألم ورا العين أو ضغط من غير حركة','ألم مع حركة العين لفوق أو للجناب أو لتحت','احمرار الجفن','احمرار الملتحمة المنتشر','تورّم الجفن','Chemosis (تورّم الملتحمة)','تورّم الـ caruncle أو الـ plica'];
  el.innerHTML=`<div class="pad"><p style="margin-top:0"><b>Clinical Activity Score</b> (7 نقط، أول زيارة). كل علامة موجودة = نقطة.</p><div id="q" style="display:grid;gap:8px">${Q.map((q,i)=>`<label style="display:flex;gap:10px;align-items:center;background:var(--card);padding:10px 12px;border-radius:12px;min-height:44px"><input type="checkbox" data-i="${i}" style="width:22px;height:22px;min-height:0">${q}</label>`).join('')}</div><div class="res" id="rs"></div><p class="note">CAS من 3 فما فوق من 7 بيعتبر غالبًا مرحلة نشطة. ده مؤشر مساعد بس، والقرار للطبيب المعالج.</p></div>`;
  const go=()=>{const n=el.querySelectorAll('[data-i]:checked').length;$('#rs').innerHTML=`<div><span>CAS</span><b>${n} / 7</b></div><div><span>التقدير</span><b style="font-size:20px">${n>=3?'نشط (active)':'غير نشط'}</b></div>`;snap=()=>`TED CAS ${n}/7 (${n>=3?'active':'inactive'})`};
  el.onchange=go;go();
}

function eugTool(el){
  const F=[['don','اعتلال العصب البصري (DON)',2],['cor','تقرّح أو انهيار القرنية',2],['lid','انكماش الجفن ≥ 2 مم',1],['soft','التهاب الأنسجة الرخوة متوسط أو شديد',1],['exo','جحوظ ≥ 3 مم فوق الطبيعي',1],['dip','ازدواج رؤية متقطع أو مستمر',1],['mild','علامات خفيفة بس (انكماش جفن أقل من 2 مم، أنسجة خفيفة، جحوظ أقل من 3 مم، ازدواج عابر أو مفيش)',0]];
  el.innerHTML=`<div class="pad"><p style="margin-top:0"><b>EUGOGO severity</b>: اختار العلامات الموجودة.</p><div style="display:grid;gap:8px">${F.map(([k,t])=>`<label style="display:flex;gap:10px;align-items:center;background:var(--card);padding:10px 12px;border-radius:12px;min-height:44px"><input type="checkbox" data-k="${k}" style="width:22px;height:22px;min-height:0">${t}</label>`).join('')}</div><div class="res" id="rs"></div><p class="note">تصنيف تقريبي على أساس المعايير المعروفة لـ EUGOGO. القرار العلاجي للطبيب.</p></div>`;
  const go=()=>{const on=k=>el.querySelector(`[data-k="${k}"]`).checked,lv=F.reduce((m,[k,,w])=>on(k)?Math.max(m,w):m,-1),t=['خفيف (mild)','متوسط إلى شديد (moderate-to-severe)','مهدِّد للإبصار (sight-threatening)'][Math.max(0,lv)];
    $('#rs').innerHTML=`<div><span>الدرجة</span><b style="font-size:20px;color:${lv===2?'var(--red)':'inherit'}">${lv<0?'—':t}</b></div>`;snap=lv<0?null:()=>`EUGOGO: ${['mild','moderate-to-severe','sight-threatening'][lv]}`};
  el.onchange=go;go();
}

function parksTool(el){
  el.innerHTML=`<div class="pad"><p style="margin-top:0"><b>Parks 3-step</b> لتحديد العضلة الرأسية الضعيفة.</p><div class="form">
  <label>1) أنهي عين أعلى في النظر قدام؟<select id="s1"><option value="">—</option><option value="R">اليمين (R hyper)</option><option value="L">الشمال (L hyper)</option></select></label>
  <label>2) الانحراف بيزيد لما يبص؟<select id="s2"><option value="">—</option><option value="R">يمين</option><option value="L">شمال</option></select></label>
  <label>3) الانحراف بيزيد مع ميل الراس ناحية؟<select id="s3"><option value="">—</option><option value="R">الكتف اليمين</option><option value="L">الكتف الشمال</option></select></label></div><div class="res" id="rs"></div><p class="note">بيفترض شلل عضلة واحدة. لو النتايج مش متسقة فكّر في restriction أو skew deviation أو شلل أكتر من عضلة.</p></div>`;
  const N={RSO:'Right superior oblique',RIR:'Right inferior rectus',LSR:'Left superior rectus',LIO:'Left inferior oblique',LSO:'Left superior oblique',LIR:'Left inferior rectus',RSR:'Right superior rectus',RIO:'Right inferior oblique'};
  const go=()=>{const a=$('#s1').value,b=$('#s2').value,c=$('#s3').value;if(!a){$('#rs').innerHTML='';snap=null;return}
    const s1=a==='R'?['RSO','RIR','LSR','LIO']:['LSO','LIR','RSR','RIO'];let s2=s1;
    if(b)s2=a==='R'?(b==='L'?['RSO','LSR']:['RIR','LIO']):(b==='R'?['LSO','RSR']:['LIR','RIO']);
    let s3=s2;if(b&&c)s3=s2.filter(m=>{const eye=m[0],intort=/SO|SR/.test(m);return c===eye?intort:!intort});
    $('#rs').innerHTML=`<div><span>${s3.length===1?'العضلة الأرجح':'الاحتمالات'}</span><b style="font-size:20px">${s3.join(' / ')}</b><span class="en">${s3.map(m=>N[m]).join(' · ')}</span></div>`;
    snap=s3.length===1?()=>`Parks 3-step: ${s3[0]} (${a} hyper, worse ${b} gaze, ${c} tilt)`:null};
  el.onchange=go;go();
}

const EDU=[
 ['nor','العين الطبيعية','الضوء بيتجمع بالظبط على الشبكية في آخر العين، فالصورة بتبقى واضحة بعيد وقريب.',{f:260},''],
 ['myo','قصر النظر','العين أطول شوية أو بتكسر الضوء زيادة، فالصورة بتتجمع قدام الشبكية. البعيد بيبقى مغبّش والقريب أوضح. بيتصلح بنضارة أو عدسات لاصقة سالب، أو بعمليات تصحيح النظر لو مناسبة.',{f:226},'blur(5px)'],
 ['hyp','طول النظر','العين أقصر أو بتكسر الضوء أقل، فالصورة بتتجمع ورا الشبكية. القريب بيتعب أكتر، ومع السن البعيد كمان. بيتصلح بنضارة أو عدسات موجب.',{f:296},'blur(2.5px)'],
 ['ast','الاستجماتيزم','سطح القرنية مش كروي بالظبط، فالضوء بيتجمع في نقطتين بدل نقطة واحدة. الحاجات بتبان مغبّشة أو ممطوطة بعيد وقريب. بيتصلح بعدسة فيها cylinder.',{f:236,f2:278},'ast'],
 ['pre','طول النظر الشيخوخي','بعد الأربعين العدسة بتفقد مرونتها، فالتركيز على القريب بيصعب. الحروف الصغيرة بتحتاج تتبعد. بيتصلح بنضارة قراية أو عدسات متعددة البؤر.',{f:300,near:1},'near'],
 ['cat','المياه البيضا','العدسة جوه العين بتعتّم مع الوقت، فالرؤية بتبقى باهتة ومصفرّة وفيها زغللة من النور. العلاج بعملية تغيير العدسة بعدسة صناعية لما تأثّر على الحياة اليومية.',{f:260,cl:1},'blur(2px) sepia(.7) contrast(.7) brightness(1.1)'],
 ['gla','الجلوكوما (المياه الزرقا)','تلف بطيء في العصب البصري، غالبًا مع ضغط عين عالي. بيبدأ من الأطراف من غير ما الواحد يحس، والتلف ما بيرجعش. العلاج قطرات أو ليزر أو جراحة عشان يوقف التدهور، والمتابعة المنتظمة أهم حاجة.',{f:260,on:1},'tunnel'],
 ['amd','ضمور الماكيولا','مركز الشبكية المسؤول عن التفاصيل بيضعف مع السن، فبيظهر بقعة مغبّشة أو مطفية في النص والأطراف سليمة. فيه أنواع بتتعالج بحقن جوه العين، والمتابعة مهمة.',{f:260,mac:1},'center'],
 ['dr','اعتلال الشبكية السكري','السكر العالي لفترة طويلة بيأذي الأوعية الدموية في الشبكية، فيحصل تسريب ونزيف. ممكن يبقى من غير أعراض في الأول، عشان كده الكشف الدوري مهم لمرضى السكر.',{f:260,dr:1},'spots'],
 ['str','الحَوَل والعين الكسولة','لما العينين مش باصين لنفس الاتجاه، المخ ممكن يتجاهل صورة عين منهم، فتضعف (كسل). العلاج في الطفولة بدري بيفرق جدًا: نضارة، وتغطية العين السليمة، وأحيانًا جراحة.',{f:260,two:1},'double']];
function eyeSVG(o){
  const rays=(fx,col)=>[-22,-11,0,11,22].map(y=>{const y0=150+y,yr=150+y*(1-118/(fx-150));return `<path d="M10 ${o.near?150+y*.3:y0}L150 ${y0}${fx<268?`L${fx} 150`:''}L268 ${yr}" stroke="${col}" stroke-width="2" fill="none"/>`}).join('');
  if(o.two)return `<svg viewBox="0 0 400 220" style="width:100%;max-width:520px"><circle cx="120" cy="110" r="70" fill="#fff" stroke="#10131a" stroke-width="3"/><circle cx="280" cy="110" r="70" fill="#fff" stroke="#10131a" stroke-width="3"/><circle cx="120" cy="110" r="26" fill="#5b8cff"/><circle cx="120" cy="110" r="12" fill="#10131a"/><circle cx="252" cy="110" r="26" fill="#5b8cff"/><circle cx="252" cy="110" r="12" fill="#10131a"/><text x="120" y="208" text-anchor="middle" font-size="15">عين مستقيمة</text><text x="280" y="208" text-anchor="middle" font-size="15">عين منحرفة لجوه</text></svg>`;
  return `<svg viewBox="0 0 400 300" style="width:100%;max-width:520px"><circle cx="210" cy="150" r="62" fill="#fff" stroke="#10131a" stroke-width="3"/><path d="M150 108A60 60 0 0 0 150 192" fill="none" stroke="#0a5cff" stroke-width="4"/><path d="M265 118A62 62 0 0 1 265 182" stroke="${o.mac?'#e6261f':'#e8885a'}" stroke-width="${o.mac?7:5}" fill="none"/>${o.on?'<path d="M270 160L300 175L300 190L268 175Z" fill="#ffb400"/>':''}${o.dr?[[248,128],[256,170],[240,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#c1121f"/>`).join(''):''}<ellipse cx="160" cy="150" rx="12" ry="30" fill="${o.cl?'#c9c3a8':'#cfe3ff'}" stroke="#10131a" stroke-width="2"/>${rays(o.f,'#e6261f')}${o.f2?rays(o.f2,'#0a5cff'):''}<text x="160" y="205" text-anchor="middle" font-size="13">العدسة</text><text x="300" y="112" font-size="13">الشبكية</text>${o.on?'<text x="300" y="210" font-size="13">العصب</text>':''}</svg>`;
}
function sceneSVG(eff){
  const base=`<rect width="400" height="240" fill="#bfe3ff"/><rect y="170" width="400" height="70" fill="#7cc36a"/><circle cx="330" cy="50" r="26" fill="#ffd34d"/><rect x="60" y="100" width="110" height="80" fill="#f4e3c3"/><path d="M50 104L115 55L180 104Z" fill="#c1121f"/><rect x="100" y="135" width="28" height="45" fill="#7a4b2a"/><rect x="232" y="118" width="16" height="62" fill="#7a4b2a"/><circle cx="240" cy="100" r="34" fill="#2e8b3e"/><rect x="270" y="150" width="96" height="40" rx="6" fill="#fff" stroke="#10131a"/><text x="318" y="178" text-anchor="middle" font-size="22" font-weight="700" fill="#10131a">E F P</text>`;
  const f=/^(blur|sepia)/.test(eff)?`style="filter:${eff}"`:'';
  const extra=eff==='tunnel'?'<defs><radialGradient id="tg1"><stop offset="35%" stop-color="#000" stop-opacity="0"/><stop offset="80%" stop-color="#000" stop-opacity=".95"/></radialGradient></defs><rect width="400" height="240" fill="url(#tg1)"/>':eff==='center'?'<defs><radialGradient id="cg1"><stop offset="0" stop-color="#333" stop-opacity=".95"/><stop offset="100%" stop-color="#333" stop-opacity="0"/></radialGradient></defs><ellipse cx="200" cy="120" rx="80" ry="70" fill="url(#cg1)"/>':eff==='spots'?[[90,60],[200,140],[300,90],[150,190],[260,200],[60,150]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${10+i%3*6}" fill="#2a1a1a" opacity=".7"/>`).join(''):'';
  const ghost=eff==='double'||eff==='ast'?`<g opacity=".45" transform="translate(${eff==='double'?26:6} ${eff==='ast'?7:0})" style="${eff==='ast'?'filter:blur(1.5px)':''}">${base}</g>`:'';
  const near=eff==='near'?`<rect x="20" y="190" width="360" height="44" rx="6" fill="#fff"/><text x="200" y="218" text-anchor="middle" font-size="15" style="filter:blur(2.2px)">الكلام القريب بيبقى مغبّش ومحتاج يتبعد</text>`:'';
  return `<svg viewBox="0 0 400 240" style="width:100%;max-width:520px;border-radius:14px;display:block;margin:auto"><g ${f}>${base}</g>${ghost}${extra}${near}</svg>`;
}
function eduTool(el){
  const list=()=>{el.innerHTML=`<div class="pad"><p style="margin-top:0">صور ورسومات تشرح بيها للمريض. اختار موضوع:</p><div class="tiles">${EDU.map(([k,t])=>`<button data-k="${k}" style="min-height:56px;text-align:start;font-size:16px">${t}</button>`).join('')}</div><p class="note">رسومات توضيحية مبسّطة من تصميم التطبيق، ومش بتوصف حالة مريض معيّن.</p></div>`;el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>one(b.dataset.k))};
  const one=k=>{const [,t,tx,o,eff]=EDU.find(e=>e[0]===k);el.innerHTML=`<div class="pad"><button id="bk">← المواضيع</button><h2 style="font-size:26px;margin:14px 0 10px">${t}</h2><div style="background:#fff;border-radius:16px;padding:10px;color:#10131a">${eyeSVG(o)}</div><p style="font-size:18px;line-height:1.7">${tx}</p>${eff?`<h3 style="font-size:17px;margin:8px 0">المريض بيشوف تقريبًا كده</h3>${sceneSVG(eff)}`:sceneSVG('')}</div>`;$('#bk').onclick=list;eduExtras(el,t,tx)};
  list();
}

/* picture optotypes for kids (original designs) */
const PICS={car:'<path d="M5 68V50L20 47L31 28H69L80 47L95 50V68Z"/><path fill-rule="evenodd" d="M16 70a12 12 0 1 0 24 0a12 12 0 1 0-24 0ZM24 70a4 4 0 1 0 8 0a4 4 0 1 0-8 0ZM60 70a12 12 0 1 0 24 0a12 12 0 1 0-24 0ZM68 70a4 4 0 1 0 8 0a4 4 0 1 0-8 0Z"/>',tree:'<path d="M50 6L88 62H60V94H40V62H12Z"/>',fish:'<path fill-rule="evenodd" d="M8 50C24 24 60 22 76 50C60 78 24 76 8 50ZM28 44A5 5 0 1 0 28.1 44Z"/><path d="M74 50L96 28V72Z"/>',umb:'<path d="M6 54A44 44 0 0 1 94 54Z"/><path d="M47 52H55V84A10 10 0 0 1 35 84H43A2 2 0 0 0 47 84Z"/>'};

/* ---------- For You + language ---------- */
const SUB=[['ref','البصريات والانكسار','Refraction & optics','dst rul tgt va ava etd near nlm duo astig con rsp npc mem acc add aca vac vtx trn cyl ret thk vog dfl lsz vang pre prr pdc'],
 ['ped','أطفال وحَوَل','Peds & strabismus','hotv kids pic ste w4d sch mad kid okn cvt hrc g9 hed prk stq amb piol prx scr ibs hir pdg aca cdm'],
 ['cor','قرنية وسطح العين','Cornea & external','cdm ker ect iop blk edu'],
 ['cat','كتاراكت وجراحة انكسارية','Cataract & refractive','srk tor sia ker ect piol con pst'],
 ['glc','جلوكوما','Glaucoma','scz iop fld cdm pup ppc'],
 ['ret','شبكية وماكيولا','Retina & macula','amsler pst con col d15 near rsp'],
 ['neu','عصب العين','Neuro-ophthalmology','tgt fld red pst col d15 pup ppc mot okn hed g9 mad prk blk'],
 ['plt','جفون ومحجر','Oculoplastics & orbit','mrd cas eug blk hed g9'],
 ['lv','ضعاف البصر','Low vision','kst lv etd nlm rsp con vang lsz ava'],
 ['gen','تعليم ومراجع','Learning & references','lrn exm lib kb edu src pt']].map(([k,a,e,l])=>[k,a,e,l.split(' ')]);
const KIND={charts:'t',tests:'t',cam:'t',clin:'d',calc:'d',learn:'l',set:'s'};
const SPEC=[['all','الكل','All'],['oph','طب عيون عام','General'],['opt','بصريات','Optometry'],['peds','أطفال وحَوَل','Peds & strabismus'],['surg','جراحة وقرنية','Surgery & cornea'],['neu','عصب ومجال','Neuro']];
const SPT={oph:['va','near','amsler','pup','iop','red','fld','col','edu','dst'],opt:['lrn','kst','va','duo','astig','near','ret','vtx','trn','cyl','add','thk','vog','rsp'],peds:['lrn','amb','piol','cdm','prx','scr','ibs','stq','hotv','kids','kid','w4d','ste','sch','mad','cvt','hrc','g9','prk','okn'],surg:['ect','srk','tor','ker','sia','iop','mrd','cas','eug','edu'],neu:['fld','red','pst','mot','okn','pup','hed','amsler','con','blk']};
const EN={'اعرض:':'View:','حسب النوع':'By type','حسب التخصص':'By subspecialty','اختبارات وقياسات':'Tests & measurements','قرار وحسابات':'Decisions & calculators','أدوات النظر':'Vision Tools','لوحات بحروف Sloan مضبوطة على مقاس شاشتك، اختبارات، قياسات بالكاميرا، وحاسبات بصريات. بتشتغل من غير نت.':'Sloan-letter charts sized to your screen, tests, camera measurements and optics calculators. Works offline.','دوّر على أداة…':'Search tools…','المفضلة':'Favorites','لوحات النظر':'Charts','اختبارات':'Tests','الكاميرا':'Camera','حاسبات':'Calculators','ريموت وإعدادات':'Remote & settings','إكلينيكي':'Clinical','ليك':'For you','تعليم ومراجع':'Learn & references','اسأل':'Ask','تخصصك:':'Your field:','عاير الشاشة الأول':'Calibrate the screen first','من غيرها مقاسات اللوحات مش هتبقى مضبوطة':'Chart sizes are wrong without it','معايرة بكارت بنكي':'Calibrate with a bank card','الشاشة متعايرة':'Screen calibrated','تعديل':'Edit','حفظ':'Save','حفظ النتيجة في السجل':'Save result to log','بدون':'None','إلغاء':'Cancel','OD يمين':'OD right','OS شمال':'OS left','▲ أكبر':'▲ Larger','▼ أصغر':'▼ Smaller','تبديل':'Shuffle','رمز واحد':'Single','مراية':'Mirror','مسافة لايف':'Live distance','ابدأ':'Start','ابدأ تاني':'Start again','خلصت':'Done','مسح':'Clear','تراجع':'Undo','صورة':'Photo','سيلفي':'Selfie','المعرض':'Gallery','فيديو':'Video','لايف':'Live','بدّل الكاميرا':'Switch camera','استخدم الفريم ده':'Use this frame','شغّل الكاميرا':'Start camera','شغّل الكاميرا الأمامية':'Start front camera','صوّر':'Capture','من المعرض':'From gallery','نسخ الكل':'Copy all','مسح السجل':'Clear log','الجهاز ده شاشة العرض':'This device is the display','الجهاز ده ريموت':'This device is the remote','قطع الاتصال':'Disconnect','افتح اللوحة':'Open chart','علّمه':'Learn','رجّع الافتراضي':'Reset defaults','استرجاع':'Restore','الإجابة':'Answer','قريتها صح':'Correct','مقدرتش':'Missed','مش شايف':'Can\'t see','من الأول':'Restart','← المواضيع':'← Topics','صفّر (المريض باصص قدام)':'Zero (patient looking straight)','ابدأ دقيقة':'Start 1 minute','عاير على المسافة دي':'Calibrate at this distance','رجّع المعايرة':'Reset calibration','الافتراضي':'Default','أبيض/أسود':'Black/white','مسح العلامات':'Clear marks','تسجيل الإجابات حرف بحرف':'Score letter by letter','إنهاء وحفظ':'Finish & save','اعمل لوحة الـ 9':'Build 9-gaze board','تصوير لايف بالترتيب':'Live capture in order','نزّل الصورة':'Download image','كاميرا + ميزان':'Camera + level','الخط بيلف عكس؟':'Line turns the wrong way?'};
const DESC_EN={pt:'Patient files & PDF reports',vst:'Charts, distances, Auto VA, chart mode',amb:'Next step in amblyopia treatment',piol:'Target refraction by age',cdm:'White-to-white from a photo',kst:'Low-vision add & reading distance',va:'Sloan, E, C and single optotype',etd:'Full logMAR chart, 5 per line',hotv:'4-letter kids chart',kids:'Shapes for young kids',pic:'Picture optotypes for kids',near:'N-point reading card',nlm:'logMAR & M near card',rsp:'Words per minute',duo:'Red/green balance',con:'Pelli-Robson style contrast',amsler:'Amsler with marking',astig:'Astigmatism fan',col:'Dot plates for color screening',d15:'D-15 style arrangement',ste:'Random-dot stereo',w4d:'Fusion with red/green',sch:'Schober test',fld:'Central field screening',red:'Red cap comparison',pst:'Photostress recovery',npc:'NPC & accommodation',mem:'Near retinoscopy target',mot:'Pursuit and saccades',kid:'Animated fixation target',mad:'Prism scale for Maddox rod',okn:'Moving stripes',tgt:'Fixation, red target, light',pup:'Pupil sizes to scale',rul:'Millimetre ruler',rgc:'Match colors to your glasses',dst:'Live distance by camera',hed:'Live head tilt and turn',blk:'Blinks per minute',g9:'Nine-gaze photo board',tor:'Toric axis with level',cvt:'Slow-motion cover test',pdc:'PD with a card',ppc:'Pupil size from photo',mrd:'Lid measurements',hrc:'Hirschberg from flash',cas:'TED Clinical Activity Score',eug:'TED severity',prk:'Parks 3-step',edu:'Patient education diagrams',vac:'Snellen ↔ logMAR ↔ decimal',vtx:'Spectacle ↔ contact lens',trn:'Transpose & spherical equivalent',cyl:'Add two sphero-cylinders',pre:'Prism from decentration',prr:'Resultant & split prism',pdg:'Prism diopters ↔ degrees',hir:'Deviation from reflex',ker:'mm ↔ diopters',sia:'Surgically induced astigmatism',iop:'IOP correction for CCT',srk:'SRK/T and SRK I',ret:'Retinoscopy to Rx',acc:'Amplitude by age',add:'Reading add',aca:'Gradient AC/A',lv:'Low-vision magnification',vang:'Visual angle',lsz:'Letter size for any VA',thk:'Edge & centre thickness',vog:'Base curve by Vogel',dfl:'Power ↔ focal length',rmt:'Control the chart from a phone',btr:'Bluetooth clicker or keyboard',bak:'Move settings and log',stg:'Language, theme and app version',ava:'Self-scored E test with voice answers',hlp:'Why and how for every test',cal:'Screen & distances',log:'Saved results',stq:'Parks strabismus surgery tables',ect:'Randleman ERSS, PTA and RSB',prx:'AAO PPP Table 2 thresholds',scz:'Scale reading to mmHg',scr:'AAO PPP Table 1',ibs:'AAPOS instrument thresholds',lrn:'Pediatric & optics lessons with quizzes',exm:'Timed exam with saved scores',lib:'Your PDFs: browse and search',kb:'Answers only from the references',src:'Sources and versions'};
let LANG=ls.get('lang','ar');
const tr=s=>LANG==='en'&&EN[s]?EN[s]:s;
function trNodes(root){if(LANG!=='en')return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const k=n.nodeValue.trim();if(k&&EN[k])n.nodeValue=n.nodeValue.replace(k,EN[k])}root.querySelectorAll&&root.querySelectorAll('[placeholder]').forEach(e=>{if(EN[e.placeholder])e.placeholder=EN[e.placeholder]})}
const trObs=new MutationObserver(ms=>{if(LANG!=='en')return;trObs.disconnect();ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)trNodes(n);else if(n.nodeType===3&&EN[n.nodeValue.trim()])n.nodeValue=EN[n.nodeValue.trim()]}));obsOn()});
const obsOn=()=>trObs.observe(document.body,{childList:true,subtree:true});
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==='en'?'ltr':'rtl';$('#lng').textContent=LANG==='en'?'ع':'EN';if(LANG==='en'){trNodes(document.body);obsOn()}else trObs.disconnect()}

