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
  if(!Object.keys(e.items).length&&!Object.keys(e.out).length)delete e.time;
  if(!Object.keys(e.items).length&&!Object.keys(e.off).length&&!Object.keys(e.out).length)delete L[m];
  if(!Object.keys(L).length)delete S.log[k]}
var EQ=[];
function eatFoods(list){list.forEach(function(p){var need=mealFoods(p[0],p[1])[p[2]]||0;if(needsChoice(p[2],need))EQ.push(p);else setFood(p[0],p[1],p[2],'eaten')});save();render();nextEat()}
function nextEat(){if(EQ.length)openEat(EQ[0])}
function openEat(p){var m=p[1],f=p[2],need=mealFoods(p[0],m)[f]||0,ms=groupMembersIn(f),lp=S.lastPick&&S.lastPick[f],first=(lp&&ms.indexOf(lp)>=0)?lp:ms.slice().sort(function(a,b){return S.stock[b]-S.stock[a]})[0];
  pkMode='eat';pkOpen('<h2 style="margin-top:0">Cosa hai mangiato?</h2><p class="mut" style="margin-top:0">'+esc(cap(f))+', '+qty(f,need)+' ('+esc(m.toLowerCase())+')</p>'+ms.map(function(x){return '<div class="row"><span style="flex:1;min-width:0">'+esc(x)+'<div class="mut">in casa '+qty(x,S.stock[x])+'</div></span><input class="g" type="text" inputmode="decimal" data-em="'+esc(x)+'" value="'+(x===first?fmt(Math.min(need,S.stock[x])):'')+'" placeholder="0" aria-label="Quantità di '+esc(x)+'" autocomplete="off"><span class="mut ul">'+ulab(unitOf(f))+'</span></div>'}).join('')+'<div class="row"><button class="btn" data-act="eatgo">Conferma</button></div>')}
function toggleFood(k,m,f){var s=foodState((S.log[k]||{})[m],f),fut=k>iso(new Date()),nx=fut?(s===''?'out':s==='out'?'off':''):(s===''?'eaten':s==='eaten'?'out':s==='out'?'off':'');if(nx==='eaten'){eatFoods([[k,m,f]]);return true}setFood(k,m,f,nx);return false}
function setMeal(k,m,st){var same=mealState(k,m)===st,tgt=st==='skipped'?'off':st==='out'?'out':'eaten',list=[];
  if(tgt==='eaten'&&!same&&k>iso(new Date()))return list;
  Object.keys(mealFoods(k,m)).forEach(function(f){if(same)setFood(k,m,f,'');else if(tgt==='eaten'){if(foodState((S.log[k]||{})[m],f)!=='eaten')list.push([k,m,f])}else setFood(k,m,f,tgt)});return list}
function allEat(k){var done=true,list=[],req=[];mealsOf(k).forEach(function(m){Object.keys(mealFoods(k,m)).forEach(function(f){var s=foodState((S.log[k]||{})[m],f);list.push([m,f,s]);if(s!=='eaten'&&s!=='out')done=false})});
  if(done){list.forEach(function(p){if(p[2]==='eaten')setFood(k,p[0],p[1],'')});return req}
  list.forEach(function(p){if(p[2]!=='eaten'&&p[2]!=='out')req.push([k,p[0],p[1]])});return req}
function allOut(k){var done=true,list=[];mealsOf(k).forEach(function(m){Object.keys(mealFoods(k,m)).forEach(function(f){var s=foodState((S.log[k]||{})[m],f);list.push([m,f]);if(s!=='out')done=false})});
  list.forEach(function(p){setFood(k,p[0],p[1],done?'':'out')})}
