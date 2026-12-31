const flKind=c=>{const k=(c.trim().toUpperCase().match(/^[A-Z\/]+/)||[''])[0];return !c||['RZV','OF','OFF','RT','LV'].includes(k)?'':k=='AM'?' am':k=='PM'?' pm':' duty'};
/* cal.js: Shamsi calendar page + tile, month calendar on Flight Notes. Lunar months: official Iranian table 1440-1449 */
(function(){
const HS=2458373,BITS='101110110010010110110101001010110110011001011010110100101010111010010100111011010001011011101000101011101010100101011100',MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const jdn=x=>Math.floor(Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())/864e5)+2440588;
const HM=['محرم','صفر','ربیع‌الاول','ربیع‌الثانی','جمادی‌الاول','جمادی‌الثانی','رجب','شعبان','رمضان','شوال','ذی‌القعده','ذی‌الحجه'];
/* month starts fetched online: {month index: days it differs from the built-in table} */
let ADJ=ld('hmon',{}),BUSY=false;
const ST=[0];for(const b of BITS)ST.push(ST[ST.length-1]+(b=='1'?30:29));
const start=i=>ST[i]+(ADJ[i]||0);
function hij(x){const d=jdn(x)-HS;if(d<start(0)||d>=start(BITS.length))return null;let i=0;while(d>=start(i+1))i++;return[i%12+1,d-start(i)+1,start(i+1)-start(i),i]}
/* [title, holiday] */
const P=(o,s)=>s.split(';').forEach(e=>{const h=e[0]=='*',[k,v]=e.slice(h?1:0).split(' ',1).concat(e.slice(e.indexOf(' ')+1));(o[k]=o[k]||[]).push([v,h])});
const SOL={},LUN={};
P(SOL,'*1/1 نوروز;*1/2 عید نوروز;*1/3 عید نوروز;*1/4 عید نوروز;*1/12 روز جمهوری اسلامی;*1/13 روز طبیعت;2/1 روز سعدی;2/10 روز ملی خلیج فارس;2/12 روز معلم;2/25 روز فردوسی;3/3 آزادسازی خرمشهر;*3/14 رحلت امام خمینی;*3/15 قیام ۱۵ خرداد;5/17 روز خبرنگار;6/1 روز پزشک;6/27 روز شعر و ادب فارسی;7/8 روز مولوی;7/20 روز حافظ;8/13 روز دانش‌آموز;9/16 روز دانشجو;9/30 شب یلدا;*11/22 پیروزی انقلاب اسلامی;12/5 روز مهندسی;12/15 روز درختکاری;*12/29 ملی شدن صنعت نفت');
P(LUN,'1/1 آغاز سال قمری;*1/9 تاسوعا;*1/10 عاشورا;*2/20 اربعین;*2/28 رحلت رسول اکرم و شهادت امام حسن;*3/8 شهادت امام حسن عسکری;*3/17 میلاد رسول اکرم و امام صادق;5/5 ولادت حضرت زینب، روز پرستار;*6/3 شهادت حضرت فاطمه;6/20 ولادت حضرت فاطمه، روز زن;*7/13 ولادت امام علی، روز پدر;*7/27 مبعث;8/3 ولادت امام حسین;8/4 ولادت حضرت عباس;8/5 ولادت امام سجاد;*8/15 ولادت امام زمان;9/1 آغاز رمضان;9/19 شب قدر;*9/21 شهادت امام علی;9/23 شب قدر;*10/1 عید فطر;*10/2 تعطیل عید فطر;*10/25 شهادت امام صادق;11/1 ولادت حضرت معصومه، روز دختر;11/11 ولادت امام رضا;12/9 روز عرفه;*12/10 عید قربان;*12/18 عید غدیر');
function events(y,m,d){const x=jDate(y,m,d),h=hij(x),e=(SOL[m+'/'+d]||[]).slice();
 if(h){e.push(...(LUN[h[0]+'/'+h[1]]||[]));if(h[0]==2&&h[1]==h[2])e.push(['شهادت امام رضا',true])}
 return{list:e,off:x.getDay()==5||e.some(v=>v[1]),fri:x.getDay()==5}}
const fa=n=>String(n).replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c]),today=()=>{const n=new Date();return g2j(n.getFullYear(),n.getMonth()+1,n.getDate())};
const mlen=(y,m)=>Math.round((jDate(m==12?y+1:y,m==12?1:m+1,1)-jDate(y,m,1))/864e5);
function grid(y,m,sel,notes,full){const t=today(),lead=(jDate(y,m,1).getDay()+1)%7,len=mlen(y,m);let c='<span></span>'.repeat(lead);
 for(let d=1;d<=len;d++){const off=full?events(y,m,d).off:jDate(y,m,d).getDay()==5,k=y+'-'+z2(m)+'-'+z2(d),n=notes&&notes[k],isT=t[0]==y&&t[1]==m&&t[2]==d;
  c+=`<button class="cd${off?' off':''}${n?' has':''}${isT?' now':''}${sel==d?' sel':''}" onclick="${notes?'noteDay':'calDay'}(${d})">${fa(d)}</button>`}
 const b=(a,l)=>`<button class="cn" onclick="${notes?'noteMove':'calMove'}(${a})">${l}</button>`;
 return `<div class="cal" dir="rtl"><div class="ch">${b(-12,'»')}${b(-1,'›')}<b>${MN[m-1]} ${fa(y)}</b>${b(1,'‹')}${b(12,'«')}</div><div class="cg">${['ش','ی','د','س','چ','پ','ج'].map(w=>`<small>${w}</small>`).join('')}${c}</div></div>`}
