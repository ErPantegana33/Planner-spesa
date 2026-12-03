function tplForDate(d){var k=iso(d),id=(S.cal&&has(S.cal,k))?S.cal[k]:S.week[wd(d)];return tplById(id)}
function hasPlan(){return S.week.some(function(x){return x})||Object.keys(S.cal||{}).some(function(k){return S.cal[k]})}
function addMealAt(t,name){var keys=Object.keys(t.meals),ni=MEALS.indexOf(name),pos=keys.length,i;if(ni>=0){for(i=0;i<keys.length;i++){if(MEALS.indexOf(keys[i])>ni){pos=i;break}}}keys.splice(pos,0,name);var o={};keys.forEach(function(k){o[k]=k===name?[]:t.meals[k]});t.meals=o}
function moveMeal(t,m,d){var keys=Object.keys(t.meals),i=keys.indexOf(m),j=i+d;if(i<0||j<0||j>=keys.length)return;keys[i]=keys[j];keys[j]=m;var o={};keys.forEach(function(k){o[k]=t.meals[k]});t.meals=o}
function unitOf(f){if(S.groups&&has(S.groups,norm(f)))return S.groups[norm(f)].unit;return (S.units&&S.units[norm(f)])||'g'}
function qty(f,x){return fmt(x)+' '+ulab(unitOf(f))}
function mealsOf(k){var t=tplForDate(parse(k));return t?Object.keys(t.meals):[]}
function sumStr(m){var g=0,p=0,f;for(f in m){if(unitOf(f)==='pz')p+=m[f];else g+=m[f]}var o=[];if(g>0.01||!p)o.push(grams(g));if(p>0.01)o.push(fmt(p)+' un');return o.join(' e ')}
function reorderMeals(t){var o={};MEALS.forEach(function(k){if(k in t.meals)o[k]=t.meals[k]});Object.keys(t.meals).forEach(function(k){if(!(k in o))o[k]=t.meals[k]});t.meals=o}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function tplById(id){return S.templates.filter(function(t){return t.id===id})[0]}
function isGroup(f){return has(S.groups,f)}
function P(f){if(isGroup(f))return f;for(var g in S.groups){if(S.groups[g].members.indexOf(f)>=0)return g}return f}
function poolStock(p){if(isGroup(p)){var s=0;S.groups[p].members.forEach(function(m){s+=S.stock[m]||0});return s}return S.stock[p]||0}
function hasUnknown(p){var l=isGroup(p)?S.groups[p].members:[p];return l.some(function(m){return S.have[m]&&(S.stock[m]||0)<=0.01})}
function inHouse(p){var l=isGroup(p)?S.groups[p].members:[p];return l.some(function(m){return (S.stock[m]||0)>0.01||S.have[m]})}
function simInit(){var s={},f;for(f in S.stock){var p=P(f);s[p]=(s[p]||0)+S.stock[f]}return s}
function dq(f,x){return x>0?qty(f,x):'q.b.'}
function syncAlt(r){var p=r.alt.opts[r.alt.sel||0][0];r.f=p.f;r.g=p.g}
function rowParts(r,ov){if(r.alt){var n=r.alt.opts.length,s=(ov!=null&&ov>=0&&ov<n)?ov:(r.alt.sel||0);return r.alt.opts[s]||r.alt.opts[0]}return [{f:r.f,g:r.g}]}
function resRows(k,m){var t=tplForDate(parse(k)),e=(S.log[k]||{})[m],sub=(e&&e.sub)||{};return ((t&&t.meals[m])||[]).map(function(r,i){var ov=sub[i],n=r.alt?r.alt.opts.length:0,ok=r.alt&&ov!=null&&ov>=0&&ov<n;return {i:i,r:r,ov:ok?ov:null,sel:r.alt?(ok?ov:(r.alt.sel||0)):0,parts:rowParts(r,ok?ov:null)}})}
function altLab(parts){return parts.map(function(p){return esc(p.f)+(p.g>0?' '+qty(norm(p.f),p.g):'')}).join(' + ')}
function optStock(o){return o.every(function(p){return inHouse(P(norm(p.f)))})?1:0}
function isVeg(f){return VEGX.test(norm(f||''))}
function uniqRows(scopeId){var seen=[];function vis(rows){(rows||[]).forEach(function(r){if(r&&seen.indexOf(r)<0)seen.push(r)})}
  S.templates.forEach(function(t){if(scopeId&&t.id!==scopeId)return;Object.keys(t.meals).forEach(function(m){vis(t.meals[m])})});
  if(!scopeId)Object.keys(S.saved||{}).forEach(function(n){vis(S.saved[n])});return seen}
