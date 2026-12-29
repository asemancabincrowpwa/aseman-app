/* today's route into the flight-time tile, and the reminder the evening before a duty */
(function(){
const SKIP=['AM','PM','RZV','OFF','OF','RT'],p2=n=>String(n).padStart(2,'0'),iso=x=>x.getFullYear()+'-'+p2(x.getMonth()+1)+'-'+p2(x.getDate());
const days=()=>Object.entries(ld('flsch',{})).map(([k,rows])=>{const [y,m,d]=k.split('-').map(Number),x=jDate(y,m,d);return{x,d:iso(x),rows,
 c:rows.map(v=>flCode(v).replace('✈ ','پرواز ')).filter(c=>c&&!SKIP.includes(c.toUpperCase())).join(' ، '),w:x.toLocaleDateString('fa-IR',{weekday:'long'})}});
const text=e=>`در برنامه پروازی شما فردا ${e.w} ${e.c} ثبت شده است.`;
function route(){const t=iso(new Date());if(S.autoRoute==t||FL.start)return;
 const e=days().find(e=>e.d==t);if(!e)return;
 for(const v of e.rows){const c=(v[5]||'').toUpperCase().match(/\b[A-Z]{3}\b/g);
  if(c&&c.length>1&&APX[c[0]]&&APX[c[1]]){S.autoRoute=t;FL={dur:0,start:0};sv('fl',FL);flSetRoute(c[0],c[1]);save();if(stack[stack.length-1]=='home')render();return}}}
/* web only: a browser cannot wake a closed app, so remind while it is open */
function webRemind(){if(A.duty)return;const n=new Date();if(n.getHours()<20)return;
 const x=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,12),e=days().find(e=>e.d==iso(x)&&e.c);
 if(!e||S.reminded==e.d)return;S.reminded=e.d;save();const m=text(e);
 if(window.Notification&&Notification.permission=='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.showNotification('برنامه‌ی پرواز',{body:m,icon:'icon-192.png',dir:'rtl'})).catch(()=>{});
 setTimeout(()=>alert(m),300)}
function run(){try{route();if(A.duty)A.duty(JSON.stringify(days().filter(e=>e.c&&e.d>iso(new Date())).map(e=>({d:e.d,t:text(e)}))));else webRemind()}catch(e){console.warn(e)}}
const imp=window.flImport;window.flImport=t=>{const r=imp(t);if(r)run();return r};
const page=PAGES.cal;PAGES.cal=a=>{if(!S.askedNotif){S.askedNotif=1;save();try{if(A.askNotify)A.askNotify();else if(window.Notification&&Notification.permission=='default')Notification.requestPermission()}catch(e){}}return page(a)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()});
setInterval(run,60000);setTimeout(run,800);
})();
