/* report.js: empty Shamsi (Jalali) date fields, clear confirmation, PDF e-mail */
const REPM=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
/* Shamsi calendar pop-up (replaces the Gregorian date picker) */
function g2j(gy,gm,gd){
 const md=[0,31,59,90,120,151,181,212,243,273,304,334],y2=gm>2?gy+1:gy;
 let days=355666+365*gy+Math.floor((y2+3)/4)-Math.floor((y2+99)/100)+Math.floor((y2+399)/400)+gd+md[gm-1];
 let jy=-1595+33*Math.floor(days/12053);days%=12053;jy+=4*Math.floor(days/1461);days%=1461;
 if(days>365){jy+=Math.floor((days-1)/365);days=(days-1)%365}
 return days<186?[jy,1+Math.floor(days/31),1+days%31]:[jy,7+Math.floor((days-186)/30),1+(days-186)%30];
}
/* Gregorian date of 1 Farvardin / day n of a Jalali month */
function jDate(y,m,d){
 const x=new Date(y+621,2,18,12);while(g2j(x.getFullYear(),x.getMonth()+1,x.getDate())[0]<y)x.setDate(x.getDate()+1);
 x.setDate(x.getDate()+(m<=7?(m-1)*31:186+(m-7)*30)+d-1);return x;
}
const faN=n=>Number(n).toLocaleString('fa-IR',{useGrouping:false}),z2=n=>String(n).padStart(2,'0');
function jDateEdit(k,val){
 const v=jShow(val);
 return `<button type="button" data-cal="${k}" onclick="jCal('${k}')" style="width:100%;padding:8px 2px;border:1px solid var(--bd);border-radius:12px;background:var(--bg2);color:${v?'var(--tx)':'var(--mt)'};font:inherit;font-size:13px;direction:${v?'ltr':'rtl'}">${v||'📅 تاریخ'}</button>`;
}
window.jCal=function(k,y,m){
 const n=new Date(),today=g2j(n.getFullYear(),n.getMonth()+1,n.getDate()),sel=jShow(FV[k]).split('/').map(Number);
 if(!y){y=sel[0]||today[0];m=sel[1]||today[1]}
 if(m<1){m=12;y--}if(m>12){m=1;y++}
 const first=jDate(y,m,1),len=Math.round((jDate(m==12?y+1:y,m==12?1:m+1,1)-first)/864e5),lead=(first.getDay()+1)%7;
 let d=$('#jcal');if(!d){d=document.createElement('div');d.id='jcal';d.style.cssText='position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center';d.onclick=e=>{if(e.target==d)d.remove()};document.body.appendChild(d)}
 const b='border:0;background:none;color:var(--tx);font:inherit;padding:8px 0;border-radius:10px';
 d.innerHTML=`<div dir="rtl" style="background:var(--bg2);color:var(--tx);border-radius:20px;padding:12px;width:min(320px,92vw)"><button type="button" class="btn g" style="width:100%;margin-bottom:6px" onclick="document.getElementById('jcal').remove()">✕</button>
 <div style="display:flex;align-items:center;gap:4px"><button type="button" style="${b};width:40px;font-size:22px" onclick="jCal('${k}',${y},${m-1})">›</button><b style="flex:1;text-align:center">${REPM[m-1]}</b>
 <select onchange="jCal('${k}',+this.value,${m})" style="width:auto;padding:4px">${Array.from({length:12},(_,i)=>today[0]-8+i).map(a=>`<option value="${a}" ${a==y?'selected':''}>${faN(a)}</option>`).join('')}</select>
 <button type="button" style="${b};width:40px;font-size:22px" onclick="jCal('${k}',${y},${m+1})">‹</button></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:2px;margin:8px 0">${['ش','ی','د','س','چ','پ','ج'].map(w=>`<small style="color:var(--mt)">${w}</small>`).join('')}${'<span></span>'.repeat(lead)}${Array.from({length:len},(_,i)=>{const on=sel[0]==y&&sel[1]==m&&sel[2]==i+1,now=today[0]==y&&today[1]==m&&today[2]==i+1;return `<button type="button" data-d="${i+1}" style="${b};${on?'background:var(--acc);color:#fff;':now?'outline:1.5px solid var(--acc);':''}" onclick="jPick('${k}','${y}/${z2(m)}/${z2(i+1)}')">${faN(i+1)}</button>`}).join('')}</div>
 <div style="display:flex;justify-content:space-between"><button type="button" class="chip" onclick="jPick('${k}','')">پاک کردن</button><button type="button" class="chip" onclick="$('#jcal').remove()">بستن</button></div></div>`;
};
window.jPick=function(k,v){FV[k]=v;sv(fvKey(FK),FV);$('#jcal').remove();const e=document.querySelector(`[data-cal="${k}"]`);if(e)e.outerHTML=jDateEdit(k,v)};
const jShow=v=>/^1[34]\d\d\//.test(v||'')?v:'';
window.repClear=function(){if(confirm(LL('همه‌ی اطلاعات این گزارش پاک شود؟','Clear everything in this report?'))){localStorage.removeItem(fvKey(FK));render(FK)}};

