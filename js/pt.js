/* v2.11: patient files, PDF reports, file save/share, appearance, edu narration */
async function saveBlob(name,blob){
  const F=capPl('Filesystem'),Sh=capPl('Share');
  if(F&&Sh){try{const b64=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.readAsDataURL(blob)});
    const w=await F.writeFile({path:name,data:b64,directory:'CACHE'});await Sh.share({title:name,files:[w.uri]});return true}catch(e){if(/cancel/i.test(String(e&&e.message||e)))return true;toast('مقدرتش أحفظ الملف')}return false}
  try{const f=new File([blob],name,{type:blob.type});if(!STANDALONE&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return true}}catch(e){if(e&&e.name==='AbortError')return true}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return true}catch(e){toast('التنزيل مش متاح هنا');return false}
}
/* HTML -> A4 PDF (image based, so Arabic shapes stay right); breaks pages between rows */
async function makePDF(html,name){
  toast('بيجهّز الـ PDF…');
  try{if(!window.html2canvas)await loadJS('js/vendor/html2canvas.min.js');if(!window.jspdf)await loadJS('js/vendor/jspdf.min.js')}catch(e){toast('مقدرتش أحمّل أداة الـ PDF');return}
  const W=794,PH=1123,M=40,d=document.createElement('div');
  d.dir='rtl';d.style.cssText=`position:fixed;left:-12000px;top:0;width:${W}px;background:#fff;color:#111;padding:0 ${M}px;box-sizing:border-box;font:15px/1.6 'IBM Plex Sans Arabic',Tahoma,sans-serif`;
  d.innerHTML=`<style>#rpx,#rpx table{direction:rtl}#rpx table{width:100%;border-collapse:collapse;font-size:13.5px}#rpx td,#rpx th{border:1px solid #bbb;padding:5px 7px;text-align:right;vertical-align:top}#rpx th{background:#eef2f8}#rpx h1{font-size:22px;margin:0}#rpx h3{font-size:16px;margin:16px 0 6px;color:#0a3c9c}#rpx .en{direction:ltr;unicode-bidi:isolate}</style><div id="rpx" style="padding:${M}px 0">${html}</div>`;
  document.body.appendChild(d);
  try{try{await document.fonts.ready}catch(e){}
    const top0=d.getBoundingClientRect().top,ys=[...d.querySelectorAll('tr,h3,.blk')].map(e=>e.getBoundingClientRect().top-top0),H=d.scrollHeight,room=PH-2*M;
    const cuts=[0];while(H-cuts[cuts.length-1]>PH){const a=cuts[cuts.length-1],c=ys.filter(y=>y>a+120&&y<=a+(a?room:PH-M));cuts.push(c.length?Math.max(...c):a+(a?room:PH-M))}cuts.push(H);
    const h2c=window.html2canvas.default||window.html2canvas,S=2,cv=await h2c(d,{scale:S,backgroundColor:'#fff',width:W,windowWidth:W});
    const P=new window.jspdf.jsPDF({unit:'pt',format:'a4'}),k=595.28/W;
    for(let i=0;i<cuts.length-1;i++){const y0=cuts[i],h=cuts[i+1]-y0,c=document.createElement('canvas');c.width=W*S;c.height=Math.ceil(h*S);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(cv,0,y0*S,W*S,h*S,0,0,W*S,h*S);
      if(i)P.addPage();const off=i?M:0;P.addImage(c.toDataURL('image/jpeg',.9),'JPEG',0,off*k,W*k,h*k);P.setFontSize(8);P.text(`${i+1} / ${cuts.length-1}`,297.6,830,{align:'center'})}
    await saveBlob(name,P.output('blob'))}catch(e){toast('حصلت مشكلة في عمل الـ PDF')}finally{d.remove()}
}
/* ---------- patients ---------- */
const PT={all:()=>ls.get('pts',[]),put:a=>ls.set('pts',a),get:id=>PT.all().find(p=>p.id===id),cur:()=>ls.get('ptCur',''),
  age:p=>p.by?new Date().getFullYear()-p.by:'',sex:p=>({m:'ذكر',f:'أنثى'}[p.sex]||''),log:id=>ls.get('log',[]).filter(e=>e.p===id)};
