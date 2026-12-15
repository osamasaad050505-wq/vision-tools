'use strict';
const SL={
C:'<path d="M4.949 2A2.5 2.5 0 1 0 4.949 3H3.914A1.5 1.5 0 1 1 3.914 2Z"/>',
D:'<path d="M0 0H3A2 2 0 0 1 5 2V3A2 2 0 0 1 3 5H0ZM1 1V4H3A1 1 0 0 0 4 3V2A1 1 0 0 0 3 1Z"/>',
E:'<path d="M0 0H5V1H1V2H4V3H1V4H5V5H0Z"/>',
F:'<path d="M0 0H5V1H1V2H4V3H1V5H0Z"/>',
H:'<path d="M0 0H1V2H4V0H5V5H4V3H1V5H0Z"/>',
K:'<path d="M0 0H1V2.35L3.65 0H5L2.35 2.35L5 5H3.6L1.62 3L1 3.55V5H0Z"/>',
L:'<path d="M0 0H1V4H5V5H0Z"/>',
N:'<path d="M0 5V0H1.1L4 3.5V0H5V5H3.9L1 1.5V5Z"/>',
O:'<path d="M0 2.5A2.5 2.5 0 1 0 5 2.5A2.5 2.5 0 1 0 0 2.5ZM1 2.5A1.5 1.5 0 1 1 4 2.5A1.5 1.5 0 1 1 1 2.5Z"/>',
P:'<path d="M0 0H3.5A1.5 1.5 0 0 1 3.5 3H1V5H0ZM1 1V2H3.5A.5 .5 0 0 0 3.5 1Z"/>',
R:'<path d="M0 0H3.5A1.5 1.5 0 0 1 4.1 2.875L5 5H3.9L3.05 3H1V5H0ZM1 1V2H3.5A.5 .5 0 0 0 3.5 1Z"/>',
S:'<path d="M4.5 1.5A1 1 0 0 0 3.5 .5H1.5A1 1 0 0 0 1.5 2.5H3.5A1 1 0 0 1 3.5 4.5H1.5A1 1 0 0 1 .5 3.5" fill="none" stroke="currentColor" stroke-width="1"/>',
T:'<path d="M0 0H5V1H3V5H2V1H0Z"/>',
V:'<path d="M0 0H1.08L2.5 3.55L3.92 0H5L3 5H2Z"/>',
Z:'<path d="M0 0H5V1L1.56 4H5V5H0V4L3.44 1H0Z"/>'};
const gl=(ch,col)=>`<g fill="${col}" fill-rule="evenodd" style="color:${col}">${SL[ch]}</g>`;
const glAt=(ch,x,y,s,col='#10131a')=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 5 5">${gl(ch,col)}</svg>`;
const $=s=>document.querySelector(s);
const ls={get(k,d){try{const v=localStorage.getItem('vt_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('vt_'+k,JSON.stringify(v))}catch(e){}}};
const S={pxmm:ls.get('pxmm',3.78),cal:ls.get('cal',false),dist:ls.get('dist',3),near:ls.get('near',40),mirror:ls.get('mirror',false)};
const save=()=>{for(const k in S)ls.set(k,S[k])};
const sg=(x,d=2)=>(x>0?'+':x<0?'−':'')+Math.abs(x).toFixed(d);
const r1=(x,d=2)=>(+x).toFixed(d);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RAD=Math.PI/180, arc5=Math.tan(5/60*RAD);
const SN6=[60,48,38,30,24,19,15,12,9.5,7.5,6,4.8,3.8,3];
const SN20=[200,160,125,100,80,63,50,40,32,25,20,16,12.5,10];
const nearest=(a,x)=>a.reduce((p,c)=>Math.abs(c-x)<Math.abs(p-x)?c:p);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const pick=(a,n)=>{const o=[];let g=0;while(o.length<n&&g++<500){const c=rnd(a);if(o[o.length-1]!==c&&(!o.includes(c)||a.length<n))o.push(c)}return o};
const fit=el=>Math.min(el.clientWidth,el.clientHeight);
let ro=null,raf=0,keys=null,snap=null,TM=[],ac=null,stream=null,rec=null,pendingImg=null,remoteApply=null,rUI=null,acts=null,learnCb=null,keySpy=null,CL=[];
const APP_VER='2.11',NOTES='جديد في 2.11: ملفات المرضى مع تقرير PDF بشعار العيادة، والقياس التلقائي للنظر بحلقة Landolt C وبالأرقام كمان، وشرح بالصوت وصورة تبعتها للمريض في «رسومات للمريض»، وألوان وحجم خط للواجهة، والملفات بتتحفظ وتتشارك من جوه التطبيق. — 2.10: جديد في 2.10: تصحيحات بعد مراجعة المحتوى: نتيجة ZEDS بالتفصيل، وسؤال الـ ROP، وتوقيت السيلان عند حديث الولادة، والـ infantile esotropia تحت 4 شهور، واختيار نص أو تلت التكيف في حاسبة الـ add، وتوضيح Prentice، وعدد مرات تدليك كيس الدموع. — 2.9: جديد في 2.9: العرض على تابلت أو تليفزيون: افتح الموقع على الشاشة الكبيرة ودوس «شاشة العرض»، وعلى الموبايل «امسح الـ QR» من جوه التطبيق، والشاشة بتدخل ملء الشاشة ووضع اللوحة. — 2.8: جديد في 2.8: شاشة «إعدادات اللوحات والاختبارات»: أول سطر، والسطور اللي تظهر، وعدد الرموز، وطريقة كتابة الإبصار، وإطار crowding، ومؤشر تحت الرمز، وإخفاء أنواع اللوحات، والمسافات لكل اختبار، والأحمر على أنهي عين، وهدف تثبيت برقم بيتغير، ونقطة نور، وإعدادات أطفال. الـ Auto VA: من غير وبعدين بالنضارة، وقياس المسافة بالكاميرا، وقفل الاختبار. الشاشة تفضل صاحية والسطوع 100% وقت الاختبارات. ريموت: وظايف جديدة وقايمة بكل الأزرار. وضع اللوحة للتابلت. التاريخ والفلاش في صور الـ 9 اتجاهات. و15 موضوع جديد في تثقيف المريض. واتصلح تفسير Worth 4 dot. — 2.7: جديد في 2.7: في الإعدادات بقى فيه «فيه تحديث جديد؟»، و«شارك التطبيق» (واتساب أو نسخ اللينك)، وبحث جوه الإعدادات. وأداة تثقيف المريض زاد فيها 10 مواضيع برسومات جديدة: جفاف العين، والرمد، والقرنية المخروطية، والعوائم، وانفصال الشبكية، وعملية المياه البيضا، والحقن جوه العين، وإزاي تحط القطرة، والكمادات وتنظيف الجفون، ورقعة العين للطفل. — 2.6: جديد في 2.6: لوحة أرقام عربي (٢–٩) في لوحة البعيد والـ ETDRS والقراية logMAR. لوحة الـ Contrast بقت تقدر تختار فيها الرموز (E وC وأرقام وعربي وأشكال). وكارت القراية N بقى فيه أرقام إنجليزي وأرقام عربي. — 2.5: جديد في 2.5: في الشاشة الرئيسية تقدر تعرض الأدوات «حسب التخصص» (بصريات، أطفال وحول، قرنية، كتاراكت، جلوكوما، شبكية، عصب، جفون ومحجر، ضعاف البصر، تعليم)، وتفلتر «اختبارات وقياسات» أو «قرار وحسابات». — 2.4: جديد في 2.4: 4 أدوات جديدة: Kestenbaum لضعاف البصر، وخطة علاج الـ amblyopia من الـ PPP، والـ target للعدسة عند الأطفال، وقطر القرنية من صورة. واختبار Schober بقى تقدر تحرّك فيه الصليب وتقيس الانحراف بالـ Δ وتسجّل الـ 9 اتجاهات. — 2.3: جديد في 2.3: أداة الـ Schiøtz بقت بجدول Friedenwald 1955 كامل: القراية من 0 لـ 20 كل نص درجة، والأوزان الأربعة (5.5 و7.5 و10 و15 g)، مع تنبيه الـ scleral rigidity. — 2.2: جديد: Auto VA (قياس نظر تلقائي والمريض بيجاوب بصوته أو بالزراير)، ودليل «How to use» فيه شرح ليه وإزاي لكل اختبار، ونصيحة سريعة أول مرة تفتح أي أداة. وكمان سحب على اللوحات لتغيير الرموز والمقاس، ورسومات متحركة بصوت للأطفال، ولوحات ألوان بأزرار أرقام ونتيجة، وصور الـ 9 gazes من فيديو مع إطار للعينين، و«آخر حاجات فتحتها» في الشاشة الرئيسية.';
const STANDALONE=/github\.io$/.test(location.hostname)||location.protocol==='file:'||location.hostname==='localhost';
const loadJS=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const dl=(name,text,type)=>{if(typeof saveBlob==='function'&&typeof CAP==='function'&&CAP()){saveBlob(name,new Blob([text],{type}));return}if(STANDALONE){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();return}catch(e){}}navigator.clipboard.writeText(text).then(()=>toast('التنزيل مش متاح هنا، فاتنسخ النص بدل الملف'),()=>toast('مش قادر أنزّل أو أنسخ هنا'))};
const later=(f,ms)=>{const t=setTimeout(f,ms);TM.push(t);return t};
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',1800)};
const beep=(f=880,d=.12)=>{if(typeof VS!=='undefined'&&!VS.snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.15;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};
/* user settings for tests (v2.8) */
const VSD={first:'last',lines:null,maxN:5,disp:'line',not:'both',crowd:false,mk:false,mkPos:'b',mkCol:'#e6261f',mkTh:1.5,hide:[],cs:'fit',dCon:0,dOkn:60,rWD:67,fan:15,red:0,kidsAuto:false,kidsT:4,kidsSnd:true,fxVA:0.2,fxInt:3,ltS:60,ltP:'fixed',snd:true,wake:true,bright:true,home:'type',swX:false,swY:false,gzDate:true,gzMute:false,gzFlash:false,avaGl:'none',avaDist:false,avaLock:false,avaKey:true,cmode:false,cmIdle:15};
const VS=Object.assign({},VSD,ls.get('vset',{}));const vsSave=()=>ls.set('vset',VS);
const vaLabel=lm=>{const a=`6/${nearest(SN6,6*10**lm)}`,b=`20/${nearest(SN20,20*10**lm)}`;return VS.not==='6'?a:VS.not==='20'?b:VS.not==='dec'?(10**-lm).toFixed(2):VS.not==='lm'?'logMAR '+lm.toFixed(1):a+' · '+b};

/* ---------- media helpers ---------- */
const fbtn=(id,label,acc,cap,pri)=>`<label><span class="fb${pri?' pri':''}">${label}</span><input id="${id}" type="file" accept="${acc}"${cap?` capture="${cap}"`:''} hidden></label>`;
const frameOf=v=>{const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);return c.toDataURL('image/jpeg',.92)};
const stopStream=()=>{if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}};
async function startLive(v,facing){stopStream();try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:1920},height:{ideal:1080}},audio:false});v.removeAttribute('src');v.srcObject=stream;await v.play();return true}catch(e){stopStream();return false}}
const LIVE_MSG='الكاميرا اللايف مقفولة جوه Claude. استخدم «فيديو» (بيفتح كاميرا الموبايل وتصوّر)، أو افتح النسخة المستقلة من التطبيق.';

