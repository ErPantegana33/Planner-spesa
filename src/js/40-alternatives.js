function altEdRow(r,e,i){var n=r.alt.opts.length,s=r.alt.sel||0,at='data-m="'+e+'" data-i="'+i+'"';
  return swr('<div class="row"><button class="altb" type="button" data-act="altopen" '+at+'><span class="nm">'+altLab(r.alt.opts[s])+'</span>'+(n>1?'<span class="altn">⇄ '+(s+1)+'/'+n+'</span>':'')+'</button><button class="btn x dx" data-act="delrow" '+at+' aria-label="Rimuovi">×</button></div>','data-act="delrow" '+at,false,n>1?'data-act="swap" '+at:'')}
function frBtn(k,m,f,q,c){var fs=foodState(c,f),ic=fs==='eaten'?ICO_OK:fs==='out'?ICO_OUT:fs==='off'?ICO_NO:'<span class="ck"></span>';
  return '<button class="fr" data-act="food" data-d="'+k+'" data-m="'+esc(m)+'" data-f="'+esc(f)+'" aria-pressed="'+(fs==='eaten')+'" data-off="'+(fs==='off')+'" data-out="'+(fs==='out')+'">'+ic+'<span class="nm">'+esc(f)+(isGroup(f)?'<span class="tag">gruppo</span>':'')+'</span><span class="qt ed'+((c&&c.qty&&has(c.qty,f))?' mod':'')+'">'+dq(f,q)+'</span></button>'}
function dayRows(k,m,c,foods){var seen={},h='';
  resRows(k,m).forEach(function(x){
    if(x.r.alt&&x.r.alt.opts.length>1){var n=x.r.alt.opts.length,at='data-d="'+k+'" data-m="'+esc(m)+'" data-i="'+x.i+'"';
      h+='<div class="sw altd"><div class="swl"><button class="swp" type="button" data-act="swap" '+at+' aria-label="Cambia alternativa">'+SWAPIC+'</button></div><div class="swc">'+x.parts.map(function(p){var f=norm(p.f);if(!f)return '';seen[f]=1;return frBtn(k,m,f,p.g,c)}).join('')+'<button class="altc" type="button" data-act="altopen" '+at+' aria-label="Alternativa '+(x.sel+1)+' di '+n+'"><span class="dots">'+Array.apply(null,Array(n)).map(function(_,q){return '<i'+(q===x.sel?' class="on"':'')+'></i>'}).join('')+'</span>'+(x.ov!=null?'<span class="altx">solo questo giorno</span>':'')+'</button></div></div>'}
    else x.parts.forEach(function(p){var f=norm(p.f);if(!f||seen[f])return;seen[f]=1;h+=frBtn(k,m,f,foods[f],c)})});
  return h}
function doSwap(k,m,i,to){var t=tplForDate(parse(k)),r=t&&t.meals[m]&&t.meals[m][i];if(!r||!r.alt||r.alt.opts.length<2)return;
  var x=resRows(k,m)[i],n=r.alt.opts.length,nx=to==null?(x.sel+1)%n:to,e0=(S.log[k]||{})[m];if(nx===x.sel)return;
  x.parts.forEach(function(p){var f=norm(p.f);if(e0&&foodState(e0,f))setFood(k,m,f,'')});
  var L=S.log[k]=S.log[k]||{},e=L[m]=L[m]||{items:{},off:{},out:{},src:{}};if(!e.sub)e.sub={};
  if(nx===(r.alt.sel||0))delete e.sub[i];else e.sub[i]=nx;
  save();if(nx!==(r.alt.sel||0))toastAct('Solo questo pasto','Applica a tutti i pasti','data-act="swapall" data-d="'+k+'" data-m="'+esc(m)+'" data-i="'+i+'" data-o="'+nx+'"')}
var VEGS=DATA_FOODS.vegs;
var VEGX=new RegExp(DATA_FOODS.vegPattern);
var SINGPL=DATA_FOODS.singularToPlural;
function addVegAlts(r){var p0=r.alt?r.alt.opts[0][0]:{f:r.f,g:r.g};if(!p0||!isVeg(p0.f)||!(p0.g>0))return 0;
  var have={};(r.alt?r.alt.opts:[[{f:r.f}]]).forEach(function(o){o.forEach(function(p){have[norm(p.f)]=1})});
  var add=[];VEGS.forEach(function(v){if(have[v])return;if(v==='cipolla'&&p0.g>15)return;add.push([{f:v,g:p0.g}])});
  if(!add.length)return 0;if(!r.alt)r.alt={opts:[[{f:r.f,g:r.g}]],sel:0};add.forEach(function(o){r.alt.opts.push(o)});return add.length}
