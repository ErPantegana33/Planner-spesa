function autoSrc(f,need){var ms=groupMembersIn(f).sort(function(a,b){return S.stock[b]-S.stock[a]}),o={},left=need;ms.forEach(function(x){if(left<=0)return;var t=Math.min(S.stock[x],left);o[x]=t;left-=t});return o}
function restoreFood(e,f){if(!has(e.items,f))return;if(e.src&&e.src[f]){for(var mm in e.src[f])S.stock[mm]=(S.stock[mm]||0)+e.src[f][mm];delete e.src[f]}else if(e.items[f]>0)S.stock[f]=(S.stock[f]||0)+e.items[f];delete e.items[f]}
function setFood(k,m,f,st,src){
  if(st==='eaten'&&k>iso(new Date()))return;
  var L=S.log[k]=S.log[k]||{},e=L[m]=L[m]||{items:{},off:{},out:{},src:{}};if(!e.out)e.out={};if(!e.src)e.src={};
  restoreFood(e,f);delete e.off[f];delete e.out[f];
  if(st==='eaten'){var need=mealFoods(k,m)[f]||0;
    if(isGroup(f)){var s=src||autoSrc(f,need),tot=0,mm;for(mm in s){var tk=Math.min(S.stock[mm]||0,s[mm]);if(tk>0){S.stock[mm]-=tk;s[mm]=tk;tot+=tk}else delete s[mm]}e.items[f]=tot;e.src[f]=s}
    else{var take=Math.min(S.stock[f]||0,need);if(take>0)S.stock[f]-=take;e.items[f]=take}}
  else if(st==='out')e.out[f]=1;
  else if(st==='off')e.off[f]=1;
  if((st==='eaten'||st==='out')&&!e.time&&k===iso(new Date()))e.time=nowHM();
  var ex=(e.extra&&e.extra.length)||Object.keys(e.qty||{}).length;
  if(!Object.keys(e.items).length&&!Object.keys(e.out).length&&!(e.extra&&e.extra.length))delete e.time;
  if(!Object.keys(e.items).length&&!Object.keys(e.off).length&&!Object.keys(e.out).length&&!ex)delete L[m];
  if(!Object.keys(L).length)delete S.log[k]}
var EQ=[];
function eatFoods(list){list.forEach(function(p){var need=mealFoods(p[0],p[1])[p[2]]||0;if(needsChoice(p[2],need))EQ.push(p);else setFood(p[0],p[1],p[2],'eaten')});save();render();nextEat()}
function nextEat(){if(EQ.length)openEat(EQ[0])}
function openEat(p){var m=p[1],f=p[2],need=mealFoods(p[0],m)[f]||0,ms=groupMembersIn(f),lp=S.lastPick&&S.lastPick[f],first=(lp&&ms.indexOf(lp)>=0)?lp:ms.slice().sort(function(a,b){return S.stock[b]-S.stock[a]})[0];
  ms.sort(function(a,b){return (b===first)-(a===first)||S.stock[b]-S.stock[a]});
  pkMode='eat';pkOpen('<h2 style="margin-top:0">Cosa hai mangiato?</h2><p class="mut" style="margin-top:0">'+esc(cap(f))+', '+qty(f,need)+' ('+esc(m.toLowerCase())+')</p><div class="pkl">'+ms.map(function(x){return '<div class="pki" data-a="eatpick" data-v="'+esc(x)+'"><span>'+esc(x)+'</span><span class="mut">'+qty(x,S.stock[x])+'</span></div>'}).join('')+'</div>')}
function toggleFood(k,m,f){var s=foodState((S.log[k]||{})[m],f),fut=k>iso(new Date()),nx=fut?(s===''?'out':s==='out'?'off':''):(s===''?'eaten':s==='eaten'?'out':s==='out'?'off':'');if(nx==='eaten'){eatFoods([[k,m,f]]);return true}setFood(k,m,f,nx);return false}
function setMeal(k,m,st){var same=mealState(k,m)===st,tgt=st==='skipped'?'off':st==='out'?'out':'eaten',list=[];
  if(tgt==='eaten'&&!same&&k>iso(new Date()))return list;
  Object.keys(mealFoods(k,m)).forEach(function(f){if(same)setFood(k,m,f,'');else if(tgt==='eaten'){if(foodState((S.log[k]||{})[m],f)!=='eaten')list.push([k,m,f])}else setFood(k,m,f,tgt)});
  extrasOf(k,m).forEach(function(x,j){if(same)setExtra(k,m,j,'');else if(tgt!=='eaten'||x.st!=='eaten')setExtra(k,m,j,tgt)});return list}
