const APP_VER='2.4';
const A=window.Android||{};
const $=s=>document.querySelector(s);
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let S=Object.assign({ui:'fa',theme:'light',acc:'#2f7bff',fs:18,fav:[],email:'',name:'',emp:'',awake:true,flight:{},u:{t:'c',w:'kmh',d:'km',e:'ft'},annurl:''},ld('S',{}));
S.u=Object.assign({t:'c',w:'kmh',d:'km',e:'ft'},S.u||{});
if(!S.mig3){S.ui='fa';S.u.w='kmh';S.u.d='km';S.mig3=true}
if(!S.uv2){S.u.w='kmh';S.u.d='km';S.uv2=true}
if(!S.uiv3){S.ui='fa';S.uiv3=true}
if(S.ui=='ar')S.ui='en';
if(S.email=='kazem.farajollahi@gmail.com')S.email='';
if(!S.favInit){ANN.filter(x=>x.freq).forEach(x=>{if(!S.fav.includes(x.id))S.fav.push(x.id)});S.favInit=true} if(!S.fav6){S.fav=S.fav.filter(i=>!['a06','a07','a08'].includes(i));S.fav6=1}
const save=()=>sv('S',S);save();
const T={
ann:{fa:'انانسمنت',en:'Announcement'},wx:{fa:'هواشناسی',en:'Weather'},ccqrh:{fa:'CCQRH',en:'CCQRH'},com:{fa:'COM',en:'COM'},
rep:{fa:'گزارش‌نویسی',en:'Reporting'},acms:{fa:'ACMS',en:'ACMS'},set:{fa:'تنظیمات',en:'Settings'},
normal:{fa:'عادی',en:'Normal'},emergency:{fa:'اضطراری',en:'Emergency'},freq:{fa:'پرکاربرد',en:'Frequent'},search:{fa:'جستجو…',en:'Search…'},
fill:{fa:'روی ______ بزنید و مقدار را بنویسید. جمله‌های کم‌رنگ اختیاری هستند.',en:'Tap ______ to type the value. Faded sentences are optional.'},
lang:{fa:'زبان برنامه',en:'App language'},theme:{fa:'تم',en:'Theme'},color:{fa:'رنگ اصلی',en:'Accent color'},size:{fa:'اندازه متن انانس',en:'Announcement text size'},
crew:{fa:'مشخصات مهماندار (برای گزارش‌ها)',en:'Crew profile (for reports)'},nm:{fa:'نام و نام خانوادگی',en:'Full name'},emp:{fa:'شماره پرسنلی',en:'Employee No.'},em:{fa:'ایمیل دریافت گزارش‌ها',en:'Report email'},
awake:{fa:'روشن ماندن صفحه',en:'Keep screen on'},forget:{fa:'فراموش کردن ورود',en:'Forget saved login'},help:{fa:'راهنما',en:'Help'},about:{fa:'درباره',en:'About'},exit:{fa:'خروج',en:'Exit'},
dark:{fa:'تیره',en:'Dark'},light:{fa:'روشن',en:'Light'},ver:{fa:'نسخه',en:'Version'},close:{fa:'بستن',en:'Close'},
units:{fa:'واحدها',en:'Units'},ut:{fa:'دما',en:'Temperature'},uw:{fa:'سرعت باد',en:'Wind speed'},ud:{fa:'مسافت',en:'Distance'},ue:{fa:'ارتفاع / طول',en:'Altitude / length'}
};
const t=k=>(T[k]&&(T[k][S.ui]||T[k].en))||k;
const ICO={lib:'<path d="M4 4h5a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"/>',
ann:'<path d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/>',
wx:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z"/>',
ccqrh:'<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 8h8M8 12h8"/>',
com:'<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 13h8M8 17h8"/>',
rep:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
acms:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
pax:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14a6 6 0 0 1 3 6"/>',
alarm:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M4 5l3-2M20 5l-3-2"/>',
notes:'<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M9 8h7M9 12h7M9 16h4M3 7h3M3 12h3M3 17h3"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
portal:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
back:'<path d="M15 5l-7 7 7 7"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
};
const ic=n=>`<svg viewBox="0 0 24 24">${ICO[n]}</svg>`;
let stack=['home'];
function apply(){
 const d=document.documentElement;d.lang=S.ui;d.dir=S.ui=='en'?'ltr':'rtl';
 let th=S.theme;if(th=='auto')th=(A.isDark?A.isDark():matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light';
 const K=SKINS[S.skin];if(K)th=K[3];d.dataset.skin=K?S.skin:'';d.dataset.theme=th;d.style.setProperty('--acc',K?K[2]:S.acc);if(A.bars)A.bars(th=='dark');
 if(A.keepAwake)A.keepAwake(!!S.awake||stack[stack.length-1]=='pax');
}
window.applyTheme=apply;
function go(p,arg){if(stack[stack.length-1]!==p)stack.push(p);render(arg)}
window.onBack=function(){if($('#hlp')){$('#hlp').remove();return true}if(stack.length>1){stack.pop();render();return true}return false};
function hdr(title,right=''){return `<div class="top"><div class="ib" onclick="onBack()">${ic('back')}</div><h1>${title}</h1>${right}<div class="ib" onclick="showHelp()" style="font-weight:800;font-size:18px">?</div></div>`}
let shown='';
const scroller=()=>document.querySelector('#pg .hscroll')||document.getElementById('pg');
function render(arg){
 /* redrawing the page that is already open: no entry animation, same scroll position */
 const key=stack.join('/')+'|'+(arg===undefined?'':arg),same=key===shown,at=same&&scroller()?scroller().scrollTop:0;shown=key;
 apply();const p=stack[stack.length-1];let h='';
 if(p=='home')h=Home();else if(p=='ann')h=Ann();else if(p=='annd')h=AnnD(arg);else if(p=='set')h=Settings();
 else if(window.PAGES&&PAGES[p])h=PAGES[p](arg);
 $('#app').innerHTML=`<div class="pg on ${p=='home'?'home':''}" id="pg">${h}</div>`;
 if(window.AFTER&&AFTER[p])AFTER[p](arg);
 if(same){$('#pg').style.animation='none';scroller().scrollTop=at}
 if(A.counter)A.counter(p=='pax');
 if(A.compass)A.compass(p=='compass');
}
/* ---------- Home ---------- */
const TL={ann:['ann','#2f7bff','FA · EN',"go('ann');askOffline()"],wx:['wx','#19c3d6','METAR · TAF',"go('wx')"],alarm:['alarm','#f5a524','Clock app · +5 · +10',"go('alarm')"],
 pax:['pax','#19c37d','Vol ▲ Adult · Vol ▼ Infant',"go('pax')"],notes:['notes','#a06bff','1405 · ۱۴۰۵',"go('notes')"],rep:['rep','#ff5d73','',"go('rep')"],
 lib:['lib','#f5a524','COM · CCQRH',"go('lib')"],
 acms1:['acms','#19c37d','Login 1',"A.openSite?A.openSite(1,S.ui):0"],acms2:['acms','#2fb7ff','Login 2',"A.openSite?A.openSite(2,S.ui):0"],
 compass:['compass','#e8486b','Qibla · Prayer times',"go('compass')"],portal:['portal','#00a3a3','portal.iaa.ir',"A.openSite?A.openSite(3,S.ui):0"]};
const DEF=['ann','alarm','wx','pax','notes','rep','lib','portal','acms2','acms1','compass'];
function tileOrder(){if(!S.swap05){const o=S.order;if(o){const i=o.indexOf('compass'),j=o.indexOf('acms1');if(i>=0&&j>=0){o[i]='acms1';o[j]='compass'}}S.swap05=1;save()}const s=(S.order||[]).filter((x,i,a)=>DEF.includes(x)&&a.indexOf(x)==i);return s.concat(DEF.filter(x=>!s.includes(x)))}
/* long press a tile, then drag it (like Android home icons) */
(function(){
 let tile=null,ghost=null,timer=0,x0=0,y0=0,x=0,y=0,dx=0,dy=0,raf=0,last=null,block=0;
 function place(){
  ghost.style.left=(x-dx)+'px';ghost.style.top=(y-dy)+'px';
  const el=document.elementFromPoint(x,y),o=el&&el.closest('.grid .tile');
  if(!o){last=null;return}
  if(o===tile||o===last)return;
  last=o;const g=tile.parentNode,l=[...g.children];
  g.insertBefore(tile,l.indexOf(o)>l.indexOf(tile)?o.nextSibling:o);
 }
 function scroll(){
  if(!ghost)return;const sc=tile.closest('.hscroll');
  if(sc){const r=sc.getBoundingClientRect(),v=y>r.bottom-60?8:y<r.top+60?-8:0;if(v){sc.scrollTop+=v;last=null;place()}}
  raf=requestAnimationFrame(scroll);
 }
 function start(){
  const r=tile.getBoundingClientRect();dx=x-r.left;dy=y-r.top;
  ghost=tile.cloneNode(true);ghost.removeAttribute('onclick');ghost.classList.add('ghost');
  ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';
  document.body.appendChild(ghost);tile.classList.add('drag');
  if(navigator.vibrate)navigator.vibrate(30);
  place();raf=requestAnimationFrame(scroll);
 }
 function end(){
  clearTimeout(timer);
  if(ghost){
   cancelAnimationFrame(raf);ghost.remove();ghost=null;tile.classList.remove('drag');block=Date.now()+400;
   if(tile.isConnected){S.order=[...tile.parentNode.children].map(e=>e.dataset.id);save()}
  }
  tile=null;last=null;
 }
 document.addEventListener('touchstart',e=>{
  if(ghost){if(e.touches.length==1)end();else return}
  clearTimeout(timer);tile=null;
  const t=e.target.closest&&e.target.closest('.grid .tile[data-id]');
  if(!t||e.touches.length!=1)return;
  tile=t;x=x0=e.touches[0].clientX;y=y0=e.touches[0].clientY;timer=setTimeout(start,450);
 },{passive:true});
 document.addEventListener('touchmove',e=>{
  if(!tile)return;x=e.touches[0].clientX;y=e.touches[0].clientY;
  if(ghost){e.preventDefault();place()}
  else if(Math.hypot(x-x0,y-y0)>10){clearTimeout(timer);tile=null}
 },{passive:false});
 document.addEventListener('touchend',e=>{if(ghost&&e.cancelable)e.preventDefault();end()},{passive:false});
 document.addEventListener('touchcancel',end);
 document.addEventListener('click',e=>{if(Date.now()<block&&e.target.closest('.tile')){e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest('.tile'))e.preventDefault()});
})();
function Home(){
 return `<div class="hfix"><div class="hero" style="gap:12px;padding:12px 14px;background:linear-gradient(135deg,#0a2560 0%,#17459f 50%,#3079ee 100%)"><img src="img/hat128.png" style="width:48px;height:48px;border-radius:13px;flex:none;display:block;box-shadow:0 4px 12px rgba(0,0,0,.25)">
 <div style="flex:1;min-width:0;direction:ltr;text-align:start"><div style="font-family:AsemanEN,AsemanFA,sans-serif;transform:skewX(-5deg);font-weight:700;font-size:21px;letter-spacing:0;line-height:1.2;white-space:nowrap;text-align:${S.ui=='fa'?'right':'left'}">Aseman <span style="color:#fff">Cabin Crew</span></div>
 <div style="font-family:AsemanEN,AsemanFA,sans-serif;font-weight:700;font-size:11px;opacity:.9;margin-top:4px;direction:${S.ui=='fa'?'rtl':'ltr'};text-align:start">${LL('مهمانداران شرکت هواپیمایی آسمان','Aseman Airlines cabin crew')}</div></div>
 <div class="hb" onclick="go('set')" style="width:34px;height:34px;min-width:34px"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></div></div>
 ${window.FlightTile?FlightTile():''}</div>
 <div class="hscroll"><div class="grid">${tileOrder().map(id=>`<div class="tile" data-id="${id}" style="--c:${TL[id][1]}" onclick="${TL[id][3]}"><div class="ic">${ic(TL[id][0])}</div><b>${t(id)}</b><small>${TL[id][2]}</small></div>`).join('')}</div></div>`;
}
/* ---------- Announcements ---------- */
let AT='freq',AQ='';
function Ann(){
 const list=ANN.filter(x=>AT=='freq'?S.fav.includes(x.id):x.cat==AT).filter(x=>!AQ||x.title.toLowerCase().includes(AQ.toLowerCase()));
 return hdr(t('ann'),AT=='freq'?`<div class="ib" onclick="favReset()" aria-label="${t('frestore')}" style="font-size:28px;font-weight:700;line-height:1">↺</div>`:'')+`<div class="row" style="margin-bottom:12px">${['freq','normal','emergency'].map(k=>`<button class="chip ${AT==k?'on':''}" onclick="AT='${k}';render()">${t(k)}</button>`).join('')}</div> <input id="q" placeholder="${t('search')}" value="${AQ}" oninput="AQ=this.value;clearTimeout(window.qt);window.qt=setTimeout(()=>{render();const q=$('#q');q.focus();q.setSelectionRange(99,99)},250)" style="margin-bottom:12px">
 ${list.map(x=>`<div class="li" onclick="go('annd','${x.id}')"><span>${x.title}</span><div onclick="event.stopPropagation();fav('${x.id}')" style="color:${S.fav.includes(x.id)?'#f5a524':'var(--mt)'}"><svg width="22" height="22" viewBox="0 0 24 24" fill="${S.fav.includes(x.id)?'#f5a524':'none'}" stroke="currentColor" stroke-width="1.8">${ICO.star}</svg></div></div>`).join('')||`<p style="color:var(--mt)">${AT=='freq'?t('fempty'):'—'}</p>`}`;
}
const favDef=()=>ANN.filter(x=>x.freq).map(x=>x.id);
const favDirty=()=>{const d=favDef();return d.length!=S.fav.length||d.some(i=>!S.fav.includes(i))};
window.favReset=function(){if(!confirm(t('frestoreq')))return;S.fav=favDef();save();render()};
function fav(id){const i=S.fav.indexOf(id);i<0?S.fav.push(id):S.fav.splice(i,1);save();render()}
function AnnD(id){
 const x=ANN.find(a=>a.id==id);
 const blk=l=>(x[l]||[]).map(p=>p.trim()?`<div class="par ${l}" style="font-size:${S.fs}px">${p}</div>`:'').join('');
 return hdr(x.title)+`<div class="row" style="margin-bottom:6px"><button class="chip" onclick="fsz(-2)">A−</button><button class="chip" onclick="fsz(2)">A+</button><span id="fsv" style="color:var(--mt);font-size:12px">${S.fs}</span></div>
 <p style="color:var(--mt);font-size:12px;margin:2px 4px 10px">${t('fill')}</p>${blk('fa')}<div style="height:6px"></div>${blk('en')}`;
}
window.fsz=function(d){S.fs=Math.max(14,Math.min(36,S.fs+d));save();document.querySelectorAll('.par').forEach(e=>e.style.fontSize=S.fs+'px');const v=$('#fsv');if(v)v.textContent=S.fs};
window.AFTER={annd(){document.querySelectorAll('.f').forEach(e=>{e.contentEditable=true;e.onfocus=()=>{if(/^_+$/.test(e.textContent))e.textContent='';};e.onblur=()=>{if(!e.textContent.trim())e.textContent='______'}})}};
window.PAGES={};
/* ---------- Help (content in help.js) ---------- */
window.HP={};
function helpKey(){const p=stack[stack.length-1];return {sched:'sched',cal:'cal',home:'home',ann:'ann',annd:'ann',wx:'wx',rep:'rep',repf:'rep',docs:'docs',dpg:'docs',lib:'lib',pax:'pax',notes:'notes',compass:'compass',alarm:'alarm',set:'set',annedit:'annedit',annedp:'annedit'}[p]||'home'}
window.showHelp=function(){
 const k=helpKey(),h=(HP[k]||HP.home);if($('#hlp'))return;
 const d=document.createElement('div');d.id='hlp';d.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.55);display:flex;align-items:flex-end';
 d.innerHTML=`<div class="card" style="background:var(--bg2);width:100%;max-height:78%;overflow:auto;margin:0;border-radius:24px 24px 0 0;padding:18px"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b style="font-size:17px">${h.title[S.ui]||h.title.en}</b><button class="chip" onclick="$('#hlp').remove()">${t('close')}</button></div><div style="font-size:14px;line-height:2">${h[S.ui]||h.en}</div></div>`;
 d.onclick=e=>{if(e.target==d)d.remove()};document.body.appendChild(d);
};
/* ---------- Settings ---------- */
const COLORS=['#2f7bff','#19c3d6','#19c37d','#f5a524','#ff5d73','#a06bff'];
const chips=(arr,cur,fn)=>`<div class="row">${arr.map(a=>`<button class="chip ${cur==a[0]?'on':''}" onclick="${fn}('${a[0]}')">${a[1]}</button>`).join('')}</div>`;
window.setU=(k,v)=>{S.u[k]=v;save();render()};
window.setUt=v=>setU('t',v);window.setUw=v=>setU('w',v);window.setUd=v=>setU('d',v);window.setUe=v=>setU('e',v);
function Settings(){
 const fa=S.ui=='fa';
 const seg=(label,arr,cur,fn)=>`<div class="urow"><span>${label}</span><div class="seg">${arr.map(a=>`<button class="${cur==a[0]?'on':''}" onclick="${fn}('${a[0]}')">${a[1]}</button>`).join('')}</div></div>`;
 const helpAcc=Object.keys(HP).filter(k=>k!='docs'&&k!='sched').map(k=>`<details class="fold in"><summary>${HP[k].title[S.ui]||HP[k].title.en}</summary><div class="htxt">${HP[k][S.ui]||HP[k].en}</div></details>`).join('');
 const ic={wa:'<path d="M5 19l1.3-3.6A7.5 7.5 0 1 1 9 18z"/><path d="M9.5 9.5c.3 2.5 2.5 4.7 5 5"/>',tg:'<path d="M21 4L3 11l6 2.5L11 20l3.5-4.5 4.5 3z"/><path d="M9 13.5L21 4"/>',bl:'<path d="M12 3.5a8.5 8.5 0 1 1-6.5 14L4 20.5V12a8.5 8.5 0 0 1 8-8.5z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>'};
 const contact=(k,color,label,url)=>`<button class="contact" onclick="openLink('${url}')"><i style="background:${color}"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg></i>${label}</button>`;
 const sec=(k,ico,title,sub,body)=>`<details class="fold set" data-k="${k}" ${window.SETK==k?'open':''} ontoggle="setFold(this)"><summary><span style="font-size:20px;margin-inline-end:10px">${ico}</span><b>${title}</b><small style="display:block;color:var(--mt);font-weight:400">${sub}</small></summary>${body}</details>`;
  return hdr(t('set'))+`
  ${sec('look','🎨',fa?'ظاهر':'Appearance',fa?'تم، طرح و رنگ':'Themes and colors',`<h3 class="s">${fa?'تم برنامه':'App theme'}</h3><div class="row" style="flex-wrap:wrap"><button class="chip ${SKINS[S.skin]?'':'on'}" onclick="setSkin('')">${fa?'اصلی':'Default'}</button>${Object.keys(SKINS).map(k=>`<button class="chip ${S.skin==k?'on':''}" onclick="setSkin('${k}')">${SKINS[k][fa?0:1]}</button>`).join('')}</div><h3 class="s">${t('theme')}</h3>${chips([['light',t('light')],['dark',t('dark')],['auto',fa?'سیستم':'System']],S.theme,'setTheme')}
<h3 class="s">${t('color')}</h3><div class="row">${COLORS.map(c=>`<div class="sw ${S.acc==c?'on':''}" style="background:${c}" onclick="S.acc='${c}';save();render()"></div>`).join('')}</div>
<div class="row" style="margin-top:14px"><button class="chip ${S.awake?'on':''}" onclick="S.awake=!S.awake;save();render()">${t('awake')}</button></div>`)}
  ${sec('gen','🌐',fa?'عمومی':'General',fa?'زبان و واحدها':'Language and units',`<h3 class="s">${t('lang')}</h3>${chips([['en','English'],['fa','فارسی']],S.ui,'setUi')}
<h3 class="s">${t('units')}</h3><div class="card units">${seg(t('ut'),[['c','°C'],['f','°F']],S.u.t,'setUt')}${seg(t('uw'),[['kmh','km/h'],['kt','kt'],['ms','m/s'],['mph','mph']],S.u.w,'setUw')}${seg(t('ud'),[['km','km'],['nm','NM'],['mi','mi']],S.u.d,'setUd')}${seg(t('ue'),[['ft','ft'],['m','m']],S.u.e,'setUe')}</div>`)}
  ${window.IOS?'':sec('acc','🔑',fa?'حساب‌ها':'Accounts',fa?'پاک کردن رمزهای ذخیره‌شده':'Forget saved logins',`${window.IOS?'':`<h3 class="s">${t('forget')}</h3><div class="row"><button class="chip" onclick="A.forgetAcms&&A.forgetAcms(1);alert('OK')">ACMS</button><button class="chip" onclick="A.forgetAcms&&A.forgetAcms(2);alert('OK')">FleetWatch</button><button class="chip" onclick="A.forgetAcms&&A.forgetAcms(3);alert('OK')">${fa?'پورتال':'Portal'}</button></div>`}`)}
  ${window.annCfg?sec('ann','📢',fa?'انانسمنت':'Announcements',fa?'ویرایش، ورود و خروجی':'Edit, import, export',`${window.annCfg?annCfg():''}`):''}
  ${sec('bk','💾',fa?'داده‌ها':'Data',fa?'پشتیبان‌گیری و بازیابی':'Backup and restore',`<h3 class="s">${fa?'پشتیبان‌گیری و بازیابی':'Backup & restore'}</h3><div class="card" style="font-size:12.5px;line-height:1.9;color:var(--mt)">${HP.set.bk[S.ui]||HP.set.bk.en}</div><div class="row"><button class="btn g" onclick="exportBackup()">${fa?'ذخیره / ارسال بکاپ':'Save / share backup'}</button><button class="btn g" onclick="A.pickBackup&&A.pickBackup()">${fa?'بازیابی از فایل':'Restore from file'}</button></div>`)}
  ${sec('help','❓',t('help'),fa?'راهنمای بخش‌ها':'How each page works',`${helpAcc}`)}
  ${sec('about','ℹ️',fa?'درباره':'About',`${t('ver')} ${APP_VER}`,`${A.checkUpdate?`<button class="btn w upbtn" style="width:100%;margin-top:10px" onclick="A.checkUpdate()">${fa?'به‌روزرسانی':'Check for update'}</button>`:''}
<div class="card" style="font-size:14px;line-height:2.1"><b>Aseman Cabin Crew</b><br>${t('ver')} ${APP_VER}<br>${fa?'طرح و اجرا: کاظم فرج‌الهی':'Design &amp; Implementation: Kazem Farajollahi'}<br><span style="color:var(--mt);font-size:12px">${fa?'© کلیه حقوق محفوظ است.':'© All rights reserved.'}</span>${window.IOS?'':`<br><span style="color:#e5484d;font-size:10px">${fa?'تاریخ انقضا: ۱۵ فروردین ۱۴۰۶':'Valid until: 15 Farvardin 1406 (4 April 2027)'}</span>`}
<div class="contacts">${contact('wa','#1faa53',fa?'واتساپ':'WhatsApp','https://wa.me/ka_farajollahi')}${contact('tg','#2694d8',fa?'تلگرام':'Telegram','https://t.me/Ka_Farajollahi')}${contact('bl','#12a594',fa?'بله':'Bale','https://ble.ir/ka_farajollahi')}</div></div>`)}
  ${window.IOS?'':`<button class="btn w" style="background:#ff5d73;margin-top:14px" onclick="A.exit?A.exit():window.close()">${t('exit')}</button>`}`;
}
window.setUi=v=>{S.ui=v;save();render()};window.setTheme=v=>{S.theme=v;save();render()};
window.addEventListener('load',()=>{
 render();
 setTimeout(()=>{const s=$('#splash');s.style.opacity=0;setTimeout(()=>s.remove(),700)},3400);
});