function qtyPct(scope,food,pct){var n=0,k=1+pct/100;uniqRows(scope).forEach(function(r){var ch=false;eachPart(r,function(p){if(!(p.g>0))return;if(food&&norm(p.f)!==food)return;var v=p.g*k;v=unitOf(p.f)==='pz'?Math.round(v*2)/2:Math.round(v);if(v<=0)v=unitOf(p.f)==='pz'?0.5:1;if(v!==p.g){p.g=v;ch=true;n++}});if(ch&&r.alt)syncAlt(r)});return n}
function ensurePans(){if(!S.pans||!S.pans.length){S.pans=[{name:'Casa'}];S.pan=0}
  if(S.trip){var tr=S.trip;S.trip=null;S.pans[0].stock=tr.home&&tr.home.stock||{};S.pans[0].have=tr.home&&tr.home.have||{};S.pans.push({name:tr.name||'Trasferta'});S.pan=S.pans.length-1}
  if(!(S.pan>=0&&S.pan<S.pans.length))S.pan=0}
function switchPan(i){ensurePans();if(i===S.pan||!S.pans[i])return;var p=S.pans[S.pan];p.stock=S.stock;p.have=S.have;var q=S.pans[i];S.stock=q.stock||{};S.have=q.have||{};delete q.stock;delete q.have;S.pan=i}
function needs(date,skipLogged){
  var m={},t=tplForDate(date),k=iso(date),L=skipLogged?(S.log[k]||{}):{};if(!t)return m;
  Object.keys(t.meals).forEach(function(mm){var e=L[mm],mf=mealFoods(k,mm);Object.keys(mf).forEach(function(f){if(!(mf[f]>0))return;if(e&&foodState(e,f))return;var p=P(f);m[p]=(m[p]||0)+mf[f]})});
  return m}
function qbNeeds(date){
  var m={},t=tplForDate(date),k=iso(date),L=S.log[k]||{};if(!t)return m;
  Object.keys(t.meals).forEach(function(mm){var e=L[mm],mf=mealFoods(k,mm);Object.keys(mf).forEach(function(f){if(mf[f]>0)return;if(e&&foodState(e,f))return;m[P(f)]=1})});
  return m}
function mealFoods(k,m,raw){var o={};resRows(k,m).forEach(function(x){x.parts.forEach(function(p){var f=norm(p.f);if(f)o[f]=(o[f]||0)+(p.g>0?p.g:0)})});var e=(S.log[k]||{})[m];if(!raw&&e&&e.qty)for(var f in e.qty)if(has(o,f))o[f]=e.qty[f];return o}
function foodState(e,f){return !e?'':has(e.items,f)?'eaten':(e.out&&e.out[f])?'out':e.off[f]?'off':''}
function extrasOf(k,m){var e=(S.log[k]||{})[m];return (e&&e.extra)||[]}
function mealState(k,m){var e=(S.log[k]||{})[m];if(!e)return '';var all=Object.keys(mealFoods(k,m)),ex=e.extra||[],n=all.length+ex.length;if(!n)return '';var ea=0,ou=0,of=0;all.forEach(function(f){var s=foodState(e,f);if(s==='eaten')ea++;else if(s==='out')ou++;else if(s==='off')of++});ex.forEach(function(x){if(x.st==='eaten')ea++;else if(x.st==='out')ou++;else if(x.st==='off')of++});return ea===n?'eaten':ou===n?'out':of===n?'skipped':(ea+ou===n)?'mixed':(ea+ou+of)?'partial':''}
function groupMembersIn(f){return isGroup(f)?S.groups[f].members.filter(function(x){return (S.stock[x]||0)>0.01}):[]}
function needsChoice(f,need){return isGroup(f)&&need>0&&groupMembersIn(f).length>1}
function allFoods(){
  var set={};S.templates.forEach(function(t){Object.keys(t.meals).forEach(function(k){(t.meals[k]||[]).forEach(function(r){(r.alt?[].concat.apply([],r.alt.opts):[r]).forEach(function(p){if(p.f&&p.f.trim())set[norm(p.f)]=1})})})});
  for(var f in S.stock)set[f]=1;for(var f2 in S.have)set[f2]=1;for(var g0 in S.groups)set[g0]=1;return Object.keys(set).sort()}
