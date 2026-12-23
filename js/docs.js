/* Offline search + reader for COM 2025 / CCQRH 2021 */
const DOCS={com:{n:'COM 2025',f:'COM_2025.pdf',d:()=>window.COM},ccq:{n:'CCQRH 2021',f:'CCQRH_2021.pdf',d:()=>window.CCQ}};
let DQ='',DLOW={};
window.docTitle=k=>(S.docs&&S.docs[k]&&S.docs[k].label)||DOCS[k].n;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const TD={ph:{fa:'جستجو در متن کامل… (مثلاً cabin report)',en:'Search full text… (e.g. cabin report)',ar:'ابحث في النص الكامل…'},
 pdf:{fa:'باز کردن PDF',en:'Open PDF',ar:'فتح PDF'},res:{fa:'نتیجه',en:'results',ar:'نتيجة'},pg:{fa:'صفحه',en:'Page',ar:'صفحة'},
 more:{fa:'فقط ۶۰ نتیجه اول نمایش داده شد؛ جستجو را دقیق‌تر کنید.',en:'Showing the first 60 results; refine your search.',ar:'تم عرض أول 60 نتيجة؛ حدّد البحث أكثر.'},
 hint:{fa:'متن کامل همه صفحات به صورت آفلاین جستجو می‌شود. با زدن روی نتیجه، متن همان صفحه باز می‌شود.',en:'Full text of every page is searched offline. Tap a result to read that page.',ar:'يتم البحث في نص كل الصفحات دون اتصال. اضغط على النتيجة لقراءة الصفحة.'},
 none:{fa:'نتیجه‌ای پیدا نشد.',en:'No results.',ar:'لا توجد نتائج.'}};
const td=k=>TD[k][S.ui];
function terms(){return DQ.toLowerCase().split(/\s+/).filter(x=>x.length>0)}
function hl(s,ts){let o=esc(s);ts.forEach(w=>{const e=esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');o=o.replace(new RegExp('('+e+')','gi'),'<mark style="background:#f5a524;color:#000;border-radius:3px">$1</mark>')});return o}
function search(k){
 const P=DOCS[k].d(),ts=terms();if(!ts.length)return[];
 const L=DLOW[k]||(DLOW[k]=P.map(p=>p.toLowerCase()));const out=[];
 const ph=DQ.toLowerCase().trim();
 for(let i=0;i<L.length;i++){
  const p=L[i];if(!ts.every(w=>p.includes(w)))continue;
  let sc=0;ts.forEach(w=>{let c=0,j=-1;while((j=p.indexOf(w,j+1))>=0&&c<30)c++;sc+=c});
  if(ts.length>1&&p.includes(ph))sc+=25;
  if(p.slice(0,200).includes(ts[0]))sc+=5;
  out.push([i,sc])}
 return out.sort((a,b)=>b[1]-a[1]);
}
function snip(txt,ts){
 const l=txt.toLowerCase();let at=-1;for(const w of ts){const j=l.indexOf(w);if(j>=0&&(at<0||j<at))at=j}
 const s=Math.max(0,at-90),e=Math.min(txt.length,at+160);
 return (s?'…':'')+txt.slice(s,e).replace(/\n+/g,' · ')+(e<txt.length?'…':'');
}
PAGES.docs=function(k){
 k=k||window.DK||'com';window.DK=k;const D=DOCS[k];
 return hdr(dtitle(k))+`<div class="row" style="margin-bottom:12px"><button class="chip" onclick="A.openPdf&&A.openPdf('${D.f}',1)">${td('pdf')}</button></div>
 <input id="dq" type="search" dir="auto" placeholder="${td('ph')}" value="${esc(DQ)}" oninput="DQ=this.value;clearTimeout(window.dt);window.dt=setTimeout(()=>docRes('${k}'),280)" style="margin-bottom:10px">
 <div id="dres"></div>`;
};
window.docRes=function(k){
 const box=$('#dres');if(!box)return;const ts=terms();
 if(!ts.length){box.innerHTML=`<p style="color:var(--mt);font-size:13px;line-height:1.9">${td('hint')}</p>`;return}
 const r=search(k),P=DOCS[k].d();
 box.innerHTML=`<p style="color:var(--mt);font-size:12px;margin:2px 4px 8px">${r.length} ${td('res')}</p>`+(r.slice(0,60).map(([i])=>`<div class="li" style="align-items:flex-start;flex-direction:column;gap:6px" onclick="go('dpg','${k}:${i}')"><em>${td('pg')} ${i+1}</em><div style="direction:ltr;text-align:left;font-size:13px;line-height:1.7;color:var(--tx)">${hl(snip(P[i],ts),ts)}</div></div>`).join('')||`<p style="color:var(--mt)">${td('none')}</p>`)+(r.length>60?`<p style="color:var(--mt);font-size:12px">${td('more')}</p>`:'');
};
AFTER.docs=function(k){docRes(k||window.DK||'com')};
PAGES.dpg=function(a){
 const [k,i0]=a.split(':');const i=+i0,D=DOCS[k],P=D.d();
 const nav=(d)=>`go('dpg','${k}:${i+d}')`;
 return hdr(`${dtitle(k)} · ${td('pg')} ${i+1}`,`<div class="ib" onclick="A.openPdf&&A.openPdf('${D.f}',${i+1})" title="PDF"><svg viewBox="0 0 24 24"><path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5"/></svg></div>`)+
 `<div class="row" style="margin-bottom:10px;justify-content:space-between"><button class="chip" ${i<=0?'disabled':''} onclick="stack.pop();${nav(-1)}">‹ ${i}</button><span style="color:var(--mt);font-size:13px">${i+1} / ${P.length}</span><button class="chip" ${i>=P.length-1?'disabled':''} onclick="stack.pop();${nav(1)}">${i+2} ›</button></div>
 <div class="card" style="direction:ltr;text-align:left;white-space:pre-wrap;line-height:1.85;font-size:${Math.max(14,S.fs-3)}px">${hl(P[i]||'',terms())}</div>`;
};

window.dtitle=k=>(S.docs&&S.docs[k]&&S.docs[k].label)||DOCS[k].n;
