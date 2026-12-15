'use strict';
/* ================= CHARTS ================= */
const otNote=t=>t==='P'||t==='A'||t==='D'||t==='I'?t==='P'||t==='I'?'أشكال من تصميم التطبيق، مش رموز LEA ومش متجرّبة إكلينيكيًا.':t==='D'?'لوحة أرقام عربي (٢–٩) غير معيارية: ارتفاع وعرض الأرقام العربي مختلف من رقم للتاني، فاستخدمها لمن يقرأ الأرقام العربي بس ومش بيعرف الإنجليزي.':'لوحة حروف عربي غير معيارية: ارتفاع الحروف العربي مختلف من حرف للتاني، فاستخدمها للتسلية أو لمن لا يقرأ الإنجليزي فقط.':'';
function vaTool(el,preset){
  let lm=VS.first==='last'?ls.get('valm',0.3):+VS.first,t=preset||ls.get('vat','L'),duo=false,single=VS.disp==='single',crowd=VS.crowd,mko=VS.mk,mi=0,cur=[],src=null,lastN=0,liveD=null,ldd=0;
  el.innerHTML=`<div class="chart" id="ch" title="اضغط لتغيير الرموز"></div>
  <div class="ctl"><button id="up" aria-label="سطر أكبر">▲ أكبر</button><div class="lbl" id="lb"></div><button id="dn" aria-label="سطر أصغر">▼ أصغر</button></div>
  <div class="ctl">${optSel(t)}<button id="sg" class="${single?'on':''}">رمز واحد</button><button id="cw" class="${crowd?'on':''}">إطار</button><button id="mkb" class="${mko?'on':''}">مؤشر</button><button id="duo">Duochrome</button><button id="mir" class="${S.mirror?'on':''}">مراية</button><button id="nx">تبديل</button>${STANDALONE?'<button id="ldb">مسافة لايف</button>':''}</div><video id="lvd" playsinline muted style="position:fixed;bottom:12px;left:12px;width:84px;border-radius:10px;z-index:6;transform:scaleX(-1);display:none"></video>
  <p class="note pad" id="otn"></p>`;
  const ch=$('#ch');
  const draw=fresh=>{
    const h=hFor(lm,liveD?liveD*10:S.dist*1000),w=ch.clientWidth||300,n=single?1:Math.max(1,Math.min(VS.maxN,Math.floor(w/(2*h))));
    if(src)cur=src.slice(0,n);else if(fresh||cur.length!==n)cur=row(t,n);
    ch.style.gap=h+'px';ch.style.background=duo?'linear-gradient(90deg,#d0202a 50%,#1f9a3c 50%)':'#fff';ch.style.transform=S.mirror?'scaleX(-1)':'';
    if(mi>=cur.length)mi=0;const bar=Math.max(2,h/5*VS.mkTh);
    const html=cur.map(([c,d],i)=>`<span data-i="${i}" style="display:inline-block;position:relative;line-height:0">${opt(t,c,h,d)}${mko&&!single&&i===mi?`<i style="position:absolute;left:0;right:0;${VS.mkPos==='t'?'bottom':'top'}:${h*1.2}px;height:${bar}px;background:${VS.mkCol}"></i>`:''}</span>`).join('');
    ch.innerHTML=single||crowd?`<div style="border:${h/5}px solid #000;padding:${single?h/5:h/2}px;line-height:0;display:flex;gap:${h}px">${html}</div>`:html;
    $('#lb').innerHTML=`<b>${vaLabel(lm)}</b><span>logMAR ${lm.toFixed(1)} · ${liveD?'لايف '+fmtD(liveD):S.dist+' m'} · ${(h/S.pxmm).toFixed(1)} mm</span>`;
    ls.set('valm',lm);if(!preset)ls.set('vat',t);
    snap=()=>`${vaLabel(lm)} (logMAR ${lm.toFixed(1)}) · ${OPTS.find(o=>o[0]===t)[1]} @ ${liveD?fmtD(liveD)+' (live)':S.dist+' m'}`;
    if(R.room&&R.role==='display'&&(src||n!==lastN)){lastN=n;R.room.emit('shown',{n}).catch(()=>{})}
  };
  remoteApply=s=>{lm=s.lm;t=s.t;duo=s.duo;single=s.single;S.mirror=s.mirror;src=s.cur;$('#ot').value=t;$('#sg').classList.toggle('on',single);$('#duo').classList.toggle('on',duo);$('#mir').classList.toggle('on',S.mirror);draw()};
  const LL=()=>{const a=(VS.lines&&VS.lines.length?VS.lines:LMALL).slice().sort((x,y)=>x-y);return a};
  $('#up').onclick=()=>{src=null;const a=LL(),n=a.find(x=>x>lm+.001);lm=n==null?a[a.length-1]:n;draw(1)};
  $('#dn').onclick=()=>{src=null;const a=LL(),n=a.slice().reverse().find(x=>x<lm-.001);lm=n==null?a[0]:n;draw(1)};
  $('#nx').onclick=()=>{src=null;draw(1)};
  ch.onclick=e=>{const sp=e.target.closest&&e.target.closest('[data-i]');if(mko&&sp){mi=+sp.dataset.i;draw();return}src=null;draw(1)};
  $('#cw').onclick=e=>{crowd=!crowd;e.target.classList.toggle('on',crowd);draw()};
  $('#mkb').onclick=e=>{mko=!mko;e.target.classList.toggle('on',mko);draw()};
  const setN=()=>{const n=$('#otn');if(n){n.textContent=otNote(t);n.style.display=otNote(t)?'':'none'}};setN();
  $('#ot').onchange=e=>{t=e.target.value;setN();draw(1)};
  $('#sg').onclick=e=>{single=!single;e.target.classList.toggle('on',single);draw(1)};
  $('#duo').onclick=e=>{duo=!duo;e.target.classList.toggle('on',duo);draw()};
  $('#mir').onclick=e=>{S.mirror=!S.mirror;save();e.target.classList.toggle('on',S.mirror);draw()};
  acts={up:()=>$('#up').click(),dn:()=>$('#dn').click(),nx:()=>$('#nx').click(),sg:()=>$('#sg').click(),duo:()=>$('#duo').click(),cr:()=>$('#cw').click(),mk:()=>$('#mkb').click(),mr:()=>{if(!mko)return $('#nx').click();mi=(mi+1)%Math.max(1,cur.length);draw()},ml:()=>{if(!mko)return $('#nx').click();mi=(mi-1+cur.length)%Math.max(1,cur.length);draw()}};
  if($('#ldb'))$('#ldb').onclick=e=>{const v=$('#lvd');if(stream){stopStream();cancelAnimationFrame(raf);liveD=null;v.style.display='none';e.target.classList.remove('on');draw();return}
    v.style.display='block';e.target.classList.add('on');faceRun(v,'user',(r,W,H)=>{const l=r.faceLandmarks&&r.faceLandmarks[0];if(!l)return;const d=faceDist(l,W,H);liveD=liveD?liveD*.85+d*.15:d;if(!ldd||Math.abs(liveD-ldd)/ldd>.03){ldd=liveD;draw()}},m=>m&&toast(m))};
  ro=new ResizeObserver(()=>draw());ro.observe(ch);
  if(R.role==='display'&&R.st)remoteApply(R.st);
}

