'use strict';
/* ================= CAMERA / PHOTO ================= */
const PH={
  pd:{p:['حافة الكارت الشمال','حافة الكارت اليمين','بؤبؤ العين اليمين','بؤبؤ العين الشمال'],h:'صوّر وشّك من قدّام (أو صوّر المريض) وكارت بنكي محطوط بالعرض تحت الأنف أو على الجبهة. علّم حافتين الكارت وبعدين نص البؤبؤين.',
    c:(P,v)=>{const k=85.6/dist(P[0],P[1]),pd=dist(P[2],P[3])*k;return[['PD',r1(pd,1)+' mm'],['Near PD (تقريبي)',r1(pd-3,1)+' mm']]},f:[]},
  pup:{p:['حافة القزحية الشمال','حافة القزحية اليمين','حافة البؤبؤ الشمال','حافة البؤبؤ اليمين'],h:'صوّر العين قريب ومن غير فلاش. المقياس من قطر القزحية (white-to-white)، متوسطه 11.7 مم وتقدر تغيّره.',
    c:(P,v)=>{const k=v.hv/dist(P[0],P[1]);return[['Pupil',r1(dist(P[2],P[3])*k,1)+' mm'],['Iris',v.hv+' mm']]},f:[['hv','قطر القزحية (mm)',11.7]]},
  mrd:{p:['حافة القزحية الشمال','حافة القزحية اليمين','انعكاس النور على القرنية','حافة الجفن العلوي','حافة الجفن السفلي'],h:'صوّر بفلاش أو بكشاف والمريض باصص للكاميرا مباشرة، والراس مستقيمة. علّم حافتين القزحية، الانعكاس، وبعدين حافة الجفن فوق وتحت على نفس الخط الرأسي.',
    c:(P,v)=>{const k=v.hv/dist(P[0],P[1]),m1=Math.abs(P[2][1]-P[3][1])*k,m2=Math.abs(P[4][1]-P[2][1])*k;return[['MRD1',r1(m1,1)+' mm'],['MRD2',r1(m2,1)+' mm'],['PFH',r1(m1+m2,1)+' mm']]},f:[['hv','قطر القزحية (mm)',11.7]],n:'MRD1 الطبيعي تقريبًا 4–5 مم. لو الانعكاس مستخبي تحت الجفن خالص، MRD1 بيتسجل صفر أو بالسالب ومحتاج قياس يدوي.'},
  hir:{p:['حافة القزحية الشمال','حافة القزحية اليمين','نص البؤبؤ','انعكاس النور'],h:'صوّر بفلاش والطفل/المريض باصص على الكاميرا. علّم القزحية، نص البؤبؤ، وانعكاس الفلاش في العين اللي فيها الانحراف.',
    c:(P,v)=>{const k=v.hv/dist(P[0],P[1]),dx=(P[3][0]-P[2][0])*k,dy=(P[3][1]-P[2][1])*k,mm=Math.hypot(dx,dy);return[['إزاحة الانعكاس',r1(mm,1)+' mm'],['أفقي / رأسي',`${r1(Math.abs(dx),1)} / ${r1(Math.abs(dy),1)} mm`],['انحراف تقريبي',Math.round(mm*v.f)+' Δ']]},f:[['hv','قطر القزحية (mm)',11.7],['f','Δ لكل مم',22]],n:'الانعكاس ناحية الودن = Eso، ناحية الأنف = Exo، لتحت = Hyper. خلي بالك إن كاميرا السيلفي ساعات بتقلب الصورة يمين وشمال.'}
};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function camTool(el,id){
  const C=PH[id];let P=[],img=null,z=1,drag=-1;const vals=ls.get('ph_'+id,{});
  el.innerHTML=`<div class="ctl">${fbtn('cam','صورة','image/*','environment',1)}${fbtn('self','سيلفي','image/*','user')}${fbtn('gal','المعرض','image/*')}${fbtn('vid','فيديو','video/*','environment')}<button id="live">لايف</button></div>
  <div id="vbox" hidden style="background:#000"><video id="vd" playsinline muted style="display:block;width:100%;max-height:55vh;object-fit:contain"></video><div class="ctl" style="background:var(--bg)"><button id="vb">⏮</button><input id="vs" type="range" min="0" max="1" step=".001" value="0" style="flex:1"><button id="vf">⏭</button><button id="flip" hidden>بدّل الكاميرا</button><button id="grab" class="on">استخدم الفريم ده</button></div></div>
  <div id="wrap" style="flex:1;min-height:260px;overflow:auto;background:#111;position:relative;touch-action:pan-x pan-y"><div id="stage" style="position:relative;display:inline-block;line-height:0"><img id="im" alt="" style="display:block;max-width:none"><svg id="ov" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"></svg></div><p id="hint" style="color:#aaa;padding:20px;line-height:1.6">${C.h}</p></div>
  <div class="ctl"><label>تكبير<input id="zm" type="range" min="1" max="6" step=".1" value="1"></label><button id="un">تراجع</button><button id="rs">مسح</button><div class="lbl" id="nx"></div></div>
  <div class="pad" style="padding-top:0">${C.f.length?`<div class="form">${C.f.map(([k,l,d])=>`<label>${l}<input data-f="${k}" type="number" step="any" inputmode="decimal" value="${vals[k]??d}"></label>`).join('')}</div>`:''}<div class="res" id="rs2"></div><p class="note">${C.n||''} «فيديو» بيفتح كاميرا الموبايل وتقدر تختار أوضح فريم. المقاسات من صورة واحدة تقريبية (زاوية التصوير والبُعد بيأثروا)، فكرّر القياس مرتين تلاتة وخد المتوسط.</p></div>`;
  const im=$('#im'),ov=$('#ov'),wrap=$('#wrap');
  const base=()=>img?Math.min(1,(wrap.clientWidth-4)/img.w):1;
  const lay=()=>{if(!img)return;const s=base()*z;im.style.width=img.w*s+'px';draw()};
  const draw=()=>{if(!img)return;const s=base()*z,r=Math.max(5,9/1);
    ov.setAttribute('viewBox',`0 0 ${img.w} ${img.h}`);const u=1/s;
    ov.innerHTML=P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${10*u}" fill="none" stroke="#ffb400" stroke-width="${2.5*u}"/><circle cx="${p[0]}" cy="${p[1]}" r="${1.6*u}" fill="#ffb400"/><text x="${p[0]+14*u}" y="${p[1]-10*u}" font-size="${14*u}" fill="#ffb400" font-family="Figtree">${i+1}</text>`).join('')+(P.length>1&&id==='pd'?`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[1][0]}" y2="${P[1][1]}" stroke="#0a5cff" stroke-width="${2*u}"/>`:'');
    $('#nx').innerHTML=P.length<C.p.length?`<b style="font-size:15px">${P.length+1}. ${C.p[P.length]}</b><span>المس المكان على الصورة</span>`:`<b style="font-size:15px">تمام</b><span>تقدر تسحب أي نقطة تظبطها</span>`;
    const v={};el.querySelectorAll('[data-f]').forEach(i=>v[i.dataset.f]=parseFloat(i.value)||0);ls.set('ph_'+id,v);
    if(P.length===C.p.length){const R=C.c(P,v);$('#rs2').innerHTML=R.map(([l,x])=>`<div><span>${l}</span><b>${x}</b></div>`).join('');snap=()=>R.map(([l,x])=>`${l} ${x}`).join(' · ')}else{$('#rs2').innerHTML='';snap=null}};
  const loadImg=u=>{im.onload=()=>{img={w:im.naturalWidth,h:im.naturalHeight};P=[];z=1;$('#zm').value=1;$('#hint').hidden=true;lay()};im.src=u};
  const load=e=>{const f=e.target.files[0];if(!f)return;$('#vbox').hidden=true;stopStream();loadImg(URL.createObjectURL(f))};
  ['cam','self','gal'].forEach(k=>$('#'+k).onchange=load);
  const vd=$('#vd'),vs=$('#vs');let facing=id==='pd'||id==='mrd'?'user':'environment';
  $('#vid').onchange=e=>{const f=e.target.files[0];if(!f)return;stopStream();vd.srcObject=null;vd.src=URL.createObjectURL(f);$('#vbox').hidden=false;$('#flip').hidden=true;vd.onloadedmetadata=()=>{vs.max=vd.duration||1;vd.currentTime=.01}};
  vs.oninput=()=>{vd.currentTime=+vs.value};$('#vb').onclick=()=>{vd.currentTime=Math.max(0,vd.currentTime-1/30);vs.value=vd.currentTime};$('#vf').onclick=()=>{vd.currentTime+=1/30;vs.value=vd.currentTime};
  $('#live').onclick=async()=>{$('#vbox').hidden=false;if(await startLive(vd,facing))$('#flip').hidden=false;else{$('#vbox').hidden=true;toast(LIVE_MSG);$('#hint').textContent=LIVE_MSG}};
  $('#flip').onclick=async()=>{facing=facing==='user'?'environment':'user';await startLive(vd,facing)};
  $('#grab').onclick=()=>{if(!vd.videoWidth)return;loadImg(frameOf(vd));stopStream();$('#vbox').hidden=true};
  if(pendingImg){loadImg(pendingImg);pendingImg=null}
  const pt=e=>{const r=im.getBoundingClientRect();return[(e.clientX-r.left)/r.width*img.w,(e.clientY-r.top)/r.height*img.h]};
  ov.onpointerdown=e=>{if(!img)return;const p=pt(e),s=base()*z,hitR=22/s;drag=P.findIndex(q=>dist(q,p)<hitR);if(drag<0&&P.length<C.p.length){P.push(p);draw()}else if(drag>=0){ov.setPointerCapture(e.pointerId);e.preventDefault()}};
  ov.onpointermove=e=>{if(drag>=0){P[drag]=pt(e);draw()}};ov.onpointerup=()=>drag=-1;
  $('#zm').oninput=e=>{z=+e.target.value;lay()};$('#un').onclick=()=>{P.pop();draw()};$('#rs').onclick=()=>{P=[];draw()};
  el.querySelectorAll('[data-f]').forEach(i=>i.oninput=draw);
  ro=new ResizeObserver(lay);ro.observe(wrap);draw();
}

