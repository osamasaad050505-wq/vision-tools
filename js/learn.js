'use strict';
/* ================= v1.6 LEARNING + LIBRARY ================= */
Object.assign(SRC,{
  wills:{n:'The Wills Eye Manual, 9th ed.',d:'Rapuano CJ, Penne ME, Richards CJ (eds). Wolters Kluwer. المراجع بالفصل والقسم (مثلًا §8.5) ورقم صفحة ملف الـ PDF.'},
  amb:{n:'AAO Amblyopia PPP (2022)',d:'Cruz OA et al. Ophthalmology 2023;130:P136–P178. متاح مجانًا على aao.org/ppp.',u:'https://www.aao.org/preferred-practice-pattern/amblyopia-ppp-2022'},
  exo:{n:'AAO Esotropia and Exotropia PPP (2022)',d:'Sprunger DT et al. Ophthalmology 2023;130:P179–P221. متاح مجانًا على aao.org/ppp.',u:'https://www.aao.org/education/preferred-practice-pattern/esotropia-exotropia-ppp'},
  nashar:{n:'Al-Nashar HY. Optics & Refraction, 3rd ed. (2014)',d:'كتاب البصريات للدكتور هيثم النشار، الزقازيق. أرقام الصفحات هي صفحات ملف الـ PDF (نسختك).'}
});
SRC.ppp.u='https://www.aao.org/preferred-practice-pattern/pediatric-eye-evaluations-ppp-2022';
const LIBKEYS=['ppp','wills','amb','exo','nashar'];

/* ---------- IndexedDB library ---------- */
const DB={p:null,open(){return this.p||(this.p=new Promise((ok,no)=>{let r;try{r=indexedDB.open('vt_lib',1)}catch(e){no(e);return}r.onupgradeneeded=()=>{const d=r.result;['docs','blobs','text'].forEach(s=>{if(!d.objectStoreNames.contains(s))d.createObjectStore(s,{keyPath:'id'})})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}).catch(e=>{this.p=null;throw e}))},
  async tx(s,m,f){const d=await this.open();return new Promise((ok,no)=>{const t=d.transaction(s,m),st=t.objectStore(s);let res;const q=f(st);if(q)q.onsuccess=()=>res=q.result;t.oncomplete=()=>ok(res);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})},
  all(s){return this.tx(s,'readonly',st=>st.getAll())},get(s,id){return this.tx(s,'readonly',st=>st.get(id))},put(s,v){return this.tx(s,'readwrite',st=>st.put(v))},del(s,id){return this.tx(s,'readwrite',st=>st.delete(id))}};
let PDFJS=null;
async function pdfjs(){if(PDFJS)return PDFJS;const V='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';const m=await import(V+'pdf.min.mjs');
  try{const w=await (await fetch(V+'pdf.worker.min.mjs')).text();m.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([w],{type:'text/javascript'}))}catch(e){m.GlobalWorkerOptions.workerSrc=V+'pdf.worker.min.mjs'}
  return PDFJS=m}
const docCache={};
async function openDoc(id){if(docCache[id])return docCache[id];const b=await DB.get('blobs',id);if(!b)throw new Error('missing');const L=await pdfjs();return docCache[id]=await L.getDocument({data:new Uint8Array(await b.blob.arrayBuffer())}).promise}
const libDocs=async()=>{try{return (await DB.all('docs')).sort((a,b)=>b.added-a.added)}catch(e){return null}};
const docFor=async k=>{const L=await libDocs();return L&&L.find(d=>d.key===k&&!d.old)};
const fmtDate=t=>new Date(t).toLocaleDateString('ar-EG',{year:'numeric',month:'short',day:'numeric'});
const askBox=(msg,btns)=>new Promise(ok=>{const o=document.createElement('div');o.className='askbox';o.style.cssText='position:fixed;inset:0;background:rgb(0 0 0/.45);z-index:20;display:flex;align-items:center;justify-content:center;padding:16px';
  o.innerHTML=`<div style="background:var(--bg);border-radius:18px;padding:18px;max-width:420px;width:100%"><p style="margin:0 0 14px;line-height:1.7">${msg}</p><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end">${btns.map((b,i)=>`<button data-i="${i}" class="${b[1]?'on':''}">${b[0]}</button>`).join('')}</div></div>`;
  o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{o.remove();ok(+b.dataset.i)});document.body.appendChild(o)});