function pyramid(el,dmm,lab,note){
  el.innerHTML=`<div class="ctl">${optSel(ls.get('pyt','L'))}<button id="nx">تبديل</button></div><div id="pc" style="background:#fff;color:#000;flex:1;overflow:auto;padding:16px 8px;direction:ltr"></div>${note?`<p class="note pad">${note}</p>`:''}`;
  const draw=()=>{const t=$('#ot').value;ls.set('pyt',t);let s='';
    for(let lm=1;lm>-.35;lm-=.1){lm=+lm.toFixed(1);const h=hFor(lm,dmm);
      s+=`<div style="display:flex;align-items:center;gap:10px;margin-bottom:${Math.max(h*.8,8)}px"><span style="font:600 11px/1.2 Figtree;color:#0a5cff;width:58px;flex:none;text-align:right">${lab(lm,h)}</span><div style="display:flex;gap:${h}px;flex:none">${row(t,5).map(([c,d])=>opt(t,c,h,d)).join('')}</div></div>`}
    $('#pc').innerHTML=s};
  $('#ot').onchange=draw;$('#nx').onclick=draw;acts={nx:draw};draw();
}
const etdrsTool=el=>pyramid(el,S.dist*1000,lm=>`${lm.toFixed(1)}<br>${vaLabel(lm).split(' · ')[0]}`,`كل سطر 5 رموز، المسافة بين الرموز = عرض رمز، والمسافة بين السطور على قد السطر اللي تحته. مقاسها على ${S.dist} م، والسطور الكبيرة محتاجة تابلت أو مسافة أقصر.`);
const nearLogTool=el=>pyramid(el,S.near*10,(lm,h)=>`${lm.toFixed(1)}<br>${(h/S.pxmm/1.454).toFixed(2)}M`,`على بعد ${S.near} سم. M = ارتفاع الحرف بالمللي ÷ 1.454 (1M تقريبًا = N8).`);

const TX={ar:['النيل بيجري من الجنوب للشمال وبيعدي على مدن كتير','الشمس طلعت بدري والناس راحت شغلها','القراءة كل يوم بتريح العقل وبتفتح الخيال','الشاي بالنعناع على البلكونة أحلى حاجة','القطر وصل المحطة في معاده بالظبط'],
 en:['The river runs north through many quiet towns','Fresh bread smells best early in the morning','A short walk after lunch clears the mind','The train arrived at the station right on time','Reading every day keeps the mind active']};
TX.nu=['48 31 905 27 63', '2709 56 814 39', '65 293 47 18 0', '730 84 26 591', '19 576 302 84'];TX.an=['٤٨ ٣١ ٩٠٥ ٢٧ ٦٣', '٢٧٠٩ ٥٦ ٨١٤ ٣٩', '٦٥ ٢٩٣ ٤٧ ١٨ ٠', '٧٣٠ ٨٤ ٢٦ ٥٩١', '١٩ ٥٧٦ ٣٠٢ ٨٤'];
const txStyle=(ln,n)=>`dir="${ln==='ar'||ln==='an'?'rtl':'ltr'}" style="font-family:${ln==='ar'||ln==='an'?"'IBM Plex Sans Arabic'":"'Times New Roman',Times,serif"};font-size:${n*.3528*S.pxmm}px;line-height:1.35"`;
function nearTool(el){
  let ln=ls.get('nlang','ar');if(!TX[ln])ln='ar';const NS=[36,24,18,14,12,10,8,6,5];
  el.innerHTML=`<div class="ctl"><button id="la">${ln==='ar'?'English':'عربي'}</button><span class="lbl" id="nl"><b>N-point</b><span>على بعد ${S.near} سم</span></span>${STANDALONE?'<button id="ldb">مسافة لايف</button>':''}</div><video id="lvd" playsinline muted style="position:fixed;bottom:12px;left:12px;width:84px;border-radius:10px;z-index:6;transform:scaleX(-1);display:none"></video><div id="nc" style="background:#fff;color:#000;padding:16px;flex:1"></div>`;
  const draw=()=>{$('#nc').innerHTML=NS.map((n,i)=>`<div style="display:flex;gap:12px;align-items:baseline;border-bottom:1px solid #eee;padding:6px 0"><span class="en" style="font:600 13px Figtree;color:#0a5cff;flex:none;width:3.2em">N${n}</span><span ${txStyle(ln,n)}>${TX[ln][i%5]}</span></div>`).join('')};
  const NL={ar:'عربي',en:'English',nu:'123',an:'١٢٣'},NX={ar:'en',en:'nu',nu:'an',an:'ar'};$('#la').textContent=NL[NX[ln]]||'English';
  $('#la').onclick=e=>{ln=NX[ln]||'ar';ls.set('nlang',ln);e.target.textContent=NL[NX[ln]];draw()};draw();
  snap=()=>`Near card (${NL[ln]}) @ ${S.near} cm`;
  let dd=null;if($('#ldb'))$('#ldb').onclick=e=>{const v=$('#lvd');if(stream){stopStream();cancelAnimationFrame(raf);v.style.display='none';e.target.classList.remove('on');return}v.style.display='block';e.target.classList.add('on');
    faceRun(v,'user',(r,W,H)=>{const l=r.faceLandmarks&&r.faceLandmarks[0];if(!l)return;const x=faceDist(l,W,H);dd=dd?dd*.8+x*.2:x;const ok=Math.abs(dd-S.near)/S.near<.1;$('#nl').innerHTML=`<b style="color:${ok?'var(--green)':'var(--red)'}">${fmtD(dd)}</b><span>${ok?'المسافة مضبوطة':dd<S.near?'بعّد شوية':'قرّب شوية'} · المطلوب ${S.near} سم</span>`},m=>m&&toast(m))};
}

