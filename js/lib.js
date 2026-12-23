/* Library: pinned COM / CCQRH + user-added PDF books (files stay where they are; only a cover + link is kept) */
Object.assign(T,{
 lib:{fa:'کتابخانه',en:'Library'},lmain:{fa:'کتاب‌های اصلی',en:'Main books'},lother:{fa:'کتاب‌های من',en:'My books'},ladd:{fa:'افزودن کتاب',en:'Add book'},
 lsearch:{fa:'جستجوی کتاب…',en:'Search books…'},lrecent:{fa:'اخیراً باز شده',en:'Recently opened'},ltitle:{fa:'نام',en:'Title'},ladded:{fa:'تاریخ افزودن',en:'Date added'},
 lempty:{fa:'هنوز کتابی اضافه نکرده‌اید. با دکمه ＋ یک فایل PDF را از حافظه گوشی اضافه کنید؛ فایل داخل برنامه ذخیره می‌شود و بدون اینترنت باز می‌شود.',en:'No books yet. Tap ＋ to add a PDF from the phone; the file is stored inside the app and opens without internet.'},
 lmiss:{fa:'فایل پیدا نشد؛ ممکن است جابه‌جا یا پاک شده باشد. کتاب را از کتابخانه حذف کنید یا دوباره اضافه کنید.',en:'File not found; it may have been moved or deleted. Remove the book or add it again.'},
 lren:{fa:'نام کتاب',en:'Book title'},lrem:{fa:'حذف از کتابخانه',en:'Remove from library'},lsave:{fa:'ذخیره',en:'Save'},lcancel:{fa:'بستن',en:'Close'},
 lremq:{fa:'از کتابخانه حذف شود؟ (فایل پاک نمی‌شود)',en:'Remove from the library? (The file is not deleted)'},lsrch:{fa:'جستجو در متن',en:'Search text'},
 lpages:{fa:'صفحه',en:'pages'},lopened:{fa:'آخرین باز کردن',en:'Last opened'},lfile:{fa:'فایل داخل برنامه ذخیره است',en:'Stored inside the app'}
});
let LQ='',LSORT='recent';
const LBK=()=>ld('lib',[]);
const lsv=a=>sv('lib',a);
const MAINB=()=>[{id:'com',cover:'img/cover_com.jpg',file:'COM_2025.pdf'},{id:'ccq',cover:'img/cover_ccq.jpg',file:'CCQRH_2021.pdf'}];
PAGES.lib=function(){
 let b=LBK().slice();const q=LQ.trim().toLowerCase();if(q)b=b.filter(x=>x.title.toLowerCase().includes(q));
 b.sort((x,y)=>LSORT=='title'?x.title.localeCompare(y.title):LSORT=='added'?y.added-x.added:((y.last||0)-(x.last||0))||(y.added-x.added));
 const main=MAINB().map(m=>`<div style="flex:1;min-width:0"><div class="book" style="${mainStyle(m.id)}" onclick="libOpenMain('${m.id}')"><span class="bstar">★</span>${S.docs&&S.docs[m.id]?'':'<b style="color:#fff;font-size:44px">＋</b>'}</div>
  <div style="text-align:center;margin-top:10px;font-weight:800;font-size:15px">${esc(dtitle(m.id))}</div>
  <div style="text-align:center;margin-top:6px"><button class="chip" style="font-size:12px;padding:6px 12px" onclick="go('docs','${m.id}')">🔍 ${t('lsrch')}</button></div></div>`).join('');
 const other=b.map(x=>`<div style="min-width:0"><div class="book sm" style="background-image:url(${coverURL(x.id)});background-color:#dfe7f5" onclick="libOpen('${x.id}')">${x.missing?'<span class="bwarn">!</span>':''}</div>
  <div style="font-size:12px;line-height:1.5;margin-top:6px;height:36px;overflow:hidden;text-align:center;direction:auto">${esc(x.title)}</div>
  <div style="text-align:center"><button class="chip" style="font-size:11px;padding:3px 10px" onclick="libMenu('${x.id}')">⋯</button></div></div>`).join('');
 return hdr(t('lib'),`<div class="ib" onclick="A.libAdd&&A.libAdd()" style="font-size:24px;font-weight:700">＋</div>`)+
 `<h3 class="s" style="margin-top:4px">${t('lmain')}</h3><div style="display:flex;gap:18px;padding:6px 6px 2px">${main}</div>
 <h3 class="s" style="margin-top:22px">${t('lother')}</h3>
 <input placeholder="${t('lsearch')}" value="${esc(LQ)}" oninput="LQ=this.value;clearTimeout(window.lqt);window.lqt=setTimeout(()=>{libRef()},200)" style="margin-bottom:10px">
 <div class="row" style="margin-bottom:12px">${[['recent','lrecent'],['title','ltitle'],['added','ladded']].map(([k,l])=>`<button class="chip ${LSORT==k?'on':''}" onclick="LSORT='${k}';libRef()">${t(l)}</button>`).join('')}</div>
 <div id="lgrid">${b.length?`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px 12px">${other}</div>`:`<p style="color:var(--mt);line-height:1.9;font-size:13px">${t('lempty')}</p>`}</div>`;
};
window.libRef=function(){const i=document.activeElement&&document.activeElement.tagName=='INPUT';const v=document.activeElement&&document.activeElement.value;render();if(i){const e=document.querySelector('#app input');if(e){e.focus();e.setSelectionRange(99,99)}}};
window.libOpenMain=function(id){if(S.docs&&S.docs[id])go('pdfv',id+':1');else A.pickPdf&&A.pickPdf(id)};
window.libOpen=function(id){const a=LBK(),x=a.find(b=>b.id==id);if(!x)return;x.last=Date.now();x.missing=false;lsv(a);if(A.libOpen)A.libOpen(x.uri,id)};
window.libMissing=function(id){const a=LBK(),x=a.find(b=>b.id==id);if(x){x.missing=true;lsv(a)}alert(t('lmiss'));if(stack[stack.length-1]=='lib')render()};
window.libAdded=function(j){try{const o=typeof j=='string'?JSON.parse(j):j,a=LBK();if(!a.some(b=>b.uri==o.uri))a.push({id:o.id,title:o.title,uri:o.uri,pages:o.pages||0,added:Date.now(),last:0});lsv(a);if(stack[stack.length-1]=='lib')render()}catch(e){}};
window.libMenu=function(id){const x=LBK().find(b=>b.id==id);if(!x)return;
 const d=document.createElement('div');d.id='lm';d.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:24px';
 d.innerHTML=`<div class="card" style="background:var(--bg2);width:100%;max-width:380px"><label>${t('lren')}</label><input id="lt" value="${esc(x.title)}"><div style="font-size:12px;color:var(--mt);line-height:1.9;margin:10px 2px">${x.pages?x.pages+' '+t('lpages')+' · ':''}${x.last?t('lopened')+': '+new Date(x.last).toLocaleDateString()+' · ':''}${t('lfile')}</div>
 <div class="row"><button class="btn" style="flex:1" id="lsv">${t('lsave')}</button><button class="btn g" id="lrm" style="color:#ff5d73">${t('lrem')}</button><button class="btn g" id="lcl">${t('lcancel')}</button></div></div>`;
 document.body.appendChild(d);
 $('#lcl').onclick=()=>d.remove();
 $('#lsv').onclick=()=>{const a=LBK(),y=a.find(b=>b.id==id);y.title=$('#lt').value.trim()||y.title;lsv(a);d.remove();render()};
 $('#lrm').onclick=()=>{if(confirm(t('lremq'))){lsv(LBK().filter(b=>b.id!=id));A.libRemove&&A.libRemove(id);d.remove();render()}};
};

const mainStyle=id=>S.docs&&S.docs[id]&&coverURL('main_'+id)?'background-image:url('+coverURL('main_'+id)+')':'background:linear-gradient(145deg,#12388f,#2f7bff);display:grid;place-items:center';
AFTER.lib=function(){coversReady.then(()=>{if(!window.__lc&&stack[stack.length-1]=='lib'){window.__lc=1;render()}})};
(async()=>{try{await coversReady;for(const k of ['com','ccq']){if(S.docs&&S.docs[k]&&!(await IDB.get('doc:'+k))){delete S.docs[k];save()}}}catch(e){}})();