/* ---------- remote ---------- */
const R={room:null,role:'',code:'',peers:0,st:null,shown:null};
const RT=[['va','لوحة البعيد'],['etd','ETDRS'],['duo','Duochrome'],['con','Contrast'],['astig','Astigmatism'],['amsler','Amsler'],['w4d','Worth 4 dot'],['tgt','Targets'],['kid','هدف أطفال'],['mot','حركة العين'],['okn','OKN'],['mad','Maddox']];
function rBadge(){const b=$('#rb');b.hidden=!R.room;if(!R.room)return;b.textContent=R.role==='display'?(R.peers?'● ريموت متوصل':'○ مستني الريموت'):(R.peers?'● متوصل بالشاشة':'○ مستني الشاشة');b.className=R.peers?'on':''}
const rSend=()=>{if(R.room&&R.role==='remote'&&R.st)R.room.emit('va',R.st).catch(()=>{})};
const rNav=id=>{if(R.room)R.room.emit('nav',{id}).catch(()=>{})};
async function rLeave(){try{if(R.room)await R.room.leave()}catch(e){}Object.assign(R,{room:null,role:'',peers:0,shown:null});rBadge()}
async function peerRoom(role,code){
  if(!window.Peer){try{await loadJS('https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js')}catch(e){return null}}
  const id='vtools-'+code;
  return new Promise(res=>{
    const hs={},ph=[],conns=new Set();let done=false,iv=0,pObj;
    try{pObj=role==='display'?new Peer(id):new Peer()}catch(e){res(null);return}
    const list=()=>[...conns].filter(c=>c.open).map(c=>({peer:c.peer,sameTab:false,presence:{role:role==='display'?'remote':'display'}}));
    const fire=j=>{const p=list();ph.forEach(f=>f({peers:p,joined:j?p:[]}))};
    const wire=c=>{c.on('open',()=>{conns.add(c);fire(1)});c.on('data',m=>{if(m&&typeof m==='object'&&typeof m.t==='string')(hs[m.t]||[]).forEach(f=>f({data:m.d,sameTab:false}))});const gone=()=>{conns.delete(c);fire(0)};c.on('close',gone);c.on('error',gone)};
    const dial=()=>{if(role==='remote'&&![...conns].some(c=>c.open))wire(pObj.connect(id,{reliable:true}))};
    const api={presence:async()=>{},onPeers:f=>{ph.push(f)},on:(t,f)=>{(hs[t]=hs[t]||[]).push(f)},emit:async(t,d)=>{conns.forEach(c=>{if(c.open)try{c.send({t,d})}catch(e){}})},leave:async()=>{clearInterval(iv);try{pObj.destroy()}catch(e){}}};
    pObj.on('open',()=>{if(role==='display')pObj.on('connection',wire);else{dial();iv=setInterval(dial,5000)}if(!done){done=true;res(api)}});
    pObj.on('disconnected',()=>{try{pObj.reconnect()}catch(e){}});
    pObj.on('error',e=>{if(!done){done=true;res(e&&e.type==='unavailable-id'?'taken':null)}});
    setTimeout(()=>{if(!done){done=true;try{pObj.destroy()}catch(e){}res(null)}},15000);
  });
}
async function rJoin(role,code){
  await rLeave();let room=null;
  if(STANDALONE){toast('بيتوصل…');const r=await peerRoom(role,code);if(r==='taken'){toast('الكود ده شغال على شاشة تانية، غيّره');return false}if(!r){toast('مقدرتش أتصل، اتأكد من النت وجرّب تاني');return false}room=r}
  else{let base=null;try{base=window.claude&&window.claude.use?await window.claude.use('room'):null}catch(e){}
    if(!base){toast('الريموت محتاج التطبيق مفتوح من Claude على الجهازين');return false}
    try{room=await base.join('vt-'+code)}catch(e){toast('مقدرتش أتصل، جرّب تاني');return false}}
  Object.assign(R,{room,role,code,peers:0,shown:null});
  room.presence({role}).catch(()=>{});
  room.onPeers(ch=>{R.peers=ch.peers.filter(p=>!p.sameTab&&p.presence&&p.presence.role&&p.presence.role!==role).length;
    if(role==='remote'&&ch.joined.some(p=>!p.sameTab))rSend();if(role==='display'&&R.peers&&location.hash==='#rmt')location.hash='va';rBadge();if(rUI)rUI()});
  room.on('nav',m=>{if(R.role!=='display'||m.sameTab)return;const id=m.data&&m.data.id;if(RT.some(r=>r[0]===id)&&location.hash.slice(1)!==id)location.hash=id});
  room.on('va',m=>{if(R.role!=='display'||m.sameTab)return;const s=cleanVA(m.data);if(!s)return;R.st=s;if(remoteApply)remoteApply(s);else location.hash='va'});
  room.on('shown',m=>{if(R.role!=='remote'||m.sameTab)return;const d=m.data||{};R.shown={n:Math.max(1,Math.min(5,parseInt(d.n)||1))};if(rUI)rUI()});
  rBadge();if(rUI)rUI();return true}

