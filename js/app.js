var $=function(i){return document.getElementById(i)};
(function(){var s=$('fy'),y=new Date().getFullYear()+1,b=document.createElement('option');b.value='';b.textContent='e.g. 2012';s.appendChild(b);for(var i=y;i>=1970;i--){var o=document.createElement('option');o.value=o.textContent=i;s.appendChild(o)}s.value='2012'})();
function fit(el,max){el.style.fontSize='';var s=el.style.transform='';var cs=parseFloat(getComputedStyle(el).fontSize);el.style.display='inline-block';var w=el.scrollWidth;el.style.display='';var px=max*96/25.4;if(w>px)el.style.fontSize=(cs*px/w)+'px'}
var tags=[],cur=0,quiet=false;
var FIELDS=['fl','fy','fm','f4','fv','fd','fp','fk','qs','ls','ys','ms','vs','my','yy','sw','sc','lc','tc','yc'];
function snap(){var o={};FIELDS.forEach(function(i){o[i]=$(i).value});return o}
function load(o){FIELDS.forEach(function(i){$(i).value=o[i]!=null?o[i]:($(i).defaultValue||'')});$('fk').dispatchEvent(new Event('input'));render()}
function renderTabs(){var t=$('tabs');t.innerHTML='';tags.forEach(function(o,i){var b=document.createElement('button');b.type='button';b.className='chip tab'+(i===cur?' on':'');b.textContent=(i+1)+(o.fm?' \u00b7 '+o.fm.split(' ')[0]:'');b.addEventListener('click',function(){go(i)});t.appendChild(b)});$('deltag').style.display=tags.length>1?'':'none'}
var tT;function toast(k){var e=$('toast');e.textContent=(I18N[lang]&&I18N[lang][k])||k;e.classList.add('on');clearTimeout(tT);tT=setTimeout(function(){e.classList.remove('on')},1900)}
var ready=false;function persist(){if(!ready)return;try{localStorage.setItem('yt_tags',JSON.stringify({tags:tags,cur:cur}))}catch(e){}}
function go(i){tags[cur]=snap();cur=i;load(tags[cur])}
var lastTxt={};
function setTxt(id,t){var el=$(id);el.textContent=t;var changed=lastTxt[id]!==undefined&&lastTxt[id]!==t;lastTxt[id]=t;if(!changed||quiet||!el.animate)return;if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;el.animate([{transform:'scale(1.07)',opacity:.55},{transform:'scale(1)',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.7,.2,1)'})}
function limPlate(v){var P=['ភ្នំពេញ','កម្ពុជា'];for(var i=0;i<P.length;i++){if(v.indexOf(P[i])===0){var r=v.slice(P[i].length).replace(/[^A-Za-z0-9 \-]/g,''),n=0,o='';for(var j=0;j<r.length;j++){var ch=r.charAt(j);if(/[A-Za-z0-9]/.test(ch)){if(n>=8)continue;n++}o+=ch}return P[i]+o}}return v}
function render(){
['fl','fm','f4','fv','fp'].forEach(function(i){var e=$(i),u=e.value.toUpperCase();if(u!==e.value){var c=e.selectionStart;e.value=u;try{e.setSelectionRange(c,c)}catch(x){}}});
var pe=$('fp'),pv=limPlate(pe.value);if(pv!==pe.value){var c2=pe.selectionStart;pe.value=pv;try{pe.setSelectionRange(c2,c2)}catch(x){}}
var fe=$('fv'),fo=fe.value,fn=fo.replace(/[^A-Za-z0-9]/g,'').replace(/[IOQioq]/g,'').slice(0,17);if(fn!==fo){var c3=Math.max(0,(fe.selectionStart||0)-(fo.length-fn.length));fe.value=fn;try{fe.setSelectionRange(c3,c3)}catch(x){}}
if(!quiet){tags[cur]=snap();persist()}
var S=$('sheet').style;S.setProperty('--ys',$('ys').value/100);S.setProperty('--ms',$('ms').value/100);S.setProperty('--vs',$('vs').value/100);S.setProperty('--qs',$('qs').value/100);S.setProperty('--ls',$('ls').value/100);S.setProperty('--my',$('my').value+'mm');S.setProperty('--yy',$('yy').value+'mm');S.setProperty('--sw',$('sw').value+'mm');S.setProperty('--sc',$('sc').value);S.setProperty('--lc',$('lc').value);S.setProperty('--tc',$('tc').value);S.setProperty('--yc',$('yc').value);
document.querySelectorAll('.szc').forEach(function(g){var v=String($(g.getAttribute('data-for')).value);g.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')===v)})});
document.querySelectorAll('button[data-set]').forEach(function(b){b.classList.toggle('on',$(b.getAttribute('data-set')).value===b.getAttribute('data-val'))});
document.querySelectorAll('button[data-pfx]').forEach(function(b){b.classList.toggle('on',$('fp').value.indexOf(b.getAttribute('data-pfx'))===0)});$('swv').textContent=parseFloat($('sw').value).toFixed(1)+' mm';
setTxt('let',$('fl').value);
setTxt('model',$('fm').value);
setTxt('year',$('fy').value);
var f4e=$('f4');if(/\D/.test(f4e.value)){var f4o=f4e.value,f4n=f4o.replace(/\D/g,''),c4=Math.max(0,(f4e.selectionStart||0)-(f4o.length-f4n.length));f4e.value=f4n;try{f4e.setSelectionRange(c4,c4)}catch(x){}}
setTxt('vin4',$('f4').value?'VIN : '+$('f4').value:'');
var dv=$('fd').value,ds='';if(dv){var dp=dv.split('-');ds=dp[2]+dp[1]+dp[0].slice(-2)}
$('small').textContent=$('fv').value+'\n'+ds+'\n'+$('fp').value;
var m=$('model'),y=$('year');
m.style.left='0';y.style.left='0';
fitC(m,285);fitC(y,285);
var cvn=$('fv').value.length,cve=$('cv');cve.textContent=cvn+'/17';cve.classList.toggle('ok',cvn===17);
scale();
renderTabs();
}
function fitC(el,mm){el.style.fontSize='';var c=el.cloneNode(true);c.style.cssText='position:absolute;visibility:hidden;left:0;width:auto;display:inline-block;font-size:'+getComputedStyle(el).fontSize;$('sheet').appendChild(c);var w=c.offsetWidth;c.remove();var px=mm*96/25.4;if(w>px)el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*px/w)+'px'}
function scale(){var h=$('holder'),w=h.clientWidth,pw=297*96/25.4,k=w/pw;$('sheet').style.transform='scale('+k+')';h.style.height=(210*96/25.4*k)+'px'}
['fl','fy','fm','f4','fv','fd','fp','my','yy','ys','ms','vs','sw','sc','lc','tc','yc'].forEach(function(i){$(i).addEventListener('input',render)});
$('fk').addEventListener('input',function(){var v=this.value.trim();if(!v){$('qr').style.display='none';return}try{var q=qrcode(0,'M');q.addData(v);q.make();$('qr').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(q.createSvgTag({cellSize:8,margin:2,scalable:true}));$('qr').style.display='block'}catch(err){console.error(err)}});
var I18N={
en:{title:'Year Tag – fill in & print',sec_c:'Tag details',sec_s:'Style',dlp:'Download Photo(s)',lbl_qs:'QR size',lbl_ls:'Dealer size',dup:'Duplicate',rst:'Start over',rst2:'Tap again to clear everything',toast_new:'New tag added',toast_dup:'Tag duplicated',toast_del:'Tag deleted',toast_rst:'Cleared, starting fresh',lbl_yy:'Year position',lbl_my:'Model position',lbl_tpl:'Template',tp_classic:'Red & gold',tp_blue:'Blue',tp_green:'Green',tp_black:'Black',tp_mono:'Mono',lbl_l:'Dealer',lbl_y:'Year',lbl_m:'Car model',lbl_v4:'VIN (last 4, big)',lbl_p:'Plate / ស្លាកលេខ',lbl_vf:'Full VIN (small)',lbl_d:'Purchase date / ថ្ងៃទិញចូល (prints as DDMMYY)',lbl_ys:'Year size',lbl_ms:'Model size',lbl_vs:'VIN size',lbl_sw:'Year stroke',lbl_lc:'Letter color',lbl_tc:'Corner color',lbl_yc:'Year color',lbl_sc:'Stroke color',lbl_k:'QR link (paste URL → QR is made automatically)',print:'Print',add:'+ Create new tag',del:'Delete',dl:'Download PDF',prep:'Preparing…',note:'Prints A4 landscape, no margins, one tag per page. Print and Download PDF include every tag. If Print does nothing here, open this page in your phone browser, or use Share → Print.',ph_l:'e.g. T',ph_m:'e.g. TOYOTA ALPHARD',ph_v4:'e.g. 5390',ph_p:'e.g. 2AB-1234',ph_vf:'e.g. JTEBU5JR5A5012345',ph_k:'e.g. https://example.com/car/123',ph_y:'e.g. 2012'},
km:{title:'ស្លាកឆ្នាំរថយន្ត – បំពេញ និងបោះពុម្ព',sec_c:'ព័ត៌មានស្លាក',sec_s:'រចនាប័ទ្ម',dlp:'ទាញយករូបភាព',lbl_qs:'ទំហំ QR',lbl_ls:'ទំហំអ្នកលក់',dup:'ចម្លង',rst:'ចាប់ផ្តើមឡើងវិញ',rst2:'ចុចម្ដងទៀតដើម្បីសម្អាតទាំងអស់',toast_new:'បានបន្ថែមស្លាកថ្មី',toast_dup:'បានចម្លងស្លាក',toast_del:'បានលុបស្លាក',toast_rst:'បានសម្អាត',lbl_yy:'ទីតាំងឆ្នាំ',lbl_my:'ទីតាំងម៉ូដែល',lbl_tpl:'គំរូ',tp_classic:'ក្រហម-មាស',tp_blue:'ខៀវ',tp_green:'បៃតង',tp_black:'ខ្មៅ',tp_mono:'ស-ខ្មៅ',lbl_l:'អ្នកលក់',lbl_y:'ឆ្នាំ',lbl_m:'ម៉ូដែលរថយន្ត',lbl_v4:'លេខតួ VIN (៤ខ្ទង់ចុង, ធំ)',lbl_p:'ស្លាកលេខ',lbl_vf:'លេខតួ VIN ពេញ (តូច)',lbl_d:'ថ្ងៃទិញចូល (បោះពុម្ពជា DDMMYY)',lbl_ys:'ទំហំឆ្នាំ',lbl_ms:'ទំហំម៉ូដែល',lbl_vs:'ទំហំ VIN',lbl_sw:'ស៊ុមឆ្នាំ',lbl_lc:'ពណ៌អក្សរ',lbl_tc:'ពណ៌ជ្រុង',lbl_yc:'ពណ៌ឆ្នាំ',lbl_sc:'ពណ៌ស៊ុម',lbl_k:'តំណ QR (បិទភ្ជាប់ URL → QR ត្រូវបានបង្កើតដោយស្វ័យប្រវត្តិ)',print:'បោះពុម្ព',add:'+ បង្កើតស្លាកថ្មី',del:'លុបស្លាកនេះ',dl:'ទាញយក PDF',prep:'កំពុងរៀបចំ…',note:'បោះពុម្ពលើក្រដាស A4 ផ្ដេក គ្មានគែម មួយស្លាកក្នុងមួយទំព័រ។ ការបោះពុម្ព និងទាញយក PDF រួមបញ្ចូលគ្រប់ស្លាកទាំងអស់។ បើប៊ូតុងបោះពុម្ពមិនដំណើរការនៅទីនេះ សូមបើកទំព័រនេះក្នុងកម្មវិធីរុករកទូរស័ព្ទ ឬប្រើ ចែករំលែក → បោះពុម្ព។',ph_l:'ឧ. T',ph_m:'ឧ. TOYOTA ALPHARD',ph_v4:'ឧ. 5390',ph_p:'ឧ. 2AB-1234',ph_vf:'ឧ. JTEBU5JR5A5012345',ph_k:'ឧ. https://example.com/car/123',ph_y:'ឧ. 2012'}};
var lang='km';
try{var sl=localStorage.getItem('tagLang');if(sl==='en'||sl==='km')lang=sl}catch(e){}
function setLang(l,save){lang=l;var D=I18N[l];document.documentElement.lang=l==='km'?'km':'en';
document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=D[e.getAttribute('data-t')]});
document.querySelectorAll('[data-p]').forEach(function(e){e.placeholder=D[e.getAttribute('data-p')]});
var o=$('fy').options[0];if(o)o.textContent=D.ph_y;
document.querySelectorAll('button.lg').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-l')===l)});
if(save){try{localStorage.setItem('tagLang',l)}catch(e){}}}
document.querySelectorAll('button.lg').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-l'),true)})});
setLang(lang,false);
$('addtag').addEventListener('click',function(){tags[cur]=snap();var o=snap();['fm','f4','fv','fd','fp','fk'].forEach(function(k){o[k]=''});o.fy='2012';tags.push(o);cur=tags.length-1;load(o);toast('toast_new');try{$('tabs').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}});
$('deltag').addEventListener('click',function(){if(tags.length<2)return;tags.splice(cur,1);cur=Math.min(cur,tags.length-1);load(tags[cur]);toast('toast_del')});


var rT;$('rst').addEventListener('click',function(){var b=$('rst');if(!b.classList.contains('warn')){b.classList.add('warn');b.textContent=I18N[lang].rst2;clearTimeout(rT);rT=setTimeout(function(){b.classList.remove('warn');b.textContent=I18N[lang].rst},3500);return}clearTimeout(rT);b.classList.remove('warn');b.textContent=I18N[lang].rst;try{localStorage.removeItem('yt_tags')}catch(e){}FIELDS.forEach(function(i){$(i).value=$(i).defaultValue||''});tags=[snap()];cur=0;load(tags[0]);toast('toast_rst')});
$('fk').addEventListener('input',function(){if(!quiet)tags[cur]=snap()});

var TPL={classic:{tc:'#ee0000',lc:'#ffffff',yc:'#f4a628',sc:'#000000',sw:'4'},blue:{tc:'#0a4fd6',lc:'#ffffff',yc:'#ffffff',sc:'#0a2a6b',sw:'5'},green:{tc:'#0b8a3e',lc:'#ffffff',yc:'#f2d12b',sc:'#063b1b',sw:'4'},black:{tc:'#111111',lc:'#ffffff',yc:'#ffffff',sc:'#000000',sw:'6'},mono:{tc:'#000000',lc:'#ffffff',yc:'#000000',sc:'#000000',sw:'0'}};
document.querySelectorAll('button.chip[data-tpl]').forEach(function(b){b.addEventListener('click',function(){var t=TPL[b.getAttribute('data-tpl')];if(!t)return;['tc','lc','yc','sc','sw'].forEach(function(k){$(k).value=t[k]});render()})});
document.querySelectorAll('button.chip[data-m]').forEach(function(b){b.addEventListener('click',function(){var f=$('fm');f.value=b.getAttribute('data-m');f.dispatchEvent(new Event('input',{bubbles:true}))})});
document.querySelectorAll('button.chip[data-y]').forEach(function(b){b.addEventListener('click',function(){var f=$('fy');f.value=b.getAttribute('data-y');f.dispatchEvent(new Event('input',{bubbles:true}))})});
document.querySelectorAll('button.ystep').forEach(function(b){b.addEventListener('click',function(){var f=$('fy'),v=parseInt(f.value,10)||2012,n=v+parseInt(b.getAttribute('data-d'),10);if(!f.querySelector('option[value="'+n+'"]'))return;f.value=n;f.dispatchEvent(new Event('input',{bubbles:true}))})});
document.querySelectorAll('button[data-set]').forEach(function(b){b.addEventListener('click',function(){var f=$(b.getAttribute('data-set'));f.value=b.getAttribute('data-val');f.dispatchEvent(new Event('input',{bubbles:true}))})});
document.querySelectorAll('button[data-pfx]').forEach(function(b){b.addEventListener('click',function(){var f=$('fp'),v=f.value,x=b.getAttribute('data-pfx'),had=v.indexOf(x)===0;['ភ្នំពេញ','កម្ពុជា'].forEach(function(q){if(v.indexOf(q)===0)v=v.slice(q.length)});v=v.replace(/^\s+/,'');f.value=had?v:x+' '+v;f.dispatchEvent(new Event('input',{bubbles:true}))})});
document.querySelectorAll('.szc button').forEach(function(b){b.addEventListener('click',function(){$(b.parentNode.getAttribute('data-for')).value=b.getAttribute('data-v');render()})});
async function pageJpg(){
try{await document.fonts.load('700 20px "Kantumruy Pro"')}catch(e){}
var W=3508,H=2480,K=W/297,cpx=25.4/96,cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');
g.fillStyle='#fff';g.fillRect(0,0,W,H);
function fs(id){return parseFloat(getComputedStyle($(id)).fontSize)*cpx*K}
function base(t,topMm,px,fam,wt,lh){g.font=wt+' '+px+'px '+fam;var m=g.measureText(t),a=m.fontBoundingBoxAscent||px*0.8,d=m.fontBoundingBoxDescent||px*0.2;return topMm*K+(lh*px-(a+d))/2+a}
var INTER='Inter, Arial, sans-serif',KH='"Kantumruy Pro", sans-serif',tc=$('tc').value;
var TS=68.3*$('ls').value/100;g.fillStyle=tc;g.beginPath();g.moveTo((297-2.5-TS)*K,3.5*K);g.lineTo((297-2.5)*K,3.5*K);g.lineTo((297-2.5)*K,(3.5+TS)*K);g.closePath();g.fill();
var v=$('fk').value.trim();
if(v){try{var q=qrcode(0,'M');q.addData(v);q.make();var qm=32*$('qs').value/100,n=q.getModuleCount(),cell=qm*K/(n+4);g.fillStyle='#000';for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c))g.fillRect(12*K+(c+2)*cell,9.5*K+(r+2)*cell,cell+0.6,cell+0.6)}catch(e){console.error(e)}}
g.save();var lp=fs('let'),lt=$('let').textContent;var ly=base(lt,4.8,lp,INTER,900,1.2);g.shadowColor='rgba(0,0,0,.6)';g.shadowOffsetX=g.shadowOffsetY=1.5*cpx*K;g.shadowBlur=3*cpx*K;g.fillStyle=$('lc').value;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(lt,(297-2.5-21.5*$('ls').value/100)*K,ly);g.restore();
g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#000';
var mp=fs('model'),mt=$('model').textContent;g.font='900 '+mp+'px '+INTER;g.fillText(mt,148.5*K,base(mt,33+parseFloat($('my').value),mp,INTER,900,1.2));
var yp=fs('year'),yt=$('year').textContent,yy=base(yt,45+parseFloat($('yy').value),yp,INTER,900,1.2),sw=parseFloat($('sw').value);
g.font='900 '+yp+'px '+INTER;
if(sw>0){g.lineJoin='round';g.lineWidth=sw*K;g.strokeStyle=$('sc').value;g.strokeText(yt,148.5*K,yy)}
g.fillStyle=$('yc').value;g.fillText(yt,148.5*K,yy);
g.fillStyle='#000';var vp=fs('vin4'),vt=$('vin4').textContent;g.font='900 '+vp+'px '+INTER;g.textAlign='right';g.fillText(vt,284.5*K,base(vt,163.5,vp,INTER,900,1.2));
var sp=fs('small'),ls=$('small').textContent.split('\n');g.textAlign='left';
ls.forEach(function(t,i){if(!t)return;g.font='400 '+sp+'px '+KH;g.fillText(t,12.5*K,base(t,168+i*1.5*sp/K,sp,KH,400,1.5))});
return new Uint8Array(await new Promise(function(res,rej){cv.toBlob(function(b){b?b.arrayBuffer().then(res,rej):rej(new Error('toBlob failed'))},'image/jpeg',0.95)}));}
async function makePdf(){
await document.fonts.load('900 40px Inter');await document.fonts.load('400 20px "Kantumruy Pro"');
var k0=cur,jpgs=[];tags[cur]=snap();quiet=true;
try{for(var t=0;t<tags.length;t++){load(tags[t]);jpgs.push(await pageJpg())}}finally{quiet=false;load(tags[k0])}
var N=jpgs.length,total=2+3*N,enc=new TextEncoder(),parts=[],off=0,xr=[];
function add(x){var u=typeof x==='string'?enc.encode(x):x;parts.push(u);off+=u.length}
function obj(n,body){xr[n]=off;add(n+' 0 obj\n'+body+'\nendobj\n')}
add('%PDF-1.4\n');
obj(1,'<</Type/Catalog/Pages 2 0 R>>');
var kids=[];for(var i=0;i<N;i++)kids.push((3+3*i)+' 0 R');
obj(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+N+'>>');
var cs='q 841.89 0 0 595.28 0 0 cm /Im0 Do Q';
for(i=0;i<N;i++){var pg=3+3*i,im=pg+1,ct=pg+2;
obj(pg,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</Im0 '+im+' 0 R>>>>/Contents '+ct+' 0 R>>');
xr[im]=off;add(im+' 0 obj\n<</Type/XObject/Subtype/Image/Width 3508/Height 2480/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jpgs[i].length+'>>\nstream\n');add(jpgs[i]);add('\nendstream\nendobj\n');
obj(ct,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream')}
var xo=off,x='xref\n0 '+(total+1)+'\n0000000000 65535 f \n';for(i=1;i<=total;i++)x+=String(xr[i]).padStart(10,'0')+' 00000 n \n';
add(x+'trailer\n<</Size '+(total+1)+'/Root 1 0 R>>\nstartxref\n'+xo+'\n%%EOF');
return new Blob(parts,{type:'application/pdf'})}
/* GitHub Pages: plain browser downloads (claude.ai provides its own window.claude) */
if(!(window.claude&&window.claude.use)){window.claude={use:function(){return Promise.resolve({save:function(o){return new Promise(function(res){var type=/\.pdf$/i.test(o.filename)?'application/pdf':'image/jpeg';var b=o.data instanceof Blob?o.data:new Blob([o.data],{type:type});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=o.filename;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();res()},500)})}})}}}
if(window.claude&&window.claude.use){window.claude.use('downloads').then(function(d){if(!d)return;var b=$('dl');b.style.display='';wirePhotos(d);b.addEventListener('click',async function(){var t=b.textContent;b.disabled=true;b.textContent=I18N[lang].prep;try{var blob=await makePdf();var nm=(tags.length>1?'car-tags-'+tags.length:'car-tag-'+$('fy').value+'-'+$('f4').value).replace(/^-+|-+$/g,'').replace(/[^\w.-]+/g,'_');await d.save({filename:nm+'.pdf',data:blob})}catch(e){if(!e||e.code!=='declined')console.error(e)}b.disabled=false;b.textContent=t})}).catch(function(e){console.error(e)})}
function wirePhotos(d){var p=$('dlp');p.style.display='';p.addEventListener('click',async function(){var t=p.textContent;p.disabled=true;p.textContent=I18N[lang].prep;try{await document.fonts.load('900 40px Inter');await document.fonts.load('400 20px "Kantumruy Pro"');var k0=cur,out=[];tags[cur]=snap();quiet=true;try{for(var i=0;i<tags.length;i++){load(tags[i]);out.push({n:'car-tag-'+(tags.length>1?(i+1)+'-':'')+$('fy').value+'-'+$('f4').value,j:await pageJpg()})}}finally{quiet=false;load(tags[k0])}for(var i=0;i<out.length;i++)await d.save({filename:out[i].n.replace(/-+$/,'').replace(/[^\w.-]+/g,'_')+'.jpg',data:new Blob([out[i].j],{type:'image/jpeg'})})}catch(e){if(!e||e.code!=='declined')console.error(e)}p.disabled=false;p.textContent=t})}
window.addEventListener('resize',scale);
function buildPrint(){var pa=$('printArea');pa.innerHTML='';var k0=cur;tags[cur]=snap();quiet=true;try{tags.forEach(function(o){load(o);var c=$('sheet').cloneNode(true);c.removeAttribute('id');c.className='psheet';c.style.transform='none';pa.appendChild(c)})}finally{quiet=false;load(tags[k0])}}
window.addEventListener('beforeprint',buildPrint);
window.addEventListener('afterprint',function(){$('printArea').innerHTML='';scale()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(render);
tags=[snap()];
try{var sv=JSON.parse(localStorage.getItem('yt_tags')||'null');if(sv&&Array.isArray(sv.tags)&&sv.tags.length){tags=sv.tags;cur=Math.min(Math.max(sv.cur|0,0),tags.length-1);load(tags[cur])}}catch(e){}
ready=true;
render();
