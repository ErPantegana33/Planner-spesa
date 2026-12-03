function importBox(){return '<details class="mealbox" data-open="imp" style="margin-top:12px"'+(OPEN.imp?' open':'')+'><summary>Importa la dieta da testo (IA)</summary><p class="mut">Copia le istruzioni, incollale in una chat con un’IA e allega la dieta (anche foto o PDF). Poi incolla qui la risposta: crea in un colpo tutti i giorni e i pasti che si ripetono.</p><div class="row"><button class="btn s" data-act="impcopy">Copia le istruzioni per l’IA</button></div><textarea id="impprompt" readonly rows="3" style="width:100%" aria-label="Istruzioni per l’IA"></textarea><p class="mut">Risposta dell’IA:</p><textarea id="impin" rows="6" style="width:100%" placeholder="GIORNO: Giorno A" aria-label="Dieta da importare"></textarea><div class="row"><button class="btn s" data-act="impgo">Importa la dieta</button></div><p class="mut" id="impmsg"></p></details>'}
var IMPPROMPT='Converti la dieta che ti allego (foto, PDF o testo, con uno o più giorni) nel formato qui sotto, senza aggiungere altro testo.\nRegole:\n1) Scrivi un blocco "GIORNO: nome" per ogni giorno tipo della dieta (per esempio Giorno A, Giorno B). Se ogni giorno della settimana è diverso, un blocco per ciascuno (Lunedì, Martedì...).\n2) Dentro il giorno, per ogni pasto una riga con il nome e i due punti (Colazione:, Spuntino:, Pranzo:, Merenda:, Cena:), poi un alimento per riga nel formato "- alimento | quantità | unità".\n3) L’unità è g per i grammi oppure un per le unità (un pacchetto di pavesini è "1 | un"). Se la quantità non è indicata lasciala vuota ("- sale | | g").\n4) Nomi semplici, al singolare e in minuscolo (per esempio "prosciutto cotto"). Se ci sono alternative o sostituzioni scrivile sulla stessa riga separate da " oppure ", prima l’opzione principale, ognuna con la sua quantità e unità ("- pasta | 80 | g oppure riso | 70 | g"). Se un’alternativa è fatta da più alimenti uniscili con " + " ("- pane | 50 | g oppure fette biscottate | 20 | g + marmellata | 15 | g"). Non usare "oppure" per altro.\n5) Se lo stesso pasto (stessi alimenti e stesse quantità) compare in più giorni, definiscilo una sola volta all’inizio con "PASTO: nome breve" (per esempio "PASTO: Colazione yogurt") e nei giorni richiamalo con "Colazione: @Colazione yogurt". I blocchi PASTO vanno prima dei GIORNO. I pasti che compaiono una volta sola scrivili direttamente nel giorno.\n6) Facoltativo: se la dieta dice quale giorno va in quale giorno della settimana, aggiungi in fondo una riga "SETTIMANA: lun=Giorno A; mar=Giorno B; mer=Giorno A".\nEsempio:\nPASTO: Colazione yogurt\n- yogurt | 125 | g\n- fette biscottate | 30 | g\n\nGIORNO: Giorno A\nColazione: @Colazione yogurt\nPranzo:\n- pasta | 80 | g\n- petto di pollo | 150 | g\n\nGIORNO: Giorno B\nColazione: @Colazione yogurt\nPranzo:\n- riso | 80 | g\n\nSETTIMANA: lun=Giorno A; mar=Giorno B';
function parseRow1(l){var p=l.replace(/^[-•*]\s*/,'').split('|').map(function(x){return x.trim()});if(!p[0])return null;return {f:p[0].toLowerCase(),g:num(p[1]||'0'),u:/^(pz|pezz|pc|un)/i.test(p[2]||'')?'pz':'g'}}
function parseRow(l){var s0=l.replace(/^[-•*]\s*/,''),os=s0.split(/\s+oppure\s+/i);
  var opts=os.map(function(o){return o.split(/\s+\+\s+/).map(parseRow1).filter(Boolean)}).filter(function(a){return a.length});
  if(!opts.length)return null;var r=opts[0][0],res={f:r.f,g:r.g,u:r.u};
  if(opts.length>1||opts[0].length>1)res.alt={opts:opts,sel:0};return res}
function parseDiet(txt){
  var defs={},defOrder=[],days=[],week='',cur=null,day=null,mode='';
  txt.split(/\r?\n/).map(function(l){return l.trim()}).filter(Boolean).forEach(function(l){
    var m;
    if((m=l.match(/^settimana\s*:\s*(.+)$/i))){week=m[1];cur=null;mode='';return}
    if((m=l.match(/^pasto\s*:\s*(.+)$/i))){var dn=m[1].trim();defs[dn]={rows:[]};defOrder.push(dn);cur=defs[dn].rows;mode='def';day=null;return}
    if((m=l.match(/^(?:giorno|nome)\s*:\s*(.+)$/i))){day={name:m[1].trim(),meals:{},order:[],link:{}};days.push(day);cur=null;mode='day';return}
    if(/^[-•*]/.test(l)){if(!cur)return;var r=parseRow(l);if(r)cur.push(r);return}
    if(mode==='def')return;
    var ref=null,h=l;if((m=l.match(/^(.+?)\s*:\s*@\s*(.+)$/))){h=m[1];ref=m[2].trim()}else h=l.replace(/:\s*$/,'').trim();
    if(!h)return;
    if(!day){day={name:'Giorno importato',meals:{},order:[],link:{}};days.push(day);mode='day'}
    h=cap1(h.toLowerCase());if(!day.meals[h]){day.meals[h]=[];day.order.push(h)}
    cur=day.meals[h];if(ref)day.link[h]=ref});
  return {defs:defs,defOrder:defOrder,days:days,week:week}}