function coverTool(el){
  let facing='environment',chunks=[];
  el.innerHTML=`<div class="ctl">${fbtn('vc','صوّر فيديو','video/*','environment',1)}${fbtn('vg','من المعرض','video/*')}<button id="lv">لايف + تسجيل</button><button id="rc" hidden class="on">● سجّل</button><button id="fl" hidden>بدّل الكاميرا</button></div>
  <div style="background:#000;flex:1;min-height:240px;display:flex;align-items:center;justify-content:center;position:relative"><video id="vd" playsinline muted loop style="max-width:100%;max-height:100%"></video><p id="hint" style="position:absolute;color:#aaa;padding:20px;line-height:1.6;margin:0">صوّر الـ cover-uncover أو alternate cover والمريض باصص على هدف ثابت، وبعدين شغّله بالبطيء أو فريم بفريم.</p></div>
  <div class="ctl"><button id="pp">▶</button><button id="b1">⏮ فريم</button><button id="f1">فريم ⏭</button>${[.1,.25,.5,1].map(r=>`<button data-r="${r}"${r===.25?' class="on"':''}>${r}×</button>`).join('')}</div>
  <div class="ctl"><input id="sk" type="range" min="0" max="1" step=".001" value="0" style="flex:1" aria-label="مكان الفيديو"><span id="tm" class="en">0.00 s</span><button id="ms">قيس الفريم (Hirschberg)</button></div>
  <p class="note pad">ركّز على حركة العين اللي اتشال من عليها الغطا: لو اتحركت لجوه = exo، لبرة = eso، لتحت = hyper. الفيديو مش بيتحفظ ولا بيترفع لأي حتة.</p>`;
  const vd=$('#vd'),sk=$('#sk'),rate=()=>+(el.querySelector('[data-r].on')||{dataset:{r:.25}}).dataset.r;
  const show=src=>{stopStream();vd.srcObject=null;vd.src=src;vd.playbackRate=rate();$('#hint').hidden=true;vd.onloadedmetadata=()=>{sk.max=isFinite(vd.duration)?vd.duration:1;vd.currentTime=.01}};
  const file=e=>{const f=e.target.files[0];if(f)show(URL.createObjectURL(f))};$('#vc').onchange=file;$('#vg').onchange=file;
  vd.ontimeupdate=()=>{if(!vd.srcObject){sk.value=vd.currentTime;$('#tm').textContent=vd.currentTime.toFixed(2)+' s'}};
  sk.oninput=()=>{vd.pause();vd.currentTime=+sk.value};
  $('#pp').onclick=()=>{if(vd.paused){vd.playbackRate=rate();vd.play().catch(()=>{})}else vd.pause()};
  vd.onplay=()=>$('#pp').textContent='⏸';vd.onpause=()=>$('#pp').textContent='▶';
  $('#b1').onclick=()=>{vd.pause();vd.currentTime=Math.max(0,vd.currentTime-1/30)};$('#f1').onclick=()=>{vd.pause();vd.currentTime+=1/30};
  el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('on',x===b));vd.playbackRate=+b.dataset.r});
  $('#lv').onclick=async()=>{if(await startLive(vd,facing)){$('#hint').hidden=true;$('#rc').hidden=!window.MediaRecorder;$('#fl').hidden=false}else{toast(LIVE_MSG);$('#hint').textContent=LIVE_MSG}};
  $('#fl').onclick=()=>startLive(vd,facing=facing==='user'?'environment':'user');
  $('#rc').onclick=e=>{if(!stream)return;if(!rec){chunks=[];rec=new MediaRecorder(stream);rec.ondataavailable=d=>chunks.push(d.data);rec.onstop=()=>{const b=new Blob(chunks,{type:rec.mimeType||'video/webm'});rec=null;e.target.textContent='● سجّل';e.target.hidden=true;$('#fl').hidden=true;show(URL.createObjectURL(b))};rec.start();e.target.textContent='■ وقّف'}else rec.stop()};
  $('#ms').onclick=()=>{if(!vd.videoWidth){toast('مفيش فيديو لسه');return}vd.pause();pendingImg=frameOf(vd);location.hash='hrc'};
}

