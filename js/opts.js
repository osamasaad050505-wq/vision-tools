'use strict';
/* v2.8: test settings (VS), screen awake/brightness, remote actions, chart mode, more patient-education topics. Loaded after tools2.js, before learn*.js and main.js. */

/* ---------- screen awake + brightness while a test is open ---------- */
const capP=n=>{const C=window.Capacitor;if(!(C&&C.isNativePlatform&&C.isNativePlatform()))return null;return (C.Plugins&&C.Plugins[n])||(C.registerPlugin&&C.registerPlugin(n))};
let wlock=null,devOn=false;
async function devHold(on){if(on===devOn)return;devOn=on;
  try{const K=capP('KeepAwake');if(VS.wake&&on){if(K)await K.keepAwake();else if(navigator.wakeLock)wlock=await navigator.wakeLock.request('screen')}else{if(K)await K.allowSleep();if(wlock){wlock.release();wlock=null}}}catch(e){}
  try{const B=capP('ScreenBrightness');if(B)await B.setBrightness({brightness:on&&VS.bright?1:-1})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&devOn){devOn=false;devHold(true)}});

/* ---------- remote / keyboard actions ---------- */
ACTS.push(['ml','المؤشر للرمز اللي قبله'],['mr','المؤشر للرمز اللي بعده'],['cr','الإطار (crowding) شغال/مقفول'],['mk','المؤشر شغال/مقفول'],['ctl','إظهار/إخفاء الأزرار'],['bk','رجوع'],
  ['go:','افتح الشاشة الرئيسية'],['go:va','افتح لوحة البعيد'],['go:ava','افتح Auto VA'],['go:etd','افتح ETDRS'],['go:con','افتح Contrast'],['go:near','افتح كارت القراية'],['go:col','افتح لوحات الألوان'],['go:amsler','افتح Amsler'],['go:w4d','افتح Worth 4 dot'],['go:sch','افتح Schober'],['go:ste','افتح Stereo'],['go:kid','افتح هدف الأطفال'],['go:tgt','افتح أهداف التثبيت'],['go:edu','افتح تثقيف المريض']);
Object.assign(DEFK,{'k:ArrowLeft':'ml','k:ArrowRight':'mr','k:ContextMenu':'ctl','k:m':'ctl','k:c':'cr','k:Backspace':'bk','k:BrowserBack':'bk'});
function runAct(a){if(!a)return false;
  if(a.startsWith('go:')){location.hash=a.slice(3);return true}
  if(a==='bk'){if(window.vtLock)return true;const bk=document.querySelector('#tv.show #body #bk');if(bk&&bk.offsetParent)bk.click();else location.hash='';return true}
  if(a==='ctl'){if(!VS.cmode)return false;cmToggle();return true}
  const f=acts&&(acts[a]||acts[{mr:'nx',ml:'nx'}[a]]);if(f){f();return true}return false}
const actName=a=>{const x=ACTS.find(y=>y[0]===a);return x?x[1]:a};
{const _bt=btTool;btTool=function(el){_bt(el);const add=()=>{if(el.querySelector('#kbl'))return;const m=keyMap(),ks=Object.keys(m).filter(k=>m[k]);
  const d=document.createElement('div');d.className='pad';d.id='kbl';d.style.paddingTop='0';
  d.innerHTML=`<h3 style="font-size:17px;margin:6px 0">كل الأزرار المستعملة (${ks.length})</h3><input id="kbq" type="search" placeholder="دوّر في الأزرار أو الوظايف…" style="width:100%;padding:10px;border-radius:10px;margin-bottom:8px"><div id="kbr"></div><p class="note">✕ بيفضّي الزرار من وظيفته. «رجّع الافتراضي» فوق بيرجّع كل حاجة.</p>`;
  el.appendChild(d);const rows=()=>{const q=($('#kbq').value||'').toLowerCase(),mm=keyMap();$('#kbr').innerHTML=tbl(['الزرار','الوظيفة',''],Object.keys(mm).filter(k=>mm[k]&&(keyName(k)+' '+actName(mm[k])).toLowerCase().includes(q)).map(k=>[esc(keyName(k)),esc(actName(mm[k])),`<button data-clr="${esc(k)}" style="min-height:32px">✕</button>`]));
    d.querySelectorAll('[data-clr]').forEach(b=>b.onclick=()=>{const bt=ls.get('bt',{});bt[b.dataset.clr]='';ls.set('bt',bt);btTool(el)})};$('#kbq').oninput=rows;rows()};add();
  new MutationObserver(()=>{if(!el.querySelector('#kbl'))add()}).observe(el,{childList:true})}}