/* ---------- optotypes ---------- */
const SLOAN='CDHKNORSVZ'.split(''),HOTV='HOTV'.split(''),DIG='2345679'.split(''),KIDS=['star','tri','moon','cross'],ARL='ب ج د ر س ص ط ع ق ك م ن ه و'.split(' '),AIND='٢٣٤٥٦٧٨٩'.split('');
const SETS={L:SLOAN,H:HOTV,N:DIG,P:KIDS,A:ARL,D:AIND};
const VAT=['L','H','E','C','P','N','A','D','I'],ALLOW=new Set([...SLOAN,...HOTV,...DIG,...KIDS,...ARL,...AIND,'car','tree','fish','umb']);
function cleanVA(s){if(!s||typeof s!=='object')return null;const t=VAT.includes(s.t)?s.t:'L';return{t,lm:Math.max(-.3,Math.min(1,Math.round((+s.lm||0)*10)/10)),duo:!!s.duo,single:!!s.single,mirror:!!s.mirror,cur:(Array.isArray(s.cur)?s.cur:[]).slice(0,5).map(x=>Array.isArray(x)?[ALLOW.has(x[0])?x[0]:null,[0,1,2,3].includes(x[1])?x[1]:0]:[null,0])}}
let mid=0;
function opt(t,ch,h,dir=0,col='#000'){
  if(t==='L'||t==='H')return `<svg width="${h}" height="${h}" viewBox="0 0 5 5">${gl(ch,col)}</svg>`;
  if(t==='E')return `<svg width="${h}" height="${h}" viewBox="0 0 5 5"><path transform="rotate(${dir*90} 2.5 2.5)" fill="${col}" d="M0 0h5v1H1v1h4v1H1v1h4v1H0z"/></svg>`;
  if(t==='C'){const m='m'+(++mid);return `<svg width="${h}" height="${h}" viewBox="0 0 5 5"><mask id="${m}"><rect width="5" height="5" fill="#fff"/><circle cx="2.5" cy="2.5" r="1.5" fill="#000"/><rect x="2.5" y="2" width="3" height="1" fill="#000" transform="rotate(${dir*90} 2.5 2.5)"/></mask><circle cx="2.5" cy="2.5" r="2.5" fill="${col}" mask="url(#${m})"/></svg>`}
  if(t==='P'){const s=`fill="none" stroke="${col}" stroke-width="10" stroke-linejoin="round"`;const d={star:`<polygon ${s} points="50,8 61,38 93,38 67,57 77,90 50,70 23,90 33,57 7,38 39,38"/>`,tri:`<polygon ${s} points="50,9 93,88 7,88"/>`,moon:`<path ${s} d="M62 8A42 42 0 1 0 62 92A32 32 0 1 1 62 8Z"/>`,cross:`<path ${s} d="M37 6h26v31h31v26h-31v31h-26v-31h-31v-26h31z"/>`}[ch];return `<svg width="${h}" height="${h}" viewBox="0 0 100 100">${d}</svg>`}
  if(t==='I')return `<svg width="${h}" height="${h}" viewBox="0 0 100 100"><g fill="${col}">${PICS[ch]}</g></svg>`;
  if(t==='D')return `<svg width="${h}" height="${h}" viewBox="0 0 100 100"><text x="50" y="88" text-anchor="middle" font-family="'IBM Plex Sans Arabic',sans-serif" font-weight="700" font-size="120" fill="${col}">${ch}</text></svg>`;
  if(t==='A')return `<svg width="${h}" height="${h}" viewBox="0 0 100 100"><text x="50" y="80" text-anchor="middle" font-family="'IBM Plex Sans Arabic',sans-serif" font-weight="700" font-size="105" fill="${col}">${ch}</text></svg>`;
  return `<svg width="${h}" height="${h}" viewBox="0 0 100 100"><text x="50" y="100" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="139" fill="${col}">${ch}</text></svg>`;
}
const row=(t,n)=>t==='E'||t==='C'?Array.from({length:n},()=>[null,Math.floor(Math.random()*4)]):pick(t==='I'?Object.keys(PICS):SETS[t],n).map(c=>[c,0]);
const OPTS=[['L','Sloan letters'],['H','HOTV'],['E','Tumbling E'],['C','Landolt C'],['P','أشكال أطفال'],['I','صور أطفال'],['N','Numbers'],['D','أرقام عربي ٢٣٤'],['A','حروف عربي']];
const LMALL=[1,.9,.8,.7,.6,.5,.4,.3,.2,.1,0,-.1,-.2,-.3];
const optSel=v=>`<select id="ot" aria-label="نوع الرموز">${OPTS.filter(([k])=>k===v||!VS.hide.includes(k)).map(([k,n])=>`<option value="${k}"${k===v?' selected':''}>${n}</option>`).join('')}</select>`;
const hFor=(lm,dmm)=>dmm*arc5*10**lm*S.pxmm;