const dday=t=>new Date(t).toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'});
function ptFill(){const s=$('#shp');if(!s)return;const a=PT.all(),c=PT.cur();s.hidden=!a.length;s.innerHTML=`<option value="">بدون مريض</option>`+a.map(p=>`<option value="${p.id}"${p.id===c?' selected':''}>${esc(p.name)}${p.no?' · '+esc(p.no):''}</option>`).join('')}
function ptReport(p,es,title){const C=ls.get('clinic',{}),rows=es.slice().sort((a,b)=>a.t-b.t);
  return `<div class="blk" style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0a5cff;padding-bottom:10px"><div><h1>${esc(C.name||'تقرير فحص النظر')}</h1>${C.dr?`<div>${esc(C.dr)}</div>`:''}${C.addr?`<div style="color:#555">${esc(C.addr)}</div>`:''}${C.tel?`<div class="en" style="color:#555">${esc(C.tel)}</div>`:''}</div><div style="text-align:left;color:#555">${esc(dday(Date.now()))}<br>${esc(title)}</div></div>
  <h3>بيانات المريض</h3><table><tr><th>الاسم</th><td>${esc(p.name)}</td><th>رقم الملف</th><td class="en">${esc(p.no||'—')}</td></tr><tr><th>السن</th><td>${PT.age(p)||'—'}</td><th>النوع</th><td>${PT.sex(p)||'—'}</td></tr>${p.note?`<tr><th>ملاحظات</th><td colspan="3">${esc(p.note)}</td></tr>`:''}</table>
  <h3>النتايج</h3>${rows.length?`<table><tr><th style="width:18%">التاريخ</th><th style="width:22%">الاختبار</th><th style="width:8%">العين</th><th>النتيجة</th></tr>${rows.map(e=>`<tr><td>${esc(new Date(e.t).toLocaleDateString('en-GB'))}</td><td class="en">${esc(e.n)}</td><td class="en">${esc(e.e||'')}</td><td><span class="en">${esc(e.v)}</span>${e.o?`<div style="color:#555">${esc(e.o)}</div>`:''}</td></tr>`).join('')}</table>`:'<p>مفيش نتايج محفوظة.</p>'}
  <div class="blk" style="display:flex;justify-content:space-between;margin-top:46px"><span>التوقيع: ....................................</span><span>الختم</span></div>
  <p class="blk" style="font-size:11px;color:#666;margin-top:24px">النتايج دي من أدوات فحص مبدئي على الموبايل، وبتتفسّر مع الكشف الإكلينيكي الكامل.</p>`}
