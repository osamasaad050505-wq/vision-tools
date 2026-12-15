'use strict';
/* v2.2 additions: swipe on charts, kids targets gallery, color plates keypad, 9-gaze guide/video, Auto VA with voice. Loaded after charts/ext/ref, before main. */

/* ---------- swipe helper ---------- */
function swipe(el,h0){let x0=0,y0=0,t0=0;const h=()=>({l:VS.swX?h0.r:h0.l,r:VS.swX?h0.l:h0.r,u:VS.swY?h0.d:h0.u,d:VS.swY?h0.u:h0.d});
  el.addEventListener('touchstart',e=>{const p=e.touches[0];x0=p.clientX;y0=p.clientY;t0=Date.now()},{passive:true});
  el.addEventListener('touchend',e=>{const p=e.changedTouches[0],dx=p.clientX-x0,dy=p.clientY-y0;if(Date.now()-t0>800)return;
    if(Math.max(Math.abs(dx),Math.abs(dy))<40)return;
    const H=h(),f=Math.abs(dx)>Math.abs(dy)?(dx>0?H.r:H.l):(dy>0?H.d:H.u);if(f)f();
    el.dataset.sw=Date.now()},{passive:true});}
const swHint=m=>{if(!('ontouchstart' in window)||ls.get('swh_'+m))return;ls.set('swh_'+m,1);toast(m)};

{const _va=vaTool;vaTool=function(el,p){_va(el,p);const ch=$('#ch');if(!ch)return;
  swipe(ch,{l:()=>$('#nx').click(),r:()=>$('#nx').click(),u:()=>$('#dn').click(),d:()=>$('#up').click()});
  swHint('اسحب يمين أو شمال لتغيير الرموز، وفوق للأصغر وتحت للأكبر')}}
{const _ct=contrastTool;contrastTool=function(el){_ct(el);const c=$('#cc');if(!c)return;
  swipe(c,{l:()=>$('#nx').click(),r:()=>$('#nx').click(),u:()=>$('#dn').click(),d:()=>$('#up').click()});
  swHint('اسحب يمين أو شمال لتغيير الحروف، وفوق لتقليل الـ contrast وتحت لزيادته')}}

