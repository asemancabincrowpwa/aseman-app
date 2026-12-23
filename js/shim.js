/* shim.js — replaces the Android bridge (window.Android) with browser/PWA implementations.
   Must load BEFORE app.js (app.js reads window.Android once). Files live in IndexedDB; nothing is uploaded anywhere. */
(function(){
 const A={};window.Android=A;window.IS_PWA=true;
 /* ---------- IndexedDB (blobs + text) ---------- */
 let dbp=null;
 const db=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('aseman',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(m,f)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction('kv',m),s=t.objectStore('kv'),q=f(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})};
 const idbGet=k=>tx('readonly',s=>s.get(k)),idbSet=(k,v)=>tx('readwrite',s=>s.put(v,k)),idbDel=k=>tx('readwrite',s=>s.delete(k));
 const idbKeys=()=>tx('readonly',s=>s.getAllKeys());
 window.IDB={get:idbGet,set:idbSet,del:idbDel,keys:idbKeys};
 /* ---------- covers (blob URLs kept in memory) ---------- */
 const covers={};window.coverURL=id=>covers[id]||'';
 window.coversReady=(async()=>{try{for(const k of await idbKeys()){if(String(k).startsWith('cover:')){const b=await idbGet(k);if(b)covers[String(k).slice(6)]=URL.createObjectURL(b)}}}catch(e){}})();
 const setCover=async(id,blob)=>{if(covers[id])URL.revokeObjectURL(covers[id]);await idbSet('cover:'+id,blob);covers[id]=URL.createObjectURL(blob)};
 async function pdfjs(){if(!window.pdfjsLib){await ljs('js/pdf.min.js');await ljs('js/pdf.worker.min.js')}pdfjsLib.GlobalWorkerOptions.workerSrc='js/pdf.worker.min.js';return pdfjsLib}
 window.pdfjsReady=pdfjs;
 async function makeCover(blob){
  const lib=await pdfjs();const doc=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise;
  const pg=await doc.getPage(1),vp0=pg.getViewport({scale:1}),sc=360/vp0.width,vp=pg.getViewport({scale:sc}),c=document.createElement('canvas');
  c.width=Math.round(vp.width);c.height=Math.round(vp.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:g,viewport:vp}).promise;const pages=doc.numPages;doc.destroy();
  return{blob:await new Promise(r=>c.toBlob(r,'image/jpeg',.85)),pages};
 }
 /* ---------- file pickers ---------- */
 function pickFile(accept,multiple,cb){const i=document.createElement('input');i.type='file';i.accept=accept;i.multiple=!!multiple;i.style.cssText='position:fixed;left:-999px';
  i.onchange=async()=>{const fs=[...i.files];i.remove();for(const f of fs){try{await cb(f)}catch(e){console.error(e)}}};document.body.appendChild(i);i.click()}
 A.pickBackup=()=>pickFile('.json,application/json',false,async f=>importBackup(await f.text()));
 A.pickText=tag=>pickFile('.json,application/json,text/plain',false,async f=>window.onPickedText&&onPickedText(tag,await f.text()));
 A.pickPdf=kind=>pickFile('application/pdf,.pdf',false,async f=>{await idbSet('doc:'+kind+'.new',f);window.docPicked&&docPicked(kind,f.name,f.size)});
 A.libAdd=()=>pickFile('application/pdf,.pdf',true,async f=>{
  const id=String(Date.now())+Math.floor(Math.random()*100);await idbSet('book:'+id,f);let pages=0;
  try{const c=await makeCover(f);pages=c.pages;await setCover(id,c.blob)}catch(e){}
  window.libAdded&&libAdded({id,title:f.name.replace(/\.pdf$/i,''),uri:'idb:'+id,pages})});
 /* ---------- documents (COM / CCQRH replacement + search index) ---------- */
 A.docBuf=async k=>new Uint8Array(await(await idbGet('doc:'+k+'.new')).arrayBuffer());
 A.docIndex=async k=>{const t=await idbGet('idx:'+k);return t?JSON.parse(t):[]};
 A.commitDoc=async(kind,json)=>{const nb=await idbGet('doc:'+kind+'.new');if(!nb)return;await idbSet('doc:'+kind,nb);await idbDel('doc:'+kind+'.new');
  if(json&&json.length>2)await idbSet('idx:'+kind,json);else await idbDel('idx:'+kind);
  try{const c=await makeCover(nb);await setCover('main_'+kind,c.blob)}catch(e){}};
 A.discardDoc=kind=>idbDel('doc:'+kind+'.new');
 A.removeDoc=async kind=>{await idbDel('doc:'+kind);await idbDel('idx:'+kind);await idbDel('cover:main_'+kind);delete covers['main_'+kind]};
 A.libRemove=async id=>{await idbDel('book:'+id);await idbDel('cover:'+id);delete covers[id]};
 A.libOpen=(uri,id)=>go('pdfv','book:'+id);
 A.openPdf=(name,page)=>{const k=/^COM/i.test(name)?'com':'ccq';if(S.docs&&S.docs[k])go('pdfv',k+':'+(page||1));else alert(S.ui=='fa'?'ابتدا فایل PDF این کتاب را در کتابخانه اضافه کنید.':'Add this book’s PDF in the Library first.')};
 /* ---------- share / print / sites ---------- */
 async function shareFile(name,type,content,title,text){
  const f=new File([content],name,{type});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title,text});return true}catch(e){if(e&&e.name=='AbortError')return true}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);return true}
 window.shareFile=shareFile;
 A.saveBackup=(json,fname)=>shareFile(fname,'application/json',json,fname,'');
 A.print=()=>window.print();
 const SITES={1:'https://acms.iaa.ir/#/login/1.2.02',2:'https://acms.iaa.ir/#/login/1.2.02',3:'https://portal.iaa.ir/LogIn.aspx'};
 A.openSite=p=>{window.open(SITES[p]||SITES[1],'_blank')};
 A.airplane=()=>alert(S.ui=='fa'?'لطفاً حالت پرواز را از «مرکز کنترل» گوشی روشن کنید.':'Please turn on Airplane Mode from the phone’s Control Center.');
 /* ---------- device features ---------- */
 let wl=null,wantAwake=false;
 const getWL=async()=>{try{if(wantAwake&&'wakeLock' in navigator&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}};
 A.keepAwake=on=>{wantAwake=!!on;if(on)getWL();else if(wl){wl.release();wl=null}};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')getWL()});
 A.bars=dark=>{let m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}m.content=dark?'#070d1c':'#eef3fb'};
 A.isDark=()=>matchMedia('(prefers-color-scheme:dark)').matches;
 A.locate=()=>{if(!navigator.geolocation){onLocErr('nofix');return}
  navigator.geolocation.getCurrentPosition(p=>onLoc(p.coords.latitude,p.coords.longitude),e=>onLocErr(e.code==1?'denied':'nofix'),{enableHighAccuracy:false,timeout:20000,maximumAge:600000})};
 /* compass: iOS gives webkitCompassHeading (needs a permission tap); Android Chrome gives deviceorientationabsolute */
 let cOn=false,cGranted=typeof DeviceOrientationEvent=='undefined'||typeof DeviceOrientationEvent.requestPermission!='function',sa=0,ca=0,have=false,last=0;
 const onOri=e=>{const n=performance.now();if(n-last<40)return;last=n;let h=null;
  if(typeof e.webkitCompassHeading=='number')h=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)h=360-e.alpha;if(h==null||!isFinite(h))return;
  const r=h*Math.PI/180;if(!have){sa=Math.sin(r);ca=Math.cos(r);have=true}else{sa+=.4*(Math.sin(r)-sa);ca+=.4*(Math.cos(r)-ca)}
  window.onHeading&&onHeading(Math.round((Math.atan2(sa,ca)*180/Math.PI+360)%360))};
 const startC=()=>{have=false;addEventListener('deviceorientationabsolute',onOri,true);addEventListener('deviceorientation',onOri,true)};
 const stopC=()=>{removeEventListener('deviceorientationabsolute',onOri,true);removeEventListener('deviceorientation',onOri,true)};
 A.compass=on=>{cOn=!!on;stopC();if(cOn&&cGranted)startC()};
 window.needCompassPerm=()=>!cGranted;
 window.askCompass=async()=>{try{const r=await DeviceOrientationEvent.requestPermission();if(r=='granted'){cGranted=true;if(cOn)startC();render()}else alert(S.ui=='fa'?'دسترسی به سنسور جهت داده نشد.':'Motion & orientation access was not granted.')}catch(e){alert(String(e))}};
})();
