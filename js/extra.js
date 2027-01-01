/* Extra modules: passenger counter, daily notes (Jalali), compass/qibla/prayer, flight alarm, backup */
Object.assign(T,{
 pax:{fa:'شمارش مسافر',en:'Passenger Count',ar:'عدّ الركاب'},alarm:{fa:'بیدار باش',en:'Wake-Up Alarm',ar:'Wake-Up Alarm'},notes:{fa:'یادداشت پرواز',en:'Flight Notes',ar:'Flight Notes'},sys:{fa:'سیستم',en:'System',ar:'System'},by:{fa:'طرح و اجرا: کاظم فرج‌الهی',en:'Design & Implementation: Kazem Farajollahi',ar:''},cr:{fa:'© کلیه حقوق محفوظ است.',en:'© All rights reserved.',ar:''},
 compass:{fa:'قبله‌نما',en:'Qibla Compass',ar:'البوصلة والقبلة'},acms1:{fa:'ACMS 1',en:'ACMS 1',ar:'ACMS 1'},acms2:{fa:'ACMS 2',en:'ACMS 2',ar:'ACMS 2'},
 adults:{fa:'بزرگسال',en:'Adults',ar:'بالغون'},infants:{fa:'نوزاد',en:'Infants',ar:'رضّع'},total:{fa:'جمع کل',en:'Total',ar:'المجموع'},
 pxh:{fa:'فقط با دکمه‌های ولوم شمارش می‌شود: ولوم بالا = بزرگسال، ولوم پایین = نوزاد. لمس صفحه شمارش نمی‌کند.',en:'Counts only with the volume keys: Volume Up = Adults, Volume Down = Infants. Touching the screen does not count.',ar:'يتم العدّ بأزرار الصوت فقط: رفع الصوت = بالغون، خفض الصوت = رضّع. اللمس لا يعدّ.'},
 undo:{fa:'برگشت',en:'Undo',ar:'تراجع'},reset:{fa:'صفر کردن',en:'Reset',ar:'تصفير'},sure:{fa:'مطمئن هستید؟',en:'Are you sure?',ar:'هل أنت متأكد؟'},
 today:{fa:'امروز',en:'Today',ar:'اليوم'},nf:{fa:'شماره پرواز',en:'Flight No.',ar:'رقم الرحلة'},nr:{fa:'مسیر',en:'Route',ar:'المسار'},ncp:{fa:'نام خلبان',en:'Captain',ar:'القبطان'},
 nps:{fa:'سرمهماندار',en:'Purser (SCCM)',ar:'رئيس الطاقم'},ncr:{fa:'سایر کرو',en:'Other crew',ar:'بقية الطاقم'},nt:{fa:'یادداشت',en:'Note',ar:'ملاحظة'},save:{fa:'ذخیره',en:'Save',ar:'حفظ'},
 del:{fa:'حذف',en:'Delete',ar:'حذف'},days:{fa:'روزهای دارای یادداشت',en:'Days with notes',ar:'أيام فيها ملاحظات'},nonote:{fa:'برای این روز یادداشتی نیست.',en:'No notes for this day.',ar:'لا توجد ملاحظات لهذا اليوم.'},
 city:{fa:'شهر (برای قبله و اوقات شرعی)',en:'City (for qibla & prayer times)',ar:'المدينة (للقبلة والصلاة)'},loc:{fa:'موقعیت من',en:'My location',ar:'موقعي'},
 fajr:{fa:'اذان صبح',en:'Fajr',ar:'الفجر'},sunrise:{fa:'طلوع آفتاب',en:'Sunrise',ar:'الشروق'},dhuhr:{fa:'اذان ظهر',en:'Dhuhr',ar:'الظهر'},sunset:{fa:'غروب آفتاب',en:'Sunset',ar:'الغروب'},maghrib:{fa:'اذان مغرب',en:'Maghrib',ar:'المغرب'},midnight:{fa:'نیمه‌شب شرعی',en:'Midnight',ar:'منتصف الليل'},
 qb:{fa:'جهت قبله',en:'Qibla',ar:'القبلة'},at:{fa:'ساعت بیدارباش',en:'Wake-up time',ar:'وقت المنبه'},setfa:{fa:'تنظیم آلارم پرواز',en:'Set flight alarms',ar:'ضبط منبهات الرحلة'},cancel:{fa:'لغو آلارم‌ها',en:'Cancel alarms',ar:'إلغاء المنبهات'},
 aph:{fa:'سه آلارم تنظیم می‌شود: ساعت انتخابی، +۵ و +۱۰ دقیقه. با تنظیم بعدی، آلارم‌های قبلی جایگزین می‌شوند.',en:'Three alarms are set: chosen time, +5 and +10 min. Setting again replaces the previous ones.',ar:'يتم ضبط ثلاثة منبهات: الوقت المختار و+5 و+10 دقائق. الضبط التالي يستبدل السابق.'},
 acur:{fa:'آلارم فعلی',en:'Current alarms',ar:'المنبهات الحالية'},none:{fa:'تنظیم نشده',en:'Not set',ar:'غير مضبوط'},
 home:{fa:'خوش آمدید',en:'Welcome aboard',ar:'مرحباً بك'},hs:{fa:'صفحه اصلی (نمایش و ترتیب)',en:'Home screen (show & order)',ar:'الشاشة الرئيسية (إظهار وترتيب)'},
 bk:{fa:'پشتیبان‌گیری و بازیابی',en:'Backup & restore',ar:'النسخ الاحتياطي والاستعادة'},exp:{fa:'ذخیره / ارسال بکاپ',en:'Save / share backup',ar:'حفظ / مشاركة نسخة'},imp:{fa:'بازیابی از فایل',en:'Restore from file',ar:'استعادة من ملف'},
 bkh:{fa:'بکاپ خودکار: اگر پشتیبان‌گیری گوگل گوشی روشن باشد (تنظیمات گوشی ← Google ← Backup)، تنظیمات و یادداشت‌ها و برنامه‌ی پرواز معمولاً روزی یک بار ذخیره می‌شوند (کتاب‌ها و رمزها نه). برای بازیابی، گوشی جدید را با همان حساب گوگل و همان بکاپ راه‌اندازی کنید. به آن تکیه نکنید و فایل بکاپ دستی را به Drive یا ایمیل بفرستید.',en:'Automatic backup: with Google backup on, settings, notes and your schedule are usually saved once a day (not books or passwords). Restore needs a new phone set up from that backup. Do not rely on it: also keep a manual backup file.',ar:'تلقائي: إذا كان نسخ جوجل الاحتياطي مفعّلاً في الهاتف تُحفظ بيانات التطبيق في حساب جوجل وتُستعاد على هاتف جديد. للنسخ اليدوي أرسل الملف إلى Drive أو البريد.'},
 off1:{fa:'قبل از شروع انانس، گوشی را آفلاین (حالت پرواز) کنید؟',en:'Before announcing, put the phone in offline (airplane) mode?',ar:'قبل البدء بالإعلان، هل تضع الهاتف في وضع عدم الاتصال (الطيران)؟'},
 off2:{fa:'اندروید به برنامه‌ها اجازه نمی‌دهد خودشان حالت پرواز را روشن کنند؛ با «تایید» صفحه تنظیمات حالت پرواز باز می‌شود.',en:'Android does not let apps switch airplane mode on by themselves; “Confirm” opens the airplane-mode settings.',ar:'لا يسمح أندرويد للتطبيقات بتفعيل وضع الطيران بنفسها؛ «تأكيد» يفتح إعدادات وضع الطيران.'},
 ok:{fa:'تایید',en:'Confirm',ar:'تأكيد'},skip:{fa:'فعلاً نه',en:'Not now',ar:'ليس الآن'},
 ver:{fa:'نسخه',en:'Version',ar:'الإصدار'},hid:{fa:'نمایش',en:'Show',ar:'إظهار'}
});
/* ---- Jalali ---- */
const dv=(a,b)=>Math.floor(a/b);
function g2j(gy,gm,gd){const g=[0,31,59,90,120,151,181,212,243,273,304,334];let jy=gy>1600?979:0;gy-=gy>1600?1600:621;const g2=gm>2?gy+1:gy;
 let d=365*gy+dv(g2+3,4)-dv(g2+99,100)+dv(g2+399,400)-80+gd+g[gm-1];jy+=33*dv(d,12053);d%=12053;jy+=4*dv(d,1461);d%=1461;
 if(d>365){jy+=dv(d-1,365);d=(d-1)%365}const jm=d<186?1+dv(d,31):7+dv(d-186,30),jd=1+(d<186?d%31:(d-186)%30);return[jy,jm,jd]}