let LIBSTATE={view:'list',id:null,page:1,zoom:1,q:'',hl:''};
function libTool(el){
  let busy=false;
  const list=async()=>{LIBSTATE.view='list';const L=await libDocs();
    if(L===null){el.innerHTML=`<div class="pad"><p>المكتبة محتاجة تخزين على الجهاز، ومش متاح في الوضع ده. افتح النسخة المستقلة (الموقع أو التطبيق).</p></div>`;return}
    el.innerHTML=`<div class="pad"><p style="margin-top:0">مراجعك محفوظة على الجهاز ده بس، ومش بتترفع لأي مكان.</p>
    <div class="ctl" style="border:0;justify-content:flex-start;padding:0">${fbtn('lf','أضف مرجع (PDF)','application/pdf',null,1)}</div><div id="imp"></div>
    <div style="display:flex;gap:8px;margin-top:14px"><input id="lq" type="search" placeholder="دوّر في كل المراجع والدروس…" style="flex:1" value="${esc(LIBSTATE.q)}"><button id="lgo" class="on">دوّر</button></div><div id="lres"></div>
    <h3 style="font-size:17px;margin:20px 0 6px">المراجع على الجهاز</h3><div id="ll">${L.length?'':'<p class="note">لسه مفيش مراجع. اضغط «أضف مرجع».</p>'}</div>
    <h3 style="font-size:17px;margin:20px 0 6px">روابط رسمية</h3>${LIBKEYS.filter(k=>SRC[k].u).map(k=>`<p style="margin:6px 0"><a href="${SRC[k].u}" target="_blank" rel="noopener" class="en">${SRC[k].n}</a></p>`).join('')}</div>`;
    $('#ll').innerHTML+=L.map(d=>`<div style="background:var(--card);border-radius:14px;padding:12px 14px;margin-top:8px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center"><div><b style="display:block">${esc(d.title)}</b><span style="color:var(--mute);font-size:13px">${d.pages} صفحة · ${fmtDate(d.added)}${d.old?' · <b style="color:var(--amber)">نسخة قديمة</b>':''}${d.hasText?'':' · من غير نص (البحث مش شغال)'}</span></div><div style="display:flex;gap:6px"><button data-o="${d.id}" class="on">افتح</button><button data-x="${d.id}" aria-label="حذف">✕</button></div></div>`).join('');
    el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>view(b.dataset.o,1));
    el.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{const d=L.find(x=>x.id===b.dataset.x);if(await askBox(`تمسح «${esc(d.title)}» من الجهاز؟ الملف هيتمسح خالص.`,[['إلغاء'],['امسح',1]])!==1)return;await delDoc(d.id);list()});
    $('#lf').onchange=e=>{const f=e.target.files[0];if(f)importPdf(f)};
    const run=()=>{LIBSTATE.q=$('#lq').value.trim();if(LIBSTATE.q)search(LIBSTATE.q)};$('#lgo').onclick=run;$('#lq').onkeydown=e=>{if(e.key==='Enter')run()};if(LIBSTATE.q)search(LIBSTATE.q)};
  const delDoc=async id=>{await DB.del('docs',id);await DB.del('blobs',id);await DB.del('text',id);delete docCache[id]};
  const importPdf=async f=>{if(busy)return;busy=true;const box=$('#imp');
    const guess=/wills/i.test(f.name)?'wills':/nashar|optic/i.test(f.name)?'nashar':/amblyopia/i.test(f.name)?'amb':/exotropia|esotropia/i.test(f.name)?'exo':/pediatric/i.test(f.name)?'ppp':'';
    box.innerHTML=`<div style="background:var(--card);border-radius:14px;padding:12px 14px;margin-top:10px"><b>${esc(f.name)}</b><div class="form" style="margin-top:8px"><label>ده أنهي مرجع؟<select id="rk">${LIBKEYS.map(k=>`<option value="${k}"${k===guess?' selected':''}>${SRC[k].n}</option>`).join('')}<option value="other"${guess?'':' selected'}>مرجع تاني</option></select></label><label>الاسم<input id="rn" value="${esc(guess?SRC[guess].n:f.name.replace(/\.pdf$/i,''))}"></label></div><div class="ctl" style="border:0;justify-content:flex-start;padding:10px 0 0"><button id="rok" class="on">حفظ</button><button id="rno">إلغاء</button></div><p id="rst" class="note"></p></div>`;
    $('#rk').onchange=e=>{if(e.target.value!=='other')$('#rn').value=SRC[e.target.value].n};
    $('#rno').onclick=()=>{busy=false;box.innerHTML=''};
    $('#rok').onclick=async()=>{const key=$('#rk').value,title=$('#rn').value.trim()||f.name,st=$('#rst');$('#rok').disabled=true;
      try{const prev=key==='other'?null:await docFor(key);let delOld=false;
        if(prev){const c=await askBox(`فيه نسخة أقدم من المرجع ده (${esc(prev.title)}، اتضافت ${fmtDate(prev.added)}). تحب تمسحها؟`,[['احتفظ بالاتنين'],['امسح القديمة',1]]);
          if(c===1)delOld=await askBox('متأكد؟ النسخة القديمة هتتمسح من الجهاز خالص.',[['لأ، احتفظ بيها'],['أيوه امسحها',1]])===1}
        st.textContent='بيقرا الملف…';const L=await pdfjs(),buf=new Uint8Array(await f.arrayBuffer()),pdf=await L.getDocument({data:buf.slice()}).promise,n=pdf.numPages,T=[];let chars=0;
        for(let i=1;i<=n;i++){const p=await pdf.getPage(i),tc=await p.getTextContent();const s=tc.items.map(x=>x.str).join(' ');T.push(s);chars+=s.trim().length;p.cleanup();if(i%10===0||i===n){st.textContent=`بيجهّز البحث: صفحة ${i} من ${n}`;await new Promise(r=>setTimeout(r))}}
        const id='d'+Date.now();await DB.put('blobs',{id,blob:new Blob([buf],{type:'application/pdf'})});await DB.put('text',{id,pages:T});
        await DB.put('docs',{id,key,title,name:f.name,size:f.size,pages:n,added:Date.now(),hasText:chars>n*20});
        if(prev){if(delOld)await delDoc(prev.id);else{prev.old=true;await DB.put('docs',prev)}}
        pdf.destroy();busy=false;toast('اتضاف للمكتبة');list()}
      catch(e){busy=false;st.textContent=e&&/fetch|import|module/i.test(String(e))?'عارض الـ PDF محتاج نت أول مرة. اتأكد من النت وجرّب تاني.':'مقدرتش أقرا الملف ده: '+esc(String(e&&e.message||e));$('#rok').disabled=false}}};
  const search=async q=>{const box=$('#lres');box.innerHTML='<p class="note">بيدوّر…</p>';const nq=norm(q),R=[];
    const L=(await libDocs())||[];for(const d of L){const t=await DB.get('text',d.id);if(!t)continue;t.pages.forEach((s,i)=>{const ns=norm(s),j=ns.indexOf(nq);if(j>=0&&R.length<200)R.push({d,p:i+1,snip:s.slice(Math.max(0,j-70),j+q.length+90)})})}
    const LS=lessonSearch(q),K=kbSearch(q);
    const hi=s=>esc(s).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'ig'),m=>`<mark>${m}</mark>`);
    box.innerHTML=(LS.length?`<h4 style="margin:14px 0 4px">في الدروس</h4>${LS.slice(0,6).map(([c,l])=>`<button data-l="${c.id}|${l.id}" style="display:block;width:100%;text-align:start;margin-top:6px">${l.t} <span style="color:var(--mute);font-size:13px">· ${c.t}</span></button>`).join('')}`:'')+
      (K.length?`<h4 style="margin:14px 0 4px">في «اسأل المراجع»</h4>${K.map(kbCard).join('')}`:'')+
      `<h4 style="margin:14px 0 4px">في المراجع (${R.length}${R.length>=200?'+':''})</h4>`+(R.length?R.slice(0,60).map(r=>`<button data-r="${r.d.id}|${r.p}" style="display:block;width:100%;text-align:start;margin-top:6px;line-height:1.5;padding:8px 12px"><b>${esc(r.d.title)}</b> · ص ${r.p}<br><span style="color:var(--mute);font-size:13px;direction:ltr;unicode-bidi:plaintext">…${hi(r.snip)}…</span></button>`).join(''):'<p class="note">مفيش نتايج في نصوص المراجع.</p>');
    box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const[id,p]=b.dataset.r.split('|');LIBSTATE.hl=q;view(id,+p)});
    box.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const[c,l]=b.dataset.l.split('|');LRN={c,l,tab:'read'};location.hash='lrn'})};
  const view=async(id,page)=>{Object.assign(LIBSTATE,{view:'doc',id,page});const d=(await libDocs()).find(x=>x.id===id);if(!d){list();return}
    el.innerHTML=`<div class="ctl"><button id="bk">← المكتبة</button><button id="pv">◀</button><label><input id="pn" type="number" inputmode="numeric" style="width:5em" value="${page}"> / ${d.pages}</label><button id="nx2">▶</button><button id="zo">−</button><button id="zi">+</button><button id="toc">الفهرس</button></div>
    <div id="hlb" class="note pad" style="margin:0;${LIBSTATE.hl?'':'display:none'}">متعلّم على: <mark>${esc(LIBSTATE.hl)}</mark> <button id="hlx" style="min-height:32px">شيل</button></div>
    <div id="tocb" hidden class="pad"></div><div id="pg" style="flex:1;overflow:auto;background:#555;text-align:center;padding:8px"><p class="note" style="color:#eee">بيحمّل…</p></div>`;
    $('#bk').onclick=()=>{LIBSTATE.hl='';list()};
    let pdf;try{pdf=await openDoc(id)}catch(e){$('#pg').innerHTML=`<p style="color:#fff;padding:20px">${/fetch|import|module/i.test(String(e))?'عارض الـ PDF محتاج نت أول مرة.':'مقدرتش أفتح الملف.'}</p>`;return}
    let rendering=null;
    const draw=async()=>{const n=Math.max(1,Math.min(d.pages,LIBSTATE.page));LIBSTATE.page=n;$('#pn').value=n;const p=await pdf.getPage(n);if(!$('#pg'))return;const W=Math.max(280,$('#pg').clientWidth-20),v0=p.getViewport({scale:1}),sc=W/v0.width*LIBSTATE.zoom,v=p.getViewport({scale:sc}),dpr=Math.min(2,devicePixelRatio||1);
      const c=document.createElement('canvas');c.width=v.width*dpr;c.height=v.height*dpr;c.style.width=v.width+'px';c.style.height=v.height+'px';c.style.background='#fff';
      if(rendering)try{rendering.cancel()}catch(e){}rendering=p.render({canvasContext:c.getContext('2d'),viewport:v,transform:[dpr,0,0,dpr,0,0]});try{await rendering.promise}catch(e){return}
      const box=document.createElement('div');box.style.cssText='position:relative;display:inline-block';box.appendChild(c);
      if(LIBSTATE.hl){const tc=await p.getTextContent(),hq=norm(LIBSTATE.hl);tc.items.forEach(it=>{if(!norm(it.str).includes(hq))return;const[x,y]=[it.transform[4],it.transform[5]],h=it.height||Math.hypot(it.transform[2],it.transform[3]);const r=v.convertToViewportRectangle([x,y,x+it.width,y+h]);const m=document.createElement('div');m.style.cssText=`position:absolute;left:${Math.min(r[0],r[2])}px;top:${Math.min(r[1],r[3])}px;width:${Math.abs(r[2]-r[0])}px;height:${Math.abs(r[3]-r[1])}px;background:rgb(255 200 0/.45);pointer-events:none`;box.appendChild(m)})}
      $('#pg').innerHTML='';$('#pg').appendChild(box);$('#pg').scrollTop=0;
      const lp=ls.get('libpos',{});lp[id]=n;ls.set('libpos',lp)};
    $('#pv').onclick=()=>{LIBSTATE.page--;draw()};$('#nx2').onclick=()=>{LIBSTATE.page++;draw()};$('#pn').onchange=e=>{LIBSTATE.page=+e.target.value||1;draw()};
    $('#zi').onclick=()=>{LIBSTATE.zoom=Math.min(4,LIBSTATE.zoom*1.25);draw()};$('#zo').onclick=()=>{LIBSTATE.zoom=Math.max(.5,LIBSTATE.zoom/1.25);draw()};
    if($('#hlx'))$('#hlx').onclick=()=>{LIBSTATE.hl='';$('#hlb').style.display='none';draw()};
    $('#toc').onclick=async()=>{const b=$('#tocb');if(!b.hidden){b.hidden=true;return}b.hidden=false;b.innerHTML='<p class="note">بيحمّل الفهرس…</p>';let o=null;try{o=await pdf.getOutline()}catch(e){}
      if(!o||!o.length){b.innerHTML='<p class="note">الملف ده مفيهوش فهرس.</p>';return}const flat=[];const walk=(a,dp)=>a.forEach(x=>{flat.push([x,dp]);if(x.items&&dp<1)walk(x.items,dp+1)});walk(o,0);
      b.innerHTML=flat.slice(0,400).map(([x,dp],i)=>`<button data-t="${i}" style="display:block;width:100%;text-align:start;margin-top:4px;min-height:38px;padding-inline-start:${12+dp*18}px">${esc(x.title)}</button>`).join('');
      b.querySelectorAll('[data-t]').forEach(bt=>bt.onclick=async()=>{const x=flat[+bt.dataset.t][0];try{let dst=x.dest;if(typeof dst==='string')dst=await pdf.getDestination(dst);const ix=await pdf.getPageIndex(dst[0]);LIBSTATE.page=ix+1;b.hidden=true;draw()}catch(e){toast('مقدرتش أوصل للصفحة دي')}})};
    keys=e=>{if(e.key==='ArrowLeft'){LIBSTATE.page++;draw()}else if(e.key==='ArrowRight'){LIBSTATE.page--;draw()}};
    draw()};
  if(LIBSTATE.view==='doc'&&LIBSTATE.id)view(LIBSTATE.id,LIBSTATE.page);else list();
}
async function openRef(k,page,q){const d=await docFor(k).catch(()=>null);if(!d){const c=await askBox(`مرجع «${esc(SRC[k].n)}» مش موجود في مكتبتك على الجهاز ده. ضيفه من «المكتبة» وبعدها الزرار ده هيفتح الصفحة على طول.`,[['تمام'],['افتح المكتبة',1]]);if(c===1){LIBSTATE={view:'list',id:null,page:1,zoom:1,q:'',hl:''};location.hash='lib'}return}
  LIBSTATE={view:'doc',id:d.id,page:page||1,zoom:1,q:'',hl:q||''};location.hash='lib'}

