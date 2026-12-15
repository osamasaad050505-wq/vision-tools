'use strict';
/* ================= REGISTRY ================= */
const sv=(c,x='')=>`<g fill="#10131a">${c}</g>${x}`;
const ic={
  va:()=>`${glAt('E',14,5,20)}${glAt('F',11,28,10)}${glAt('P',27,28,10)}<rect x="10" y="42" width="28" height="2" fill="#0a5cff"/>`,
  etd:()=>[0,1,2,3].map(i=>`<rect x="${8+i*3}" y="${8+i*9}" width="${32-i*6}" height="${6-i}" fill="#10131a"/>`).join(''),
  hotv:()=>`${glAt('H',6,16,16)}${glAt('O',26,16,16)}`,
  kids:()=>`<g transform="translate(4 4) scale(.4)">${opt('P','star',100).replace(/<\/?svg[^>]*>/g,'')}</g>`,
  near:()=>`<g fill="#10131a"><rect x="8" y="10" width="32" height="5" rx="1"/><rect x="8" y="20" width="26" height="4" rx="1"/><rect x="8" y="28" width="20" height="3" rx="1"/><rect x="8" y="35" width="14" height="2" rx="1"/></g>`,
  amsler:()=>`<rect width="48" height="48" fill="#000"/><path d="M8 8h32v32H8zM16 8v32M24 8v32M32 8v32M8 16h32M8 24h32M8 32h32" stroke="#fff" fill="none"/><circle cx="24" cy="24" r="2" fill="#fff"/>`,
  astig:()=>`<g stroke="#10131a" stroke-width="1.5"><path d="M24 6v12M24 30v12M6 24h12M30 24h12M11 11l8 8M29 29l8 8M37 11l-8 8M19 29l-8 8"/></g>`,
  duo:()=>`<rect width="24" height="48" fill="#d0202a"/><rect x="24" width="24" height="48" fill="#1f9a3c"/><circle cx="12" cy="24" r="6" fill="none" stroke="#000" stroke-width="2.5"/><circle cx="36" cy="24" r="6" fill="none" stroke="#000" stroke-width="2.5"/>`,
  con:()=>`${glAt('H',4,18,12)}${glAt('S',18,18,12,'#888')}${glAt('Z',32,18,12,'#ccc')}`,
  col:()=>`<circle cx="16" cy="16" r="5" fill="#9aae5c"/><circle cx="28" cy="14" r="4" fill="#e07b4f"/><circle cx="36" cy="24" r="5" fill="#b3b86a"/><circle cx="22" cy="26" r="5" fill="#d9693c"/><circle cx="14" cy="33" r="4" fill="#86a04f"/><circle cx="28" cy="36" r="5" fill="#e8885a"/>`,
  d15:()=>[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${24+15*Math.cos(i*.8)}" cy="${24+15*Math.sin(i*.8)}" r="5" fill="hsl(${200-i*30} 45% 55%)"/>`).join(''),
  w4d:()=>`<rect width="48" height="48" fill="#000"/><circle cx="24" cy="12" r="5" fill="#f22"/><circle cx="12" cy="24" r="5" fill="#0e4"/><circle cx="36" cy="24" r="5" fill="#0e4"/><circle cx="24" cy="36" r="5" fill="#fff"/>`,
  ste:()=>`<rect width="48" height="48" fill="#000"/>${Array.from({length:40},(_,i)=>`<rect x="${(i*37)%44+2}" y="${(i*23)%44+2}" width="3" height="3" fill="${i%2?'#f00':'#0f0'}"/>`).join('')}`,
  fld:()=>`<rect width="48" height="48" fill="#808080"/><path d="M20 24h8M24 20v8" stroke="#000" stroke-width="1.5"/>${[[10,12],[36,10],[38,34],[12,36],[30,22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}`,
  red:()=>`<circle cx="24" cy="24" r="16" fill="#e30000"/>`,
  pst:()=>`<circle cx="24" cy="24" r="14" fill="none" stroke="#ffb400" stroke-width="3"/><path d="M24 14v10l7 5" stroke="#10131a" stroke-width="2.5" fill="none"/>`,
  npc:()=>`<path d="M6 24h30" stroke="#10131a" stroke-width="2"/><circle cx="40" cy="24" r="4" fill="#e6261f"/><path d="M6 18l6 6-6 6" stroke="#10131a" stroke-width="2" fill="none"/>`,
  mem:()=>`<circle cx="24" cy="24" r="16" fill="none" stroke="#10131a" stroke-dasharray="3 3"/><circle cx="24" cy="24" r="3" fill="#10131a"/>`,
  mot:()=>`<path d="M8 30c8-16 24-16 32 0" stroke="#10131a" stroke-width="1.5" fill="none" stroke-dasharray="3 2"/><circle cx="40" cy="30" r="5" fill="#e6261f"/>`,
  kid:()=>[0,1,2,3,4,5].map(i=>`<path d="M24 24L40 18A17 17 0 0 1 40 30Z" transform="rotate(${i*60} 24 24)" fill="hsl(${i*60} 85% 55%)"/>`).join(''),
  mad:()=>`<rect width="48" height="48" fill="#000"/><path d="M4 24h40M24 4v40" stroke="#fff"/><circle cx="24" cy="24" r="3" fill="#fff"/><path d="M30 4v40" stroke="#e6261f" stroke-width="2"/>`,
  okn:()=>`<path d="M6 0v48M18 0v48M30 0v48M42 0v48" stroke="#10131a" stroke-width="6"/>`,
  tgt:()=>`<circle cx="24" cy="24" r="14" fill="#e30000"/><path d="M24 14v20M14 24h20" stroke="#fff" stroke-width="2"/>`,
  rul:()=>`<path d="M6 16h36v16H6z" fill="#ffb400"/><path d="M10 16v6M14 16v4M18 16v6M22 16v4M26 16v6M30 16v4M34 16v6M38 16v4" stroke="#10131a"/>`,
  pup:()=>[3,5,8].map((r,i)=>`<circle cx="${10+i*13}" cy="24" r="${r}" fill="#10131a"/>`).join(''),
  rsp:()=>`<g fill="#10131a"><rect x="8" y="12" width="32" height="3"/><rect x="8" y="19" width="28" height="3"/><rect x="8" y="26" width="30" height="3"/></g><circle cx="36" cy="36" r="7" fill="#ffb400"/>`,
  cam:t=>`<rect x="6" y="14" width="36" height="24" rx="5" fill="#10131a"/><rect x="17" y="10" width="14" height="6" rx="2" fill="#10131a"/><circle cx="24" cy="26" r="7" fill="#fff"/><text x="24" y="29" font-size="7" font-weight="800" text-anchor="middle" font-family="Figtree" fill="#0a5cff">${t}</text>`,
  rmt:()=>`<rect x="6" y="10" width="20" height="28" rx="3" fill="none" stroke="#10131a" stroke-width="2"/><rect x="30" y="16" width="12" height="22" rx="3" fill="#0a5cff"/><path d="M33 12a7 7 0 0 1 6 0" stroke="#0a5cff" stroke-width="2" fill="none"/>`,
  btr:()=>`<rect x="15" y="6" width="18" height="36" rx="9" fill="#10131a"/><circle cx="24" cy="16" r="4" fill="#0a5cff"/><rect x="21" y="26" width="6" height="10" rx="3" fill="#fff"/>`,
  bak:()=>`<path d="M24 8v20M16 20l8 8 8-8" stroke="#10131a" stroke-width="3" fill="none"/><rect x="10" y="34" width="28" height="5" rx="2" fill="#00a05a"/>`,
  pic:()=>`<g transform="translate(6 6) scale(.36)"><g fill="#10131a">${PICS.fish}</g></g>`,
  rgc:()=>`<rect width="48" height="48" fill="#000"/><rect x="6" y="14" width="16" height="20" rx="3" fill="#f00"/><rect x="26" y="14" width="16" height="20" rx="3" fill="#0e4"/>`,
  dst:()=>`<path d="M8 24h32M8 18v12M40 18v12" stroke="#10131a" stroke-width="2.5"/><circle cx="24" cy="12" r="5" fill="#0a5cff"/>`,
  hed:()=>`<circle cx="24" cy="22" r="12" fill="none" stroke="#10131a" stroke-width="2.5" transform="rotate(15 24 24)"/><path d="M6 40h36" stroke="#0a5cff" stroke-width="2.5"/>`,
  blk:()=>`<path d="M8 24Q24 10 40 24Q24 38 8 24Z" fill="none" stroke="#10131a" stroke-width="2.5"/><path d="M8 24Q24 32 40 24" stroke="#0a5cff" stroke-width="2.5" fill="none"/>`,
  g9:()=>[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${7+(i%3)*12}" y="${7+Math.floor(i/3)*12}" width="10" height="10" rx="2" fill="${i===4?'#0a5cff':'#10131a'}"/>`).join(''),
  tor:()=>`<circle cx="24" cy="24" r="16" fill="none" stroke="#10131a" stroke-width="2"/><path d="M6 24h36" stroke="#00a05a" stroke-width="2"/><path d="M12 36L36 12" stroke="#ffb400" stroke-width="3" stroke-dasharray="5 3"/>`,
  sch:()=>`<rect width="48" height="48" fill="#000"/><circle cx="24" cy="24" r="8" fill="none" stroke="#0e4" stroke-width="2.5"/><circle cx="24" cy="24" r="16" fill="none" stroke="#0e4" stroke-width="2.5"/><path d="M18 24h12M24 18v12" stroke="#f22" stroke-width="3"/>`,
  cas:()=>`<text x="24" y="30" font-size="13" font-weight="800" text-anchor="middle" font-family="Figtree" fill="#e6261f">CAS</text>`,
  eug:()=>`<text x="24" y="30" font-size="10" font-weight="800" text-anchor="middle" font-family="Figtree" fill="#e6261f">EUGO</text>`,
  prk:()=>`<text x="24" y="30" font-size="13" font-weight="800" text-anchor="middle" font-family="Figtree" fill="#e6261f">3-S</text>`,
  edu:()=>`<circle cx="24" cy="24" r="15" fill="#fff" stroke="#10131a" stroke-width="2.5"/><circle cx="24" cy="24" r="7" fill="#0a5cff"/><circle cx="24" cy="24" r="3" fill="#10131a"/>`,
  cal:()=>`<rect x="6" y="13" width="36" height="22" rx="3" fill="none" stroke="#0a5cff" stroke-width="2.5"/><rect x="10" y="19" width="8" height="6" rx="1" fill="#ffb400"/>`,
  ava:()=>`<rect width="48" height="48" fill="#eef2ff"/><path d="M14 12h20v5H20v4h12v5H20v4h14v5H14z" fill="#4f46e5"/><path d="M36 30q4 3 0 7M39 27q7 6 0 13" stroke="#f59e0b" stroke-width="2.5" fill="none"/>`,
  hlp:()=>`<circle cx="24" cy="24" r="17" fill="#0a5cff"/><path d="M19 19a5 5 0 1 1 7 4.6c-1.4.7-2 1.6-2 3.2" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="24" cy="33" r="2.2" fill="#fff"/>`,
  stg:()=>`<circle cx="24" cy="24" r="13" fill="none" stroke="#10131a" stroke-width="5" stroke-dasharray="5 4"/><circle cx="24" cy="24" r="6" fill="#0a5cff"/>`,
  log:()=>`<g fill="#10131a"><rect x="10" y="10" width="28" height="4" rx="1"/><rect x="10" y="20" width="28" height="4" rx="1"/><rect x="10" y="30" width="20" height="4" rx="1"/></g>`,
  ref:t=>`<rect x="9" y="7" width="30" height="34" rx="3" fill="none" stroke="#c1121f" stroke-width="2.5"/><text x="24" y="30" font-size="${t.length>3?9:12}" font-weight="800" text-anchor="middle" font-family="Figtree" fill="#c1121f">${t}</text>`,
  kb:()=>`<circle cx="22" cy="22" r="12" fill="none" stroke="#0a5cff" stroke-width="3"/><path d="M31 31l9 9" stroke="#0a5cff" stroke-width="4" stroke-linecap="round"/><text x="22" y="27" font-size="14" font-weight="800" text-anchor="middle" font-family="Figtree" fill="#10131a">?</text>`,
  calc:t=>`<text x="24" y="30" font-size="${t.length>3?10:14}" font-weight="800" text-anchor="middle" font-family="Figtree" fill="#00a05a">${t}</text>`
};
const G=[['fav','المفضلة','var(--amber)'],['charts','لوحات النظر','var(--blue)'],['tests','اختبارات','var(--red)'],['cam','الكاميرا','var(--purple)'],['clin','إكلينيكي','#c1121f'],['learn','تعليم ومراجع','#0a5cff'],['calc','حاسبات','var(--green)'],['set','ريموت وإعدادات','var(--mute)']];
/* [id, group, name, desc, fn, icon] */
const T=[
 ['va','charts','Distance acuity','لوحة البعيد Sloan و E و C ورمز واحد',el=>vaTool(el),'va'],
 ['ava','charts','Auto VA (voice)','قياس نظر تلقائي والمريض بيجاوب بصوته',avaTool,'ava'],
 ['etd','charts','ETDRS chart','لوحة logMAR كاملة 5 رموز في السطر',etdrsTool,'etd'],
 ['hotv','charts','HOTV','لوحة أطفال بأربع حروف',el=>vaTool(el,'H'),'hotv'],
 ['kids','charts','Kids shapes','أشكال للأطفال الصغيرين',el=>vaTool(el,'P'),'kids'],
 ['near','charts','Near vision (N)','كارت قراية N-point عربي وإنجليزي',nearTool,'near'],
 ['pic','charts','Picture chart','صور أطفال (عربية، شجرة، سمكة، شمسية)',el=>vaTool(el,'I'),'pic'],
 ['nlm','charts','Near logMAR','كارت قراية logMAR و M',nearLogTool,'etd'],
 ['rsp','charts','Reading speed','سرعة القراية كلمة/دقيقة',readTool,'rsp'],
 ['duo','charts','Duochrome','أحمر/أخضر لضبط الكورة',duoTool,'duo'],
 ['con','charts','Contrast','حساسية التباين زي Pelli-Robson',contrastTool,'con'],
 ['amsler','tests','Amsler grid','شبكة أمسلر مع تعليم التشوهات',amslerTool,'amsler'],
 ['astig','tests','Astigmatism dial','ساعة الاستجماتيزم',astigTool,'astig'],
 ['col','tests','Color plates','لوحات نقط لفرز عمى الألوان',colorTool,'col'],
 ['d15','tests','Color arrangement','ترتيب ألوان بفكرة D-15',d15Tool,'d15'],
 ['ste','tests','Random-dot stereo','اختبار الرؤية المجسمة',stereoTool,'ste'],
 ['sch','tests','Schober test','الصليب والدواير بنضارة أحمر/أخضر',schoberTool,'sch'],
 ['w4d','tests','Worth 4 dot','الرؤية بالعينين',worthTool,'w4d'],
 ['fld','tests','Central field screen','فحص مبدئي للمجال المركزي',fieldTool,'fld'],
 ['red','tests','Red desaturation','مقارنة الأحمر بين العينين',redTool,'red'],
 ['pst','tests','Photostress','زمن الاسترجاع بعد الإبهار',photoTool,'pst'],
 ['npc','tests','NPC & accommodation','نقطة التقارب ومدى التكيف',npcTool,'npc'],
 ['mem','tests','Near retinoscopy target','هدف قراية فكرة MEM',memTool,'mem'],
 ['mot','tests','Saccades & pursuit','أهداف لحركة العين',motionTool,'mot'],
 ['kid','tests','Kids fixation target','هدف متحرك يشد الطفل',kidsTool,'kid'],
 ['mad','tests','Maddox tangent scale','مقياس البريزم للـ Maddox rod',maddoxTool,'mad'],
 ['okn','tests','OKN stripes','خطوط متحركة',oknTool,'okn'],
 ['tgt','tests','Targets & light','نقطة تثبيت، هدف أحمر، إضاءة',targetTool,'tgt'],
 ['pup','tests','Pupil gauge','دواير البؤبؤ بالمقاس الحقيقي',pupilTool,'pup'],
 ['rul','tests','Ruler','مسطرة بالمللي',rulerTool,'rul'],
 ['dst','cam','Live distance','قياس بُعد المريض بالكاميرا',distTool,'dst'],
 ['hed','cam','Head posture','ميل ولفّ الراس لايف',headTool,'hed'],
 ['blk','cam','Blink rate','عدد الرمشات في الدقيقة',blinkTool,'blk'],
 ['g9','cam','9-gaze photos','لوحة صور الـ 9 اتجاهات',g9Tool,'g9'],
 ['tor','cam','Toric axis','محاذاة الـ toric بالميزان والصورة',torTool,'tor'],
 ['cvt','cam','Cover test video','فيديو بطيء وفريم بفريم للحَوَل',coverTool,'cam:CT'],
 ['pdc','cam','PD from photo','المسافة بين البؤبؤين بكارت',el=>camTool(el,'pd'),'cam:PD'],
 ['cdm','cam','Corneal diameter from photo','قطر القرنية (white-to-white)',el=>camTool(el,'cd'),'cam:CD'],
 ['ppc','cam','Pupil size from photo','قطر البؤبؤ من صورة',el=>camTool(el,'pup'),'cam:mm'],
 ['mrd','cam','MRD1 / MRD2','قياس الجفن (ptosis) من صورة',el=>camTool(el,'mrd'),'cam:MRD'],
 ['hrc','cam','Hirschberg photo','الحَوَل من انعكاس الفلاش',el=>camTool(el,'hir'),'cam:Δ'],
 ['cas','clin','TED CAS','Clinical Activity Score',casTool,'cas'],
 ['eug','clin','TED severity','تصنيف EUGOGO',eugTool,'eug'],
 ['prk','clin','Parks 3-step','العضلة الرأسية الضعيفة',parksTool,'prk'],
 ['stq','clin','Strabismus surgery dose','جرعات عمليات الحول (Parks)',strabTool,'ref:mm'],
 ['ect','clin','Ectasia risk (ERSS + PTA)','خطر الـ ectasia قبل الليزك',ectTool,'ref:PTA'],
 ['amb','clin','Amblyopia plan (PPP)','الخطوة الجاية في علاج الكسل',ambTool,'ref:Amb'],
 ['piol','clin','Pediatric IOL target','الـ target refraction حسب السن',piolTool,'ref:IOL'],
 ['prx','clin','Pediatric glasses (PPP)','إمتى الطفل يلبس نضارة',pedRxTool,'ref:Rx'],
 ['scz','clin','Schiøtz conversion','تحويل قراءة Schiøtz لـ mmHg',schTool,'ref:Sch'],
 ['scr','clin','Pediatric screening by age','فحص الأطفال وإمتى نحوّل',scrTool,'ref:Age'],
 ['ibs','clin','Photoscreener thresholds','حدود أجهزة فحص الأطفال',ibsTool,'ref:IBS'],
 ['lrn','learn','Lessons & quizzes','دروس واختبارات: أطفال وبصريات',lrnTool,'ref:Les'],
 ['exm','learn','Exam mode','امتحان بعدد أسئلة ووقت',exmTool,'ref:Exam'],
 ['lib','learn','Reference library','افتح مراجعك ودوّر فيها',libTool,'ref:PDF'],
 ['kb','learn','Ask the references','اسأل والإجابة من المراجع',kbTool,'kb'],
 ['edu','learn','Patient education','رسومات تشرح للمريض',eduTool,'edu'],
 ['src','learn','References','المراجع ونسخها',srcTool,'ref:Ref'],
 ['vac','calc','VA converter','Snellen ↔ logMAR ↔ decimal',null,'calc:VA'],
 ['vtx','calc','Vertex distance','نظارة ↔ عدسة لاصقة',null,'calc:Vtx'],
 ['trn','calc','Transposition & SE','قلب الوصفة والمكافئ الكروي',null,'calc:±C'],
 ['cyl','calc','Crossed cylinders','جمع عدستين بمحاور مختلفة',null,'calc:C+C'],
 ['pre','calc','Prentice rule','البريزم من الإزاحة',null,'calc:Δ'],
 ['prr','calc','Prism resultant','محصلة وتقسيم البريزم',null,'calc:ΔR'],
 ['pdg','calc','Prism ↔ degrees','تحويل البريزم للدرجات',null,'calc:Δ°'],
 ['hir','calc','Hirschberg','الانحراف من إزاحة الانعكاس',null,'calc:Hir'],
 ['ker','calc','Keratometry','mm ↔ diopters',null,'calc:K'],
 ['sia','calc','SIA vector','الاستجماتيزم الجراحي',null,'calc:SIA'],
 ['iop','calc','IOP / CCT','تصحيح الضغط بسُمك القرنية',null,'calc:IOP'],
 ['srk','calc','IOL power (SRK)','قوة العدسة المزروعة',null,'calc:IOL'],
 ['ret','calc','Retinoscopy → Rx','من الريتنوسكوبي للوصفة',null,'calc:Ret'],
 ['acc','calc','Accommodation','مدى التكيف بالسن',null,'calc:Acc'],
 ['add','calc','Near add','الإضافة للقراية',null,'calc:Add'],
 ['aca','calc','AC/A ratio','طريقة الـ gradient',null,'calc:AC/A'],
 ['kst','calc','Kestenbaum near add','add ضعاف البصر ومسافة القراية',null,'calc:Kst'],
 ['lv','calc','Low vision magnification','التكبير لضعاف البصر',null,'calc:LV'],
 ['vang','calc','Visual angle','الحجم والمسافة ↔ الدرجات',null,'calc:∠'],
 ['lsz','calc','Letter size','مقاس الحرف لأي إبصار ومسافة',null,'calc:mm'],
 ['thk','calc','Lens thickness','سُمك الحافة والمركز',null,'calc:t'],
 ['vog','calc','Vogel base curve','الـ base curve المقترح',null,'calc:BC'],
 ['dfl','calc','Diopter ↔ focal','القوة والبعد البؤري',null,'calc:D'],
 ['rmt','set','TV / tablet display (QR)','اعرض على تابلت أو تليفزيون والموبايل ريموت',remoteTool,'rmt'],
 ['rgc','set','Red/green calibration','ظبط الألوان على نضارتك',rgcTool,'rgc'],
 ['btr','set','Bluetooth remote','ريموت بلوتوث أو كيبورد أو دراع',btTool,'btr'],
 ['bak','set','Backup & restore','نقل الإعدادات والسجل',bakTool,'bak'],
 ['cal','set','Screen calibration','معايرة الشاشة والمسافات',calTool,'cal'],
 ['pt','set','Patient files','ملفات المرضى وتقارير PDF',ptTool,'log'],
 ['log','set','Results log','سجل النتايج المحفوظة',logTool,'log'],
 ['hlp','set','How to use','شرح كل اختبار: ليه وإزاي',hlpTool,'hlp'],
 ['vst','set','Test settings','إعدادات اللوحات والاختبارات والمسافات',vstTool,'stg'],
 ['stg','set','Settings & about','اللغة والمظهر ورقم النسخة',stgTool,'stg']
];
const icon=t=>{const[k,a]=t[5].split(':');return ic[k](a)};

let favs=ls.get('favs',[]),cur=null,logAs=null;
function renderHome(q=''){
  const cal=$('#cal');cal.className=S.cal?'ok':'';
  cal.innerHTML=S.cal?`<div><b>الشاشة متعايرة</b><span class="en">${S.pxmm.toFixed(2)} px/mm · ${S.dist} m · ${S.near} cm</span></div><a href="#cal">تعديل</a>`:`<div><b>عاير الشاشة الأول</b><span>من غيرها مقاسات اللوحات مش هتبقى مضبوطة</span></div><a href="#cal"><button class="on">معايرة بكارت بنكي</button></a>`;
  const ql=q.trim().toLowerCase(),sp=ls.get('spec','all'),dsc=t=>LANG==='en'&&DESC_EN[t[0]]?DESC_EN[t[0]]:t[3];
  const chips=`<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px"><span style="color:var(--mute);font-size:14px">${tr('تخصصك:')}</span>${SPEC.map(([k,a,e])=>`<button data-sp="${k}" class="${sp===k?'on':''}" style="min-height:38px;border-radius:99px">${LANG==='en'?e:a}</button>`).join('')}</div>`;
  const vw=ls.get('view','type'),fk=ql?'all':ls.get('vkind','all'),sb=ql?'all':ls.get('vsub','all');
  const pill=(a,k,v,on)=>`<button ${a}="${k}" class="${on?'on':''}" style="min-height:38px;border-radius:99px">${v}</button>`;
  const vrow=`<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px"><span style="color:var(--mute);font-size:14px">${tr('اعرض:')}</span>${pill('data-vw','type',tr('حسب النوع'),vw==='type')}${pill('data-vw','sub',tr('حسب التخصص'),vw==='sub')}</div>`;
  const tile=t=>`<a class="tile" href="#${t[0]}"><svg viewBox="0 0 48 48" aria-hidden="true">${icon(t)}</svg><div><b>${t[2]}</b><span>${dsc(t)}</span></div></a>`;
  const qf=t=>!ql||(t[2]+' '+t[3]+' '+(DESC_EN[t[0]]||'')).toLowerCase().includes(ql);
  const sec=(n,c,ts)=>ts.length?`<section class="grp"><h2><i style="background:${c}"></i>${tr(n)}</h2><div class="tiles">${ts.map(tile).join('')}</div></section>`:'';
  if(vw==='sub'){
    const srow=`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${pill('data-sb','all',tr('الكل'),sb==='all')}${SUB.map(([k,a,e])=>pill('data-sb',k,LANG==='en'?e:a,sb===k)).join('')}</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${[['all','الكل'],['t','اختبارات وقياسات'],['d','قرار وحسابات']].map(([k,v])=>pill('data-fk',k,tr(v),fk===k)).join('')}</div>`;
    const cols=['var(--blue)','var(--red)','var(--purple)','var(--green)','#c1121f','var(--amber)','#0a5cff','var(--purple)','var(--green)','var(--mute)'];
    const seen=new Set();$('#groups').innerHTML=vrow+srow+(SUB.map(([k,a,e,L],i)=>sb!=='all'&&sb!==k?'':sec(LANG==='en'?e:a,cols[i],L.map(id=>T.find(t=>t[0]===id)).filter(t=>t&&qf(t)&&(!ql||!seen.has(t[0])&&seen.add(t[0]))&&(fk==='all'||KIND[t[1]]===fk||KIND[t[1]]==='l')))).join('')+(sb==='all'&&fk==='all'?sec('ريموت وإعدادات','var(--mute)',T.filter(t=>t[1]==='set'&&qf(t))):'')||'<p class="note">مفيش نتايج.</p>');
  }else{
  const RC=ls.get('recent',[]).filter(id=>T.some(t=>t[0]===id));const GG=[...(RC.length?[['rec',tr('آخر حاجات فتحتها'),'var(--mute)']]:[]),...(sp!=='all'&&SPT[sp]?[['you',tr('ليك'),'var(--blue)'],...G]:G)];
  $('#groups').innerHTML=vrow+chips+(GG.map(([g,n,c])=>sec(n,c,(g==='rec'?RC.map(f=>T.find(t=>t[0]===f)):g==='you'?SPT[sp].map(f=>T.find(t=>t[0]===f)).filter(Boolean):g==='fav'?favs.map(f=>T.find(t=>t[0]===f)).filter(Boolean):T.filter(t=>t[1]===g)).filter(qf))).join('')||'<p class="note">مفيش نتايج.</p>');
  }
  const G2=$('#groups'),rr=()=>renderHome($('#q').value);
  G2.querySelectorAll('[data-vw]').forEach(b=>b.onclick=()=>{ls.set('view',b.dataset.vw);rr()});
  G2.querySelectorAll('[data-sb]').forEach(b=>b.onclick=()=>{ls.set('vsub',b.dataset.sb);rr()});
  G2.querySelectorAll('[data-fk]').forEach(b=>b.onclick=()=>{ls.set('vkind',b.dataset.fk);rr()});
  $('#groups').querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{ls.set('spec',b.dataset.sp);renderHome($('#q').value)});
}
function stop(){CL.forEach(f=>{try{f()}catch(e){}});CL=[];if(rec){try{rec.stop()}catch(e){}rec=null}stopStream();remoteApply=null;rUI=null;acts=null;learnCb=null;keySpy=null;if(ro){ro.disconnect();ro=null}cancelAnimationFrame(raf);TM.forEach(clearTimeout);TM=[];keys=null;snap=null;$('#sheet').classList.remove('show')}
function route(){
  stop();const id=location.hash.slice(1),pm=/^pair-([0-9]{4,6})$/.exec(id);
  if(pm){ls.set('rcode',pm[1]);rJoin('remote',pm[1]).then(()=>{location.hash='rmt'});location.hash='rmt';return}
  const t=T.find(x=>x[0]===id);cur=t;
  devHold(!!t&&['charts','tests'].includes(t[1]));
  if(!t){$('#tv').classList.remove('show');document.title='أدوات النظر';renderHome($('#q').value);return}
  $('#tt').innerHTML=`<span class="en">${t[2]}</span><small>${LANG==='en'&&DESC_EN[t[0]]?DESC_EN[t[0]]:t[3]}</small>`;document.title=t[2];$('#fav').classList.toggle('on',favs.includes(id));$('#sv').hidden=t[1]==='set';
  const b=$('#body');b.innerHTML='';b.oninput=b.onclick=b.onchange=null;b.scrollTop=0;$('#tv').classList.add('show');
  if(t[4])t[4](b);else calcTool(b,t[0]);
  ls.set('recent',[id,...ls.get('recent',[]).filter(x=>x!==id)].slice(0,6));toolTip(t);
  rBadge();
}
$('#back').onclick=()=>{location.hash=''};
$('#fav').onclick=()=>{const id=cur[0];favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];ls.set('favs',favs);$('#fav').classList.toggle('on',favs.includes(id));toast(favs.includes(id)?'اتضافت للمفضلة':'اتشالت من المفضلة')};
$('#sv').onclick=()=>{if(!snap){toast('مفيش نتيجة لسه في الأداة دي');return}$('#shv').textContent=snap();$('#shn').value='';ptFill();$('#sheet').classList.add('show')};
$('#shx').onclick=()=>{logAs=null;$('#sheet').classList.remove('show')};
document.querySelectorAll('#sheet [data-e]').forEach(b=>b.onclick=()=>{const L=ls.get('log',[]),lc=logAs||cur;logAs=null;L.push({t:Date.now(),id:lc[0],n:lc[2],e:b.dataset.e,v:snap(),o:$('#shn').value.trim(),...($('#shp').value?{p:$('#shp').value}:{})});ls.set('log',L);$('#sheet').classList.remove('show');toast('اتحفظت في السجل')});
$('#q').oninput=e=>renderHome(e.target.value);
$('#lng').onclick=()=>{LANG=LANG==='en'?'ar':'en';ls.set('lang',LANG);location.reload()};
addEventListener('keydown',e=>{const k='k:'+e.key;if(keySpy)keySpy(k);
  if(learnCb){e.preventDefault();learnCb(k);return}
  if(e.key==='Escape'&&window.vtLock){toast('الاختبار مقفول: اضغط على الشاشة 3 ثواني للخروج');return}
  if(e.key==='Escape'&&location.hash){location.hash='';return}
  const tg=document.activeElement&&document.activeElement.tagName,a=keyMap()[k];
  if(a&&!/^(INPUT|SELECT|TEXTAREA)$/.test(tg)&&runAct(a)){e.preventDefault();return}
  if(keys)keys(e)});