function importDiet(txt){
  var pd=parseDiet(txt);
  var any=pd.days.some(function(d){return d.order.some(function(k){return d.meals[k].length||d.link[k]})});
  if(!pd.days.length||!any)return null;
  var reg=function(rows){return rows.map(function(x){x.f=canon(x.f);if(x.alt)x.alt.opts.forEach(function(a){a.forEach(function(p){p.f=canon(p.f)})});var all=x.alt?[].concat.apply([],x.alt.opts):[x];all.forEach(function(p){var fk=norm(p.f);if(p.u==='pz')S.units[fk]='pz';if(p.g>0)S.lastQty[fk]=p.g});var o={f:x.f,g:x.g};if(x.alt)o.alt={opts:x.alt.opts.map(function(a){return a.map(function(p){return {f:p.f,g:p.g}})}),sel:0};addVegAlts(o);return o})};
  var map={},made=0,nd=[];
  pd.defOrder.forEach(function(dn){
    var rows=reg(pd.defs[dn].rows),name=cap1(dn),ex=findSaved(name);
    if(ex&&JSON.stringify(S.saved[ex])===JSON.stringify(rows)){map[dn.toLowerCase()]=ex;return}
    if(ex){var k=2;while(findSaved(name+' ('+k+')'))k++;name=name+' ('+k+')'}
    S.saved[name]=rows;map[dn.toLowerCase()]=name;made++});
  var byName={};
  pd.days.forEach(function(d){
    var nm=d.name,k=2;while(S.templates.some(function(t){return t.name.toLowerCase()===nm.toLowerCase()}))nm=d.name+' ('+(k++)+')';
    var nt={id:uid(),name:nm,meals:{},link:{},color:PAL[S.templates.length%PAL.length]};
    d.order.forEach(function(sl){
      var rn=d.link[sl],sn=rn&&map[rn.toLowerCase()];
      if(sn){nt.meals[sl]=S.saved[sn];nt.link[sl]=sn;if(!S.savedSlot[sn])S.savedSlot[sn]=sl}
      else nt.meals[sl]=reg(d.meals[sl])});
    S.templates.push(nt);nd.push(nt);byName[d.name.toLowerCase()]=nt.id});
  Object.keys(S.saved).forEach(function(n){if(!S.savedSlot[n])S.savedSlot[n]='Pasto'});
  var wk=0,WD={lun:0,mar:1,mer:2,gio:3,ven:4,sab:5,dom:6};
  if(pd.week)pd.week.split(/[;,]/).forEach(function(p){var m=p.trim().match(/^([a-zàèéìòù]+)\s*[=:]\s*(.+)$/i);if(!m)return;var i=WD[m[1].toLowerCase().slice(0,3)],id=byName[m[2].trim().toLowerCase()];if(i===undefined||!id)return;if(!S.week[i]){S.week[i]=id;wk++}});
  (function(){var gn='verdure';if(has(S.stock,gn)||has(S.have,gn)||(S.groups[gn]&&S.groups[gn].unit!=='g'))return;var inG={};Object.keys(S.groups).forEach(function(g){if(g!==gn)S.groups[g].members.forEach(function(m){inG[m]=1})});var mem=(S.groups[gn]&&S.groups[gn].members)||[];
    S.templates.concat([]).forEach(function(t){Object.keys(t.meals).forEach(function(m){t.meals[m].forEach(function(r){eachPart(r,function(p){var f=norm(p.f);if(isVeg(f)&&!/^(verdur|contorno|passata)/.test(f)&&unitOf(f)==='g'&&!inG[f]&&mem.indexOf(f)<0&&!isGroup(f))mem.push(f)})})})});
    Object.keys(S.saved).forEach(function(n){S.saved[n].forEach(function(r){eachPart(r,function(p){var f=norm(p.f);if(isVeg(f)&&!/^(verdur|contorno|passata)/.test(f)&&unitOf(f)==='g'&&!inG[f]&&mem.indexOf(f)<0&&!isGroup(f))mem.push(f)})})});
    if(mem.length)S.groups[gn]={unit:'g',members:mem}})();
  cur=nd[0].id;
  return {days:nd.length,saved:made,week:wk}}
function parseDay(txt){
  var name='Giorno importato',meals={},cur=null,order=[];
  txt.split(/\r?\n/).map(function(l){return l.trim()}).filter(Boolean).forEach(function(l){
    var m1=l.match(/^nome\s*:\s*(.+)$/i);if(m1){name=m1[1].trim();return}
    if(/^[-•*]/.test(l)){if(!cur)return;var p=l.replace(/^[-•*]\s*/,'').split('|').map(function(x){return x.trim()}),q=num(p[1]||'0');if(p[0])cur.push({f:p[0].toLowerCase(),g:q,u:/^(pz|pezz|pc|un)/i.test(p[2]||'')?'pz':'g'});return}
    var h=l.replace(/:$/,'').trim();if(!h)return;h=cap(h.toLowerCase());if(!meals[h]){meals[h]=[];order.push(h)}cur=meals[h]});
  return {name:name,meals:meals,order:order}}