const move=(y,m,a)=>{let n=y*12+m-1+a;return[Math.floor(n/12),n%12+1]};
/* notes: the calendar replaces the date menus */
window.noteDay=d=>{ND=[ND[0],ND[1],d];render()};
window.noteMove=a=>{const[y,m]=move(ND[0],ND[1],a);ND=[y,m,Math.min(ND[2],mlen(y,m))];render()};
const na=AFTER.notes;AFTER.notes=a=>{na&&na(a);const first=document.querySelector('#pg .card'),fold=document.querySelector('#pg details.fold'),cnt={};NOTES().forEach(n=>cnt[n.d]=1);
 if(!first)return;fold&&fold.remove();first.style.padding='8px';first.innerHTML=grid(ND[0],ND[1],ND[2],cnt,false)};
/* calendar page */
let C=null,timer=0;
window.calDay=d=>{C[2]=d;render()};window.calMove=a=>{const[y,m]=move(C[0],C[1],a);C=[y,m,1];render()};window.calToday=()=>{C=today();render()};
T.cal={fa:'تقویم پرواز',en:'Flight calendar',ar:'التقويم'};
/* the personal schedule, merged by Jalali date so earlier months stay available */
const COLS=['ShamsiDate','Week day','Schedule','Std','Sta','Route'],ck=c=>String(c).replace(/\s/g,'').toLowerCase();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.flCode=v=>{const s=(v[2]||'').trim(),r=String(v[5]||'').toUpperCase().match(/[A-Z]{3}/g);return !/(^|\s)\d/.test(s.replace(/\([^)]*\)/g,' '))&&r&&r.length>1?'✈ '+r[1]:s};
window.flImport=text=>{const t=String(text||'').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
 /* a phone's Select All can break one table row over several lines, so read it two ways and keep the fuller one per day */
 const a=flCols(t),b=flLoose(t);if(!a&&!(b&&/shamsi/i.test(t)&&Object.keys(b).length>2))return false;
 const got=Object.assign({},a||{}),score=r=>(r||[]).reduce((n,v)=>n+[2,3,4,5].filter(i=>v[i]).length,0);
 for(const k in b||{})if(score(b[k])>score(got[k]))got[k]=b[k];
 return Object.keys(got).length?flSave(got):false};
function flCols(text){const all=text.split('\n').map(l=>l.split('\t')),h=all.findIndex(r=>{const k=r.map(ck);return COLS.every(n=>k.includes(ck(n)))});if(h<0)return null;
 const at=COLS.map(n=>all[h].map(ck).indexOf(ck(n))),got={};let last='';
 for(const r of all.slice(h+1)){const v=at.map(i=>(r[i]||'').trim()),m=/^(1[34]\d\d)\/(\d\d?)\/(\d\d?)$/.exec(v[0]);
  if(m){last=m[1]+'-'+z2(+m[2])+'-'+z2(+m[3]);got[last]=got[last]||[]}else if(v[0]||!last||r.length!=all[h].length||!v[2])continue;
  if(v[2]||v[3]||v[5])got[last].push(v)}
 return Object.keys(got).length?got:null}
function flSave(got){const keys=Object.keys(got).sort();
 const old=ld('flsch',{});window.flChanged=keys.filter(k=>JSON.stringify(old[k]||[])!=JSON.stringify(got[k])).length;
 sv('flsch',Object.assign(old,got));const p=keys[0].split('-').map(Number);C=[p[0],p[1],1];pushWidget();return true}
