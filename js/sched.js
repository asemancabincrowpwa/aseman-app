(function(){
const say=m=>alert(m);
let opened=false;
PAGES.sched=()=>hdr(LL('افزودن برنامه','Add schedule'))+`<div class="card" style="font-size:13px;text-align:center;padding:10px">${LL('در صفحه‌ی برنامه: <b>Select All</b> ← <b>Copy</b>، بعد به اینجا برگردید.','On the schedule page: <b>Select All</b> → <b>Copy</b>, then come back.')}</div><button class="btn w" style="margin-bottom:8px" onclick="schedOpen()">${LL('۱. باز کردن ACMS','1. Open ACMS')}</button><button class="btn w" style="margin-bottom:8px" onclick="schedPaste()">${LL('۲. چسباندن و افزودن','2. Paste and add')}</button><textarea id="stx" dir="auto" rows="3" style="width:100%" placeholder="${LL('متن را اینجا بچسبانید','Paste here')}" onpaste="setTimeout(()=>schedIn(this.value),50)"></textarea><button class="btn g w" style="margin-top:8px" onclick="schedIn(document.getElementById('stx').value)">${LL('افزودن به تقویم پرواز','Add to flight calendar')}</button>`;
window.schedOpen=()=>{opened=true;window.open('https://acms.iaa.ir/')};
window.schedPaste=async()=>{try{schedIn(await navigator.clipboard.readText())}catch(e){document.getElementById('stx').focus();say(LL('در کادر انگشت را نگه دارید و Paste را بزنید','Long-press the box and tap Paste'))}};
/* back from ACMS: add by itself when the browser lets us read the clipboard */
document.addEventListener('visibilitychange',async()=>{if(document.visibilityState!='visible'||!opened||stack[stack.length-1]!='sched')return;try{const t=await navigator.clipboard.readText();if(flImport(t)){opened=false;stack=['home','cal'];render();say(LL('برنامه شما به تقویم پروازی اضافه شد','Added to your flight calendar'))}}catch(e){}});
window.schedIn=t=>{if(!flImport(t))return say(LL('ابتدا باید وارد صفحه برنامه خود شوید','Open your schedule page first'));stack=['home','cal'];render();if(!A.calData)say(LL('برنامه شما به تقویم پروازی اضافه شد','Added to your flight calendar'))};
HP.sched={title:{fa:'افزودن برنامه',en:'Add schedule'},fa:'• «باز کردن ACMS» را بزنید و وارد صفحه‌ی برنامه‌ی خود شوید.<br>• انگشت را روی صفحه نگه دارید، «Select All» و بعد «Copy» را بزنید.<br>• برگردید و «چسباندن و افزودن» را بزنید.',en:'• Open your ACMS schedule page, Select All, Copy.<br>• Come back and tap Paste and add.'};
/* ACMS tiles: 1 is the personal schedule, 2 the company one */
T.acms1={fa:'ACMS',en:'ACMS',ar:'ACMS'};TL.acms1[2]=LL('برنامه‌ی شخصی','My schedule');if(TL.acms2)TL.acms2[2]=LL('برنامه‌ی شرکت','Company schedule'),T.acms2={fa:'FleetWatch',en:'FleetWatch',ar:'FleetWatch'};
const ic=p=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>',cal='<path d="M11 21H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2M3 10h18M8 3v4M16 3v4"/>';
const h0=AFTER.home;AFTER.home=a=>{h0&&h0(a);const set=(id,p)=>{const i=document.querySelector('.tile[data-id='+id+'] .ic');if(i)i.innerHTML=ic(p)};
 set('acms1',cal+'<circle cx="17" cy="15" r="2.4"/><path d="M12.8 22a4.3 4.3 0 0 1 8.4 0"/>');const f=document.querySelector('.tile[data-id=acms2] .ic');if(f)f.innerHTML='<img src="img/fleet.png" alt="" style="width:34px;height:34px">'};
/* flight calendar sits on the same row as the flight notes */
const pair=a=>{const o=a.filter(x=>x!='cal'&&x!='sched');let n=o.indexOf('notes');if(n<0)return a;if(n%2){[o[n-1],o[n]]=[o[n],o[n-1]];n--}o.splice(n+1,0,'cal');return o};
DEF.splice(0,DEF.length,...pair(DEF));if(!S.calPair){S.order=pair(tileOrder());S.calPair=1;save()}
if(stack.length==1)render();
})();
