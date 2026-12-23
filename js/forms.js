/* Reporting: forms modelled on COM 2025 Appendix B (B.1.4 CSR, B.1.4.1 HF/CRM, B.1.5 Medical, B.1.6 Fatigue) + Cabin Report (COM 1.11.6.2) */
const YN=['Yes','No'];
const FORMS={
csr:{t:'Cabin Safety Report (CSR)',fa:'گزارش ایمنی کابین',ft:'FLT/OPS No.: 148 · Revision: 01 · Date: DEC 2019',f:[
 ['name','Name','نام','t',3],['emp','Employee No.','شماره پرسنلی','t',3],['flt','Flight No.','شماره پرواز','t',3],['reg','Register','ثبت هواپیما','t',3],
 ['route','Route from/to','مسیر','t',2],['toi','Time of incident (UTC)','زمان حادثه (UTC)','t',2],['dor','Date of Report (UTC)','تاریخ گزارش (UTC)','d',2],
 ['title','Title of report – subject of issue / incident / accident / concern','عنوان گزارش','t',6],
 ['det','Incident details – describe what happened','جزئیات – شرح آنچه اتفاق افتاده','a',6,8],['act','Action taken – what did you do?','اقدامات انجام شده','a',6,4],
 ['out','Outcome – what is the situation result?','نتیجه','a',6,4],['oth','Other relevant information – other crew involved, witnesses, etc.','دیگر اطلاعات مربوطه','a',6,4]]},
hf:{t:'Human Factors and CRM Confidential Report',fa:'گزارش محرمانه عوامل انسانی و CRM',ft:'FLT/OPS No.: 16 · Revision: 00 · Date: Dec 2017',f:[
 ['name','Name','نام','t',3],['tel','Tel','تلفن','t',3],['date','Date (D/M/Y)','تاریخ','d',2],['dn','Day / Night','روز / شب','y',2,['Day','Night']],['time','Time (Local / UTC)','زمان','t',2],
 ['flt','FLT NO.','شماره پرواز','t',3],['reg','A/C REG','ثبت هواپیما','t',3],['type','A/C TYPE','نوع هواپیما','t',2],['route','From / To / Div','مسیر','t',2],['pax','No. of crew / pax','تعداد خدمه / مسافر','t',2],
 ['asr','ASR raised','ASR ثبت شده','y',6,YN],
 ['what','WHAT HAPPENED – describe the event with any contributing factors (e.g. weather, technical problem, CRM)','چه اتفاقی افتاد','a',6,8],
 ['why','IN YOUR OPINION WHY DID IT HAPPEN','به نظر شما چرا رخ داد','a',6,4],['did','DID YOU DO ANYTHING TO RESOLVE THE PROBLEM? IF YES WHAT','آیا اقدامی برای حل مشکل کردید','a',6,4],
 ['rec','SAFETY RECOMMENDATIONS – what can be done to prevent the event','پیشنهادهای ایمنی','a',6,4]]},
med:{t:'In-Flight Medical Accident / Incident Report',fa:'گزارش حادثه پزشکی در پرواز',ft:'FLT/OPS No.: 15 · Revision: 00 · Date: Dec 2017',f:[
 ['cpt','Captain','کاپیتان','t',2],['scc','SCC','سرپرست کابین','t',2],['flt','Flight No.','شماره پرواز','t',2],['date','Date','تاریخ','d',3],['kit','Kit No.','شماره کیت','t',3],
 ['pn','Name of person with injury / illness','نام فرد آسیب‌دیده / بیمار','t',6],['pt','Person type','نوع فرد','m',3,['Passenger','Crew']],['sx','Sex','جنسیت','m',3,['Male','Female']],
 ['pp','Passport No.','شماره پاسپورت','t',3],['tel','Telephone','تلفن','t',3],['adr','Home address','نشانی','t',6],
 ['sym','Brief description of accident / symptoms','شرح مختصر حادثه / علائم','a',6,4],['fa','First aid treatment given','کمک‌های اولیه انجام‌شده','a',6,3],
 ['mp','Did medical trained person attend on board?','آیا فرد دارای آموزش پزشکی حضور داشت؟','y',3,YN],['mpn','If yes – name & qualification','نام و مدرک','t',3],['mpp','Passport No. / home address & telephone','پاسپورت / نشانی و تلفن','t',6],
 ['kitu','Was first aid kit used?','آیا کیت کمک‌های اولیه استفاده شد؟','y',3,YN],['kiti','If yes, used items','اقلام مصرف‌شده','t',3],
 ['gm','Was ground medical assistance requested?','آیا کمک پزشکی زمینی درخواست شد؟','y',3,YN],['gmt','Type','نوع','m',3,['Ambulance / paramedics','Wheelchair assistance']],
 ['c1','Crew who dealt with the injured/ill person – 1 (name, ID No.)','خدمه رسیدگی‌کننده ۱ (نام، شماره پرسنلی)','t',3],['c2','Crew – 2 (name, ID No.)','خدمه ۲ (نام، شماره پرسنلی)','t',3]],sig:['Captain','SCC','Doctor (stamp & medical council No.)']},
ftg:{t:'Fatigue Report Form',fa:'فرم گزارش خستگی',ft:'FLT/OPS No.: 18 · Revision: 00 · Date: Dec 2017 (page 1 of the form)',f:[
 ['name','Name','نام','t',2],['id','ID No.','شماره پرسنلی','t',2],['pos','Position','سمت','t',2],['date','Date','تاریخ','d',2],['tof','Time when fatigue occurred','زمان بروز خستگی','t',2],['sec','Flight sector on which fatigue occurred','سکتور پروازی','t',2],
 ['ros','Roster type','نوع رُستر','m',2,['Full rest','Reserved roster','Swapped flight']],['sb','From standby (if applicable)','از استندبای','m',2,['Home','Airport']],['act','Aircraft type','نوع هواپیما','t',2],
 ['desc','Describe what happened and what you observed','شرح آنچه رخ داد و مشاهده کردید','a',6,6],
 ['lvl','Tick off how you felt','احساس شما','m',6,['1. Fully alert, wide awake','2. Very lively, somewhat responsive, but not at peak','3. OK, somewhat fresh','4. A little tired, less than fresh','5. Moderately tired, let down','6. Extremely tired, very difficult to concentrate','7. Completely exhausted, unable to function effectively']],
 ['cf','Potential contributing factors (more than one may apply)','عوامل احتمالی','m',6,['Fatigue prior to duty','Duty itself','In-flight rest','Hotel','Circadian dysrhythmia','Roster or combination of duties','Not rested during rostered rest (personal, health)','Not rested during rostered rest (company)','Extended delay (technical, weather)','Operating with reduced crew complement','Extensive inflight turbulence','In-flight passenger issues (medical, unruly PAX)','Other']],
 ['mg','What actions were taken to manage or reduce fatigue','اقدامات برای کاهش خستگی','m',6,['Arrange / request extra rest on board','Caffeine','Other']],['cm','Comment','توضیح','t',6],
 ['rest','If onboard rest was used, was its length in accordance with the cabin crew rest policy / published crew rest strategy?','آیا طول استراحت طبق سیاست استراحت بود؟','m',6,['Yes','I don\'t know','Not applicable (no onboard rest)','No (please explain)']],['rx','Explain','توضیح','t',6]]},
cab:{t:'Cabin Report',fa:'گزارش کابین',ft:'Per COM 1.11.6.2 – safety items must also be written in detail on the CSR form',f:[
 ['name','Name / SCC','نام / سرپرست کابین','t',3],['emp','Employee No.','شماره پرسنلی','t',3],['date','Date','تاریخ','d',2],['flt','Flight No.','شماره پرواز','t',2],['reg','Register','ثبت هواپیما','t',2],['route','Route','مسیر','t',3],['ac','Aircraft type','نوع هواپیما','t',3],
 ['pax','Passengers on board (adult / child / infant)','تعداد مسافر','t',3],['crew','Cabin crew on board','تعداد خدمه کابین','t',3],
 ['eq','Emergency equipment tampered / seal broken (item, location)','تجهیزات اضطراری دستکاری‌شده / پلمب شکسته','a',6,3],
 ['psu','PSU opened (seat / reason)','باز شدن PSU (صندلی / دلیل)','t',6],
 ['tech','Cabin technical defects (seat, galley, lavatory, IFE, lights…)','ایرادات فنی کابین','a',6,4],
 ['svc','Catering / service remarks (shortage, expired food, quality)','سرویس و کترینگ','a',6,3],
 ['clean','Cleanliness / cabin condition','نظافت و وضعیت کابین','a',6,3],
 ['pxr','Passenger comments / special passengers / medical cases','نظرات و موارد خاص مسافران','a',6,4],
 ['csrf','Safety-related items – CSR filed?','آیا CSR تکمیل شد؟','y',3,YN],['gen','General remarks','توضیحات','a',6,5]]}
};
const FCSS=`.fm{font-family:Vaz,Tahoma,Arial,sans-serif;color:#000;background:#fff;padding:0;direction:ltr;font-size:12px}
.fm .fh{display:flex;align-items:center;gap:14px;border:2px solid #000;padding:8px 12px;margin-bottom:8px}.fm .fh img{width:64px;height:64px}
.fm .fh h2{margin:0;font-size:17px}.fm .fh h3{margin:2px 0 0;font-size:14px;direction:rtl;font-weight:600}
.fm .fg{display:grid;grid-template-columns:repeat(6,1fr);border:1.5px solid #000}.fm .fd{border:.5px solid #000;padding:4px 6px;min-height:34px;break-inside:auto}.fm .fh,.fm .sg{break-inside:avoid}.fm .v{overflow:visible}
.fm .fd label{display:block;font-size:9.5px;font-weight:700;color:#000;margin:0 0 2px;line-height:1.35}.fm .fd label b{display:block;direction:rtl;text-align:right;font-weight:600}
.fm .v{font-size:13px;white-space:pre-wrap;min-height:16px;word-break:break-word}.fm .ff{margin-top:6px;font-size:9.5px;color:#333;text-align:center}
.fm .sg{display:flex;gap:10px;margin-top:22px}.fm .sg div{flex:1;border-top:1px solid #000;padding-top:3px;font-size:10px}
.fm .o{display:inline-block;margin-inline-end:10px}.fm .bx{display:inline-block;width:11px;height:11px;border:1.2px solid #000;margin-inline-end:4px;vertical-align:-1px;text-align:center;line-height:10px;font-size:11px}
@media print{html,body{overflow:visible!important;height:auto!important;background:#fff!important}body>*:not(#pa){display:none!important}#pa{display:block!important}@page{size:A4;margin:15mm 12mm}}
.fm.rtl{direction:rtl;text-align:right}.fm.rtl .fd label b{font-size:11px}.fm.rtl .fd label span{display:block;direction:ltr;text-align:right;font-weight:400;font-size:8.5px}.fm.rtl .v{direction:rtl;text-align:right;unicode-bidi:plaintext}
#pa{display:none}`;
(function(){const s=document.createElement('style');s.textContent=FCSS;document.head.appendChild(s)})();
const TF={sel:{fa:'نوع گزارش را انتخاب کنید',en:'Choose a report',ar:'اختر نوع التقرير'},prt:{fa:'چاپ / PDF',en:'Print / PDF',ar:'طباعة / PDF'},mail:{fa:'ارسال به ایمیل',en:'Email',ar:'إرسال بالبريد'},
 clr:{fa:'پاک کردن',en:'Clear',ar:'مسح'},sv:{fa:'پیش‌نویس به‌طور خودکار ذخیره می‌شود.',en:'Draft is saved automatically.',ar:'يتم حفظ المسودة تلقائياً.'},
 sent:{fa:'ایمیل با فرم پیوست آماده شد. برای ارسال، دکمه Send را در برنامه ایمیل بزنید.',en:'Email prepared with the form attached. Press Send in your mail app.',ar:'تم تجهيز البريد مع النموذج المرفق. اضغط إرسال في تطبيق البريد.'}};