function flLoose(text){if(!/schedule/i.test(text))return null;const hit=[...text.matchAll(/1[34]\d\d\/\d\d?\/\d\d?/g)],got={};
 hit.forEach((m,i)=>{let c=text.slice(m.index+m[0].length,i+1<hit.length?hit[i+1].index:m.index+200).replace(/\d\d?\/\d\d?\/\d{4}/g,' ');
  const wd=(c.match(/(?:(?:یک|دو|سه|چهار|پنج)[\s\u200c]*)?شنبه|جمعه/)||[''])[0];c=c.replace(wd,' ');
  const rt=(c.match(/\b[A-Z]{3}(?:\s*[-–‐‑]\s*[A-Z]{3}\b)+/)||[''])[0];c=c.replace(rt,' ');
  const tm=c.match(/\b\d\d?:\d\d\b/g)||[];c=c.replace(/\b\d\d?:\d\d(:\d\d)?\b/g,' ').trim();
  const code=(c.match(/^(?:\d[\d~\/+.-]*|[A-Z]{1,4}\d*(?:\([A-Z0-9]*\))?)(?![A-Za-z0-9])/)||[''])[0],p=m[0].split('/'),k=p[0]+'-'+z2(+p[1])+'-'+z2(+p[2]);
  got[k]=got[k]||[];if(code||rt)got[k].push([m[0],wd,code,tm[0]||'',tm[1]||'',rt.replace(/\s+/g,'').replace(/[–‐‑]/g,'-')])});
 return Object.keys(got).length?got:null}

{const old=ld('sched',null);if(old){flImport(old.t);C=null;sv('sched',null)}}
window.flDay=d=>{const k=C[0]+'-'+z2(C[1])+'-'+z2(d),rows=ld('flsch',{})[k]||[];if(!rows.length||$('#hlp'))return;
 const o=document.createElement('div');o.id='hlp';o.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px';
 o.innerHTML=`<div class="card" style="background:var(--bg2);width:100%;max-height:80%;overflow:auto;margin:0">${rows.map(v=>`<table dir="ltr" style="width:100%;border-collapse:collapse;margin-bottom:12px">${COLS.map((n,i)=>`<tr style="border-bottom:1px solid #8883"><th style="text-align:left;padding:8px 4px;opacity:.6;white-space:nowrap">${n}</th><td dir="auto" style="padding:8px 4px;text-align:right;font-weight:700">${esc(v[i]||'—')}</td></tr>`).join('')}</table>`).join('')}<button class="btn w" onclick="$('#hlp').remove()">${LL('بستن','Close')}</button></div>`;
 o.onclick=e=>{if(e.target==o)o.remove()};document.body.appendChild(o)};
const WDN=['ش','ی','د','س','چ','پ','ج'];
function flTable(y,m,a,b,sch,t){let cells='<span></span>'.repeat((jDate(y,m,a).getDay()+1)%7);
 for(let d=a;d<=b;d++){const rows=sch[y+'-'+z2(m)+'-'+z2(d)]||[],code=rows.map(flCode).filter(Boolean).join(' '),fly=/(^|\s)\d|✈/.test(code.replace(/\([^)]*\)/g,' ')),off=events(y,m,d).off,now=t[0]==y&&t[1]==m&&t[2]==d;
  cells+=`<button class="fc${fly?' fly':flKind(code)}${off?' off':''}${now?' now':''}" onclick="flDay(${d})"><b>${fa(d)}</b>${code.replace('(',' (').split(/[~\s]+/).filter(Boolean).slice(0,3).map(p=>`<span dir="ltr"${p.length>5?' class="sm"':''}>${esc(p)}</span>`).join('')}</button>`}
 return `<div class="card fbox"><div class="ft">${LL(`از ${fa(a)} تا ${fa(b)} ${MN[m-1]}`,`${a}–${b} ${MN[m-1]}`)}</div><div class="fg" dir="rtl">${WDN.map((w,i)=>`<i${i==6?' class="fri"':''}>${w}</i>`).join('')}${cells}</div></div>`}