/* ---------- courses / lessons ---------- */
let LRN={c:null,l:null,tab:'read'};
const allLessons=()=>COURSES.flatMap(c=>c.lessons.map(l=>[c,l]));
function lessonSearch(q){const Q=[...new Set(toks(q))].filter(w=>!STOP.has(w));if(!Q.length)return[];return allLessons().map(([c,l])=>{const H=toks(l.t+' '+(l.k||'')),B=toks(l.body.replace(/<[^>]+>/g,' '));let s=0;Q.forEach(w=>{if(H.includes(w))s+=3;else if(B.includes(w))s+=1});return{c,l,s}}).filter(x=>x.s>=2).sort((a,b)=>b.s-a.s).map(x=>[x.c,x.l])}
const refBtn=r=>`<button data-ref="${r.k}|${r.p||1}" style="min-height:36px;font-size:14px"><span class="en">${SRC[r.k].n.split(',')[0].replace(/\(.*\)/,'').trim()}</span> ${r.s?`§${r.s}`:''}${r.p?` · ص ${r.p}`:''}</button>`;
const lp=()=>ls.get('lp',{}),lpSet=(id,o)=>{const L=lp();L[id]=Object.assign(L[id]||{},o);ls.set('lp',L)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cardBox='background:var(--card);border-radius:14px;padding:14px;margin-top:10px';
function lrnTool(el){
  const home=()=>{LRN={c:null,l:null,tab:'read'};const P=lp(),FC=fcDue().length;
    el.innerHTML=`<div class="pad"><p style="margin-top:0">دروس قصيرة، وتحت كل درس اختبارات بأنواع مختلفة، وكل معلومة مكتوب مصدرها.</p>
    <div class="ctl" style="border:0;justify-content:flex-start;padding:0"><a href="#exm"><button class="on">وضع الامتحان</button></a><button id="fcall">مراجعة الـ flashcards${FC?` (${FC})`:''}</button><a href="#lib"><button>المكتبة</button></a></div>
    ${COURSES.map(c=>{const done=c.lessons.filter(l=>P[l.id]&&P[l.id].seen).length;return `<h3 style="font-size:19px;margin:22px 0 4px">${c.t}</h3><p class="note" style="margin:0 0 6px">${done} من ${c.lessons.length} درس اتقرا</p>${c.lessons.map(l=>{const p=P[l.id]||{};return `<button data-c="${c.id}" data-l="${l.id}" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;width:100%;text-align:start;margin-top:6px;min-height:52px;align-items:center"><span>${p.seen?'✓ ':''}${l.t}</span><span style="color:var(--mute);font-size:13px">${p.best!=null?p.best+'%':''}</span></button>`}).join('')}`}).join('')}</div>`;
    el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{LRN={c:b.dataset.c,l:b.dataset.l,tab:'read'};lesson()});
    $('#fcall').onclick=()=>{LRN={c:null,l:null,tab:'fcdue'};fcRun(el,fcDue(),home)}};
  const lesson=()=>{const c=COURSES.find(x=>x.id===LRN.c),l=c&&c.lessons.find(x=>x.id===LRN.l);if(!l){home();return}lpSet(l.id,{seen:1});
    const T=[['read','الدرس'],['mcq','MCQ',l.mcq],['fc','Flashcards',l.fc],['tf','صح وغلط',l.tf],['num','اكتب الرقم',l.num],['match','توصيل',l.match],['case','حالات',l.cases]].filter(t=>t[0]==='read'||(t[2]&&t[2].length!==0&&(t[0]!=='match'||t[2].pairs)));
    el.innerHTML=`<div class="pad" style="padding-bottom:0"><button id="bk">← ${c.t}</button><h2 style="font-size:24px;margin:12px 0 8px">${l.t}</h2><div style="display:flex;flex-wrap:wrap;gap:6px">${T.map(t=>`<button data-tab="${t[0]}" class="${LRN.tab===t[0]?'on':''}" style="min-height:38px">${t[1]}</button>`).join('')}</div></div><div id="lb2"></div>`;
    $('#bk').onclick=home;el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{LRN.tab=b.dataset.tab;lesson()});
    const box=$('#lb2'),back=()=>lesson();
    if(LRN.tab==='read'){box.innerHTML=`<div class="pad"><div class="lesson" style="line-height:1.8;font-size:17px">${l.body}</div>${l.keys?tbl(['',''],l.keys):''}
      ${l.tool?`<div class="ctl" style="border:0;justify-content:flex-start;padding:12px 0 0"><a href="#${l.tool}"><button class="on">افتح الأداة: ${(T_FIND(l.tool)||[])[2]||l.tool}</button></a></div>`:''}
      <h4 style="margin:18px 0 6px">المصادر</h4><div style="display:flex;flex-wrap:wrap;gap:6px">${l.src.map(refBtn).join('')}</div><p class="note">الزرار بيفتح الصفحة في مكتبتك لو المرجع متضاف على الجهاز. الدرس معاد صياغته للتعليم، ومش نص المرجع.</p></div>`}
    else if(LRN.tab==='mcq')quizRun(box,shuffle(l.mcq).map(q=>({...q,ty:'mcq',src:q.src||l.src[0]})),r=>{lpSet(l.id,{best:Math.max(lp()[l.id]?.best||0,r)})},back);
    else if(LRN.tab==='tf')quizRun(box,shuffle(l.tf).map(([q,a,why,src])=>({ty:'tf',q,a,why,src:src||l.src[0]})),null,back);
    else if(LRN.tab==='num')quizRun(box,shuffle(l.num).map(q=>({...q,ty:'num',src:q.src||l.src[0]})),null,back);
    else if(LRN.tab==='fc')fcRun(box,l.fc.map((f,i)=>({id:l.id+':'+i,f:f[0],b:f[1],src:f[2]||l.src[0]})),back);
    else if(LRN.tab==='match')matchRun(box,l.match,back);
    else if(LRN.tab==='case')caseRun(box,l.cases,back);
    el.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{const[k,p]=b.dataset.ref.split('|');openRef(k,+p)})};
  if(LRN.tab==='fcdue')home();else if(LRN.l)lesson();else home();
}
const T_FIND=id=>T.find(t=>t[0]===id);
const srcTxt=r=>r?`<span class="en">${SRC[r.k].n}</span>${r.s?` §${r.s}`:''}${r.p?` · ص ${r.p}`:''}`:'';
const srcLink=r=>r?`<p class="note" style="margin-top:8px">المصدر: ${srcTxt(r)} <button data-ref="${r.k}|${r.p||1}" style="min-height:30px;font-size:13px">افتح</button></p>`:'';
const wireRefs=box=>box.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{const[k,p]=b.dataset.ref.split('|');openRef(k,+p)});

