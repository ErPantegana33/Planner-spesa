document.addEventListener('click',function(e){var ts=e.target.closest&&e.target.closest('details.today>summary');if(ts)e.preventDefault()});
document.addEventListener('click',function(e){document.querySelectorAll('.mact.open').forEach(function(x){if(!x.contains(e.target)){x.classList.remove('open');var d=x.querySelector('[data-act=mmenu]');if(d)d.setAttribute('aria-expanded','false')}})});
document.addEventListener('click',function(e){var sm=e.target.closest&&e.target.closest('summary');if(!sm)return;var d=sm.parentNode;setTimeout(function(){if(d.open&&!d.classList.contains('today')){d.classList.add('anim');setTimeout(function(){d.classList.remove('anim')},260)}},0)});
(function(){var vv=window.visualViewport;if(!vv)return;function u(){var r=document.documentElement.style;r.setProperty('--vvh',vv.height+'px');r.setProperty('--vvt',vv.offsetTop+'px')}vv.addEventListener('resize',u);vv.addEventListener('scroll',u);u()})();
document.addEventListener('touchstart',function(e){
  var sw=e.target.closest&&e.target.closest('.sw');
  if(SWO&&sw!==SWO)swClose();
  if(!sw||e.touches.length!==1||(sw.dataset.sumonly&&!e.target.closest('summary'))){SW=null;return}
  var t=e.touches[0],cs=sw.children;
  SW={el:sw,c:sw.querySelector(':scope>.swc'),r:sw.querySelector(':scope>.swx'),l:sw.querySelector(':scope>.swl'),x:t.clientX,y:t.clientY,dx:0,lock:null,w:sw.offsetWidth||300,base:SWO===sw?-84:0,edge:t.clientX<28};SW.c.style.transition='none'},{passive:true});
document.addEventListener('touchmove',function(e){
  if(!SW)return;var t=e.touches[0],dx=t.clientX-SW.x,dy=t.clientY-SW.y;
  if(SW.lock===null){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;SW.lock=Math.abs(dx)>Math.abs(dy)}
  if(!SW.lock){SW=null;return}
  var lo=SW.r?-SW.w:0,hi=(SW.l&&!SW.edge)?SW.w*0.6:0;
  SW.dx=Math.max(lo,Math.min(hi,SW.base+dx));SW.c.style.transform='translateX('+SW.dx+'px)';
  if(SW.r)SW.r.style.opacity=SW.dx<0?Math.min(1,-SW.dx/24):0;
  if(SW.l)SW.l.style.opacity=SW.dx>0?Math.min(1,SW.dx/24):0},{passive:true});
document.addEventListener('touchend',function(){
  if(!SW)return;var s=SW;SW=null;s.c.style.transition='transform .22s cubic-bezier(.2,.8,.2,1)';
  if(s.lock!==true)return;
  if(s.dx>0){s.c.style.transform='';if(s.l)setTimeout(function(){s.l.style.opacity=0},220);if(s.dx>Math.min(72,s.w*0.22)&&s.l){var b0=s.l.querySelector('.swp');if(b0)b0.click()}return}
  if(s.dx<-s.w*0.55){FORCE=true;var b=s.el.querySelector(':scope>.swx .swb');if(b)b.click();FORCE=false;return}
  if(s.dx<-48){s.c.style.transform='translateX(-84px)';if(s.r)s.r.style.opacity=1;SWO=s.el}else{s.c.style.transform='';if(s.r)s.r.style.opacity=0;if(SWO===s.el)SWO=null}});