/* A4 with 15 mm top/bottom and 12 mm side margins; pages never cut through a line of text */
async function repPDF(html){
 const fr=document.createElement('iframe');fr.style.cssText='position:fixed;left:-10000px;top:0;width:720px;height:1100px;border:0';
 document.body.appendChild(fr);
 try{
  const d=fr.contentDocument;d.open();d.write(html);d.close();d.body.style.margin='0';d.body.style.background='#fff';
  await Promise.all([...d.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));
  const root=d.querySelector('.fm'),top=root.getBoundingClientRect().top,H=Math.ceil(root.getBoundingClientRect().height)+2;fr.style.height=H+'px';
  /* drawn by the browser engine itself (SVG foreignObject), so Persian letters stay joined and spaced */
  const x2=new XMLSerializer(),css=[...d.querySelectorAll('style')].map(e=>x2.serializeToString(e)).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="${H*2}" viewBox="0 0 720 ${H}"><foreignObject width="720" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" style="margin:0;width:720px;background:#fff">${css}${x2.serializeToString(root)}</div></foreignObject></svg>`;
  const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
  const cv=document.createElement('canvas');cv.width=1440;cv.height=H*2;const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0);await new Promise(ok=>setTimeout(ok,400));cx.drawImage(im,0,0);
  const pdf=new jspdf.jsPDF({unit:'mm',format:'a4'}),k=186/720,pageH=267/k,all=cv.height/2;
  for(let y=0,i=0;y<all-2;i++){
   let end=all;
   if(all-y>pageH){ /* cut in a gap between lines: a few pixel rows holding nothing but the vertical borders */
    end=y+pageH;const top=Math.round((y+pageH*.6)*2),px=cx.getImageData(0,top,cv.width,Math.round(end*2)-top).data;let run=0;
    for(let r=px.length/(cv.width*4)-1;r>=0;r--){let n=0;for(let i=r*cv.width*4,e=i+cv.width*4;i<e;i+=4)if(px[i]+px[i+1]+px[i+2]<600)n++;
     run=n<40?run+1:0;if(run==4){end=(top+r+2)/2;break}}
   }
   const part=document.createElement('canvas');part.width=cv.width;part.height=Math.max(1,Math.round((end-y)*2));
   const x=part.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,part.width,part.height);x.drawImage(cv,0,-Math.round(y*2));
   if(i)pdf.addPage();
   pdf.addImage(part.toDataURL('image/jpeg',.92),'JPEG',12,15,186,(end-y)*k);
   y=end;
  }
  return pdf.output('datauristring').split(',')[1];
 }finally{fr.remove()}
}