/* ---------- quiz engine: mcq / tf / num ---------- */
function quizRun(box,Q,done,back,opt={}){
  let i=0,score=0,ans=[],t0=Date.now(),tm=0;
  const timer=()=>{if(!opt.sec)return;const left=Math.max(0,opt.sec-Math.round((Date.now()-t0)/1000));const e=$('#qtm');if(e)e.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;if(left<=0){finish();return}tm=later(timer,1000)};
  const show=()=>{const q=Q[i];if(!q){finish();return}
    let inp='';if(q.ty==='mcq'){q._o=q._o||shuffle(q.o.map((t,j)=>[t,j]));inp=q._o.map(([t,j],k)=>`<button data-k="${j}" style="display:block;width:100%;text-align:start;margin-top:8px;line-height:1.5;padding:10px 12px">${t}</button>`).join('')}
    else if(q.ty==='tf')inp=`<div style="display:flex;gap:10px;margin-top:10px"><button data-k="1" style="flex:1">صح</button><button data-k="0" style="flex:1">غلط</button></div>`;
    else inp=`<div style="display:flex;gap:8px;margin-top:10px"><input id="qn" type="number" step="any" inputmode="decimal" style="flex:1" placeholder="الإجابة${q.unit?' ('+q.unit+')':''}"><button id="qok" class="on">تأكيد</button></div>`;
    box.innerHTML=`<div class="pad"><div style="display:flex;justify-content:space-between;color:var(--mute);font-size:14px"><span>سؤال ${i+1} من ${Q.length}${opt.title?` · ${opt.title}`:''}</span><span id="qtm" class="en"></span><span>${score} صح</span></div>
      <div style="${cardBox}"><b style="display:block;font-size:18px;line-height:1.6">${q.q}</b>${inp}<div id="fb"></div></div></div>`;
    const fb=(ok,txt)=>{$('#fb').innerHTML=`<div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:${ok?'color-mix(in srgb,var(--green) 16%,transparent)':'color-mix(in srgb,var(--red) 14%,transparent)'}"><b>${ok?'صح ✓':'غلط ✗'}</b> ${txt}${q.why?`<br><span style="font-size:15px">${q.why}</span>`:''}${srcLink(q.src)}</div><div class="ctl" style="border:0;padding:10px 0 0"><button id="qnx" class="on">${i+1<Q.length?'اللي بعده':'النتيجة'}</button></div>`;wireRefs($('#fb'));$('#qnx').onclick=()=>{i++;show()};if(ok)score++;ans.push(ok)};
    if(q.ty==='num'){const go=()=>{const v=parseFloat($('#qn').value);if(isNaN(v))return;$('#qok').disabled=true;const ok=Math.abs(v-q.a)<=(q.tol||0);fb(ok,`الإجابة: <b class="en">${q.a}${q.unit?' '+q.unit:''}</b>`)};$('#qok').onclick=go;$('#qn').onkeydown=e=>{if(e.key==='Enter')go()}}
    else box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{box.querySelectorAll('[data-k]').forEach(x=>x.disabled=true);const k=+b.dataset.k,ok=q.ty==='mcq'?k===q.a:!!k===q.a;
      if(q.ty==='mcq'){box.querySelectorAll('[data-k]').forEach(x=>{if(+x.dataset.k===q.a)x.style.cssText+=';border:2px solid var(--green)';else if(x===b)x.style.cssText+=';border:2px solid var(--red)'})}
      fb(ok,q.ty==='mcq'?'':`الإجابة: <b>${q.a?'صح':'غلط'}</b>`)})};
  const finish=()=>{clearTimeout(tm);const n=ans.length,pct=Q.length?Math.round(score/Q.length*100):0;if(done)done(pct,score,Q.length);
    box.innerHTML=`<div class="pad"><div class="res"><div><span>النتيجة</span><b>${score} / ${Q.length}</b><span>${pct}%${n<Q.length?` · خلص الوقت بعد ${n} سؤال`:''}</span></div></div><div class="ctl" style="border:0;justify-content:flex-start;padding:14px 0 0"><button id="qr" class="on">تاني</button>${back?'<button id="qb">رجوع</button>':''}</div></div>`;
    $('#qr').onclick=()=>{Q=shuffle(Q).map(q=>({...q,_o:null}));i=0;score=0;ans=[];t0=Date.now();show();timer()};if(back)$('#qb').onclick=back};
  show();timer();
}

