/* Weather & Route briefing. Data is fetched online on the ground, then kept in the app for offline use in flight. */
const TB={
 from:{fa:'مبدا (کد IATA یا شهر)',en:'Origin (IATA or city)'},to:{fa:'مقصد (کد IATA یا شهر)',en:'Destination (IATA or city)'},
 fn:{fa:'شماره پرواز',en:'Flight No.'},go:{fa:'دریافت اطلاعات (آنلاین)',en:'Fetch briefing (online)'},
 dist:{fa:'مسافت',en:'Distance'},ete:{fa:'زمان تقریبی پرواز',en:'Est. flight time'},hdg:{fa:'جهت اولیه',en:'Initial heading'},
 ltd:{fa:'ساعت محلی مقصد',en:'Local time (dest.)'},ltf:{fa:'ساعت محلی مبدا',en:'Local time (origin)'},diff:{fa:'اختلاف ساعت',en:'Time difference'},
 over:{fa:'کشورهای مسیر',en:'Countries overflown'},dest:{fa:'خلاصه مقصد',en:'Destination summary'},
 cap:{fa:'پایتخت',en:'Capital'},cur:{fa:'ارز',en:'Currency'},lg:{fa:'زبان',en:'Language'},dial:{fa:'کد تلفن',en:'Dial code'},
 ap:{fa:'فرودگاه',en:'Airport'},elev:{fa:'ارتفاع فرودگاه',en:'Elevation'},rwy:{fa:'طولانی‌ترین باند',en:'Longest runway'},
 wx:{fa:'هواشناسی',en:'Weather'},temp:{fa:'دمای فعلی',en:'Temp now'},eta:{fa:'دمای پیش‌بینی هنگام فرود',en:'Forecast temp at arrival'},
 wind:{fa:'باد',en:'Wind'},err:{fa:'دریافت آنلاین ناموفق بود.',en:'Online fetch failed.'},nodata:{fa:'اطلاعاتی ذخیره نشده است. روی زمین و با اینترنت دکمه‌ی دریافت را بزنید.',en:'No saved data. On the ground with internet, tap Fetch.'},
 ld:{fa:'در حال دریافت…',en:'Fetching…'},nf:{fa:'فرودگاه پیدا نشد. با کد IATA مثل THR یا MHD امتحان کنید.',en:'Airport not found. Try an IATA code such as THR.'},
 ann:{fa:'برای انانس',en:'For announcements'},hh:{fa:'ساعت',en:'h'},mm:{fa:'دقیقه',en:'min'},
 saved:{fa:'ذخیره‌شده در',en:'Saved at'},offl:{fa:'(آفلاین — آخرین اطلاعات دریافت‌شده)',en:'(offline — last fetched data)'},
 route:{fa:'نقشه مسیر',en:'Route map'},radar:{fa:'رادار بارش',en:'Rain radar'},sat:{fa:'ابر (ماهواره)',en:'Clouds (satellite)'},sig:{fa:'اطلاعات مهم و مخاطره‌آمیز هواشناسی برای پرواز',en:'Significant & hazardous weather for flight'},street:{fa:'نقشه خیابانی',en:'Street map'},
 wpt:{fa:'شاخص‌های مسیر (راهنما، نه پیش‌بینی رسمی)',en:'Along-route indicators (guide only, not official)'},offmap:{fa:'لایه‌های رنگی فقط آنلاین کار می‌کنند.',en:'Colour layers need internet.'},
 refresh:{fa:'به‌روزرسانی',en:'Refresh'},cape:{fa:'ناپایداری',en:'Instability'},gust:{fa:'تندباد',en:'Gust'},jet:{fa:'باد ۲۵۰hPa',en:'Jet 250hPa'},rain:{fa:'بارش',en:'Rain'},none:{fa:'گزارش مخاطره‌آمیزی در محدوده مسیر پیدا نشد.',en:'No hazardous weather reports found near the route.'},hzn:{TURB:{fa:'تلاطم',en:'Turbulence'},CONVECTIVE:{fa:'رعدوبرق و توده‌های همرفتی',en:'Thunderstorms / convection'},TS:{fa:'رعدوبرق',en:'Thunderstorms'},ICE:{fa:'یخ‌زدگی',en:'Icing'},VA:{fa:'خاکستر آتشفشانی',en:'Volcanic ash'},MTW:{fa:'امواج کوهستانی',en:'Mountain waves'},IFR:{fa:'دید کم',en:'Low visibility'}}
};
const tb=k=>(TB[k]&&(TB[k][S.ui]||TB[k].en))||k;
const APX={};AP.forEach(a=>{APX[a[0]]=a});
const CTN={};Object.entries(CT).forEach(([k,v])=>{CTN[parseInt(v[0])]=[k,v]});
const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI;
/* ---- units (Settings → Units) ---- */
const cvT=c=>'\u2066'+(S.u.t=='f'?Math.round(c*9/5+32)+'°F':Math.round(c)+'°C')+'\u2069';
const cvW=kt=>S.u.w=='kmh'?Math.round(kt*1.852)+' km/h':S.u.w=='ms'?(kt*0.5144).toFixed(1)+' m/s':S.u.w=='mph'?Math.round(kt*1.15078)+' mph':Math.round(kt)+' kt';
const cvD=nm=>S.u.d=='km'?Math.round(nm*1.852)+' km':S.u.d=='mi'?Math.round(nm*1.15078)+' mi':Math.round(nm)+' NM';
const cvE=ft=>S.u.e=='m'?Math.round(ft*0.3048)+' m':Math.round(ft)+' ft';
function gcd(a,b){const dl=rad(b[6]-a[6]),p1=rad(a[5]),p2=rad(b[5]);const h=Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;return 2*6371*Math.asin(Math.sqrt(h))}
function bearing(a,b){const p1=rad(a[5]),p2=rad(b[5]),dl=rad(b[6]-a[6]);return (deg(Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl)))+360)%360}
function path(a,b,n=90){const p1=rad(a[5]),l1=rad(a[6]),p2=rad(b[5]),l2=rad(b[6]);
 const d=2*Math.asin(Math.sqrt(Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin((l2-l1)/2)**2));const o=[];
 for(let i=0;i<=n;i++){const f=i/n,A_=Math.sin((1-f)*d)/Math.sin(d||1e-9),B=Math.sin(f*d)/Math.sin(d||1e-9);
  const x=A_*Math.cos(p1)*Math.cos(l1)+B*Math.cos(p2)*Math.cos(l2),y=A_*Math.cos(p1)*Math.sin(l1)+B*Math.cos(p2)*Math.sin(l2),z=A_*Math.sin(p1)+B*Math.sin(p2);
  o.push([deg(Math.atan2(z,Math.hypot(x,y))),deg(Math.atan2(y,x))])}return o}
