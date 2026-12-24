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
if(!window.IOS){const lib=PAGES.lib;PAGES.lib=a=>lib(a)+docsCfg();
 const onBack=window.onBack;window.onBack=()=>{const s=document.querySelector('.sheet');if(s){s.remove();return true}return onBack()}}
window.openLink=u=>{if(window.IOS)window.open(u,'_blank');else A.openUrl(u)};
})();