const gpPrev={};function gpLoop(){try{for(const g of (navigator.getGamepads?navigator.getGamepads():[])){if(!g)continue;g.buttons.forEach((b,i)=>{const id=g.index+':'+i,p=b.pressed;if(p&&!gpPrev[id]){const k='g:'+i;if(keySpy)keySpy(k);if(learnCb)learnCb(k);else runAct(keyMap()[k])}gpPrev[id]=p})}}catch(e){}requestAnimationFrame(gpLoop)}
addEventListener('gamepadconnected',()=>{if(!gpLoop.on){gpLoop.on=1;gpLoop()}toast('دراع اتوصل')});
addEventListener('hashchange',route);
$('#eye').innerHTML=[[52,'E'],[34,'FP'],[22,'TOZ'],[14,'LPED'],[9,'PECFD']].map(([h,s])=>`<div style="gap:${h*.6}px">${s.split('').map(c=>opt('L',c,h)).join('')}</div>`).join('')+'<small>6/6 · 20/20 · logMAR 0.0</small>';
{const v=$('#verl');if(v)v.textContent=APP_VER}
{const th=ls.get('theme','');if(th)document.documentElement.dataset.theme=th}
applyLang();
route();
{const seen=ls.get('ver',null);if(seen&&seen!==APP_VER){$('#updt').textContent='اتحدّث التطبيق لنسخة '+APP_VER+': '+NOTES;$('#upd').style.display='flex'}ls.set('ver',APP_VER);$('#updx').onclick=()=>$('#upd').style.display='none'}
if(STANDALONE&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').then(r=>{r.onupdatefound=()=>{const w=r.installing;if(w)w.onstatechange=()=>{if(w.state==='installed'&&navigator.serviceWorker.controller){$('#updt').textContent='فيه نسخة جديدة من التطبيق.';$('#updx').textContent='حدّث';$('#updx').onclick=()=>location.reload();$('#upd').style.display='flex'}}}}).catch(()=>{});

function stgTool(b){
  const lang=LANG==='en'?'en':'ar',th=ls.get('theme',''),btn=(k,v,on,l)=>`<button data-${k}="${v}" style="${on?'background:var(--blue);color:#fff':''}">${l}</button>`;
  const links=[['vst','إعدادات اللوحات والاختبارات (السطور، المسافات، الـ Auto VA، وضع اللوحة…)'],['cal','معايرة الشاشة والمسافات'],['rgc','ظبط الأحمر والأخضر'],['btr','ريموت بلوتوث أو كيبورد'],['rmt','اعرض على تابلت أو تليفزيون (QR)'],['pt','ملفات المرضى وبيانات العيادة للتقرير'],['bak','نسخ احتياطي ونقل البيانات'],['log','سجل النتايج']];
  b.innerHTML=`<div class="pad" style="display:grid;gap:18px;max-width:640px">
  <input id="sq" type="search" placeholder="دوّر في الإعدادات…" style="padding:12px;border-radius:12px;font-size:16px">
  <section><h3>التحديثات والمشاركة</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><button id="upc">فيه تحديث جديد؟</button><button id="shr">شارك التطبيق</button></div><div id="upr" style="margin-top:8px"></div></section>
  <section><h3>اللغة</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${btn('lg','ar',lang==='ar','العربية')}${btn('lg','en',lang==='en','English')}</div></section>
  <section><h3>المظهر</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${btn('th','',!th,'تلقائي')}${btn('th','light',th==='light','فاتح')}${btn('th','dark',th==='dark','غامق')}</div></section>
  ${uiSec()}
  <section><h3>إعدادات تانية</h3><div style="display:grid;gap:6px">${links.map(([id,l])=>`<a href="#${id}" style="padding:10px 12px;border-radius:10px;background:var(--card);color:inherit;text-decoration:none">${l}</a>`).join('')}</div></section>
  <section><h3>حول التطبيق</h3><p><b>أدوات النظر</b> · نسخة <b dir="ltr">${APP_VER}</b></p><p style="color:var(--mute)">الجديد في النسخة دي: ${NOTES}</p>
  <p style="color:var(--mute)">المصادر: The Wills Eye Manual، وأدلة AAO Preferred Practice Patterns المجانية، ومذكرة البصريات للنشار. المحتوى معاد صياغته للتعليم، وملفات الـ PDF بتفضل على جهازك بس.</p>
  <p style="color:var(--mute)">للاستخدام الشخصي والتعليمي، ومش بديل عن كشف عند دكتور عيون.</p></section></div>`;
  const PG='https://osamasaad050505-wq.github.io/vision-tools/',APK='https://github.com/osamasaad050505-wq/vision-tools/releases/download/android-latest/vision-tools.apk',nat=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
  const vnum=v=>String(v).split('.').map(Number),newer=(a,c)=>{const x=vnum(a),y=vnum(c);for(let i=0;i<Math.max(x.length,y.length);i++){if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0)}return false};
  $('#upc').onclick=async()=>{const r=$('#upr');r.textContent='بدوّر…';
    try{const t=await(await fetch(PG+'js/core.js?t='+Date.now(),{cache:'no-store'})).text(),m=t.match(/APP_VER='([\d.]+)'/);if(!m)throw 0;const v=m[1];
      r.innerHTML=newer(v,APP_VER)?`<p>فيه نسخة جديدة <b dir="ltr">${v}</b> (عندك <span dir="ltr">${APP_VER}</span>).</p><div style="display:flex;gap:8px;flex-wrap:wrap">${nat?`<a class="btn" href="${APK}" target="_blank" rel="noopener"><button>نزّل الـ APK الجديد</button></a>`:'<button id="rld">حدّث الصفحة</button>'}</div><p class="note">على الموبايل: نزّل الـ APK وسطّبه فوق القديم، وبياناتك هتفضل زي ما هي.</p>`:`<p>عندك آخر نسخة <b dir="ltr">${APP_VER}</b>.</p>`;
      const rl=$('#rld');if(rl)rl.onclick=async()=>{try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(x=>x.update()))}catch(e){}location.reload()}}
    catch(e){r.innerHTML=`<p>مقدرتش أوصل للسيرفر. اتأكد من النت، أو افتح صفحة التطبيق على GitHub.</p><a href="${PG}" target="_blank" rel="noopener">${PG}</a>`}};
  $('#shr').onclick=async()=>{const txt='أدوات النظر: لوحات واختبارات ودروس عيون بالعربي.\nعلى المتصفح: '+PG+'\nتطبيق أندرويد: '+APK;
    if(navigator.share){try{await navigator.share({title:'أدوات النظر',text:txt});return}catch(e){if(e&&e.name==='AbortError')return}}
    try{await navigator.clipboard.writeText(txt);toast('اتنسخ اللينك')}catch(e){}
    $('#upr').innerHTML=`<p style="white-space:pre-line">${txt}</p><a href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener"><button>ابعته واتساب</button></a>`};
  const SYN={'اللغة':'language lang english عربي انجليزي','المظهر':'theme dark light غامق فاتح ليلي','التحديثات والمشاركة':'update share version apk تحديث مشاركة نسخة واتساب','إعدادات تانية':'calibration remote bluetooth backup log معايرة ريموت','حول التطبيق':'about version نسخة مصادر'};
  $('#sq').oninput=e=>{const q=e.target.value.trim().toLowerCase();b.querySelectorAll('section').forEach(sc=>{const h=sc.querySelector('h3').textContent,hm=!q||(h+' '+(SYN[h]||'')).toLowerCase().includes(q);let any=hm;
    sc.querySelectorAll(':scope>div>a').forEach(a=>{const m=hm||a.textContent.toLowerCase().includes(q);a.style.display=m?'':'none';if(m)any=true});
    if(!any&&sc.textContent.toLowerCase().includes(q))any=true;sc.style.display=any?'':'none'})};
  b.onclick=e=>{const l=e.target.closest('[data-lg]'),t=e.target.closest('[data-th]');
    if(l&&l.dataset.lg!==lang){LANG=l.dataset.lg;ls.set('lang',LANG);location.reload()}
    if(t){const v=t.dataset.th;ls.set('theme',v);if(v)document.documentElement.dataset.theme=v;else delete document.documentElement.dataset.theme;stgTool(b)}};
}
{const C=window.Capacitor,A=C&&C.isNativePlatform&&C.isNativePlatform()?((C.Plugins&&C.Plugins.App)||(C.registerPlugin&&C.registerPlugin('App'))):null;if(A&&A.addListener){let last=0;A.addListener('backButton',()=>{
  if(window.vtLock){toast('الاختبار مقفول: اضغط على الشاشة 3 ثواني للخروج');return}
  const sh=document.querySelector('#sheet.show');if(sh){sh.classList.remove('show');return}
  const bk=document.querySelector('#tv.show #body #bk');if(bk&&bk.offsetParent){bk.click();return}
  if(location.hash.length>1){location.hash='';return}
  const n=Date.now();if(n-last<2000){A.exitApp();return}last=n;toast('دوس رجوع تاني للخروج')})}}