function j2g(jy,jm,jd){jy+=1595;let d=-355668+365*jy+dv(jy,33)*8+dv((jy%33)+3,4)+jd+(jm<7?(jm-1)*31:(jm-7)*30+186);let gy=400*dv(d,146097);d%=146097;
 if(d>36524){gy+=100*dv(--d,36524);d%=36524;if(d>=365)d++}gy+=4*dv(d,1461);d%=1461;if(d>365){gy+=dv(d-1,365);d=(d-1)%365}let gd=d+1;
 const s=[0,31,((gy%4==0&&gy%100!=0)||gy%400==0)?29:28,31,30,31,30,31,31,30,31,30,31];let gm;for(gm=1;gm<13&&gd>s[gm];gm++)gd-=s[gm];return[gy,gm,gd]}
const JM=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const p2=n=>String(n).padStart(2,'0'),jstr=a=>a[0]+'-'+p2(a[1])+'-'+p2(a[2]);
const todayJ=()=>{const d=new Date();return g2j(d.getFullYear(),d.getMonth()+1,d.getDate())};
const jdim=(y,m)=>m<=6?31:m<=11?30:(g2j(...j2g(y,12,30)).join()==[y,12,30].join()?30:29);
const shiftJ=(a,n)=>{const g=j2g(...a),d=new Date(g[0],g[1]-1,g[2]+n);return g2j(d.getFullYear(),d.getMonth()+1,d.getDate())};
/* ---- Passenger counter (volume keys only) ---- */
let PX=ld('pax',{a:0,i:0,h:[]});
PAGES.pax=function(){
 return hdr(t('pax'))+`<div class="card" style="text-align:center"><small style="color:var(--mt)">${t('total')}</small><div id="pxt" style="font-size:110px;font-weight:800;line-height:1.05">${PX.a+PX.i}</div></div>
 <div class="kv"><div style="text-align:center"><small>${t('adults')} · Vol ▲</small><b id="pxa" style="font-size:54px;color:#19c37d">${PX.a}</b></div><div style="text-align:center"><small>${t('infants')} · Vol ▼</small><b id="pxi" style="font-size:54px;color:#f5a524">${PX.i}</b></div></div>
 <p style="color:var(--mt);font-size:13px;line-height:1.9;margin:14px 4px">${t('pxh')}</p>
 <div class="row"><button class="btn g" onclick="paxUndo()">${t('undo')}</button><button class="btn g" onclick="if(confirm(t('sure'))){PX={a:0,i:0,h:[]};sv('pax',PX);render()}">${t('reset')}</button></div>`;
};
function paxShow(){const e=$('#pxt');if(e){$('#pxt').textContent=PX.a+PX.i;$('#pxa').textContent=PX.a;$('#pxi').textContent=PX.i}}
window.paxKey=function(k){if(stack[stack.length-1]!='pax')return;if(k=='a')PX.a++;else PX.i++;PX.h.push(k);sv('pax',PX);paxShow()};
window.paxUndo=function(){const k=PX.h.pop();if(!k)return;k=='a'?PX.a--:PX.i--;sv('pax',PX);paxShow()};
/* ---- Daily notes ---- */
let ND=null,NE=null,NDR={},NK=null;
const NOTES=()=>ld('notes',[]);
PAGES.notes=function(){
 ND=ND||todayJ();const all=NOTES(),day=jstr(ND),list=all.filter(n=>n.d==day).sort((a,b)=>b.ts-a.ts);
 const cnt={};all.forEach(n=>cnt[n.d]=(cnt[n.d]||0)+1);const days=Object.keys(cnt).sort().reverse().slice(0,40);
 const sel=(id,from,to,v,lab)=>`<select id="${id}" onchange="njump()" style="width:auto;padding:10px">${Array.from({length:to-from+1},(_,i)=>from+i).map(x=>`<option value="${x}" ${x==v?'selected':''}>${lab?lab(x):x}</option>`).join('')}</select>`;
 if(NK!==day){NK=day;NDR={};NE=list.length?list[0].id:null}
 const e=NE?all.find(n=>n.id==NE):null,f=S.flight||{},v=e||{fn:'',route:'',cpt:'',pur:'',crew:'',txt:''};
 const inp=(k,l,val)=>`<div style="margin-bottom:8px"><label>${t(l)}</label><input id="n_${k}" value="${esc(NDR[k]!==undefined?NDR[k]:(val||''))}" oninput="NDR['${k}']=this.value"></div>`;
 return hdr(t('notes'))+`<div class="card"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><button class="chip" onclick="nstep(-1)">‹</button>
 <div class="row" style="flex-wrap:nowrap;direction:rtl;gap:4px">${sel('ny',1400,1420,ND[0])}${sel('nm',1,12,ND[1],x=>JM[x-1])}${sel('nd',1,jdim(ND[0],ND[1]),Math.min(ND[2],jdim(ND[0],ND[1])))}</div><button class="chip" onclick="nstep(1)">›</button></div>
 <div class="row" style="margin-top:10px"><button class="chip" onclick="ND=todayJ();render()">${t('today')}</button></div></div>
 ${days.length?`<details class="fold"><summary>${t('days')} (${days.length})</summary><div class="row" style="max-height:190px;overflow-y:auto">${days.map(d=>`<button class="chip ${d==day?'on':''}" style="direction:ltr" onclick="ND='${d}'.split('-').map(Number);render()">${d.slice(5)} · ${cnt[d]}</button>`).join('')}</div></details>`:''}
 <div class="card">${inp('fn','nf',v.fn)}${inp('route','nr',v.route)}${inp('cpt','ncp',v.cpt)}${inp('pur','nps',v.pur)}${inp('crew','ncr',v.crew)}
 <label>${t('nt')}</label><textarea id="n_txt" rows="5" oninput="NDR.txt=this.value">${esc(NDR.txt!==undefined?NDR.txt:(v.txt||''))}</textarea><div style="height:10px"></div><button class="btn w" onclick="nsave()">${t('save')}</button>${e?`<div class="row" style="margin-top:8px;justify-content:center"><button class="chip" style="color:#ff5d73" onclick="ndel(${e.id})">${t('del')}</button></div>`:''}</div>
 ${list.filter(n=>n.id!=NE).map(n=>`<div class="card" onclick="NE=${n.id};NDR={};render()"><div class="row" style="justify-content:space-between"><b style="direction:ltr">${esc(n.fn||'—')} · ${esc(n.route||'')}</b><span onclick="event.stopPropagation();ndel(${n.id})" style="color:#ff5d73;font-size:13px">${t('del')}</span></div>
 <div style="color:var(--mt);font-size:12px;margin:4px 0">${esc(n.cpt)} ${n.pur?'· '+esc(n.pur):''} ${n.crew?'· '+esc(n.crew):''}</div><div style="white-space:pre-wrap;line-height:1.9">${esc(n.txt)}</div></div>`).join('')||(list.length?'':`<p style="color:var(--mt)">${t('nonote')}</p>`)}`;
};
window.njump=function(){const y=+$('#ny').value,m=+$('#nm').value;ND=[y,m,Math.min(+$('#nd').value,jdim(y,m))];render()};
window.nstep=n=>{ND=shiftJ(ND,n);NE=null;NDR={};render()};
window.nsave=function(){const a=NOTES(),g=k=>$('#n_'+k).value.trim();const o={d:jstr(ND),fn:g('fn'),route:g('route'),cpt:g('cpt'),pur:g('pur'),crew:g('crew'),txt:g('txt'),ts:Date.now()};
 if(!o.txt&&!o.fn)return;const i=a.findIndex(n=>n.id==NE);if(i>=0){o.id=NE;o.ts=a[i].ts;a[i]=o}else{o.id=Date.now();a.push(o)}sv('notes',a);NE=o.id;NDR={};render();const b=document.querySelector('[onclick="nsave()"]');if(b){const x=b.textContent;b.textContent=x+' ✓';setTimeout(()=>b.textContent=x,1500)}};
