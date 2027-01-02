/* آزمون سریع: از هر فصل ۲ سؤال، بدون تکرار */
(()=>{
T.quiz={fa:'آزمون سریع',en:'Quick Quiz'};ICO.quiz=ICO.lib;
TL.quiz=['quiz','#ff9f1c','COM · 6',"go('quiz')"];
if(!DEF.includes('quiz'))DEF.splice(DEF.indexOf('lib')+1,0,'quiz');
const F=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let Z=get('quizNow',null);
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function draw(){
 const seen=get('quizSeen',{}),list=[];
 for(const c of ['2','4','6']){
  const all=QUIZ[c].map((_,i)=>i);let used=seen[c]||[];
  let p=mix(all.filter(i=>!used.includes(i))).slice(0,2);
  if(p.length<2){used=[];p=p.concat(mix(all.filter(i=>!p.includes(i))).slice(0,2-p.length))}
  seen[c]=used.concat(p);p.forEach(i=>list.push([c,i]));
 }
 put('quizSeen',seen);return {list:mix(list),n:0,ok:0,open:false};
}
const save_=()=>{put('quizNow',Z);render()};
window.quizStart=()=>{Z=draw();save_()};
window.quizShow=()=>{Z.open=true;save_()};
window.quizNext=k=>{Z.ok+=k;Z.n++;Z.open=false;save_()};
window.quizAsk=p=>{
 const d=document.createElement('div');d.id='qzc';
 d.style.cssText='position:fixed;inset:0;z-index:99;background:#0008;display:flex;align-items:center;justify-content:center;padding:24px';
 d.innerHTML=`<div class="card" dir="rtl" style="max-width:340px;text-align:center"><p>کتاب COM${p?' در صفحه‌ی '+F(p)+' PDF':''} باز شود؟</p><button class="chip" id="qy">بله، باز کن</button> <button class="chip" id="qn">خیر</button></div>`;
 document.body.appendChild(d);
 d.querySelector('#qn').onclick=()=>d.remove();
 d.querySelector('#qy').onclick=()=>{d.remove();const m=MAINB().find(x=>x.id=='com');A.openPdf&&A.openPdf(m?m.file:'COM_2025.pdf',p||1)};
};
const B='display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:16px;font:inherit;font-weight:800;';
const btn=(l,f,c)=>`<button style="${B}background:${c||'#2f7bff'};color:#fff" onclick="${f}">${l}</button>`;
PAGES.quiz=()=>{
 let h;
 if(!Z)h=`<div class="card" style="text-align:center"><div style="font-size:56px">🎯</div><h2>آماده‌ای؟</h2><p>۶ سؤال تصادفی از COM<br>فصل ۲، ۴ و ۶ — از هر فصل ۲ سؤال</p>${btn('شروع آزمون','quizStart()')}</div><details class="card"><summary>راهنما</summary><p>اول در ذهن خود جواب دهید، بعد «مشاهده‌ی جواب» را بزنید و بگویید بلد بودید یا نه. تا همه‌ی سؤال‌های یک فصل پرسیده نشود، سؤالی تکرار نمی‌شود. «بررسی در COM» کتاب را پس از تأیید شما باز می‌کند.</p></details>`;
 else if(Z.n>=6)h=`<div class="card" style="text-align:center"><div style="font-size:56px">🏁</div><h2>${F(Z.ok)} از ۶</h2><p>سؤال‌هایی که بلد بودی</p>${btn('آزمون جدید','quizStart()')}</div>`;
 else{
  const [c,i]=Z.list[Z.n],[q,a,s,p]=QUIZ[c][i];
  h=`<div style="height:8px;border-radius:8px;background:var(--bd);margin-bottom:10px"><div style="height:8px;border-radius:8px;background:#ff9f1c;width:${(Z.n+1)/6*100}%"></div></div><div class="card"><small>سؤال ${F(Z.n+1)} از ۶ · فصل ${F(c)}</small><h3 style="line-height:1.9">${q}</h3>`+
  (Z.open?`<hr><p style="line-height:2">${a}</p><small dir="ltr">§${s}</small>${btn('بررسی در COM',`quizAsk(${p})`,'#6b7a90')}${btn('✅ بلد بودم','quizNext(1)','#19a974')}${btn('❌ بلد نبودم','quizNext(0)','#e8486b')}`:btn('مشاهده‌ی جواب','quizShow()'))+'</div>';
 }
 return hdr(t('quiz'))+`<div dir="rtl">${h}</div>`;
};
if(stack[stack.length-1]=='home')render();
})();