/* ---------- flashcards (Leitner spaced repetition) ---------- */
const FCI=[0,1,2,4,8,16];
const fcState=()=>ls.get('fcbox',{});
function fcDue(){const S0=fcState(),now=Date.now(),out=[];allLessons().forEach(([c,l])=>(l.fc||[]).forEach((f,i)=>{const id=l.id+':'+i,s=S0[id];if(!s||s.due<=now)out.push({id,f:f[0],b:f[1],src:f[2]||l.src[0],lt:l.t})}));return out}
function fcRun(box,cards,back){
  let i=0,flip=false,got=0;const S0=fcState();cards=shuffle(cards);
  const show=()=>{const c=cards[i];if(!c){box.innerHTML=`<div class="pad"><div class="res"><div><span>خلصت الكروت</span><b>${got} / ${cards.length}</b><span>عرفتها</span></div></div><p class="note">الكروت اللي عرفتها هترجعلك بعد فترة أطول، واللي غلطت فيها هترجع بكرة.</p><div class="ctl" style="border:0;justify-content:flex-start"><button id="fb2" class="on">رجوع</button></div></div>`;$('#fb2').onclick=back;return}
    const s=S0[c.id]||{b:0};box.innerHTML=`<div class="pad"><div style="display:flex;justify-content:space-between;color:var(--mute);font-size:14px"><span>كارت ${i+1} من ${cards.length}${c.lt?` · ${c.lt}`:''}</span><span>صندوق ${s.b||0}</span></div>
      <button id="card" style="display:block;width:100%;min-height:220px;margin-top:10px;border-radius:18px;font-size:19px;line-height:1.7;padding:20px;background:${flip?'color-mix(in srgb,var(--blue) 10%,var(--card))':'var(--card)'}">${flip?c.b:c.f}<span style="display:block;color:var(--mute);font-size:13px;margin-top:12px">${flip?'':'المس الكارت عشان تقلبه'}</span></button>
      ${flip?`${srcLink(c.src)}<div style="display:flex;gap:10px;margin-top:10px"><button id="no2" style="flex:1">ماعرفتهاش</button><button id="ok2" class="on" style="flex:1">عرفتها</button></div>`:''}</div>`;
    $('#card').onclick=()=>{flip=!flip;show()};
    if(flip){wireRefs(box);const rate=ok=>{const b=ok?Math.min(5,(s.b||0)+1):1;S0[c.id]={b,due:Date.now()+FCI[b]*864e5};ls.set('fcbox',S0);if(ok)got++;i++;flip=false;show()};$('#ok2').onclick=()=>rate(true);$('#no2').onclick=()=>rate(false)}};
  if(!cards.length){box.innerHTML=`<div class="pad"><p>مفيش كروت مستحقة للمراجعة دلوقتي. 👍</p><button id="fb2" class="on">رجوع</button></div>`;$('#fb2').onclick=back;return}
  show();
}

