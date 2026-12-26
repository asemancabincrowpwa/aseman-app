/* v2.js: report sending, books update in the library, compact settings helpers */
(function(){
/* Android: one button, then the system chooser (e-mail apps and Print) */
function sendSheet(fn,go){
 const d=document.createElement('div');d.className='sheet';d.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.55);display:flex;align-items:flex-end';
 d.innerHTML=`<div style="width:100%;background:var(--bg2);color:var(--tx);border-radius:22px 22px 0 0;padding:16px"><p dir="ltr" style="text-align:center;word-break:break-word;margin:0 0 12px"></p><button class="btn w" style="width:100%">${LL('ارسال / چاپ PDF','Send / print PDF')}</button><button class="btn g" style="width:100%;margin-top:8px">${LL('بستن','Close')}</button></div>`;
 d.querySelector('p').textContent=fn;const [a,b]=d.querySelectorAll('button');a.onclick=()=>{d.remove();go()};b.onclick=()=>d.remove();d.onclick=e=>{if(e.target==d)d.remove()};document.body.appendChild(d);
}
window.repSend=(to,subj,txt,pdf,fn)=>{if(window.IOS)A.emailPdf(to,subj,txt,pdf,fn);else sendSheet(fn,()=>A.emailPdf(to,subj,txt,pdf,fn))};
window.repPrint=()=>repMail();
/* Android: the COM / CCQRH file is chosen from the library */
if(!window.IOS){window.libUpdate=k=>{const b='<button class="chip" style="font-size:11px;padding:3px 10px" onclick=',on=b.replace('class="chip"','class="chip on"');
  return `<div style="display:flex;justify-content:center;gap:4px;flex-wrap:wrap;margin-top:6px">${on}"A.pickPdf&&A.pickPdf('${k}')">${LL('تغییر فایل','Change file')}</button></div>`};
 
 const onBack=window.onBack;window.onBack=()=>{const s=document.querySelector('.sheet');if(s){s.remove();return true}return onBack()}}
/* Android: until a manual has been imported, say how to do it */
if(!window.IOS){
 const need=k=>LL(`ابتدا فایل PDF کتاب ${k=='com'?'COM':'CCQRH'} را با دکمه‌ی «تغییر فایل» در کتابخانه وارد کنید.`,`First import the ${k=='com'?'COM':'CCQRH'} PDF with “Change file” in the Library.`);
 window.docNeeded=k=>alert(need(k));
 const dp=PAGES.docs,da=AFTER.docs;
 PAGES.docs=k=>{k=k||window.DK||'com';window.DK=k;return S.docs&&S.docs[k]?dp(k):hdr(k=='com'?'COM':'CCQRH')+`<div class="card" style="line-height:2;text-align:center">${need(k)}</div>`};
 AFTER.docs=k=>{if(S.docs&&S.docs[window.DK])da&&da(k)};
}
/* coming back returns to the same place in the list, not to the top */
const spot=[],box=()=>document.querySelector('#pg .hscroll')||$('#pg'),go0=window.go;
window.go=(p,a)=>{if(stack[stack.length-1]!==p){const e=box();spot[stack.length]={p:stack[stack.length-1],y:e?e.scrollTop:0}}go0(p,a)};
const back0=window.onBack;
window.onBack=()=>{const n=stack.length,r=back0();if(stack.length<n){const m=spot[stack.length],e=box();if(m&&e&&m.p===stack[stack.length-1])e.scrollTop=m.y}return r};
window.openLink=u=>{if(window.IOS)window.open(u,'_blank');else A.openUrl(u)};
})();