function ptTool(el){
  let armed=false,q='';
  const tests=['VA (distance)','VA (near)','Pinhole','Refraction','IOP','Color vision','Amsler','Cover test','Fundus','ملاحظة'];
  const list=()=>{const a=PT.all(),c=PT.cur(),L=ls.get('log',[]),last=id=>{const x=L.filter(e=>e.p===id);return x.length?Math.max(...x.map(e=>e.t)):0};
    const f=a.filter(p=>!q||(p.name+' '+(p.no||'')+' '+(p.tel||'')).toLowerCase().includes(q.toLowerCase())).sort((x,y)=>(last(y.id)||y.c)-(last(x.id)||x.c));
    el.innerHTML=`<div class="pad" style="max-width:680px"><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="pq" type="search" placeholder="دوّر بالاسم أو رقم الملف…" value="${esc(q)}" style="flex:1;min-width:180px;padding:12px;border-radius:12px;font-size:16px"><button id="pn" class="on">＋ مريض جديد</button><button id="pcl">بيانات العيادة للتقرير</button></div>
    ${c&&PT.get(c)?`<p class="note" style="margin:12px 0 0">المريض الحالي: <b>${esc(PT.get(c).name)}</b>. أي نتيجة تحفظها من زرار «حفظ» هتتسجل في ملفه. <a href="#" id="pnc">إلغاء</a></p>`:''}
    <div style="display:grid;gap:8px;margin-top:14px">${f.map(p=>{const n=L.filter(e=>e.p===p.id).length,lt=last(p.id);return `<button data-p="${p.id}" style="text-align:start;display:block;padding:12px 14px;min-height:0;${p.id===c?'outline:2px solid var(--blue)':''}"><b style="font-size:17px">${esc(p.name)}</b> <span style="color:var(--mute)">${[p.no&&'ملف '+esc(p.no),PT.age(p)&&PT.age(p)+' سنة',PT.sex(p)].filter(Boolean).join(' · ')}</span><span style="display:block;color:var(--mute);font-size:13px">${n} نتيجة${lt?' · آخر زيارة '+dday(lt):''}</span></button>`}).join('')||`<p style="color:var(--mute)">${a.length?'مفيش نتايج للبحث ده.':'لسه مفيش مرضى. دوس «مريض جديد».'}</p>`}</div>
    <p class="note">الملفات محفوظة على الجهاز ده بس. اعمل <a href="#bak">نسخة احتياطية</a> كل فترة عشان متضيعش.</p></div>`;
    $('#pq').oninput=e=>{q=e.target.value;const p=e.target.selectionStart;list();const i=$('#pq');i.focus();try{i.setSelectionRange(p,p)}catch(x){}};
    $('#pn').onclick=()=>form();$('#pcl').onclick=clinic;if($('#pnc'))$('#pnc').onclick=e=>{e.preventDefault();ls.set('ptCur','');list()};
    el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>one(b.dataset.p))};
  const form=(p={})=>{el.innerHTML=`<div class="pad" style="max-width:560px"><button id="bk">← رجوع</button><h2 style="font-size:22px">${p.id?'تعديل بيانات المريض':'مريض جديد'}</h2><div class="form">
    <label>الاسم<input id="fn" value="${esc(p.name||'')}"></label><label>رقم الملف<input id="fno" value="${esc(p.no||'')}"></label>
    <label>سنة الميلاد<input id="fby" type="number" inputmode="numeric" value="${p.by||''}" placeholder="مثلًا 1985"></label>
    <label>أو السن<input id="fag" type="number" inputmode="numeric" placeholder="بالسنين"></label>
    <label>النوع<select id="fsx"><option value="">—</option><option value="m"${p.sex==='m'?' selected':''}>ذكر</option><option value="f"${p.sex==='f'?' selected':''}>أنثى</option></select></label>
    <label>التليفون<input id="ftl" type="tel" value="${esc(p.tel||'')}"></label><label>ملاحظات (التاريخ المرضي، النضارة…)<textarea id="fnt" rows="3">${esc(p.note||'')}</textarea></label></div>
    <div class="ctl" style="border:0;padding:0"><button id="fsv" class="on">حفظ</button></div></div>`;
    $('#bk').onclick=()=>p.id?one(p.id):list();
    $('#fsv').onclick=()=>{const name=$('#fn').value.trim();if(!name){toast('اكتب الاسم');return}let by=+$('#fby').value||0;const ag=+$('#fag').value;if(!by&&ag)by=new Date().getFullYear()-ag;
      const a=PT.all(),o={...p,id:p.id||('p'+Date.now().toString(36)),c:p.c||Date.now(),name,no:$('#fno').value.trim(),by:by||'',sex:$('#fsx').value,tel:$('#ftl').value.trim(),note:$('#fnt').value.trim()};
      const i=a.findIndex(x=>x.id===o.id);if(i<0)a.push(o);else a[i]=o;PT.put(a);if(!p.id)ls.set('ptCur',o.id);toast('اتحفظ');one(o.id)}};
  const clinic=()=>{const C=ls.get('clinic',{});el.innerHTML=`<div class="pad" style="max-width:560px"><button id="bk">← رجوع</button><h2 style="font-size:22px">بيانات العيادة (بتظهر فوق التقرير)</h2><div class="form">
    <label>اسم العيادة<input id="cn" value="${esc(C.name||'')}"></label><label>اسم الدكتور<input id="cd" value="${esc(C.dr||'')}"></label><label>العنوان<input id="ca" value="${esc(C.addr||'')}"></label><label>التليفون<input id="ct" value="${esc(C.tel||'')}"></label></div>
    <div class="ctl" style="border:0;padding:0"><button id="csv2" class="on">حفظ</button></div></div>`;$('#bk').onclick=list;
    $('#csv2').onclick=()=>{ls.set('clinic',{name:$('#cn').value.trim(),dr:$('#cd').value.trim(),addr:$('#ca').value.trim(),tel:$('#ct').value.trim()});toast('اتحفظ');list()}};
  const add=p=>{el.innerHTML=`<div class="pad" style="max-width:560px"><button id="bk">← رجوع</button><h2 style="font-size:22px">إضافة نتيجة لـ ${esc(p.name)}</h2><div class="form">
    <label>الاختبار<input id="at2" list="atl" value="Refraction"><datalist id="atl">${tests.map(t=>`<option value="${t}">`).join('')}</datalist></label>
    <label>العين<select id="ae2"><option>OD</option><option>OS</option><option>OU</option><option value="">—</option></select></label>
    <label>النتيجة<input id="av2" dir="ltr" placeholder="مثلًا −1.50 / −0.75 × 180 · 6/6"></label><label>ملاحظة<input id="ao2"></label></div>
    <div class="ctl" style="border:0;padding:0"><button id="asv" class="on">حفظ</button></div></div>`;$('#bk').onclick=()=>one(p.id);
    $('#asv').onclick=()=>{const v=$('#av2').value.trim(),n=$('#at2').value.trim()||'ملاحظة';if(!v&&!$('#ao2').value.trim()){toast('اكتب النتيجة');return}const L=ls.get('log',[]);L.push({t:Date.now(),id:'man',n,e:$('#ae2').value,v,o:$('#ao2').value.trim(),p:p.id});ls.set('log',L);toast('اتحفظت');one(p.id)}};
  const one=id=>{const p=PT.get(id);if(!p){list();return}const es=PT.log(id).sort((a,b)=>b.t-a.t),days={};es.forEach(e=>{const k=new Date(e.t).toDateString();(days[k]=days[k]||[]).push(e)});
    const isC=PT.cur()===id,lastDay=es.length?new Date(es[0].t).toDateString():null;
    el.innerHTML=`<div class="pad" style="max-width:680px"><button id="bk">← المرضى</button><h2 style="font-size:24px;margin:12px 0 2px">${esc(p.name)}</h2><p style="margin:0;color:var(--mute)">${[p.no&&'ملف '+esc(p.no),PT.age(p)&&PT.age(p)+' سنة',PT.sex(p),p.tel&&`<span dir="ltr">${esc(p.tel)}</span>`].filter(Boolean).join(' · ')}</p>${p.note?`<p style="white-space:pre-wrap">${esc(p.note)}</p>`:''}
    <div class="ctl" style="border:0;padding:0;justify-content:flex-start;flex-wrap:wrap"><button id="pc" class="${isC?'on':''}">${isC?'✓ المريض الحالي':'اختاره للفحص دلوقتي'}</button><button id="pa">＋ نتيجة يدوي</button><button id="pr1"${es.length?'':' disabled'}>PDF آخر زيارة</button><button id="pra"${es.length?'':' disabled'}>PDF كل الزيارات</button><button id="pe">تعديل</button><button id="pd">${armed?'متأكد؟ امسح المريض':'مسح'}</button></div>
    ${Object.entries(days).map(([k,a])=>`<h3 style="font-size:16px;margin:16px 0 6px">${dday(a[0].t)}</h3><div style="display:grid;gap:6px">${a.map(e=>`<div style="background:var(--card);border-radius:12px;padding:10px 12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center"><div><b class="en" style="display:block;text-align:right">${esc(e.n)}${e.e?' · '+esc(e.e):''}</b><span class="en" style="display:block;text-align:right">${esc(e.v)}</span>${e.o?`<span style="color:var(--mute);font-size:14px">${esc(e.o)}</span>`:''}</div><button data-t="${e.t}" aria-label="مسح" style="min-height:0;padding:6px 10px">✕</button></div>`).join('')}</div>`).join('')||'<p style="color:var(--mute)">لسه مفيش نتايج. اختار المريض «للفحص دلوقتي» واعمل أي اختبار ودوس «حفظ»، أو ضيف نتيجة يدوي.</p>'}</div>`;
    $('#bk').onclick=()=>{armed=false;list()};$('#pe').onclick=()=>form(p);$('#pa').onclick=()=>add(p);
    $('#pc').onclick=()=>{ls.set('ptCur',isC?'':id);one(id)};
    const fn=s=>`report-${(p.no||p.name).replace(/[^\p{L}\p{N} _-]/gu,'').trim().replace(/\s+/g,'-')}-${s}.pdf`;
    $('#pr1').onclick=()=>makePDF(ptReport(p,es.filter(e=>new Date(e.t).toDateString()===lastDay),'آخر زيارة'),fn(new Date(es[0].t).toISOString().slice(0,10)));
    $('#pra').onclick=()=>makePDF(ptReport(p,es,'كل الزيارات'),fn('all'));
    $('#pd').onclick=()=>{if(!armed){armed=true;one(id);later(()=>{if(armed){armed=false;if($('#pd'))one(id)}},3000);return}armed=false;PT.put(PT.all().filter(x=>x.id!==id));ls.set('log',ls.get('log',[]).filter(e=>e.p!==id));if(PT.cur()===id)ls.set('ptCur','');toast('اتمسح المريض ونتايجه');list()};
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ls.set('log',ls.get('log',[]).filter(e=>e.t!==+b.dataset.t));one(id)})};
  list();
}
/* ---------- appearance: accent + text size ---------- */
const ACC=[['#0a5cff','أزرق'],['#00897b','أخضر مزرق'],['#7a3cff','بنفسجي'],['#d81b60','وردي'],['#e65100','برتقالي'],['#37474f','رمادي']];
function uiApply(){const u=ls.get('ui',{}),r=document.documentElement;if(u.acc)r.style.setProperty('--blue',u.acc);else r.style.removeProperty('--blue');r.style.setProperty('--zm',u.zm||1)}
function uiSec(){const u=ls.get('ui',{});return `<section><h3>الألوان وحجم الخط</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${ACC.map(([c,n])=>`<button data-acc="${c}" aria-label="${n}" title="${n}" style="width:44px;min-width:0;background:${c};${(u.acc||'#0a5cff')===c?'outline:3px solid var(--ink);outline-offset:2px':''}"></button>`).join('')}</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${[[.9,'صغير'],[1,'عادي'],[1.12,'كبير'],[1.25,'أكبر']].map(([z,n])=>`<button data-zm="${z}" style="${(u.zm||1)===z?'background:var(--blue);color:#fff':''}">${n}</button>`).join('')}</div><p class="note" style="margin:6px 0 0">حجم الخط بيغيّر الواجهة بس. اللوحات والاختبارات بتفضل بمقاسها المظبوط.</p></section>`}
addEventListener('click',e=>{const a=e.target.closest('[data-acc],[data-zm]');if(!a||!a.closest('#body'))return;const u=ls.get('ui',{});if(a.dataset.acc)u.acc=a.dataset.acc;else u.zm=+a.dataset.zm;ls.set('ui',u);uiApply();if(typeof stgTool==='function')stgTool($('#body'))});
uiApply();
/* ---------- edu: narration, fullscreen, share image ---------- */
function eduExtras(el,t,tx){const box=el.querySelector('.pad');if(!box)return;const bar=document.createElement('div');bar.className='ctl';bar.style.cssText='border:0;padding:0;justify-content:flex-start;flex-wrap:wrap;margin-top:10px';
  bar.innerHTML=`<button id="esay">🔊 اشرح بالصوت</button><button id="efs">⛶ ملء الشاشة</button><button id="eimg">🖼️ صورة للمريض</button>`;box.querySelector('h2').after(bar);
  let on=false;const plain=(t+'. '+tx).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
  $('#esay').onclick=async()=>{if(on){on=false;try{speechSynthesis.cancel()}catch(e){}try{const T=capPl('TextToSpeech');T&&T.stop()}catch(e){}$('#esay').textContent='🔊 اشرح بالصوت';return}on=true;$('#esay').textContent='⏹ وقّف';
    for(const s of plain.split(/(?<=[.،؛:!?])\s+/)){if(!on||!$('#esay'))break;await say(s,'ar')}on=false;if($('#esay'))$('#esay').textContent='🔊 اشرح بالصوت'};
  CL.push(()=>{on=false;try{speechSynthesis.cancel()}catch(e){}});
  $('#efs').onclick=()=>{const r=box;try{(r.requestFullscreen||r.webkitRequestFullscreen).call(r)}catch(e){toast('ملء الشاشة مش متاح هنا')}};
  $('#eimg').onclick=async()=>{const svg=box.querySelector('svg');if(!svg)return;const W=1080,s=new XMLSerializer().serializeToString(svg),vb=svg.viewBox.baseVal,H=Math.round(W*(vb&&vb.height?vb.height/vb.width:.6));
    const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H+150;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H+150);g.drawImage(img,0,0,W,H);g.fillStyle='#111';g.font="bold 48px 'IBM Plex Sans Arabic',sans-serif";g.textAlign='center';g.direction='rtl';g.fillText(t,W/2,H+90);c.toBlob(b=>b&&saveBlob(`eye-${Date.now()}.png`,b),'image/png')};
    img.onerror=()=>toast('مقدرتش أعمل الصورة');img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.includes('xmlns=')?s:s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'))}}
GD.pt=['ملف لكل مريض على الجهاز: البيانات الأساسية، وكل النتايج اللي اتحفظت له، مترتبة بالزيارة، وتقرير PDF تبعته أو تطبعه.','دوس «مريض جديد» أو اختار مريض و«اختاره للفحص دلوقتي». بعد كده أي اختبار تعمله ودوس «حفظ» فوق، النتيجة تتسجل في ملفه. وتقدر تضيف نتيجة يدوي (زي الانكسار أو الضغط).','الملفات على الجهاز بس، فاعمل نسخة احتياطية كل فترة. بيانات العيادة اللي في التقرير بتتظبط من «بيانات العيادة للتقرير».'];
