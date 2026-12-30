/* flight.js: offline route (AIP airway waypoints + province borders, js/routes.js) and the flight tile */
const APFA={THR:'تهران (مهرآباد)',IKA:'تهران (امام)',MHD:'مشهد',SYZ:'شیراز',IFN:'اصفهان',TBZ:'تبریز',AWZ:'اهواز',KIH:'کیش',BND:'بندرعباس',GSM:'قشم',KER:'کرمان',AZD:'یزد',ZAH:'زاهدان',ZBR:'چابهار (کنارک)',RAS:'رشت',SRY:'ساری',OMH:'ارومیه',ADU:'اردبیل',KSH:'کرمانشاه',HDM:'همدان',BUZ:'بوشهر',ABD:'آبادان',MRX:'ماهشهر',DEF:'دزفول',IIL:'ایلام',CQD:'شهرکرد',YES:'یاسوج',XBJ:'بیرجند',BJB:'بجنورد',AFZ:'سبزوار',TCX:'طبس',GBT:'گرگان',NSH:'نوشهر',RZR:'رامسر',JWN:'زنجان',SNX:'سمنان',GZW:'قزوین',PYK:'کرج (پیام)',LRR:'لار',LFM:'لامرد',FAZ:'فسا',BXR:'بم',JYR:'جیرفت',SYJ:'سیرجان',RJN:'رفسنجان',ACZ:'زابل',IHR:'ایرانشهر',JSK:'جاسک',PGU:'عسلویه',BDH:'بندرلنگه',LVP:'لاوان',SXI:'سیری',AEU:'ابوموسی',KHK:'خارک',GCH:'گچساران',AKW:'امیدیه',KKS:'کاشان',PFQ:'پارس‌آباد',IMQ:'ماکو',KNR:'جم',CKT:'سرخس',
 DXB:'دبی',SHJ:'شارجه',MCT:'مسقط',DOH:'دوحه',KWI:'کویت',NJF:'نجف',BGW:'بغداد',BSR:'بصره',EBL:'اربیل',IST:'استانبول',EVN:'ایروان',TBS:'تفلیس',DMM:'دمام',JED:'جده',MED:'مدینه'};
