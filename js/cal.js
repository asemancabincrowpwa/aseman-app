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
T.cal={fa:'تقویم',en:'Calendar',ar:'التقويم'};
PAGES.cal=()=>{C=C||today();const t=today(),x=new Date(),left=mlen(t[0],12)-(t[1]<=6?(t[1]-1)*31:186+(t[1]-7)*30)-t[2]+(t[1]<12?0:0),
 season=['بهار','تابستان','پاییز','زمستان'][Math.floor((t[1]-1)/3)],days=(jDate(t[0]+1,1,1)-jDate(t[0],t[1],t[2]))/864e5-1;
 const sel=events(...C),ht=hij(x),hs=hij(jDate(...C)),ltx=h=>h?`${fa(h[1])} ${HM[h[0]-1]} ${fa(1440+Math.floor(h[3]/12))}`:'',month=[];for(let d=1;d<=mlen(C[0],C[1]);d++)events(C[0],C[1],d).list.forEach(v=>month.push([d,v]));
 const row=(d,v)=>`<div class="ev${v[1]?' off':''}"><b>${fa(d)} ${MN[C[1]-1]}</b> ${v[0]}</div>`;
 return hdr(t_('cal'))+`<div class="card chead" dir="rtl"><div id="cclock">${fa(x.toTimeString().slice(0,8))}</div><div>${x.toLocaleDateString('fa-IR',{weekday:'long'})} ${fa(t[2])} ${MN[t[1]-1]} ${fa(t[0])}</div><div>${ltx(ht)}</div><small dir="ltr">${x.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</small><div class="cinfo">فصل ${season} · ${fa(Math.round(days))} روز تا پایان سال</div></div>
 <button class="btn w" style="margin-bottom:${ld('hmonAt',0)?4:12}px" onclick="calUpdate()" ${BUSY?'disabled':''}>${BUSY?LL('در حال دریافت…','Updating…'):LL('بروزرسانی تقویم (آنلاین)','Update calendar (online)')}</button>${ld('hmonAt',0)?`<div style="text-align:center;font-size:12px;opacity:.6;margin-bottom:12px">${LL('آخرین بروزرسانی','Last update')}: ${new Date(ld('hmonAt',0)).toLocaleDateString(S.ui=='fa'?'fa-IR':'en-GB')}</div>`:''}
 <div class="card" style="padding:8px">${grid(C[0],C[1],C[2],null,true)}<button class="chip" style="margin-top:6px" onclick="calToday()">امروز</button></div>
 <div class="card" dir="rtl">${sel.list.length?sel.list.map(v=>row(C[2],v)).join(''):`<div class="ev">${fa(C[2])} ${MN[C[1]-1]}: مناسبتی ثبت نشده</div>`}</div>
 <h3 class="s">مناسبت‌های ${MN[C[1]-1]}</h3><div class="card" dir="rtl">${month.map(([d,v])=>row(d,v)).join('')||'—'}</div>`+(hij(jDate(C[0],C[1],1))?'':'<div class="card">تعطیلات قمری برای این سال در دسترس نیست.</div>')};
const t_=k=>t(k);
AFTER.cal=()=>{clearInterval(timer);timer=setInterval(()=>{const e=$('#cclock');if(!e)return clearInterval(timer);e.textContent=fa(new Date().toTimeString().slice(0,8))},1000)};
const W=!!A.calData;
HP.cal={title:{fa:'تقویم',en:'Calendar'},fa:'• روزهای قرمز تعطیل رسمی‌اند.<br>• روی هر روز بزنید تا مناسبت آن را ببینید.<br>• › و ‹ ماه و » و « سال را عوض می‌کنند.<br>• تاریخ‌های قمری ممکن است با رؤیت هلال یک روز جابه‌جا شوند.<br>• با دکمه‌ی «بروزرسانی تقویم» و اتصال اینترنت می‌توانید تقویم را آپدیت کنید.'+(W?'<br>• شما می‌توانید ویجت تقویم را به صفحه‌ی اصلی گوشی خود اضافه کنید تا راحت‌تر در دسترستان باشد.':''),en:'• Red days are official holidays.<br>• Tap a day to see its events.<br>• › ‹ change the month, » « the year.<br>• Lunar dates can move by a day with the moon sighting.<br>• Use “Update calendar” while online to correct them.'+(W?'<br>• You can add the calendar widget to your home screen.':'')};
/* tile next to the compass */
if(!DEF.includes('cal')){DEF.splice(DEF.indexOf('compass')+1,0,'cal');TL.cal=['notes','#e8456b','تعطیلات · مناسبت‌ها',"go('cal')"]}
const ha=AFTER.home;AFTER.home=a=>{ha&&ha(a);const i=document.querySelector('.tile[data-id=cal] .ic');if(i)i.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/></svg>'};
/* the Android widget gets its holidays from here */
function pushWidget(){if(!A.calData)return;const y=today()[0],o={};for(const Y of[y,y+1])for(let m=1;m<=12;m++)for(let d=1;d<=mlen(Y,m);d++){const e=events(Y,m,d);if(e.list.length)o[Y+'-'+z2(m)+'-'+z2(d)]=[e.list.some(v=>v[1])?1:0,e.list[0][0]]}A.calData(JSON.stringify(o))}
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