window.ndel=function(id){if(confirm(t('sure'))){sv('notes',NOTES().filter(n=>n.id!=id));NE=null;NK=null;NDR={};render()}};
/* ---- Compass / Qibla / Prayer times ---- */
const KAABA=[0,0,0,0,0,21.4225,39.8262];
let CITIES=null,HD=0;
function cities(){if(CITIES)return CITIES;const m={};AP.forEach(a=>{const n=a[3]||a[2],k=n+a[4];if(!m[k])m[k]=[n,a[5],a[6],a[4]]});return CITIES=Object.values(m)}
if(!S.city)S.city={n:'Tehran',lat:35.6892,lon:51.389};
const qibla=c=>Math.round(bearing([0,0,0,0,0,c.lat,c.lon],KAABA));
function prayer(lat,lon,tzh,date){
 const r=Math.PI/180,sin=x=>Math.sin(x*r),cos=x=>Math.cos(x*r),tan=x=>Math.tan(x*r),as=x=>Math.asin(x)/r,ac=x=>Math.acos(x)/r,at2=(y,x)=>Math.atan2(y,x)/r;
 const fa=a=>(a=(a%360),a<0?a+360:a),fh=a=>(a=(a%24),a<0?a+24:a);
 let Y=date.getFullYear(),M=date.getMonth()+1,D=date.getDate();if(M<=2){Y--;M+=12}const A_=Math.floor(Y/100),B=2-A_+Math.floor(A_/4);
 const jd0=Math.floor(365.25*(Y+4716))+Math.floor(30.6001*(M+1))+D+B-1524.5-lon/360;
 const sp=j=>{const d=j-2451545,g=fa(357.529+0.98560028*d),q=fa(280.459+0.98564736*d),L=fa(q+1.915*sin(g)+0.020*sin(2*g)),e=23.439-0.00000036*d,RA=at2(cos(e)*sin(L),cos(L))/15;return{dec:as(sin(e)*sin(L)),eq:q/15-fh(RA)}};
 const mid=t=>fh(12-sp(jd0+t).eq),sat=(ang,t,ccw)=>{const dec=sp(jd0+t).dec,v=(-sin(ang)-sin(dec)*sin(lat))/(cos(dec)*cos(lat));if(Math.abs(v)>1)return NaN;return mid(t)+(ccw?-1:1)*ac(v)/15};
 const asr=t=>{const dec=sp(jd0+t).dec,ang=-Math.atan(1/(1+tan(Math.abs(lat-dec))))/r;return sat(ang,t,false)};
 let T={fajr:5,sunrise:6,dhuhr:12,asr:13,sunset:18,maghrib:18,isha:18};
 for(let i=0;i<2;i++){const p=k=>T[k]/24;T={fajr:sat(17.7,p('fajr'),true),sunrise:sat(0.833,p('sunrise'),true),dhuhr:mid(p('dhuhr')),asr:asr(p('asr')),sunset:sat(0.833,p('sunset'),false),maghrib:sat(4.5,p('maghrib'),false),isha:sat(14,p('isha'),false)}}
 const adj=tzh-lon/15;Object.keys(T).forEach(k=>T[k]+=adj);T.midnight=T.sunset+((T.fajr+24)-T.sunset)/2;
 return T}
