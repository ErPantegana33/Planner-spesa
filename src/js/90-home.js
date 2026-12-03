function viewHome(){
  if(!hasPlan())return '<div class="empty">Per vedere la dashboard crea un template nella scheda Piano e assegnalo ai giorni.</div>'+backupNote();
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
  return h+lowH+'</div>'+backupNote()}
function backupNote(){var a=backupAge();if(a!==null&&a<14)return '';return '<p class="mut" style="color:var(--warn);margin-top:40px">'+(a===null?'Non hai mai fatto un backup.':'Ultimo backup: '+a+' giorni fa.')+' I dati sono solo su questo dispositivo: <button class="lnk" type="button" data-act="setopen">apri le impostazioni</button> e salvali.</p>'}
var SIC={'down':'<path d="M6 7l6 6 6-6M6 13l6 6 6-6"/>','save':'<path d="M6 3h12v18l-6-4-6 4z"/>','scale':'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>','file': '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', 'copy': '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', 'rest': '<path d="M12 20V9M7 13l5-5 5 5M5 4h14"/>', 'merge': '<path d="M6 4v5a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v3M18 4v5M6 20v-3"/>', 'trash': '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'};
function srow(act,ic,lab,sub,cls,extra){return '<button class="srow'+(cls?' '+cls:'')+'" type="button" data-act="'+act+'"'+(extra||'')+'><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+SIC[ic]+'</svg><span class="stx"><span class="stl">'+lab+'</span>'+(sub?'<span class="sts">'+sub+'</span>':'')+'</span>'+(cls==='tglrow'?'<span class="tgl"><i></i></span>':'')+'</button>'}
function autoScrOn(){return S.autoScroll!==false}
function settingsHtml(){var t=localStorage.getItem(THEME_KEY),cur=(t==='dark'||t==='light')?t:'auto';
  function sb(v,l){return '<button type="button" data-act="theme" data-v="'+v+'" aria-pressed="'+(cur===v)+'">'+l+'</button>'}
  return '<h2 class="sh">Impostazioni</h2>'+
  '<div class="sg">Aspetto</div><div class="sc"><div class="seg">'+sb('auto','Auto')+sb('light','Chiaro')+sb('dark','Scuro')+'</div></div>'+
  '<div class="sg">Diario</div><div class="sc">'+srow('autoscr','down','Scorri al prossimo pasto','Il Diario si apre sul pasto da fare','tglrow',' role="switch" aria-checked="'+autoScrOn()+'"')+'</div>'+
  '<div class="sg">Dati <span>ultimo backup: '+backupLabel()+'</span></div><div class="sc">'+
    srow('bkfile','file','Scarica file di backup','Salva tutto in un file .json')+
    srow('bkshow','copy','Copia i miei dati','Per portarli su un altro dispositivo')+
    srow('bktog','rest','Ripristina da backup','Incolla i dati copiati')+
    '<div id="bkbox" class="sbox" hidden><textarea id="bkin" rows="3" placeholder="Incolla qui i dati" aria-label="Dati da importare"></textarea><button class="btn s" data-act="bkimp">Importa</button></div>'+
    '<textarea id="bkout" class="sout" readonly rows="2" aria-label="I tuoi dati" style="display:none"></textarea></div>'+
  '<p class="smsg" id="bkmsg"></p>'+
  '<div class="sg">Manutenzione</div><div class="sc">'+
    srow('cleannames','merge','Unisci nomi duplicati','Singolare e plurale')+
    srow('delall','trash','Cancella tutti i dati','Azione irreversibile','dng')+'</div>'+
  '<p class="sver">bite. '+(document.querySelector('meta[name=app-version]')||{}).content+'</p>'}
