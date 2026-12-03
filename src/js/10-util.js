function pad(n){return n<10?'0'+n:''+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parse(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2],12)}
function addDays(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);return x}
function wd(d){return (d.getDay()+6)%7}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function norm(s){return s.trim().toLowerCase()}
function fmt(n){return Math.round(n*10)/10}
function num(v){return Math.max(0,parseFloat(String(v).replace(',','.'))||0)}
function ulab(u){return u==='pz'?'un':u}
function uid(){return 't'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function has(o,f){return Object.prototype.hasOwnProperty.call(o,f)}
function canon(f){var n=norm(f||'');return SINGPL[n]||n}
function eachPart(r,fn){(r.alt?[].concat.apply([],r.alt.opts):[r]).forEach(fn)}
function nowHM(){var d=new Date();return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
function cap1(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function fl(d){return d.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})}
function when(i){return i===0?'oggi':i===1?'domani':'fra '+i+' giorni'}
function grams(g){return g>=1000?(Math.round(g/100)/10)+' kg':fmt(g)+' g'}