const hm=h=>{if(!isFinite(h))return'--:--';h=fh0(h);const H=Math.floor(h),m=Math.round((h-H)*60);return p2((m==60?H+1:H)%24)+':'+p2(m%60)};
const fh0=a=>(a=a%24,a<0?a+24:a);
function CompassCard(){
 const c=S.city,q=qibla(c);let tz='UTC',off=0;try{tz=tzlookup(c.lat,c.lon);off=offMin(tz,new Date())/60}catch(e){}
 const P=prayer(c.lat,c.lon,off,new Date());
 let ticks='';for(let a=0;a<360;a+=15)ticks+=`<line x1="100" y1="10" x2="100" y2="${a%90?17:23}" stroke="${a%90?'rgba(255,255,255,.55)':'#fff'}" stroke-width="${a%90?1:2.4}" stroke-linecap="round" transform="rotate(${a} 100 100)"/>`;
 return `<div class="card" style="padding:12px"><div style="display:flex;justify-content:center"><svg viewBox="0 0 200 200" style="width:100%;max-width:320px;height:auto;display:block;margin:0 auto;filter:drop-shadow(0 8px 18px rgba(20,60,160,.35))"><defs><radialGradient id="cg" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#2a5fd0"/><stop offset=".72" stop-color="#12306f"/><stop offset="1" stop-color="#0a1a42"/></radialGradient><linearGradient id="cr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19c3d6"/><stop offset="1" stop-color="#f5a524"/></linearGradient></defs>
 <circle cx="100" cy="100" r="98" fill="url(#cr)"/><circle cx="100" cy="100" r="93" fill="url(#cg)"/><circle cx="100" cy="100" r="64" fill="none" stroke="rgba(255,255,255,.14)"/><circle cx="100" cy="100" r="34" fill="none" stroke="rgba(255,255,255,.10)"/>
 <g id="dial">${ticks}<text x="100" y="45" fill="#ff7a8a" font-size="15" font-weight="800" text-anchor="middle">N</text><text x="160" y="105" fill="#cfe1ff" font-size="12" font-weight="700" text-anchor="middle">E</text><text x="100" y="170" fill="#cfe1ff" font-size="12" font-weight="700" text-anchor="middle">S</text><text x="40" y="105" fill="#cfe1ff" font-size="12" font-weight="700" text-anchor="middle">W</text>
 <polygon points="100,52 93,100 107,100" fill="#ff2d3d" stroke="#fff" stroke-width=".8" stroke-linejoin="round"/></g>
 <g id="ndl" transform="rotate(${q} 100 100)"><line x1="100" y1="100" x2="100" y2="26" stroke="#1fe07f" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="26" r="3" fill="#1fe07f"/><text x="100" y="17" font-size="12" text-anchor="middle">🕋</text></g>
 <circle cx="100" cy="100" r="7.5" fill="#fff" stroke="#0a1a42" stroke-width="3"/></svg></div>
 <div style="text-align:center;color:var(--mt);font-size:13px;margin:2px 0 8px">${t('qb')}: <b style="color:#ff5d73">${q}°</b> · ${c.n}</div>
 <div style="text-align:center;font-size:12px;color:var(--mt);margin-bottom:4px">🔴 ${S.ui=='fa'?'شمال':'North'} &nbsp;·&nbsp; 🟢 ${t('qb')}</div>
 <div style="margin:6px 0 10px;padding:9px 12px;border-radius:12px;background:rgba(245,165,36,.14);color:var(--tx);font-size:12px;line-height:1.8;text-align:center">🔄 ${S.ui=='fa'?'برای کالیبره شدن قطب‌نما، گوشی را چند بار در هوا به شکل عدد 8 انگلیسی بچرخانید.':'To calibrate the compass, move the phone in the air in a figure-8 pattern a few times.'}</div>
 <div class="row" style="flex-wrap:nowrap;margin-bottom:8px"><div style="position:relative;flex:1"><input id="cc" dir="ltr" placeholder="${t('city')}" oninput="csug(this.value)" style="padding:9px"><div id="cs"></div></div><button class="chip on" onclick="confirmCity()">✓ ${t('ok')}</button><button class="chip" onclick="askLoc()">📍 ${t('loc')}</button></div>
 <div class="pbanner">${S.ui=='fa'?'اوقات شرعی '+((IRC.find(x=>x[1]==c.n)||[])[0]||c.n):'Prayer times · '+c.n}</div>
 <div class="kv" style="grid-template-columns:1fr 1fr 1fr">${['fajr','sunrise','dhuhr','sunset','maghrib','midnight'].map(k=>`<div style="text-align:center"><small>${t(k)}</small><b style="direction:ltr;display:block">${hm(P[k])}</b></div>`).join('')}</div></div>`;
}
window.csug=function(v){v=v.trim().toLowerCase();const b=$('#cs');if(v.length<2){b.innerHTML='';return}
 const r=cities().filter(c=>c[0].toLowerCase().startsWith(v)).slice(0,6);window.CS_=r;
 b.innerHTML=r.length?`<div class="sug">${r.map((c,i)=>`<div onclick="pickCity(${i})">${c[0]} · ${c[3]}</div>`).join('')}</div>`:''};