function inRing(x,y,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function countryAt(lat,lon){for(const [id,r] of GEO.c){if(inRing(lon,lat,r))return id}return 0}
function offMin(tz,d){const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
 const p={};f.formatToParts(d).forEach(x=>p[x.type]=x.value);return (Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(d/1000)*1000)/60000}
const tm=(tz,d)=>new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d);
const sgn=m=>(m<0?'-':'+')+String(Math.floor(Math.abs(m)/60)).padStart(2,'0')+':'+String(Math.abs(m)%60).padStart(2,'0');
const faKey=s=>s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[آأإ]/g,'ا').replace(/[\s\u200c()‌-]/g,'');
const FAX=Object.fromEntries('DXB دبی,SHJ شارجه,IST استانبول,SAW استانبول صبیحه,ESB آنکارا,AYT آنتالیا,NJF نجف,BGW بغداد,BSR بصره,EBL اربیل,ISU سلیمانیه,DAM دمشق,BEY بیروت,JED جده,MED مدینه,MCT مسقط,DOH دوحه,KWI کویت,EVN ایروان,TBS تفلیس,GYD باکو,KBL کابل,HEA هرات,DYU دوشنبه,SVO مسکو,DEL دهلی,BOM بمبئی,BKK بانکوک,PEK پکن,MXP میلان,KHD خرم‌آباد,SDG سنندج,BDH بندرلنگه,LFM لامرد,PGU عسلویه,KHK خارک,JYR جیرفت,IHR ایرانشهر,RJN رفسنجان,GCH گچساران,KHY خوی,PFQ پارس‌آباد,SXI سیری,AEU ابوموسی,LVP لاوان'.split(',').map(s=>[s.slice(0,3),s.slice(4)]));
const faList=v=>{const q=faKey(v),all=Object.entries({...FAX,...APFA});return[all.filter(e=>faKey(e[1])==q),all.filter(e=>faKey(e[1]).startsWith(q)),all.filter(e=>faKey(e[1]).includes(q))].flat().map(e=>APX[e[0]]).filter((a,i,l)=>a&&l.indexOf(a)==i)};
const isFa=s=>/[\u0600-\u06FF]/.test(s);
/* any other Persian place name: look it up online and take the nearest airport */
async function findFaOnline(q){try{const r=await(await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=fa&name='+encodeURIComponent(q.trim()))).json(),p=r.results&&r.results[0];if(!p)return null;
 let best=null,bd=1e9;for(const a of AP){if(!(a[8]>0))continue;const d=Math.hypot(a[5]-p.latitude,(a[6]-p.longitude)*Math.cos(p.latitude*Math.PI/180));if(d<bd){bd=d;best=a}}return bd<2?best:null}catch(e){return null}}
function findAp(q){q=q.trim();if(!q)return null;if(isFa(q))return faList(q)[0]||null;const u=q.toUpperCase();if(APX[u])return APX[u];const l=q.toLowerCase();
 return AP.find(a=>a[1]==u)||AP.find(a=>(a[3]||'').toLowerCase()==l)||AP.find(a=>(a[3]||'').toLowerCase().startsWith(l))||AP.find(a=>a[2].toLowerCase().includes(l))||null}
function sug(inp,box){const v=inp.value.trim().toLowerCase();const b=$('#'+box);if(v.length<2){b.innerHTML='';return}
 const r=isFa(v)?faList(v).slice(0,6):AP.filter(a=>a[0].toLowerCase().startsWith(v)||(a[3]||'').toLowerCase().startsWith(v)||a[2].toLowerCase().includes(v)).sort((a,b)=>(b[8]>0)-(a[8]>0)).slice(0,6);
 b.innerHTML=r.length?`<div class="sug">${r.map(a=>`<div onclick="$('#${inp.id}').value='${a[0]}';$('#${box}').innerHTML='';flSync()"><b>${a[0]}</b> · ${a[3]||''} — ${a[2]}</div>`).join('')}</div>`:''}
const WMO=c=>c==0?['☀️',{fa:'صاف',en:'Clear'}]:c<=3?['⛅',{fa:'نیمه‌ابری',en:'Partly cloudy'}]:c<=48?['🌫️',{fa:'مه',en:'Fog'}]:c<=57?['🌦️',{fa:'نم‌نم باران',en:'Drizzle'}]:c<=67?['🌧️',{fa:'باران',en:'Rain'}]:c<=77?['❄️',{fa:'برف',en:'Snow'}]:c<=82?['🌦️',{fa:'رگبار',en:'Showers'}]:c<=86?['🌨️',{fa:'بارش برف',en:'Snow showers'}]:['⛈️',{fa:'رعدوبرق',en:'Thunderstorm'}];
let BRI=null,MAP=null,LAY={},BA=null,BB=null,BPTS=null;
PAGES.wx=function(){
 const f=S.flight||{};
 return hdr(t('wx'))+`<div id="wxhead"></div><div class="card"><div style="position:relative;margin-bottom:10px"><label>${tb('from')}</label><input id="bf" dir="ltr" autocapitalize="characters" value="${f.f||''}" oninput="sug(this,'sf')"><div id="sf"></div></div>
 <div style="position:relative;margin-bottom:10px"><label>${tb('to')}</label><input id="bt" dir="ltr" autocapitalize="characters" value="${f.t||''}" oninput="sug(this,'st')"><div id="st"></div></div>
 <button class="btn w" onclick="buildBrief(true)">${tb('go')}</button></div><div id="bout"></div>`;
};
AFTER.wx=function(){const f=S.flight||{};if(f.f&&f.t)buildBrief(false)};
window.buildBrief=async function(refresh){
 const vf=$('#bf').value,vt=$('#bt').value,out=$('#bout'),a=findAp(vf)||(isFa(vf)?await findFaOnline(vf):null),b=findAp(vt)||(isFa(vt)?await findFaOnline(vt):null);
 if(!a||!b){out.innerHTML=`<div class="card">${tb('nf')}</div>`;return}
 S.flight={f:a[0],t:b[0],n:''};save();
 flSetRoute(a[0],b[0]);const RR=RTE(a,b),km=RR.km,nm=km/1.852,mins=Math.round(25+nm/7.4),hh=Math.floor(mins/60),mn=mins%60,hd=Math.round(bearing(a,b));
 const tza=tzlookup(a[5],a[6]),tzb=tzlookup(b[5],b[6]),now=new Date(),oa=offMin(tza,now),ob=offMin(tzb,now);
 const pts=RR.pts;const seen=[];pts.forEach(p=>{const id=countryAt(p[0],p[1]);if(id&&seen[seen.length-1]!==id&&!seen.includes(id))seen.push(id)});
 const nmOf=id=>{const c=CTN[id];return c?c[1][{fa:2,en:1}[S.ui]||1]:''};
 const ca=CT[b[4]]||[];const cn=ca[{fa:2,en:1}[S.ui]||1]||b[4];
 const kv=(k,v)=>`<div><small>${k}</small><b>${v}</b></div>`;
 BA=a;BB=b;BPTS=pts;
 out.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between;font-size:20px;font-weight:700;direction:ltr"><span>${a[0]}</span><span style="color:var(--acc)">✈</span><span>${b[0]}</span></div>
 <div style="direction:ltr;text-align:center;color:var(--mt);font-size:12px;margin-top:4px">${a[3]||a[2]} → ${b[3]||b[2]}${S.flight.n?' · '+S.flight.n:''}</div></div>
 <div class="kv">${kv(tb('dist'),cvD(nm)+' · '+Math.round(km)+' km')}${kv(tb('ete'),hh+tb('hh')+' '+mn+tb('mm'))}${kv(tb('hdg'),hd+'°')}${kv(tb('diff'),'\u2066'+sgn(ob-oa)+' h\u2069')}
 ${kv(tb('ltf'),tm(tza,now)+' ('+sgn(oa)+')')}${kv(tb('ltd'),tm(tzb,now)+' ('+sgn(ob)+')')}</div>
 <h3 class="s">${S.ui=='fa'?'استان‌های مسیر':'Provinces along the route'}</h3><div class="card" style="line-height:2">${RR.prov.map(p=>esc(p.n)).join(S.ui=='fa'?' ← ':' → ')||'—'}</div>
 <h3 class="s">${tb('over')}</h3><div class="card" style="line-height:2">${seen.map(nmOf).filter(x=>x).join(' ← ')||'—'}</div>
 <h3 class="s">${tb('dest')}</h3><div class="kv">${kv(tb('ap'),b[2])}${kv('Country',(ca[8]||'')+' '+cn)}${kv(tb('cap'),ca[4]||'—')}${kv(tb('cur'),ca[5]||'—')}${kv(tb('lg'),ca[6]||'—')}${kv(tb('dial'),ca[7]||'—')}${kv(tb('elev'),cvE(b[7]))}${kv(tb('rwy'),b[8]?cvE(b[8])+' ('+b[9]+')':'—')}</div>
 <h3 class="s">${tb('wx')}</h3><div id="wxb"><div class="card">${tb('ld')}</div></div>`;
 let raw=ld('wxraw',null);if(raw&&!(raw.a==a[0]&&raw.b==b[0]))raw=null;
 if(refresh||!raw){try{raw=await wxFetch(a,b,mins,tzb,pts);sv('wxraw',raw);renderWx(raw,false)}catch(e){if(raw)renderWx(raw,true);else $('#wxb').innerHTML=`<div class="card" style="border-color:#ff5d73">${tb('err')}<br><small style="color:var(--mt)">${tb('nodata')}</small></div>`}}
 else renderWx(raw,!navigator.onLine?true:false);
};
/* ---- Map: offline vector map always; online colour layers on demand ---- */
function drawMap(a,b,pts){
 const el=$('#mp');if(!el)return;if(!window.L){el.innerHTML='<div style="padding:20px;color:var(--mt)">Map library missing</div>';return}
 try{if(MAP)MAP.remove()}catch(e){}MAP=null;LAY={};
 const dark=document.documentElement.dataset.theme=='dark';
 el.style.background=dark?'#0b1a33':'#cfe0f5';
 MAP=L.map(el,{zoomControl:true,attributionControl:false,preferCanvas:true,minZoom:1,worldCopyJump:false});
 const lons=[pts[0][1]];for(let i=1;i<pts.length;i++){let l=pts[i][1];while(l-lons[i-1]>180)l-=360;while(l-lons[i-1]<-180)l+=360;lons.push(l)}
 const off=Math.round(((Math.min(...lons)+Math.max(...lons))/2)/360)*360;
 const land=L.layerGroup().addTo(MAP),bord=L.layerGroup().addTo(MAP);
 [-360,0,360].forEach(o=>{
  GEO.land.forEach(r=>L.polygon(r.map(p=>[p[1],p[0]+o+off]),{stroke:false,fillColor:dark?'#1d3866':'#f3efe2',fillOpacity:1,interactive:false}).addTo(land));
  GEO.c.forEach(c=>L.polyline(c[1].map(p=>[p[1],p[0]+o+off]),{color:dark?'#3d5f99':'#9aa9bf',weight:.8,interactive:false}).addTo(bord))});
 const ll=pts.map((p,i)=>[p[0],lons[i]]);
 L.polyline(ll,{color:'#ffffff',weight:7,opacity:.7,interactive:false}).addTo(MAP);
 L.polyline(ll,{color:S.acc,weight:4,interactive:false}).addTo(MAP);
 [[a,ll[0]],[b,ll[ll.length-1]]].forEach(([ap,c],i)=>L.circleMarker(c,{radius:8,color:'#fff',weight:3,fillColor:i?S.acc:'#19c37d',fillOpacity:1}).addTo(MAP).bindTooltip(ap[0],{permanent:true,direction:'top',offset:[0,-8]}));
 const mid=ll[Math.floor(ll.length/2)];
 MAP.fitBounds(L.latLngBounds(ll).pad(.3));
 setTimeout(()=>MAP&&MAP.invalidateSize(),300);setTimeout(()=>MAP&&MAP.invalidateSize(),1000);
}
window.ovl=async function(k,btn){
 if(!MAP)return;const note=$('#mnote');
 if(LAY[k]){MAP.removeLayer(LAY[k]);delete LAY[k];btn.classList.remove('on');return}
 if(!navigator.onLine){note.textContent=tb('offmap');return}
 btn.classList.add('on');note.textContent='';
 try{
  if(k=='street'){LAY[k]=L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png',{maxZoom:12,opacity:.9});LAY[k].addTo(MAP);LAY[k].bringToBack()}
  else if(k=='radar'||k=='sat'){
   const j=await (await fetch('https://api.rainviewer.com/public/weather-maps.json')).json();
   const fr=k=='radar'?j.radar.past[j.radar.past.length-1]:(j.satellite&&j.satellite.infrared&&j.satellite.infrared[j.satellite.infrared.length-1]);
   if(!fr)throw 0;const when=new Date(fr.time*1000).toISOString().slice(11,16)+'Z';
   LAY[k]=L.tileLayer(j.host+fr.path+'/256/{z}/{x}/{y}/'+(k=='radar'?'2/1_1':'0/0_0')+'.png',{opacity:.75,maxNativeZoom:7,maxZoom:12});LAY[k].addTo(MAP);note.textContent=(k=='radar'?tb('radar'):tb('sat'))+' · '+when;
  }else if(k=='sig'){
   const sg=BRI&&BRI.sig||await getSig();const g=L.layerGroup();const col={TURB:'#ff9f1a',CONVECTIVE:'#ff3b30',TS:'#ff3b30',ICE:'#2fa8ff',VA:'#8e5b3a',MTW:'#ffcc00'};
   sg.forEach(s=>{const c=col[s.hz]||'#ff9f1a';const poly=L.polygon(s.c,{color:c,weight:2,fillColor:c,fillOpacity:.25}).addTo(g);poly.bindTooltip(s.hz+(s.sev?' '+s.sev:'')+(s.txt?' — '+s.txt.slice(0,90):''),{sticky:true})});
   LAY[k]=g;g.addTo(MAP);note.textContent=sg.length?sg.length+' SIGMET/AIRMET':tb('none');
  }
 }catch(e){btn.classList.remove('on');note.textContent=tb('err')}
};
async function getSig(){
 const J=async u=>{try{return await (await fetch(u)).json()}catch(e){return[]}};
 const [a,b]=await Promise.all([J('https://aviationweather.gov/api/data/isigmet?format=json'),J('https://aviationweather.gov/api/data/airsigmet?format=json')]);
 const out=[];[...(Array.isArray(a)?a:[]),...(Array.isArray(b)?b:[])].forEach(s=>{
  const cs=(s.coords||s.geom||[]).map(c=>[+(c.lat??c[0]),+(c.lon??c[1])]).filter(c=>isFinite(c[0])&&isFinite(c[1]));
  if(cs.length>=3)out.push({hz:String(s.hazard||s.airSigmetType||'').toUpperCase(),sev:s.severity||s.qualifier||'',txt:s.rawAirSigmet||s.rawSigmet||'',c:cs})});
 return out;
}
/* ---- fetch + render weather ---- */
async function wxFetch(a,b,mins,tzb,pts){
 const J=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
 const om=ap=>J(`https://api.open-meteo.com/v1/forecast?latitude=${ap[5]}&longitude=${ap[6]}&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m&wind_speed_unit=kn&timezone=auto&forecast_days=2`);
 const [wa,wb]=await Promise.all([om(a),om(b)]);
 let metar=[],taf=[],sig=[],wp=[];
 try{const ids=[a[1],b[1]].join(',');metar=await J(`https://aviationweather.gov/api/data/metar?ids=${ids}&format=json`);taf=await J(`https://aviationweather.gov/api/data/taf?ids=${ids}&format=json`)}catch(e){}
 try{sig=await getSig()}catch(e){}
 try{
  const idx=[0,1,2,3,4,5,6].map(i=>Math.round(i*(pts.length-1)/6)),la=idx.map(i=>pts[i][0].toFixed(2)).join(','),lo=idx.map(i=>pts[i][1].toFixed(2)).join(',');
  const r=await J(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&hourly=temperature_2m,cape,wind_gusts_10m,precipitation,cloud_cover,wind_speed_250hPa&wind_speed_unit=kn&timezone=GMT&forecast_days=2`);
  const arr=Array.isArray(r)?r:[r];
  wp=arr.map((x,i)=>{const when=new Date(Date.now()+mins*60000*i/6),key=when.toISOString().slice(0,13)+':00',k=x.hourly.time.indexOf(key),g=n=>k>=0?x.hourly[n][k]:null;
   return{t:when.toISOString().slice(11,16)+'Z',temp:g('temperature_2m'),cape:g('cape'),gust:g('wind_gusts_10m'),rain:g('precipitation'),cloud:g('cloud_cover'),jet:g('wind_speed_250hPa')}});
 }catch(e){}
 const eta=Date.now()+mins*60000,p={};new Intl.DateTimeFormat('en-US',{timeZone:tzb,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit'}).formatToParts(new Date(eta)).forEach(x=>p[x.type]=x.value);
 const ix=wb.hourly.time.indexOf(`${p.year}-${p.month}-${p.day}T${p.hour}:00`);
 const raw={ts:Date.now(),a:a[0],b:b[0],ac:a[1],bc:b[1],wa:wa.current,wb:wb.current,etaT:ix>=0?wb.hourly.temperature_2m[ix]:null,eta,tzb,metar,taf,sig,wp,mins};
 BRI=raw;return raw;
}
function lvl(x,y,z){return x>=z?3:x>=y?2:1}
function renderWx(raw,offline){
 BRI=raw;const box=$('#wxb');if(!box)return;
 const a=APX[raw.a],b=APX[raw.b];
 const card=(ap,w)=>{const [e,n]=WMO(w.weather_code);return `<div class="card"><div class="row" style="justify-content:space-between"><b style="direction:ltr">${ap[0]} · ${ap[3]||ap[2]}</b><span style="font-size:30px">${e}</span></div>
  <div class="kv" style="margin-top:8px"><div><small>${tb('temp')}</small><b>${cvT(w.temperature_2m)}</b></div><div><small>${n[S.ui]||n.en}</small><b>${tb('wind')} ${Math.round(w.wind_direction_10m)}° / ${cvW(w.wind_speed_10m)}</b></div></div></div>`};
 const rw=(code)=>{const m=(raw.metar.find&&raw.metar.find(x=>x.icaoId==code)||{}).rawOb,tf=(raw.taf.find&&raw.taf.find(x=>x.icaoId==code)||{}).rawTAF;return m||tf?`<pre>${[m,tf].filter(Boolean).join('\n\n')}</pre>`:''};
 const col=['','#19c37d','#ff9f1a','#ff3b30'];
 const wps=(raw.wp||[]).map(w=>{const l=Math.max(w.cape==null?1:lvl(w.cape,1000,2500),w.jet==null?1:lvl(w.jet,100,140),w.gust==null?1:lvl(w.gust,30,45),w.rain>=2?2:1);
  return `<tr><td><i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${col[l]}"></i></td><td>${w.t}</td><td>${w.temp==null?'—':cvT(w.temp)}</td><td>${w.cape==null?'—':Math.round(w.cape)}</td><td>${w.jet==null?'—':cvW(w.jet)}</td><td>${w.gust==null?'—':cvW(w.gust)}</td><td>${w.rain==null?'—':w.rain+' mm'}</td></tr>`}).join('');
 const when=new Date(raw.ts);
 const hd=$('#wxhead');if(hd)hd.innerHTML=`<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px"><div style="font-size:13px;line-height:1.7"><small style="color:var(--mt);display:block">${tb('saved')}</small><b>${when.toLocaleDateString()} ${when.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</b> <span style="color:var(--mt);font-size:11px">${offline?tb('offl'):''}</span></div><button class="btn" style="background:#2f7bff;padding:10px 18px;font-size:14px" onclick="buildBrief(true)">${tb('refresh')}</button></div>`;
 box.innerHTML=''
 +card(a,raw.wa)+rw(raw.ac)+card(b,raw.wb)+rw(raw.bc)
 +`<div class="card" style="border-color:var(--acc)"><small style="color:var(--mt)">${tb('ann')}</small><div style="font-size:15px;line-height:2;margin-top:4px">${tb('ltd')}: <b>${tm(raw.tzb,new Date(raw.eta))}</b> (ETA)<br>${tb('eta')}: <b>${raw.etaT==null?'—':cvT(raw.etaT)}</b></div></div>`
 +sigOnRoute(raw)+(()=>{const A_=APX[raw.a],B_=APX[raw.b];if(!A_||!B_)return'';const pad=5,la0=Math.min(A_[5],B_[5])-pad,la1=Math.max(A_[5],B_[5])+pad,lo0=Math.min(A_[6],B_[6])-pad,lo1=Math.max(A_[6],B_[6])+pad;
  const hit=(raw.sig||[]).filter(s=>s.c.some(p=>p[0]>=la0&&p[0]<=la1&&p[1]>=lo0&&p[1]<=lo1)&&!onRouteSig(s)).slice(0,8);
  return `<h3 class="s">${sigHead('near')}</h3><div class="card" style="line-height:1.9;font-size:13px">`+(hit.length?hit.map(s=>{const n=TB.hzn[s.hz]||{fa:s.hz||'—',en:s.hz||'—'};return `<div style="margin-bottom:8px"><b>${n[S.ui]||n.en}</b>${s.sev?' · '+esc(String(s.sev)):''}<pre>${esc((s.txt||'').slice(0,160))}</pre></div>`}).join(''):`<span style="color:var(--mt)">${tb('none')}</span>`)+`</div>`})();
}

function sigOnRoute(raw){
 if(!BPTS||!raw.sig||!raw.sig.length)return '';
 const hits=raw.sig.filter(s=>{const ring=s.c.map(c=>[c[1],c[0]]);return BPTS.some(p=>inRing(p[1],p[0],ring))}).slice(0,6);
 if(!hits.length)return `<h3 class="s">${sigHead('route')}</h3><div class="card" style="color:var(--mt);font-size:13px">${S.ui=='fa'?'هیچ هشدار مهم هواشناسی فعالی روی مسیر پیدا نشد (آخرین دریافت).':'No active significant-weather warnings found on the route (last fetch).'}</div>`;
 const col={TURB:'#ff9f1a',CONVECTIVE:'#ff3b30',TS:'#ff3b30',ICE:'#2fa8ff',VA:'#8e5b3a',MTW:'#ffcc00'};
 return `<h3 class="s">${sigHead('route')}</h3>`+hits.map(s=>`<div class="card" style="border-inline-start:5px solid ${col[s.hz]||'#ff9f1a'}"><b>${esc(s.hz||'SIGMET')} ${esc(s.sev||'')}</b><pre>${esc((s.txt||'').slice(0,300))}</pre></div>`).join('');
}

const SIGH={route:{fa:'هشدارهای مخاطره‌آمیز هواشناسی روی مسیر',en:'Hazardous weather warnings on the route'},near:{fa:'هشدارهای هواشناسی اطراف مسیر',en:'Weather warnings near the route'}};
const sigHead=k=>SIGH[k][S.ui]||SIGH[k].en;
const onRouteSig=s=>!!BPTS&&BPTS.some(p=>inRing(p[1],p[0],s.c.map(c=>[c[1],c[0]])));