/* ---------- matching ---------- */
function matchRun(box,M,back){
  const P=M.pairs,L=shuffle(P.map((p,i)=>[p[0],i])),Rr=shuffle(P.map((p,i)=>[p[1],i]));let sel=null,done=new Set(),miss=0;
  const draw=()=>{box.innerHTML=`<div class="pad"><p style="margin-top:0"><b>${M.title}</b><br><span class="note">اختار من العمود الأول وبعدين اللي يقابله من التاني.</span></p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div>${L.map(([t,i])=>`<button data-a="${i}" ${done.has(i)?'disabled':''} style="display:block;width:100%;margin-top:6px;text-align:start;line-height:1.4;padding:8px;${sel===i?'border:2px solid var(--blue)':''};${done.has(i)?'opacity:.45':''}">${t}</button>`).join('')}</div>
    <div>${Rr.map(([t,i])=>`<button data-b="${i}" ${done.has(i)?'disabled':''} style="display:block;width:100%;margin-top:6px;text-align:start;line-height:1.4;padding:8px;${done.has(i)?'opacity:.45':''}">${t}</button>`).join('')}</div></div>
    ${done.size===P.length?`<div class="res"><div><span>خلصت</span><b>${P.length} / ${P.length}</b><span>${miss} محاولة غلط</span></div></div>${srcLink(M.src)}<div class="ctl" style="border:0;justify-content:flex-start"><button id="mr" class="on">تاني</button><button id="mb">رجوع</button></div>`:''}</div>`;
    box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{sel=+b.dataset.a;draw()});
    box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{if(sel==null){toast('اختار من العمود الأول الأول');return}if(+b.dataset.b===sel){done.add(sel);sel=null;beep(880,.06)}else{miss++;toast('مش ده');b.style.borderColor='var(--red)'}draw()});
    if($('#mr')){wireRefs(box);$('#mr').onclick=()=>matchRun(box,M,back);$('#mb').onclick=back}};
  draw();
}