function readTool(el){
  let ln=ls.get('nlang','ar'),n=ls.get('rsn',10),t0=0,res='';
  const P={ar:'في الصبح الولد صحي بدري ولبس هدومه ونزل يجيب العيش من الفرن اللي على الناصية ورجع لقى أمه عاملة الفطار وأبوه قاعد بيقرا الجرنال جنب الشباك والشمس داخلة على الترابيزة',
   en:'Early in the morning the boy woke up and walked to the bakery at the corner to buy bread and when he came back his mother had made breakfast and his father sat reading by the sunny window'};
  el.innerHTML=`<div class="ctl"><button id="la">${ln==='ar'?'English':'عربي'}</button><label>المقاس <select id="ns">${[24,18,14,12,10,8,6,5].map(x=>`<option${x===n?' selected':''}>${x}</option>`).join('')}</select></label><button id="go" class="on">ابدأ</button></div><div id="rc" class="chart" style="align-items:flex-start;padding:16px;direction:inherit"></div><div class="ctl"><div class="lbl" id="lb"><b>—</b><span>كلمة في الدقيقة</span></div></div><p class="note pad">اقرا بصوت عالي من أول ما يظهر النص، ودوس «خلصت» أول ما تخلص. الطبيعي للبالغين تقريبًا 150–250 كلمة/دقيقة بصوت عالي.</p>`;
  const words=()=>P[ln].split(/\s+/).length;
  $('#rc').innerHTML='<p style="color:#888;font:16px system-ui">النص هيظهر لما تدوس ابدأ</p>';
  $('#la').onclick=e=>{ln=ln==='ar'?'en':'ar';e.target.textContent=ln==='ar'?'English':'عربي'};
  $('#ns').onchange=e=>{n=+e.target.value;ls.set('rsn',n)};
  $('#go').onclick=e=>{if(!t0){t0=performance.now();$('#rc').innerHTML=`<p ${txStyle(ln,n)}>${P[ln]}</p>`;e.target.textContent='خلصت'}else{const s=(performance.now()-t0)/1000,w=Math.round(words()/s*60);t0=0;e.target.textContent='ابدأ تاني';$('#rc').innerHTML='';res=`${w} wpm (N${n}, ${s.toFixed(1)} s)`;$('#lb').innerHTML=`<b>${w}</b><span>كلمة/دقيقة · ${s.toFixed(1)} ث · N${n}</span>`;snap=()=>res}};
}

function duoTool(el){
  el.innerHTML=`<div class="chart" id="dc" style="background:linear-gradient(90deg,#d0202a 50%,#1f9a3c 50%);flex-direction:column;gap:18px"></div><p class="note pad">الحروف على الأحمر أوضح ← غالبًا نقص في التصحيح السالب. على الأخضر أوضح ← زيادة في السالب. متساويين ← متوازن.</p>`;
  const draw=()=>{const w=$('#dc').clientWidth/2;$('#dc').innerHTML=[.12,.08,.05].map(f=>`<div style="display:flex;width:100%">${[0,1].map(()=>`<div style="flex:1;display:flex;justify-content:center;gap:${w*f*.5}px">${pick(SLOAN,3).map(c=>opt('L',c,w*f)).join('')}</div>`).join('')}</div>`).join('')};
  ro=new ResizeObserver(draw);ro.observe($('#dc'));$('#dc').onclick=draw;
}

function contrastTool(el){
  let i=0;const N=16;let t=ls.get('cst','L'),cur=row(t,3);
  el.innerHTML=`<div class="chart" id="cc"></div><div class="ctl"><button id="up">◀ أعلى</button><div class="lbl" id="lb"></div><button id="dn">أقل ▶</button><button id="nx">تبديل</button></div><div class="ctl">${optSel(t)}</div><p class="note pad">زي Pelli-Robson: كل مجموعة أخف من اللي قبلها بـ 0.15 log. آخر مجموعة بتقرا منها حرفين على الأقل هي النتيجة. ارفع سطوع الشاشة للآخر. Pelli-Robson الأصلي بالحروف (Sloan)، والرموز التانية (E وC والأرقام والأشكال) للي مش بيقرا الإنجليزي أو للأطفال، ونتيجتها تقريبية.</p>`;
  const draw=()=>{const lcs=i*.15,C=10**-lcs,v=Math.round(255*(1-C)**(1/2.2)),col=`rgb(${v},${v},${v})`,c=$('#cc'),hf=Math.min(c.clientWidth/7,c.clientHeight*.6),h=VS.cs==='fit'?hf:Math.min(hFor(+VS.cs,(VS.dCon||S.dist)*1000),c.clientWidth/4,c.clientHeight*.8);
    c.style.gap=h*.5+'px';c.innerHTML=cur.map(([x,d])=>opt(t,x,h,d,col)).join('');
    $('#lb').innerHTML=`<b>logCS ${lcs.toFixed(2)}</b><span>contrast ${(C*100).toFixed(C<.1?1:0)}%${VS.cs==='fit'?'':' · '+vaLabel(+VS.cs)+' @ '+(VS.dCon||S.dist)+' m'}</span>`;snap=()=>`logCS ${lcs.toFixed(2)} (${t})`};
  const nw=()=>{cur=row(t,3);draw()};
  $('#up').onclick=()=>{i=Math.max(0,i-1);nw()};$('#dn').onclick=()=>{i=Math.min(N-1,i+1);nw()};$('#nx').onclick=nw;
  $('#ot').onchange=e=>{t=e.target.value;ls.set('cst',t);nw()};
  acts={up:()=>$('#up').click(),dn:()=>$('#dn').click(),nx:()=>$('#nx').click()};
  ro=new ResizeObserver(draw);ro.observe($('#cc'));
}

/* ================= TESTS ================= */
function amslerTool(el){
  let inv=true,marks=[];
  el.innerHTML=`<div class="chart" style="background:#000" id="ac"><canvas id="cv" style="touch-action:none"></canvas></div><div class="ctl"><div class="lbl" id="lb"></div><button id="iv">أبيض/أسود</button><button id="clr">مسح العلامات</button></div><p class="note pad">غطّي عين وبص على النقطة اللي في النص. لو فيه خطوط معوجة أو ناقصة، علّم مكانها بصباعك.</p>`;
  const cv=$('#cv'),x=cv.getContext('2d');
  const draw=()=>{
    const w=fit($('#ac'))-24;if(w<50)return;
    const cell=Math.min(5,w/S.pxmm/20),px=cell*S.pxmm,size=px*20,dpr=devicePixelRatio||1;
    cv.width=size*dpr;cv.height=size*dpr;cv.style.width=cv.style.height=size+'px';x.setTransform(dpr,0,0,dpr,0,0);
    const fg=inv?'#fff':'#000',bg=inv?'#000':'#fff';$('#ac').style.background=bg;
    x.fillStyle=bg;x.fillRect(0,0,size,size);x.strokeStyle=fg;x.lineWidth=1;x.beginPath();
    for(let i=0;i<=20;i++){x.moveTo(i*px+.5,0);x.lineTo(i*px+.5,size);x.moveTo(0,i*px+.5);x.lineTo(size,i*px+.5)}x.stroke();
    x.fillStyle=fg;x.beginPath();x.arc(size/2,size/2,Math.max(3,px*.25),0,7);x.fill();
    x.fillStyle='#e6261f';marks.forEach(([a,b])=>{x.beginPath();x.arc(a*size,b*size,4,0,7);x.fill()});
    $('#lb').innerHTML=`<b>${(cell*5.73).toFixed(0)} cm</b><span>مسافة القراية · كل مربع = 1°</span>`;
    snap=()=>marks.length?`Distortion marked (${marks.length} points)`:'Normal — no distortion marked';
  };
  let down=false;const mk=e=>{const r=cv.getBoundingClientRect();marks.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);draw()};
  cv.onpointerdown=e=>{down=true;mk(e)};cv.onpointermove=e=>{if(down)mk(e)};cv.onpointerup=cv.onpointerleave=()=>down=false;
  $('#iv').onclick=()=>{inv=!inv;draw()};$('#clr').onclick=()=>{marks=[];draw()};
  ro=new ResizeObserver(draw);ro.observe($('#ac'));
}