const tf=k=>TF[k][S.ui];
let FK=null,FV={};
const fvKey=k=>'draft_'+k;
function fieldHTML(d,v,mode){
 const [k,en,fa,ty,sp,x]=d,val=v[k];
 const lab=mode=='edit'?`<label>${en}<b>${fa}</b></label>`:`<label><b>${fa}</b><span>${en}</span></label>`;let body='';
 if(mode=='edit'){
  if(ty=='t')body=`<input data-k="${k}" value="${esc(val||'')}" style="padding:7px;font-size:14px">`;
  else if(ty=='d')body=jDateEdit(k,val);
  else if(ty=='a')body=`<textarea data-k="${k}" rows="${x||4}" style="padding:7px;font-size:14px;overflow:hidden;resize:none" oninput="agr(this)">${esc(val||'')}</textarea>`;
  else if(ty=='y')body=`<div class="row">${x.map(o=>`<button type="button" class="chip ${val==o?'on':''}" data-y="${k}" data-v="${o}">${o}</button>`).join('')}</div>`;
  else if(ty=='m')body=`<div class="row">${x.map(o=>`<button type="button" class="chip ${(val||[]).includes(o)?'on':''}" data-m="${k}" data-v="${o}" style="font-size:12.5px;text-align:start">${o}</button>`).join('')}</div>`;
 }else{
  if(ty=='y')body=x.map(o=>`<span class="o"><i class="bx">${val==o?'✓':''}</i><bdi>${o}</bdi></span>`).join('');
  else if(ty=='m')body=x.map(o=>`<span class="o" style="display:inline-block"><i class="bx">${(val||[]).includes(o)?'✓':''}</i><bdi>${o}</bdi></span>`).join('<br>');
  else body=`<div class="v" style="${ty=='a'?'min-height:'+((x||4)*17)+'px':''}">${esc(ty=='d'?jShow(val):val||'')}</div>`;
 }
 return `<div class="fd" style="grid-column:span ${sp}">${lab}${mode=='edit'?body:`<div>${body}</div>`}</div>`;
}
function formHTML(k,v,mode,logo){
 const F=FORMS[k];
 return `<div class="fm${mode=='print'?' rtl':''}" style="display:block"><div class="fh"><img src="${logo||'img/logo.jpg'}"><div>${mode=='print'?`<h3>${F.fa}</h3><h2>${F.t}</h2>`:`<h2>${F.t}</h2><h3>${F.fa}</h3>`}</div></div>
 <div class="fg">${F.f.map(d=>fieldHTML(d,v,mode)).join('')}</div>
 ${F.sig?`<div class="sg">${F.sig.map(s=>`<div>${s}</div>`).join('')}</div>`:''}<div class="ff">${F.ft}</div></div>`;
}
PAGES.rep=function(){
 return hdr(t('rep'))+`<h3 class="s">${tf('sel')}</h3>`+['cab','csr','hf'].map(k=>`<div class="li" onclick="go('repf','${k}')"><div style="flex:1;direction:ltr;text-align:left"><b>${FORMS[k].t}</b><br><small style="color:var(--mt)" dir="rtl">${FORMS[k].fa}</small></div>${ld(fvKey(k),null)?'<em>●</em>':''}</div>`).join('');
};
PAGES.repf=function(k){
 FK=k;FV=ld(fvKey(k),null);
 if(!FV)FV={};
  /* drafts of older versions had an automatic Gregorian date */
  FORMS[k].f.forEach(d=>{if(d[3]=='d'&&/^\d{4}-/.test(FV[d[0]]||''))FV[d[0]]=''});
  return hdr(FORMS[k].t)+`<div class="card" style="padding:10px"><div id="fe">${formHTML(k,FV,'edit')}</div></div>
 <p style="color:var(--mt);font-size:12px;margin:4px 4px 12px">${tf('sv')}</p>
 <div class="row"><button class="btn" style="flex:1" onclick="repPrint()">${tf('prt')}</button><button class="btn" style="flex:1;background:#19c37d" onclick="repMail()">${tf('mail')}</button><button class="btn g" onclick="repClear()">${tf('clr')}</button></div>`;
};
AFTER.repf=function(k){
 document.querySelectorAll('#fe textarea').forEach(agr);document.querySelectorAll('#fe textarea').forEach(e=>agr(e));
 const fe=$('#fe');
 fe.addEventListener('input',e=>{const el=e.target,kk=el.dataset.k;if(kk){FV[kk]=el.value;sv(fvKey(FK),FV)}});
 fe.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.y){FV[b.dataset.y]=FV[b.dataset.y]==b.dataset.v?'':b.dataset.v}
  else if(b.dataset.m){const a=FV[b.dataset.m]||[],i=a.indexOf(b.dataset.v);i<0?a.push(b.dataset.v):a.splice(i,1);FV[b.dataset.m]=a}else return;
  sv(fvKey(FK),FV);b.classList.toggle('on')});
};
function repClear(){if(confirm('?')){localStorage.removeItem(fvKey(FK));render(FK)}}
function repPrint(){$('#pa').innerHTML=formHTML(FK,FV,'print');if(A.print)A.print(FORMS[FK].t);else window.print()}
async function repMail(){
 const F=FORMS[FK],doc=`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>@font-face{font-family:Vaz;src:local(Tahoma)}body{margin:12px}${FCSS.replace('#pa{display:none}','').replace(/@media print\{.*?\}\}/s,'@media print{@page{size:A4;margin:10mm}}')}</style></head><body>${formHTML(FK,FV,'print',window.LOGO)}</body></html>`;
 const EK={cab:[['name','Name / SCC'],['emp','Employee No.'],['date','Date'],['flt','Flight No.'],['reg','Register'],['route','Route']],csr:[['name','Name'],['emp','Employee No.'],['flt','Flight No.'],['reg','Register'],['route','Route from/to'],['toi','Time of incident (UTC)'],['dor','Date of Report (UTC)'],['title','Title of report']],hf:[['name','Name'],['date','Date'],['flt','FLT NO']]};
 const txt=(EK[FK]||[]).map(([k,l])=>(S.ui=='fa'?'\u200F'+(F.f.find(d=>d[0]==k)||[0,l,l])[2]:l)+': '+(k=='date'||k=='dor'?jShow(FV[k]):FV[k]||'')).join('\n')+'\n\n'+(S.ui=='fa'?'ادامه‌ی گزارش در فایل پیوست است.':'The full report is in the attached file.');
   /* attachment name: sender name - send date (Shamsi) */
  const now=new Date(),who=String(FV.name||S.name||F.fa).replace(/[\\/:*?"<>|\x00-\x1f]+/g,' ').trim().slice(0,60)||F.fa,
   fn=`${who} - ${g2j(now.getFullYear(),now.getMonth()+1,now.getDate()).map(z2).join('-')}.pdf`;
  const subj=`[${F.t}] ${FV.flt||''} ${FV.route||''} ${jShow(FV.date||FV.dor)}`.trim();
 let pdf;try{pdf=await repPDF(doc)}catch(e){alert(LL('ساخت PDF ناموفق بود.','Could not create the PDF.'));return}
 if(A.emailPdf){A.emailPdf(S.email,subj,txt,pdf,fn);alert(tf('sent'))}else{const l=document.createElement('a');l.href='data:application/pdf;base64,'+pdf;l.download=fn;l.click()}
}
