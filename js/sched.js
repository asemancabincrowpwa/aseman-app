(function(){
const EX="var r=[];document.querySelectorAll('tr,[role=row]').forEach(function(e){if(!e.getClientRects().length)return;var c=[].map.call(e.querySelectorAll('th,td,[role=cell],[role=gridcell],[role=columnheader]'),function(x){return x.innerText.replace(/\\s+/g,' ').trim()});if(c.join(''))r.push(c.join('\\t'))});var t=r.length?r.join('\\n'):document.body.innerText;";
const BM='javascript:(function(){'+EX+"navigator.clipboard.writeText(t).then(function(){alert('برنامه کپی شد')},function(){prompt('کپی کنید',t)})})()";
const say=m=>alert(m);
PAGES.sched=()=>hdr(LL('افزودن برنامه','Add schedule'))+`<button class="btn w" style="margin-bottom:10px" onclick="schedBm()">${LL('کپی دکمه‌ی خواندن برنامه','Copy the reader bookmark')}</button><button class="btn g w" style="margin-bottom:10px" onclick="window.open('https://acms.iaa.ir/')">${LL('باز کردن ACMS','Open ACMS')}</button><textarea id="stx" dir="auto" rows="4" style="width:100%" placeholder="${LL('متن برنامه را اینجا بچسبانید','Paste the schedule here')}"></textarea><button class="btn w" style="margin-top:8px" onclick="schedIn(document.getElementById('stx').value)">${LL('افزودن به تقویم پرواز','Add to flight calendar')}</button>`;
window.schedIn=t=>{if(!flImport(t))return say(LL('ابتدا باید وارد صفحه برنامه خود شوید','Open your schedule page first'));stack=['home','cal'];render();if(!A.calData)say(LL('برنامه شما به تقویم پروازی اضافه شد','Added to your flight calendar'))};
window.schedBm=()=>navigator.clipboard.writeText(BM).then(()=>say(LL('کپی شد. راهنمای (؟) را ببینید.','Copied. See help (?).')),()=>prompt('',BM));
HP.sched={title:{fa:'افزودن برنامه',en:'Add schedule'},fa:'• «کپی دکمه‌ی خواندن برنامه» را بزنید.<br>• در مرورگر یک نشانک بسازید و متن کپی‌شده را به‌جای آدرس آن بچسبانید.<br>• در ACMS وارد صفحه‌ی برنامه‌ی خود شوید و نشانک را اجرا کنید.<br>• متن را اینجا بچسبانید و «افزودن به تقویم پرواز» را بزنید.',en:'• Copy the reader bookmark and save it as a browser bookmark.<br>• Run it on your ACMS schedule page, then paste here.'};
/* ACMS tiles: 1 is the personal schedule, 2 the company one */
T.acms1={fa:'ACMS',en:'ACMS',ar:'ACMS'};TL.acms1[2]=LL('برنامه‌ی شخصی','My schedule');if(TL.acms2)TL.acms2[2]=LL('برنامه‌ی شرکت','Company schedule');
const ic=p=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>',cal='<path d="M11 21H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2M3 10h18M8 3v4M16 3v4"/>';
const h0=AFTER.home;AFTER.home=a=>{h0&&h0(a);const set=(id,p)=>{const i=document.querySelector('.tile[data-id='+id+'] .ic');if(i)i.innerHTML=ic(p)};
 set('acms1',cal+'<circle cx="17" cy="15" r="2.4"/><path d="M12.8 22a4.3 4.3 0 0 1 8.4 0"/>');set('acms2',cal+'<path d="M14 22v-9h7v9M13 22h9M16.5 16h2M16.5 19h2"/>')};
if(stack.length==1)render();
})();