function astigTool(el){
  el.innerHTML=`<div class="chart" id="ac"></div><p class="note pad">غطّي عين. لو فيه خطوط شايفها أغمق أو أوضح من الباقي، الرقم اللي جنبها بيدّي فكرة عن محور الاستجماتيزم (المحور ≈ أصغر رقم × 30).</p>`;
  const draw=()=>{const c=$('#ac'),w=fit(c)-16;let s='';
    const st=VS.fan||15;for(let k=0;k<180/st;k++)s+=`<g transform="rotate(${-k*st} 50 50)"><line x1="14" y1="50" x2="44" y2="50" stroke="#000" stroke-width="1.6"/><line x1="56" y1="50" x2="86" y2="50" stroke="#000" stroke-width="1.6"/></g>`;
    for(let h=1;h<=12;h++){const a=(h*30-90)*RAD;s+=`<text x="${50+43*Math.cos(a)}" y="${50+43*Math.sin(a)+2.2}" font-size="6" font-family="Figtree" text-anchor="middle">${h}</text>`}
    c.innerHTML=`<svg width="${w}" height="${w}" viewBox="0 0 100 100">${s}<circle cx="50" cy="50" r="2" fill="#e6261f"/></svg>`};
  ro=new ResizeObserver(draw);ro.observe($('#ac'));
}

function colorTool(el){
  let ans='',score=[0,0];
  el.innerHTML=`<div class="chart" id="pc"><canvas id="cv"></canvas></div><div class="ctl"><button id="ok">قريتها صح</button><button id="no">مقدرتش</button><button id="sh">الإجابة</button><div class="lbl" id="lb"></div></div><p class="note pad">لوحات نقط بتتولد عشوائي بألوان بيتلخبط فيها ضعف تمييز الأحمر والأخضر. للفرز المبدئي بس، مش بديل عن كتاب Ishihara.</p>`;
  const F=['#e07b4f','#d9693c','#ef9a6a','#e8885a','#cf6f4a'],B=['#9aae5c','#b3b86a','#86a04f','#c2bd73','#a3a65c'];
  const lb=()=>{$('#lb').innerHTML=`<b>${score[0]}/${score[0]+score[1]}</b><span>صح</span>`;snap=()=>`Color plates ${score[0]}/${score[0]+score[1]} correct`};
  const gen=()=>{const cv=$('#cv'),c=$('#pc'),s=fit(c)-16,dpr=devicePixelRatio||1;if(s<60)return;
    cv.width=cv.height=s*dpr;cv.style.width=cv.style.height=s+'px';const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
    ans=String(rnd([2,3,5,6,7,8,12,15,16,29,42,45,57,74,97]));
    const m=document.createElement('canvas');m.width=m.height=200;const mx=m.getContext('2d');mx.font='bold 120px Arial';mx.textAlign='center';mx.textBaseline='middle';mx.fillText(ans,100,108);const md=mx.getImageData(0,0,200,200).data;
    const R=s/2,dots=[];let tries=0;
    while(tries++<9000&&dots.length<1100){const r=s*(.008+Math.random()*.018),a=Math.random()*6.283,d=Math.sqrt(Math.random())*(R-r-2),px=R+d*Math.cos(a),py=R+d*Math.sin(a);
      if(dots.some(o=>(o[0]-px)**2+(o[1]-py)**2<(o[2]+r+1)**2))continue;dots.push([px,py,r])}
    x.fillStyle='#fff';x.fillRect(0,0,s,s);
    dots.forEach(([px,py,r])=>{const ix=Math.floor(px/s*200),iy=Math.floor(py/s*200),inF=md[(iy*200+ix)*4+3]>128;x.fillStyle=rnd(inF?F:B);x.beginPath();x.arc(px,py,r,0,7);x.fill()});lb()};
  $('#ok').onclick=()=>{score[0]++;gen()};$('#no').onclick=()=>{score[1]++;gen()};$('#sh').onclick=()=>toast('الرقم: '+ans);
  requestAnimationFrame(gen);
}

function d15Tool(el){
  const lab=(L,a,b)=>{let y=(L+16)/116,x=a/500+y,z=y-b/200;const f=t=>t**3>.008856?t**3:(t-16/116)/7.787;x=.95047*f(x);y=f(y);z=1.08883*f(z);const R=x*3.2406-y*1.5372-z*.4986,G=-x*.9689+y*1.8758+z*.0415,B=x*.0557-y*.204+z*1.057,c=v=>Math.round(255*Math.max(0,Math.min(1,v>.0031308?1.055*v**(1/2.4)-.055:12.92*v)));return `rgb(${c(R)},${c(G)},${c(B)})`};
  const caps=Array.from({length:16},(_,i)=>{const h=(250-i*18.7)*RAD;return{i,h,c:lab(56,24*Math.cos(h),24*Math.sin(h))}});
  let seq=[0],pool=caps.slice(1).sort(()=>Math.random()-.5).map(c=>c.i);
  el.innerHTML=`<div class="pad"><p style="margin:0">ابدأ من الغطا الأول (عليه علامة)، واختار كل مرة اللون الأقرب للي قبله لحد ما تخلّص.</p><div id="sq" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0;min-height:52px;padding:8px;border-radius:12px;background:var(--card)"></div><div id="pl" style="display:flex;flex-wrap:wrap;gap:8px"></div><div class="ctl" style="border:0"><button id="rs">من الأول</button></div><div id="out"></div><p class="note">ألوان محسوبة بنفس فكرة D-15 (دايرة ألوان بنفس الفاتح والغامق)، لكنها مش ألوان الاختبار الأصلي، فمتقدرش تحدد منها protan أو deutan أو tritan بدقة.</p></div>`;
  const capH=(c,k)=>`<button data-k="${k}" aria-label="لون ${c.i}" style="width:44px;height:44px;border-radius:50%;padding:0;background:${c.c};border:${c.i===0?'3px solid var(--ink)':'0'}"></button>`;
  const draw=()=>{$('#sq').innerHTML=seq.map(i=>capH(caps[i],'s'+i)).join('');$('#pl').innerHTML=pool.map(i=>capH(caps[i],'p'+i)).join('');
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,i=+k.slice(1);if(k[0]==='p'){pool=pool.filter(x=>x!==i);seq.push(i)}else if(i!==0){seq=seq.filter(x=>x!==i);pool.push(i)}draw()});
    if(!pool.length){let cr=0,tot=0;for(let k=1;k<seq.length;k++){const d=Math.abs(seq[k]-seq[k-1]);tot+=d;if(d>2)cr++}
      const P=i=>[50+40*Math.cos(caps[i].h),50-40*Math.sin(caps[i].h)];
      $('#out').innerHTML=`<div class="res"><div><span>major crossings</span><b>${cr}</b></div><div><span>error score</span><b>${tot-15}</b></div></div><svg viewBox="0 0 100 100" style="width:min(100%,320px);display:block;margin:14px auto;background:#fff;border-radius:14px">${caps.map(c=>`<circle cx="${P(c.i)[0]}" cy="${P(c.i)[1]}" r="3.4" fill="${c.c}"/>`).join('')}<polyline fill="none" stroke="#10131a" stroke-width=".8" points="${seq.map(i=>P(i).join(',')).join(' ')}"/></svg><p class="note">الطبيعي: الخط ماشي حوالين الدايرة من غير ما يعدّي في النص. خطوط كتير بتعدي الدايرة في اتجاه واحد معناها ضعف في محور ألوان معين.</p>`;
      snap=()=>`Arrangement: ${cr} major crossings, score ${tot-15}`}else{$('#out').innerHTML='';snap=null}};
  $('#rs').onclick=()=>{seq=[0];pool=caps.slice(1).sort(()=>Math.random()-.5).map(c=>c.i);draw()};draw();
}