function remoteTool(el){
  if(!R.st)R.st={t:'L',lm:.3,duo:false,single:false,mirror:false,cur:row('L',5)};
  const draw=()=>{
    if(!R.room){const code=ls.get('rcode',String(1000+Math.floor(Math.random()*9000)));
      el.innerHTML=`<div class="pad"><p style="margin-top:0">${STANDALONE?'افتح التطبيق على الجهازين (لازم نت، والأحسن يكونوا على نفس الـ Wi-Fi). على الشاشة دوس «شاشة العرض» وهيظهر QR تصوّره بكاميرا الموبايل، أو اكتب نفس الكود على الموبايل ودوس «ريموت».':'افتح التطبيق على جهازين بنفس حسابك على Claude. اكتب نفس الكود على الاتنين، واختار مين الشاشة ومين الريموت.'}</p><div class="form"><label>كود الاتصال (4 لـ 6 أرقام)<input id="cd" inputmode="numeric" maxlength="6" value="${esc(code)}"></label></div><div class="ctl" style="border:0;justify-content:flex-start;padding:12px 0"><button id="bd" class="on">الجهاز ده شاشة العرض</button><button id="br">الجهاز ده ريموت</button></div><p class="note">الشاشة (تابلت أو لابتوب) بتتحط على المسافة اللي عايرتها، والريموت في إيدك. الريموت بيوريك الحروف اللي ظاهرة قدام المريض عشان تصحح عليها. لازم الجهازين يكونوا فاتحين التطبيق ده في نفس الوقت.</p></div>`;
      const go=async role=>{const c=$('#cd').value.trim();if(!/^[0-9]{4,6}$/.test(c)){toast('الكود لازم 4 لـ 6 أرقام');return}ls.set('rcode',c);if(await rJoin(role,c))draw()};
      $('#bd').onclick=()=>go('display');$('#br').onclick=()=>go('remote');return}
    if(R.role==='display'){const link=`${location.origin}${location.pathname}#pair-${R.code}`;
      el.innerHTML=`<div class="pad" style="text-align:center"><p style="margin-top:0">الجهاز ده شاشة عرض. ${R.peers?'الريموت متوصل.':'مستني الريموت…'}</p><div class="big">${esc(R.code)}</div>${STANDALONE?`<p class="note">أو صوّر الكود ده بكاميرا الموبايل:</p><div class="qr" id="qr"></div>`:''}<div class="ctl" style="border:0;padding:16px 0 0"><button id="op" class="on">افتح اللوحة</button><button id="lv">قطع الاتصال</button></div></div>`;
      if(STANDALONE)(window.qrcode?Promise.resolve():loadJS('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js')).then(()=>{const q=qrcode(0,'M');q.addData(link);q.make();const b=$('#qr');if(b)b.innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})}).catch(()=>{const b=$('#qr');if(b)b.textContent='QR محتاج نت أول مرة'});
      $('#op').onclick=()=>location.hash='va';$('#lv').onclick=async()=>{await rLeave();draw()};return}
    const s=R.st,n=R.shown?R.shown.n:5,SC=R.sc||(R.sc={on:false,lines:[],mk:[]});
    const est=()=>{const L=[...SC.lines];if(SC.mk.length)L.push({lm:s.lm,n,c:SC.mk.filter((v,i)=>v&&i<n).length});if(!L.length)return null;const top=Math.max(...L.map(l=>l.lm));return +(top+.1-L.reduce((a,l)=>a+l.c/l.n*.1,0)).toFixed(2)};
    const e=est();
    el.innerHTML=`<div class="pad"><p style="margin:0 0 10px;color:var(--mute)">ريموت · كود <b class="en">${esc(R.code)}</b> · ${R.peers?'<span style="color:var(--green)">الشاشة متوصلة</span>':'مستني الشاشة'}</p>
    <div class="rprev">${s.cur.map(([c,d],i)=>`<span data-i="${i}" class="${i<n?(SC.on?(SC.mk[i]===true?'ok':SC.mk[i]===false?'no':''):''):'off'}">${opt(s.t,c,52,d)}</span>`).join('')}</div>
    <div class="lbl" style="margin:10px auto"><b>${vaLabel(s.lm)}</b><span>logMAR ${s.lm.toFixed(1)} · الشاشة عارضة ${n} رموز</span></div>
    <div class="ctl" style="border:0;padding:0 0 6px">${SC.on?`<span class="lbl"><b>${e==null?'—':e.toFixed(2)}</b><span>logMAR بالحروف${e==null?'':' · '+Math.round(85-50*e)+' ETDRS'}</span></span><button id="sdone" class="on">إنهاء وحفظ</button><button id="sx">إلغاء</button>`:`<button id="son">تسجيل الإجابات حرف بحرف</button>`}</div>
    ${SC.on?'<p class="note" style="text-align:center;margin:0 0 6px">المس الحرف مرة = صح، مرتين = غلط. «أصغر» بيسجّل السطر وينزل.</p>':''}
    <div class="ctl" style="border:0"><button id="up">▲ أكبر</button><button id="dn">▼ أصغر</button><button id="nx" class="on">تبديل</button></div>
    <div class="ctl" style="border:0">${optSel(s.t)}<button id="sg" class="${s.single?'on':''}">رمز واحد</button><button id="du" class="${s.duo?'on':''}">Duochrome</button><button id="mi" class="${s.mirror?'on':''}">مراية</button></div>
    <h3 style="font-size:16px;margin:16px 0 8px">افتح على الشاشة</h3><div style="display:flex;flex-wrap:wrap;gap:8px">${RT.map(([k,nm])=>`<button data-n="${k}">${nm}</button>`).join('')}</div>
    <div class="ctl" style="border:0;justify-content:flex-start;padding:16px 0 0"><button id="lv">قطع الاتصال</button></div></div>`;
    const up=(ch,fresh)=>{if(SC.on&&ch.lm!==undefined&&ch.lm<s.lm){SC.lines.push({lm:s.lm,n,c:SC.mk.filter((v,i)=>v&&i<n).length})}if(fresh)SC.mk=[];Object.assign(s,ch);if(fresh)s.cur=row(s.t,5);rSend();draw()};
    el.querySelectorAll('.rprev [data-i]').forEach(sp=>sp.onclick=()=>{if(!SC.on)return;const i=+sp.dataset.i;SC.mk[i]=SC.mk[i]===true?false:SC.mk[i]===false?undefined:true;draw()});
    if($('#son'))$('#son').onclick=()=>{Object.assign(SC,{on:true,lines:[],mk:[]});draw()};
    if($('#sx'))$('#sx').onclick=()=>{SC.on=false;draw()};
    if($('#sdone'))$('#sdone').onclick=()=>{const v=est();SC.on=false;if(v==null){draw();return}snap=()=>`ETDRS-scored logMAR ${v.toFixed(2)} (${Math.round(85-50*v)} letters) · ${OPTS.find(o=>o[0]===s.t)[1]} @ ${S.dist} m`;logAs=T.find(t=>t[0]==='va');$('#sv').click();draw()};
    $('#up').onclick=()=>up({lm:Math.min(1,+(s.lm+.1).toFixed(1))},1);$('#dn').onclick=()=>up({lm:Math.max(-.3,+(s.lm-.1).toFixed(1))},1);$('#nx').onclick=()=>up({},1);
    $('#ot').onchange=e=>up({t:e.target.value},1);$('#sg').onclick=()=>up({single:!s.single});$('#du').onclick=()=>up({duo:!s.duo});$('#mi').onclick=()=>up({mirror:!s.mirror});
    el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(b.dataset.n==='va')rSend();rNav(b.dataset.n);toast('اتفتحت على الشاشة')});
    $('#lv').onclick=async()=>{await rLeave();draw()};
    acts={up:()=>$('#up').click(),dn:()=>$('#dn').click(),nx:()=>$('#nx').click(),sg:()=>$('#sg').click(),duo:()=>$('#du').click()};
  };
  rUI=draw;draw();
}

