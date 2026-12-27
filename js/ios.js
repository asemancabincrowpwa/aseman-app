/* ios.js: replaces the Android bridge with web equivalents (loaded before app.js) */
(function(){
const ACMS='https://acms.iaa.ir/#/login/1.2.02',PORTAL='https://portal.iaa.ir/LogIn.aspx';
const fa=()=>document.documentElement.lang!='en';
const L=(a,b)=>fa()?a:b;
/* ---- storage for big files ---- */
let dbp;const db=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('aseman',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const tx=async(mode,fn)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction('f',mode),q=fn(t.objectStore('f'));t.oncomplete=()=>res(q&&q.result);t.onerror=t.onabort=()=>rej(t.error)})};
const IOS=window.IOS={L,get:k=>tx('readonly',s=>s.get(k)),set:(k,v)=>tx('readwrite',s=>s.put(v,k)),del:k=>tx('readwrite',s=>s.delete(k))};
/* ---- bottom sheet: every share needs a fresh tap on iPhone ---- */
IOS.sheet=function(title,buttons){
 const d=document.createElement('div');d.className='sheet';d.style.cssText='position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.55);display:flex;align-items:flex-end';
 const c=document.createElement('div');c.style.cssText='width:100%;background:var(--bg2);color:var(--tx);border-radius:22px 22px 0 0;padding:16px 16px calc(env(safe-area-inset-bottom,0px) + 16px)';
 const h=document.createElement('p');h.style.cssText='margin:0 0 12px;line-height:1.9;text-align:center;word-break:break-word';h.textContent=title;if(/\.pdf$/.test(title))h.dir='ltr';c.appendChild(h);
 buttons.concat([[L('بستن','Close'),()=>{},true]]).forEach(([label,fn,close])=>{const b=document.createElement('button');b.className='btn '+(close?'g':'w');b.style.cssText='width:100%;margin-top:8px';b.textContent=label;b.onclick=()=>{fn(b);if(close!==false)d.remove()};c.appendChild(b)});
 d.appendChild(c);d.onclick=e=>{if(e.target==d)d.remove()};document.body.appendChild(d);
};
IOS.share=async function(file){
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name=='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.appendChild(a);a.click();a.remove();
};
IOS.pick=(accept,cb)=>{const i=document.createElement('input');i.type='file';if(accept)i.accept=accept;i.style.display='none';i.onchange=()=>{if(i.files[0])cb(i.files[0]);i.remove()};document.body.appendChild(i);i.click()};
/* ---- keep screen on ---- */
let wake=null,wantWake=false;
const doWake=async()=>{try{if(wantWake&&!wake&&navigator.wakeLock){wake=await navigator.wakeLock.request('screen');wake.onrelease=()=>wake=null}else if(!wantWake&&wake){await wake.release();wake=null}}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)doWake()});
/* ---- compass ---- */
let compOn=false,decl=0;
/* iPhone gives webkitCompassHeading; Android gives an "absolute" alpha, counted anticlockwise from north */
const onOri=e=>{let h=null;
 if(typeof e.webkitCompassHeading=='number')h=e.webkitCompassHeading;
 else if(e.absolute&&typeof e.alpha=='number')h=360-e.alpha+((screen.orientation&&screen.orientation.angle)||0);
 if(h!==null&&window.onHeading)onHeading(Math.round((h+decl+720)%360))};
const EVS=['deviceorientation','deviceorientationabsolute'];
function listen(){EVS.forEach(n=>window.addEventListener(n,onOri))}
function compass(on){
 if(on==compOn)return;compOn=on;
 if(!on){EVS.forEach(n=>window.removeEventListener(n,onOri));return}
 try{const c=JSON.parse(localStorage.getItem('s')||'{}').city;decl=!c||(c.lat>24&&c.lat<40&&c.lon>44&&c.lon<64)?5:0}catch(e){decl=5}
 const D=window.DeviceOrientationEvent;
 if(D&&D.requestPermission)D.requestPermission().then(r=>{if(!compOn)return;if(r=='denied')compOn=false;else listen()}).catch(()=>{if(compOn)listen()});else listen();
}
window.Android={
 openSite:p=>window.open(p==3?PORTAL:ACMS,'_blank'),
 openAcms:p=>window.open(p==3?PORTAL:ACMS,'_blank'),
 openPdf:(name,page)=>IOS.openDoc(name.startsWith('COM')?'com':'ccq',page),
 keepAwake:on=>{wantWake=!!on;doWake()},
 compass,
 locate:()=>{if(!navigator.geolocation){window.onLocErr&&onLocErr('nofix');return}navigator.geolocation.getCurrentPosition(p=>window.onLoc&&onLoc(p.coords.latitude,p.coords.longitude),e=>window.onLocErr&&onLocErr(e.code==1?'denied':'nofix'),{enableHighAccuracy:true,timeout:20000,maximumAge:60000})},
 appSettings:()=>alert(L('در تنظیمات گوشی، موقعیت مکانی (Location) را روشن کنید و به مرورگر یا برنامه اجازه دهید.','In the phone settings, turn Location on and allow the browser or app.')),
 airplane:()=>{},
 bars:dark=>{let m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?'#070d1c':'#eef3fb'},
 saveBackup:(json,name)=>{const f=new File([json],name,{type:'application/json'});IOS.share(f)},
 pickBackup:()=>IOS.pick('',async f=>window.importBackup&&importBackup(await f.text())),
 pickText:tag=>IOS.pick('',async f=>window.onPickedText&&onPickedText(tag,await f.text())),
 /* first copy the recipient, only then the send / print button appears */
 emailPdf:(to,subj,body,b64,fn)=>{
  if(!to){alert(L('ابتدا ایمیل گیرنده را بالای صفحه‌ی گزارش‌نویسی وارد کنید.','First enter the recipient email at the top of the Reports page.'));return}
  const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  const file=new File([u],fn,{type:'application/pdf'});
  IOS.sheet(fn,[[L('کپی ایمیل گیرنده: ','Copy recipient: ')+to,async btn=>{
   try{await navigator.clipboard.writeText(to)}catch(e){const i=document.createElement('textarea');i.value=to;document.body.appendChild(i);i.select();document.execCommand('copy');i.remove()}
   btn.textContent=L('ارسال / چاپ PDF','Send / print PDF');btn.onclick=()=>{IOS.share(file);btn.closest('.sheet').remove()};
  },false]]);
 }
};
/* ---- weather: aviationweather.gov blocks direct browser requests, so go through the host's /awc proxy ---- */
const F=window.fetch.bind(window),AWC='https://aviationweather.gov/api/data/';
/* keep the browser's install offer until the app is ready to show it */
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();IOS.prompt=e;window.dispatchEvent(new Event('can-install'))});
window.fetch=(u,o)=>{if(typeof u=='string'&&u.startsWith(AWC))return F('awc/'+u.slice(AWC.length),o).then(r=>r.ok?r:F(u,o));return F(u,o)};
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){const had=!!navigator.serviceWorker.controller;let done=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload()}});navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{})}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
})();