/* ---------- kids fixation targets (original drawings) ---------- */
const KID=[
 ['شمس','#fff4c2',`<g class="kspin">${[...Array(12)].map((_,i)=>`<rect x="-3" y="-46" width="6" height="16" rx="3" fill="#f59e0b" transform="rotate(${i*30})"/>`).join('')}</g><circle r="27" fill="#fbbf24" stroke="#d97706" stroke-width="2"/><circle cx="-9" cy="-5" r="3.5" fill="#3b2a14"/><circle cx="9" cy="-5" r="3.5" fill="#3b2a14"/><path d="M-11 7Q0 18 11 7" stroke="#3b2a14" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-17" cy="5" r="4" fill="#fb923c" opacity=".6"/><circle cx="17" cy="5" r="4" fill="#fb923c" opacity=".6"/>`],
 ['سمكة','#dbeefe',`<g class="kswim"><path d="M-34 0Q-10 -26 22 -6L38 -20L34 0L38 20L22 6Q-10 26 -34 0Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/><path d="M-6 -14Q2 -28 10 -12" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/><circle cx="-20" cy="-4" r="4" fill="#0c2a3e"/><circle cx="-21" cy="-5" r="1.3" fill="#fff"/><path d="M-30 6Q-25 9 -20 6" stroke="#0369a1" stroke-width="2" fill="none"/></g><circle cx="30" cy="-30" r="3" fill="none" stroke="#7dd3fc" stroke-width="2"/><circle cx="36" cy="-40" r="2" fill="none" stroke="#7dd3fc" stroke-width="2"/>`],
 ['نجمة','#ede9fe',`<g class="kpulse"><polygon points="0,-40 11,-13 40,-12 17,7 25,36 0,19 -25,36 -17,7 -40,-12 -11,-13" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/><circle cx="-7" cy="-2" r="3" fill="#3b2a14"/><circle cx="7" cy="-2" r="3" fill="#3b2a14"/><path d="M-6 8Q0 13 6 8" stroke="#3b2a14" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`],
 ['عربية','#e2f5ea',`<g class="kbob"><rect x="-38" y="-6" width="76" height="22" rx="8" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/><path d="M-22 -6L-14 -24H12L24 -6Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/><rect x="-10" y="-20" width="18" height="12" rx="2" fill="#e0f2fe"/><circle cx="-6" cy="-14" r="2" fill="#0f172a"/><circle cx="3" cy="-14" r="2" fill="#0f172a"/></g><g class="kspin" style="transform-origin:-22px 18px"><circle cx="-22" cy="18" r="9" fill="#1f2937"/><circle cx="-22" cy="18" r="3.5" fill="#9ca3af"/></g><g class="kspin" style="transform-origin:22px 18px"><circle cx="22" cy="18" r="9" fill="#1f2937"/><circle cx="22" cy="18" r="3.5" fill="#9ca3af"/></g>`],
 ['قطة','#fdf2e9',`<g class="kwig"><path d="M-30 -10L-26 -42L-8 -26Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 -10L26 -42L8 -26Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/><ellipse rx="34" ry="30" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/><ellipse cx="-12" cy="-4" rx="4" ry="6" fill="#1c1917"/><ellipse cx="12" cy="-4" rx="4" ry="6" fill="#1c1917"/><path d="M-3 7L3 7L0 11Z" fill="#be185d"/><path d="M0 11Q-6 17 -10 13M0 11Q6 17 10 13" stroke="#9a3412" stroke-width="2" fill="none"/><path d="M-16 9H-38M-16 13L-36 19M16 9H38M16 13L36 19" stroke="#9a3412" stroke-width="1.6"/></g>`],
 ['بالونة','#fce7f3',`<g class="kfloat"><ellipse cy="-10" rx="26" ry="32" fill="#ec4899" stroke="#9d174d" stroke-width="2.5"/><ellipse cx="-9" cy="-24" rx="6" ry="10" fill="#fbcfe8" opacity=".7"/><path d="M-4 22L4 22L0 16Z" fill="#9d174d"/><path d="M0 22Q-8 32 0 40Q8 48 0 56" stroke="#6b7280" stroke-width="2" fill="none"/><circle cx="-8" cy="-10" r="3" fill="#500724"/><circle cx="8" cy="-10" r="3" fill="#500724"/><path d="M-7 0Q0 6 7 0" stroke="#500724" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`],
 ['صاروخ','#e0e7ff',`<g class="kbob"><path d="M0 -44Q18 -26 16 12H-16Q-18 -26 0 -44Z" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/><circle cy="-12" r="8" fill="#60a5fa" stroke="#334155" stroke-width="2.5"/><path d="M-16 0L-28 20L-16 14ZM16 0L28 20L16 14Z" fill="#ef4444" stroke="#334155" stroke-width="2"/><path class="kflame" d="M-9 14Q0 44 9 14Z" fill="#f97316"/></g>`],
 ['ضفدع','#e7f6dc',`<g class="khop"><ellipse cy="8" rx="34" ry="24" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><circle cx="-15" cy="-14" r="11" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><circle cx="15" cy="-14" r="11" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><circle cx="-15" cy="-14" r="5" fill="#fff"/><circle cx="15" cy="-14" r="5" fill="#fff"/><circle cx="-14" cy="-13" r="2.6" fill="#052e16"/><circle cx="16" cy="-13" r="2.6" fill="#052e16"/><path d="M-16 10Q0 24 16 10" stroke="#166534" stroke-width="3" fill="none" stroke-linecap="round"/></g>`],
 ['نحلة','#fef9c3',`<g class="kbuzz"><ellipse cx="-6" cy="-22" rx="12" ry="16" fill="#e0f2fe" opacity=".85" stroke="#7dd3fc" stroke-width="2" transform="rotate(-20 -6 -22)"/><ellipse cx="8" cy="-22" rx="12" ry="16" fill="#e0f2fe" opacity=".85" stroke="#7dd3fc" stroke-width="2" transform="rotate(20 8 -22)"/><ellipse rx="30" ry="20" fill="#facc15" stroke="#1c1917" stroke-width="2.5"/><path d="M-10 -19V19M4 -20V20" stroke="#1c1917" stroke-width="7"/><circle cx="-21" cy="-4" r="3" fill="#1c1917"/><path d="M30 0L40 0" stroke="#1c1917" stroke-width="3"/></g>`],
 ['دوّارة','#f1f5f9',`<g class="kspin">${[0,1,2,3,4,5].map(i=>`<path d="M0 0L40 -14A42 42 0 0 1 40 14Z" transform="rotate(${i*60})" fill="hsl(${i*60} 85% 55%)"/>`).join('')}</g><circle r="9" fill="#fff"/><circle r="4" fill="#10131a"/>`]];