function foodOpts(sel){return allFoods().slice().sort().map(function(f){return '<option value="'+esc(f)+'"'+(f===sel?' selected':'')+'>'+esc(f)+'</option>'}).join('')}
function openQty(){pkMode='qty';
  pkOpen('<h2 style="margin-top:0">Aggiorna grammature</h2><p class="mut" style="margin-top:0">Cambia le quantità della dieta senza rifarla.</p><h3 style="margin:14px 0 4px">In percentuale</h3><label>Dove</label><select id="qsc" class="f" style="width:100%"><option value="">Tutti i giorni</option>'+S.templates.map(function(t){return '<option value="'+esc(t.id)+'">'+esc(t.name)+'</option>'}).join('')+'</select><label>Alimento</label><select id="qfo" class="f" style="width:100%"><option value="">Tutti gli alimenti</option>'+foodOpts('')+'</select><label>Variazione in %</label><div class="row"><input id="qpc" class="g" style="width:96px" type="text" inputmode="text" placeholder="+10 o -5" aria-label="Variazione in percentuale" autocomplete="off"><button class="btn" data-act="qtygo">Applica</button></div><p class="mut" id="qmsg" style="margin:0"></p><h3 style="margin:18px 0 4px">Per alimento</h3><div class="row"><select id="qf2" class="f" style="flex:1;min-width:0">'+foodOpts('')+'</select><button class="btn s" data-act="qtyfood">Mostra</button></div>')}
function openQtyFood(food){pkMode='qtyf';QF=food;QO=[];var seen=[],h='';
  S.templates.forEach(function(t){Object.keys(t.meals).forEach(function(m){t.meals[m].forEach(function(r){if(seen.indexOf(r)>=0)return;seen.push(r);eachPart(r,function(p){if(norm(p.f)===food)QO.push({p:p,r:r,lab:t.name+' · '+m+(r.alt&&r.alt.opts[0].indexOf(p)<0?' (alternativa)':'')})})})})});
  QO.forEach(function(o,i){h+='<div class="row"><span style="flex:1;min-width:0">'+esc(o.lab)+'</span><input class="g" type="text" inputmode="decimal" data-qo="'+i+'" value="'+(o.p.g||'')+'" placeholder="-" aria-label="Quantità"><span class="mut ul">'+ulab(unitOf(food))+'</span></div>'});
  pkOpen('<h2 style="margin-top:0">'+esc(cap(food))+'</h2>'+(QO.length?'<div class="row"><span class="mut">Imposta tutte a</span><input id="qall" class="g" type="text" inputmode="decimal" placeholder="-" aria-label="Quantità per tutte"><button class="btn s" data-act="qtyall">Applica</button></div><div class="pkl">'+h+'</div>':'<p class="mut">Questo alimento non è nella dieta.</p>'))}
function toolsBox(){return ''}
function openAltAdd(m,i){pkMode='altadd';var at='data-m="'+esc(m)+'" data-i="'+i+'"',row=function(n){return '<div class="row"><input class="f" style="flex:1;min-width:0" id="aaf'+n+'" placeholder="'+(n?'Insieme a… (facoltativo)':'Alimento')+'" aria-label="Alimento" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false"><input class="g" id="aag'+n+'" type="text" inputmode="decimal" placeholder="-" aria-label="Quantità" autocomplete="off"></div>'};
  pkOpen('<h2 style="margin-top:0">Nuova alternativa</h2><p class="mut" style="margin-top:0">Scrivi con cosa puoi sostituire questo alimento e quanto. Se servono più alimenti insieme, usa anche le altre righe.</p>'+row(0)+row(1)+row(2)+'<div class="row"><button class="btn" data-act="altaddgo" '+at+'>Aggiungi alternativa</button></div><p class="mut" id="aamsg" style="margin:0"></p>');var e0=document.getElementById('aaf0');if(e0)e0.focus()}
function openAlt(m,i,d){var t=d?tplForDate(parse(d)):tplById(cur),r=t&&t.meals[m]&&t.meals[m][i];if(!r)return;if(!r.alt&&d)return;
  var x=r.alt?(d?resRows(d,m)[i].sel:(r.alt.sel||0)):-1,ds=d?' data-d="'+d+'"':'',at='data-m="'+esc(m)+'" data-i="'+i+'"'+ds,n=r.alt?r.alt.opts.length:0;
  var h='<h2 style="margin-top:0">Alternative</h2><p class="mut" style="margin-top:0">'+(d?'La scelta vale solo per questo pasto, in questo giorno.':r.alt?'Scegli quale usare di solito. Nel diario puoi cambiarla giorno per giorno.':'Questo alimento non ha ancora alternative.')+'</p><div class="pkl">';
  if(r.alt)r.alt.opts.forEach(function(o,j){h+='<div class="pki" data-a="altsel" data-o="'+j+'" '+at+'><span>'+altLab(o)+'</span><span class="mut" style="margin-left:auto">'+(j===x?'scelta':optStock(o)?'in dispensa':'')+'</span>'+(!d&&n>1?'<span class="pkx" data-a="altrm" data-o="'+j+'" '+at+' role="button" aria-label="Togli questa alternativa">×</span>':'')+'</div>'});
  if(!d){h+='<div class="pki new" data-a="altnew" '+at+'>+ Aggiungi alternativa</div>';if(isVeg(r.alt?r.alt.opts[0][0].f:r.f))h+='<div class="pki new" data-a="altveg" '+at+'>+ Tutte le verdure, stessa quantità</div>';}
  pkMode='alt';pkOpen(h+'</div>')}