document.addEventListener('input',function(e){if(e.target.id==='pks')pkFill(e.target.value);else if(e.target.id==='gps')document.getElementById('gpl').innerHTML=gaList(e.target.dataset.g,e.target.value);else if(e.target.id==='xn'){document.getElementById('xl').innerHTML=xFoodList(e.target.value)}});
document.addEventListener('click',function(e){
  var t=e.target;
  if(t.id==='pick'){pkClose();return}
  if(t.id==='scanbox'){closeScan();return}
  var tr=t.closest&&t.closest('tr[data-buy]');if(tr){openBuy(tr.dataset.buy,tr.dataset.need);return}
  var d=t.closest&&(t.closest('.pkx')||t.closest('.pki'));
  if(d){if(d.dataset.a)pkAction(d);else if(pkMode==='tpl')applyTpl(d.dataset.t);else pkChoose(d.dataset.v);return}
  if(t.classList&&t.classList.contains('ac'))openPick(t)});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){if(pkMode)pkClose();return}
  if(e.key!=='Enter'||e.isComposing)return;
  var el=e.target;if(!el||!el.dataset)return;
  if(el.id==='bqty'){e.preventDefault();var gb=document.querySelector('[data-act=buygo]');if(gb)gb.click();return}
  if(el.id==='rnin'){e.preventDefault();var rb=document.querySelector('[data-act=rngo]');if(rb)rb.click();return}
  if(el.id==='svin'){e.preventDefault();var sb=document.querySelector('[data-act=msavego]');if(sb)sb.click();return}
  if(el.id==='svrin'){e.preventDefault();var sb2=document.querySelector('[data-act=svrengo]');if(sb2)sb2.click();return}
  if(el.id==='pks'){e.preventDefault();var fi=document.querySelector('#pkl .pki');var txt=el.value.trim();if(fi)pkChoose(fi.dataset.v);else if(txt)pkChoose(txt);return}
  if((el.id==='nf'||el.id==='scn')&&!el.value.trim()){e.preventDefault();openPick(el);return}
  if(NEXT[el.id]){e.preventDefault();hideSug();var n=NEXT[el.id];if(n.charAt(0)==='@'){var bt=document.querySelector('[data-act="'+n.slice(1)+'"]');if(bt)bt.click()}else{var tg=document.getElementById(n);if(tg){tg.focus();if(tg.select)tg.select()}}return}
  if(!el.dataset.m||!el.dataset.k)return;
  var t=tplById(cur);if(!t)return;
  e.preventDefault();hideSug();
  var m=el.dataset.m,i=+el.dataset.i,rows=t.meals[m],r=rows&&rows[i];if(!r)return;
  if(el.dataset.k==='f'){if(!el.value.trim()){openPick(el);return}r.f=el.value;save();syncUnit(el);var q=el.parentNode.querySelector('input[data-k=g]');q.focus();if(q.select)q.select();return}
  r.g=num(el.value);if(r.f.trim()&&r.g>0)S.lastQty[norm(r.f)]=r.g;if(r.f.trim()){if(r.g>0)delete S.noQty[norm(r.f)];else S.noQty[norm(r.f)]=1}save();
  if(i<rows.length-1){var nx=findRow(m,i+1,'f');if(nx){nx.focus();return}}
  if(!r.f.trim())return;
  rows.push({f:'',g:0});save();OPEN[m]=true;render();
  var nf=findRow(m,rows.length-1,'f');if(nf)openPick(nf)});