const KCSS=`<style>.kspin{animation:ksp 3s linear infinite;transform-origin:0 0}.kswim{animation:ksw 2.4s ease-in-out infinite}.kpulse{animation:kpl 1.6s ease-in-out infinite}.kbob{animation:kbo 1.2s ease-in-out infinite}.kwig{animation:kwi 1.8s ease-in-out infinite}.kfloat{animation:kfl 2.6s ease-in-out infinite}.khop{animation:kho 1.4s ease-in-out infinite}.kbuzz{animation:kbz .25s linear infinite alternate}.kflame{animation:kpl .3s linear infinite alternate}
@keyframes ksp{to{transform:rotate(360deg)}}@keyframes ksw{50%{transform:translateX(8px) rotate(-4deg)}}@keyframes kpl{50%{transform:scale(1.12)}}@keyframes kbo{50%{transform:translateY(-4px)}}@keyframes kwi{25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}@keyframes kfl{50%{transform:translateY(-10px)}}@keyframes kho{40%{transform:translateY(-12px) scaleY(1.05)}60%{transform:translateY(0) scaleY(.95)}}@keyframes kbz{to{transform:translate(2px,-2px)}}
@media(prefers-reduced-motion:reduce){[class^=k]{animation:none!important}}</style>`;
const SND=[[523,659,784],[392,330,262],[660,880],[440,554,659,880],[300,600],[784,659,523,659],[880,988,1047],[262,392,262],[600,500,600,500],[523,784]];
function kidsTool(el){
  let i=ls.get('kidi',0)%KID.length,auto=false,at=null;
  el.innerHTML=`${KCSS}<div class="chart" id="kc" style="transition:background .3s"><svg id="kv" viewBox="-50 -50 100 100"></svg></div><div class="ctl"><button id="kp">◀ السابق</button><div class="lbl" id="kn"></div><button id="kx">التالي ▶</button><button id="ka">تغيير تلقائي</button><button id="ks" class="on">صوت</button></div><p class="note pad">رسومات متحركة من تصميم التطبيق تشد انتباه الطفل أثناء الـ cover test وقياس الحَوَل. المس الرسمة عشان يطلع صوت، واسحب يمين أو شمال للتغيير.</p>`;
  const kc=$('#kc'),kv=$('#kv');let snd=VS.kidsSnd;$('#ks').classList.toggle('on',snd);
  const play=()=>{if(!snd)return;SND[i%SND.length].forEach((f,j)=>TM.push(setTimeout(()=>beep(f,.14),j*150)))};
  const show=()=>{const k=KID[i];kc.style.background=k[1];kv.innerHTML=k[2];$('#kn').innerHTML=`<b>${k[0]}</b><span>${i+1}/${KID.length}</span>`;ls.set('kidi',i)};
  const size=()=>{const w=fit(kc)*.7;kv.setAttribute('width',w);kv.setAttribute('height',w)};
  const go=d=>{i=(i+d+KID.length)%KID.length;show();play()};
  $('#kp').onclick=()=>go(-1);$('#kx').onclick=()=>go(1);
  $('#ka').onclick=e=>{auto=!auto;e.target.classList.toggle('on',auto);clearInterval(at);if(auto){at=setInterval(()=>go(1),VS.kidsT*1000);CL.push(()=>clearInterval(at))}};if(VS.kidsAuto)$('#ka').click();
  $('#ks').onclick=e=>{snd=!snd;e.target.classList.toggle('on',snd)};
  kc.onclick=()=>{if(Date.now()-(+kc.dataset.sw||0)<400)return;play()};
  swipe(kc,{l:()=>go(1),r:()=>go(-1)});
  acts={nx:()=>go(1),up:()=>go(-1),dn:()=>go(1)};
  show();ro=new ResizeObserver(size);ro.observe(kc);
}

