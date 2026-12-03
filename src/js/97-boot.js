try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
if(!S||!S.templates){S={templates:[],week:[null,null,null,null,null,null,null],stock:{},stockDate:iso(new Date()),horizon:7}}
if(!S.log)S.log={};(function(){var lim=iso(addDays(parse(iso(new Date())),-7));for(var lk in S.log)if(lk<lim)delete S.log[lk]})();
if(!S.products)S.products={};
if(!S.units)S.units={};if(!S.lastQty)S.lastQty={};if(!S.cal)S.cal={};if(!S.planMode)S.planMode='week';if(!S.have)S.have={};if(!S.noQty)S.noQty={};if(!S.groups)S.groups={};if(!S.lastPick)S.lastPick={};var gUnitSel='g';
S.templates.forEach(function(t,i){if(!t.color)t.color=PAL[i%PAL.length];Object.keys(t.meals).forEach(function(m){t.meals[m].forEach(function(r){var k=String(r.f||'').trim().toLowerCase();if(k&&r.g>0&&!S.lastQty[k])S.lastQty[k]=r.g})})});
relink();
for(var lk in S.log){for(var lm in S.log[lk]){var le=S.log[lk][lm];if(!le.items)le.items={};(le.extra||[]).forEach(function(x){if(!x.st)x.st=x.out?'out':'eaten';delete x.out});if(!le.out)le.out={};if(!le.src)le.src={};if(!le.off){le.off={};if(le.s==='skipped'){var lf=mealFoods(lk,lm);for(var lx in lf)le.off[lx]=1}}}}