function allEat(k){var done=true,list=[],req=[];mealsOf(k).forEach(function(m){Object.keys(mealFoods(k,m)).forEach(function(f){var s=foodState((S.log[k]||{})[m],f);list.push([m,f,s]);if(s!=='eaten'&&s!=='out')done=false})});
  var xl=[];mealsOf(k).forEach(function(m){extrasOf(k,m).forEach(function(x,j){xl.push([m,j,x.st]);if(x.st!=='eaten'&&x.st!=='out')done=false})});
  if(done){list.forEach(function(p){if(p[2]==='eaten')setFood(k,p[0],p[1],'')});xl.forEach(function(p){if(p[2]==='eaten')setExtra(k,p[0],p[1],'')});return req}
  xl.forEach(function(p){if(p[2]!=='eaten'&&p[2]!=='out')setExtra(k,p[0],p[1],'eaten')});
  list.forEach(function(p){if(p[2]!=='eaten'&&p[2]!=='out')req.push([k,p[0],p[1]])});return req}
function allOut(k){var done=true,list=[];mealsOf(k).forEach(function(m){Object.keys(mealFoods(k,m)).forEach(function(f){var s=foodState((S.log[k]||{})[m],f);list.push([m,f]);if(s!=='out')done=false})});
  var xl=[];mealsOf(k).forEach(function(m){extrasOf(k,m).forEach(function(x,j){xl.push([m,j]);if(x.st!=='out')done=false})});
  list.forEach(function(p){setFood(k,p[0],p[1],done?'':'out')});xl.forEach(function(p){setExtra(k,p[0],p[1],done?'':'out')})}
