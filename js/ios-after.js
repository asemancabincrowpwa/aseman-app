/* ios-after.js: iPhone versions of the pages that used Android features (loaded last) */
(function(){
const L=IOS.L,H=(k,a,b)=>{if(HP[k]){HP[k].fa='• '+a.join('<br>• ');HP[k].en='• '+b.join('<br>• ')}};
const re=()=>render();
/* ---------- COM / CCQRH: imported once on each phone ---------- */
const NAMES={com:'COM',ccq:'CCQRH'},VAR={com:'COM',ccq:'CCQ'},HAVE={};
window.COM=[];window.CCQ=[];
const loadDocs=async()=>{for(const k in NAMES){try{const d=await IOS.get(k);if(d){HAVE[k]=d;window[VAR[k]]=d.pages;DLOW[k]=null}}catch(e){}}};
async function pdfLib(){await ljs('js/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc='js/pdf.worker.min.js'}
let libReady;const ensurePdf=()=>libReady||(libReady=(async()=>{await ljs('js/pdf.min.js');await ljs('js/pdf.worker.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc='js/pdf.worker.min.js'})());
const openData=async blob=>{await ensurePdf();return pdfjsLib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise};
window.docImport=k=>IOS.pick('application/pdf,.pdf',async file=>{
 const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.7);display:grid;place-items:center;padding:24px';
 ov.innerHTML=`<div class="card" style="background:var(--bg2);text-align:center"><b>${L('در حال آماده‌سازی…','Preparing…')}</b><div id="idp" style="font-size:22px;margin:12px 0;direction:ltr">0%</div><small>${L('برنامه را نبندید.','Keep the app open.')}</small></div>`;document.body.appendChild(ov);
 let step='read';
 try{
  const copy=new Blob([await file.arrayBuffer()],{type:'application/pdf'});
  step='pdf';
  const doc=await openData(copy),pages=[];
  doc.destroy();
  step='save';
  const rec={name:file.name,blob:copy,pages,date:new Date().toISOString().slice(0,10)};
  await IOS.set(k,rec);HAVE[k]=rec;window[VAR[k]]=pages;DLOW[k]=null;
  S.docs=S.docs||{};S.docs[k]={name:file.name,label:file.name.replace(/\.pdf$/i,'').replace(/_/g,' '),date:rec.date};save();re();
 }catch(e){alert(L('خواندن فایل یا ذخیره‌ی آن ناموفق بود.','Could not read or save the file.')+'\n['+step+': '+(e&&(e.name+' '+e.message)).slice(0,140)+']')}
 ov.remove();
});
window.docDelete=async k=>{if(!confirm(L('فایل از برنامه حذف شود؟','Remove this file from the app?')))return;await IOS.del(k);delete HAVE[k];window[VAR[k]]=[];DLOW[k]=null;if(S.docs)delete S.docs[k];save();re()};
const docsPage=PAGES.docs;
PAGES.docs=k=>{k=k||window.DK||'com';window.DK=k;return HAVE[k]?docsPage(k):hdr(NAMES[k])+`<div class="card" style="text-align:center;line-height:2">${L('فایل PDF '+NAMES[k]+' را یک بار وارد کنید.','Import the '+NAMES[k]+' PDF once.')}<button class="btn w" style="width:100%;margin-top:10px" onclick="docImport('${k}')">${L('انتخاب فایل','Choose file')}</button></div>`};
const docsAfter=AFTER.docs;AFTER.docs=k=>{if(HAVE[window.DK])docsAfter(k)};
const APPLE=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
IOS.openDoc=(k,page)=>HAVE[k]?viewer(HAVE[k].blob,HAVE[k].name,page):docImport(k);
/* ---------- PDF reader ---------- */
async function viewer(blob,name,start){
 const v=document.createElement('div');v.id='pdfv';v.style.cssText='position:fixed;inset:0;z-index:85;background:#444;display:flex;flex-direction:column;direction:ltr';
 const b='border:0;border-radius:10px;padding:8px 12px;font:inherit;background:var(--cd);color:var(--tx)';
 v.innerHTML=`<div style="display:flex;gap:6px;align-items:center;background:var(--bg2);color:var(--tx);padding:calc(env(safe-area-inset-top,0px) + 8px) 8px 8px"><button style="${b}" data-a="x">✕</button><input type="number" inputmode="numeric" style="width:70px;text-align:center;padding:6px"><span></span><div style="flex:1"></div><button style="${b}" data-a="-">A−</button><button style="${b}" data-a="+">A+</button><button style="${b}" data-a="s">${APPLE?'Books':'⇪'}</button></div><div style="flex:1;overflow:auto;-webkit-overflow-scrolling:touch"></div>`;
 document.body.appendChild(v);
 const box=v.lastElementChild,inp=v.querySelector('input'),tot=v.querySelector('span');let doc,io,zoom=1;
 /* every book opens where it was closed */
 const posKey='pos:'+name+':'+blob.size,saved=ld(posKey,null)||{};zoom=saved.z||1;let ready=false;
 const savePos=()=>{const e=ready&&box.children[cur-1];if(e)sv(posKey,{p:cur,f:Math.max(0,Math.min(1,(box.scrollTop-(e.offsetTop-box.offsetTop))/e.offsetHeight)),z:zoom})};
 const onHide=()=>savePos();document.addEventListener('visibilitychange',onHide);window.addEventListener('pagehide',onHide);let timer=0;
 try{doc=await openData(blob)}catch(e){v.remove();alert(L('فایل باز نشد.','Cannot open the file.'));return}
 tot.textContent='/ '+doc.numPages;const first=await doc.getPage(1),vp=first.getViewport({scale:1}),ratio=vp.height/vp.width;
 const go=n=>{n=Math.max(1,Math.min(doc.numPages,n|0));const e=box.children[n-1];if(e)box.scrollTop=e.offsetTop-box.offsetTop;inp.value=n};
 const draw=async e=>{if(e.firstChild)return;const c=document.createElement('canvas');e.appendChild(c);const p=await doc.getPage(+e.dataset.n),v0=p.getViewport({scale:1}),_h=e.style.height=e.clientWidth*v0.height/v0.width+'px',w=e.clientWidth,s=w/p.getViewport({scale:1}).width,d=Math.min(2,devicePixelRatio||1,2000/w),q=p.getViewport({scale:s*d});c.width=q.width;c.height=q.height;c.style.cssText='display:block;width:100%;height:auto;border-radius:0;background:#fff';if(c.parentNode!==e)return;e._job=p.render({canvasContext:c.getContext('2d'),viewport:q});e._job.promise.catch(()=>{})};
 const build=n=>{if(io)io.disconnect();box.innerHTML='';
  /* only pages near the screen keep a canvas: iPhone has a small canvas memory limit */
  io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)draw(x.target);else if(x.target.firstChild){if(x.target._job){x.target._job.cancel();x.target._job=null}x.target.firstChild.width=0;x.target.innerHTML=''}}),{root:box,rootMargin:'600px 0px'});
  const W=box.clientWidth*zoom;for(let i=1;i<=doc.numPages;i++){const e=document.createElement('div');e.dataset.n=i;e.style.cssText=`width:${W}px;height:${W*ratio}px;margin:0 0 8px;background:#fff`;box.appendChild(e);io.observe(e)}
  go(n)};
 let cur=Math.min(doc.numPages,start>1?start:saved.p||1);box.onscroll=()=>{clearTimeout(timer);timer=setTimeout(savePos,300);const h=box.clientWidth*zoom*ratio+8;cur=Math.min(doc.numPages,Math.floor((box.scrollTop+h/3)/h)+1);if(document.activeElement!==inp)inp.value=cur};
 inp.onchange=()=>go(+inp.value);
 v.onclick=e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
  if(a=='x'){savePos();clearTimeout(timer);ready=false;document.removeEventListener('visibilitychange',onHide);window.removeEventListener('pagehide',onHide);io&&io.disconnect();doc.destroy();v.remove()}
  else if(a=='s')IOS.share(new File([blob],name,{type:'application/pdf'}));
  else{zoom=Math.max(1,Math.min(4,zoom+(a=='+'?.4:-.4)));build(cur)}};
 const first_=cur,frac=start>1?0:saved.f||0;build(cur);
 if(frac){const e=box.children[first_-1];box.scrollTop+=frac*e.offsetHeight}
 ready=true;
 /* pinch with two fingers to enlarge */
 let d0=0,k=1,cx=0,cy=0;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 box.style.touchAction='pan-x pan-y';
 box.addEventListener('touchstart',e=>{if(e.touches.length!=2)return;const r=box.getBoundingClientRect();d0=dist(e.touches);k=1;cx=(e.touches[0].clientX+e.touches[1].clientX)/2-r.left;cy=(e.touches[0].clientY+e.touches[1].clientY)/2-r.top},{passive:true});
 box.addEventListener('touchmove',e=>{if(!d0||e.touches.length!=2)return;e.preventDefault();k=Math.max(1/zoom,Math.min(4/zoom,dist(e.touches)/d0));
  for(const p of box.children){p.style.transformOrigin=`${box.scrollLeft+cx-p.offsetLeft+box.offsetLeft}px ${box.scrollTop+cy-p.offsetTop+box.offsetTop}px`;p.style.transform=`scale(${k})`}},{passive:false});
 box.addEventListener('touchend',e=>{if(!d0||e.touches.length>1)return;d0=0;if(Math.abs(k-1)<.04){for(const p of box.children)p.style.transform='';return}
  const x=(box.scrollLeft+cx)*k-cx,y=(box.scrollTop+cy)*k-cy;zoom*=k;build(cur);box.scrollLeft=x;box.scrollTop=y});
}
/* ---------- library ---------- */
const BK=()=>ld('ioslib',[]),BS=a=>sv('ioslib',a);
window.libAdd=()=>IOS.pick('application/pdf,.pdf',async f=>{
 try{f=new File([await f.arrayBuffer()],f.name,{type:'application/pdf'});const doc=await openData(f),p=await doc.getPage(1),vp=p.getViewport({scale:1}),q=p.getViewport({scale:240/vp.width}),c=document.createElement('canvas');c.width=q.width;c.height=q.height;await p.render({canvasContext:c.getContext('2d'),viewport:q}).promise;
  const id='b'+Date.now();await IOS.set(id,f);const a=BK();a.push({id,title:f.name.replace(/\.pdf$/i,''),cover:c.toDataURL('image/jpeg',.7),added:Date.now()});BS(a);doc.destroy();re();
 }catch(e){alert(L('افزودن فایل ناموفق بود.','Could not add the file.'))}
});
window.libOpen=async id=>{const x=BK().find(b=>b.id==id),f=await IOS.get(id);if(f)viewer(f,x.title+'.pdf',1);else alert(t('lmiss'))};
window.libMenu=id=>{const x=BK().find(b=>b.id==id);IOS.sheet(x.title,[
 [L('تغییر نام','Rename'),()=>{const n=prompt(t('lren'),x.title);if(n&&n.trim()){BS(BK().map(b=>b.id==id?{...b,title:n.trim()}:b));re()}}],
 [t('lrem'),async()=>{if(confirm(L('کتاب از برنامه حذف شود؟','Remove the book from the app?'))){await IOS.del(id);BS(BK().filter(b=>b.id!=id));re()}}]])};
PAGES.lib=()=>{
 const main=['com','ccq'].map(k=>`<div style="flex:1;min-width:0;text-align:center"><div class="book" style="background-image:url(img/cover_${k}.jpg)" onclick="IOS.openDoc('${k}',1)"></div><div style="margin-top:10px;font-weight:800">${NAMES[k]}</div>${HAVE[k]?'':`<button class="chip" style="margin-top:6px;font-size:12px" onclick="docImport('${k}')">${L('وارد کردن فایل','Import file')}</button>`}${HAVE[k]?`<button class="chip on" style="margin:6px 0 0;font-size:11px;display:block;margin-inline:auto" onclick="docImport('${k}')">${L('تغییر فایل','Change file')}</button>`:''}</div>`).join('');
 const other=BK().map(x=>`<div style="min-width:0;text-align:center"><div class="book sm" style="background-image:url(${x.cover})" onclick="libOpen('${x.id}')"></div><div style="font-size:12px;height:36px;overflow:hidden;margin-top:6px">${esc(x.title)}</div><button class="chip" style="font-size:11px;padding:3px 10px" onclick="libMenu('${x.id}')">⋯</button></div>`).join('');
 return hdr(t('lib'),`<div class="ib" onclick="libAdd()" style="font-size:24px;font-weight:700">＋</div>`)+`<h3 class="s">${t('lmain')}</h3><div style="display:flex;gap:18px;padding:6px">${main}</div><h3 class="s" style="margin-top:22px">${t('lother')}</h3><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px 12px">${other}</div>`;
};
/* ---------- wake-up alarms through the Shortcuts app ---------- */
const SC='AsemanAlarm',p2=n=>String(n).padStart(2,'0'),times=a=>[0,5,10].map(k=>{const m=a.h*60+a.m+k;return p2(Math.floor(m/60)%24)+':'+p2(m%60)});
window.iosAlarm=()=>{const v=$('#at').value;if(!v)return;const [h,m]=v.split(':').map(Number);S.alarm={h,m};save();location.href='shortcuts://run-shortcut?name='+SC+'&input=text&text='+encodeURIComponent(times({h,m}).join(','));setTimeout(re,500)};
PAGES.alarm=()=>hdr(t('alarm'))+`<div class="card"><label>${t('at')}</label><input id="at" type="time" value="${S.alarm?times(S.alarm)[0]:'05:30'}" style="font-size:30px;text-align:center"><button class="btn w" style="width:100%;margin-top:10px" onclick="iosAlarm()">${L('ساخت سه آلارم','Create three alarms')}</button>${S.alarm?`<p style="text-align:center;direction:ltr">${times(S.alarm).join('  ·  ')}</p>`:''}</div>
<div class="card" style="line-height:2;font-size:13.5px"><b>${L('تنظیم اولیه (فقط یک بار)','One-time setup')}</b><br>${L('۱. برنامه‌ی Shortcuts را باز کنید و میان‌بر تازه‌ای با نام دقیق <bdi>AsemanAlarm</bdi> بسازید.<br>۲. عمل <bdi>Split Text</bdi> را اضافه کنید: ورودی <bdi>Shortcut Input</bdi>، جداکننده <bdi>Custom</bdi> و علامت <bdi>,</bdi><br>۳. عمل <bdi>Repeat with Each</bdi> را روی نتیجه اضافه کنید.<br>۴. داخل حلقه، عمل <bdi>Create Alarm</bdi> را بگذارید و زمان را <bdi>Repeat Item</bdi> انتخاب کنید.','1. In Shortcuts, create a shortcut named exactly AsemanAlarm.<br>2. Add “Split Text”: input Shortcut Input, separator Custom “,”.<br>3. Add “Repeat with Each”.<br>4. Inside it add “Create Alarm” with time = Repeat Item.')}<br><br>${L('پس از ساخت، برنامه‌ی Clock را بررسی کنید. آلارم‌های قدیمی را همان‌جا پاک کنید.','Then check the Clock app, and delete old alarms there.')}</div>`;
/* ---------- passenger count: big tap areas instead of volume keys ---------- */
PAGES.pax=()=>{const card=(k,n,id,c,label)=>`<button onclick="paxKey('${k}')" style="border:2px solid ${c};border-radius:22px;background:var(--cd);color:var(--tx);font:inherit;padding:22px 4px;touch-action:manipulation"><div>${label} ＋</div><b id="${id}" style="font-size:64px;color:${c}">${n}</b></button>`;
 return hdr(t('pax'))+`<div class="card" style="text-align:center"><small style="color:var(--mt)">${t('total')}</small><div id="pxt" style="font-size:90px;font-weight:800;line-height:1.05">${PX.a+PX.i}</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">${card('a',PX.a,'pxa','#19c37d',t('adults'))}${card('i',PX.i,'pxi','#f5a524',t('infants'))}</div><div class="row"><button class="btn g" onclick="paxUndo()">${t('undo')}</button><button class="btn g" onclick="if(confirm(t('sure'))){PX={a:0,i:0,h:[]};sv('pax',PX);render()}">${t('reset')}</button></div>`};
/* the wake-up tile is hidden for now on iPhone (tile and its help entry) */
{const i=DEF.indexOf('alarm');if(i>=0)DEF.splice(i,1);delete HP.alarm}
/* Portal and ACMS 1 trade places (also once in an order the person has already arranged) */
{const sw=a=>{const i=a.indexOf('portal'),j=a.indexOf('acms1');if(i>=0&&j>=0){a[i]='acms1';a[j]='portal'}};sw(DEF);tileOrder();if(!S.swapP){if(S.order)sw(S.order);S.swapP=1;save()}}
/* web app: a single ACMS tile */
{const i=DEF.indexOf('acms2');if(i>=0)DEF.splice(i,1);TL.acms1[2]='Login';T.acms1={fa:'ACMS',en:'ACMS',ar:'ACMS'}}
TL.pax[2]='Adult · Infant';TL.alarm[2]='Shortcuts · +5 · +10';
/* ---------- reports: print and e-mail both go through the share sheet ---------- */
/* airplane-mode reminder: a web app cannot open the phone settings */
T.off2={fa:'حالت پرواز را از منوی تنظیمات سریع گوشی روشن کنید.',en:'Turn on airplane mode from your phone’s quick settings.',ar:'فعّل وضع الطيران من الإعدادات السريعة في الهاتف.'};
TF.sent={fa:'PDF آماده شد. «ارسال / چاپ» را بزنید و برنامه‌ی ایمیل یا Print را انتخاب کنید.',en:'PDF ready. Tap “Send / print”, then choose your email app or Print.'};
/* ---------- settings: remove what has no meaning on iPhone ---------- */
const setAfter=AFTER.set;
AFTER.set=function(a){setAfter&&setAfter(a);
 const rm=e=>e&&e.remove();
 const f=document.querySelector('[onclick*="forgetAcms"]');if(f){const row=f.parentNode;rm(row.previousElementSibling);rm(row)}
 rm(document.querySelector('[onclick*="A.exit"]'));
 const u=$('#annurl');if(u){let n=u;const par=u.parentNode,kids=[...par.children],i=kids.indexOf(u);kids.slice(Math.max(0,i-1),i+2).forEach(rm)}
};
HP.set.bk={fa:'داده‌ها فقط روی همین گوشی هستند. گاهی بکاپ بگیرید و در Files یا Drive نگه دارید. فایل‌های PDF در بکاپ نیستند.',en:'Data stays on this phone only. Back up now and then to Files or Drive. PDF files are not included.'};
H('alarm',['ساعت را تعیین کنید؛ سه آلارم (همان ساعت، 5 و 10 دقیقه بعد) از طریق Shortcuts ساخته می‌شود.','پس از تنظیم، برنامه‌ی Clock را بررسی کنید.','آلارم‌های قبلی را در Clock پاک کنید.'],['Set a time; three alarms (on time, +5, +10) are made through Shortcuts.','Check the Clock app afterwards.','Delete old alarms in Clock.']);
H('pax',['روی «بزرگسال» یا «نوزاد» بزنید تا شمرده شود.','«برگشت» آخرین شمارش را لغو و «صفر کردن» همه را پاک می‌کند.'],['Tap Adults or Infants to count.','Undo cancels the last count; Reset clears all.']);
H('rep',['ایمیل گیرنده را بالای صفحه‌ی گزارش‌نویسی وارد کنید.','فرم را پر کنید؛ خودکار ذخیره می‌شود.','تاریخ را از تقویم شمسی انتخاب کنید.','«چاپ / ارسال» را بزنید، ایمیل گیرنده را کپی کنید، سپس «ارسال / چاپ PDF» را بزنید.','در برنامه‌ی ایمیل، نشانی کپی‌شده را جای‌گذاری کنید.'],['Enter the recipient email at the top of the Reports page.','Fill the form; it saves automatically.','Pick dates from the Shamsi calendar.','Tap “Print / send”, copy the recipient, then tap “Send / print PDF”.','Paste the address in your email app.']);
H('lib',['پس از دانلود COM و CCQRH، دکمه‌ی «تغییر فایل» زیر کتاب مربوطه را بزنید و کتاب را از گوشی وارد برنامه کنید. برای وارد کردن کتاب‌های دیگر، دکمه‌ی ＋ بالای صفحه را بزنید و کتاب‌ها را به کتابخانه اضافه کنید.','برای رفتن به صفحه‌ی دلخواه، روی شماره‌ی صفحه بزنید.','با ⋯ نام کتاب را تغییر دهید یا آن را از کتابخانه حذف کنید (فایل اصلی پاک نمی‌شود).'],['After downloading COM and CCQRH, tap “Change file” under the book and import it from your phone. Use ＋ at the top to add other books.','Tap the page number to jump to a page.','⋯ renames a book or removes it from the library (the original file is kept).']);
H('set',['برای ACMS و پورتال VPN را خاموش کنید. اگر مرورگر پرسید، می‌توانید رمز را ذخیره کنید.','ویرایش انانس‌ها فقط برای اپراتور مجاز است؛ مهمانداران فایل او را وارد کنند.','برای تماس، از دکمه‌های بخش «درباره» استفاده کنید.'],['Turn VPN off for ACMS and Portal. Your browser can save the password.','Only the authorised operator edits announcements.','Use the buttons under “About” to get in touch.']);
H('compass',['عقربه‌ی قرمز شمال و عقربه‌ی سبز قبله را نشان می‌دهد.','شهر را انتخاب کنید یا «موقعیت من» را بزنید تا قبله و اوقات شرعی نمایش داده شود.','اگر گوشی برای حسگر حرکت اجازه خواست، قبول کنید.','عقربه‌ها تقریبی‌اند؛ گوشی را صاف نگه دارید.'],['Red points north, green to the qibla.','Pick a city or tap My location for qibla and prayer times.','Allow the motion sensor if asked.','Readings are approximate; hold the phone flat.']);
/* ---------- first run: how to install ---------- */
const installed=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
if(!installed){let shown=false;const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua);
 const offer=()=>{if(shown)return;if($('#splash')){setTimeout(offer,800);return}shown=true;
  if(IOS.prompt)IOS.sheet(L('برنامه را روی گوشی نصب کنید تا آیکون داشته باشد و بدون اینترنت هم باز شود.','Install the app to get an icon and use it offline.'),[[L('نصب برنامه','Install app'),()=>{IOS.prompt.prompt();IOS.prompt=null}]]);
  else IOS.sheet(ios?L('برای نصب: در Safari دکمه‌ی Share را بزنید و «Add to Home Screen» را انتخاب کنید. فایل‌ها را بعد از نصب، داخل خود برنامه وارد کنید.','To install: in Safari tap Share, then “Add to Home Screen”. Import files after installing, inside the app.')
   :L('برای نصب: منوی مرورگر (⋮) را بزنید و «Install app» یا «Add to Home screen» را انتخاب کنید.','To install: open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.'),[])};
 window.addEventListener('can-install',()=>setTimeout(offer,500));setTimeout(offer,6000);
}
/* tell the person when everything needed offline has been saved on the phone */
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.ready.then(()=>{if(localStorage.getItem('offok'))return;localStorage.setItem('offok','1');
 const d=document.createElement('div');d.id='offok';d.textContent=L('✓ برنامه برای استفاده‌ی آفلاین ذخیره شد','✓ Saved for offline use');d.style.cssText='position:fixed;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);z-index:98;background:#127a4b;color:#fff;border-radius:14px;padding:12px;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),5000)});
loadDocs().then(()=>{if(['home','lib','set'].includes(stack[stack.length-1]))re()});
/* ---------- phone back button: keep one browser history entry for every page or window that is open ---------- */
let pushed=0;
/* mark the airplane-mode reminder so that Back can close it */
const ask=window.askOffline;if(ask)askOffline=function(){ask();const n=$('#o_n');if(n)n.closest('div[style*="z-index"]').classList.add('offpop')};
const OVER='.sheet,#jcal,#pdfv,#hlp,.offpop',depth=()=>stack.length-1+document.querySelectorAll(OVER).length;
document.addEventListener('click',()=>setTimeout(()=>{while(pushed<depth())history.pushState({n:++pushed},'')},0),true);
function closeTop(){
 const o=document.querySelector('.offpop');if(o){o.querySelector('#o_n').click();o.remove();return true}
 const sh=document.querySelector('.sheet');if(sh){sh.remove();return true}
 const c=$('#jcal');if(c){c.remove();return true}
 const v=document.querySelector('#pdfv [data-a=x]');if(v){v.click();return true}
 return !!(window.onBack&&onBack());
}
window.addEventListener('popstate',()=>{if(pushed>0)pushed--;if(!closeTop()&&pushed>0)history.back()});
})();