document.addEventListener('click',function(e){
  var qe=e.target.closest('.qt.ed');if(qe){var qb=qe.closest('button[data-d]');if(qb){e.stopPropagation();openQtyEdit(qb.dataset.d,qb.dataset.m,qb.dataset.f?norm(qb.dataset.f):extrasOf(qb.dataset.d,qb.dataset.m)[+qb.dataset.j].f,qb.dataset.j!=null?+qb.dataset.j:null);return}}
  var b=e.target.closest('button');if(!b)return;
  if(b.dataset.tab){hideToast();tab=b.dataset.tab;pendingDel=null;render();var vv=document.getElementById('view');vv.classList.remove('enter');window.scrollTo(0,0);if(tab==='log'&&scrollToNextMeal())return;void vv.offsetWidth;vv.classList.add('enter');return}
  var a=b.dataset.act,t=tplById(cur),m=b.dataset.m,i=+b.dataset.i;
  if(DELMSG[a]&&!b.dataset.rmd){var rw=b.closest('.sw');if(rw&&(b.classList.contains('swb')||a==='delrow'||a==='delstock'||a==='delprod')){if(!rw.classList.contains('rm'))rmRow(rw,b);return}}
  var snap=DELMSG[a]?JSON.stringify(S):null;if(a!=='undo'&&!DELMSG[a])hideToast();
  if(a!=='deltpl')pendingDel=null;
  if(a!=='delmeal')pendingMeal=null;
  if(a==='newtpl'){var nt={id:uid(),name:'Giorno '+(S.templates.length+1),meals:{},color:PAL[S.templates.length%PAL.length]};['Colazione','Pranzo','Cena'].forEach(function(k){nt.meals[k]=[]});S.templates.push(nt);cur=nt.id;setTimeout(function(){openRename(nt)},0)}
  else if(a==='duptpl'&&t){var c=JSON.parse(JSON.stringify(t));c.id=uid();c.name=t.name+' (copia)';S.templates.push(c);cur=c.id}
  else if(a==='deltpl'&&t){if(pendingDel!==t.id){pendingDel=t.id;render();return}pendingDel=null;S.templates=S.templates.filter(function(x){return x.id!==t.id});S.week=S.week.map(function(x){return x===t.id?null:x});cur=null}
  else if(a==='addrow'&&t){(t.meals[m]=t.meals[m]||[]).push({f:'',g:0})}
  else if(a==='delrow'&&t){t.meals[m].splice(i,1)}
  else if(a==='buy'){var f=norm(document.getElementById('nf').value),g=num(document.getElementById('ng').value),u=document.getElementById('nu').textContent==='g'?'g':'pz';if(!f)return;if(isGroup(f)){pkMode='gnote';pkOpen('<h2 style="margin-top:0">“'+esc(cap(f))+'” è un gruppo</h2><p class="mut">In dispensa aggiungi un alimento preciso, per esempio una verdura, e poi mettilo nel gruppo toccando il suo nome nell’elenco.</p>');return}S.units[f]=u;if(g>0){S.lastQty[f]=g;S.stock[f]=(S.stock[f]||0)+g;delete S.have[f];delete S.noQty[f]}else if(!((S.stock[f]||0)>0.01)){S.have[f]=1;S.noQty[f]=1}}
  else if(a==='delstock'){delete S.stock[b.dataset.f];delete S.have[b.dataset.f]}
  else if(a==='eat'||a==='skip'||a==='out'){var lst=setMeal(b.dataset.d,m,a==='eat'?'eaten':a==='out'?'out':'skipped');if(lst.length){eatFoods(lst);return}}
  else if(a==='alleat'){var rq=allEat(b.dataset.d);if(rq.length){eatFoods(rq);return}}
  else if(a==='food'){if(toggleFood(b.dataset.d,m,b.dataset.f))return}
  else if(a==='cleannames'){var cn=cleanNames();render();toast(cn?'Nomi uniti: '+cn+(cn===1?' modifica':' modifiche'):'Nessun nome da unire')}
  else if(a==='setopen'){pkMode='set';pkOpen(settingsHtml());return}
  else if(a==='setclose'){pkClose();return}
  else if(a==='autoscr'){S.autoScroll=!autoScrOn();save();b.setAttribute('aria-checked',autoScrOn());return}
  else if(a==='bktog'){var bx=document.getElementById('bkbox');bx.hidden=!bx.hidden;if(!bx.hidden)document.getElementById('bkin').focus();return}
  else if(a==='theme'){var tv=b.dataset.v;if(tv==='auto'){document.documentElement.removeAttribute('data-theme');try{localStorage.removeItem(THEME_KEY)}catch(e){}}else{document.documentElement.setAttribute('data-theme',tv);try{localStorage.setItem(THEME_KEY,tv)}catch(e){}}[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b)});return}
  else if(a==='bkfile'){S.lastBackup=Date.now();save();var bm3=document.getElementById('bkmsg'),dd=iso(new Date());try{var bl=new Blob([JSON.stringify(S)],{type:'application/json'}),u=URL.createObjectURL(bl),an=document.createElement('a');an.href=u;an.download='bite-backup-'+dd+'.json';document.body.appendChild(an);an.click();an.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);bm3.textContent='File di backup creato.'}catch(e){bm3.textContent='Impossibile creare il file: usa “Copia i miei dati”.'}return}
  else if(a==='delall'){if(!pendingDelAll){pendingDelAll=true;b.querySelector('.stl').textContent='Tocca ancora per confermare';b.querySelector('.sts').textContent='Cancella tutto adesso';return}pendingDelAll=false;try{localStorage.removeItem(KEY)}catch(e){}location.reload();return}
  else if(a==='bkshow'){S.lastBackup=Date.now();save();var txt=JSON.stringify(S),o=document.getElementById('bkout'),bm=document.getElementById('bkmsg');o.style.display='block';o.value=txt;o.focus();o.select();bm.textContent='Dati pronti: copiali dalla casella.';try{navigator.clipboard.writeText(txt).then(function(){bm.textContent='Dati copiati negli appunti.'},function(){})}catch(e){}return}
  else if(a==='bkimp'){var bm2=document.getElementById('bkmsg'),np;try{np=JSON.parse(document.getElementById('bkin').value.trim())}catch(e){np=null}
    if(!np||!Array.isArray(np.templates)){bm2.textContent='Dati non validi: incolla il testo copiato con “Mostra e copia i miei dati”.';return}
    if(!pendingImp){pendingImp=true;b.textContent='Conferma: sostituisce i dati attuali';bm2.textContent='Premi di nuovo per confermare.';return}
    pendingImp=false;if(!np.log)np.log={};if(!np.products)np.products={};if(!np.stock)np.stock={};if(!np.units)np.units={};if(!np.have)np.have={};if(!np.noQty)np.noQty={};if(!np.groups)np.groups={};if(!np.lastPick)np.lastPick={};if(!Array.isArray(np.week))np.week=[null,null,null,null,null,null,null];np.horizon=np.horizon||7;np.stockDate=np.stockDate||iso(new Date());S=np;save();cur=null;tab='home';pkClose()}
  else if(a==='delprod'){delete S.products[b.dataset.code]}
  else if(a==='addmeal'&&t){var nmv=(m||document.getElementById('newmeal').value||'').trim();if(!nmv)return;nmv=nmv.charAt(0).toUpperCase()+nmv.slice(1);if(Object.keys(t.meals).some(function(k){return k.toLowerCase()===nmv.toLowerCase()}))return;addMealAt(t,nmv);OPEN[nmv]=true}
  else if(a==='delmeal'&&t){var key=t.id+'|'+m;if((t.meals[m]||[]).length&&pendingMeal!==key&&!FORCE&&!b.classList.contains('swb')){pendingMeal=key;render();return}pendingMeal=null;delete t.meals[m]}
  else if(a==='rowunit'&&t){var rr=t.meals[m][i],ff=norm(rr.f);if(!ff||isGroup(ff))return;S.units[ff]=unitOf(ff)==='g'?'pz':'g';save();document.querySelectorAll('#view .un[data-m]').forEach(function(bt){var q=t.meals[bt.dataset.m][+bt.dataset.i];if(q)bt.textContent=ulab(unitOf(q.f))});return}
  else if(a==='uswitch'){b.textContent=b.textContent==='g'?ulab('pz'):'g';return}
  else if(a==='mup'&&t){moveMeal(t,m,-1)}
  else if(a==='mdown'&&t){moveMeal(t,m,1)}
  else if(a==='tcolor'&&t){t.color=b.dataset.c}
  else if(a==='pmode'){S.planMode=b.dataset.v}
  else if(a==='pmonth'){calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+(+b.dataset.v),1,12);render();return}
  else if(a==='pickday'){openTplPick({k:'day',i:+b.dataset.i});return}
  else if(a==='pickdate'){openTplPick({k:'date',d:b.dataset.d});return}
  else if(a==='pkclose'){pkClose();return}
  else if(a==='homeeat'||a==='homeskip'||a==='homeout'){var hk=b.dataset.d,hl=[];Object.keys(mealFoods(hk,m)).forEach(function(f){if(foodState((S.log[hk]||{})[m],f)!=='')return;if(a==='homeeat')hl.push([hk,m,f]);else setFood(hk,m,f,a==='homeout'?'out':'off')});if(hl.length){eatFoods(hl);return}}
  else if(a==='impcopy'){var ip=document.getElementById('impprompt');ip.value=IMPPROMPT;ip.select();try{navigator.clipboard.writeText(IMPPROMPT).then(function(){document.getElementById('impmsg').textContent='Istruzioni copiate negli appunti.'},function(){})}catch(e){}return}
  else if(a==='impgo'){var im=document.getElementById('impin'),res=importDiet(im.value),imm=document.getElementById('impmsg');if(!res){imm.textContent='Non trovo nessun alimento: controlla che il testo abbia il formato richiesto.';return}
    OPEN.imp=false;save();render();pkMode='impok';pkOpen('<h2 style="margin-top:0">Dieta importata</h2><p class="mut" style="margin-top:0">Creati '+res.days+(res.days===1?' giorno':' giorni')+(res.saved?' e '+res.saved+(res.saved===1?' pasto salvato':' pasti salvati'):'')+(res.week?'. Assegnati '+res.week+(res.week===1?' giorno':' giorni')+' della settimana.':'.')+' Controlla i template qui sotto e correggi quello che serve.</p><div class="row">'+(quizCount()?'<button class="btn" data-act="quizs">Scegli le alternative</button><button class="btn s" data-act="pkclose">Più tardi</button>':'<button class="btn" data-act="pkclose">Ok</button>')+'</div>');return}
  else if(a==='buygo'){var bf=b.dataset.f,bs=document.getElementById('bmem'),bq=num(document.getElementById('bqty').value);if(bs)bf=bs.value;if(!bf)return;if(bq>0){S.stock[bf]=(S.stock[bf]||0)+bq;S.lastQty[bf]=bq;delete S.have[bf];delete S.noQty[bf]}else if(!((S.stock[bf]||0)>0.01)){S.have[bf]=1;S.noQty[bf]=1}pkClose()}
  else if(a==='msave'&&t){openSaveMeal(t,m);return}
  else if(a==='msavego'&&t){var svn=(document.getElementById('svin').value||'').trim();if(!svn)return;svn=cap1(svn);if(findSaved(svn)){document.getElementById('svmsg').textContent='Esiste già un pasto salvato con questo nome.';return}if(!(m in t.meals))return;S.saved[svn]=t.meals[m];S.savedSlot[svn]=m;t.link=t.link||{};t.link[m]=svn;OPEN[m]=true;pkClose()}
  else if(a==='mdetach'&&t){t.meals[m]=JSON.parse(JSON.stringify(t.meals[m]));if(t.link)delete t.link[m];OPEN[m]=true}
  else if(a==='usesaved'){openUseSaved();return}
  else if(a==='usego'&&t){var ugn=b.dataset.n;if(S.saved[ugn])applySaved(t,ugn,S.savedSlot[ugn]||'Pasto');pkClose()}
  else if(a==='svopen'){openSaved(b.dataset.n);return}
  else if(a==='svren'){var rn0=b.dataset.n;pkMode='svr';pkOpen('<h2 style="margin-top:0">Rinomina pasto</h2><input id="svrin" class="f" style="width:100%" value="'+esc(rn0)+'" aria-label="Nome del pasto" autocomplete="off" enterkeyhint="done"><div class="row"><button class="btn" data-act="svrengo" data-n="'+esc(rn0)+'">Salva</button></div><p class="mut" id="svrmsg" style="margin:0"></p>');var ri0=document.getElementById('svrin');if(ri0){ri0.focus();ri0.select()}return}
  else if(a==='svrengo'){var on=b.dataset.n,nn=cap1((document.getElementById('svrin').value||'').trim());if(!nn)return;var ex2=findSaved(nn);if(ex2&&ex2!==on){document.getElementById('svrmsg').textContent='Esiste già un pasto con questo nome.';return}if(nn!==on&&S.saved[on]){S.saved[nn]=S.saved[on];delete S.saved[on];S.savedSlot[nn]=S.savedSlot[on];delete S.savedSlot[on];S.templates.forEach(function(x){if(x.link)Object.keys(x.link).forEach(function(k){if(x.link[k]===on)x.link[k]=nn})})}pkClose()}
  else if(a==='svdelgo'||a==='svdel'){var dn1=b.dataset.n;S.templates.forEach(function(x){if(x.link)Object.keys(x.link).forEach(function(k){if(x.link[k]===dn1){x.meals[k]=JSON.parse(JSON.stringify(x.meals[k]));delete x.link[k]}})});delete S.saved[dn1];delete S.savedSlot[dn1];pkClose()}
  else if(a==='mmenu'&&t){var mc=b.parentNode,op=mc.classList.toggle('open');b.setAttribute('aria-expanded',String(op));return}
  else if(a==='mpclose'){closeMPop();return}
  else if(a==='mpup'&&t){closeMPop();moveMeal(t,m,-1)}
  else if(a==='mpdown'&&t){closeMPop();moveMeal(t,m,1)}
  else if(a==='mpsave'&&t){closeMPop();openSaveMeal(t,m);return}
  else if(a==='mpdetach'&&t){closeMPop();t.meals[m]=JSON.parse(JSON.stringify(t.meals[m]));if(t.link)delete t.link[m];OPEN[m]=true}
  else if(a==='mpdel'&&t){closeMPop();if(!(t.meals[m]||[]).length){delete t.meals[m]}else{pkMode='mdc';pkOpen('<h2 style="margin-top:0">Rimuovere “'+esc(m)+'”?</h2><p class="mut">Gli alimenti di questo pasto verranno tolti dal template '+esc(t.name)+'.</p><div class="row"><button class="btn danger" data-act="mdelgo" data-m="'+esc(m)+'">Rimuovi</button></div>');return}}
  else if(a==='mdelgo'&&t){delete t.meals[m];pkClose()}
  else if(a==='tswitch'){openTplSwitch();return}
  else if(a==='tmenu'){openTplMenu();return}
  else if(a==='rngo'){var rn=document.getElementById('rnin');if(t)t.name=(rn.value||'').trim()||'Senza nome';pkClose()}
  else if(a==='delgo'&&t){pkClose();S.templates=S.templates.filter(function(x){return x.id!==t.id});S.week=S.week.map(function(x){return x===t.id?null:x});Object.keys(S.cal).forEach(function(k){if(S.cal[k]===t.id)delete S.cal[k]});cur=null}
  else if(a==='allout'){allOut(b.dataset.d)}
  else if(a==='aheadm'||a==='aheadp'){S.logAhead=Math.max(1,Math.min(60,aheadN()+(a==='aheadp'?1:-1)));save();render();return}
  else if(a==='hzm'||a==='hzp'){S.horizon=Math.max(1,Math.min(60,(S.horizon||7)+(a==='hzp'?1:-1)));save();render();return}
  else if(a==='mtime'){var tc=(S.log[b.dataset.d]||{})[m];pkMode='mtime';pkOpen('<h2 style="margin-top:0">Ora del pasto</h2><p class="mut" style="margin-top:0">'+esc(m)+'</p><input id="mtin" type="time" class="f" style="width:100%" value="'+((tc&&tc.time)||nowHM())+'" aria-label="Ora"><div class="row"><button class="btn" data-act="mtimego" data-d="'+b.dataset.d+'" data-m="'+esc(m)+'">Salva</button></div>');return}
  else if(a==='xadd'){openXAdd(b.dataset.d,m);return}
  else if(a==='dqgo'){if(!DQ)return;var dv=document.getElementById('dqin').value.trim(),dn=num(dv),ds=DQ;pkClose();DQ=null;if(dv==='')return;if(ds.j!=null)setExtraQty(ds.k,ds.m,ds.j,dn);else setMealQty(ds.k,ds.m,ds.f,dn)}
  else if(a==='dqrst'){if(!DQ)return;var dr=DQ;pkClose();DQ=null;setMealQty(dr.k,dr.m,dr.f,null)}
  else if(a==='xtog'){toggleExtra(b.dataset.d,m,+b.dataset.j)}
  else if(a==='xdel'){delExtra(b.dataset.d,m,+b.dataset.j)}
  else if(a==='mtimego'){var te=(S.log[b.dataset.d]||{})[m],tv=document.getElementById('mtin').value;if(te){if(/^\d\d:\d\d$/.test(tv))te.time=tv;else delete te.time}pkClose()}
  else if(a==='grp'){openGroup(b.dataset.g);return}
  else if(a==='newgrp'){openNewGroup();return}
  else if(a==='gunit'){gUnitSel=b.dataset.v;document.querySelectorAll('#pick [data-act=gunit]').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.v===gUnitSel))});return}
  else if(a==='grpcreate'){var gname=norm(document.getElementById('gnin').value),gm=document.getElementById('gnmsg');if(!gname)return;
    if(isGroup(gname)){gm.textContent='Esiste già un gruppo con questo nome.';return}
    if(has(S.stock,gname)||has(S.have,gname)){gm.textContent='In dispensa c’è già un alimento con questo nome: scegli un altro nome.';return}
    S.groups[gname]={unit:gUnitSel,members:[]};save();render();openGroup(gname);return}
  else if(a==='grpadd'){openGroupAdd(b.dataset.g);return}
  else if(a==='grpdel'){var G1=S.groups[b.dataset.g];if(G1)G1.members=G1.members.filter(function(x){return x!==b.dataset.m});save();render();openGroup(b.dataset.g);return}
  else if(a==='grpdelete'){pkMode='gdc';pkOpen('<h2 style="margin-top:0">Eliminare il gruppo “'+esc(b.dataset.g)+'”?</h2><p class="mut">Gli alimenti restano in dispensa. Nella dieta il gruppo diventa un alimento normale.</p><div class="row"><button class="btn danger" data-act="grpdelgo" data-g="'+esc(b.dataset.g)+'">Elimina</button></div>');return}
  else if(a==='grpdelgo'){delete S.groups[b.dataset.g];pkClose()}
  else if(a==='fgrp'){openFoodGroup(b.dataset.f);return}
  else if(a==='eatgo'){var p0=EQ[0];if(!p0){pkMode='';pkClose();return}var src={},mx=null,mv=0;document.querySelectorAll('#pick [data-em]').forEach(function(inp){var v=num(inp.value);if(v>0){src[inp.dataset.em]=v;if(v>mv){mv=v;mx=inp.dataset.em}}});EQ.shift();pkMode='';pkClose();setFood(p0[0],p0[1],p0[2],'eaten',src);if(mx)S.lastPick[p0[2]]=mx;save();render();nextEat();return}
  else if(a==='openscan'){openScan();return}
  else if(a==='undo'){if(UNDO){S=JSON.parse(UNDO);UNDO=null;relink();save();hideToast();render()}return}
  else if(a==='altaddgo'){var rt=t&&t.meals[m]&&t.meals[m][i];if(rt){var ps=[];[0,1,2].forEach(function(n){var nf=norm(document.getElementById('aaf'+n).value),ng=num(document.getElementById('aag'+n).value);if(nf)ps.push({f:nf,g:ng})});if(!ps.length){document.getElementById('aamsg').textContent='Scrivi almeno un alimento.';return}if(!rt.alt)rt.alt={opts:[[{f:rt.f,g:rt.g}]],sel:0};rt.alt.opts.push(ps);pkClose();save();render();openAlt(m,i);return}}
  else if(a==='qtyopen'){openQty();return}
  else if(a==='qtygo'){var qsc=document.getElementById('qsc').value,qfo=document.getElementById('qfo').value,qpc=parseFloat(document.getElementById('qpc').value.replace(',','.')),qmm=document.getElementById('qmsg');if(!qpc||isNaN(qpc)){qmm.textContent='Scrivi di quanto cambiare, per esempio +10 o -5.';return}if(qpc<=-100){qmm.textContent='Con -100 o meno non resterebbe niente.';return}var qn=qtyPct(qsc,qfo,qpc);save();render();qmm.textContent=qn?'Aggiornate '+qn+' quantità.':'Nessuna quantità da cambiare.';return}
  else if(a==='qtyfood'){var qf2=document.getElementById('qf2').value;if(qf2)openQtyFood(qf2);return}
  else if(a==='qtyall'){var qall=num(document.getElementById('qall').value);if(qall>0){QO.forEach(function(o){o.p.g=qall;if(o.r.alt)syncAlt(o.r)});save();render();openQtyFood(QF)}return}
  else if(a==='vegall'){var vn=0;uniqRows(null).forEach(function(r){if(addVegAlts(r))vn++});toast(vn?'Verdure aggiunte a '+vn+(vn===1?' riga':' righe'):'Nessuna riga di verdure da aggiornare')}
  else if(a==='panadd'){var pn=document.getElementById('pannew').value.trim();if(!pn){toast('Scrivi un nome per la dispensa');return}ensurePans();S.pans.push({name:pn,stock:{},have:{}});switchPan(S.pans.length-1)}
  else if(a==='panset'){ensurePans();switchPan(+b.dataset.i)}
  else if(a==='pandel'){ensurePans();if(S.pan>0){var di=S.pan;switchPan(0);S.pans.splice(di,1)}}
  else if(a==='swap'){var d1=b.dataset.d;if(d1){doSwap(d1,m,i);save();render();return}var q0=t&&t.meals[m]&&t.meals[m][i];if(q0&&q0.alt){q0.alt.sel=((q0.alt.sel||0)+1)%q0.alt.opts.length;q0.alt.q=1;syncAlt(q0)}}
  else if(a==='swapall'){var k1=b.dataset.d,m1=b.dataset.m,i1=+b.dataset.i,o1=+b.dataset.o,t1=tplForDate(parse(k1)),r1=t1&&t1.meals[m1]&&t1.meals[m1][i1];if(r1&&r1.alt){r1.alt.sel=o1;r1.alt.q=1;syncAlt(r1);var e1=(S.log[k1]||{})[m1];if(e1&&e1.sub)delete e1.sub[i1]}}
  else if(a==='altopen'){openAlt(m,i,b.dataset.d);return}
  else if(a==='quiz'){openQuiz();return}
  else if(a==='quizs'){openQS();return}
  else if(a==='qsnext'&&QS){QS.n++;if(QS.n<QS.cats.length){qsShow();return}qsApply();pkClose()}
  else if(a==='closescan'){closeScan();return}
  else if(a==='mancode'){var mc=document.getElementById('mancode').value.replace(/\s/g,'');if(mc.length<4){document.getElementById('scmsg').textContent='Scrivi almeno 4 cifre del codice.';return}gotCode(mc);return}
  else if(a==='addscan'||a==='addnext'){if(!addScan(b.dataset.code))return;if(a==='addnext'){openScan();return}closeScan();return}
  else return;
  save();render();
  if(snap){UNDO=snap;toast(DELMSG[a],true)}else if(TOASTMSG[a])toast(TOASTMSG[a])});