window.pickCity=function(i){const c=CS_[i];S.city={n:c[0],lat:c[1],lon:c[2]};save();render()};
window.onLoc=function(lat,lon){let best=null,bd=1e9;cities().forEach(c=>{const d=gcd([0,0,0,0,0,lat,lon],[0,0,0,0,0,c[1],c[2]]);if(d<bd){bd=d;best=c}});
 S.city={n:(best?best[0]:'GPS'),lat:+lat.toFixed(4),lon:+lon.toFixed(4)};save();if(stack[stack.length-1]=='home')render()};
window.onLocErr=()=>alert('Location unavailable / permission denied');
window.onHeading=function(h){HD=h;const d=$('#dial'),n=$('#ndl');if(!d)return;d.setAttribute('transform',`rotate(${-h} 100 100)`);n.setAttribute('transform',`rotate(${qibla(S.city)-h} 100 100)`)};
/* ---- Flight alarm ---- */
PAGES.compass=function(){return hdr(t('compass'))+CompassCard()};
PAGES.alarm=function(){
 const cur=S.alarm?[0,5,10].map(k=>{const m=S.alarm.h*60+S.alarm.m+k;return p2(Math.floor(m/60)%24)+':'+p2(m%60)}).join('  ·  '):t('none');
 return hdr(t('alarm'))+`<div class="card"><label>${t('at')}</label><input id="at" type="time" value="${S.alarm?p2(S.alarm.h)+':'+p2(S.alarm.m):'05:30'}" style="font-size:34px;text-align:center;direction:ltr">
 <p style="color:var(--mt);font-size:13px;line-height:1.9">${t('aph')}</p><button class="btn w" onclick="setFA()">${t('setfa')}</button></div>
 <div class="card"><small style="color:var(--mt)">${t('acur')}</small><div style="font-size:24px;font-weight:700;direction:ltr;margin-top:6px">${cur}</div>${S.alarm?`<button class="btn g" style="margin-top:12px" onclick="cancelFA()">${t('cancel')}</button>`:''}</div>`;
};
window.setFA=function(){const v=$('#at').value;if(!v)return;const [h,m]=v.split(':').map(Number);S.alarm={h,m};save();A.setFlightAlarm?A.setFlightAlarm(h,m):0;render()};
window.cancelFA=function(){S.alarm=null;save();A.cancelFlightAlarm&&A.cancelFlightAlarm();render()};
/* ---- Backup ---- */
window.exportBackup=function(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}
 const j=JSON.stringify({app:'AsemanCabinCrew',v:'0.1',t:Date.now(),data:o});A.saveBackup&&A.saveBackup(j,'AsemanCabinCrew_backup_'+new Date().toISOString().slice(0,10)+'.json')};
