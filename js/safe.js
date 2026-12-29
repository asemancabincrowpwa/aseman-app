/* announcement files and backups are outside data: keep only plain text and simple formatting tags */
(function(){
const clean=s=>String(s).replace(/</g,'&lt;').replace(/&lt;(\/?)(b|i|u|br|strong|em)(\s+class=(["'])[\w -]*\4)?\s*(\/?)>/gi,(m,a,t,c,q,z)=>'<'+a+t+(c||'')+z+'>');
window.annClean=d=>d.map(x=>{const o=Object.assign({},x,{id:String(x.id).replace(/[^\w-]/g,''),title:String(x.title).replace(/[<>"]/g,''),en:(x.en||[]).map(clean),fa:(x.fa||[]).map(clean)});if(o.cat!=null)o.cat=String(o.cat).replace(/[<>"'&]/g,'');return o});
ANN.splice(0,ANN.length,...annClean(ANN));
})();