/* ---------- color plates with keypad ---------- */
function colorTool(el){
  let ans='',typed='';const plates=[];
  el.innerHTML=`<div class="chart" id="pc"><canvas id="cv"></canvas></div><div class="ctl"><div class="lbl" id="lb"></div><button id="sh">الإجابة</button><button id="kend" style="background:var(--red);color:#fff;border-color:var(--red)">إنهاء · النتيجة</button></div>
  <div class="pad" style="padding-top:8px"><div style="display:flex;gap:8px;align-items:center;justify-content:center;margin-bottom:8px"><span style="color:var(--mute)">المريض قال:</span><b id="ty" dir="ltr" style="font-size:26px;min-width:60px;text-align:center">—</b><button id="kb">⌫</button></div>
  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:360px;margin:0 auto">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}" style="font-size:22px;min-height:52px">${n}</button>`).join('')}<button id="kz">مش شايف</button><button data-n="0" style="font-size:22px">0</button><button id="kok" class="on">تأكيد</button></div><div id="kres"></div>
  <p class="note">لوحات نقط بتتولد بالكمبيوتر بألوان قريبة من لوحات الـ red-green. للفرز المبدئي والتدريب، ومش بديل عن Ishihara المطبوعة. اسحب يمين أو شمال للوحة جديدة.</p></div>`;
  const F=['#e07b4f','#d9693c','#ef9a6a','#e8885a','#cf6f4a'],B=['#9aae5c','#b3b86a','#86a04f','#c2bd73','#a3a65c'];
  const lb=()=>{const c=plates.filter(p=>p[0]===p[1]).length;$('#lb').innerHTML=`<b>${c}/${plates.length}</b><span>لوحة ${plates.length+1}</span>`;snap=()=>`Color plates ${c}/${plates.length} correct`};
  const gen=()=>{const cv=$('#cv'),c=$('#pc'),s=fit(c)-16,dpr=devicePixelRatio||1;if(s<60)return;
    cv.width=cv.height=s*dpr;cv.style.width=cv.style.height=s+'px';const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
    ans=String(rnd([2,3,5,6,7,8,12,15,16,29,42,45,57,74,97]));
    const m=document.createElement('canvas');m.width=m.height=200;const mx=m.getContext('2d');mx.font='bold 120px Arial';mx.textAlign='center';mx.textBaseline='middle';mx.fillText(ans,100,108);const md=mx.getImageData(0,0,200,200).data;
    const R=s/2,dots=[];let tries=0;
    while(tries++<9000&&dots.length<1100){const r=s*(.008+Math.random()*.018),a=Math.random()*6.283,d=Math.sqrt(Math.random())*(R-r-2),px=R+d*Math.cos(a),py=R+d*Math.sin(a);
      if(dots.some(o=>(o[0]-px)**2+(o[1]-py)**2<(o[2]+r+1)**2))continue;dots.push([px,py,r])}
    x.fillStyle='#fff';x.fillRect(0,0,s,s);
    dots.forEach(([px,py,r])=>{const ix=Math.floor(px/s*200),iy=Math.floor(py/s*200),inF=md[(iy*200+ix)*4+3]>128;x.fillStyle=rnd(inF?F:B);x.beginPath();x.arc(px,py,r,0,7);x.fill()});lb()};
  const upd=()=>{$('#ty').textContent=typed||'—'};
  const answer=said=>{plates.push([ans,said]);beep(said===ans?880:330,.06);typed='';upd();gen()};
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(typed.length<2)typed+=b.dataset.n;upd()});
  $('#kb').onclick=()=>{typed=typed.slice(0,-1);upd()};
  $('#kok').onclick=()=>{if(!typed){toast('اكتب الرقم الأول');return}answer(typed)};
  $('#kz').onclick=()=>answer('—');$('#sh').onclick=()=>toast('الرقم: '+ans);
  swipe($('#pc'),{l:gen,r:gen});
  $('#kend').onclick=()=>{const c=plates.filter(p=>p[0]===p[1]).length;
    $('#kres').innerHTML=`<div class="res" style="margin-top:10px"><div><span>النتيجة</span><b>${c}/${plates.length}</b><span>لوحات صح</span></div></div>${plates.length?tbl(['#','الرقم','قال'],plates.map((p,j)=>[j+1,p[0],p[1]+(p[1]===p[0]?' ✓':' ✗')])):''}`;
    $('#kres').scrollIntoView({behavior:'smooth'})};
  keys=e=>{if(/^[0-9]$/.test(e.key)){if(typed.length<2)typed+=e.key;upd()}else if(e.key==='Enter')$('#kok').click();else if(e.key==='Backspace')$('#kb').click()};
  requestAnimationFrame(gen);
}

/* ---------- 9-gaze: eye guide overlay + frames from a video ---------- */
{const _g9=g9Tool;g9Tool=function(el){_g9(el);const lvb=$('#lvb');if(!lvb)return;
  lvb.style.position='relative';
  lvb.insertAdjacentHTML('afterbegin',`<div style="position:absolute;left:8%;right:8%;top:22%;height:26%;border:3px solid #7dd3fc;border-radius:14px;z-index:2;pointer-events:none;display:flex;justify-content:space-around;align-items:center"><i style="width:28%;height:55%;border:2px dashed #e2e8f0;border-radius:50%"></i><i style="width:28%;height:55%;border:2px dashed #e2e8f0;border-radius:50%"></i></div><div style="position:absolute;top:50%;width:100%;text-align:center;color:#7dd3fc;font-size:13px;z-index:2;pointer-events:none">العينين جوه الإطار · 40–60 سم</div>`);
  const bar=el.querySelector('#lv').parentElement;
  bar.insertAdjacentHTML('beforeend',`<label class="btn" style="display:inline-flex;align-items:center;padding:0 14px;border:1px solid var(--line);border-radius:10px;min-height:44px;cursor:pointer">من فيديو<input id="gvf" type="file" accept="video/*" hidden></label>`);
  $('#out').insertAdjacentHTML('beforebegin',`<div id="gvb" hidden style="margin-top:10px"><video id="gvv" playsinline muted style="width:100%;max-height:45vh;background:#000;border-radius:12px"></video><input id="gvs" type="range" min="0" max="1000" value="0" style="width:100%"><div class="ctl" style="border:0"><button id="gvc" class="on">خد الصورة دي للاتجاه الجاي</button><button id="gvx">قفل الفيديو</button></div><p class="note">شغّل الفيديو أو حرّك الشريط، ولما المريض يبص في الاتجاه المطلوب دوس على الزرار.</p></div>`);
  const v=$('#gvv');
  $('#gvf').onchange=e=>{const f=e.target.files[0];if(!f)return;v.src=URL.createObjectURL(f);$('#gvb').hidden=false;v.onloadedmetadata=()=>{v.currentTime=0}};
  $('#gvs').oninput=e=>{if(v.duration)v.currentTime=v.duration*e.target.value/1000};
  $('#gvx').onclick=()=>{v.pause();v.removeAttribute('src');v.load();$('#gvb').hidden=true};
  $('#gvc').onclick=()=>{if(!v.videoWidth)return;const slots=[...el.querySelectorAll('#g [data-k]')],empty=slots.find(s=>!s.closest('label').style.background.includes('url('));
    if(!empty){toast('كل الاتجاهات اتملت');return}
    const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
    c.toBlob(b=>{const dt=new DataTransfer();dt.items.add(new File([b],'f.jpg',{type:'image/jpeg'}));empty.files=dt.files;empty.dispatchEvent(new Event('change'));beep(700,.06)},'image/jpeg',.92)};
}}

/* ---------- Auto VA (tumbling E) with voice ---------- */
const AVW={ar:{up:['فوق','اعلى','أعلى','لفوق','فوء'],down:['تحت','اسفل','أسفل','لتحت'],right:['يمين','اليمين'],left:['شمال','يسار','الشمال','اليسار'],skip:['مش شايف','مش عارف','مش واضح','تخطي','سكيب','مشوفتش','مش باين','لا']},
 en:{up:['up','op','app'],down:['down','dawn','town'],right:['right','write','ride','rite'],left:['left','lift','laughed'],skip:['skip','pass','next',"can't",'cannot','dont know',"don't know"]}};
const AVN={ar:{'0':['صفر','زيرو'],'1':['واحد'],'2':['اتنين','اثنين','إتنين'],'3':['تلاته','تلاتة','ثلاثة','ثلاثه'],'4':['اربعه','اربعة','أربعة','أربعه'],'5':['خمسه','خمسة'],'6':['سته','ستة'],'7':['سبعه','سبعة'],'8':['تمانيه','تمانية','ثمانية','ثمانيه'],'9':['تسعه','تسعة']},en:{'0':['zero','oh'],'1':['one'],'2':['two','to','too'],'3':['three','tree'],'4':['four','for'],'5':['five'],'6':['six'],'7':['seven'],'8':['eight'],'9':['nine']}};
const AVI={ar:{C:'بص على الدايرة، وقول الفتحة بتاعتها فين: فوق، تحت، يمين، ولا شمال. ولو مش شايفها قول مش شايف.',N:'بص على الرقم وقوله. ولو مش شايفه قول مش شايف.'},en:{C:'Look at the ring and say where the gap is: up, down, left or right. If you cannot see it, say skip.',N:'Read the number out loud. If you cannot see it, say skip.'}};
const AVT={ar:{intro:'بص على حرف E، وقول هو بيشاور فين: فوق، تحت، يمين، ولا شمال. ولو مش شايفه قول مش شايف.',try:'تجربة',start:'يلا نبدأ',again:'قول تاني',done:'خلصنا، شكرًا'},
 en:{intro:'Look at the E and say which way it points: up, down, left or right. If you cannot see it, say skip.',try:'Practice',start:"Let's start",again:'Say it again',done:'All done, thank you'}};
const CAP=()=>window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()?Capacitor:null;
const capPl=n=>{const C=CAP();if(!C)return null;return (C.Plugins&&C.Plugins[n])||(C.registerPlugin&&C.registerPlugin(n))||null};
function say(text,lang){return new Promise(res=>{const T=capPl('TextToSpeech');
  if(T){T.speak({text,lang:lang==='ar'?'ar-EG':'en-US',rate:.95}).then(res,res);return}
  if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang=lang==='ar'?'ar-EG':'en-US';u.rate=.95;u.onend=u.onerror=()=>res();speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(res,9000)}else res()})}
async function listen(lang){const L=lang==='ar'?'ar-EG':'en-US',P=capPl('SpeechRecognition');
  if(P){try{const p=await P.requestPermissions();if(p&&p.speechRecognition&&p.speechRecognition!=='granted')throw 'perm';const r=await P.start({language:L,maxResults:5,partialResults:false,popup:false});return (r&&r.matches)||[]}catch(e){if(e==='perm')throw e;return []}}
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)throw 'nosr';
  return new Promise(res=>{const r=new SR();r.lang=L;r.maxAlternatives=5;r.interimResults=false;let got=[];r.onresult=e=>{got=[...e.results[0]].map(x=>x.transcript)};r.onend=()=>res(got);r.onerror=()=>res([]);rec=r;try{r.start()}catch(e){res([])}})}
const voiceOK=()=>!!(capPl('SpeechRecognition')||window.SpeechRecognition||window.webkitSpeechRecognition);
function parseAns(ms,lang,num){const W=AVW[lang],norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();
  if(num){for(const m of ms){const s=norm(m);if(W.skip.some(w=>s.includes(norm(w))))return 'skip';const d=s.match(/\d/);if(d)return d[0];for(const k in AVN[lang])if(AVN[lang][k].some(w=>s.split(/\s+/).includes(norm(w))))return k}return null}
  for(const m of ms){const s=norm(m);for(const k of ['skip','up','down','right','left'])if(W[k].some(w=>s.includes(norm(w))))return k}return null}
function avaTool(el){
  const st=Object.assign({ot:'E',eye:'OD',gl:VS.avaGl==='none'?'without':VS.avaGl,mode:VS.avaKey?'both':'voice',lang:'ar',tts:true,dist:VS.avaDist,lock:VS.avaLock},ls.get('ava',{}));
  const sel=(id,lab,opts,v)=>`<label>${lab}<select id="${id}">${opts.map(([k,n])=>`<option value="${k}"${k===v?' selected':''}>${n}</option>`).join('')}</select></label>`;
  el.innerHTML=`<div class="pad" style="max-width:640px"><p style="margin-top:0">اختبار نظر تلقائي (حرف E، أو حلقة Landolt C، أو أرقام): التطبيق بيعرض الرمز، والمريض يجاوب بصوته أو بالزراير، والتطبيق بيصغّر المقاس لوحده ويحسب النتيجة.</p>
  <div class="form">${sel('aot','الرموز',[['E','Tumbling E'],['C','Landolt C'],['N','أرقام (Numbers)']],st.ot)}${sel('ae','العين',[['OD','يمين (OD)'],['OS','شمال (OS)'],['OU','الاتنين (OU)']],st.eye)}${sel('ag','النضارة',[['without','من غير نضارة'],['with','بالنضارة'],['both','من غير وبعدين بالنضارة'],['ph','Pinhole']],st.gl)}
  ${sel('am','المريض بيجاوب',[['voice','بالصوت'],['keys','بالزراير'],['both','الاتنين']],st.mode)}${sel('al','لغة المريض',[['ar','عربي'],['en','English']],st.lang)}
  <label style="display:flex;gap:8px;align-items:center;flex-direction:row"><input id="at" type="checkbox" style="width:22px;height:22px;min-height:0"${st.tts?' checked':''}>تعليمات بالصوت</label>
  ${STANDALONE?`<label style="display:flex;gap:8px;align-items:center;flex-direction:row"><input id="adm" type="checkbox" style="width:22px;height:22px;min-height:0"${st.dist?' checked':''}>قيس مسافة المريض بالكاميرا الأمامية في الأول</label>`:''}
  <label style="display:flex;gap:8px;align-items:center;flex-direction:row"><input id="alk" type="checkbox" style="width:22px;height:22px;min-height:0"${st.lock?' checked':''}>اقفل الاختبار (الخروج بالضغط 3 ثواني على الشاشة)</label></div>
  <p class="note">المسافة: <b dir="ltr">${S.dist} m</b> (من <a href="#cal">المعايرة</a>). ${S.cal?'':'<b style="color:var(--red)">الشاشة مش متعايرة، فالمقاسات مش مضبوطة.</b>'} كل مقاس فيه 5 محاولات، ولو المريض جاوب 3 صح بننزل للأصغر.</p>
  ${voiceOK()?'':'<p class="note" style="color:var(--red)">التعرّف على الصوت مش متاح على الجهاز ده، فاستخدم الزراير.</p>'}
  <div class="ctl" style="border:0;padding:0"><button id="ago" class="on" style="min-width:140px">▶ ابدأ</button></div></div>`;
  $('#ago').onclick=async()=>{const o={ot:$('#aot').value,eye:$('#ae').value,gl:$('#ag').value,mode:$('#am').value,lang:$('#al').value,tts:$('#at').checked,dist:!!($('#adm')&&$('#adm').checked),lock:$('#alk').checked};ls.set('ava',o);
    if(o.gl==='both'){o.gl='without';o.chain=true}
    if(o.dist){const d=await measureD();if(d)o.dmm=d*10}
    run(o)};
  function measureD(){return new Promise(res=>{
    el.innerHTML=`<div class="pad" style="max-width:640px;text-align:center"><p style="margin-top:0">خلّي المريض يقعد مكانه ويبص للشاشة. لما المسافة تثبت 5 ثواني، الاختبار هيبدأ بالمقاس المظبوط ليها.</p><video id="mv" playsinline muted style="width:180px;border-radius:12px;transform:scaleX(-1)"></video><div class="res"><div><span>المسافة</span><b id="md">—</b><span id="ms"></span></div></div><div class="ctl" style="border:0"><button id="mk">تخطّي واستعمل ${S.dist} m</button></div><p class="note">قياس المسافة بالكاميرا تقريبي، وبيبقى أقل دقة كل ما المريض يبعد. المسافة دي للاختبار ده بس، ومش بتغيّر المعايرة.</p></div>`;
    let d=null,ref=0,t0=0,done=false;const end=v=>{if(done)return;done=true;stopStream();cancelAnimationFrame(raf);res(v)};
    $('#mk').onclick=()=>end(null);CL.push(()=>end(null));
    faceRun($('#mv'),'user',(r,W,H)=>{const l=r.faceLandmarks&&r.faceLandmarks[0];if(!l)return;const x=faceDist(l,W,H);d=d?d*.85+x*.15:x;const now=Date.now();
      if(!ref||Math.abs(d-ref)/ref>.05){ref=d;t0=now}const left=Math.max(0,5-(now-t0)/1000);$('#md').textContent=fmtD(d);$('#ms').textContent=left>0?`ثابت… ${left.toFixed(0)}`:'تمام';if(left<=0)end(d)},m=>{if(m){toast(m);end(null)}})})}
  function run(o){
    if(o.mode!=='keys'&&!voiceOK())o.mode='keys';
    const T=AVT[o.lang];let alive=true;CL.push(()=>{alive=false;try{const P=capPl('SpeechRecognition');P&&P.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}});
    el.innerHTML=`<div class="chart" id="avc" style="flex-direction:column;gap:14px"><div id="avt" style="font-size:15px;color:#555;text-align:center"></div><div id="avo"></div><div id="avs" style="font-size:14px;color:#777;min-height:20px"></div></div>
    <div class="ctl" id="avk"${o.mode==='voice'?' hidden':''}>${o.ot==='N'?SETS.N.map(d=>`<button data-a="${d}" class="en">${d}</button>`).join(''):'<button data-a="up">▲ فوق</button><button data-a="left">◀ شمال</button><button data-a="right">يمين ▶</button><button data-a="down">▼ تحت</button>'}<button data-a="skip">مش شايف</button></div>
    <div class="ctl"><div class="lbl" id="avl"></div><button id="avq">إيقاف</button></div>`;
    const c=$('#avc'),dmm=o.dmm||S.dist*1000,maxLm=(()=>{for(let l=1;l>=-.3;l=+(l-.1).toFixed(1))if(hFor(l,dmm)<=fit(c)*.55)return l;return -.3})();
    let ch=null,lm=maxLm,dir=0,pend=null,lvl={n:0,ok:0},hist=[],total=0;
    const DIRS=['right','down','left','up'];
    const ot=o.ot||'E',draw=(L,label)=>{dir=Math.floor(Math.random()*4);if(ot==='N'){let c;do c=SETS.N[Math.floor(Math.random()*SETS.N.length)];while(c===ch&&SETS.N.length>1);ch=c}const h=hFor(L,dmm);$('#avo').innerHTML=`<div style="border:${h/5}px solid transparent;line-height:0">${opt(ot,ch,h,dir)}</div>`;$('#avt').textContent=label||'';
      $('#avl').innerHTML=`<b>${vaLabel(L)}</b><span>logMAR ${L.toFixed(1)} · ${o.eye}</span>`};
    const ask=()=>new Promise(res=>{pend=res;
      if(o.mode!=='keys')(async()=>{for(let k=0;k<2&&alive&&pend===res;k++){$('#avs').textContent='🎙️ بسمع…';try{const ms=await listen(o.lang);const a=parseAns(ms,o.lang,ot==='N');if(a&&pend===res){pend=null;$('#avs').textContent='';res(a);return}$('#avs').textContent=T.again;if(o.tts&&k===0)await say(T.again,o.lang)}catch(e){$('#avs').textContent=e==='perm'?'مفيش إذن للمايك، استخدم الزراير':'الصوت مش متاح، استخدم الزراير';$('#avk').hidden=false;return}}})()});
    el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(pend){const r=pend;pend=null;r(b.dataset.a)}});
    keys=e=>{const m=ot==='N'?(/^\d$/.test(e.key)?e.key:e.key===' '?'skip':null):{ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',' ':'skip'}[e.key];if(m&&pend){const r=pend;pend=null;r(m)}};
    if(o.lock){window.vtLock=true;CL.push(()=>{window.vtLock=false});let ht=null;const hold=e=>{ht=setTimeout(()=>{window.vtLock=false;alive=false;finish(true)},3000)},rel=()=>clearTimeout(ht);[c,$('#avq')].forEach(x=>{x.addEventListener('pointerdown',hold);x.addEventListener('pointerup',rel);x.addEventListener('pointerleave',rel)});$('#avq').textContent='إيقاف (اضغط 3 ث)'}
    $('#avq').onclick=()=>{if(o.lock){toast('الاختبار مقفول: اضغط على الشاشة 3 ثواني للخروج');return}alive=false;finish(true)};
    const correct=a=>{if(ot==='N')return a===ch;let want=DIRS[dir];if(S.mirror)want=want==='left'?'right':want==='right'?'left':want;return a===want};
    function finish(stopped){alive=false;pend=null;window.vtLock=false;
      const passed=hist.filter(x=>x.ok>=3),best=passed.length?Math.min(...passed.map(x=>x.lm)):null;
      const lbl=best===null?`أقل من ${vaLabel(maxLm)}`:vaLabel(best),lbl2=hist.length?(maxLm+.1-.02*total).toFixed(2):'—';
      const dtx=o.dmm?fmtD(o.dmm/10)+' (camera)':S.dist+' m',one=`${o.gl}: ${lbl}${best!==null?` (logMAR ${best.toFixed(1)}; letter score ${lbl2})`:''}`;
      snap=()=>`Auto VA ${o.eye} ${o.prev?o.prev.one+' | ':''}${one} @ ${dtx}, ${{E:'tumbling E',C:'Landolt C',N:'numbers'}[ot]}`;
      if(o.chain&&!stopped){const o2={...o,gl:'with',chain:false,prev:{one,lbl}};el.innerHTML=`<div class="pad" style="text-align:center;max-width:640px"><div class="res"><div><span>من غير نضارة</span><b>${lbl}</b></div></div><p style="font-size:20px">خلّي المريض يلبس النضارة</p><div class="ctl" style="border:0"><button id="avc2" class="on">كمّل بالنضارة ▶</button></div></div>`;$('#avc2').onclick=()=>run(o2);if(o.tts)say(o.lang==='ar'?'البس النضارة دلوقتي':'Please put on your glasses now',o.lang);return}
      el.innerHTML=`<div class="pad" style="max-width:640px"><div class="res">${o.prev?`<div><span>${o.eye} · من غير نضارة</span><b>${o.prev.lbl}</b></div>`:''}<div><span>${o.eye} · ${{without:'من غير نضارة',with:'بالنضارة',ph:'Pinhole'}[o.gl]}</span><b>${lbl}</b><span>${best!==null?'logMAR '+best.toFixed(1):'قرّب المسافة وأعد الاختبار'}</span></div><div><span>بالحرف (letter score)</span><b dir="ltr">${lbl2}</b><span>logMAR</span></div></div>
      ${tbl(['المقاس','صح من المحاولات'],hist.map(x=>[`${vaLabel(x.lm)} (${x.lm.toFixed(1)})`,`${x.ok}/${x.n}`]))}
      <p class="note">${stopped?'الاختبار اتوقف قبل ما يخلص. ':''}النتيجة = أصغر مقاس جاوب فيه 3 من 5 صح. والـ letter score = logMAR البداية + 0.1 − 0.02 × كل الإجابات الصح. ده فحص مبدئي ومش بديل عن الكشف. دوس «حفظ» فوق عشان تسجّل النتيجة.</p>
      <div class="ctl" style="border:0;padding:0"><button id="avr" class="on">اختبار تاني</button></div></div>`;
      $('#avr').onclick=()=>avaTool(el);if(o.tts)say(T.done,o.lang)}
    (async()=>{
      draw(maxLm,T.try);if(o.tts)await say(ot==='E'?T.intro:AVI[o.lang][ot],o.lang);if(!alive)return;
      await ask();if(!alive)return;
      if(o.tts)await say(T.start,o.lang);
      while(alive){lvl={lm,n:0,ok:0};
        while(alive&&lvl.n<5&&lvl.n-lvl.ok<3&&lvl.ok<3){draw(lm,`${lvl.n+1}/5`);const a=await ask();if(!alive)return;lvl.n++;if(a!=='skip'&&correct(a)){lvl.ok++;total++}beep(a!=='skip'&&correct(a)?880:330,.05)}
        if(lvl.ok>=3)total+=5-lvl.n;
        hist.push({...lvl});if(lvl.ok<3||lm<=-.3)break;lm=+(lm-.1).toFixed(1)}
      if(alive)finish(false)})();
  }
}
