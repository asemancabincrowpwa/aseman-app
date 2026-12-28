(function(){
/* My flight schedule, taken from the ACMS page by the user; kept on this phone only */
const EX="var r=[];document.querySelectorAll('tr,[role=row]').forEach(function(e){if(!e.getClientRects().length)return;var c=[].map.call(e.querySelectorAll('th,td,[role=cell],[role=gridcell],[role=columnheader]'),function(x){return x.innerText.replace(/\\s+/g,' ').trim()});if(c.join(''))r.push(c.join('\\t'))});var t=r.length?r.join('\\n'):document.body.innerText;";
const BM='javascript:(function(){'+EX+"navigator.clipboard.writeText(t).then(function(){alert('برنامه کپی شد')},function(){prompt('کپی کنید',t)})})()";
if(!DEF.includes('sched')){DEF.splice(DEF.indexOf('cal')+1,0,'sched');TL.sched=['notes','#1668d8','ACMS',"go('sched')"]}
/* keep only the wanted columns of the list table; anything above its header (the week grid) is dropped */
const COLS=['ShamsiDate','Week day','Schedule','Std','Sta','Route'],key=c=>String(c).replace(/\s/g,'').toLowerCase();
const pick=all=>{const h=all.findIndex(r=>r.some(c=>key(c)=='shamsidate'));if(h<0)return all;
 const at=COLS.map(n=>all[h].findIndex(c=>key(c)==key(n))),di=at[0];
 const body=all.slice(h+1).filter(r=>key(r[di]||'')!='shamsidate'&&(/^\d{4}\/\d\d?\/\d\d?$/.test((r[di]||'').trim())||(r.length==all[h].length&&!(r[di]||'').trim())));
 return[COLS,...body.map(r=>at.map(i=>i<0?'':r[i]||''))]};
PAGES.sched=()=>{const d=ld('sched',null),rows=d?pick(d.t.split('\n').filter(l=>l.trim()).map(l=>l.split('\t'))):[];
 return hdr(LL('برنامه‌ی من','My schedule'))+(A.calData?`<button class="btn w" style="margin-bottom:10px" onclick="A.openSite(1,S.ui)">${LL('برای دریافت، در ACMS دکمه‌ی «برنامه» را بزنید','In ACMS, tap the schedule button')}</button>`:`<button class="btn w" style="margin-bottom:10px" onclick="schedBm()">${LL('کپی دکمه‌ی خواندن برنامه','Copy the reader bookmark')}</button><button class="btn g w" style="margin-bottom:10px" onclick="window.open('https://acms.iaa.ir/')">${LL('باز کردن ACMS','Open ACMS')}</button>`)+
 `<textarea id="stx" dir="auto" rows="3" style="width:100%" placeholder="${LL('متن برنامه را اینجا بچسبانید','Paste the schedule here')}"></textarea><button class="btn w" style="margin:8px 0" onclick="schedIn(document.getElementById('stx').value)">${LL('نمایش','Show')}</button>`+
 (rows.length?`<div class="card" dir="ltr" style="overflow:auto;padding:4px"><table style="border-collapse:collapse;font-size:10.5px;width:100%">${rows.map((r,i)=>`<tr style="border-bottom:1px solid #8884;${i?'':'font-weight:700'}">${r.map(c=>`<td style="padding:7px 3px;white-space:${c.length>10&&i?'normal':'nowrap'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div><small>${LL('دریافت','Saved')}: ${new Date(d.at).toLocaleString('fa-IR')}</small><button class="btn g w" style="margin-top:8px" onclick="schedClear()">${LL('پاک کردن','Clear')}</button>`:'')};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.schedIn=t=>{t=String(t||'').trim();if(!t)return;sv('sched',{t,at:Date.now()});if(stack[stack.length-1]!='sched')go('sched');else render()};
window.schedClear=()=>{sv('sched',null);render()};
window.schedBm=()=>navigator.clipboard.writeText(BM).then(()=>alert(LL('کپی شد. راهنمای (؟) را ببینید.','Copied. See help (?).')),()=>prompt('',BM));
HP.sched={title:{fa:'برنامه‌ی من',en:'My schedule'},fa:A.calData?'• وارد ACMS شوید و تا صفحه‌ی Scheduleplan بروید.<br>• دکمه‌ی «برنامه» در نوار بالا را بزنید.':'• «کپی دکمه‌ی خواندن برنامه» را بزنید.<br>• در مرورگر یک نشانک (Bookmark) بسازید و به‌جای آدرس آن، متن کپی‌شده را بچسبانید. نامش را «برنامه من» بگذارید.<br>• وارد ACMS شوید و تا صفحه‌ی Scheduleplan بروید.<br>• نشانک را اجرا کنید (در کروم اندروید نامش را در نوار آدرس بنویسید و همان را لمس کنید).<br>• به اینجا برگردید، متن را بچسبانید و «نمایش» را بزنید.',en:'• Open the Scheduleplan page in ACMS.<br>• On Android use the schedule button; on the web run the copied bookmarklet there.<br>• Paste here and tap Show.'};
if(stack.length==1)render();
})();