function worthTool(el){
  el.innerHTML=`<div class="chart" id="wc" style="background:#000"></div><p class="note pad">محتاج نضارة أحمر/أخضر (الأحمر على العين ${VS.red?'الشمال':'اليمين'}). 4 نقط = طبيعي، 2 (أحمر بس) = كبت العين ${VS.red?'اليمين':'الشمال'}، 3 (أخضر بس) = كبت العين ${VS.red?'الشمال':'اليمين'}، 5 = رؤية مزدوجة.</p>`;
  const draw=()=>{const c=$('#wc'),w=fit(c)*.7;const k=RG();c.innerHTML=`<svg width="${w}" height="${w}" viewBox="0 0 100 100"><circle cx="50" cy="18" r="12" fill="${rgb(k.r)}"/><circle cx="18" cy="50" r="12" fill="${rgb(k.g)}"/><circle cx="82" cy="50" r="12" fill="${rgb(k.g)}"/><circle cx="50" cy="82" r="12" fill="#fff"/></svg>`};
  ro=new ResizeObserver(draw);ro.observe($('#wc'));
}

function stereoTool(el){
  const AS=[1600,800,400,200,100],SH=['circle','square','triangle','cross'],NM={circle:'دايرة',square:'مربع',triangle:'مثلث',cross:'علامة +'};
  let li=0,ans='',seen=null;
  el.innerHTML=`<div class="chart" id="sc" style="background:#000"><canvas id="cv" style="image-rendering:pixelated"></canvas></div><div class="ctl">${SH.map(s=>`<button data-s="${s}">${NM[s]}</button>`).join('')}<button data-s="">مش شايف</button></div><div class="ctl"><div class="lbl" id="lb"></div></div><p class="note pad">البس نضارة أحمر/أخضر وامسك الشاشة على بعد ${S.near} سم. هتشوف شكل طالع لبرة من النقط. اختار الشكل. كل إجابة صح بتنزل لمستوى أصعب.</p>`;
  const gen=()=>{const c=$('#sc'),s=Math.floor(Math.min(fit(c)-16,420));if(s<60)return;const cv=$('#cv');cv.width=cv.height=s;cv.style.width=cv.style.height=s+'px';
    const x=cv.getContext('2d'),mm=S.near*10*AS[li]/206265,sh=Math.max(1,Math.round(mm*S.pxmm)),real=Math.round(sh/S.pxmm*206265/(S.near*10));
    ans=rnd(SH);const m=document.createElement('canvas');m.width=m.height=s;const mx=m.getContext('2d');mx.fillStyle='#000';const q=s/2,r=s*.28;mx.beginPath();
    if(ans==='circle')mx.arc(q,q,r,0,7);else if(ans==='square')mx.rect(q-r*.85,q-r*.85,r*1.7,r*1.7);else if(ans==='triangle'){mx.moveTo(q,q-r);mx.lineTo(q+r,q+r*.8);mx.lineTo(q-r,q+r*.8)}else{const a=r*.35;mx.rect(q-a,q-r,2*a,2*r);mx.rect(q-r,q-a,2*r,2*a)}mx.fill();
    const K=RG(),md=mx.getImageData(0,0,s,s).data,B=Math.ceil(s/2),rd=new Uint8Array(B*B).map(()=>Math.random()<.5?1:0),L=(X,Y)=>rd[(Y>>1)*B+(X>>1)]||0,id=x.createImageData(s,s);
    for(let Y=0;Y<s;Y++)for(let X=0;X<s;X++){const o=(Y*s+X)*4,l=L(X,Y),inM=md[o+3]>0,rr=L(Math.min(s-1,X+6+(inM?sh:0)),Y);id.data[o]=Math.min(255,(l?K.r[0]:0)+(rr?K.g[0]:0));id.data[o+1]=Math.min(255,(l?K.r[1]:0)+(rr?K.g[1]:0));id.data[o+2]=Math.min(255,(l?K.r[2]:0)+(rr?K.g[2]:0));id.data[o+3]=255}
    x.putImageData(id,0,0);$('#lb').innerHTML=`<b>${real}″</b><span>مستوى ${li+1}/${AS.length} · ${S.near} cm${seen?` · أحسن نتيجة ${seen}″`:''}</span>`};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const cur=+$('#lb b').textContent.replace('″','');if(b.dataset.s===ans){seen=cur;toast('صح ✓');if(li<AS.length-1)li++}else{toast('الإجابة: '+NM[ans]);li=Math.max(0,li-1)}snap=seen?()=>`Stereo ≈ ${seen} arcsec @ ${S.near} cm`:null;gen()});
  requestAnimationFrame(gen);
}