const RTC={};
function RTE(a,b){
 const key=a[0]+b[0]+S.ui;if(RTC[key])return RTC[key];
 const hav=(p,q)=>gcd([0,0,0,0,0,p[0],p[1]],[0,0,0,0,0,q[0],q[1]]);
 const A0=[a[5],a[6]],B0=[b[5],b[6]],N=RT.n.map(n=>[n[1],n[2]]).concat([A0,B0]),s=N.length-2,g=N.length-1;
 const adj=N.map(()=>[]),add=(i,j,w)=>{adj[i].push([j,w]);adj[j].push([i,w])};
 RT.e.forEach(([i,j])=>add(i,j,hav(N[i],N[j])));
 [s,g].forEach(end=>{const near=RT.n.map((n,i)=>[hav(N[end],N[i]),i]).sort((x,y)=>x[0]-y[0]);near.filter((x,i)=>i<4||x[0]<150).forEach(x=>add(end,x[1],x[0]*1.25+5))});
 const direct=hav(A0,B0);add(s,g,direct*1.25+10);
 const D=N.map(()=>1e9),P=[],done=[];D[s]=0;
 for(;;){let u=-1;for(let i=0;i<N.length;i++)if(!done[i]&&D[i]<1e9&&(u<0||D[i]<D[u]))u=i;if(u<0||u==g)break;done[u]=1;adj[u].forEach(([v,w])=>{if(D[u]+w<D[v]){D[v]=D[u]+w;P[v]=u}})}
 let line=[];for(let i=g;i!==undefined;i=P[i])line.unshift(N[i]);
 let len=0;for(let i=1;i<line.length;i++)len+=hav(line[i-1],line[i]);
 if(line.length<3||len>direct*1.3+60){line=path(a,b,40);len=direct}
 /* dense points every ~4 km */
 const pts=[line[0]];for(let i=1;i<line.length;i++){const p=line[i-1],q=line[i],n=Math.max(1,Math.ceil(hav(p,q)/4));for(let k=1;k<=n;k++)pts.push([p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])}
 const at=(lat,lon)=>{const p=RT.p.find(x=>x[2].some(r=>inRing(lon,lat,r)));if(p)return S.ui=='fa'?p[0]:p[1];
  const c=CTN[countryAt(lat,lon)];return c&&c[1][1]!='Iran'?c[1][S.ui=='fa'?2:1]||c[1][1]:''};
 let d=0;const seg=[];pts.forEach((p,i)=>{if(i)d+=hav(pts[i-1],p);const n=at(p[0],p[1]);if(!n)return;const L=seg[seg.length-1];if(L&&L.n==n)L.d1=d;else seg.push({n,d0:d,d1:d})});
 const prov=[];seg.filter((x,i)=>i==0||i==seg.length-1||x.d1-x.d0>=15).forEach(x=>{const L=prov[prov.length-1];if(L&&L.n==x.n)L.d1=x.d1;else prov.push({...x})});
 /* a route running along a border must not repeat A,B,A,B */
 for(let i=2;i<prov.length;i++)if(prov[i].n==prov[i-2].n){prov.splice(i,1);i--}
 for(let i=prov.length-1;i>0;i--)if(prov[i].n==prov[i-1].n)prov.splice(i,1);
 prov.forEach(x=>x.t=Math.min(1,(x.d0+x.d1)/2/(d||1)));
 return RTC[key]={pts,km:len,prov};
}
const flAps=()=>{const f=S.flight||{},a=f.f&&APX[f.f],b=f.t&&APX[f.t];return a&&b&&a!==b?[a,b]:null};
const apName=c=>{const a=APX[c];return S.ui=='fa'&&APFA[c]?APFA[c]:a?a[3]||c:c};
function flSetRoute(f,t){const o=S.flight||{};if((o.f||'')==f&&(o.t||'')==t)return false;S.flight={f,t,n:''};save();if(!FL.start){FL={dur:0,start:0};sv('fl',FL)}return true}
/* type a few letters (Persian or English name, or code): airports starting with them are listed under the fields */
const flNorm=v=>(v||'').toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/آ/g,'ا').replace(/[\u200c\s\-]+/g,' ').trim();
function flFind(q){
 q=flNorm(q);if(!q)return[];
 const hit=v=>{v=flNorm(v);return v.startsWith(q)||v.replace(/[()]/g,'').split(' ').some(w=>w.startsWith(q))};
 const rank=a=>(a[0].toLowerCase()==q?0:4)+(a[4]=='IR'?0:2)+([APFA[a[0]],a[3],a[0]].some(v=>v&&flNorm(v).startsWith(q))?0:1);
 return AP.filter(a=>a[0]&&[a[0],a[1],a[2],a[3],APFA[a[0]]].some(v=>v&&hit(v))).sort((x,y)=>rank(x)-rank(y)).slice(0,6);
}
const flText=c=>c&&APX[c]?apName(c)+' · '+c:'';
const flField=(id,label,c)=>`<label>${label}<input id="${id}" data-c="${c&&APX[c]?c:''}" value="${esc(flText(c))}" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${LL('نام یا کد','Name or code')}" onfocus="this.select()" oninput="flType(this)"></label>`;
window.flType=function(el){
 const v=el.value.trim().toUpperCase();el.dataset.c=v.length==3&&APX[v]?v:'';flPick();
 $('#fsug').innerHTML=flFind(el.value).map(a=>`<div onclick="flChoose('${el.id}','${a[0]}')"><b>${a[0]}</b> · ${esc(apName(a[0]))}${APFA[a[0]]&&S.ui=='fa'?'':' — '+esc(a[2]||'')}</div>`).join('');
};
window.flChoose=function(id,c){const el=$('#'+id);el.dataset.c=c;el.value=flText(c);el.blur();$('#fsug').innerHTML='';flPick()};
window.flPick=function(){flSetRoute($('#ff').dataset.c,$('#ft').dataset.c);FL.dur=(+($('#fh').value||0))*60+(+($('#fm').value||0));sv('fl',FL)};
const FTRASH=`<button class="ftr" onclick="flSure(flClear)" aria-label="clear"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button>`;
window.flClear=function(){S.flight={f:'',t:'',n:''};save();FL={dur:0,start:0};sv('fl',FL);render()};
const flNud=(run,m)=>run?`<button class="fnud" onclick="flNudge(${m})" aria-label="${m>0?'+5':'-5'} min"><svg viewBox="0 0 24 24" width="14" height="14" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"><path d="M5 12h14${m>0?'M12 5v14':''}"/></svg></button>`:'';
/* − / + correct the flight time by 5 minutes; the start time stays, so the plane's place follows the new time */
/* − / + change the flight time by 5 minutes; the plane moves to match the new time */
window.flNudge=function(m){if(!FL.start||!FL.dur)return;const n=Date.now();FL.start=Math.min(n,Math.max(n-FL.dur*60000,FL.start-m*60000));sv('fl',FL);render()};
window.flEdit=function(){const v=prompt(LL('مدت پرواز (ساعت:دقیقه)','Flight time (h:mm)'),hm2(FL.dur));if(v===null)return;const x=v.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).trim().match(/^(\d{1,2})(?:[:.： ](\d{1,2}))?$/),d=x?+x[1]*60+ +(x[2]||0):0;if(d<1||d>1200){alert(LL('مثلاً 1:25 وارد کنید.','Enter it like 1:25.'));return}FL.dur=d;sv('fl',FL);render()};
const flSure=f=>{if(confirm(LL('آیا مطمئن هستید؟','Are you sure?')))f()};window.flSure=flSure;
window.flHour=function(el){flPick();const first=!el.dataset.p&&el.value.length==1;el.dataset.p=el.value;if(first){const m=$('#fm');m.focus();m.select()}};
window.FlightTile=function(){
 const f=S.flight||{},run=!!(FL.start&&FL.dur),r=flAps(),show=!run&&FL.show&&r;
 if(!run&&!show)return `<div class="ftile form">${FTRASH}<div class="frow"><div class="froute">${flField('ff',LL('مبدا','From'),f.f)}${flField('ft',LL('مقصد','To'),f.t)}</div><div id="fsug" class="sug"></div><b>✈ ${t('fdur')}</b><div class="fi"><input id="fh" type="number" inputmode="numeric" min="0" max="20" placeholder="0" value="${FL.dur?Math.floor(FL.dur/60):''}" onfocus="this.dataset.p=this.value" oninput="flHour(this)"><span>${LL('ساعت','h')}</span><input id="fm" type="number" inputmode="numeric" min="0" max="59" placeholder="00" value="${FL.dur?FL.dur%60:''}" oninput="flPick()"><span>${LL('دقیقه','min')}</span></div><button class="fb" onclick="flStart()">${t('fstart')}</button></div></div>`;
 const R=r&&RTE(r[0],r[1]),prov=R?R.prov:[];
 const labels=prov.map(p=>`<g class="fpv" data-t="${p.t}" opacity="${run?'.6':'1'}"><circle cx="${(20+280*p.t).toFixed(1)}" cy="${(88-160*p.t*(1-p.t)).toFixed(1)}" r="2" fill="#fff"/><text font-size="8.5" fill="#fff" text-anchor="middle" direction="${S.ui=='fa'?'rtl':'ltr'}">${esc(p.n)}</text></g>`).join('');
 const D='M20,88 Q160,8 300,88';
 return `<div class="ftile run">${r?`<div class="fends ftop"><span class="fend">${flNud(run,-5)}<b>${esc(apName(r[0][0]))}</b></span>${FTRASH}<span class="fend"><b>${esc(apName(r[1][0]))}</b>${flNud(run,5)}</span></div>`:`<div class="fends ftop">${flNud(run,-5)}<span></span>${flNud(run,5)}</div>`}<svg id="fsvg" viewBox="0 0 320 ${r?126:100}" style="width:100%;display:block;direction:ltr"><path d="${D}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 5"/><path id="fprog" d="${D}" pathLength="100" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 100"/>
 <circle cx="20" cy="88" r="5" fill="#19c37d" stroke="#fff" stroke-width="2"/><circle cx="300" cy="88" r="5" fill="#ff5d73" stroke="#fff" stroke-width="2"/>${labels}
 <g id="fplane" transform="translate(20 88) rotate(-30)"><path d="M11,0 L-1,-3.5 L-5,-11 L-8,-11 L-5,-2.5 L-10,-2.5 L-13,-6 L-16,-6 L-13,0 L-16,6 L-13,6 L-10,2.5 L-5,2.5 L-8,11 L-5,11 L-1,3.5 Z" fill="#fff" stroke="#0b2a6b" stroke-width=".8"/></g></svg>
 <div class="fx">${run?`<span id="frem"></span><span id="fper"></span><span id="ftot" onclick="flEdit()" style="text-decoration:underline dotted;cursor:pointer">${t('ftot')} ${hm2(FL.dur)}</span>`:`<span>${LL('فاصله','Distance')} <bdi dir="ltr">${Math.round(R.km)} km</bdi></span>`}${r?'':FTRASH}<button class="fs" onclick="flSure(flStop)">${t('fstop')}</button></div></div>`;
};
/* province names: alternate above / below the path, move to a farther row if they would collide */
function flLayout(){
 const svg=$('#fsvg');if(!svg||svg.dataset.done)return;svg.dataset.done=1;
 const used=[];
 svg.querySelectorAll('.fpv').forEach((e,i)=>{
  const t=+e.dataset.t,tx=e.querySelector('text'),w=((tx.getComputedTextLength&&tx.getComputedTextLength())||tx.textContent.length*4.5)+4,y0=88-160*t*(1-t),x=Math.max(w/2+1,Math.min(319-w/2,20+280*t));
  const up=[-12,-23,-34,-45],dn=[18,29,36],a=i%2?dn:up,b=i%2?up:dn,rows=[a[0],a[1],b[0],b[1],a[2],b[2],up[3]];
  const box=dy=>[x-w/2,y0+dy-8,x+w/2,y0+dy+2];
  const free=dy=>{const c=box(dy);return c[1]>=0&&c[3]<=126&&!used.some(u=>c[0]<u[2]&&c[2]>u[0]&&c[1]<u[3]&&c[3]>u[1])};
  const dy=rows.find(free);
  if(dy===undefined){tx.remove();return}
  used.push(box(dy));tx.setAttribute('x',x.toFixed(1));tx.setAttribute('y',(y0+dy).toFixed(1));
 });
}
window.flStart=function(){
 flPick();if([$('#ff'),$('#ft')].some(e=>e.value.trim()&&!e.dataset.c)){alert(LL('فرودگاه را از لیست زیر فیلد انتخاب کنید.','Pick the airport from the list under the field.'));return}const d=FL.dur,r=flAps();
 if(d>1200)return;if(!d&&!r){alert(LL('مدت پرواز یا مبدا و مقصد را وارد کنید.','Enter the flight time, or origin and destination.'));return}
 FL={dur:d,start:d?Date.now():0,show:1};sv('fl',FL);render();
};
window.flStop=function(){FL={dur:FL.dur,start:0};sv('fl',FL);render()};
function flTick(){
 flLayout();
 const pl=$('#fplane');if(!pl||!FL.start)return;
 const tot=FL.dur*60000,el=Date.now()-FL.start,p=Math.max(0,Math.min(1,el/tot));
 const x=20+280*p,y=88-160*p*(1-p),ang=Math.atan2(-160*(1-2*p),280)*180/Math.PI;
 pl.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
 $('#fprog').setAttribute('stroke-dasharray',(p*100).toFixed(1)+' 100');
 const set=(q,v)=>{const e=$(q);if(e.textContent!==v)e.textContent=v};set('#frem',p>=1?t('farr'):t('frem')+' '+hms(tot-el));set('#fper',Math.round(p*100)+'%');
 document.querySelectorAll('.fpv').forEach(e=>e.setAttribute('opacity',p>=+e.dataset.t?'1':'.6'));
}
AFTER.home=function(){flTick()};
/* keep the Weather page fields and the flight tile the same */
window.flSync=function(){const x=$('#bf'),y=$('#bt');if(!x||!y)return;const code=v=>{v=v.trim().toUpperCase();if(!v)return'';const a=APX[v]||(v.length==4&&AP.find(q=>q[1]==v));return a?a[0]:null};const f=code(x.value),g=code(y.value);if(f!==null&&g!==null)flSetRoute(f,g)};
document.addEventListener('input',e=>{if(e.target.id=='bf'||e.target.id=='bt')flSync()});
if(stack[stack.length-1]=='home')render();
setInterval(flTick,1000);
