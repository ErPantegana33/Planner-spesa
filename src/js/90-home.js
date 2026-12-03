function viewHome(){
  if(!hasPlan())return '<div class="empty">Per vedere la dashboard crea un template nella scheda Piano e assegnalo ai giorni.</div>'+backupBox();
  var today=parse(iso(new Date())),k0=iso(today),fc=forecast(),h='<div class="grid">',i,f,m,mi,nm=null;
  h+=dayCard(today);
  for(i=0;i<7&&!nm;i++){var dd=addDays(today,i),kk=iso(dd),L=S.log[kk]||{};
    var ml=mealsOf(kk);for(mi=0;mi<ml.length&&!nm;mi++){m=ml[mi];var fo=mealFoods(kk,m),rem=[];
      for(f in fo){if(foodState(L[m],f)!=='')continue;rem.push([f,fo[f]])}
      if(rem.length)nm={i:i,m:m,rem:rem,d:dd}}}
  h+='<div class="card wide"><h3>Prossimo pasto</h3>';
  if(!nm)h+='<p class="mut" style="margin:0">Nessun pasto previsto nei prossimi 7 giorni.</p>';
  else{var miss=nm.rem.filter(function(r){var p=P(r[0]);return r[1]>0?(poolStock(p)<r[1]-0.01&&!hasUnknown(p)):!inHouse(p)}).map(function(r){return esc(r[0])});
    h+='<p class="big">'+nm.m+'</p><p class="mut" style="margin:0 0 6px">'+(nm.i===0?'Oggi':nm.i===1?'Domani':cap(fl(nm.d)))+'</p><ul>'+nm.rem.map(function(r){return '<li>'+esc(r[0])+' '+dq(r[0],r[1])+'</li>'}).join('')+'</ul>'+(miss.length?'<p class="warnt">Ti manca: '+miss.join(', ')+'</p>':'<p class="mut" style="margin:0">Hai tutto in casa.</p>')+'<div class="row">'+(nm.i===0?'<button class="btn" data-act="homeeat" data-d="'+iso(nm.d)+'" data-m="'+esc(nm.m)+'">Mangiato</button>':'')+'<button class="btn s" data-tab="log" style="margin-left:auto">Diario</button></div>'}
  h+='</div>';
  var low=Object.keys(fc.out).filter(function(x){return fc.out[x]<=6}).sort(function(a,b){return fc.out[a]-fc.out[b]}).slice(0,6);
  var hSave=h;h='<div class="card wide"><h3>Alimenti in esaurimento</h3>';
  if(!low.length)h+='<p class="mut" style="margin:0">Nessun alimento finisce nei prossimi 7 giorni.</p>';
  else h+='<table>'+low.map(function(x){return '<tr><td>'+esc(x)+'</td><td>finisce '+when(fc.out[x])+'</td><td class="n">in casa '+qty(x,poolStock(x))+'</td></tr>'}).join('')+'</table>';
  h+='</div>';var lowH=h;h=hSave;
  var sd=Math.max(0,fc.run-1);
  h+='<div class="card sum'+(fc.run>=0?' w':'')+'"><h3>Prossima spesa</h3>'+(fc.run<0?'<p class="stat" style="font-size:20px">Nessuna urgente</p><p class="mut" style="margin:0">Scorte per almeno 4 settimane.</p>':'<p class="stat" style="font-size:20px">'+(sd===0?'Oggi':cap(fl(addDays(today,sd))))+'</p><p class="mut" style="margin:0">'+esc(fc.first)+' finisce '+when(fc.run)+'.</p>')+'</div>';
  var tot=0,ea=0,ou=0,of=0,L0=S.log[k0]||{};
  mealsOf(k0).forEach(function(mm){Object.keys(mealFoods(k0,mm)).forEach(function(x){tot++;var s=foodState(L0[mm],x);if(s==='eaten')ea++;else if(s==='out'){ea++;ou++}else if(s==='off')of++})});
  h+='<div class="card"><h3>Oggi</h3>'+(tot?'<p class="stat">'+ea+'/'+tot+'</p><p class="mut" style="margin:0 0 6px">alimenti mangiati'+(ou?' ('+ou+' fuori casa)':'')+(of?', '+of+' no':'')+'</p><div class="bar"><i style="width:'+Math.round(ea/tot*100)+'%"></i></div>':'<p class="mut" style="margin:0">Nessun pasto previsto.</p>')+'</div>';
  var A=0,B=0,days=0;
  for(i=0;i<7;i++){var kd=iso(addDays(today,-i)),Ld=S.log[kd]||{},any=false;
    mealsOf(kd).forEach(function(mm){var e=Ld[mm];if(!e)return;Object.keys(mealFoods(kd,mm)).forEach(function(x){var s=foodState(e,x);if(s==='eaten'||s==='out'){A++;any=true}else if(s==='off'){B++;any=true}})});
    if(any)days++}
  h+='<div class="card"><h3>Aderenza, 7 giorni</h3>'+(A+B?'<p class="stat">'+Math.round(A/(A+B)*100)+'%</p><p class="mut" style="margin:0">alimenti mangiati su '+days+(days===1?' giorno registrato':' giorni registrati')+'</p>':'<p class="mut" style="margin:0">Registra qualche pasto nel diario per vedere la percentuale.</p>')+'</div>';
  var keys=Object.keys(S.stock).filter(function(x){return S.stock[x]>0.01}),sm={};keys.forEach(function(x){sm[x]=S.stock[x]});
  h+='<div class="card"><h3>Dispensa</h3><p class="stat">'+(keys.length+Object.keys(S.have).filter(function(x){return !(S.stock[x]>0.01)}).length)+'</p><p class="mut" style="margin:0">alimenti in casa, '+sumStr(sm)+' in tutto</p></div>';
  return h+lowH+'</div>'+backupBox()}
function backupNote(){var a=backupAge();if(a!==null&&a<14)return '';return '<p class="mut" style="color:var(--warn);margin-top:40px;margin-bottom:-36px">'+(a===null?'Non hai mai fatto un backup.':'Ultimo backup: '+a+' giorni fa.')+' I dati sono solo su questo dispositivo: apri “Backup” qui sotto e copiali.</p>'}
function backupBox(){return backupNote()+'<details class="mealbox" data-open="backup" style="margin-top:52px"'+(OPEN.backup?' open':'')+'><summary>Backup e dati <span class="mut">(ultimo: '+backupLabel()+')</span></summary><p class="mut">I dati restano nel browser di questo dispositivo. Qui puoi copiarli per metterli al sicuro o portarli su un altro dispositivo.</p><div class="row"><button class="btn s" data-act="bkshow">Mostra e copia i miei dati</button></div><textarea id="bkout" readonly rows="3" style="width:100%" aria-label="I tuoi dati"></textarea><p class="mut">Per importare dati da un altro dispositivo, incollali qui:</p><textarea id="bkin" rows="3" style="width:100%" placeholder="Incolla qui i dati" aria-label="Dati da importare"></textarea><div class="row"><button class="btn s" data-act="bkimp">Importa</button></div><p class="mut" id="bkmsg"></p><div class="row"><button class="btn s" data-act="cleannames">Unisci nomi duplicati (singolare / plurale)</button></div></details>'}
