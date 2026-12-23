/* pwa.js — iPhone/web (PWA) layer: PDF viewer, report sending, compass permission, offline service worker, install hint, help texts */
const toast=m=>{const d=document.createElement('div');d.textContent=m;d.style.cssText='position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 24px);transform:translateX(-50%);background:#12254f;color:#fff;padding:11px 18px;border-radius:14px;z-index:90;font-size:14px;max-width:86%;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.35)';document.body.appendChild(d);setTimeout(()=>d.remove(),4500)};
window.toast=toast;
/* ---------- in-app PDF viewer (pdf.js, lazy pages) ---------- */
let PVZ=1,PVDOC=null,PVCUR=1,PVOBS=null;
PAGES.pdfv=function(arg){
 const [k,r]=arg.split(':');let title=k=='book'?((LBK().find(b=>b.id==r)||{}).title||''):dtitle(k);
 return hdr(esc(title))+`<div class="row" style="position:sticky;top:-6px;z-index:5;background:var(--bg);padding:6px 0 10px;gap:6px;flex-wrap:nowrap"><input id="pvn" type="number" inputmode="numeric" min="1" value="1" style="width:84px;text-align:center" onchange="pvGo(+this.value)"><span id="pvt" style="color:var(--mt);font-size:13px;white-space:nowrap"></span><div style="flex:1"></div><button class="chip" onclick="pvZoom(-.25)">−</button><button class="chip" onclick="pvZoom(.25)">＋</button></div><div id="pvs" style="overflow-x:auto"></div>`;
};
AFTER.pdfv=async function(arg){
 const [k,r]=arg.split(':'),box=$('#pvs');if(!box)return;
 try{if(PVDOC){try{PVDOC.destroy()}catch(e){}PVDOC=null}
  const blob=await IDB.get(k=='book'?'book:'+r:'doc:'+k);if(!blob){box.innerHTML='<p style="color:var(--mt)">'+(S.ui=='fa'?'فایل پیدا نشد.':'File not found.')+'</p>';return}
  const lib=await pdfjsReady();PVDOC=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise;
  PVCUR=k=='book'?1:Math.max(1,+r||1);const p1=await PVDOC.getPage(1),v=p1.getViewport({scale:1});window.PVASP=v.height/v.width;
  $('#pvt').textContent='/ '+PVDOC.numPages;$('#pvn').max=PVDOC.numPages;pvBuild(PVCUR);
 }catch(e){box.innerHTML='<p style="color:#ff5d73">'+esc(String(e&&e.message||e))+'</p>'}
};
function pvBuild(go_){
 const box=$('#pvs'),W=Math.min(innerWidth-32,900)*PVZ;box.innerHTML='';if(PVOBS)PVOBS.disconnect();
 PVOBS=new IntersectionObserver(es=>es.forEach(e=>{const d=e.target;if(e.isIntersecting){PVCUR=+d.dataset.p;const n=$('#pvn');if(n&&document.activeElement!==n)n.value=PVCUR;pvRender(d,W)}else pvClear(d)}),{root:$('#pg'),rootMargin:'700px 0px'});
 for(let i=1;i<=PVDOC.numPages;i++){const d=document.createElement('div');d.className='pvp';d.dataset.p=i;d.style.cssText=`width:${W}px;height:${Math.round(W*PVASP)}px;margin:0 auto 10px;background:#fff;border-radius:3px;box-shadow:0 3px 10px rgba(0,0,0,.25);position:relative`;box.appendChild(d);PVOBS.observe(d)}
 pvGo(go_||1);
}
async function pvRender(d,W){
 if(d.dataset.done||d.dataset.busy)return;d.dataset.busy=1;
 try{const pg=await PVDOC.getPage(+d.dataset.p),vp0=pg.getViewport({scale:1}),dpr=Math.min(devicePixelRatio||1,2),sc=W/vp0.width,vp=pg.getViewport({scale:sc*dpr});
  d.style.height=Math.round(W*vp0.height/vp0.width)+'px';const c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);c.style.cssText='width:100%;height:100%;display:block;border-radius:3px';
  await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;if(!d.isConnected)return;d.innerHTML='';d.appendChild(c);d.dataset.done=1;pg.cleanup()}catch(e){}
 delete d.dataset.busy;
}
function pvClear(d){if(d.dataset.done){d.innerHTML='';delete d.dataset.done}}
window.pvGo=function(n){const d=document.querySelector(`.pvp[data-p="${Math.max(1,Math.min(PVDOC?PVDOC.numPages:1,n||1))}"]`);if(d){d.scrollIntoView&&d.scrollIntoView({block:'start'});PVCUR=+d.dataset.p}};
window.pvZoom=function(dz){PVZ=Math.max(.6,Math.min(3,PVZ+dz));const cur=PVCUR;pvBuild(cur)};
/* ---------- send report: recipient suggestions + share sheet ---------- */
Android.email=function(to,subj,body,html,fname){
 const book=()=>ld('mailbook',[]),save_=a=>sv('mailbook',a.slice(0,8));
 const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:20px';
 const chips=()=>[...new Set([S.email,...book()].filter(Boolean))].map(a=>`<span class="chip" style="display:inline-flex;gap:8px;align-items:center;direction:ltr"><span onclick="document.getElementById('mto').value='${a.replace(/'/g,'')}'">${esc(a)}</span><b onclick="mbDel('${a.replace(/'/g,'')}')" style="color:#ff5d73">✕</b></span>`).join(' ');
 const L=(f,e)=>S.ui=='fa'?f:e;
 d.innerHTML=`<div class="card" style="background:var(--bg2);width:100%;max-width:400px"><b>${L('ارسال گزارش','Send report')}</b>
 <label style="margin-top:10px">${L('گیرنده','Recipient')}</label><input id="mto" type="email" dir="ltr" value="${esc(to||'')}" placeholder="name@company.com"><div id="mch" class="row" style="margin:10px 0">${chips()}</div>
 <p style="font-size:12px;color:var(--mt);line-height:1.8;margin:0 0 12px">${L('«ارسال فایل» برگه‌ی اشتراک را باز می‌کند (Mail را انتخاب کنید)؛ آدرس گیرنده کپی می‌شود تا در Mail بچسبانید. «فقط متن» ایمیل را با گیرنده‌ی پر شده و فیلدهای اصلی باز می‌کند، بدون فایل.','“Send file” opens the share sheet (choose Mail); the recipient address is copied so you can paste it. “Text only” opens an email with the recipient filled in and the main fields, without the file.')}</p>
 <div class="row"><button class="btn" id="msf" style="flex:1">${L('ارسال فایل','Send file')}</button><button class="btn g" id="mst" style="flex:1">${L('فقط متن','Text only')}</button><button class="btn g" id="mcl">✕</button></div></div>`;
 document.body.appendChild(d);
 window.mbDel=a=>{save_(book().filter(x=>x!=a));if(S.email==a){S.email='';save()}$('#mch').innerHTML=chips()};
 const remember=()=>{const v=$('#mto').value.trim();if(v){save_([v,...book().filter(x=>x!=v)])}return v};
 $('#mcl').onclick=()=>d.remove();
 $('#msf').onclick=async()=>{const v=remember();try{if(v&&navigator.clipboard)await navigator.clipboard.writeText(v);if(v)toast(L('آدرس کپی شد؛ در Mail بچسبانید','Address copied; paste it in Mail'))}catch(e){}await shareFile(fname,'text/html',html,subj,body);d.remove()};
 $('#mst').onclick=()=>{const v=remember();d.remove();location.href='mailto:'+encodeURIComponent(v)+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body)};
};
/* ---------- settings / location / compass / search adjustments ---------- */
window.docsCfg=function(){
 S.docs=S.docs||{};
 return `<h3 class="s">${LL('به‌روزرسانی COM / CCQRH','Update COM / CCQRH')}</h3>`+['com','ccq'].map(k=>{const d=S.docs[k];
  return `<div class="card"><b>${DKIND[k].n}</b><div style="font-size:12.5px;color:var(--mt);margin:6px 0 10px;line-height:1.8">${d?esc(d.name)+' · '+d.date+' · '+d.pages+' '+LL('صفحه','pages')+' · '+(d.idx?LL('جستجو فعال','search on'):LL('جستجوی داخلی غیرفعال','in-app search off')):LL('هنوز اضافه نشده','Not added yet')}</div>
  <div class="row"><button class="chip on" onclick="A.pickPdf&&A.pickPdf('${k}')">${LL(d?'جایگزینی با فایل جدید (PDF)':'انتخاب فایل PDF از گوشی',d?'Replace with a new PDF':'Choose PDF from phone')}</button>${d?`<button class="chip" onclick="docRevert('${k}')">${LL('حذف','Remove')}</button>`:''}</div></div>`}).join('');
};
window.onLocErr=function(r){alert(r=='denied'?LL('اجازه‌ی موقعیت داده نشده است. از Settings گوشی ← Safari (یا نام برنامه) ← Location اجازه دهید.','Location permission is not granted. Allow it in the phone Settings for Safari / this app.'):LL('موقعیت هنوز پیدا نشد. کنار پنجره یا فضای باز بروید و دوباره امتحان کنید.','Position not found yet. Move near a window or outdoors and try again.'))};
const _cc=window.CompassCard;
window.CompassCard=function(){let h=_cc();if(window.needCompassPerm&&needCompassPerm())h+=`<button class="btn w" style="margin-bottom:12px" onclick="askCompass()">${LL('فعال‌سازی سنسور قطب‌نما','Enable compass sensor')}</button>`;return h};
const _dr2=window.docRes;
window.docRes=function(k){const P=DOCS[k].d();if(!P||!P.length){const b=$('#dres');if(b)b.innerHTML=`<p style="color:var(--mt);line-height:1.9">${LL('جستجو بعد از اضافه کردن فایل PDF این کتاب در کتابخانه فعال می‌شود.','Search works after you add this book’s PDF in the Library.')}</p>`;return}_dr2(k)};
/* ---------- help texts for the web version ---------- */
delete HP.alarm;delete HP.pax;
HP.wx.fa=HP.wx.fa.replace(' و METAR/TAF','');HP.wx.en=HP.wx.en.replace(' and METAR/TAF','');
HP.wx.fa+='<br><br>اطلاعات این نسخه‌ی وب فقط از منابع آنلاین مجاز مرورگر گرفته می‌شود. اگر بخش هشدارها «در دسترس نیست» نوشت، منبع آن در مرورگر مسدود بوده است.';
HP.wx.en+='<br><br>This web version only uses online sources the browser allows. If the warnings sections say “unavailable”, their source is blocked in the browser.';
Object.assign(HP,{
 rep:H('گزارش‌نویسی','Reporting',
 'فرم را انتخاب کنید (Cabin Report، CSR، Human Factors) و پر کنید؛ همه‌ی فیلدها خالی هستند. پیش‌نویس خودکار ذخیره می‌شود و فیلدهای متنی با طولانی شدن بزرگ می‌شوند. «چاپ / PDF» پنجره‌ی چاپ گوشی را باز می‌کند (برای ذخیره‌ی PDF در همان پنجره «Save to Files» را بزنید). «ایمیل» پنجره‌ی ارسال را باز می‌کند: گیرنده را بنویسید یا از پیشنهادها انتخاب کنید (آدرس‌های قبلی ذخیره می‌شوند)، «ارسال فایل» برگه‌ی اشتراک را باز می‌کند و آدرس را کپی می‌کند تا در Mail بچسبانید؛ «فقط متن» ایمیل را با گیرنده‌ی پر شده و فیلدهای اصلی باز می‌کند.',
 'Choose a form (Cabin Report, CSR, Human Factors) and fill it in; every field starts empty. The draft saves automatically and text fields grow as you type. “Print / PDF” opens the phone print dialog (use “Save to Files” there for a PDF). “Email” opens the send window: type the recipient or pick a suggestion (previous addresses are remembered); “Send file” opens the share sheet and copies the address so you can paste it in Mail; “Text only” opens an email with the recipient filled in and the main fields.'),
 docs:H('جستجوی متن','Text search',
 'کلمه را بنویسید تا در کل متن این کتاب به‌صورت آفلاین جستجو شود. روی نتیجه بزنید تا متن همان صفحه باز شود و «باز کردن PDF» همان صفحه را در نمایشگر خود برنامه باز می‌کند. اگر کتاب هنوز اضافه نشده، اول فایل PDF را در کتابخانه یا تنظیمات اضافه کنید.',
 'Type a word to search the full text of this book offline. Tap a result to read that page; “Open PDF” opens that page in the app’s own viewer. If the book is not added yet, add its PDF in the Library or Settings first.'),
 lib:H('کتابخانه','Library',
 'COM و CCQRH بالا هستند: بار اول روی جلد خالی بزنید و فایل PDF را از گوشی (Files) انتخاب کنید؛ فایل داخل برنامه ذخیره می‌شود و جلدش از صفحه‌ی اول ساخته می‌شود. با زدن جلد، کتاب در نمایشگر برنامه باز می‌شود (پرش به صفحه، بزرگ‌نمایی) و «جستجو در متن» جستجوی آفلاین آن است. با ＋ هر PDF دیگری اضافه کنید؛ فایل‌ها فقط داخل برنامه هستند و بدون اینترنت باز می‌شوند. زیر «کتاب‌های من» جستجو و مرتب‌سازی هست و ⋯ برای تغییر نام یا حذف است. برنامه را حتماً روی Home Screen نصب کنید تا iOS فایل‌ها را پاک نکند.',
 'COM and CCQRH are on top: the first time tap the empty cover and choose the PDF from the phone (Files); the file is stored inside the app and its cover is made from page 1. Tap a cover to read it in the app’s viewer (jump to page, zoom); “Search text” is the offline full-text search. Use ＋ to add any other PDF; files stay inside the app and open without internet. “My books” has search and sorting, and ⋯ renames or removes. Install the app on the Home Screen so iOS does not clear the files.'),
 set:{title:{fa:'تنظیمات',en:'Settings'},
 fa:'زبان برنامه، تم (روشن / تیره / سیستم)، رنگ اصلی، واحدها (دما، باد، مسافت، ارتفاع)، اندازه‌ی متن انانس و ایمیل پیش‌فرض گزارش‌ها (اختیاری؛ موقع ارسال هم می‌شود گیرنده را نوشت).<br><br><b>ACMS و پورتال:</b> (یادآوری: VPN را خاموش کنید.) لینک سایت باز می‌شود؛ برای ورود سریع، رمز را یک بار در Keychain آیفون ذخیره کنید تا با یک لمس پر شود.<br><br><b>انانسمنت:</b> اپراتور از «ویرایش انانس‌ها» جمله‌ها را تغییر می‌دهد و «خروجی فایل» می‌گیرد. مهمانداران آن فایل را با «ورود از فایل» وارد می‌کنند؛ آن نسخه، نسخه پیش‌فرض می‌شود و «بازگشت به نسخه پیش‌فرض» بعد از ویرایش اشتباه همان را برمی‌گرداند.<br><br><b>COM / CCQRH:</b> فایل PDF را از گوشی انتخاب کنید؛ داخل برنامه ذخیره و جستجویش ساخته می‌شود (برای فایل بزرگ چند دقیقه طول می‌کشد).<br><br><b>بکاپ:</b> «ذخیره / ارسال بکاپ» یک فایل می‌دهد که در Files یا Drive نگه دارید و با «بازیابی از فایل» برمی‌گردانید.',
 en:'App language, theme (Light / Dark / System), accent colour, units (temperature, wind, distance, altitude), announcement text size and a default report email (optional; you can also type the recipient when sending).<br><br><b>ACMS & Portal:</b> (reminder: turn VPN off.) The site opens as a link; for quick sign-in save the password once in iPhone Keychain so it fills with one tap.<br><br><b>Announcements:</b> the operator changes sentences in “Edit announcements” and taps “Export file”. Crew load that file with “Import file”; it becomes the default version, and “Back to default version” restores it after a bad edit.<br><br><b>COM / CCQRH:</b> choose the PDF from the phone; it is stored inside the app and its search index is built (a few minutes for a big file).<br><br><b>Backup:</b> “Save / share backup” gives a file to keep in Files or Drive, restored with “Restore from file”.',bk:{fa:'بکاپ دستی: فایل بکاپ را بگیرید و در Files یا Drive نگه دارید؛ بازیابی با «بازیابی از فایل».',en:'Manual backup: save the backup file in Files or Drive; restore it with “Restore from file”.'}}
});
/* ---------- install hint, persistent storage, service worker ---------- */
(function(){
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
 if(ios&&!standalone&&!localStorage.getItem('hint1')){addEventListener('load',()=>setTimeout(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:85;background:#12254f;color:#fff;padding:14px 16px;border-radius:16px;font-size:13.5px;line-height:1.9;box-shadow:0 8px 24px rgba(0,0,0,.4)';
  d.innerHTML=(S.ui=='fa'?'برای کار آفلاین و جلوگیری از پاک شدن فایل‌ها: دکمه‌ی Share ⬆︎ را بزنید ← <b>Add to Home Screen</b> و برنامه را از همان آیکون باز کنید.':'For offline use and to keep your files: tap Share ⬆︎ → <b>Add to Home Screen</b> and open the app from that icon.')+'<div style="text-align:end;margin-top:6px"><b onclick="localStorage.setItem(\'hint1\',1);this.parentNode.parentNode.remove()" style="padding:4px 10px;border:1px solid #fff5;border-radius:10px">OK</b></div>';document.body.appendChild(d)},3500))}
 if('serviceWorker' in navigator){
  addEventListener('load',()=>{const had=!!navigator.serviceWorker.controller;
   navigator.serviceWorker.register('sw.js').catch(()=>{});
   navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!window.__rl){window.__rl=1;location.reload()}});
   navigator.serviceWorker.addEventListener('message',e=>{if(e.data=='offline-ready')toast(S.ui=='fa'?'آماده‌ی استفاده‌ی آفلاین ✓':'Ready for offline use ✓')})});
 }
})();