window.setFold=d=>{if(d.open){window.SETK=d.dataset.k;document.querySelectorAll('details.set[open]').forEach(x=>{if(x!==d)x.open=false})}else if(window.SETK==d.dataset.k)window.SETK=null};
window.setUpd=v=>document.body.classList.toggle('upd',!!v);
window.addEventListener('load',()=>{document.head.insertAdjacentHTML('beforeend','<style>details.set{margin-bottom:10px}body.upd [onclick*="\'set\'"],body.upd .upbtn,body.upd details[data-k=about]>summary{position:relative}body.upd [onclick*="\'set\'"]::after,body.upd .upbtn::after,body.upd details[data-k=about]>summary::after{content:"";position:absolute;top:6px;left:6px;width:11px;height:11px;border-radius:50%;background:#ff3b30}</style>');window.A&&0;if(A.hasUpdate)setUpd(A.hasUpdate())});

var SKINS={night:['🌙 کابین شب','🌙 Night cabin','#5b9dff','dark'],sunset:['🌅 غروب ابرها','🌅 Sunset','#ff9a62','dark'],gold:['✨ طلایی','✨ Gold','#d9b44a','dark'],ticket:['🛫 کارت پرواز','🛫 Boarding pass','#b23a2b','light'],cockpit:['🟢 کاکپیت','🟢 Cockpit','#1fd873','dark']};
window.setSkin=k=>{S.skin=k;save();render()};