document.addEventListener('change',function(e){
  var el=e.target,t=tplById(cur);
  if(el.dataset.qo!==undefined){var qo=QO[+el.dataset.qo];if(qo){qo.p.g=num(el.value);if(qo.r.alt)syncAlt(qo.r);save();render()}return}
  if(el.id==='nf'||el.id==='scn'){afterFood(el);return}
  if(el.id==='sel'){cur=el.value;pendingDel=null;render();return}
  if(el.id==='hz'){var hv=parseInt(el.value,10);S.horizon=hv>0?Math.min(60,hv):(S.horizon||7);save();render();return}
  if(el.dataset.wk!==undefined){S.week[+el.dataset.wk]=el.value||null;save();return}
  if(el.dataset.stock!==undefined){var sf=el.dataset.stock,sv=num(el.value);if(sv>0){S.stock[sf]=sv;delete S.have[sf]}else if(el.value.trim()===''){delete S.stock[sf];S.have[sf]=1}else{S.stock[sf]=0;delete S.have[sf]}save();return}
  if(!t)return;
  if(el.dataset.k==='name'){t.name=el.value||'Senza nome';save();render();return}
  if(el.dataset.m){var r=t.meals[el.dataset.m][+el.dataset.i];if(!r)return;if(el.dataset.k==='f'){r.f=el.value;syncUnit(el)}else{r.g=num(el.value);if(r.f.trim()&&r.g>0)S.lastQty[norm(r.f)]=r.g;if(r.f.trim()){if(r.g>0)delete S.noQty[norm(r.f)];else S.noQty[norm(r.f)]=1}}save()}});
(function(){var lt=0;document.addEventListener('touchend',function(e){var n=Date.now();if(n-lt<350){var t=e.target&&e.target.closest&&e.target.closest('button,summary,[data-act]');var ed=e.target&&e.target.closest&&e.target.closest('input,textarea,select,label');if(!ed){e.preventDefault();if(t)t.click()}}lt=n},{passive:false});['gesturestart','gesturechange','gestureend'].forEach(function(g){document.addEventListener(g,function(e){e.preventDefault()},{passive:false})})})();
document.addEventListener('toggle',function(e){var d=e.target;if(d&&d.dataset&&d.dataset.open!==undefined)OPEN[d.dataset.open]=d.open},true);
render();
(function(){var sv=null;try{sv=localStorage.getItem(THEME_KEY)}catch(e){}
  if(sv==='dark'||sv==='light')document.documentElement.setAttribute('data-theme',sv);
})();