PAGES.cal=()=>{C=C||today();const t=today(),x=new Date(),ht=hij(x),ltx=h=>h?`${fa(h[1])} ${HM[h[0]-1]} ${fa(1440+Math.floor(h[3]/12))}`:'',[y,m]=C,sch=ld('flsch',{}),len=mlen(y,m),
 nb=(a,l)=>`<button class="cn" onclick="calMove(${a})">${l}</button>`;
 return hdr(t_('cal'),`<button class="btn" style="background:#2f7bff;color:#fff;font-size:12px;padding:8px 12px;width:auto;white-space:nowrap;border-radius:12px" onclick="calUpdate()" ${BUSY?'disabled':''}>${BUSY?LL('در حال دریافت…','Updating…'):LL('بروزرسانی تقویم','Update calendar')}</button>`)+
 `<div class="card ftop" dir="rtl"><div><b>${x.toLocaleDateString('fa-IR',{weekday:'long'})} ${fa(t[2])} ${MN[t[1]-1]} ${fa(t[0])}</b></div><small>${ltx(ht)} · <span dir="ltr">${x.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</span></small></div>
 <div class="fnav" dir="rtl"><button class="y" onclick="calMove(12)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M6 5l7 7-7 7M13 5l7 7-7 7"/></svg></button><button class="mo" onclick="calMove(1)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M9 5l7 7-7 7"/></svg></button><button class="ti" onclick="calToday()"><b>${MN[m-1]} ${fa(y)}</b><small>${LL('امروز','Today')}</small></button><button class="mo" onclick="calMove(-1)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M15 5l-7 7 7 7"/></svg></button><button class="y" onclick="calMove(-12)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M11 5l-7 7 7 7M18 5l-7 7 7 7"/></svg></button></div>${flTable(y,m,1,15,sch,t)}${flTable(y,m,16,len,sch,t)}
 <details class="card fev" dir="rtl"><summary>مناسبت‌های ${MN[m-1]}</summary>${Array.from({length:len},(_,i)=>events(y,m,i+1).list.map(v=>`<div class="ev${v[1]?' off':''}"><b>${fa(i+1)} ${MN[m-1]}</b> ${v[0]}</div>`).join('')).join('')||'—'}</details>`+
 (A.calData?'':`<button class="btn w" onclick="go('sched')">${LL('افزودن برنامه‌ی پروازی','Add my schedule')}</button>`)};
document.head.insertAdjacentHTML('beforeend',`<style>.ftop{padding:8px 12px;margin-bottom:8px;text-align:center}.ft{text-align:center;font-weight:800;font-size:13px;margin-bottom:3px}.fbox{padding:7px 5px;margin-bottom:14px}.fg{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}.fg i{font-style:normal;text-align:center;font-size:12px;font-weight:700;opacity:.65}.fg i.fri{color:#e5484d;opacity:1}
.fc{min-height:54px;min-width:0;border:1px solid #8885;border-radius:9px;background:transparent;color:inherit;font:inherit;padding:1px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;line-height:1.1}
.fc b{font-size:14px;min-width:21px;border-radius:11px}.fc span{font-size:12.5px;font-weight:800;white-space:nowrap}.fc span.sm{font-size:9.5px}
.fc.duty{background:rgba(245,165,36,.22)}.fc.am{background:rgba(45,190,200,.22)}.fc.pm{background:rgba(255,122,89,.24)}.fc.fly{background:#2f7bff;color:#fff;border-color:#2f7bff}.fc.off b{color:#e5484d}.fc.off{border-color:#e5484d}.fc.fly.off b{background:#fff}.fc.now{box-shadow:0 0 0 2.5px #19c37d}
.fnav{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:10px}.fnav button{border:0;font:inherit;cursor:pointer}.fnav .mo,.fnav .y{direction:ltr}.fnav .mo{width:44px;height:44px;border-radius:50%;background:#2f7bff;color:#fff;font-size:26px;line-height:1}.fnav .y{width:34px;height:34px;border-radius:50%;background:rgba(47,123,255,.15);color:#2f7bff;font-size:18px}
.fnav .ti{min-width:130px;background:var(--bg2);color:inherit;border-radius:22px;padding:3px 10px;display:flex;flex-direction:column;align-items:center;box-shadow:0 3px 10px rgba(10,37,96,.15)}.fnav .ti b{font-size:17px}.fnav .ti small{font-size:10px;color:#2f7bff}.fev summary{font-weight:800;text-align:center;cursor:pointer}</style>`);
const t_=k=>t(k);

