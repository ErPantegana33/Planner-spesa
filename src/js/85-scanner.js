var stream=null,timer=null,zr=null,scanned=false;
function stopCam(){if(timer){clearInterval(timer);timer=null}if(zr){try{zr.reset()}catch(e){}zr=null}if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}}
function closeScan(){stopCam();var b=document.getElementById('scanbox');b.hidden=true;b.innerHTML='';render()}
function loadZx(ok,ko){if(window.ZXing)return ok();var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc)}
function openScan(){
  stopCam();scanned=false;
  var b=document.getElementById('scanbox');b.hidden=false;
  b.innerHTML='<div class="sheet"><h2 style="margin-top:0">Scansiona un codice a barre</h2><video id="vid" playsinline muted style="width:100%;border-radius:10px;background:#000;max-height:45vh"></video><p class="mut" id="scmsg">Inquadra il codice a barre del prodotto.</p><div class="row"><input class="f" id="mancode" inputmode="numeric" placeholder="Oppure scrivi il codice" aria-label="Codice a barre"><button class="btn s" data-act="mancode">Usa</button></div></div>';
  startCam()}
function startCam(){
  var msg=document.getElementById('scmsg'),vid=document.getElementById('vid');
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){msg.textContent=NOCAM;return}
  if('BarcodeDetector' in window){
    navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false}).then(function(st){
      stream=st;vid.srcObject=st;vid.play().catch(function(){});
      var det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','code_128']});
      timer=setInterval(function(){if(vid.readyState<2)return;det.detect(vid).then(function(r){if(r.length)gotCode(r[0].rawValue)}).catch(function(){})},300)
    }).catch(function(){msg.textContent=NOCAM})
  }else{
    msg.textContent='Avvio della fotocamera…';
    loadZx(function(){try{zr=new ZXing.BrowserMultiFormatReader();msg.textContent='Inquadra il codice a barre del prodotto.';zr.decodeFromVideoDevice(undefined,'vid',function(res){if(res)gotCode(res.getText())}).catch(function(){msg.textContent=NOCAM})}catch(e){msg.textContent=NOCAM}},function(){msg.textContent='Lettore non disponibile. Scrivi il codice a mano.'})}}
function gotCode1(code){
  if(scanned)return;scanned=true;stopCam();
  var pr=S.products[code]||{name:'',g:''},b=document.getElementById('scanbox');
  b.innerHTML='<div class="sheet"><h2 style="margin-top:0">Codice '+esc(code)+'</h2><p class="mut">'+(pr.name?'Prodotto già noto: controlla e conferma.':'Prodotto nuovo: scrivi cos’è e quanto contiene una confezione. La prossima volta lo riconosco da solo.')+'</p><label for="scb">Prodotto (marca o nome sulla confezione)</label><input class="f" style="width:100%" id="scb" value="'+esc(pr.label||'')+'" placeholder="Per esempio Prosciutto cotto Rovagnati"><label for="scn">Conta come alimento</label><input class="f ac" style="width:100%" id="scn" value="'+esc(pr.name)+'" placeholder="Scrivi o scegli, per esempio prosciutto cotto"'+ACA+'><label for="scg">Quantità per confezione</label><div class="row"><input class="g" style="flex:1;text-align:left" id="scg" type="text" inputmode="decimal" value="'+(pr.g||'')+'" placeholder="0" autocomplete="off" enterkeyhint="next"><button class="un" id="scu" type="button" data-act="uswitch" aria-label="Cambia unità tra grammi e unità">'+ulab(unitOf(pr.name||''))+'</button></div><label for="scp">Quante confezioni</label><input id="scp" type="text" inputmode="decimal" value="1" autocomplete="off" enterkeyhint="done"><p class="mut" id="scmsg" style="margin-bottom:0"></p><div class="row"><button class="btn" data-act="addscan" data-code="'+esc(code)+'">Aggiungi alla dispensa</button><button class="btn s" data-act="addnext" data-code="'+esc(code)+'">Aggiungi e scansiona il prossimo</button></div></div>'}
//#if online
function gotCode(code){var was=scanned;gotCode1(code);if(!was&&!S.products[code])lookupOff(code)}
function lookupOff(code){
  var here=function(){var h=document.querySelector('#scanbox h2');return h&&h.textContent.indexOf(code)>=0};
  var msg=document.getElementById('scmsg');if(msg)msg.textContent='Cerco il prodotto su Open Food Facts…';
  var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},8000);
  fetch('https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(code)+'.json?fields=product_name,generic_name,brands,quantity,product_quantity',{signal:ctl.signal}).then(function(r){return r.json()}).then(function(j){
    clearTimeout(to);if(!here())return;
    var lab=document.getElementById('scb'),nn=document.getElementById('scn'),gg=document.getElementById('scg'),uu=document.getElementById('scu'),ms=document.getElementById('scmsg');
    if(!j||j.status!==1||!j.product){ms.textContent='Prodotto non trovato nel database: compila i campi a mano, la prossima volta lo riconosco da solo.';return}
    var pr=j.product,full=(pr.product_name||pr.generic_name||'').trim(),brand=(pr.brands||'').split(',')[0].trim(),low=full.toLowerCase(),best='';
    allFoods().forEach(function(f){if(f.length>best.length&&low.indexOf(f)>=0)best=f});
    if(!lab.value)lab.value=(full+(brand&&low.indexOf(brand.toLowerCase())<0?' '+brand:'')).trim();
    if(!nn.value)nn.value=best||low;
    uu.textContent=ulab(unitOf(nn.value));
    var q=parseFloat(pr.product_quantity);if(!gg.value){if(uu.textContent!=='g')gg.value=1;else if(q>0)gg.value=q}
    ms.textContent='Trovato: '+(full||'senza nome')+(brand?' ('+brand+')':'')+(pr.quantity?', '+pr.quantity:'')+(best?'. Associato a “'+best+'”.':'')+' Controlla i campi.'
  }).catch(function(){clearTimeout(to);if(!here())return;document.getElementById('scmsg').textContent='Non riesco a collegarmi al database: compila i campi a mano.'})}
//#endif
//#if offline
function gotCode(code){gotCode1(code)}
//#endif
function addScan(code){
  var n=norm(document.getElementById('scn').value),g=num(document.getElementById('scg').value),k=num(document.getElementById('scp').value),lab=document.getElementById('scb').value.trim(),u=document.getElementById('scu').textContent==='g'?'g':'pz';
  if(!(k>0))k=1;
  if(!n){document.getElementById('scmsg').textContent='Scrivi a quale alimento appartiene il prodotto.';return false}
  if(!(g>0)){document.getElementById('scmsg').textContent='Serve la quantità contenuta in una confezione.';return false}
  S.units[n]=u;S.lastQty[n]=g;S.products[code]={name:n,g:g,label:lab};S.stock[n]=(S.stock[n]||0)+g*k;save();return true}