window.importBackup=function(txt){try{const d=JSON.parse(txt);if(d.app!='AsemanCabinCrew')throw 0;if(!confirm(t('sure')))return;localStorage.clear();Object.entries(d.data).forEach(([k,v])=>localStorage.setItem(k,v));A.saveLib&&A.saveLib(d.data.lib||'[]');location.reload()}catch(e){alert('Invalid backup file')}};
/* ---- Offline (airplane mode) confirmation before announcing ---- */
let OFFASK=false;
window.askOffline=function(){if(OFFASK)return;OFFASK=true;
 const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:24px';
 d.innerHTML=`<div class="card" style="background:var(--bg2);max-width:380px"><b style="font-size:17px">${t('off1')}</b><p style="color:var(--mt);font-size:13px;line-height:1.9">${t('off2')}</p><div class="row"><button class="btn" style="flex:1" id="o_y">${t('ok')}</button><button class="btn g" style="flex:1" id="o_n">${t('skip')}</button></div></div>`;
 document.body.appendChild(d);$('#o_n').onclick=()=>d.remove();$('#o_y').onclick=()=>{d.remove();A.airplane&&A.airplane()}};

/* ---------- Passenger count vs. declared number ---------- */
window.paxPaint=function(){
 const box=document.getElementById('pxc'),msg=document.getElementById('pxmsg');if(!box||!msg)return;
 const want=+ld('paxexp',0),have=PX.a+PX.i,en=S.ui=='en',n=x=>en?x:String(x).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
 let c='',bg='',txt=en?'Enter the declared number to compare':'تعداد اعلام‌شده را وارد کنید تا مقایسه شود';
 if(want>0){
  if(have==want){c='#16a34a';bg='rgba(22,163,74,.16)';txt=en?'✅ Count matches':'✅ تعداد مطابقت دارد'}
  else if(have>want){c='#e11d48';bg='rgba(225,29,72,.16)';txt=en?`⚠️ ${have-want} more than declared`:`⚠️ ${n(have-want)} نفر بیشتر از اعلام‌شده`}
  else txt=en?`${want-have} remaining`:`${n(want-have)} نفر مانده`}
 box.style.borderColor=c;box.style.background=bg;box.style.borderWidth=c?'3px':'';
 document.getElementById('pxt').style.color=c;msg.style.color=c||'var(--mt)';msg.textContent=txt};
