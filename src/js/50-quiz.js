function quizGroups(){var seen=[],gs={};
  function visit(rows){(rows||[]).forEach(function(r){if(!r||!r.alt||r.alt.opts.length<2||r.alt.q||seen.indexOf(r)>=0)return;seen.push(r);var sg=JSON.stringify(r.alt.opts);(gs[sg]=gs[sg]||{opts:r.alt.opts,rows:[]}).rows.push(r)})}
  S.templates.forEach(function(t){Object.keys(t.meals).forEach(function(m){visit(t.meals[m])})});Object.keys(S.saved||{}).forEach(function(n){visit(S.saved[n])});
  return Object.keys(gs).map(function(k){return gs[k]})}
var QS=null,QSCATS=DATA_QUIZ.categories.map(function(c){return [c.name,new RegExp(c.pattern)]});
function pendRows(){var seen=[];function visit(rows){(rows||[]).forEach(function(r){if(r&&r.alt&&r.alt.opts.length>1&&!r.alt.q&&seen.indexOf(r)<0)seen.push(r)})}
  S.templates.forEach(function(t){Object.keys(t.meals).forEach(function(m){visit(t.meals[m])})});Object.keys(S.saved||{}).forEach(function(n){visit(S.saved[n])});return seen}
function qsCat(f){for(var i=0;i<QSCATS.length;i++)if(QSCATS[i][1].test(f))return i;return QSCATS.length}
function qsBuild(){var cnt={},rows=pendRows();rows.forEach(function(r){r.alt.opts.forEach(function(o){o.forEach(function(p){var f=norm(p.f);if(f&&!/^(verdur[ae]|contorno di verdur)/.test(f))cnt[f]=(cnt[f]||0)+1})})});
  var cats=QSCATS.map(function(c){return {name:c[0],foods:[]}});cats.push({name:'Altro',foods:[]});
  Object.keys(cnt).forEach(function(f){cats[qsCat(f)].foods.push(f)});
  cats.forEach(function(c){c.foods.sort(function(a,b){return cnt[b]-cnt[a]||a.localeCompare(b)});c.foods=c.foods.slice(0,c.name==='Verdure'?30:16)});
  return cats.filter(function(c){return c.foods.length>1}).slice(0,10)}
function openQS(){var c=qsBuild();if(!c.length)return;QS={cats:c,n:0,liked:[]};qsShow()}
function qsBadges(){var c=QS.cats[QS.n];[].forEach.call(document.querySelectorAll('#pick .qsi'),function(el){var f=el.dataset.f,i=QS.liked.indexOf(f),r=0;QS.liked.forEach(function(x){if(c.foods.indexOf(x)>=0&&QS.liked.indexOf(x)<=i)r++});el.classList.toggle('on',i>=0);el.querySelector('.qsb').textContent=i>=0?r:''})}
function qsShow(){var c=QS.cats[QS.n],last=QS.n===QS.cats.length-1;
  var h='<h2 style="margin-top:0">'+esc(c.name)+' <span class="mut">('+(QS.n+1)+' di '+QS.cats.length+')</span></h2><p class="mut" style="margin-top:0">Tocca quelli che preferisci mangiare, nell’ordine che vuoi. Nella dieta uso questi dove posso, poi potrai cambiare a mano.</p><div class="pkl">';
  c.foods.forEach(function(f){h+='<div class="pki qsi" data-a="qsf" data-f="'+esc(f)+'"><span>'+esc(f)+'</span><span class="qsb"></span></div>'});
  h+='</div><div class="row"><button class="btn" data-act="qsnext">'+(last?'Applica alla dieta':'Avanti')+'</button></div>';pkMode='qs';pkOpen(h);qsBadges()}
function qsApply(){var rk={};QS.liked.forEach(function(f,i){rk[f]=i});var n=0;
  pendRows().forEach(function(r){var best=-1,bk=null;
    r.alt.opts.forEach(function(o,j){var l=0,sr=0;o.forEach(function(p){var f=norm(p.f);if(rk[f]!==undefined){l++;sr+=rk[f]}});var k=[-(l/o.length),l?sr/l:1e9,-optStock(o),j];
      if(!bk||k[0]<bk[0]||(k[0]===bk[0]&&(k[1]<bk[1]||(k[1]===bk[1]&&(k[2]<bk[2]||(k[2]===bk[2]&&k[3]<bk[3]))))))
        {bk=k;best=j}});
    r.alt.sel=best;r.alt.q=1;syncAlt(r);n++});QS=null;return n}
function quizCount(){return quizGroups().length}
var QZ=null;
function openQuiz(){QZ=quizGroups();if(!QZ.length){QZ=null;return}QZ.n=0;quizShow()}
function quizShow(){if(!QZ||QZ.n>=QZ.length){QZ=null;pkClose();save();render();return}
  var g=QZ[QZ.n],ord=g.opts.map(function(o,j){return j}).sort(function(a,b){return (optStock(g.opts[b])-optStock(g.opts[a]))||(a-b)});
  var h='<h2 style="margin-top:0">Alternative ('+(QZ.n+1)+' di '+QZ.length+')</h2><p class="mut" style="margin-top:0">Quale usi di solito? Potrai cambiarla scorrendo il pasto da sinistra verso destra.</p><div class="pkl">';
  ord.forEach(function(j){h+='<div class="pki" data-a="qzpick" data-o="'+j+'"><span>'+altLab(g.opts[j])+'</span>'+(optStock(g.opts[j])?'<span class="mut">in dispensa</span>':'')+'</div>'});
  h+='<div class="pki" data-a="qzskip"><span class="mut">Decido dopo</span></div>'+(QZ.length>3?'<div class="pki" data-a="qzstop"><span class="mut">Fermati per ora</span></div>':'')+'</div>';pkMode='quiz';pkOpen(h)}
function quizBox(){var n=quizCount();return n?'<div class="card qzb"><div class="row"><span style="flex:1;min-width:0">'+(n===1?'Hai 1 scelta da fare':'Hai '+n+' scelte da fare')+' tra le alternative della dieta.</span><button class="btn s" data-act="quizs">Scegli</button></div><p class="mut" style="margin:6px 0 0;font-size:13px">Poche domande sugli alimenti che preferisci, oppure <button class="fname" data-act="quiz">una scelta alla volta</button>.</p></div>':''}