function fieldTool(el){
  let d=ls.get('fdist',25),run=false,pts=[],i=0,shown=null,hit=false;
  el.innerHTML=`<div class="chart" id="fc" style="background:#808080;touch-action:manipulation"><svg id="fs" width="100%" height="100%"></svg></div><div class="ctl"><label>المسافة (سم)<input id="fd" type="number" inputmode="decimal" value="${d}" style="width:5em"></label><button id="go" class="on">ابدأ</button><div class="lbl" id="lb"><b>—</b><span>نقط مش متشافة</span></div></div><p class="note pad">غطّي عين وثبّت نظرك على العلامة اللي في النص طول الوقت. أول ما تلمح نقطة بيضا في أي حتة، المس الشاشة أو دوس مسافة. التابلت بالعرض بيغطي درجات أكتر.</p>`;
  const fc=$('#fc'),fs=$('#fs');
  const geom=()=>{const W=fc.clientWidth,H=fc.clientHeight;return{W,H,rx:(W/2-14)/S.pxmm,ry:(H/2-14)/S.pxmm}};
  const deg=(xm,ym)=>Math.atan(Math.hypot(xm,ym)/(d*10))/RAD;
  const fix=g=>`<path d="M${g.W/2-8} ${g.H/2}h16M${g.W/2} ${g.H/2-8}v16" stroke="#000" stroke-width="2"/>`;
  const map=()=>{const g=geom();fs.innerHTML=fix(g)+pts.map(p=>`<circle cx="${g.W/2+p.x*S.pxmm}" cy="${g.H/2+p.y*S.pxmm}" r="7" fill="${p.seen?'#00a05a':'#e6261f'}"/>`).join('');const miss=pts.filter(p=>!p.seen).length;
    $('#lb').innerHTML=`<b>${miss}/${pts.length}</b><span>مش متشافة · لحد ${deg(g.rx,0).toFixed(0)}° أفقي</span>`;snap=()=>`Field screen: missed ${miss}/${pts.length} (to ${deg(g.rx,0).toFixed(0)}°, ${d} cm)`};
  const next=()=>{if(!run)return;if(i>=pts.length){run=false;$('#go').textContent='ابدأ تاني';map();return}
    later(()=>{const g=geom(),p=pts[i],sz=Math.max(2,d*10*Math.tan(.43*RAD)*S.pxmm/2);hit=false;shown=p;fs.innerHTML=fix(g)+`<circle cx="${g.W/2+p.x*S.pxmm}" cy="${g.H/2+p.y*S.pxmm}" r="${sz}" fill="#fff"/>`;
      later(()=>{fs.innerHTML=fix(g)},200);later(()=>{p.seen=hit;shown=null;i++;next()},1500)},600+Math.random()*700)};
  const resp=()=>{if(shown)hit=true};
  fc.onpointerdown=resp;keys=e=>{if(e.key===' '){e.preventDefault();resp()}};
  $('#go').onclick=()=>{d=+$('#fd').value||25;ls.set('fdist',d);const g=geom();pts=[];for(const f of [.25,.5,.75,1])for(let k=0;k<8;k++){const a=k*45*RAD+(f===.5||f===1?22.5*RAD:0);pts.push({x:Math.cos(a)*g.rx*f,y:Math.sin(a)*g.ry*f,seen:false})}
    pts.sort(()=>Math.random()-.5);i=0;run=true;$('#go').textContent='جاري…';fs.innerHTML=fix(g);next()};
  ro=new ResizeObserver(()=>{if(!run){const g=geom();fs.innerHTML=fix(g)}});ro.observe(fc);
}

function redTool(el){
  el.innerHTML=`<div class="chart" id="rc" style="gap:6%"></div><div class="ctl"><label>العين الأضعف شايفة الأحمر <input id="rv" type="range" min="0" max="100" value="100"> <b id="rp" class="en">100%</b></label></div><p class="note pad">بص على الدايرة بكل عين لوحدها. لو الأحمر باهت أو مايل للبرتقاني/البني في عين، قدّر هو كام في المية من العين التانية. فرق واضح ممكن يشاور على مشكلة في العصب البصري.</p>`;
  const draw=()=>{const w=fit($('#rc'))*.55;$('#rc').innerHTML=`<div style="width:${w}px;height:${w}px;border-radius:50%;background:#e30000"></div>`};
  $('#rv').oninput=e=>{$('#rp').textContent=e.target.value+'%';snap=()=>`Red saturation ${e.target.value}% vs fellow eye`};
  ro=new ResizeObserver(draw);ro.observe($('#rc'));
}

function photoTool(el){
  let st=0,t0=0;const lm=ls.get('valm',0.3);
  el.innerHTML=`<div class="chart" id="pc" style="flex-direction:column;gap:18px"></div><div class="ctl"><button id="go" class="on">ابدأ</button><div class="lbl" id="lb"><b>—</b><span>زمن الاسترجاع</span></div></div><p class="note pad">1) حدد أحسن سطر بيقراه المريض في لوحة البعيد (آخر سطر محفوظ: ${vaLabel(lm)}). 2) الشاشة هتنوّر أبيض 10 ثواني، قرّبها من العين. 3) بعدها السطر اللي قبله هيظهر وتدوس «قريته» أول ما يقدر يقرا أغلبه. الطبيعي غالبًا أقل من 50–60 ثانية.</p>`;
  const pc=$('#pc');pc.innerHTML='<p style="color:#888;font:16px system-ui">جاهز</p>';
  $('#go').onclick=e=>{if(st===0){st=1;let n=10;pc.style.background='#fff';const tick=()=>{pc.innerHTML=`<b style="font:800 64px Figtree;color:#ddd">${n}</b>`;if(n--<=0){st=2;t0=performance.now();const h=hFor(Math.min(1,lm+.1),S.dist*1000);pc.innerHTML=`<div style="display:flex;gap:${h}px">${row('L',Math.max(1,Math.min(5,Math.floor(pc.clientWidth/(2*h))))).map(([c])=>opt('L',c,h)).join('')}</div>`;e.target.textContent='قريته';beep()}else later(tick,1000)};e.target.textContent='…';tick()}
    else if(st===2){const s=((performance.now()-t0)/1000).toFixed(1);st=0;e.target.textContent='ابدأ تاني';pc.innerHTML='';$('#lb').innerHTML=`<b>${s} s</b><span>زمن الاسترجاع</span>`;snap=()=>`Photostress recovery ${s} s`}};
}

function npcTool(el){
  el.innerHTML=`<div class="chart" id="nc" style="flex-direction:column;gap:6px"></div><div class="pad"><div class="form"><label>NPC break (سم)<input id="b" type="number" inputmode="decimal" value="6"></label><label>NPC recovery (سم)<input id="r" type="number" inputmode="decimal" value="8"></label><label>Push-up blur (سم)<input id="p" type="number" inputmode="decimal" value="12"></label><label>السن<input id="a" type="number" inputmode="decimal" value="30"></label></div><div class="res" id="rs"></div><p class="note">قرّب الهدف ببطء ناحية الأنف لحد ما يتشاف اتنين (break)، وبعّد لحد ما يرجع واحد (recovery). للتكيف: لحد ما الحروف تغبّش. الطبيعي للـ NPC أقل من 6–10 سم.</p></div>`;
  const draw=()=>{const h=hFor(.1,S.near*10);$('#nc').innerHTML=pick(SLOAN,5).map(c=>opt('L',c,h)).join('')};
  const calc=()=>{const v=k=>+$('#'+k).value||0,amp=v('p')?100/v('p'):0,exp=18.5-.3*v('a');$('#rs').innerHTML=`<div><span>Accommodation amplitude</span><b>${r1(amp)} D</b></div><div><span>المتوقع للسن (Hofstetter)</span><b>${r1(Math.max(0,exp))} D</b></div>`;snap=()=>`NPC ${v('b')}/${v('r')} cm · Amp ${r1(amp)} D (exp ${r1(exp)})`};
  el.oninput=calc;calc();ro=new ResizeObserver(draw);ro.observe($('#nc'));
}