window.paxExpect=function(v){sv('paxexp',+v.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'').slice(0,3)||0);paxPaint()};
window.addEventListener('load',()=>{
 const page=PAGES.pax,show=window.paxShow;
 window.paxShow=function(){show();paxPaint()};
 PAGES.pax=function(){const en=S.ui=='en',v=+ld('paxexp',0)||'';
  const field=`<div class="card" style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><b style="flex:1">${en?'Declared passengers':'📋 تعداد اعلام‌شده'}</b><input inputmode="numeric" maxlength="3" value="${v}" placeholder="—" oninput="paxExpect(this.value)" onchange="this.blur()" style="width:92px;text-align:center;font-family:inherit;font-weight:800;font-size:28px;padding:6px;border-radius:14px;border:2px solid var(--bd);background:var(--bg2);color:var(--tx)"></div>`;
  setTimeout(paxPaint,0);
  return page().replace('<div class="card"',field+'<div id="pxc" class="card"').replace(/(id="pxt"[^>]*>[^<]*<\/div>)/,'$1<div id="pxmsg" style="font-weight:700;font-size:15px"></div>').replace("PX={a:0,i:0,h:[]};","PX={a:0,i:0,h:[]};sv('paxexp',0);")};

 /* ---------- Monthly backup reminder ---------- */
 const exp=window.exportBackup,DAY=864e5;
 window.exportBackup=function(){sv('bkAt',Date.now());return exp.apply(this,arguments)};
 if(!ld('bkAt',0))sv('bkAt',Date.now());
 setTimeout(function ask(){
  if(Date.now()-ld('bkAt',0)<30*DAY)return;
  if(document.getElementById('news'))return setTimeout(ask,3000);
  const en=S.ui=='en',d=document.createElement('div');d.dir=en?'ltr':'rtl';
  d.style.cssText='position:fixed;inset:0;z-index:75;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:14px';
  d.innerHTML=`<div style="background:var(--bg2);color:var(--tx);border:1px solid var(--bd);border-radius:20px;padding:18px;width:100%;max-width:420px;line-height:1.9"><b>${en?'💾 Time for your monthly backup':'💾 وقت پشتیبان‌گیری ماهانه است'}</b><div style="color:var(--mt);font-size:14px">${en?'Keep a copy of your notes and settings.':'از یادداشت‌ها و تنظیمات خود یک نسخه نگه دارید.'}</div><button class="btn w" style="width:100%;margin-top:10px">${en?'Back up now':'پشتیبان بگیر'}</button><button class="btn g" style="width:100%;margin-top:8px">${en?'Remind me in a week':'هفته‌ی بعد یادآوری کن'}</button></div>`;
  const b=d.querySelectorAll('button');
  b[0].onclick=()=>{d.remove();exportBackup()};b[1].onclick=()=>{sv('bkAt',Date.now()-23*DAY);d.remove()};
  document.body.appendChild(d)},5000);
});