/* ---------- cases ---------- */
function caseRun(box,C,back){
  const list=()=>{box.innerHTML=`<div class="pad">${C.map((c,i)=>`<button data-i="${i}" style="display:block;width:100%;text-align:start;margin-top:6px;min-height:52px">${c.t}</button>`).join('')}<p class="note">حالات معاد صياغتها للتعليم من المراجع المكتوبة تحت كل حالة، ومش حالات مرضى حقيقيين.</p></div>`;box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>one(C[+b.dataset.i]))};
  const one=c=>{let s=0,score=0;const step=()=>{const q=c.steps[s];
    box.innerHTML=`<div class="pad"><button id="cb">← الحالات</button><div style="${cardBox}"><b style="font-size:18px">${c.t}</b><p style="line-height:1.8;margin:8px 0 0">${c.stem}</p></div>
      ${c.steps.slice(0,s).map((p,j)=>`<div style="${cardBox};opacity:.8"><span style="color:var(--mute);font-size:13px">سؤال ${j+1}</span><br>${p.q}<br><b>${p.o[p.a]}</b></div>`).join('')}
      ${q?`<div style="${cardBox}"><span style="color:var(--mute);font-size:13px">سؤال ${s+1} من ${c.steps.length}</span><b style="display:block;font-size:17px;margin:4px 0">${q.q}</b>${q.o.map((t,k)=>`<button data-k="${k}" style="display:block;width:100%;text-align:start;margin-top:8px;line-height:1.5;padding:10px 12px">${t}</button>`).join('')}<div id="cf"></div></div>`
        :`<div class="res"><div><span>خلصت الحالة</span><b>${score} / ${c.steps.length}</b></div></div><p class="note">المصدر: ${c.src.map(srcTxt).join(' · ')} — حالة معاد صياغتها للتعليم.</p><div style="display:flex;flex-wrap:wrap;gap:6px">${c.src.map(refBtn).join('')}</div>`}</div>`;
    $('#cb').onclick=list;wireRefs(box);
    if(q)box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{box.querySelectorAll('[data-k]').forEach(x=>{x.disabled=true;if(+x.dataset.k===q.a)x.style.cssText+=';border:2px solid var(--green)'});const ok=+b.dataset.k===q.a;if(!ok)b.style.cssText+=';border:2px solid var(--red)';if(ok)score++;
      $('#cf').innerHTML=`<p style="margin:10px 0 0">${ok?'✓':'✗'} ${q.why||''}</p><div class="ctl" style="border:0;padding:8px 0 0"><button id="cn" class="on">كمّل</button></div>`;$('#cn').onclick=()=>{s++;step()}})};step()};
  list();
}