/* ================= SETTINGS ================= */
function calTool(el){
  el.innerHTML=`<div class="pad"><p style="margin-top:0">حط كارت بنكي (أو أي كارت بمقاس ID-1) على الشاشة، وحرّك الشريط لحد ما المستطيل الأزرق يبقى قد الكارت بالظبط.</p>
  <div style="direction:ltr;padding:10px 0"><div id="cr" style="border:3px solid var(--blue);border-radius:10px;background:color-mix(in srgb,var(--blue) 12%,transparent)"></div></div>
  <div class="ctl" style="border:0;padding:0"><button id="m">−</button><input id="r" type="range" min="2" max="9" step="0.005" style="flex:1" aria-label="حجم الكارت"><button id="p">+</button></div>
  <div class="form" style="margin-top:18px"><label>مسافة لوحة البعيد (متر)<input id="d" type="number" inputmode="decimal" step="0.5" min="0.5" max="6" value="${S.dist}"></label><label>مسافة القراية (سم)<input id="n" type="number" inputmode="decimal" step="1" value="${S.near}"></label></div>
  <p class="note">لو بتستخدم مراية، المسافة = من الشاشة للمراية + من المراية للعين، وشغّل وضع «مراية» في اللوحة.</p>
  <button id="svc" class="on" style="margin-top:8px;width:100%">حفظ</button></div>`;
  const r=$('#r');r.value=S.pxmm;
  const draw=()=>{const p=+r.value;$('#cr').style.width=85.6*p+'px';$('#cr').style.height=53.98*p+'px'};
  r.oninput=draw;$('#m').onclick=()=>{r.value=+r.value-.01;draw()};$('#p').onclick=()=>{r.value=+r.value+.01;draw()};draw();
  $('#svc').onclick=()=>{S.pxmm=+r.value;S.cal=true;S.dist=+$('#d').value||3;S.near=+$('#n').value||40;save();location.hash=''};
}
function logTool(el){
  let L=ls.get('log',[]),armed=false;
  const draw=()=>{el.innerHTML=`<div class="pad"><div class="ctl" style="border:0;padding:0;justify-content:flex-start"><button id="cp">نسخ الكل</button><button id="csv">CSV</button><button id="pdf">تقرير PDF</button><button id="cl">${armed?'متأكد؟ امسح':'مسح السجل'}</button></div>${L.length?`<div style="display:grid;gap:8px;margin-top:14px">${L.slice().reverse().map(e=>`<div style="background:var(--card);border-radius:14px;padding:12px 14px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center"><div><b class="en" style="display:block;text-align:right">${esc(e.n)}${e.e?` · ${esc(e.e)}`:''}</b><span class="en" style="display:block;text-align:right">${esc(e.v)}</span>${e.o?`<span style="color:var(--mute);font-size:14px">${esc(e.o)}</span>`:''}<span style="color:var(--mute);font-size:13px;display:block">${new Date(e.t).toLocaleString('ar-EG')}</span></div><button data-t="${e.t}" aria-label="حذف">✕</button></div>`).join('')}</div>`:'<p class="note">لسه مفيش نتايج. افتح أي اختبار ودوس «حفظ» فوق.</p>'}<p class="note">السجل محفوظ على الجهاز ده بس، في المتصفح. لو مسحت بيانات المتصفح هيتمسح.</p></div>`;
    $('#cp').onclick=async()=>{const t=L.map(e=>`${new Date(e.t).toLocaleString()}\t${e.n}\t${e.e||''}\t${e.v}\t${e.o||''}`).join('\n');try{await navigator.clipboard.writeText(t);toast('اتنسخ')}catch(x){toast('النسخ مش متاح هنا')}};
    const rows=()=>L.map(e=>[new Date(e.t).toLocaleString('en-GB'),e.n,e.e||'',e.v,e.o||'']);
    $('#csv').onclick=()=>dl(`vision-tools-log-${new Date().toISOString().slice(0,10)}.csv`,'﻿'+[['Date','Test','Eye','Result','Note'],...rows()].map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n'),'text/csv');
    if($('#pdf'))$('#pdf').onclick=()=>{if(!L.length){toast('السجل فاضي');return}makePDF(`<h1>تقرير نتايج — أدوات النظر</h1><p>${esc(new Date().toLocaleString('ar-EG'))}</p><table><tr><th>التاريخ</th><th>الاختبار</th><th>العين</th><th>النتيجة</th><th>ملاحظة</th></tr>${rows().map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table><p style="font-size:11px">أدوات فحص مبدئي، مش بديل عن كشف طبي.</p>`,`vision-tools-log-${new Date().toISOString().slice(0,10)}.pdf`)};
    $('#cl').onclick=()=>{if(!armed){armed=true;draw();later(()=>{armed=false;draw()},3000)}else{L=[];ls.set('log',L);armed=false;draw()}};
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{L=L.filter(e=>e.t!==+b.dataset.t);ls.set('log',L);draw()})};
  draw();
}