function memTool(el){
  el.innerHTML=`<div class="chart" id="mc"></div><p class="note pad">هدف قراية للريتنوسكوبي الديناميك (فكرة MEM): حط الموبايل جنب الريتنوسكوب على مسافة القراية واطلب من المريض يقرا الكلام اللي حوالين النقطة. الموبايل مفيهوش فتحة، فبص من جنبه بأقرب ما يمكن.</p>`;
  const W=['ثلج','قمر','باب','شمس','نور','ورد','بحر','كتاب'];
  const draw=()=>{const c=$('#mc'),w=fit(c)-20,fs=Math.max(10,1.8*S.pxmm);c.innerHTML=`<svg width="${w}" height="${w}" viewBox="0 0 ${w} ${w}">${W.map((x,i)=>{const a=i*45*RAD,r=w*.32;return `<text x="${w/2+r*Math.cos(a)}" y="${w/2+r*Math.sin(a)+fs/3}" font-size="${fs}" text-anchor="middle" font-family="IBM Plex Sans Arabic">${x}</text>`}).join('')}<circle cx="${w/2}" cy="${w/2}" r="${w*.08}" fill="none" stroke="#000" stroke-width="2"/><circle cx="${w/2}" cy="${w/2}" r="3" fill="#000"/></svg>`};
  ro=new ResizeObserver(draw);ro.observe($('#mc'));
}

function motionTool(el){
  let m='pur',sp=ls.get('mosp',1),t=0,last=0,j=0,jt=0;
  el.innerHTML=`<div class="chart" id="mc"><div id="dot" style="position:absolute;width:22px;height:22px;border-radius:50%;background:#e6261f;left:0;top:0"></div></div><div class="ctl">${[['pur','Pursuit ↔'],['circ','دايرة'],['eight','∞'],['sac','Saccades'],['rnd','عشوائي']].map(([k,n])=>`<button data-m="${k}">${n}</button>`).join('')}<label>السرعة<input id="sp" type="range" min=".2" max="3" step=".1" value="${sp}"></label></div>`;
  const mc=$('#mc'),dot=$('#dot');let rp=[.5,.5];
  const btn=()=>el.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
  el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;btn()});btn();
  $('#sp').oninput=e=>{sp=+e.target.value;ls.set('mosp',sp)};
  const f=ts=>{const dt=last?(ts-last)/1000:0;last=ts;t+=dt*sp;const W=mc.clientWidth-30,H=mc.clientHeight-30;let x=.5,y=.5;
    if(m==='pur')x=.5+.5*Math.sin(t*1.5);else if(m==='circ'){x=.5+.4*Math.cos(t*1.5);y=.5+.4*Math.sin(t*1.5)}else if(m==='eight'){x=.5+.45*Math.sin(t*1.2);y=.5+.3*Math.sin(t*2.4)}
    else{jt+=dt*sp;if(jt>1){jt=0;j++;beep(660,.05);rp=m==='sac'?[j%2?.1:.9,.5]:[.1+.8*Math.random(),.1+.8*Math.random()]}[x,y]=rp}
    dot.style.transform=`translate(${5+x*W}px,${5+y*H}px)`;raf=requestAnimationFrame(f)};
  raf=requestAnimationFrame(f);
}

function kidsTool(el){
  let a=0,hue=0;
  el.innerHTML=`<div class="chart" id="kc"><svg id="pw" viewBox="-50 -50 100 100"></svg></div><p class="note pad">هدف متحرك وملوّن يشد انتباه الطفل أثناء الـ cover test أو قياس الحَوَل. المسه عشان يطلع صوت.</p>`;
  const pw=$('#pw'),kc=$('#kc');
  const size=()=>{const w=fit(kc)*.6;pw.setAttribute('width',w);pw.setAttribute('height',w)};
  kc.onclick=()=>beep(500+Math.random()*700,.15);
  const f=()=>{a+=2;hue=(hue+1)%360;pw.innerHTML=`<g transform="rotate(${a})">${[0,1,2,3,4,5].map(i=>`<path d="M0 0L40 -14A42 42 0 0 1 40 14Z" transform="rotate(${i*60})" fill="hsl(${(hue+i*60)%360} 85% 55%)"/>`).join('')}</g><circle r="9" fill="#fff"/><circle r="4" fill="#10131a"/>`;raf=requestAnimationFrame(f)};
  ro=new ResizeObserver(size);ro.observe(kc);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)f(),cancelAnimationFrame(raf);else raf=requestAnimationFrame(f);
}

function maddoxTool(el){
  let d=ls.get('mdd',1);
  el.innerHTML=`<div class="chart" id="mc" style="background:#000"></div><div class="ctl"><label>المسافة (م)<input id="md" type="number" inputmode="decimal" step=".25" value="${d}" style="width:5em"></label><span class="note" style="margin:0">1Δ = ${(d*10).toFixed(1)} مم على الشاشة</span></div><p class="note pad">المريض لابس Maddox rod على عين وبيبص على النور اللي في النص بالعينين. الرقم اللي الخط الأحمر بيعدّي عليه هو الانحراف بالبريزم (Δ). التابلت أحسن لأن المقياس بيبقى أعرض.</p>`;
  const draw=()=>{const c=$('#mc'),W=c.clientWidth,H=c.clientHeight,u=d*10*S.pxmm;let s='';
    const nx=Math.floor((W/2-10)/u),ny=Math.floor((H/2-10)/u),st=u<22?2:1;
    for(let i=-nx;i<=nx;i++){const x=W/2+i*u;s+=`<line x1="${x}" x2="${x}" y1="${H/2-(i%5?6:12)}" y2="${H/2+(i%5?6:12)}" stroke="#fff"/>`;if(i&&i%st===0)s+=`<text x="${x}" y="${H/2+28}" fill="#fff" font-size="12" text-anchor="middle" font-family="Figtree">${Math.abs(i)}</text>`}
    for(let i=-ny;i<=ny;i++){if(!i)continue;const y=H/2+i*u;s+=`<line y1="${y}" y2="${y}" x1="${W/2-(i%5?6:12)}" x2="${W/2+(i%5?6:12)}" stroke="#fff"/>`;if(i%st===0)s+=`<text x="${W/2+18}" y="${y+4}" fill="#fff" font-size="12" font-family="Figtree">${Math.abs(i)}</text>`}
    c.innerHTML=`<svg width="${W}" height="${H}"><line x1="0" x2="${W}" y1="${H/2}" y2="${H/2}" stroke="#fff" stroke-width=".6"/><line y1="0" y2="${H}" x1="${W/2}" x2="${W/2}" stroke="#fff" stroke-width=".6"/>${s}<circle cx="${W/2}" cy="${H/2}" r="7" fill="#fff"/></svg>`};
  $('#md').oninput=e=>{d=+e.target.value||1;ls.set('mdd',d);el.querySelector('.ctl .note').textContent=`1Δ = ${(d*10).toFixed(1)} مم على الشاشة`;draw()};
  ro=new ResizeObserver(draw);ro.observe($('#mc'));
}