/* ---------- exam mode ---------- */
function exmTool(el){
  const H=ls.get('exams',[]);
  el.innerHTML=`<div class="pad"><div class="form"><label>الكورس<select id="ec"><option value="all">الكل</option>${COURSES.map(c=>`<option value="${c.id}">${c.t}</option>`).join('')}</select></label><label>عدد الأسئلة<select id="en">${[10,20,30,50].map(n=>`<option>${n}</option>`).join('')}</select></label><label>الوقت<select id="et"><option value="0">من غير وقت</option><option value="60">دقيقة لكل سؤال</option><option value="30">نص دقيقة لكل سؤال</option></select></label></div>
  <div class="ctl" style="border:0;justify-content:flex-start;padding:12px 0 0"><button id="eg" class="on">ابدأ الامتحان</button></div>
  <h3 style="font-size:17px;margin:20px 0 6px">نتايجك السابقة</h3>${H.length?tbl(['التاريخ','الكورس','النتيجة'],H.slice(-15).reverse().map(h=>[fmtDate(h.t),h.c,`${h.s}/${h.n} (${Math.round(h.s/h.n*100)}%)`])):'<p class="note">لسه مفيش امتحانات.</p>'}</div>`;
  $('#eg').onclick=()=>{const cid=$('#ec').value,n=+$('#en').value,sec=+$('#et').value,cs=cid==='all'?COURSES:COURSES.filter(c=>c.id===cid);
    const pool=[];cs.forEach(c=>c.lessons.forEach(l=>{(l.mcq||[]).forEach(q=>pool.push({...q,ty:'mcq',src:q.src||l.src[0]}));(l.tf||[]).forEach(([q,a,why,src])=>pool.push({ty:'tf',q,a,why,src:src||l.src[0]}));(l.num||[]).forEach(q=>pool.push({...q,ty:'num',src:q.src||l.src[0]}))}));
    const Q=shuffle(pool).slice(0,n),cname=cid==='all'?'الكل':cs[0].t;
    quizRun(el,Q,(pct,s,tot)=>{const h=ls.get('exams',[]);h.push({t:Date.now(),c:cname,s,n:tot});ls.set('exams',h.slice(-100));snap=()=>`Exam (${cname}): ${s}/${tot} (${pct}%)`},()=>exmTool(el),{sec:sec?sec*Q.length:0,title:'امتحان'})};
}