const W=!!A.calData;
HP.cal={title:{fa:'تقویم پرواز',en:'Flight calendar'},fa:'• هر ماه دو جدول ۱۵ روزه دارد و مناسبت‌های هر ماه پایین صفحه باز می‌شوند.<br>• خانه‌های آبی روز پرواز و خانه‌های زرد سایر وضعیت‌ها هستند.<br>• عدد قرمز تعطیلات را نشان می‌دهد.<br>• اگر روی روزهای دارای مقدار بزنید جزئیات آن را خواهید دید.<br>'+(W?'• برای افزودن برنامه به تقویم، در ACMS وارد صفحه‌ی برنامه‌ی خود شوید و دکمه‌ی «افزودن برنامه» در بالای صفحه را بزنید.<br>':'• برای افزودن برنامه به تقویم، دکمه‌ی «افزودن برنامه‌ی پروازی» را بزنید.<br>')+'• دکمه‌ی «بروزرسانی تقویم» تاریخ‌های قمری را به‌روز می‌کند.'+(W?'<br>• ویجت «برنامه‌ی پرواز» را به صفحه‌ی اصلی گوشی اضافه کنید تا برنامه‌ی ماه جاری را ببینید.':''),en:'• Two 15-day tables per month; occasions open at the bottom.<br>• Blue: flight; amber: other duty; red number: holiday.<br>• Tap a filled day for details.<br>• Add your schedule from your ACMS schedule page.'};
/* tile next to the compass */
if(!DEF.includes('cal')){DEF.splice(DEF.indexOf('compass')+1,0,'cal');TL.cal=['notes','#e8456b','برنامه‌ی پروازی',"go('cal')"]}
const ha=AFTER.home;AFTER.home=a=>{ha&&ha(a);const i=document.querySelector('.tile[data-id=cal] .ic');if(i)i.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/></svg>'};
/* the Android widget gets its holidays from here */
function pushWidget(){if(!A.calData)return;const t=today(),sch=ld('flsch',{}),out=[],iso=x=>x.getFullYear()+'-'+z2(x.getMonth()+1)+'-'+z2(x.getDate());
 for(let n=-1;n<=11;n++){const[y,m]=move(t[0],t[1],n),len=mlen(y,m);for(const[a,b]of[[1,15],[16,len]]){const days=[];for(let d=a;d<=b;d++){const code=(sch[y+'-'+z2(m)+'-'+z2(d)]||[]).map(flCode).map(s=>s.replace('✈ ','✈')).filter(Boolean).join(' ');const h=hij(jDate(y,m,d));days.push([fa(d),code,events(y,m,d).off?1:0,iso(jDate(y,m,d)),h?fa(h[1])+' '+HM[h[0]-1]+' '+fa(1440+Math.floor(h[3]/12)):''])}
  out.push({title:fa(a)+' تا '+fa(b)+' '+MN[m-1]+' '+fa(y),lead:(jDate(y,m,a).getDay()+1)%7,days})}}
 A.calData(JSON.stringify(out))}
pushWidget();
/* Iran's lunar month starts as published on time.ir (collected weekly by AryanHamedani/jalali-calendar, MIT) */
const HURL='https://raw.githubusercontent.com/AryanHamedani/jalali-calendar/main/events/hijri-months.json';
window.calUpdate=async()=>{if(BUSY)return;BUSY=true;render();let msg;
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),15000);
 try{const r=await fetch(HURL+'?t='+Date.now(),{signal:ac.signal,cache:'no-store'});if(!r.ok)throw 0;const j=await r.json(),n={};let seen=0;
  for(const k in j){const m=/^(\d{4})-(\d\d)$/.exec(k),g=/^(\d{4})-(\d\d)-(\d\d)$/.exec(j[k]);if(!m||!g)continue;
   const i=(m[1]-1440)*12+(m[2]-1);if(i<0||i>=ST.length)continue;
   const o=jdn(new Date(+g[1],g[2]-1,+g[3],12))-HS-ST[i];if(Math.abs(o)>3)continue;seen++;if(o)n[i]=o}
  if(!seen)throw 0;
  const same=JSON.stringify(n)==JSON.stringify(ADJ);ADJ=n;sv('hmon',n);sv('hmonAt',Date.now());pushWidget();
  msg=same?LL('تقویم به‌روز است','Calendar is up to date'):LL('تقویم به‌روز شد','Calendar updated')}
 catch(e){msg=LL('بروزرسانی نشد؛ اینترنت را بررسی کنید','Update failed; check your connection')}
 clearTimeout(tm);BUSY=false;render();calToast(msg)};
function calToast(m){const d=document.createElement('div');d.textContent=m;d.style.cssText='position:fixed;left:16px;right:16px;bottom:24px;z-index:70;padding:14px;border-radius:16px;background:#12204a;color:#fff;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),3000)}
/* a tap on the home-screen widget lands here */
window.openCal=()=>{document.querySelectorAll('.sheet,#hlp,#jcal').forEach(e=>e.remove());if(stack[stack.length-1]!='cal'){stack=['home','cal']}C=today();render()};
if(location.hash=='#cal')openCal();
if(stack.length==1)render();
})();