function aheadN(){return S.logAhead>0?Math.min(60,S.logAhead):Math.max(S.horizon||7,7)}
function logDay(i){
  var today=parse(iso(new Date())),d=addDays(today,i),k=iso(d),t=tplForDate(d),fut=i>0,h='';
  var title=cap((i===0?'oggi, ':i===-1?'ieri, ':i===1?'domani, ':'')+d.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'}));
  if(!t)return '<div class="card" style="margin:10px 0"><strong>'+title+'</strong><p class="mut" style="margin:4px 0 0">Giorno libero.</p></div>';
  var ml=mealsOf(k),tot=0,dn=0;
  ml.forEach(function(m){Object.keys(mealFoods(k,m)).forEach(function(f){tot++;var s=foodState((S.log[k]||{})[m],f);if(s==='eaten'||s==='out')dn++})});
  var key='log'+k,op=OPEN[key]===undefined?i===0:OPEN[key];
  h+='<details class="mealbox'+(i===0?' today':'')+'" data-open="'+key+'"'+(i===0||op?' open':'')+'><summary>'+title+(tot?'<span class="mut"> '+dn+'/'+tot+'</span>':'')+'</summary>';
  h+='<div class="mact" style="margin:12px 0 0">'+(fut?'<button class="btn s" data-act="allout" data-d="'+k+'" aria-pressed="'+(tot>0&&dn===tot)+'">Tutto fuori casa</button>':'<button class="btn s" data-act="alleat" data-d="'+k+'" aria-pressed="'+(tot>0&&dn===tot)+'">Ho mangiato tutto</button>')+'</div>';
  ml.forEach(function(m){
    var foods=mealFoods(k,m),names=Object.keys(foods),st=mealState(k,m),c=(S.log[k]||{})[m],em=esc(m),chip=(c&&(Object.keys(c.items).length||Object.keys(c.out||{}).length))?'<button class="tchip" data-act="mtime" data-d="'+k+'" data-m="'+em+'" aria-label="Cambia ora del pasto">'+(c.time||'Aggiungi ora')+'</button>':'';
    if(!names.length&&!c)return;
    h+='<div class="mh"><span class="mname"><strong>'+em+'</strong>'+chip+'</span>'+(st==='partial'?'<span class="mut">in parte</span>':'')+(fut?'':'<button class="tg e ico" data-act="eat" data-d="'+k+'" data-m="'+em+'" aria-pressed="'+(st==='eaten')+'" aria-label="Mangiato a casa" title="A casa">'+TI_HOME+'</button>')+'<button class="tg o ico" data-act="out" data-d="'+k+'" data-m="'+em+'" aria-pressed="'+(st==='out')+'" aria-label="Mangiato fuori" title="Fuori">'+TI_OUT+'</button><button class="tg k ico" data-act="skip" data-d="'+k+'" data-m="'+em+'" aria-pressed="'+(st==='skipped')+'" aria-label="Pasto saltato" title="Saltato">'+TI_SKIP+'</button></div><div class="flist">'+dayRows(k,m,c,foods)+'</div>'});
  return h+'</details>'}
function viewLog(){
  if(!hasPlan())return '<div class="empty">Assegna i template ai giorni nella scheda Piano per usare il diario.</div>';
  var h='<p class="mut">Tocca un alimento per segnarlo: a casa, fuori casa, saltato, e poi azzera. Solo “a casa” scala la dispensa.</p>';
  h+=logDay(0);
  var n=aheadN(),i;
  h+='<details class="pastbox" data-open="next"'+(OPEN.next===false?'':' open')+'><summary><h2 style="margin:0">Prossimi giorni</h2></summary><div class="row" style="justify-content:flex-end;margin-top:6px"><div class="row" style="gap:6px"><button class="btn s ib pm" data-act="aheadm" aria-label="Mostra un giorno in meno">−</button><button class="btn s ib pm" data-act="aheadp" aria-label="Mostra un giorno in più">+</button></div></div><p class="mut" style="margin-top:0">Segna in anticipo i pasti fuori casa o saltati: la lista della spesa si aggiorna. Giorni mostrati: '+n+'.</p>';
  for(i=1;i<=n;i++)h+=logDay(i);
  h+='</details>';
  h+='<details class="pastbox" data-open="past"'+(OPEN.past?' open':'')+'><summary><h2 style="margin:0">Giorni passati</h2></summary>';
  for(i=1;i<=7;i++)h+=logDay(-i);
  h+='</details>';
  return h}