function oknTool(el){
  let dir=1,sp=ls.get('oknsp',120),sw=ls.get('oknsw',20),pos=0,last=0,ax='x';
  el.innerHTML=`<div class="chart" id="oc"></div><div class="ctl"><button id="dl">◀</button><button id="dr">▶</button><button id="du">▲</button><button id="dd">▼</button><label>السرعة<input id="sp" type="range" min="20" max="400" value="${sp}"></label><label>العرض<input id="sw" type="range" min="5" max="60" value="${sw}"></label></div>`;
  const oc=$('#oc'),set=(a,d)=>{ax=a;dir=d};
  $('#dl').onclick=()=>set('x',-1);$('#dr').onclick=()=>set('x',1);$('#du').onclick=()=>set('y',-1);$('#dd').onclick=()=>set('y',1);
  $('#sp').oninput=e=>{sp=+e.target.value;ls.set('oknsp',sp)};$('#sw').oninput=e=>{sw=+e.target.value;ls.set('oknsw',sw)};
  const f=t=>{const dt=last?(t-last)/1000:0;last=t;pos+=dir*sp*dt;oc.style.background=`repeating-linear-gradient(${ax==='x'?90:180}deg,#000 0 ${sw}px,#fff ${sw}px ${2*sw}px)`;oc.style.backgroundPosition=ax==='x'?`${pos}px 0`:`0 ${pos}px`;raf=requestAnimationFrame(f)};const cpd=()=>{const mm=2*sw/S.pxmm,deg=Math.atan(mm/(VS.dOkn*10))*180/Math.PI;return (1/deg).toFixed(2)};const ol=document.createElement('p');ol.className='note pad';el.appendChild(ol);const ou=()=>{ol.textContent=`على بعد ${VS.dOkn} سم: الخط الواحد (أسود + أبيض) ≈ ${cpd()} cycle/degree.`};ou();$('#sw').addEventListener('input',ou);
  raf=requestAnimationFrame(f);
}

function targetTool(el){
  const T=[['fix','Fixation +'],['dig','Fixation رقم'],['red','Red target'],['dot','Small dot'],['lt','Light spot'],['white','White light'],['blue','Blue light']];let t='fix',dg=pick(DIG,1)[0],dgt=null;
  el.innerHTML=`<div class="chart" id="tc"></div><div class="ctl">${T.map(([k,n])=>`<button data-k="${k}" class="en">${n}</button>`).join('')}</div>`;
  const draw=()=>{const c=$('#tc'),w=fit(c);c.style.background=t==='blue'?'#0033ff':t==='lt'?'#000':'#fff';if(t==='lt'){c.innerHTML=`<div style="width:${VS.ltS}px;height:${VS.ltS}px;border-radius:50%;background:#fff;box-shadow:0 0 ${VS.ltS/3}px #fff;${VS.ltP==='pulse'?'animation:ltp 1.2s ease-in-out infinite':''}"></div><style>@keyframes ltp{50%{opacity:.25;transform:scale(.85)}}</style>`;el.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===t));return}if(t==='dig'){const h=hFor(VS.fxVA,S.dist*1000);c.innerHTML=`<div style="position:relative;width:${w*.6}px;height:${w*.6}px;display:flex;align-items:center;justify-content:center"><svg style="position:absolute;inset:0" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4.6" fill="none" stroke="#0a5cff" stroke-width=".3"/><path d="M5 0v2.2M5 7.8v2.2M0 5h2.2M7.8 5h2.2" stroke="#0a5cff" stroke-width=".3"/></svg>${opt('N',dg,h)}</div>`;el.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===t));return}
    c.innerHTML=t==='fix'?`<svg width="${w*.3}" height="${w*.3}" viewBox="0 0 10 10"><path d="M5 0v10M0 5h10" stroke="#000" stroke-width="1.2"/></svg>`:t==='red'?`<div style="width:${w*.45}px;height:${w*.45}px;border-radius:50%;background:#e30000"></div>`:t==='dot'?`<div style="width:${3*S.pxmm}px;height:${3*S.pxmm}px;border-radius:50%;background:#000"></div>`:'';
    el.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===t))};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{t=b.dataset.k;clearInterval(dgt);if(t==='dig'){dgt=setInterval(()=>{dg=pick(DIG.filter(x=>x!==dg),1)[0];draw()},VS.fxInt*1000);CL.push(()=>clearInterval(dgt))}draw()});
  ro=new ResizeObserver(draw);ro.observe($('#tc'));
}

function rulerTool(el){
  el.innerHTML=`<div class="chart" id="rc" style="align-items:flex-start;padding-top:20px"></div><p class="note pad">مسطرة بالمللي مضبوطة على معايرة شاشتك. للـ PD بالكاميرا شوف أداة «PD من صورة».</p>`;
  const draw=()=>{const w=$('#rc').clientWidth-20,mm=Math.floor(w/S.pxmm);let s='';
    for(let i=0;i<=mm;i++){const x=10+i*S.pxmm,l=i%10===0?40:i%5===0?28:16;s+=`<line x1="${x}" x2="${x}" y1="0" y2="${l}" stroke="#000"/>`;if(i%10===0)s+=`<text x="${x}" y="58" font-size="14" text-anchor="middle" font-family="Figtree">${i/10}</text>`}
    $('#rc').innerHTML=`<svg width="${w+20}" height="70">${s}<text x="${w}" y="58" font-size="12" text-anchor="end" font-family="Figtree" fill="#0a5cff">cm</text></svg>`};
  ro=new ResizeObserver(draw);ro.observe($('#rc'));
}

function pupilTool(el){
  el.innerHTML=`<div class="chart" id="gc" style="align-items:flex-start;padding:16px;overflow:auto"></div><p class="note pad">قارن البؤبؤ بالدواير، بالمقاس الحقيقي حسب معايرة شاشتك.</p>`;
  const draw=()=>{$('#gc').innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:center">${[2,2.5,3,3.5,4,4.5,5,5.5,6,7,8,9].map(m=>`<div style="text-align:center;font:600 13px Figtree"><div style="width:${m*S.pxmm}px;height:${m*S.pxmm}px;border-radius:50%;background:#000;margin:0 auto 6px"></div>${m}</div>`).join('')}</div>`};draw();
}