/* ---------- chart mode (tablet / wall screen) ---------- */
function cmApply(){document.body.classList.toggle('cm',!!VS.cmode)}
function cmToggle(){document.body.classList.toggle('hc')}
{const st=document.createElement('style');st.textContent=`body.cm .tile{grid-template-columns:1fr;justify-items:center;text-align:center;padding:16px}body.cm .tile div{display:none}body.cm .tile svg{width:84px;height:84px}body.cm .tiles{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}
body.cm.hc #tv #body .ctl,body.cm.hc #tv #body .note{display:none}#cmb{position:fixed;bottom:14px;left:14px;z-index:9;width:46px;height:46px;border-radius:50%;opacity:.55;display:none}body.cm #tv.show~#cmb,body.cm #cmb.sh{display:block}
#cmsv{position:fixed;inset:0;background:#000;z-index:50;display:none;align-items:center;justify-content:center}#cmsv.on{display:flex}#cmsv svg{animation:cmf 9s ease-in-out infinite alternate}@keyframes cmf{0%{transform:translate(-25vw,-20vh)}50%{transform:translate(20vw,15vh)}100%{transform:translate(-10vw,25vh)}}`;document.head.appendChild(st)}
{const b=document.createElement('button');b.id='cmb';b.textContent='☰';b.title='إظهار/إخفاء الأزرار';b.onclick=cmToggle;document.body.appendChild(b);
 const sv=document.createElement('div');sv.id='cmsv';sv.innerHTML='<svg width="120" height="120" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#0a5cff" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="#0a5cff" opacity=".7"/></svg>';document.body.appendChild(sv);
 let idle=Date.now();const wake=()=>{idle=Date.now();if(sv.classList.contains('on'))sv.classList.remove('on')};['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,wake,true));
 setInterval(()=>{document.body.classList.toggle('cm',!!(VS.cmode||(typeof R!=='undefined'&&R.role==='display')));if(VS.cmode&&VS.cmIdle>0&&Date.now()-idle>VS.cmIdle*60000)sv.classList.add('on');b.classList.toggle('sh',!!(VS.cmode&&location.hash.length>1))},5000)}

/* ---------- retinoscopy default working distance ---------- */
const retWD=()=>{try{const f=CALC.ret.f.find(x=>x[0]==='wd');if(f)f[2]=VS.rWD}catch(e){}};retWD();

/* ---------- test settings screen ---------- */
function vstTool(el){
  const lmO=LMALL.map(l=>[String(l),`${vaLabel(l)} (${l.toFixed(1)})`]);
  const SEC=[
   ['اللوحات',[
    ['first','أول سطر لما تفتح اللوحة','s',[['last','آخر سطر استعملته'],...lmO]],
    ['disp','العرض الافتراضي','s',[['line','سطر'],['single','رمز واحد']]],
    ['maxN','أقصى عدد رموز في السطر','s',[1,2,3,4,5,6,7].map(n=>[String(n),String(n)])],
    ['not','طريقة كتابة الإبصار','s',[['both','6/ و 20/'],['6','6/6'],['20','20/20'],['dec','Decimal'],['lm','logMAR']]],
    ['crowd','إطار حوالين الرموز (crowding bars) من الأول','c'],
    ['mk','خط تحت الرمز اللي بتشاور عليه (مؤشر)','c'],
    ['mkPos','مكان المؤشر','s',[['b','تحت'],['t','فوق']]],
    ['mkCol','لون المؤشر','s',[['#e6261f','أحمر'],['#0a5cff','أزرق'],['#1f9a3c','أخضر'],['#000','أسود']]],
    ['mkTh','سُمك المؤشر','s',[['1','عادي'],['1.5','تخين (1.5×)'],['2','تخين جدًا (2×)']]],
    ['lines','السطور اللي تظهر','L'],
    ['hide','أنواع اللوحات اللي تظهر في القايمة','H'],
    ['fan','الزاوية بين خطوط ساعة الاستجماتيزم','s',[['10','10°'],['15','15°'],['30','30°']]]]],
   ['المسافات',[
    ['dCon','مسافة الـ Contrast (م)، 0 = زي لوحة البعيد','n'],
    ['cs','مقاس حروف الـ Contrast','s',[['fit','على قد الشاشة'],...lmO]],
    ['dOkn','مسافة الـ OKN (سم)','n'],
    ['rWD','مسافة الشغل في الـ retinoscopy (سم)','s',[['50','50 سم (2 D)'],['67','67 سم (1.5 D)'],['100','100 سم (1 D)']]]]],
   ['الحول والتثبيت',[
    ['red','الأحمر في النضارة على','s',[['0','العين اليمين'],['1','العين الشمال']]],
    ['fxVA','مقاس الرقم في هدف التثبيت','s',lmO],
    ['fxInt','الرقم يتغير كل (ثانية)','s',[2,3,4,5,8].map(n=>[String(n),String(n)])],
    ['ltS','مقاس نقطة النور (px)','s',[30,45,60,95,140].map(n=>[String(n),String(n)])],
    ['ltP','شكل النور','s',[['fixed','ثابت'],['pulse','بينبض']]],
    ['kidsAuto','أشكال الأطفال تتغير لوحدها','c'],
    ['kidsT','تتغير كل (ثانية)','s',[2,3,4,6,8].map(n=>[String(n),String(n)])],
    ['kidsSnd','صوت أشكال الأطفال','c']]],
   ['Auto VA',[
    ['avaGl','النضارة','s',[['none','من غير نضارة'],['with','بالنضارة'],['both','من غير وبعدين بالنضارة']]],
    ['avaKey','المريض يقدر يجاوب بالزراير كمان','c'],
    ['avaDist','قيس المسافة بالكاميرا في الأول','c'],
    ['avaLock','اقفل الاختبار (الخروج بالضغط 3 ثواني)','c']]],
   ['صور الـ 9 اتجاهات',[
    ['gzDate','التاريخ والوقت على اللوحة','c'],['gzMute','من غير صوت وقت التصوير','c'],['gzFlash','الفلاش شغال (لو الكاميرا فيها)','c']]],
   ['التطبيق',[
    ['wake','الشاشة تفضل صاحية وقت الاختبارات','c'],['bright','السطوع 100% وقت الاختبارات (التطبيق على الموبايل)','c'],
    ['snd','أصوات التطبيق','c'],['home','العرض الأول في الشاشة الرئيسية','s',[['last','آخر عرض'],['type','حسب النوع'],['sub','حسب التخصص']]],
    ['swX','اعكس السحب يمين/شمال','c'],['swY','اعكس السحب فوق/تحت','c'],
    ['cmode','وضع اللوحة (تابلت أو شاشة على الحيطة)','c'],['cmIdle','شاشة التوفير بعد (دقيقة)، 0 = من غير','s',[0,5,15,30].map(n=>[String(n),String(n)])]]]];
  const num=v=>v!==''&&!isNaN(+v)&&!/[a-z#]/i.test(v)?+v:v;
  const row=([k,lab,ty,o])=>{const v=VS[k];
    if(ty==='c')return `<label class="vrow" data-q="${lab}" style="display:flex;gap:10px;align-items:center"><input type="checkbox" data-k="${k}" style="width:22px;height:22px;min-height:0"${v?' checked':''}>${lab}</label>`;
    if(ty==='s')return `<label class="vrow" data-q="${lab}">${lab}<select data-k="${k}">${o.map(([a,b])=>`<option value="${a}"${String(v)===a?' selected':''}>${b}</option>`).join('')}</select></label>`;
    if(ty==='n')return `<label class="vrow" data-q="${lab}">${lab}<input data-k="${k}" type="number" inputmode="decimal" step="any" value="${v}"></label>`;
    if(ty==='L')return `<div class="vrow" data-q="${lab}"><div style="margin-bottom:6px">${lab}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${LMALL.map(l=>`<button data-ln="${l}" class="${!VS.lines||VS.lines.includes(l)?'on':''}" style="min-height:34px">${vaLabel(l).split(' · ')[0]}</button>`).join('')}</div></div>`;
    if(ty==='H')return `<div class="vrow" data-q="${lab}"><div style="margin-bottom:6px">${lab}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${OPTS.map(([kk,n])=>`<button data-ht="${kk}" class="${VS.hide.includes(kk)?'':'on'}" style="min-height:34px">${n}</button>`).join('')}</div></div>`};
  const favR=()=>favs.length?favs.map((f,i)=>{const t=T.find(x=>x[0]===f);return t?`<div style="display:flex;gap:6px;align-items:center;margin:4px 0"><span style="flex:1">${t[2]}</span><button data-fu="${i}" style="min-height:32px">▲</button><button data-fd="${i}" style="min-height:32px">▼</button></div>`:''}).join(''):'<p class="note">مفيش مفضلة لسه. دوس ★ فوق في أي أداة.</p>';
  const draw=()=>{el.innerHTML=`<div class="pad" style="max-width:680px;display:grid;gap:14px"><input id="vq" type="search" placeholder="دوّر في الإعدادات…" style="padding:12px;border-radius:12px;font-size:16px">
    ${SEC.map(([h,rows])=>`<section class="vsec"><h3 style="margin:4px 0 8px">${h}</h3><div class="form">${rows.map(row).join('')}</div></section>`).join('')}
    <section class="vsec"><h3 style="margin:4px 0 8px">ترتيب المفضلة</h3><div id="fvl">${favR()}</div></section>
    <div class="ctl" style="border:0;justify-content:flex-start;padding:0"><button id="vrs">رجّع كل الإعدادات دي للأصل</button></div>
    <p class="note">الإعدادات دي محفوظة على الجهاز ده، وبتتنقل مع «نسخ احتياطي». أزرار الريموت من «ريموت بلوتوث».</p></div>`;
    el.querySelectorAll('[data-k]').forEach(x=>x.onchange=()=>{const k=x.dataset.k;VS[k]=x.type==='checkbox'?x.checked:num(x.value);vsSave();if(k==='rWD')retWD();if(k==='cmode')cmApply();toast('اتحفظ')});
    el.querySelectorAll('[data-ln]').forEach(b=>b.onclick=()=>{const l=+b.dataset.ln;let L=VS.lines?VS.lines.slice():LMALL.slice();L=L.includes(l)?L.filter(x=>x!==l):[...L,l];if(!L.length){toast('لازم سطر واحد على الأقل');return}VS.lines=L.length===LMALL.length?null:L;vsSave();b.classList.toggle('on')});
    el.querySelectorAll('[data-ht]').forEach(b=>b.onclick=()=>{const k=b.dataset.ht;const H=VS.hide.includes(k)?VS.hide.filter(x=>x!==k):[...VS.hide,k];if(H.length>=OPTS.length){toast('لازم نوع واحد على الأقل');return}VS.hide=H;vsSave();b.classList.toggle('on')});
    const fv=()=>{$('#fvl').innerHTML=favR();el.querySelectorAll('[data-fu],[data-fd]').forEach(b=>b.onclick=()=>{const i=+(b.dataset.fu??b.dataset.fd),j=b.dataset.fu!=null?i-1:i+1;if(j<0||j>=favs.length)return;[favs[i],favs[j]]=[favs[j],favs[i]];ls.set('favs',favs);fv()})};fv();
    $('#vrs').onclick=()=>{if(!confirm2())return;Object.keys(VS).forEach(k=>delete VS[k]);Object.assign(VS,VSD);vsSave();retWD();cmApply();draw();toast('رجعت للأصل')};
    $('#vq').oninput=e=>{const q=e.target.value.trim().toLowerCase();el.querySelectorAll('.vsec').forEach(sc=>{let any=!q||sc.querySelector('h3').textContent.toLowerCase().includes(q);sc.querySelectorAll('.vrow').forEach(r=>{const m=!q||any||(r.dataset.q||'').toLowerCase().includes(q);r.style.display=m?'':'none';if(m)any=true});sc.style.display=any?'':'none'})}};
  let arm=0;const confirm2=()=>{if(Date.now()-arm<5000)return true;arm=Date.now();toast('دوس تاني للتأكيد');return false};
  draw();
}
if(VS.home==='type'||VS.home==='sub')ls.set('view',VS.home);
cmApply();

/* ---------- patient education: anatomy, refractive surgery, glaucoma, muscles, tears, fundus ---------- */
const FUND=(o={})=>{const cx=70,cdr=o.cup||.3,disc=o.pap?`<circle cx="${cx}" cy="100" r="19" fill="#f6c58a" opacity=".95"/><circle cx="${cx}" cy="100" r="24" fill="#f6c58a" opacity=".45"/>`:`<circle cx="${cx}" cy="100" r="14" fill="#f8d9a0"/><circle cx="${cx}" cy="100" r="${14*cdr}" fill="#fff6dc"/>`;
  const art='M70 92C95 50 140 45 188 64M70 108C95 150 140 155 188 136M68 92C55 60 40 50 22 50M68 108C55 140 40 150 22 150',vein='M72 94C98 58 145 55 190 74M72 106C98 142 145 145 190 126M66 94C52 66 38 58 20 60M66 106C52 134 38 142 20 140';
  const vs=`<path d="${art}" stroke="#c0392b" stroke-width="2.2" fill="none"/><path d="${vein}" stroke="#7b1d1d" stroke-width="${o.rvo?4.2:3}" fill="none"${o.rvo?' stroke-dasharray="7 2"':''}/>`;
  const dr=o.dr?[[120,80],[150,118],[110,125],[160,90],[135,140],[100,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#7b0d0d"/>`).join('')+[[128,92],[140,108],[118,112],[146,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffe066"/>`).join('')+'<ellipse cx="105" cy="66" rx="7" ry="4" fill="#fff" opacity=".85"/>':'';
  const cnv=o.cnv?'<circle cx="130" cy="100" r="15" fill="#6b7a52" opacity=".85"/><path d="M118 112c8 10 22 10 28-2" stroke="#7b0d0d" stroke-width="6" fill="none" opacity=".8"/>':'';
  const rvo=o.rvo?[[100,70,-30],[120,60,-20],[145,62,-10],[95,130,30],[125,140,20],[150,138,10],[85,80,-40]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="2.6" transform="rotate(${a} ${x} ${y})" fill="#8b0000" opacity=".85"/>`).join(''):'';
  return `<svg viewBox="0 0 200 200" style="width:100%"><defs><radialGradient id="fg${o.k||0}"><stop offset="0" stop-color="#e8743b"/><stop offset="1" stop-color="#a8381a"/></radialGradient></defs><circle cx="100" cy="100" r="96" fill="url(#fg${o.k||0})"/>${disc}${vs}<circle cx="130" cy="100" r="13" fill="#8c2a12" opacity=".55"/><circle cx="130" cy="100" r="2" fill="#5a1508"/>${dr}${cnv}${rvo}${o.pap?`<circle cx="${cx}" cy="100" r="22" fill="none" stroke="#f6c58a" stroke-width="5" opacity=".5"/>`:''}</svg>`};
const CMP=(a,b,la,lb)=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:520px;margin:auto"><div>${a}<p style="text-align:center;margin:4px 0;font-weight:700">${la}</p></div><div>${b}<p style="text-align:center;margin:4px 0;font-weight:700;color:#c1121f">${lb}</p></div></div>`;
const SIDE=(extra='',o={})=>`<svg viewBox="0 0 400 300" style="width:100%;max-width:520px"><circle cx="210" cy="150" r="100" fill="#fff" stroke="#10131a" stroke-width="3"/><path d="M118 100A100 100 0 0 0 118 200" fill="none" stroke="#0a5cff" stroke-width="4"/><path d="M136 104L136 128M136 172L136 196" stroke="#7a5230" stroke-width="7"/><ellipse cx="150" cy="150" rx="16" ry="38" fill="#e6f2ff" stroke="#10131a" stroke-width="2"/><path d="M257 69A94 94 0 0 1 257 231" stroke="#e8885a" stroke-width="5" fill="none"/><path d="M304 150H370" stroke="#f2c14e" stroke-width="12"/>${extra}</svg>`;
const LBL=(x,y,t,ax,ay,c='#10131a')=>`<path d="M${ax} ${ay}L${x} ${y}" stroke="#888" stroke-width="1"/><text x="${x}" y="${y-3}" text-anchor="middle" font-size="13" fill="${c}">${t}</text>`;
Object.assign(EDS,{
 anat:()=>SIDE(LBL(80,40,'القرنية',118,120)+LBL(170,30,'القزحية',136,112)+LBL(60,270,'العدسة',150,180)+LBL(220,40,'الجسم الزجاجي',210,110)+LBL(330,40,'الشبكية',290,100)+LBL(330,265,'الماكيولا',300,165)+LBL(370,200,'عصب البصر',350,152)+'<circle cx="300" cy="160" r="5" fill="#c1121f"/>'),
 lasik:()=>`<svg viewBox="0 0 400 230" style="width:100%;max-width:520px"><path d="M40 150Q200 40 360 150" fill="none" stroke="#0a5cff" stroke-width="16" opacity=".35"/><path d="M90 118Q200 62 300 112" fill="none" stroke="#0a5cff" stroke-width="5"/><path d="M90 118L70 96" stroke="#0a5cff" stroke-width="5"/>${[150,185,220,255].map(x=>`<path d="M${x} 10L${x} 88" stroke="#7c3aed" stroke-width="3" stroke-dasharray="6 4"/>`).join('')}<text x="200" y="200" text-anchor="middle" font-size="15" fill="#10131a">1) غطا رفيع من القرنية (flap)  2) ليزر تحته  3) الغطا يرجع مكانه</text></svg>`,
 prk:()=>`<svg viewBox="0 0 400 230" style="width:100%;max-width:520px"><path d="M40 150Q200 40 360 150" fill="none" stroke="#0a5cff" stroke-width="16" opacity=".35"/><path d="M130 100Q200 70 270 100" fill="none" stroke="#e6261f" stroke-width="4" stroke-dasharray="5 4"/>${[150,185,220,255].map(x=>`<path d="M${x} 10L${x} 86" stroke="#7c3aed" stroke-width="3" stroke-dasharray="6 4"/>`).join('')}<text x="200" y="200" text-anchor="middle" font-size="15" fill="#10131a">1) شيل الطبقة السطحية  2) ليزر على السطح  3) عدسة لاصقة للحماية</text></svg>`,
 cup:()=>CMP(FUND({cup:.3,k:1}),FUND({cup:.8,k:2}),'عصب طبيعي','cupping (جلوكوما)'),
 aq:()=>SIDE('<path d="M140 200C150 215 150 225 138 228" stroke="#0a5cff" stroke-width="2.5" fill="none" marker-end="url(#ar)"/><path d="M125 190C118 175 115 160 118 148" stroke="#0a5cff" stroke-width="2.5" fill="none"/><path d="M122 145C120 130 124 118 130 108" stroke="#0a5cff" stroke-width="2.5" fill="none"/><circle cx="128" cy="104" r="5" fill="#1f9a3c"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#0a5cff"/></marker></defs>'+LBL(60,250,'الجسم الهدبي بيعمل السايل',136,190)+LBL(40,60,'الزاوية: السايل بيخرج هنا',128,104,'#1f9a3c')),
 mus:()=>`<svg viewBox="0 0 400 260" style="width:100%;max-width:520px"><circle cx="200" cy="130" r="60" fill="#fff" stroke="#10131a" stroke-width="3"/><circle cx="200" cy="130" r="22" fill="#7a9a5f"/><circle cx="200" cy="130" r="9" fill="#10131a"/>${[['SR',200,40,200,70,'فوق'],['IR',200,225,200,190,'تحت'],['MR',60,130,140,130,'جوه (ناحية المناخير)'],['LR',340,130,260,130,'بره'],['SO',90,50,160,90,'منحرفة فوق'],['IO',90,215,160,172,'منحرفة تحت']].map(([n,x,y,x2,y2,a])=>`<path d="M${x} ${y}L${x2} ${y2}" stroke="#c1121f" stroke-width="9" opacity=".7"/><text x="${x}" y="${y+(y<130?-8:18)}" text-anchor="middle" font-size="13" fill="#10131a">${n}: ${a}</text>`).join('')}</svg>`,
 tf:()=>`<svg viewBox="0 0 400 220" style="width:100%;max-width:520px"><rect x="40" y="30" width="320" height="30" fill="#ffd166"/><rect x="40" y="60" width="320" height="70" fill="#a8dadc"/><rect x="40" y="130" width="320" height="22" fill="#cdb4db"/><rect x="40" y="152" width="320" height="40" fill="#f1f1f1" stroke="#999"/><text x="200" y="50" text-anchor="middle" font-size="14">طبقة الزيت (من غدد الجفن): بتمنع التبخر</text><text x="200" y="100" text-anchor="middle" font-size="14">طبقة المية (من الغدة الدمعية)</text><text x="200" y="146" text-anchor="middle" font-size="13">طبقة لزجة (mucin): بتمسك الدموع في العين</text><text x="200" y="178" text-anchor="middle" font-size="14">سطح القرنية</text></svg>`,
 mg:()=>`<svg viewBox="0 0 400 220" style="width:100%;max-width:520px"><path d="M30 60Q200 0 370 60L370 120Q200 70 30 120Z" fill="#f6c9a8" stroke="#10131a" stroke-width="2"/>${Array.from({length:14},(_,i)=>{const x=60+i*20;return `<path d="M${x} ${50+Math.abs(7-i)*2}L${x} ${108-Math.abs(7-i)*1.5}" stroke="#e9c46a" stroke-width="7" stroke-linecap="round"/>${i%4===1?`<circle cx="${x}" cy="${110-Math.abs(7-i)*1.5}" r="5" fill="#fff3b0" stroke="#c1121f"/>`:''}`}).join('')}<text x="200" y="160" text-anchor="middle" font-size="15">الغدد الدهنية جوه الجفن، وفتحاتها على حافته</text><text x="200" y="185" text-anchor="middle" font-size="14" fill="#c1121f">الدواير الحمرا = فتحات مسدودة (MGD)</text></svg>`,
 flow:()=>`<svg viewBox="0 0 400 260" style="width:100%;max-width:520px"><path d="M60 120Q200 40 340 120Q200 200 60 120Z" fill="#fff" stroke="#10131a" stroke-width="3"/><circle cx="200" cy="120" r="30" fill="#7a9a5f"/><circle cx="200" cy="120" r="12" fill="#10131a"/><ellipse cx="320" cy="60" rx="34" ry="18" fill="#a8dadc" stroke="#457b9d"/><text x="320" y="35" text-anchor="middle" font-size="13">الغدة الدمعية</text><path d="M300 80C250 110 150 110 90 112" stroke="#457b9d" stroke-width="3" stroke-dasharray="6 5" fill="none" marker-end="url(#fa)"/><circle cx="75" cy="110" r="4" fill="#1d3557"/><path d="M75 110L60 110L50 120" stroke="#1d3557" stroke-width="4" fill="none"/><ellipse cx="42" cy="140" rx="12" ry="22" fill="#a8dadc" stroke="#1d3557"/><path d="M42 162L42 235" stroke="#1d3557" stroke-width="6"/><text x="95" y="160" font-size="12">فتحة الدموع</text><text x="60" y="200" font-size="12">كيس الدموع</text><text x="55" y="245" font-size="12">القناة للمناخير</text><defs><marker id="fa" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#457b9d"/></marker></defs></svg>`,
 msg:()=>`<svg viewBox="0 0 400 250" style="width:100%;max-width:520px"><circle cx="200" cy="125" r="110" fill="#f6d2b3" stroke="#10131a" stroke-width="2"/><path d="M120 100q30-18 60 0q-30 16-60 0z" fill="#fff" stroke="#10131a"/><path d="M220 100q30-18 60 0q-30 16-60 0z" fill="#fff" stroke="#10131a"/><circle cx="150" cy="100" r="7"/><circle cx="250" cy="100" r="7"/><path d="M200 105L192 150L208 150" stroke="#10131a" stroke-width="2" fill="none"/><ellipse cx="190" cy="108" rx="9" ry="13" fill="#e98a7a" opacity=".8"/><path d="M190 96L190 150" stroke="#c1121f" stroke-width="4" marker-end="url(#ma)"/><defs><marker id="ma" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#c1121f"/></marker></defs><text x="200" y="215" text-anchor="middle" font-size="14">صباع على الركن الداخلي، واضغط وانت نازل لتحت</text></svg>`,
 fnor:()=>`<div style="max-width:320px;margin:auto">${FUND({k:3})}</div>`,
 fdr:()=>CMP(FUND({k:4}),FUND({dr:1,k:5}),'طبيعي','اعتلال سكري'),
 fcnv:()=>CMP(FUND({k:6}),FUND({cnv:1,k:7}),'طبيعي','CNV (ضمور رطب)'),
 frvo:()=>CMP(FUND({k:8}),FUND({rvo:1,k:9}),'طبيعي','انسداد وريد'),
 fpap:()=>CMP(FUND({k:10}),FUND({pap:1,k:11}),'طبيعي','ورم العصب (papilledema)')});
EDU.push(
 ['anat','تشريح العين','الضوء بيدخل من القرنية الشفافة، ويعدي من البؤبؤ (فتحة في القزحية الملونة)، والعدسة بتركّزه على الشبكية في آخر العين. الماكيولا هي مركز الشبكية المسؤول عن التفاصيل والقراية، وعصب البصر بيوصّل الصورة للمخ.',{k:'anat',ns:1},''],
 ['lasik','الليزك (LASIK)','الدكتور بيعمل غطا رفيع جدًا في سطح القرنية، ويرفعه، والليزر بيعيد تشكيل القرنية من تحته، وبعدين الغطا يرجع مكانه. النظر غالبًا بيتحسن بسرعة في يوم أو اتنين.<br>• مش لكل الناس: لازم كشف قبلها على سُمك وشكل القرنية.<br>• متدعكش عينك الأيام الأولى، والقطرات بمواعيدها.<br>• جفاف العين شوية بعدها شائع وبيتحسن.',{k:'lasik',ns:1},''],
 ['prk','عملية PRK (السطحية)','الدكتور بيشيل الطبقة السطحية الرقيقة من القرنية، والليزر بيعيد تشكيل السطح على طول من غير غطا، وبيحط عدسة لاصقة للحماية لحد ما السطح يلم.<br>• مناسبة أكتر لو القرنية رفيعة.<br>• الأيام الأولى فيها وجع ودموع أكتر من الليزك، والنظر بيتحسن على مدى أيام لأسابيع.',{k:'prk',ns:1},''],
 ['cup','الجلوكوما وعصب البصر','العصب الطبيعي في نصه حفرة صغيرة (cup). في الجلوكوما الألياف بتموت تدريجيًا، فالحفرة بتكبر. التلف ده ما بيرجعش، فالهدف إننا نوقفه بالعلاج والمتابعة.',{k:'cup',ns:1},''],
 ['aq','سايل العين والضغط','جوه العين سايل شفاف بيتعمل باستمرار من الجسم الهدبي، وبيعدي من البؤبؤ لقدام، ويخرج من «الزاوية» بين القرنية والقزحية. لو الخروج اتسد أو بقى أبطأ، الضغط بيعلى. القطرات إما بتقلل السايل أو بتساعده يخرج.',{k:'aq',ns:1},''],
 ['mus','عضلات العين','كل عين بتحركها 6 عضلات: 4 مستقيمة (فوق وتحت وجوه وبره) و2 منحرفة. لو عضلة أضعف أو أقوى من التانية، العينين مش بيبصوا لنفس الاتجاه، وده الحول.',{k:'mus',ns:1},''],
 ['tf','طبقات الدموع','الدموع مش مية بس: فيها طبقة زيت من غدد الجفن بتمنع التبخر، وطبقة مية، وطبقة لزجة بتمسكها على سطح العين. أي طبقة تقل بتعمل جفاف.',{k:'tf',ns:1},''],
 ['mg','الغدد الدهنية في الجفن','في كل جفن غدد صغيرة بتطلع الزيت اللي في الدموع، وفتحاتها على حافة الجفن. لو اتسدت (MGD)، الدموع بتتبخر بسرعة وتحصل حرقان واحمرار، وأحيانًا كيس دهني. الكمادات الدافية والتدليك بيفتحوها.',{k:'mg',ns:1},''],
 ['flow','مسار الدموع','الدموع بتتعمل من الغدة الدمعية فوق بره، وبتغسل العين مع كل رمشة، وبعدين تنزل من فتحة صغيرة في الركن الداخلي، لكيس الدموع، وبعدين لقناة بتصب في المناخير. لو القناة مسدودة، العين بتدمع على طول وممكن تعمل إفرازات.',{k:'flow',ns:1},''],
 ['msg','تدليك كيس الدموع للرضيع','بيتعمل لما القناة الدمعية تكون مسدودة من الولادة، وده شائع وغالبًا بيتفتح لوحده مع الوقت.<br>• اغسل إيدك وقص ضفرك.<br>• حط صباعك على الركن الداخلي للعين جنب المناخير.<br>• اضغط ضغط خفيف ثابت وانت نازل لتحت ناحية المناخير.<br>• كرّرها 4 مرات في اليوم (Wills 8.10)، أو زي ما الدكتور قال.<br>• ارجع للدكتور لو فيه احمرار أو ورم في الركن الداخلي أو سخونية.',{k:'msg',ns:1},''],
 ['fnor','قاع العين الطبيعي','ده شكل الشبكية من جوه: العصب البصري (الدايرة الفاتحة)، والأوعية الدموية الخارجة منه، والماكيولا (المنطقة الأغمق في النص) المسؤولة عن التفاصيل.',{k:'fnor',ns:1},''],
 ['fdr','قاع العين في السكر','في اعتلال الشبكية السكري بيظهر نزيف صغير (نقط حمرا)، وتسريب دهون (نقط صفرا)، وأحيانًا بقع بيضا من نقص الدم. ممكن يحصل ده من غير أعراض، عشان كده الكشف كل سنة على الأقل مهم.',{k:'fdr',ns:1},''],
 ['fcnv','الضمور الرطب (CNV)','أوعية دموية غير طبيعية بتنمو تحت الماكيولا وبتسرّب سايل أو دم، فالنظر في النص يتغبّش أو الخطوط تبان معوجة. العلاج بحقن جوه العين، وكل ما يبدأ بدري كان أحسن.',{k:'fcnv',ns:1},'center'],
 ['frvo','انسداد وريد الشبكية','الوريد اللي بيصرّف الدم من الشبكية بيتسد، فالأوردة تتمدد ويحصل نزيف على شكل لهب. غالبًا مرتبط بالضغط والسكر والكوليسترول، فلازم متابعة مع الباطنة كمان.',{k:'frvo',ns:1},''],
 ['fpap','ورم العصب البصري (papilledema)','العصب البصري بيبان منفوخ وحدوده مش واضحة، بسبب ضغط عالي جوه الجمجمة. ده محتاج تقييم عاجل وأحيانًا أشعة على المخ.',{k:'fpap',ns:1},'']
);
GD.vst=['كل إعدادات الاختبارات في مكان واحد: اللوحات، والمسافات، والحول، والـ Auto VA، والـ 9 اتجاهات، والتطبيق.','غيّر أي إعداد وبيتحفظ على طول. استعمل البحث فوق عشان توصل لإعداد معين.','«رجّع للأصل» تحت محتاجة دوستين للتأكيد.'];

/* ---------- v2.9: show on tablet / TV — QR scan inside the app, fullscreen display ---------- */
const SITE='https://osamasaad050505-wq.github.io/vision-tools/';
async function qrScan(onCode){
  const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:60;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px';
  ov.innerHTML='<video playsinline muted style="width:100%;max-height:70vh;object-fit:contain"></video><p style="color:#fff;margin:0;text-align:center">وجّه الكاميرا على الـ QR اللي ظاهر على التابلت أو التليفزيون</p><button>إلغاء</button>';
  document.body.appendChild(ov);const v=ov.querySelector('video');let live=true,t=0;
  const end=()=>{live=false;clearTimeout(t);stopStream();ov.remove()};ov.querySelector('button').onclick=end;CL.push(end);
  if(!await startLive(v,'environment')){end();toast('الكاميرا مش متاحة هنا، اكتب الكود بإيدك');return}
  let det=null;try{if('BarcodeDetector' in window)det=new BarcodeDetector({formats:['qr_code']})}catch(e){}
  if(!det){try{if(!window.jsQR)await loadJS('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js')}catch(e){}}
  const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
  const tick=async()=>{if(!live)return;try{let txt=null;
      if(det){const r=await det.detect(v);if(r&&r[0])txt=r[0].rawValue}
      else if(window.jsQR&&v.videoWidth){const w=480,h=Math.round(v.videoHeight*w/v.videoWidth);cv.width=w;cv.height=h;cx.drawImage(v,0,0,w,h);const r=jsQR(cx.getImageData(0,0,w,h).data,w,h);if(r)txt=r.data}
      const m=txt&&/#?pair-([0-9]{4,6})/.exec(txt)||(txt&&/^[0-9]{4,6}$/.test(txt.trim())?[0,txt.trim()]:null);
      if(m){end();beep(880,.08);onCode(m[1]);return}}catch(e){}
    t=setTimeout(tick,250)};tick();
}
{const _rt=remoteTool;remoteTool=function(el){_rt(el);const fix=()=>{
  const br=el.querySelector('#br');
  if(br&&!el.querySelector('#qrs')){const b=document.createElement('button');b.id='qrs';b.className='on';b.textContent='📷 امسح الـ QR من الشاشة';br.after(b);
    b.onclick=()=>qrScan(c=>{ls.set('rcode',c);rJoin('remote',c).then(ok=>{if(ok)remoteTool(el)})});
    const bd=el.querySelector('#bd');if(bd)bd.addEventListener('click',()=>{try{const d=document.documentElement;(d.requestFullscreen||d.webkitRequestFullscreen).call(d)}catch(e){}});
    const p=document.createElement('p');p.className='note';p.innerHTML=`<b>على تليفزيون أو تابلت:</b> افتح المتصفح عليه واكتب <span class="en" dir="ltr" style="user-select:all">${SITE}</span>، وبعدين «الجهاز ده شاشة العرض». على الموبايل دوس «امسح الـ QR» وصوّر الكود اللي ظهر على الشاشة. ولازم تعاير الشاشة الكبيرة مرة من «معايرة الشاشة» عليها.`;el.querySelector('.pad').appendChild(p)}
  const qr=el.querySelector('#qr');
  if(qr&&!el.querySelector('#fsb')){const c=el.querySelector('.ctl');const f=document.createElement('button');f.id='fsb';f.textContent='ملء الشاشة';f.onclick=()=>{try{const d=document.documentElement;(d.requestFullscreen||d.webkitRequestFullscreen).call(d)}catch(e){}};if(c)c.appendChild(f);
    qr.style.maxWidth='260px';qr.style.margin='8px auto';document.body.classList.add('cm')}};
  fix();new MutationObserver(fix).observe(el,{childList:true})}}
GD.rmt=['تعرض اللوحات على تابلت أو تليفزيون قدام المريض، وتتحكم فيها من موبايلك كريموت.','على الشاشة الكبيرة افتح الموقع من المتصفح ودوس «الجهاز ده شاشة العرض» فيظهر كود وQR. على الموبايل دوس «امسح الـ QR» أو اكتب الكود ودوس «ريموت». الاتنين لازم يكونوا على النت.','عاير الشاشة الكبيرة مرة عليها، وحطها على المسافة اللي عايرتها. من الريموت تقدر تسجّل إجابات المريض حرف بحرف.'];