function aheadN(){return S.logAhead>0?Math.min(60,S.logAhead):Math.max(S.horizon||7,7)}
function logDay(i){
  var today=parse(iso(new Date())),d=addDays(today,i),k=iso(d),t=tplForDate(d),fut=i>0,h='';
  var title=cap((i===0?'oggi, ':i===-1?'ieri, ':i===1?'domani, ':'')+d.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'}));
  if(!t)return '<div class="card" style="margin:10px 0"><strong>'+title+'</strong><p class="mut" style="margin:4px 0 0">Giorno libero.</p></div>';
  var ml=mealsOf(k),tot=0,dn=0;
  ml.forEach(function(m){Object.keys(mealFoods(k,m)).forEach(function(f){tot++;var s=foodState((S.log[k]||{})[m],f);if(s==='eaten'||s==='out')dn++});extrasOf(k,m).forEach(function(x){tot++;if(x.st==='eaten'||x.st==='out')dn++})});
  var key='log'+k,op=OPEN[key]===undefined?i===0:OPEN[key];
  h+='<details class="mealbox'+(i===0?' today':'')+'" data-open="'+key+'"'+(i===0||op?' open':'')+'><summary>'+title+(tot?'<span class="mut"> '+dn+'/'+tot+'</span>':'')+'</summary>';
  h+='<div class="mact" style="margin:12px 0 0">'+(fut?'<button class="btn s" data-act="allout" data-d="'+k+'" aria-pressed="'+(tot>0&&dn===tot)+'">Tutto fuori casa</button>':'<button class="btn s" data-act="alleat" data-d="'+k+'" aria-pressed="'+(tot>0&&dn===tot)+'">Ho mangiato tutto</button>')+'</div>';
  ml.forEach(function(m){
    var foods=mealFoods(k,m),names=Object.keys(foods),st=mealState(k,m),c=(S.log[k]||{})[m],em=esc(m),chip=(c&&(Object.keys(c.items).length||Object.keys(c.out||{}).length||extrasOf(k,m).some(function(x){return x.st==='eaten'||x.st==='out'})))?'<button class="tchip" data-act="mtime" data-d="'+k+'" data-m="'+em+'" aria-label="Cambia ora del pasto">'+(c.time||'Aggiungi ora')+'</button>':'';
    if(!names.length&&!c)return;
    h+='<div class="mh" data-meal="'+em+'"><span class="mname"><strong>'+em+'</strong>'+chip+'</span>'+(st==='partial'?'<span class="mut">in parte</span>':'')+(fut?'':'<button class="tg e ico" data-act="eat" data-d="'+k+'" data-m="'+em+'" aria-pressed="'+(st==='eaten')+'" aria-label="Mangiato a casa" title="A casa">'+TI_HOME+'</button>')+'<button class="tg o ico" data-act="out" data-d="'+k+'" data-m="'+em+'" aria-pressed="'+(st==='out')+'" aria-label="Mangiato fuori" title="Fuori">'+TI_OUT+'</button><button class="tg k ico" data-act="skip" data-d="'+k+'" data-m="'+em+'" aria-pressed="'+(st==='skipped')+'" aria-label="Pasto saltato" title="Saltato">'+TI_SKIP+'</button></div><div class="flist">'+dayRows(k,m,c,foods)+extraRows(k,m,c)+'</div>'+(fut?'':'<button class="xadd" type="button" data-act="xadd" data-d="'+k+'" data-m="'+em+'">+ Aggiungi altro</button>')});
  return h+'</details>'}
function viewLog(){
  if(!hasPlan())return '<div class="empty">Assegna i template ai giorni nella scheda Piano per usare il diario.</div>';
  var h='<p class="mut">Tocca un alimento per segnarlo: a casa, fuori casa, saltato, e poi azzera. Solo “a casa” scala la dispensa. Per un pasto diverso dalla dieta usa “+ Aggiungi altro”.</p>';
  h+=logDay(0);
  var n=aheadN(),i;
  h+='<details class="pastbox" data-open="next"'+(OPEN.next===false?'':' open')+'><summary><h2 style="margin:0">Prossimi giorni</h2></summary><div class="row" style="justify-content:flex-end;margin-top:6px"><div class="row" style="gap:6px"><button class="btn s ib pm" data-act="aheadm" aria-label="Mostra un giorno in meno">−</button><button class="btn s ib pm" data-act="aheadp" aria-label="Mostra un giorno in più">+</button></div></div><p class="mut" style="margin-top:0">Segna in anticipo i pasti fuori casa o saltati: la lista della spesa si aggiorna. Giorni mostrati: '+n+'.</p>';
  for(i=1;i<=n;i++)h+=logDay(i);
  h+='</details>';
  h+='<details class="pastbox" data-open="past"'+(OPEN.past?' open':'')+'><summary><h2 style="margin:0">Giorni passati</h2></summary>';
  for(i=1;i<=7;i++)h+=logDay(-i);
  h+='</details>';
  return h}
function scrollToNextMeal(){var k=iso(new Date()),ml=mealsOf(k),nm=null;
  for(var i=0;i<ml.length;i++){if(Object.keys(mealFoods(k,ml[i])).length&&mealState(k,ml[i])===''){nm=ml[i];break}}
  if(nm===null)return;
  var el=document.querySelector('.mealbox.today .mh[data-meal="'+nm.replace(/"/g,'\\"')+'"]');if(!el)return;
  var sa=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat'))||0,
    y=el.getBoundingClientRect().top+window.pageYOffset-(200+sa),rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(y<40)return;if(rm){window.scrollTo(0,y);return}
  var y0=window.pageYOffset,dist=y-y0,dur=Math.min(2600,1100+Math.abs(dist)*1.0),t0=null,stop=false,fd=document.getElementById('topfade');
  if(fd)fd.classList.add('on');
  function ez(t){return t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2}
  function halt(){stop=true}['touchstart','wheel','keydown'].forEach(function(n){window.addEventListener(n,halt,{once:true,passive:true})});
  function step(){var ts=performance.now();if(t0===null)t0=ts;if(stop){if(fd)fd.classList.remove('on');return}var p=Math.min(1,(ts-t0)/dur);window.scrollTo(0,y0+dist*ez(p));
    if(p<1)requestAnimationFrame(step);else{if(fd)fd.classList.remove('on');el.classList.remove('nxt');void el.offsetWidth;el.classList.add('nxt');setTimeout(function(){el.classList.remove('nxt')},1600)}}
  requestAnimationFrame(step)}
var XA=null;
function extraRows(k,m,c){return ((c&&c.extra)||[]).map(function(x,j){var ic=x.st==='eaten'?ICO_OK:x.st==='out'?ICO_OUT:x.st==='off'?ICO_NO:'<span class="ck"></span>';
  var at='data-act="xdel" data-d="'+k+'" data-m="'+esc(m)+'" data-j="'+j+'"';return swr('<div class="fr xr" data-off="'+(x.st==='off')+'"><button class="xmain" type="button" data-act="xtog" data-d="'+k+'" data-m="'+esc(m)+'" data-j="'+j+'" aria-pressed="'+(x.st==='eaten')+'">'+ic+'<span class="nm">'+esc(x.f)+'<span class="tag">extra</span></span><span class="qt ed">'+dq(x.f,x.g)+'</span></button><button class="xrm dx" type="button" data-act="xdel" data-d="'+k+'" data-m="'+esc(m)+'" data-j="'+j+'" aria-label="Rimuovi '+esc(x.f)+'">×</button></div>',at).replace('class="sw"','class="sw xrw"')}).join('')}
function xFoodList(q){var x=norm(q),l=allFoods().filter(function(f){return !x||f.indexOf(x)>=0}).sort(function(a,b){return (a.indexOf(x)===0?0:1)-(b.indexOf(x)===0?0:1)||a.localeCompare(b)}).slice(0,60);
  var h=l.map(function(f){var g=defGrams(f);return '<div class="pki" data-a="xpick" data-v="'+esc(f)+'"><span>'+esc(f)+'</span><span class="mut">'+(g>0?qty(f,g):'')+'</span></div>'}).join('');
  if(x&&l.indexOf(x)<0)h+='<div class="pki new" data-a="xpick" data-v="'+esc(q.trim())+'">Aggiungi “'+esc(q.trim())+'” al diario</div>';
  return h||'<p class="mut">Nessun alimento salvato: scrivi il nome di quello che hai mangiato.</p>'}
function defGrams(f){f=norm(f);var g=0;S.templates.some(function(t){return Object.keys(t.meals).some(function(m){return (t.meals[m]||[]).some(function(r){return rowParts(r).some(function(p){if(norm(p.f)===f&&p.g>0){g=p.g;return true}return false})})})});
  return g>0?g:(S.lastQty[f]&&!S.noQty[f]?S.lastQty[f]:0)}
function openXAdd(k,m){XA={k:k,m:m};pkMode='xadd';
  pkOpen('<h2 style="margin-top:0">Aggiungi a '+esc(m.toLowerCase())+'</h2><input id="xn" class="f" style="width:100%" placeholder="Cerca o scrivi un alimento" aria-label="Alimento" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done"><div class="pkl" id="xl">'+xFoodList('')+'</div>');
  var i=document.getElementById('xn');if(i&&window.matchMedia&&!window.matchMedia('(hover:none)').matches)i.focus()}
function setExtra(k,m,j,st){var e=(S.log[k]||{})[m];if(!e||!e.extra||!e.extra[j])return;var x=e.extra[j];
  if(x.src){for(var mm in x.src)S.stock[mm]=(S.stock[mm]||0)+x.src[mm];delete x.src}else if(x.taken>0)S.stock[x.f]=(S.stock[x.f]||0)+x.taken;delete x.taken;
  if(st==='eaten'&&x.g>0){if(isGroup(x.f)){var s=autoSrc(x.f,x.g),tot=0,m2;for(m2 in s){var tk=Math.min(S.stock[m2]||0,s[m2]);if(tk>0){S.stock[m2]-=tk;s[m2]=tk;tot+=tk}else delete s[m2]}x.src=s;x.taken=tot}
    else{var take=Math.min(S.stock[x.f]||0,x.g);if(take>0)S.stock[x.f]-=take;x.taken=take}}
  x.st=st;if((st==='eaten'||st==='out')&&!e.time&&k===iso(new Date()))e.time=nowHM()}
function addExtra(k,m,f,g,st){var L=S.log[k]=S.log[k]||{},e=L[m]=L[m]||{items:{},off:{},out:{},src:{}};if(!e.extra)e.extra=[];
  e.extra.push({f:f,g:g>0?g:0,st:''});setExtra(k,m,e.extra.length-1,st||'');save()}
function toggleExtra(k,m,j){var x=extrasOf(k,m)[j];if(!x)return;var fut=k>iso(new Date()),nx=fut?(x.st===''?'out':x.st==='out'?'off':''):(x.st===''?'eaten':x.st==='eaten'?'out':x.st==='out'?'off':'');setExtra(k,m,j,nx);save()}
function delExtra(k,m,j){var e=(S.log[k]||{})[m];if(!e||!e.extra||!e.extra[j])return;setExtra(k,m,j,'');
  e.extra.splice(j,1);if(!e.extra.length)delete e.extra;
  if(!Object.keys(e.items).length&&!Object.keys(e.off).length&&!Object.keys(e.out).length&&!(e.extra&&e.extra.length)&&!Object.keys(e.qty||{}).length){delete S.log[k][m];if(!Object.keys(S.log[k]).length)delete S.log[k]}
  save()}
var DQ=null;
function tidyEntry(k,m){var L=S.log[k],e=L&&L[m];if(!e)return;if(e.qty&&!Object.keys(e.qty).length)delete e.qty;
  if(!Object.keys(e.items).length&&!Object.keys(e.off).length&&!Object.keys(e.out).length&&!(e.extra&&e.extra.length)&&!e.qty){delete L[m];if(!Object.keys(L).length)delete S.log[k]}}
function setMealQty(k,m,f,g){var e0=(S.log[k]||{})[m],st=foodState(e0,f);if(st==='eaten')setFood(k,m,f,'');
  var L=S.log[k]=S.log[k]||{},e=L[m]=L[m]||{items:{},off:{},out:{},src:{}};if(!e.qty)e.qty={};
  if(g==null)delete e.qty[f];else e.qty[f]=g;
  tidyEntry(k,m);if(st==='eaten')setFood(k,m,f,'eaten');save()}
function setExtraQty(k,m,j,g){var x=extrasOf(k,m)[j];if(!x)return;var st=x.st;if(st==='eaten')setExtra(k,m,j,'');x.g=g>0?g:0;if(st==='eaten')setExtra(k,m,j,'eaten');save()}
function openQtyEdit(k,m,f,j){DQ={k:k,m:m,f:f,j:j};var isX=j!=null,x=isX?extrasOf(k,m)[j]:null,cur=isX?(x?x.g:0):(mealFoods(k,m)[f]||0),base=mealFoods(k,m,true)[f]||0,e=(S.log[k]||{})[m],mod=!isX&&e&&e.qty&&has(e.qty,f);
  pkMode='dqe';pkOpen('<h2 style="margin-top:0">'+esc(cap(f))+'</h2><p class="mut" style="margin-top:0">'+(isX?'Quantità di questo extra':'Quantità solo per questo pasto ('+esc(m.toLowerCase())+')'+(mod?' · nella dieta: '+dq(f,base):''))+'</p><div class="row"><input id="dqin" class="g" type="text" inputmode="decimal" value="'+(cur>0?fmt(cur):'')+'" placeholder="0" aria-label="Quantità" autocomplete="off" style="flex:1"><span class="mut ul">'+ulab(unitOf(f))+'</span></div><div class="row"><button class="btn" data-act="dqgo">Salva</button>'+(mod?'<button class="btn s" data-act="dqrst">Ripristina quella della dieta</button>':'')+'</div>');
  var i=document.getElementById('dqin');if(i&&window.matchMedia&&!window.matchMedia('(hover:none)').matches){i.focus();i.select()}}
