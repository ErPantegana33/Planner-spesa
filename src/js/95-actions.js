function afterFood(el){
  var f=norm(el.value),row=el.dataset.k==='f'?el.parentNode:null,ub=row?row.querySelector('.un'):document.getElementById(el.id==='nf'?'nu':'scu'),qi=row?row.querySelector('input[data-k=g]'):document.getElementById(el.id==='nf'?'ng':'scg');
  if(f&&ub&&(S.units[f]||allFoods().indexOf(f)>=0))ub.textContent=ulab(unitOf(f));
  var lq=S.lastQty[f];
  if(f&&qi&&!qi.value&&lq&&!S.noQty[f]){qi.value=lq;if(row){var t=tplById(cur),r=t&&t.meals[el.dataset.m]&&t.meals[el.dataset.m][+el.dataset.i];if(r){r.g=lq;save()}}}}
function syncUnit(el){afterFood(el)}
function findRow(m,i,k){var l=document.querySelectorAll('#view input[data-k]');for(var x=0;x<l.length;x++){if(l[x].dataset.m===m&&l[x].dataset.i===String(i)&&l[x].dataset.k===k)return l[x]}return null}
function pkAction(d){var a=d.dataset.a,t=tplById(cur);
  if(a==='xpick'){var xv=norm(d.dataset.v),xs=XA;pkClose();if(xs&&xv){var xm=mealState(xs.k,xs.m);addExtra(xs.k,xs.m,xv,defGrams(xv),xm==='eaten'?'eaten':xm==='out'?'out':xm==='skipped'?'off':'');OPEN['log'+xs.k]=true;render()}XA=null;return}
  if(a==='eatpick'){var p0=EQ.shift(),ev=d.dataset.v;pkMode='';pkClose();if(p0&&ev){var nd=mealFoods(p0[0],p0[1])[p0[2]]||0,so={};so[ev]=nd;setFood(p0[0],p0[1],p0[2],'eaten',so);S.lastPick[p0[2]]=ev;save();render();nextEat()}return}
  if(a==='switch'){cur=d.dataset.t;pkClose();pendingDel=null;render()}
  else if(a==='mmup'&&t){moveMeal(t,d.dataset.m,-1);pkClose();save();render()}
  else if(a==='mmdown'&&t){moveMeal(t,d.dataset.m,1);pkClose();save();render()}
  else if(a==='mmsave'&&t){openSaveMeal(t,d.dataset.m)}
  else if(a==='mmdetach'&&t){var mm=d.dataset.m;t.meals[mm]=JSON.parse(JSON.stringify(t.meals[mm]));if(t.link)delete t.link[mm];OPEN[mm]=true;pkClose();save();render()}
  else if(a==='mmdel'&&t){var md=d.dataset.m;if(!(t.meals[md]||[]).length){delete t.meals[md];pkClose();save();render();return}pkMode='mdc';pkOpen('<h2 style="margin-top:0">Rimuovere “'+esc(md)+'”?</h2><p class="mut">Gli alimenti di questo pasto verranno tolti dal template '+esc(t.name)+'.</p><div class="row"><button class="btn danger" data-act="mdelgo" data-m="'+esc(md)+'">Rimuovi</button></div>')}
  else if(a==='usesv'&&t){var un=d.dataset.n,us=S.savedSlot[un]||'Pasto';if((us in t.meals)&&t.meals[us].length&&!(t.link&&t.link[us]===un)){pkMode='usec';pkOpen('<h2 style="margin-top:0">Sostituire “'+esc(us)+'”?</h2><p class="mut">Il pasto '+esc(us)+' di '+esc(t.name)+' ha già degli alimenti: verranno sostituiti con “'+esc(un)+'”.</p><div class="row"><button class="btn" data-act="usego" data-n="'+esc(un)+'">Sostituisci</button></div>');return}applySaved(t,un,us);pkClose();save();render()}
  else if(a==='new'){pkClose();newTplObj();save();render();var nt0=tplById(cur);setTimeout(function(){if(nt0)openRename(nt0)},30)}
  else if(a==='dup'&&t){var c=JSON.parse(JSON.stringify(t));c.id=uid();c.name=t.name+' (copia)';S.templates.push(c);cur=c.id;pkClose();save();render()}
  else if(a==='rename'&&t){openRename(t)}
  else if(false){pkMode='ren';pkOpen('<h2 style="margin-top:0">Rinomina template</h2><input id="rnin" class="f" style="width:100%" value="'+esc(t.name)+'" aria-label="Nome del template" autocomplete="off" enterkeyhint="done"><div class="row"><button class="btn" data-act="rngo">Salva</button></div>');var i=document.getElementById('rnin');i.focus();i.select()}
  else if(a==='altnew'){openAltAdd(d.dataset.m,+d.dataset.i)}
  else if(a==='altveg'&&t){var rv=t.meals[d.dataset.m]&&t.meals[d.dataset.m][+d.dataset.i],nv=rv?addVegAlts(rv):0;save();render();openAlt(d.dataset.m,+d.dataset.i);toast(nv?'Aggiunte '+nv+' verdure':'Già presenti')}
  else if(a==='altrm'&&t){var rr=t.meals[d.dataset.m]&&t.meals[d.dataset.m][+d.dataset.i],oo2=+d.dataset.o;if(rr&&rr.alt&&rr.alt.opts.length>1){rr.alt.opts.splice(oo2,1);var sl=rr.alt.sel||0;if(oo2<sl)sl--;else if(oo2===sl)sl=0;rr.alt.sel=Math.min(sl,rr.alt.opts.length-1);if(rr.alt.opts.length===1&&rr.alt.opts[0].length===1){var p1=rr.alt.opts[0][0];rr.f=p1.f;rr.g=p1.g;delete rr.alt}else syncAlt(rr);save();render();openAlt(d.dataset.m,+d.dataset.i)}}
  else if(a==='altsel'){var dd=d.dataset.d,mm0=d.dataset.m,ii=+d.dataset.i,oo=+d.dataset.o;pkClose();if(dd){doSwap(dd,mm0,ii,oo)}else{var rr0=t&&t.meals[mm0]&&t.meals[mm0][ii];if(rr0&&rr0.alt){rr0.alt.sel=oo;rr0.alt.q=1;syncAlt(rr0)}}save();render()}
  else if(a==='altfix'&&t){var mf=d.dataset.m,if0=+d.dataset.i,rf=t.meals[mf]&&t.meals[mf][if0];if(rf&&rf.alt){var pp=rowParts(rf).map(function(p){return {f:p.f,g:p.g}});t.meals[mf].splice.apply(t.meals[mf],[if0,1].concat(pp))}pkClose();save();render()}
  else if(a==='qzpick'&&QZ){var gq=QZ[QZ.n],oq=+d.dataset.o;gq.rows.forEach(function(r){r.alt.sel=oq;r.alt.q=1;syncAlt(r)});save();QZ.n++;quizShow()}
  else if(a==='qsf'&&QS){var ff=d.dataset.f,ix=QS.liked.indexOf(ff);if(ix>=0)QS.liked.splice(ix,1);else QS.liked.push(ff);qsBadges()}
  else if(a==='qzskip'&&QZ){QZ.n++;quizShow()}
  else if(a==='qzstop'){QZ=null;pkClose();save();render()}
  else if(a==='fsetg'){var ff0=d.dataset.f,gg=d.dataset.g;Object.keys(S.groups).forEach(function(x){S.groups[x].members=S.groups[x].members.filter(function(y){return y!==ff0})});if(gg&&S.groups[gg])S.groups[gg].members.push(ff0);pkClose();save();render()}
  else if(a==='fnewg'){openNewGroup()}
  else if(a==='gadd'){var gg2=d.dataset.g;if(S.groups[gg2]&&S.groups[gg2].members.indexOf(d.dataset.m)<0)S.groups[gg2].members.push(d.dataset.m);save();render();openGroup(gg2)}
  else if(a==='del'&&t){pkMode='dconf';pkOpen('<h2 style="margin-top:0">Eliminare “'+esc(t.name)+'”?</h2><p class="mut">I giorni che usano questo template torneranno liberi. L’operazione non si può annullare.</p><div class="row"><button class="btn danger" data-act="delgo">Elimina</button></div>')}}