function shopDate(){var fc=forecast();if(fc.run<0)return null;return iso(addDays(parse(iso(new Date())),Math.max(0,fc.run-1)))}
function relink(){if(!S.saved)S.saved={};if(!S.savedSlot)S.savedSlot={};S.templates.forEach(function(t){if(!t.link)return;Object.keys(t.link).forEach(function(m){var n=t.link[m];if(!(m in t.meals)||!has(S.saved,n)){delete t.link[m];return}t.meals[m]=S.saved[n]})})}
function findSaved(n){var l=String(n).trim().toLowerCase(),k=Object.keys(S.saved||{}),i;for(i=0;i<k.length;i++)if(k[i].toLowerCase()===l)return k[i];return null}
function usesOf(n){var o=[];S.templates.forEach(function(t){if(t.link)Object.keys(t.link).forEach(function(m){if(t.link[m]===n)o.push(t.name)})});return o}
function applySaved(t,n,slot){if(!(slot in t.meals))addMealAt(t,slot);t.meals[slot]=S.saved[n];t.link=t.link||{};t.link[slot]=n;OPEN[slot]=true}
function lkExtra(m,n){var a=m.toLowerCase(),b=n.toLowerCase();if(b.indexOf(a)===0){var r=n.slice(m.length).trim();if(r)return r}return n}
function forecast(){
  var today=parse(iso(new Date())),sim=simInit(),out={},run=-1,first='',f,i;
  var N=Math.max(28,S.horizon||7);for(i=0;i<N;i++){var n=needs(addDays(today,i),true);for(f in n){if(hasUnknown(f))continue;sim[f]=(sim[f]||0)-n[f];if(sim[f]<-0.01&&!has(out,f)){out[f]=i;if(run<0){run=i;first=f}}}
    var q=qbNeeds(addDays(today,i));for(f in q){if(!inHouse(f)&&!has(out,f)){out[f]=i;if(run<0){run=i;first=f}}}}
  return {out:out,run:run,first:first}}
function newTplObj(){var nt={id:uid(),name:'Giorno '+(S.templates.length+1),meals:{},color:PAL[S.templates.length%PAL.length]};['Colazione','Pranzo','Cena'].forEach(function(k){nt.meals[k]=[]});S.templates.push(nt);cur=nt.id}
function cleanNames(){var n=0;
  function ren(M,sum){if(!M)return;Object.keys(M).forEach(function(k){var c=canon(k);if(c===k)return;n++;if(!has(M,c))M[c]=M[k];else if(sum)M[c]=(M[c]||0)+(M[k]||0);delete M[k]})}
  function parts(rows){(rows||[]).forEach(function(r){if(!r)return;var ch=false;eachPart(r,function(p){var c=canon(p.f);if(c!==p.f){p.f=c;n++;ch=true}});if(ch&&r.alt)syncAlt(r)})}
  S.templates.forEach(function(t){Object.keys(t.meals).forEach(function(m){parts(t.meals[m])})});Object.keys(S.saved||{}).forEach(function(k){parts(S.saved[k])});
  [S].concat(S.pans||[]).forEach(function(P0){ren(P0.stock,true);ren(P0.have,false)});
  ren(S.units,false);ren(S.lastQty,false);ren(S.noQty,false);
  Object.keys(S.products||{}).forEach(function(c){var p=S.products[c];if(p&&p.name&&canon(p.name)!==norm(p.name)){p.name=canon(p.name);n++}});
  Object.keys(S.groups).forEach(function(g){var G=S.groups[g],seen={};G.members=G.members.map(function(m){var c=canon(m);if(c!==m)n++;return c}).filter(function(m){if(seen[m])return false;seen[m]=1;return true})});
  for(var d in S.log)for(var m in S.log[d]){var e=S.log[d][m];(e.extra||[]).forEach(function(x){var c=canon(x.f);if(c!==x.f){x.f=c;n++}});['items','out','src','off','qty'].forEach(function(k){ren(e[k],false)})}
  if(n)save();return n}
function backupAge(){var t=S.lastBackup;if(!t)return null;return Math.floor((Date.now()-t)/86400000)}
function backupLabel(){var a=backupAge();return a===null?'mai fatto':a<=0?'oggi':a===1?'ieri':a+' giorni fa'}
