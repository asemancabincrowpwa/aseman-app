(function(){
const say=m=>alert(m);
let opened=false;
PAGES.sched=()=>hdr(LL('افزودن برنامه','Add schedule'))+`<div class="card" dir="${S.ui=='fa'?'rtl':'ltr'}" style="font-size:14px;line-height:2">${LL('۱- ابتدا دکمه‌ی «باز کردن ACMS» را بزنید و وارد صفحه‌ی برنامه‌ی خود شوید.<br>۲- سپس کل صفحه را انتخاب و کپی کنید.<br>۳- به همین صفحه بازگردید و دکمه‌ی «چسباندن و افزودن» را بزنید.','1- Tap “Open ACMS” and go to your schedule page.<br>2- Select the whole page and copy it.<br>3- Come back and tap “Paste and add”.')}</div><button class="btn w" style="margin-bottom:8px" onclick="schedOpen()">${LL('باز کردن ACMS','Open ACMS')}</button><button class="btn w" style="margin-bottom:8px" onclick="schedPaste()">${LL('چسباندن و افزودن','Paste and add')}</button><textarea id="stx" hidden dir="auto" rows="3" style="width:100%" placeholder="${LL('اینجا Paste کنید','Paste here')}" onpaste="setTimeout(()=>schedIn(this.value),50)"></textarea>`;
window.schedOpen=()=>{opened=true;window.open('https://acms.iaa.ir/')};
window.schedPaste=async()=>{try{schedIn(await navigator.clipboard.readText())}catch(e){const x=document.getElementById('stx');x.hidden=false;x.focus();say(LL('در کادر انگشت را نگه دارید و Paste را بزنید','Long-press the box and tap Paste'))}};
/* back from ACMS: add by itself when the browser lets us read the clipboard */
document.addEventListener('visibilitychange',async()=>{if(document.visibilityState!='visible'||!opened||stack[stack.length-1]!='sched')return;try{const t=await navigator.clipboard.readText();if(flImport(t)){opened=false;stack=['home','cal'];render();changed();say(LL('برنامه شما به تقویم پروازی اضافه شد','Added to your flight calendar'))}}catch(e){}});
const changed=()=>{const d=document.createElement('div'),n=window.flChanged;d.textContent=n?LL(`برنامه به‌روز شد: ${n.toLocaleString('fa-IR')} روز تغییر کرد`,`Schedule updated: ${n} day(s) changed`):LL('برنامه نسبت به دفعه‌ی قبل تغییری نداشت','No change since last time');d.style.cssText='position:fixed;left:16px;right:16px;bottom:24px;z-index:70;padding:14px;border-radius:16px;background:#12204a;color:#fff;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),5000)};
window.schedIn=t=>{if(!flImport(t))return say(LL('ابتدا باید وارد صفحه برنامه خود شوید','Open your schedule page first'));stack=['home','cal'];render();changed();if(!A.calData)say(LL('برنامه شما به تقویم پروازی اضافه شد','Added to your flight calendar'))};
HP.sched={title:{fa:'افزودن برنامه',en:'Add schedule'},fa:'• ابتدا دکمه‌ی «باز کردن ACMS» را بزنید و وارد صفحه‌ی برنامه‌ی خود شوید.<br>• سپس کل صفحه را انتخاب و کپی کنید.<br>• به همین صفحه بازگردید و دکمه‌ی «چسباندن و افزودن» را بزنید.',en:'• Open your ACMS schedule page, select the whole page and copy it.<br>• Come back and tap Paste and add.'};
/* ACMS tiles: 1 is the personal schedule, 2 the company one */
T.acms1={fa:'ACMS',en:'ACMS',ar:'ACMS'};TL.acms1[2]=LL('برنامه‌ی شخصی','My schedule');if(TL.acms2)TL.acms2[2]=LL('برنامه‌ی شرکت','Company schedule'),T.acms2={fa:'FleetWatch',en:'FleetWatch',ar:'FleetWatch'};
const ic=p=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>',cal='<path d="M11 21H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2M3 10h18M8 3v4M16 3v4"/>';
const h0=AFTER.home;AFTER.home=a=>{h0&&h0(a);const set=(id,p)=>{const i=document.querySelector('.tile[data-id='+id+'] .ic');if(i)i.innerHTML=ic(p)};
 set('acms1',cal+'<circle cx="17" cy="15" r="2.4"/><path d="M12.8 22a4.3 4.3 0 0 1 8.4 0"/>');const f=document.querySelector('.tile[data-id=acms2] .ic');if(f)f.innerHTML='<span style="display:block;width:30px;height:30px;background:currentColor;-webkit-mask:url(img/fleet.png) center/contain no-repeat;mask:url(img/fleet.png) center/contain no-repeat"></span>'};
/* notes and flight calendar share a row, the rest follows in a fixed order */
const WANT=['ann','wx','alarm','pax','acms1','cal','notes','acms2','rep','lib','portal','compass'],
 NOAL=['ann','wx','notes','pax','acms1','cal','lib','rep','portal','compass'];
const arrange=()=>{const has=id=>DEF.includes(id),w=(has('alarm')?WANT:NOAL).filter(has);return w.concat(DEF.filter(x=>!w.includes(x)&&x!='sched'))};
DEF.splice(0,DEF.length,...arrange());if(!S.order23){S.order=DEF.slice();S.order23=1;save()}
if(!DEF.includes('alarm')&&!S.order27){S.order=DEF.slice();S.order27=1;save()}
if(!S.order20){S.order=DEF.slice();S.order20=1;save()}
if(!S.order21){S.order=DEF.slice();S.order21=1;save()}
if(stack.length==1)render();
})();