const ACTS=[['up','سطر أكبر / تباين أعلى'],['dn','سطر أصغر / تباين أقل'],['nx','تبديل الحروف'],['sg','رمز واحد'],['duo','Duochrome']];
const DEFK={'k:ArrowUp':'up','k:PageUp':'up','k:AudioVolumeUp':'up','k:ArrowDown':'dn','k:PageDown':'dn','k:AudioVolumeDown':'dn','k:ArrowRight':'nx','k:ArrowLeft':'nx','k:Enter':'nx','k: ':'nx','k:b':'sg','k:.':'sg','g:12':'up','g:13':'dn','g:14':'nx','g:15':'nx','g:0':'nx','g:1':'sg','g:2':'duo'};
const keyMap=()=>({...DEFK,...ls.get('bt',{})});
const keyName=k=>k.startsWith('g:')?'دراع زرار '+k.slice(2):({'k: ':'Space','k:AudioVolumeUp':'صوت +','k:AudioVolumeDown':'صوت −'}[k]||k.slice(2));
function btTool(el){
  const draw=()=>{const m=keyMap();
    el.innerHTML=`<div class="pad"><p style="margin-top:0">البلوتوث المباشر بين موبايل وموبايل مش متاح في أي متصفح. لكن أي ريموت بلوتوث بيتوصل بالجهاز كأزرار يقدر يتحكم في اللوحة: <b>ريموت عروض (presentation clicker)</b>، <b>زرار سيلفي</b>، <b>كيبورد بلوتوث</b>، أو <b>دراع ألعاب</b>.</p>
    <p class="note">1) وصّل الريموت من إعدادات البلوتوث في التابلت أو الموبايل اللي عليه اللوحة. 2) دوس أي زرار وشوف التطبيق شايفه تحت. 3) لو عايز تغيّر وظيفة زرار، دوس «علّمه» وبعدين دوس الزرار على الريموت.</p>
    <div class="res"><div><span>آخر زرار اتداس</span><b id="kl">—</b></div></div>
    <table><tr><th>الوظيفة</th><th>الأزرار</th><th></th></tr>${ACTS.map(([a,n])=>`<tr><td style="font-family:inherit">${n}</td><td>${Object.keys(m).filter(k=>m[k]===a).map(keyName).map(esc).join('، ')||'—'}</td><td><button data-a="${a}">علّمه</button></td></tr>`).join('')}</table>
    <div class="ctl" style="border:0;justify-content:flex-start;padding:14px 0 0"><button id="rsk">رجّع الافتراضي</button></div>
    <p class="note">زرار السيلفي غالبًا بيبعت «صوت +»، وبعض الموبايلات بتغيّر الصوت ومش بتوصّله للصفحة، فجرّبه هنا الأول. دراع الألعاب بيشتغل في النسخة المستقلة على Chrome.</p></div>`;
    el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{b.textContent='دوس الزرار…';b.classList.add('on');learnCb=k=>{learnCb=null;const bt=ls.get('bt',{});bt[k]=b.dataset.a;ls.set('bt',bt);toast(keyName(k)+' ← '+ACTS.find(x=>x[0]===b.dataset.a)[1]);draw()}});
    $('#rsk').onclick=()=>{ls.set('bt',{});draw()}};
  keySpy=k=>{const e=$('#kl');if(e)e.textContent=keyName(k)};draw();
}
function bakTool(el){
  let armed=false;
  const dump=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('vt_'))d[k]=localStorage.getItem(k)}return JSON.stringify({app:'vision-tools',ver:APP_VER,at:new Date().toISOString(),data:d})};
  const restore=txt=>{let o;try{o=JSON.parse(txt)}catch(e){toast('الملف مش سليم');return}if(!o||o.app!=='vision-tools'||typeof o.data!=='object'){toast('ده مش ملف نسخة احتياطية من التطبيق');return}
    if(!armed){armed=true;$('#rmsg').textContent='هيستبدل الإعدادات والسجل اللي هنا. دوس «استرجاع» تاني للتأكيد.';later(()=>{armed=false},6000);restore.p=txt;return}
    try{Object.keys(o.data).forEach(k=>{if(k.startsWith('vt_')&&typeof o.data[k]==='string'&&o.data[k].length<300000)localStorage.setItem(k,o.data[k])});toast('اترجعت، بيعيد التشغيل…');setTimeout(()=>location.reload(),900)}catch(e){toast('مقدرتش أحفظ هنا')}};
  el.innerHTML=`<div class="pad"><p style="margin-top:0">انقل المعايرة والسجل والمفضلة وأزرار الريموت بين الأجهزة أو بين نسخة Claude ونسخة الموبايل.</p>
  <h3 style="font-size:17px;margin:14px 0 8px">حفظ</h3><div class="ctl" style="border:0;justify-content:flex-start;padding:0"><button id="bx" class="on">${STANDALONE?'نزّل ملف النسخة':'انسخ النسخة كنص'}</button></div>
  <h3 style="font-size:17px;margin:18px 0 8px">استرجاع</h3><div class="ctl" style="border:0;justify-content:flex-start;padding:0">${fbtn('bf','اختار ملف','.json,application/json,text/plain')}</div>
  <textarea id="bt" rows="4" style="width:100%;margin-top:10px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:inherit;padding:10px;font:14px monospace" placeholder="أو الصق النص هنا"></textarea>
  <div class="ctl" style="border:0;justify-content:flex-start;padding:8px 0 0"><button id="br2">استرجاع</button></div><p class="note" id="rmsg"></p></div>`;
  $('#bx').onclick=()=>dl(`vision-tools-backup-${new Date().toISOString().slice(0,10)}.json`,dump(),'application/json');
  $('#bf').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{$('#bt').value=t;armed=false;restore(t)})};
  $('#br2').onclick=()=>restore($('#bt').value.trim());
}

