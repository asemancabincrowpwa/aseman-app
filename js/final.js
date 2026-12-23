/* final.js: flight-progress tile, help texts, clock-app alarms, offline city search, announcement editor/FTP import, COM/CCQRH upload */
const LL=(f,e)=>S.ui=='fa'?f:e;
Object.assign(T,{
 frestore:{fa:'بازگشت به پرکاربردهای اولیه',en:'Restore default frequent'},frestoreq:{fa:'لیست پرکاربردها به حالت اولیه برگردد؟',en:'Restore the default frequent list?'},fempty:{fa:'لیست خالی است. دکمه ↺ را بزنید تا پرکاربردهای اولیه برگردند.',en:'The list is empty. Tap ↺ to restore the default frequent announcements.'},
 alarm:{fa:'بیدار باش',en:'Wake-Up Alarm'},pax:{fa:'شمارش مسافر',en:'Passenger Count'},notes:{fa:'یادداشت پرواز',en:'Flight Notes'},
 compass:{fa:'قطب نما',en:'Compass'},acms1:{fa:'ACMS 1',en:'ACMS 1'},acms2:{fa:'ACMS 2',en:'ACMS 2'},portal:{fa:'پورتال',en:'Portal'},
 fdur:{fa:'مدت پرواز را وارد کنید',en:'Enter flight duration'},fstart:{fa:'شروع پرواز',en:'Start flight'},fstop:{fa:'پایان',en:'End'},
 frem:{fa:'باقی‌مانده',en:'Remaining'},ftot:{fa:'مدت پرواز',en:'Duration'},farr:{fa:'به مقصد رسیدیم ✓',en:'Arrived ✓'},
 aph:{fa:'آلارم‌ها در برنامه‌ی ساعت (Clock) خود گوشی ساخته می‌شوند تا حتی اگر این برنامه بسته شود یا خراب شود، زنگ بزنند. سه آلارم با نام «پرواز» تنظیم می‌شود: ساعت انتخابی، ۵ و ۱۰ دقیقه بعد. با تنظیم بعدی، آلارم‌های قبلی «پرواز» حذف و جایگزین می‌شوند.',en:'Alarms are created in the phone’s own Clock app so they still ring if this app is closed or fails. Three alarms named “پرواز” are set: the chosen time, +5 and +10 minutes. Setting again removes the previous “پرواز” alarms and replaces them.'},
 setfa:{fa:'تنظیم آلارم در ساعت گوشی',en:'Set alarms in Clock app'},cancel:{fa:'حذف آلارم‌های پرواز',en:'Remove flight alarms'},at:{fa:'ساعت بیدار شدن',en:'Wake-up time'},
 acur:{fa:'آخرین تنظیم',en:'Last set'},none:{fa:'تنظیم نشده',en:'Not set'},ok:{fa:'تایید',en:'Confirm'},
 city:{fa:'نام شهر',en:'City name'},cnf:{fa:'شهر پیدا نشد',en:'City not found'}
});
/* ---------- Flight progress tile (fixed under the banner) ---------- */
let FL=ld('fl',{dur:0,start:0});
const hms=ms=>{const s=Math.max(0,Math.round(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h+':'+String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const hm2=min=>Math.floor(min/60)+':'+String(min%60).padStart(2,'0');
window.FlightTile=function(){
 if(!(FL.start&&FL.dur))return `<div class="ftile"><div class="frow"><b>✈ ${t('fdur')}</b><div class="fi"><input id="fh" type="number" inputmode="numeric" min="0" max="20" placeholder="0" value="${FL.dur?Math.floor(FL.dur/60):''}"><span>${LL('ساعت','h')}</span><input id="fm" type="number" inputmode="numeric" min="0" max="59" placeholder="00" value="${FL.dur?FL.dur%60:''}"><span>${LL('دقیقه','min')}</span></div><button class="fb" onclick="flStart()">${t('fstart')}</button></div></div>`;
 return `<div class="ftile run"><svg viewBox="0 0 320 76" preserveAspectRatio="xMidYMid meet" style="width:100%;height:84px;display:block"><ellipse cx="60" cy="22" rx="26" ry="6" fill="#fff" opacity=".10"/><ellipse cx="250" cy="14" rx="30" ry="6" fill="#fff" opacity=".10"/><ellipse cx="170" cy="62" rx="22" ry="5" fill="#fff" opacity=".08"/>
 <path d="M24,62 Q160,-16 296,62" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 5"/><path id="fprog" d="M24,62 Q160,-16 296,62" pathLength="100" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 100"/>
 <circle cx="24" cy="62" r="5" fill="#19c37d" stroke="#fff" stroke-width="2"/><circle cx="296" cy="62" r="5" fill="#ff5d73" stroke="#fff" stroke-width="2"/>
 <g id="fplane"><path d="M11,0 L-1,-3.5 L-5,-11 L-8,-11 L-5,-2.5 L-10,-2.5 L-13,-6 L-16,-6 L-13,0 L-16,6 L-13,6 L-10,2.5 L-5,2.5 L-8,11 L-5,11 L-1,3.5 Z" fill="#fff" stroke="#0b2a6b" stroke-width=".8"/></g></svg>
 <div class="fx"><span id="frem"></span><span id="fper"></span><span id="ftot">${t('ftot')} ${hm2(FL.dur)}</span><button class="fs" onclick="flStop()">${t('fstop')}</button></div></div>`;
};
window.flStart=function(){const h=+($('#fh').value||0),m=+($('#fm').value||0),d=h*60+m;if(d<=0||d>1200)return;FL={dur:d,start:Date.now()};sv('fl',FL);render()};
window.flStop=function(){FL={dur:FL.dur,start:0};sv('fl',FL);render()};
function flTick(){
 const pl=$('#fplane');if(!pl||!FL.start)return;
 const tot=FL.dur*60000,el=Date.now()-FL.start,p=Math.max(0,Math.min(1,el/tot));
 const P0=[24,62],P1=[160,-16],P2=[296,62],u=1-p;
 const x=u*u*P0[0]+2*u*p*P1[0]+p*p*P2[0],y=u*u*P0[1]+2*u*p*P1[1]+p*p*P2[1];
 const dx=2*u*(P1[0]-P0[0])+2*p*(P2[0]-P1[0]),dy=2*u*(P1[1]-P0[1])+2*p*(P2[1]-P1[1]);
 pl.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(dy,dx)*180/Math.PI).toFixed(1)})`);
 $('#fprog').setAttribute('stroke-dasharray',(p*100).toFixed(1)+' 100');
 $('#frem').textContent=p>=1?t('farr'):t('frem')+' '+hms(tot-el);$('#fper').textContent=Math.round(p*100)+'%';
}
setInterval(flTick,1000);
AFTER.home=function(){flTick()};
/* ---------- Alarm via the phone's Clock app ---------- */
PAGES.alarm=function(){
 const cur=S.alarm?[0,5,10].map(k=>{const m=S.alarm.h*60+S.alarm.m+k;return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}).join('  ·  '):t('none');
 return hdr(t('alarm'))+`<div class="card"><label>${t('at')}</label><input id="at" type="time" value="${S.alarm?String(S.alarm.h).padStart(2,'0')+':'+String(S.alarm.m).padStart(2,'0'):'05:30'}" style="font-size:34px;text-align:center;direction:ltr">
 <p style="color:var(--mt);font-size:13px;line-height:1.9">${t('aph')}</p><button class="btn w" onclick="setFA()">${t('setfa')}</button></div>
 <div class="card"><small style="color:var(--mt)">${t('acur')}</small><div style="font-size:24px;font-weight:700;direction:ltr;margin-top:6px">${cur}</div><button class="btn g" style="margin-top:12px" onclick="cancelFA()">${t('cancel')}</button></div>`;
};
window.setFA=function(){const v=$('#at').value;if(!v)return;const [h,m]=v.split(':').map(Number);const had=!!S.alarm;S.alarm={h,m};save();if(A.setClockAlarms2)A.setClockAlarms2(h,m,'پرواز',had);else if(A.setClockAlarms)A.setClockAlarms(h,m,'پرواز');else alert('Android only');render()};
window.cancelFA=function(){A.dismissClockAlarms&&A.dismissClockAlarms('پرواز');S.alarm=null;save();render()};
/* ---------- Offline city search (compass) with confirm button ---------- */
const IRC=[['تهران','Tehran',35.69,51.39],['مشهد','Mashhad',36.30,59.60],['اصفهان','Isfahan',32.65,51.67],['شیراز','Shiraz',29.59,52.58],['تبریز','Tabriz',38.08,46.29],['کرج','Karaj',35.84,50.94],['اهواز','Ahvaz',31.32,48.67],['قم','Qom',34.64,50.88],['کرمانشاه','Kermanshah',34.31,47.07],['ارومیه','Urmia',37.55,45.07],['رشت','Rasht',37.28,49.58],['زاهدان','Zahedan',29.50,60.86],['کرمان','Kerman',30.28,57.08],['همدان','Hamadan',34.80,48.51],['یزد','Yazd',31.90,54.37],['اردبیل','Ardabil',38.25,48.30],['بندرعباس','Bandar Abbas',27.18,56.27],['اراک','Arak',34.09,49.69],['زنجان','Zanjan',36.68,48.50],['سنندج','Sanandaj',35.31,47.00],['قزوین','Qazvin',36.27,50.00],['خرم‌آباد','Khorramabad',33.49,48.35],['گرگان','Gorgan',36.84,54.43],['ساری','Sari',36.56,53.06],['بوشهر','Bushehr',28.92,50.84],['بجنورد','Bojnord',37.47,57.33],['بیرجند','Birjand',32.87,59.22],['ایلام','Ilam',33.64,46.42],['شهرکرد','Shahrekord',32.33,50.86],['یاسوج','Yasuj',30.67,51.59],['سمنان','Semnan',35.58,53.39],['کیش','Kish',26.54,53.98],['قشم','Qeshm',26.96,56.27],['چابهار','Chabahar',25.29,60.64],['آبادان','Abadan',30.34,48.30],['ماهشهر','Mahshahr',30.56,49.20],['دزفول','Dezful',32.38,48.40],['رفسنجان','Rafsanjan',30.41,55.99],['سیرجان','Sirjan',29.45,55.68],['نیشابور','Neyshabur',36.21,58.80],['سبزوار','Sabzevar',36.21,57.68],['بابل','Babol',36.55,52.68],['آمل','Amol',36.47,52.35],['مراغه','Maragheh',37.39,46.24],['خوی','Khoy',38.55,44.95],['مهاباد','Mahabad',36.76,45.72],['بم','Bam',29.11,58.36],['جیرفت','Jiroft',28.68,57.74],['لار','Lar',27.68,54.34],['رامسر','Ramsar',36.90,50.66],['بندر انزلی','Bandar Anzali',37.47,49.46],['مکه','Mecca',21.42,39.83],['مدینه','Medina',24.47,39.61],['دبی','Dubai',25.20,55.27],['دوحه','Doha',25.29,51.53],['استانبول','Istanbul',41.01,28.98],['نجف','Najaf',32.00,44.34],['کربلا','Karbala',32.62,44.02],['بغداد','Baghdad',33.31,44.36],['کابل','Kabul',34.53,69.17],['آنکارا','Ankara',39.93,32.86],['مسکو','Moscow',55.76,37.62],['باکو','Baku',40.41,49.87],['لندن','London',51.51,-0.13],['پاریس','Paris',48.86,2.35]];
let CTY=null,CS_=[],CSEL=null;
function cityDB(){if(CTY)return CTY;CTY=CITYTXT.split('\n').map(l=>{const a=l.split('\t');return[a[0],+a[1],+a[2],a[3],+a[4]||0]}).filter(c=>c[0]&&isFinite(c[1]));return CTY}
window.cities=cityDB;
function findCities(q){
 q=q.trim().toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک');if(q.length<2)return[];
 if(/[\u0600-\u06FF]/.test(q))return IRC.filter(c=>c[0].replace(/‌/g,'').includes(q.replace(/‌/g,''))).slice(0,8).map(c=>({n:c[1],lat:c[2],lon:c[3],label:c[0]+' · '+c[1]}));
 const out=[],seen={};
 IRC.forEach(c=>{if(c[1].toLowerCase().startsWith(q))out.push({n:c[1],lat:c[2],lon:c[3],label:c[1]+' · '+c[0]});seen[c[1].toLowerCase()]=1});
 const db=cityDB(),pre=[],inc=[];
 for(let i=0;i<db.length;i++){const c=db[i],n=c[0].toLowerCase();if(n.startsWith(q))pre.push(c);else if(q.length>=4&&n.includes(q)&&inc.length<40)inc.push(c)}
 pre.sort((a,b)=>b[4]-a[4]);inc.sort((a,b)=>b[4]-a[4]);
 [...pre,...inc].forEach(c=>{if(out.length<8&&!seen[c[0].toLowerCase()+c[3]]){seen[c[0].toLowerCase()+c[3]]=1;out.push({n:c[0],lat:c[1],lon:c[2],label:c[0]+' · '+c[3]})}});
 return out.slice(0,8);
}
window.csug=function(v){CSEL=null;const b=$('#cs');CS_=findCities(v);b.innerHTML=CS_.length?`<div class="sug">${CS_.map((c,i)=>`<div onclick="pickCity(${i})">${c.label}</div>`).join('')}</div>`:''};
window.pickCity=function(i){CSEL=CS_[i];$('#cc').value=CSEL.label;$('#cs').innerHTML=''};
window.confirmCity=function(){
 let c=CSEL;if(!c){const l=findCities($('#cc').value);c=l[0]}
 if(!c){alert(t('cnf'));return}
 S.city={n:c.n,lat:c.lat,lon:c.lon};save();CSEL=null;render();
};
window.onLoc=function(lat,lon){let best=null,bd=1e9;const db=cityDB();for(let i=0;i<db.length;i++){const c=db[i],dx=c[1]-lat,dy=(c[2]-lon)*Math.cos(lat*Math.PI/180),d=dx*dx+dy*dy;if(d<bd){bd=d;best=c}}
 S.city={n:best?best[0]:'GPS',lat:+lat.toFixed(4),lon:+lon.toFixed(4)};save();if(['home','compass'].includes(stack[stack.length-1]))render()};
/* ---------- Announcement editor / import / FTP ---------- */
const toEdit=h=>h.replace(/<b class="f">[^<]*<\/b>/g,'___').replace(/<i class="o">/g,'{{').replace(/<\/i>/g,'}}').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const fromEdit=s=>esc(s).replace(/\{\{/g,'<i class="o">').replace(/\}\}/g,'</i>').replace(/_{3,}/g,'<b class="f">______</b>');
const ANN0=JSON.parse(JSON.stringify(ANN));
(function(){const ov=ld('annData',null);if(Array.isArray(ov)&&ov.length&&ov[0].id&&ov[0].title)ANN.splice(0,ANN.length,...ov)})();
window.annCfg=function(){
 const m=S.annmeta;
 return `<h3 class="s">${LL('ویرایش و به‌روزرسانی انانس‌ها','Announcement editor & updates')}</h3><div class="card"><div style="font-size:13px;color:var(--mt);margin-bottom:10px">${m?LL('نسخه فعلی: بارگذاری‌شده','Current: custom set')+' · '+m.date+' · '+m.src:LL('نسخه فعلی: داخلی برنامه','Current: built-in')}</div>
 <div class="row" style="margin-bottom:12px"><button class="chip" onclick="annOpenEdit()">${LL('ویرایش انانس‌ها','Edit announcements')}</button><button class="chip" onclick="annExport()">${LL('خروجی فایل','Export file')}</button><button class="chip" onclick="A.pickText&&A.pickText('ann')">${LL('ورود از فایل','Import file')}</button></div>
 <label>${LL('آدرس FTP یا وب فایل انانس','FTP / web address of the announcement file')}</label><input id="annurl" dir="ltr" placeholder="ftp://user:pass@server/path/announcements.json" value="${esc(S.annurl||'')}" oninput="S.annurl=this.value;save()">
 <div class="row" style="margin-top:10px"><button class="btn" style="flex:1" onclick="annFetch()">${LL('بارگذاری از آدرس','Load from address')}</button><button class="btn g" onclick="annReset()">${LL('بازگشت به نسخه داخلی','Reset to built-in')}</button></div></div>`;
};
window.annOpenEdit=function(){if(confirm(LL('هشدار: ویرایش انانس‌ها ممکن است باعث مشکل در متن‌ها شود. فقط اپراتور مجاز این بخش را تغییر دهد. ادامه می‌دهید؟','Warning: editing announcements may break them. Only the authorised operator should change this section. Continue?')))go('annedit')};
PAGES.annedit=function(){
 const grp=['normal','emergency'].map(c=>`<h3 class="s">${t(c)}</h3>`+ANN.filter(x=>x.cat==c).map(x=>`<div class="li" onclick="annEd('${x.id}')"><span>${esc(x.title)}</span></div>`).join('')).join('');
 return hdr(LL('ویرایش انانس‌ها','Edit announcements'))+`<div class="card" style="font-size:12.5px;color:var(--mt);line-height:1.9">${LL('بعد از ویرایش، از تنظیمات «خروجی فایل» بگیرید و در FTP شرکت بگذارید.','After editing, use “Export file” in Settings and put the file on the company FTP.')}</div>`+grp;
};
let ED=null;
window.annEd=function(id){const x=ANN.find(a=>a.id==id);ED={id,title:x.title,fa:(x.fa||[]).map(toEdit),en:(x.en||[]).map(toEdit)};go('annedp')};
PAGES.annedp=function(){
 const blk=l=>ED[l].map((p,i)=>`<div style="display:flex;gap:6px;margin-bottom:8px"><textarea rows="3" dir="${l=='fa'?'rtl':'ltr'}" oninput="ED['${l}'][${i}]=this.value;agr(this)">${esc(p)}</textarea><button class="chip" onclick="ED['${l}'].splice(${i},1);render()">✕</button></div>`).join('')+`<button class="chip" onclick="ED['${l}'].push('');render()">＋</button>`;
 return hdr(LL('ویرایش','Edit'))+`<div class="card"><label>${LL('عنوان','Title')}</label><input value="${esc(ED.title)}" oninput="ED.title=this.value"></div>
 <div class="card" style="font-size:12px;color:var(--mt);line-height:1.9">${LL('جای خالی: ___ — جمله اختیاری (کم‌رنگ): {{متن}}','Blank: ___ — optional (faded) text: {{text}}')}</div>
 <h3 class="s">فارسی</h3>${blk('fa')}<h3 class="s">English</h3>${blk('en')}<button class="btn w" style="margin-top:14px" onclick="annSaveEd()">${t('save')}</button>`;
};
AFTER.annedp=function(){document.querySelectorAll('textarea').forEach(agr)};
window.agr=e=>{e.style.height='auto';e.style.height=Math.max(70,e.scrollHeight+2)+'px'};
window.annSaveEd=function(){const x=ANN.find(a=>a.id==ED.id);x.title=ED.title;x.fa=ED.fa.filter(s=>s.trim()).map(fromEdit);x.en=ED.en.filter(s=>s.trim()).map(fromEdit);
 sv('annData',ANN);S.annmeta={date:new Date().toISOString().slice(0,10),src:'edited'};save();alert(LL('ذخیره شد.','Saved.'));onBack()};
window.annExport=function(){const j=JSON.stringify({app:'AsemanAnnouncements',date:new Date().toISOString(),data:ANN});A.saveBackup&&A.saveBackup(j,'Announcements_'+new Date().toISOString().slice(0,10)+'.json')};
window.annImport=function(text,src){
 try{let d=JSON.parse(text);if(d&&d.app=='AsemanAnnouncements')d=d.data;
  if(!Array.isArray(d)||!d.length||!d.every(x=>x.id&&x.title&&Array.isArray(x.en)&&Array.isArray(x.fa)))throw 0;
  if(!confirm(LL('انانس‌های فعلی با این فایل جایگزین شود؟','Replace the current announcements with this file?')))return;
  ANN.splice(0,ANN.length,...d);sv('annData',d);S.fav=S.fav.filter(i=>d.some(x=>x.id==i));S.annmeta={date:new Date().toISOString().slice(0,10),src};save();alert(LL('انانس‌ها به‌روز شد.','Announcements updated.'));render();
 }catch(e){alert(LL('فایل معتبر نیست.','Invalid announcement file.'))}
};
window.annFetch=function(){const u=(S.annurl||'').trim();if(!u){alert(LL('آدرس را وارد کنید.','Enter the address.'));return}if(A.fetchUrl)A.fetchUrl(u,'ann');else alert('Android only')};
window.annReset=function(){if(confirm(LL('به انانس‌های داخلی برگردد؟','Return to the built-in announcements?'))){localStorage.removeItem('annData');S.annmeta=null;save();location.reload()}};
window.onPickedText=function(tag,text){if(tag=='ann')annImport(text,'file')};
window.onFetched=function(tag,ok,text){if(tag!='ann')return;if(ok)annImport(text,'FTP/web');else alert(LL('دریافت ناموفق بود: ','Download failed: ')+text)};
/* ---------- COM / CCQRH: upload a new PDF version ---------- */
const ORIG={com:window.COM,ccq:window.CCQ};
const DKIND={com:{n:'COM',v:'COM'},ccq:{n:'CCQRH',v:'CCQ'}};
const ljs=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
window.docsCfg=function(){
 S.docs=S.docs||{};
 return `<h3 class="s">${LL('به‌روزرسانی COM / CCQRH','Update COM / CCQRH')}</h3>`+['com','ccq'].map(k=>{const d=S.docs[k];
  return `<div class="card"><b>${DKIND[k].n}</b><div style="font-size:12.5px;color:var(--mt);margin:6px 0 10px;line-height:1.8">${d?LL('بارگذاری‌شده','Uploaded')+': '+esc(d.name)+' · '+d.date+' · '+d.pages+' '+LL('صفحه','pages')+' · '+(d.idx?LL('جستجو فعال','search on'):LL('جستجوی داخلی غیرفعال','in-app search off')):LL('نسخه داخلی برنامه','Built-in version')}</div>
  <div class="row"><button class="chip on" onclick="A.pickPdf&&A.pickPdf('${k}')">${LL('بارگذاری نسخه جدید (PDF)','Upload new version (PDF)')}</button>${d?`<button class="chip" onclick="docRevert('${k}')">${LL('بازگشت به نسخه داخلی','Back to built-in')}</button>`:''}</div></div>`}).join('');
};
window.docRevert=function(k){if(!confirm(LL('به نسخه داخلی برگردد؟','Go back to the built-in version?')))return;A.removeDoc&&A.removeDoc(k);delete S.docs[k];save();window[DKIND[k].v]=ORIG[k];DLOW[k]=null;render()};
window.docPicked=async function(k,name,size){
 if(!confirm(LL('فایل «'+name+'» جایگزین '+DKIND[k].n+' شود؟','Replace '+DKIND[k].n+' with “'+name+'”?')))return A.discardDoc&&A.discardDoc(k);
 const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.65);display:grid;place-items:center;padding:24px';
 ov.innerHTML=`<div class="card" style="background:var(--bg2);max-width:340px;text-align:center"><b>${LL('در حال آماده‌سازی جستجو…','Preparing search index…')}</b><div id="idp" style="margin:12px 0;font-size:22px;direction:ltr">0%</div><small style="color:var(--mt)">${LL('چند دقیقه صبر کنید و برنامه را نبندید.','This can take a few minutes. Keep the app open.')}</small></div>`;
 document.body.appendChild(ov);let pages=null,empty=0;
 try{
  await ljs('js/pdf.min.js');await ljs('js/pdf.worker.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc='js/pdf.worker.min.js';
  const doc=await pdfjsLib.getDocument({data:await A.docBuf(k),disableRange:true,disableStream:true,disableAutoFetch:true,isEvalSupported:false}).promise;
  pages=[];
  for(let i=1;i<=doc.numPages;i++){
   const pg=await doc.getPage(i),tc=await pg.getTextContent();let s='',y=null;
   for(const it of tc.items){const yy=it.transform[5];if(y!==null&&Math.abs(yy-y)>2)s+='\n';else if(s&&!/\s$/.test(s)&&it.str)s+=' ';s+=it.str;y=yy;if(it.hasEOL){s+='\n';y=null}}
   s=s.split('\n').map(l=>l.replace(/\s{3,}/g,'  ').trim()).filter(l=>l&&!/^(Chapter:|Page:|Issue:|Rev:|Date:|Iran ASEMAN Airlines|UNCONTROLLED)/.test(l)).join('\n');
   if(s.length<40)empty++;pages.push(s);pg.cleanup();
   if(i%5==0){$('#idp').textContent=Math.round(i*100/doc.numPages)+'%';await new Promise(r=>setTimeout(r,0))}
  }
  doc.destroy();
 }catch(e){pages=null}
 ov.remove();
 const idx=!!(pages&&pages.length&&empty<pages.length*0.9);
 A.commitDoc&&A.commitDoc(k,idx?JSON.stringify(pages):'');
 S.docs=S.docs||{};S.docs[k]={name,label:docLabel(name),date:new Date().toISOString().slice(0,10),pages:pages?pages.length:0,idx};save();
 window[DKIND[k].v]=idx?pages:[];DLOW[k]=null;
 alert(idx?LL('انجام شد. نسخه جدید و جستجو آماده است.','Done. The new version and its search are ready.')+(empty?LL(' ('+empty+' صفحه بدون متن قابل جستجو)',' ('+empty+' pages without searchable text)'):''):LL('PDF جایگزین شد، اما جستجوی داخلی برای این نسخه ممکن نشد؛ از جستجوی برنامه‌ی PDF استفاده کنید.','The PDF was replaced, but in-app search is not available for this version; use your PDF app’s search.'));
 render();
};
(function(){S.docs=S.docs||{};['com','ccq'].forEach(async k=>{const d=S.docs[k];if(!d)return;
 if(!d.idx){window[DKIND[k].v]=[];return}
 try{window[DKIND[k].v]=await A.docIndex(k);DLOW[k]=null}catch(e){window[DKIND[k].v]=[];d.idx=false}})})();
const _dr=window.docRes;
window.docRes=function(k){const d=S.docs&&S.docs[k];if(d&&!d.idx){const b=$('#dres');if(b)b.innerHTML=`<p style="color:var(--mt);line-height:1.9">${LL('جستجوی داخلی برای نسخه بارگذاری‌شده فعال نیست؛ PDF را باز کنید و از جستجوی برنامه‌ی PDF استفاده کنید.','In-app search is off for the uploaded version; open the PDF and use your PDF app’s search.')}</p>`;return}_dr(k)};
/* ---------- Help texts (one entry per page; shown from the “?” button and in Settings) ---------- */
const H=(ft,et,f,e)=>({title:{fa:ft,en:et},fa:f,en:e});
Object.assign(HP,{
 home:H('صفحه اول','Home',
 'بالای صفحه بنر برنامه و زیر آن کاشی «پرواز» ثابت هستند و بقیه کاشی‌ها اسکرول می‌شوند. دکمه ≡ تنظیمات را باز می‌کند و ؟ راهنمای هر صفحه را نشان می‌دهد.<br><br><b>کاشی مدت پرواز:</b> قبل از پرواز مدت را (ساعت و دقیقه) وارد کنید و «شروع پرواز» را بزنید. هواپیما از مبدا به سمت مقصد حرکت می‌کند و زمان باقی‌مانده و مدت پرواز زیر آن نمایش داده می‌شود. «پایان» آن را متوقف می‌کند.<br><br><b>ترتیب کاشی‌ها:</b> انانس، هواشناسی، بیدار باش، شمارش مسافر، یادداشت پرواز، گزارش‌نویسی، CCQRH، COM، ACMS 1، ACMS 2، قطب‌نما، پورتال.',
 'The banner and the flight tile under it stay fixed; the other tiles scroll. ≡ opens Settings and ? shows help for the current page.<br><br><b>Flight tile:</b> before the flight enter the duration (hours and minutes) and tap “Start flight”. A plane flies from origin to destination while remaining time and total duration are shown below it. “End” stops it.<br><br><b>Tile order:</b> Announcement, Weather, Wake-Up Alarm, Passenger Count, Flight Notes, Reporting, CCQRH, COM, ACMS 1, ACMS 2, Compass, Portal.'),
 ann:H('انانس','Announcements',
 'نوع انانس (پرکاربرد / عادی / اضطراری) را انتخاب کنید و با عنوان جستجو کنید. ستاره در لیست، انانس را به پرکاربردها اضافه یا حذف می‌کند؛ اگر لیست به‌هم ریخت، دکمه‌ی ↺ بالای بخش پرکاربرد آن را به حالت اولیه برمی‌گرداند. داخل هر انانس همیشه اول متن فارسی و بعد انگلیسی نمایش داده می‌شود. روی ______ بزنید و مقدار (شماره پرواز، شهر، ساعت و…) را بنویسید. جمله‌های کم‌رنگ اختیاری هستند. با A− و A+ اندازه متن را تغییر دهید؛ اندازه برای دفعات بعد حفظ می‌شود. قبل از ورود به انانس، برنامه تایید حالت پرواز گوشی را می‌گیرد.',
 'Pick a type (Frequent / Normal / Emergency) and search by title. The star in the list adds or removes an announcement from Frequent; if the list gets mixed up, the ↺ button on top of the Frequent tab restores the default list. Each announcement always shows Persian first, then English. Tap ______ to type the value (flight number, city, time…). Faded sentences are optional. A− / A+ change the text size and the size is remembered. Before opening announcements the app asks you to confirm airplane mode.'),
 wx:H('هواشناسی و مسیر','Weather & Route',
 'روی زمین و با اینترنت مبدا و مقصد (کد IATA یا شهر) را بنویسید و «دریافت اطلاعات» را بزنید. نقشه مسیر همیشه نمایش داده می‌شود؛ با دکمه‌های زیر نقشه می‌توانید لایه‌های رنگی را روشن کنید: رادار بارش، ابر (ماهواره)، SIGMET/تلاطم و نقشه خیابانی (این‌ها فقط با اینترنت کار می‌کنند).<br><br>اطلاعات دریافت‌شده در برنامه ذخیره می‌ماند و در طول پرواز (بدون اینترنت) هم باز می‌شود؛ زمان ذخیره بالای آن نوشته شده است. «به‌روزرسانی» دوباره از اینترنت می‌گیرد.<br><br><b>شاخص‌های مسیر:</b> نقطه‌های سبز/نارنجی/قرمز راهنمای تقریبی هستند، نه پیش‌بینی رسمی: ناپایداری (CAPE ≥ ۱۰۰۰ نارنجی، ≥ ۲۵۰۰ قرمز)، باد ۲۵۰hPa (≥ ۱۰۰kt نارنجی، ≥ ۱۴۰ قرمز)، تندباد (≥ ۳۰kt نارنجی، ≥ ۴۵ قرمز). اطلاعات رسمی تلاطم را از کابین خلبان بگیرید.<br><br>واحدها (دما، باد، مسافت، ارتفاع) از تنظیمات تغییر می‌کنند.',
 'On the ground with internet, enter origin and destination (IATA code or city) and tap “Fetch briefing”. The route map always shows; the buttons under it switch on colour layers: rain radar, clouds (satellite), SIGMET/turbulence and street map (these need internet).<br><br>Fetched data stays saved in the app and opens in flight without internet; the save time is shown on top. “Refresh” fetches again.<br><br><b>Along-route indicators:</b> green/orange/red dots are a rough guide, not an official forecast: instability (CAPE ≥ 1000 orange, ≥ 2500 red), 250 hPa wind (≥ 100 kt orange, ≥ 140 red), gusts (≥ 30 kt orange, ≥ 45 red). Ask the flight deck for official turbulence information.<br><br>Units (temperature, wind, distance, altitude) are set in Settings.'),
 rep:H('گزارش‌نویسی','Reporting',
 'فرم را انتخاب کنید (Cabin Report، CSR، Human Factors، Medical، Fatigue) و پر کنید؛ پیش‌نویس خودکار ذخیره می‌شود. فیلدهای متنی با طولانی شدن بزرگ می‌شوند و در چاپ، صفحه‌های دوم و سوم هم چاپ می‌شوند. «چاپ / PDF» پنجره‌ی چاپ اندروید را باز می‌کند و «ایمیل» برنامه‌ی ایمیل را با فرم پیوست باز می‌کند (آدرس ایمیل را در تنظیمات وارد کنید). نام و شماره پرسنلی از تنظیمات پر می‌شود.',
 'Choose a form (Cabin Report, CSR, Human Factors, Medical, Fatigue) and fill it in; the draft saves automatically. Text fields grow as you type and long text prints on extra pages. “Print / PDF” opens Android printing and “Email” opens your mail app with the form attached (set your address in Settings). Name and employee number are pre-filled from Settings.'),
 docs:H('COM و CCQRH','COM & CCQRH',
 'کلمه را بنویسید تا در کل متن به‌صورت آفلاین جستجو شود. روی نتیجه بزنید تا متن همان صفحه باز شود. دکمه‌ی «باز کردن PDF» فایل اصلی را با برنامه‌ی PDF گوشی باز می‌کند، بدون تغییر در صفحه‌ها و فرمت. نسخه‌ی جدید را از تنظیمات ← به‌روزرسانی COM / CCQRH بارگذاری کنید.',
 'Type a word to search the full text offline. Tap a result to read that page. “Open PDF” opens the original file in your phone’s PDF app with pages and layout unchanged. Upload a newer version in Settings → Update COM / CCQRH.'),
 pax:H('شمارش مسافر','Passenger Count',
 'فقط با دکمه‌های ولوم شمارش می‌شود: ولوم بالا = بزرگسال، ولوم پایین = نوزاد. لمس صفحه نمی‌شمارد. جمع کل بزرگ نمایش داده می‌شود. «برگشت» آخرین شمارش را پس می‌گیرد و «صفر کردن» همه را پاک می‌کند.',
 'Counts only with the volume keys: Volume Up = Adults, Volume Down = Infants. Touching the screen does not count. The total is shown large. “Undo” removes the last count and “Reset” clears everything.'),
 notes:H('یادداشت پرواز','Flight Notes',
 'برای هر روز (تاریخ شمسی) یادداشت بنویسید: شماره پرواز، مسیر، خلبان، سرمهماندار، سایر کرو و متن. با فلش‌ها یا انتخاب سال/ماه/روز به هر روز بروید؛ روزهای دارای یادداشت بالای صفحه هستند. چرخاندن صفحه متن در حال نوشتن را پاک نمی‌کند.',
 'Write notes per day (Persian/Jalali date): flight number, route, captain, purser, other crew and the note. Move between days with the arrows or the year/month/day selectors; days that have notes are listed on top. Rotating the screen does not erase text you are typing.'),
 compass:H('قطب‌نما','Compass',
 'عقربه‌ی قرمز جهت قبله را نشان می‌دهد. نام شهر را (فارسی یا انگلیسی) بنویسید، از لیست انتخاب کنید و «تایید» را بزنید تا قبله و اوقات شرعی همان شهر نمایش داده شود؛ همه‌ی شهرها داخل برنامه ذخیره‌اند. «موقعیت من» با اجازه‌ی لوکیشن، نزدیک‌ترین شهر را انتخاب می‌کند. اوقات شرعی با روش ژئوفیزیک تهران (جعفری) محاسبه می‌شود.',
 'The red needle points to the Qibla. Type a city (Persian or English), pick it from the list and tap “Confirm” to show that city’s Qibla and prayer times; all cities are stored in the app. “My location” uses the location permission to pick the nearest city. Prayer times use the Tehran Geophysics (Jafari) method.'),
 alarm:H('بیدار باش','Wake-Up Alarm',
 'ساعت را انتخاب کنید و «تنظیم آلارم» را بزنید. سه آلارم با نام «پرواز» (ساعت انتخابی، ۵ و ۱۰ دقیقه بعد) در برنامه‌ی ساعت خود گوشی ساخته می‌شود تا اگر این برنامه بسته شود هم زنگ بزند. با تنظیم بعدی، آلارم‌های قبلی «پرواز» حذف و جایگزین می‌شوند. بعد از تنظیم یک بار برنامه‌ی ساعت را چک کنید.',
 'Pick the time and tap “Set alarms”. Three alarms named “پرواز” (chosen time, +5 and +10 min) are created in the phone’s own Clock app so they ring even if this app is closed. Setting again removes the previous “پرواز” alarms and replaces them. Check the Clock app once after setting.'),
 set:{title:{fa:'تنظیمات',en:'Settings'},
 fa:'زبان برنامه، تم (روشن / تیره / سیستم)، رنگ اصلی، واحدها (دما، باد، مسافت، ارتفاع)، اندازه‌ی متن انانس، مشخصات شما برای گزارش‌ها و ایمیل دریافت گزارش‌ها. «فراموش کردن ورود» رمز ذخیره‌شده‌ی ACMS یا پورتال را پاک می‌کند. بخش‌های ویرایش انانس، به‌روزرسانی COM / CCQRH و بکاپ هم اینجا هستند.<br><br><b>ACMS و پورتال:</b> بار اول نام کاربری و رمز را وارد کنید؛ ذخیره (رمزنگاری‌شده) می‌شود و دفعات بعد خودکار وارد می‌شود. دکمه‌ی «دسکتاپ / موبایل» بالای صفحه حالت نمایش را عوض می‌کند.<br><br><b>ویرایش انانس:</b> اپراتور از «ویرایش انانس‌ها» جمله‌ها را تغییر می‌دهد (بدون رمز؛ فقط هشدار)، «خروجی فایل» می‌گیرد و فایل را در FTP شرکت می‌گذارد. مهمانداران آدرس FTP را وارد و «بارگذاری از آدرس» را می‌زنند یا فایل را مستقیم وارد می‌کنند. «بازگشت به نسخه داخلی» همه را به حالت اول برمی‌گرداند.<br><br><b>به‌روزرسانی COM / CCQRH:</b> PDF جدید را انتخاب کنید؛ جایگزین نسخه‌ی قبلی می‌شود و جستجوی آن دوباره ساخته می‌شود.',
 en:'App language, theme (Light / Dark / System), accent colour, units (temperature, wind, distance, altitude), announcement text size, your details for reports and the report email. “Forget saved login” clears the stored ACMS or Portal password. The announcement editor, COM / CCQRH update and backup are here too.<br><br><b>ACMS & Portal:</b> sign in once; the login is saved (encrypted) and later taps sign in automatically. The “Desktop / Mobile” button on top switches the page view.<br><br><b>Announcement editor:</b> the operator changes sentences in “Edit announcements” (no password, only a warning), taps “Export file” and puts the file on the company FTP. Crew enter the FTP address and tap “Load from address”, or import the file directly. “Reset to built-in” restores the original.<br><br><b>Update COM / CCQRH:</b> choose the new PDF; it replaces the old one and its search index is rebuilt.',
 bk:{fa:'بکاپ خودکار: اگر پشتیبان‌گیری گوگل گوشی روشن باشد (تنظیمات گوشی ← Google ← Backup)، داده‌های برنامه به حساب گوگل همان گوشی پشتیبان‌گیری و در گوشی جدید بازیابی می‌شود. برای نسخه‌ی دستی، فایل بکاپ را به Drive یا ایمیل بفرستید.',en:'Automatic: if Google backup is on in your phone (Settings → Google → Backup), app data is backed up to the phone’s Google account and restored on a new phone. For a manual copy, send the backup file to Drive or email.'}},
 annedit:H('ویرایش انانس‌ها','Edit announcements',
 'جمله‌ها را ویرایش کنید. جای خالی با ___ و جمله‌ی اختیاری (کم‌رنگ) با {{متن}} نوشته می‌شود. ✕ جمله را حذف و ＋ جمله اضافه می‌کند. هشدار: تغییر نادرست ممکن است انانس را خراب کند؛ همیشه می‌توانید به نسخه‌ی داخلی برگردید.',
 'Edit the sentences. Blanks are written as ___ and optional (faded) text as {{text}}. ✕ deletes a sentence and ＋ adds one. Warning: wrong changes can break an announcement; you can always return to the built-in set.')
});

window.applyTheme=function(){try{apply()}catch(e){}};

/* ---------- v1.0.1 overrides ---------- */
window.docLabel=function(name){const n=name.replace(/\.pdf$/i,'').replace(/[_]+/g,' ').trim();const m=n.match(/(COM|CCQRH|CCM)[\s_-]*(\d{4})/i);return m?m[1].toUpperCase()+' '+m[2]:n};
/* announcements: the last imported/downloaded file becomes the DEFAULT version; "Reset" returns to it after bad edits */
const annBase=()=>ld('annBase',null)||ANN0;
window.annCfg=function(){
 const b=S.annbase;
 return `<h3 class="s">${LL('انانسمنت: ویرایش و به‌روزرسانی','Announcements: edit & update')}</h3><div class="card"><div style="font-size:13px;color:var(--mt);margin-bottom:10px;line-height:1.9">${LL('نسخه پیش‌فرض: ','Default version: ')}${b?b.date+' · '+esc(b.src):LL('اولیه','initial')}${S.annedited?' — <b style="color:#f5a524">'+LL('ویرایش‌شده','edited')+'</b>':''}</div>
 <div class="row" style="margin-bottom:12px"><button class="chip" onclick="annOpenEdit()">${LL('ویرایش انانس‌ها','Edit announcements')}</button><button class="chip" onclick="annExport()">${LL('خروجی فایل','Export file')}</button><button class="chip" onclick="A.pickText&&A.pickText('ann')">${LL('ورود از فایل','Import file')}</button></div>
 <label>${LL('آدرس FTP یا وب فایل انانس','FTP / web address of the announcement file')}</label><input id="annurl" dir="ltr" placeholder="ftp://user:pass@server/path/announcements.json" value="${esc(S.annurl||'')}" oninput="S.annurl=this.value;save()">
 <div class="row" style="margin-top:10px"><button class="btn" style="flex:1" onclick="annFetch()">${LL('دریافت نسخه جدید','Download new version')}</button><button class="btn g" onclick="annReset()">${LL('بازگشت به نسخه پیش‌فرض','Back to default version')}</button></div>
 <p style="font-size:12px;color:var(--mt);line-height:1.8;margin:10px 0 0">${LL('نسخه‌ای که دانلود یا وارد می‌کنید، نسخه پیش‌فرض می‌شود.','The version you download or import becomes the default version.')}</p></div>`;
};
window.annImport=function(text,src){
 try{let d=JSON.parse(text);if(d&&d.app=='AsemanAnnouncements')d=d.data;
  if(!Array.isArray(d)||!d.length||!d.every(x=>x.id&&x.title&&Array.isArray(x.en)&&Array.isArray(x.fa)))throw 0;
  if(!confirm(LL('این نسخه جایگزین انانس‌های فعلی و نسخه پیش‌فرض شود؟','Replace the current announcements and make this the default version?')))return;
  ANN.splice(0,ANN.length,...d);sv('annData',d);sv('annBase',d);S.fav=S.fav.filter(i=>d.some(x=>x.id==i));
  S.annbase={date:new Date().toISOString().slice(0,10),src};S.annmeta=S.annbase;S.annedited=false;save();alert(LL('انانس‌ها به‌روز شد.','Announcements updated.'));render();
 }catch(e){alert(LL('فایل معتبر نیست.','Invalid announcement file.'))}
};
window.annReset=function(){
 if(!confirm(LL('به نسخه پیش‌فرض برگردد؟ ویرایش‌های ذخیره‌نشده از بین می‌رود.','Return to the default version? Your edits will be lost.')))return;
 const b=JSON.parse(JSON.stringify(annBase()));ANN.splice(0,ANN.length,...b);sv('annData',b);S.annedited=false;S.annmeta=S.annbase||null;save();render();
};
window.annSaveEd=function(){const x=ANN.find(a=>a.id==ED.id);x.title=ED.title;x.fa=ED.fa.filter(s=>s.trim()).map(fromEdit);x.en=ED.en.filter(s=>s.trim()).map(fromEdit);
 sv('annData',ANN);S.annedited=true;save();alert(LL('ذخیره شد.','Saved.'));onBack()};
Object.assign(HP,{
 home:H('صفحه اول','Home',
 '<b>کاشی مدت پرواز:</b> قبل از پرواز مدت را (ساعت و دقیقه) وارد کنید و «شروع پرواز» را بزنید. هواپیما از مبدا به سمت مقصد حرکت می‌کند و زمان باقی‌مانده و مدت پرواز زیر آن نمایش داده می‌شود. «پایان» آن را متوقف می‌کند. بنر و این کاشی ثابت هستند و بقیه کاشی‌ها اسکرول می‌شوند.',
 '<b>Flight tile:</b> before the flight enter the duration (hours and minutes) and tap “Start flight”. A plane flies from origin to destination while the remaining time and total duration are shown below it. “End” stops it. The banner and this tile stay fixed while the other tiles scroll.'),
 alarm:H('بیدار باش','Wake-Up Alarm',
 'ساعت را انتخاب کنید و «تنظیم آلارم» را بزنید. سه آلارم با نام «پرواز» (ساعت انتخابی، ۵ و ۱۰ دقیقه بعد) در برنامه‌ی ساعت خود گوشی ساخته می‌شود تا اگر این برنامه بسته شود هم زنگ بزند. اگر قبلاً آلارم تنظیم کرده باشید، اول آلارم‌های «پرواز» قبلی حذف می‌شوند. اگر برنامه‌ی ساعت صفحه‌ای نشان داد، آلارم را ذخیره کنید یا برگردید؛ برنامه خودش ادامه می‌دهد. بعد از تنظیم یک بار برنامه‌ی ساعت را چک کنید.',
 'Pick the time and tap “Set alarms”. Three alarms named “پرواز” (chosen time, +5 and +10 min) are created in the phone’s own Clock app so they ring even if this app is closed. If you set alarms before, the previous “پرواز” alarms are removed first. If the Clock app shows a screen, save the alarm or go back; this app continues by itself. Check the Clock app once after setting.'),
 docs:H('COM و CCQRH','COM & CCQRH',
 'کلمه را بنویسید تا در کل متن به‌صورت آفلاین جستجو شود. روی نتیجه بزنید تا متن همان صفحه باز شود. «باز کردن PDF» فایل اصلی را با برنامه‌ی PDF گوشی باز می‌کند، بدون تغییر در صفحه‌ها و فرمت. نسخه‌ی جدید را از تنظیمات ← به‌روزرسانی COM / CCQRH بارگذاری کنید؛ نام نسخه‌ی جدید بالای صفحه جایگزین می‌شود.',
 'Type a word to search the full text offline. Tap a result to read that page. “Open PDF” opens the original file in your phone’s PDF app with pages and layout unchanged. Upload a newer version in Settings → Update COM / CCQRH; the new version’s name replaces the title on top.'),
 annedit:H('ویرایش انانس‌ها','Edit announcements',
 'جمله‌ها را ویرایش کنید. جای خالی با ___ و جمله‌ی اختیاری (کم‌رنگ) با {{متن}} نوشته می‌شود. ✕ جمله را حذف و ＋ جمله اضافه می‌کند. هشدار: تغییر نادرست ممکن است انانس را خراب کند؛ با «بازگشت به نسخه پیش‌فرض» در تنظیمات به آخرین نسخه‌ی دانلودشده برمی‌گردید.',
 'Edit the sentences. Blanks are written as ___ and optional (faded) text as {{text}}. ✕ deletes a sentence and ＋ adds one. Warning: wrong changes can break an announcement; “Back to default version” in Settings returns to the last downloaded version.')
});
HP.set.fa=HP.set.fa.replace('<b>ACMS و پورتال:</b>','<b>ACMS و پورتال:</b> (یادآوری: VPN را خاموش کنید.)').replace(/<b>ویرایش انانس:<\/b>[^]*?<br><br>/,'<b>انانسمنت:</b> اپراتور از «ویرایش انانس‌ها» جمله‌ها را تغییر می‌دهد (بدون رمز؛ فقط هشدار)، «خروجی فایل» می‌گیرد و در FTP شرکت می‌گذارد. مهمانداران آدرس را وارد و «دریافت نسخه جدید» را می‌زنند؛ آن نسخه، نسخه پیش‌فرض می‌شود و «بازگشت به نسخه پیش‌فرض» بعد از ویرایش اشتباه همان را برمی‌گرداند.<br><br>');
HP.set.en=HP.set.en.replace('<b>ACMS & Portal:</b>','<b>ACMS & Portal:</b> (reminder: turn VPN off.)').replace(/<b>Announcement editor:<\/b>[^]*?<br><br>/,'<b>Announcements:</b> the operator changes sentences in “Edit announcements” (no password, only a warning), taps “Export file” and puts the file on the company FTP. Crew enter the address and tap “Download new version”; that version becomes the default version, and “Back to default version” restores it after a bad edit.<br><br>');

Object.assign(HP,{compass:H('قطب‌نما','Compass',
 'عقربه‌ی <b style="color:#ff2d3d">قرمز</b> همیشه شمال را نشان می‌دهد و عقربه‌ی <b style="color:#1fe07f">سبز</b> جهت قبله را. نام شهر را (فارسی یا انگلیسی) بنویسید، از لیست انتخاب کنید و «تایید» را بزنید تا قبله و اوقات شرعی همان شهر نمایش داده شود؛ همه‌ی شهرها داخل برنامه ذخیره‌اند. «موقعیت من» با اجازه‌ی لوکیشن، نزدیک‌ترین شهر را انتخاب می‌کند. بالای اوقات شرعی نام شهر انتخاب‌شده نوشته می‌شود و اوقات با روش ژئوفیزیک تهران (جعفری) محاسبه می‌شود. برای دقت بیشتر، گوشی را چند بار در هوا به شکل عدد ۸ انگلیسی بچرخانید تا قطب‌نما کالیبره شود.',
 'The <b style="color:#ff2d3d">red</b> needle always points North and the <b style="color:#1fe07f">green</b> needle points to the Qibla. Type a city (Persian or English), pick it from the list and tap “Confirm” to show that city’s Qibla and prayer times; all cities are stored in the app. “My location” uses the location permission to pick the nearest city. The selected city is shown above the prayer times, which use the Tehran Geophysics (Jafari) method. For better accuracy move the phone in a figure-8 in the air to calibrate the compass.')});

/* ---------- location: ask first, then guide to settings if blocked ---------- */
window.askLoc=function(){
 if(!A.locate){alert(LL('این قابلیت فقط روی اندروید کار می‌کند.','Available on Android only.'));return}
 if(confirm(LL('برای نمایش قبله و اوقات شرعی بر اساس موقعیت فعلی شما، برنامه به دسترسی موقعیت (لوکیشن) نیاز دارد. اجازه می‌دهید؟','To show the Qibla and prayer times for your current position, the app needs access to your location. Allow?')))A.locate();
};
window.onLocErr=function(){
 if(confirm(LL('دسترسی به موقعیت ممکن نشد. لوکیشن گوشی باید روشن و اجازه‌ی برنامه فعال باشد. تنظیمات برنامه باز شود؟','Location is unavailable. Phone location must be on and the app must be allowed to use it. Open app settings?')))A.appSettings&&A.appSettings();
};

/* ---------- v1.0.2 overrides ---------- */
let ALPREV=null;
Object.assign(T,{
 aph:{fa:'آلارم‌ها در برنامه‌ی ساعت (Clock) خود گوشی ساخته می‌شوند تا حتی اگر این برنامه بسته شود یا خراب شود، زنگ بزنند. سه آلارم با نام «پرواز» تنظیم می‌شود: ساعت انتخابی، ۵ و ۱۰ دقیقه بعد. اندروید اجازه‌ی ویرایش یا حذف آلارم ساعت را به برنامه‌ها نمی‌دهد؛ برای همین بعد از تنظیم دوباره، برنامه لیست آلارم‌ها را باز می‌کند تا آلارم‌های قبلی «پرواز» را حذف کنید.',
  en:'Alarms are created in the phone’s own Clock app so they still ring if this app is closed or fails. Three alarms named “پرواز” are set: the chosen time, +5 and +10 minutes. Android does not let apps edit or delete Clock alarms; so after setting again, the app opens the alarm list so you can delete the previous “پرواز” alarms.'},
 cancel:{fa:'باز کردن لیست آلارم‌ها',en:'Open alarm list'}
});
window.setFA=function(){const v=$('#at').value;if(!v)return;const [h,m]=v.split(':').map(Number);
 const times=o=>[0,5,10].map(k=>{const x=o.h*60+o.m+k;return String(Math.floor(x/60)%24).padStart(2,'0')+':'+String(x%60).padStart(2,'0')}).join(' · ');
 ALPREV=S.alarm?times(S.alarm):null;S.alarm={h,m};save();
 if(A.setClockAlarms2)A.setClockAlarms2(h,m,'پرواز',false);else alert('Android only');render()};
window.cancelFA=function(){A.showAlarms&&A.showAlarms()};
window.onAlarmsDone=function(){if(!ALPREV)return;const p=ALPREV;ALPREV=null;
 if(confirm(LL('آلارم‌های قبلی ('+p+') هنوز در ساعت گوشی هستند و ممکن است زنگ بزنند. لیست آلارم‌ها باز شود تا حذفشان کنید؟','The previous alarms ('+p+') are still in the Clock app and may ring. Open the alarm list so you can delete them?')))A.showAlarms&&A.showAlarms()};
/* COM / CCQRH: choose a PDF or download it from an FTP / web address */
window.docsCfg=function(){
 S.docs=S.docs||{};S.docurl=S.docurl||{};
 return `<h3 class="s">${LL('به‌روزرسانی COM / CCQRH','Update COM / CCQRH')}</h3>`+['com','ccq'].map(k=>{const d=S.docs[k];
  return `<div class="card"><b>${DKIND[k].n}</b><div style="font-size:12.5px;color:var(--mt);margin:6px 0 10px;line-height:1.8">${d?LL('بارگذاری‌شده','Uploaded')+': '+esc(d.name)+' · '+d.date+' · '+d.pages+' '+LL('صفحه','pages')+' · '+(d.idx?LL('جستجو فعال','search on'):LL('جستجوی داخلی غیرفعال','in-app search off')):LL('نسخه داخلی برنامه','Built-in version')}</div>
  <div class="row" style="margin-bottom:12px"><button class="chip on" onclick="A.pickPdf&&A.pickPdf('${k}')">${LL('انتخاب فایل PDF از گوشی','Choose PDF from phone')}</button>${d?`<button class="chip" onclick="docRevert('${k}')">${LL('بازگشت به نسخه داخلی','Back to built-in')}</button>`:''}</div>
  <label>${LL('یا آدرس FTP / وب فایل PDF','Or FTP / web address of the PDF')}</label><input dir="ltr" placeholder="ftp://user:pass@server/docs/${k=='com'?'COM_2026.pdf':'CCQRH_2026.pdf'}" value="${esc(S.docurl[k]||'')}" oninput="S.docurl['${k}']=this.value;save()">
  <button class="btn w" style="margin-top:10px" onclick="docFetch('${k}')">${LL('دریافت و جایگزینی','Download & replace')}</button></div>`}).join('');
};
window.docFetch=function(k){const u=((S.docurl||{})[k]||'').trim();if(!u){alert(LL('آدرس را وارد کنید.','Enter the address.'));return}
 if(!A.fetchPdf){alert('Android only');return}A.fetchPdf(u,k);alert(LL('دانلود شروع شد؛ برای فایل بزرگ ممکن است چند دقیقه طول بکشد.','Download started; large files can take a few minutes.'))};
window.onFetchedPdf=function(k,ok,msg){alert(LL('دریافت ناموفق بود: ','Download failed: ')+msg)};
Object.assign(HP,{
 wx:H('هواشناسی و مسیر','Weather & Route',
 'روی زمین و با اینترنت مبدا و مقصد (کد IATA یا شهر) را بنویسید و «دریافت اطلاعات» را بزنید. مسافت، زمان پرواز، اختلاف ساعت، کشورهای مسیر، خلاصه مقصد، هوای مبدا و مقصد، دمای پیش‌بینی هنگام فرود و METAR/TAF نمایش داده می‌شود.<br><br>اطلاعات دریافت‌شده در برنامه ذخیره می‌ماند و در پرواز (بدون اینترنت) هم باز می‌شود. زمان آخرین به‌روزرسانی بالای صفحه است و دکمه‌ی آبی «به‌روزرسانی» دوباره از اینترنت می‌گیرد.<br><br><b>شاخص‌های مسیر:</b> نقطه‌های سبز/نارنجی/قرمز راهنمای تقریبی هستند، نه پیش‌بینی رسمی: ناپایداری (CAPE ≥ ۱۰۰۰ نارنجی، ≥ ۲۵۰۰ قرمز)، باد ۲۵۰hPa (≥ ۱۰۰kt نارنجی، ≥ ۱۴۰ قرمز)، تندباد (≥ ۳۰kt نارنجی، ≥ ۴۵ قرمز). اطلاعات رسمی تلاطم را از کابین خلبان بگیرید.<br><br>واحدها (دما، باد، مسافت، ارتفاع) از تنظیمات تغییر می‌کنند.',
 'On the ground with internet, enter origin and destination (IATA code or city) and tap “Fetch briefing”. You get distance, flight time, time difference, countries overflown, destination summary, origin and destination weather, forecast temperature at arrival and METAR/TAF.<br><br>Fetched data stays saved in the app and opens in flight without internet. The last update time is on top of the page and the blue “Refresh” button fetches again.<br><br><b>Along-route indicators:</b> green/orange/red dots are a rough guide, not an official forecast: instability (CAPE ≥ 1000 orange, ≥ 2500 red), 250 hPa wind (≥ 100 kt orange, ≥ 140 red), gusts (≥ 30 kt orange, ≥ 45 red). Ask the flight deck for official turbulence information.<br><br>Units (temperature, wind, distance, altitude) are set in Settings.'),
 rep:H('گزارش‌نویسی','Reporting',
 'فرم را انتخاب کنید (Cabin Report، CSR، Human Factors) و پر کنید؛ پیش‌نویس خودکار ذخیره می‌شود. فیلدهای متنی با طولانی شدن بزرگ می‌شوند و در چاپ، صفحه‌های دوم و سوم هم چاپ می‌شوند. «چاپ / PDF» پنجره‌ی چاپ اندروید را باز می‌کند و «ایمیل» برنامه‌ی ایمیل را با فرم پیوست باز می‌کند (آدرس ایمیل را در تنظیمات وارد کنید). نام و شماره پرسنلی فقط در همین فرم‌ها از تنظیمات پر می‌شود.',
 'Choose a form (Cabin Report, CSR, Human Factors) and fill it in; the draft saves automatically. Text fields grow as you type and long text prints on extra pages. “Print / PDF” opens Android printing and “Email” opens your mail app with the form attached (set your address in Settings). Name and employee number are pre-filled from Settings only in these forms.'),
 alarm:H('بیدار باش','Wake-Up Alarm',
 'ساعت را انتخاب کنید و «تنظیم آلارم» را بزنید. سه آلارم با نام «پرواز» (ساعت انتخابی، ۵ و ۱۰ دقیقه بعد) در برنامه‌ی ساعت خود گوشی ساخته می‌شود تا اگر این برنامه بسته شود هم زنگ بزند. اندروید اجازه‌ی ویرایش یا حذف آلارم‌های ساعت را به برنامه‌ها نمی‌دهد؛ اگر قبلاً آلارم «پرواز» تنظیم کرده باشید، بعد از تنظیم جدید، برنامه لیست آلارم‌ها را باز می‌کند تا قبلی‌ها را حذف کنید (در غیر این صورت ممکن است فردا هم زنگ بزنند). دکمه‌ی «باز کردن لیست آلارم‌ها» هم همین کار را می‌کند. بعد از تنظیم یک بار برنامه‌ی ساعت را چک کنید.',
 'Pick the time and tap “Set alarms”. Three alarms named “پرواز” (chosen time, +5 and +10 min) are created in the phone’s own Clock app so they ring even if this app is closed. Android does not let apps edit or delete Clock alarms; if you set “پرواز” alarms before, the app opens the alarm list after the new setting so you can delete the old ones (otherwise they may ring again tomorrow). The “Open alarm list” button does the same. Check the Clock app once after setting.'),
 docs:H('COM و CCQRH','COM & CCQRH',
 'کلمه را بنویسید تا در کل متن به‌صورت آفلاین جستجو شود. روی نتیجه بزنید تا متن همان صفحه باز شود. «باز کردن PDF» فایل اصلی را با برنامه‌ی PDF گوشی باز می‌کند، بدون تغییر در صفحه‌ها و فرمت. نسخه‌ی جدید را از تنظیمات ← به‌روزرسانی COM / CCQRH بارگذاری کنید (انتخاب فایل از گوشی یا دریافت از آدرس FTP / وب)؛ نام نسخه‌ی جدید بالای صفحه جایگزین می‌شود.',
 'Type a word to search the full text offline. Tap a result to read that page. “Open PDF” opens the original file in your phone’s PDF app with pages and layout unchanged. Upload a newer version in Settings → Update COM / CCQRH (choose a file from the phone or download it from an FTP / web address); the new version’s name replaces the title on top.')
});
HP.set.fa=HP.set.fa.replace('<b>به‌روزرسانی COM / CCQRH:</b> PDF جدید را انتخاب کنید;','<b>به‌روزرسانی COM / CCQRH:</b> PDF جدید را از گوشی انتخاب کنید یا آدرس FTP / وب آن را بنویسید و «دریافت و جایگزینی» را بزنید؛');
HP.set.en=HP.set.en.replace('<b>Update COM / CCQRH:</b> choose the new PDF;','<b>Update COM / CCQRH:</b> choose the new PDF from the phone, or type its FTP / web address and tap “Download & replace”;');

/* ---------- v0.1 build: no FTP in Settings, quieter alarm page ---------- */
window.annCfg=function(){
 const b=S.annbase;
 return `<h3 class="s">${LL('انانسمنت: ویرایش و به‌روزرسانی','Announcements: edit & update')}</h3><div class="card"><div style="font-size:13px;color:var(--mt);margin-bottom:10px;line-height:1.9">${LL('نسخه پیش‌فرض: ','Default version: ')}${b?b.date+' · '+esc(b.src):LL('اولیه','initial')}${S.annedited?' — <b style="color:#f5a524">'+LL('ویرایش‌شده','edited')+'</b>':''}</div>
 <div class="row"><button class="chip" onclick="annOpenEdit()">${LL('ویرایش انانس‌ها','Edit announcements')}</button><button class="chip" onclick="annExport()">${LL('خروجی فایل','Export file')}</button><button class="chip" onclick="A.pickText&&A.pickText('ann')">${LL('ورود از فایل','Import file')}</button><button class="chip" onclick="annReset()">${LL('بازگشت به نسخه پیش‌فرض','Back to default version')}</button></div>
 <p style="font-size:12px;color:var(--mt);line-height:1.8;margin:10px 0 0">${LL('فایلی که وارد می‌کنید، نسخه پیش‌فرض می‌شود.','The file you import becomes the default version.')}</p></div>`;
};
window.docsCfg=function(){
 S.docs=S.docs||{};
 return `<h3 class="s">${LL('به‌روزرسانی COM / CCQRH','Update COM / CCQRH')}</h3>`+['com','ccq'].map(k=>{const d=S.docs[k];
  return `<div class="card"><b>${DKIND[k].n}</b><div style="font-size:12.5px;color:var(--mt);margin:6px 0 10px;line-height:1.8">${d?LL('بارگذاری‌شده','Uploaded')+': '+esc(d.name)+' · '+d.date+' · '+d.pages+' '+LL('صفحه','pages')+' · '+(d.idx?LL('جستجو فعال','search on'):LL('جستجوی داخلی غیرفعال','in-app search off')):LL('نسخه داخلی برنامه','Built-in version')}</div>
  <div class="row"><button class="chip on" onclick="A.pickPdf&&A.pickPdf('${k}')">${LL('انتخاب فایل PDF از گوشی','Choose PDF from phone')}</button>${d?`<button class="chip" onclick="docRevert('${k}')">${LL('بازگشت به نسخه داخلی','Back to built-in')}</button>`:''}</div></div>`}).join('');
};
window.onAlarmsDone=function(){ALPREV=null};
window.setFA=function(){const v=$('#at').value;if(!v)return;const [h,m]=v.split(':').map(Number);
 const nx=new Date();nx.setHours(h,m,0,0);if(nx.getTime()<=Date.now())nx.setDate(nx.getDate()+1);
 S.alarm={h,m,end:nx.getTime()+11*60000};save();
 if(A.setClockAlarms2)A.setClockAlarms2(h,m,'پرواز',false);else alert('Android only');render()};
const _alarmPage=PAGES.alarm;
PAGES.alarm=function(){if(S.alarm&&S.alarm.end&&Date.now()>S.alarm.end){S.alarm=null;save()}return _alarmPage()};
Object.assign(HP,{
 rep:H('گزارش‌نویسی','Reporting',
 'فرم را انتخاب کنید (Cabin Report، CSR، Human Factors) و پر کنید؛ همه‌ی فیلدها خالی هستند و چیزی خودکار پر نمی‌شود. پیش‌نویس خودکار ذخیره می‌شود. فیلدهای متنی با طولانی شدن بزرگ می‌شوند و در چاپ، صفحه‌های دوم و سوم هم چاپ می‌شوند. «چاپ / PDF» پنجره‌ی چاپ اندروید را باز می‌کند و «ایمیل» برنامه‌ی ایمیل را با فرم پیوست باز می‌کند (آدرس ایمیل را در تنظیمات وارد کنید).',
 'Choose a form (Cabin Report, CSR, Human Factors) and fill it in; every field starts empty and nothing is pre-filled. The draft saves automatically. Text fields grow as you type and long text prints on extra pages. “Print / PDF” opens Android printing and “Email” opens your mail app with the form attached (set your address in Settings).'),
 alarm:H('بیدار باش','Wake-Up Alarm',
 'ساعت را انتخاب کنید و «تنظیم آلارم» را بزنید. سه آلارم با نام «پرواز» (ساعت انتخابی، ۵ و ۱۰ دقیقه بعد) در برنامه‌ی ساعت خود گوشی ساخته می‌شود تا اگر این برنامه بسته شود هم زنگ بزند. اندروید اجازه‌ی ویرایش یا حذف آلارم‌های ساعت را به برنامه‌ها نمی‌دهد؛ آلارم‌های قبلی را از «باز کردن لیست آلارم‌ها» پاک کنید. بعد از اینکه ساعت آلارم گذشت، «آخرین تنظیم» از صفحه پاک می‌شود. بعد از تنظیم یک بار برنامه‌ی ساعت را چک کنید.',
 'Pick the time and tap “Set alarms”. Three alarms named “پرواز” (chosen time, +5 and +10 min) are created in the phone’s own Clock app so they ring even if this app is closed. Android does not let apps edit or delete Clock alarms; delete old ones with “Open alarm list”. “Last set” disappears from the page once the alarm time has passed. Check the Clock app once after setting.'),
 docs:H('COM و CCQRH','COM & CCQRH',
 'کلمه را بنویسید تا در کل متن به‌صورت آفلاین جستجو شود. روی نتیجه بزنید تا متن همان صفحه باز شود. «باز کردن PDF» فایل اصلی را با برنامه‌ی PDF گوشی باز می‌کند، بدون تغییر در صفحه‌ها و فرمت. نسخه‌ی جدید را از تنظیمات ← به‌روزرسانی COM / CCQRH با انتخاب فایل PDF بارگذاری کنید؛ نام نسخه‌ی جدید بالای صفحه جایگزین می‌شود.',
 'Type a word to search the full text offline. Tap a result to read that page. “Open PDF” opens the original file in your phone’s PDF app with pages and layout unchanged. Upload a newer version in Settings → Update COM / CCQRH by choosing the PDF file; the new version’s name replaces the title on top.'),
 annedit:H('ویرایش انانس‌ها','Edit announcements',
 'جمله‌ها را ویرایش کنید. جای خالی با ___ و جمله‌ی اختیاری (کم‌رنگ) با {{متن}} نوشته می‌شود. ✕ جمله را حذف و ＋ جمله اضافه می‌کند. هشدار: تغییر نادرست ممکن است انانس را خراب کند؛ با «بازگشت به نسخه پیش‌فرض» در تنظیمات به آخرین فایل واردشده برمی‌گردید.',
 'Edit the sentences. Blanks are written as ___ and optional (faded) text as {{text}}. ✕ deletes a sentence and ＋ adds one. Warning: wrong changes can break an announcement; “Back to default version” in Settings returns to the last imported file.')
});
{const bk=HP.set.bk;HP.set={title:{fa:'تنظیمات',en:'Settings'},
 fa:'زبان برنامه، تم (روشن / تیره / سیستم)، رنگ اصلی، واحدها (دما، باد، مسافت، ارتفاع)، اندازه‌ی متن انانس و ایمیل دریافت گزارش‌ها. «فراموش کردن ورود» رمز ذخیره‌شده‌ی ACMS یا پورتال را پاک می‌کند.<br><br><b>ACMS و پورتال:</b> (یادآوری: VPN را خاموش کنید.) بار اول نام کاربری و رمز را وارد کنید؛ ذخیره (رمزنگاری‌شده) می‌شود و دفعات بعد خودکار وارد می‌شود. دکمه‌ی «دسکتاپ / موبایل» بالای صفحه حالت نمایش را عوض می‌کند.<br><br><b>انانسمنت:</b> اپراتور از «ویرایش انانس‌ها» جمله‌ها را تغییر می‌دهد (بدون رمز؛ فقط هشدار) و «خروجی فایل» می‌گیرد. مهمانداران آن فایل را با «ورود از فایل» وارد می‌کنند؛ آن نسخه، نسخه پیش‌فرض می‌شود و «بازگشت به نسخه پیش‌فرض» بعد از ویرایش اشتباه همان را برمی‌گرداند.<br><br><b>به‌روزرسانی COM / CCQRH:</b> فایل PDF جدید را از گوشی انتخاب کنید؛ جایگزین نسخه‌ی قبلی می‌شود و جستجوی آن دوباره ساخته می‌شود.',
 en:'App language, theme (Light / Dark / System), accent colour, units (temperature, wind, distance, altitude), announcement text size and the report email. “Forget saved login” clears the stored ACMS or Portal password.<br><br><b>ACMS & Portal:</b> (reminder: turn VPN off.) Sign in once; the login is saved (encrypted) and later taps sign in automatically. The “Desktop / Mobile” button on top switches the page view.<br><br><b>Announcements:</b> the operator changes sentences in “Edit announcements” (no password, only a warning) and taps “Export file”. Crew load that file with “Import file”; it becomes the default version, and “Back to default version” restores it after a bad edit.<br><br><b>Update COM / CCQRH:</b> choose the new PDF from the phone; it replaces the old one and its search index is rebuilt.',bk}}

Object.assign(HP,{wx:H('هواشناسی و مسیر','Weather & Route',
 'روی زمین و با اینترنت مبدا و مقصد (کد IATA یا شهر) را بنویسید و «دریافت اطلاعات» را بزنید. مسافت، زمان پرواز، اختلاف ساعت، کشورهای مسیر، خلاصه مقصد، هوای مبدا و مقصد، دمای پیش‌بینی هنگام فرود و METAR/TAF نمایش داده می‌شود.<br><br>دو بخش هشدار هست: «هشدارهای مخاطره‌آمیز هواشناسی روی مسیر» (هشدارهایی که مسیر پرواز از آن‌ها رد می‌شود) و «هشدارهای هواشناسی اطراف مسیر» (هشدارهای منطقه‌ی اطراف). برای تلاطم رسمی از کابین خلبان بپرسید.<br><br>اطلاعات دریافت‌شده در برنامه ذخیره می‌ماند و در پرواز (بدون اینترنت) هم باز می‌شود. زمان آخرین به‌روزرسانی بالای صفحه است و دکمه‌ی آبی «به‌روزرسانی» دوباره از اینترنت می‌گیرد. واحدها از تنظیمات تغییر می‌کنند.',
 'On the ground with internet, enter origin and destination (IATA code or city) and tap “Fetch briefing”. You get distance, flight time, time difference, countries overflown, destination summary, origin and destination weather, forecast temperature at arrival and METAR/TAF.<br><br>There are two warning sections: “Hazardous weather warnings on the route” (warnings the flight path passes through) and “Weather warnings near the route” (warnings in the surrounding area). Ask the flight deck for official turbulence information.<br><br>Fetched data stays saved and opens in flight without internet. The last update time is on top and the blue “Refresh” button fetches again. Units are set in Settings.')});

window.onLocErr=function(r){
 if(r=='off'){if(confirm(LL('لوکیشن گوشی خاموش است. تنظیمات لوکیشن باز شود؟','Phone location is off. Open location settings?')))A.locSettings&&A.locSettings()}
 else if(r=='denied'){if(confirm(LL('اجازه‌ی دسترسی به موقعیت داده نشده است. تنظیمات برنامه باز شود؟','Location permission is not granted. Open app settings?')))A.appSettings&&A.appSettings()}
 else alert(LL('موقعیت هنوز پیدا نشد. کنار پنجره یا فضای باز بروید و دوباره «موقعیت من» را بزنید.','Position not found yet. Move near a window or outdoors and tap “My location” again.'));
};

/* ---------- province names along the flight arc (only when saved from a successful online update) ---------- */
const _ftBase=window.FlightTile;
window.FlightTile=function(){
 let h=_ftBase();if(!(FL.start&&FL.dur))return h;
 const raw=ld('wxraw',null),fl=S.flight||{};let labels='';
 if(raw&&raw.prov&&raw.a==fl.f&&raw.b==fl.t&&raw.prov.route==fl.f+'-'+fl.t){
  let L=raw.prov.list;if(L.length>8){const st=L.length/8;L=[...Array(8)].map((_,i)=>L[Math.floor(i*st)])}
  labels=L.map((p,i)=>{const t=p.t,u=1-t,x=u*u*24+2*u*t*160+t*t*296,y=u*u*62+2*u*t*(-16)+t*t*62;
   return `<text class="fpv" data-t="${t}" x="${Math.max(28,Math.min(292,x)).toFixed(1)}" y="${Math.min(82,y+10+(i%2)*9).toFixed(1)}" font-size="7.5" fill="#fff" text-anchor="middle" opacity=".55">${esc(p.n)}</text>`}).join('')}
 return h.replace('viewBox="0 0 320 76"','viewBox="0 0 320 88"').replace('height:84px','height:96px').replace('<g id="fplane">',labels+'<g id="fplane">');
};
setInterval(()=>{const pl=$('#fplane');if(!pl||!FL.start)return;const p=Math.min(1,(Date.now()-FL.start)/(FL.dur*60000));document.querySelectorAll('.fpv').forEach(e=>e.setAttribute('opacity',p>=+e.dataset.t?'1':'.55'))},1000);
Object.assign(HP,{
 home:H('صفحه اول','Home',
 '<b>کاشی مدت پرواز:</b> قبل از پرواز مدت را (ساعت و دقیقه) وارد کنید و «شروع پرواز» را بزنید. هواپیما از مبدا به سمت مقصد حرکت می‌کند و زمان باقی‌مانده و مدت پرواز زیر آن نمایش داده می‌شود. «پایان» آن را متوقف می‌کند. اگر قبل از پرواز در صفحه‌ی هواشناسی «دریافت اطلاعات» را با اینترنت زده باشید، نام استان‌های مسیر هم روی مسیر هواپیما نوشته می‌شود و با رسیدن هواپیما پررنگ می‌شود؛ اگر به‌روزرسانی انجام نشده باشد، چیزی نوشته نمی‌شود. بنر و این کاشی ثابت هستند و بقیه کاشی‌ها اسکرول می‌شوند.',
 '<b>Flight tile:</b> before the flight enter the duration (hours and minutes) and tap “Start flight”. A plane flies from origin to destination while the remaining time and total duration are shown below it. “End” stops it. If you tapped “Fetch briefing” in the Weather page with internet before the flight, the names of the provinces along the route are written on the plane’s path and get brighter as the plane reaches them; with no successful update nothing is shown. The banner and this tile stay fixed while the other tiles scroll.'),
 lib:H('کتابخانه','Library',
 'دو کتاب COM و CCQRH همیشه بالا و شاخص هستند. با زدن روی جلد، فایل اصلی با برنامه‌ی PDF گوشی باز می‌شود؛ دکمه‌ی «جستجو در متن» جستجوی آفلاین کل متن آن کتاب را باز می‌کند. با ＋ بالای صفحه هر فایل PDF دیگر را از حافظه گوشی اضافه کنید: فایل جابه‌جا یا کپی نمی‌شود و فقط جلد و میانبرش در کتابخانه می‌ماند و هر وقت لازم شد از جای خودش باز می‌شود. زیر «کتاب‌های من» می‌توانید جستجو و مرتب‌سازی (اخیراً باز شده / نام / تاریخ افزودن) کنید. دکمه‌ی ⋯ زیر هر کتاب برای تغییر نام یا حذف از کتابخانه است (فایل پاک نمی‌شود). اگر فایل جابه‌جا یا پاک شده باشد، علامت ! روی جلد می‌آید. نسخه‌ی جدید COM و CCQRH را از تنظیمات بارگذاری کنید.',
 'COM and CCQRH are always on top and prominent. Tap a cover to open the original file in your phone’s PDF app; the “Search text” button opens the offline full-text search of that book. Use ＋ on top to add any other PDF from the phone: the file is not moved or copied, only its cover and shortcut stay in the library and it opens from its own location when needed. Under “My books” you can search and sort (recently opened / title / date added). The ⋯ button under a book renames it or removes it from the library (the file is not deleted). A ! on a cover means the file was moved or deleted. Upload new versions of COM and CCQRH in Settings.'),
 docs:H('جستجوی متن','Text search',
 'کلمه را بنویسید تا در کل متن این کتاب به‌صورت آفلاین جستجو شود. روی نتیجه بزنید تا متن همان صفحه باز شود. «باز کردن PDF» فایل اصلی را با برنامه‌ی PDF گوشی باز می‌کند، بدون تغییر در صفحه‌ها و فرمت. نسخه‌ی جدید را از تنظیمات ← به‌روزرسانی COM / CCQRH با انتخاب فایل PDF بارگذاری کنید؛ نام نسخه‌ی جدید بالای صفحه جایگزین می‌شود.',
 'Type a word to search the full text of this book offline. Tap a result to read that page. “Open PDF” opens the original file in your phone’s PDF app with pages and layout unchanged. Upload a newer version in Settings → Update COM / CCQRH by choosing the PDF file; the new version’s name replaces the title on top.')
});
HP.wx.fa=HP.wx.fa.replace('برای تلاطم رسمی از کابین خلبان بپرسید.','برای تلاطم رسمی از کابین خلبان بپرسید. همچنین «استان‌های مسیر» نمایش داده می‌شود و روی کاشی مدت پرواز هم می‌آید.');
HP.wx.en=HP.wx.en.replace('Ask the flight deck for official turbulence information.','Ask the flight deck for official turbulence information. “Provinces along the route” are listed too and also appear on the flight tile.');

/* ---------- announcement editor v2: add / delete / star announcements, ＋ between sentences ---------- */
const annPersist=()=>{sv('annData',ANN);S.annedited=true;save()};
PAGES.annedit=function(){
 const row=x=>`<div class="li" style="cursor:default;gap:8px"><span onclick="annEd('${x.id}')" style="flex:1;direction:auto;text-align:start;cursor:pointer">${esc(x.title)}</span>
  <div onclick="annStar('${x.id}')" style="color:${x.freq?'#f5a524':'var(--mt)'};cursor:pointer;padding:4px"><svg width="22" height="22" viewBox="0 0 24 24" fill="${x.freq?'#f5a524':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">${ICO.star}</svg></div>
  <div onclick="annDel('${x.id}')" style="color:#ff5d73;cursor:pointer;padding:4px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg></div></div>`;
 const grp=['normal','emergency'].map(c=>`<h3 class="s">${t(c)}</h3>`+ANN.filter(x=>x.cat==c).map(row).join('')).join('');
 return hdr(LL('ویرایش انانس‌ها','Edit announcements'))+`<div class="card" style="font-size:12.5px;color:var(--mt);line-height:1.9">${LL('بعد از ویرایش، از تنظیمات «خروجی فایل» بگیرید و برای مهمانداران بفرستید. ستاره، انانس را به پرکاربردها اضافه یا حذف می‌کند.','After editing, use “Export file” in Settings and send the file to the crew. The star adds or removes an announcement from Frequent.')}</div>
 <div class="row" style="margin-bottom:6px"><button class="btn" style="flex:1" onclick="annAdd('normal')">＋ ${t('normal')}</button><button class="btn g" style="flex:1" onclick="annAdd('emergency')">＋ ${t('emergency')}</button></div>`+grp;
};
window.annAdd=function(cat){const id='u'+Date.now();ANN.push({id,cat,title:LL('انانس جدید','New announcement'),en:[''],fa:[''],freq:false});annPersist();annEd(id)};
window.annStar=function(id){const x=ANN.find(a=>a.id==id);x.freq=!x.freq;const i=S.fav.indexOf(id);if(x.freq&&i<0)S.fav.push(id);if(!x.freq&&i>=0)S.fav.splice(i,1);annPersist();render()};
window.annDel=function(id){const x=ANN.find(a=>a.id==id);if(!x||!confirm(LL('انانس «'+x.title+'» حذف شود؟','Delete “'+x.title+'”?')))return;ANN.splice(ANN.indexOf(x),1);S.fav=S.fav.filter(i=>i!=id);annPersist();render()};
PAGES.annedp=function(){
 const plus=(l,i)=>`<div style="text-align:center;margin:-3px 0 5px"><button class="chip" style="padding:0 16px;font-size:16px;line-height:22px" onclick="ED['${l}'].splice(${i},0,'');render()">＋</button></div>`;
 const blk=l=>ED[l].map((p,i)=>plus(l,i)+`<div style="display:flex;gap:6px;margin-bottom:4px"><textarea rows="3" dir="${l=='fa'?'rtl':'ltr'}" oninput="ED['${l}'][${i}]=this.value;agr(this)">${esc(p)}</textarea><button class="chip" onclick="ED['${l}'].splice(${i},1);render()">✕</button></div>`).join('')+plus(l,ED[l].length);
 return hdr(LL('ویرایش','Edit'))+`<div class="card"><label>${LL('عنوان','Title')}</label><input value="${esc(ED.title)}" oninput="ED.title=this.value"></div>
 <div class="card" style="font-size:12px;color:var(--mt);line-height:1.9">${LL('جای خالی: ___ — جمله اختیاری (کم‌رنگ): {{متن}} — با ＋ بین هر دو جمله، جمله‌ی تازه اضافه کنید.','Blank: ___ — optional (faded) text: {{text}} — use ＋ between sentences to insert a new one.')}</div>
 <h3 class="s">فارسی</h3>${blk('fa')}<h3 class="s">English</h3>${blk('en')}<button class="btn w" style="margin-top:14px" onclick="annSaveEd()">${t('save')}</button>`;
};
const _annImp=window.annImport;
window.annImport=function(t_,s_){_annImp(t_,s_);ANN.filter(x=>x.freq).forEach(x=>{if(!S.fav.includes(x.id))S.fav.push(x.id)});save()};
