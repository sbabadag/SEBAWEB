(function(){
var d=document,q=function(s){return Array.prototype.slice.call(d.querySelectorAll(s));};
q('[data-year]')[0].textContent=new Date().getFullYear();
q('[data-lang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('ms-lang',a.dataset.lang);}catch(e){}});});
// Yatay kart sıraları: oklar bir kart kaydırır
q('[data-ray]').forEach(function(b){b.addEventListener('click',function(){
  var r=d.getElementById(b.dataset.ray),k=r.children[1].offsetLeft-r.children[0].offsetLeft;r.scrollBy({left:k*(+b.dataset.yon),behavior:'smooth'});});});
// Resimleri sayfadan çıkmadan büyüt
var g=d.getElementById('buyut'),gi=g.querySelector('img'),gt=g.querySelector('span');
q('a[data-buyut]').forEach(function(a){a.addEventListener('click',function(e){
  if(!g.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
  var i=a.querySelector('img');gi.src=a.href;gi.alt=i.alt;gt.textContent=i.alt;g.showModal();});});
g.addEventListener('click',function(e){if(e.target===g||e.target.tagName==='BUTTON')g.close();});
// Sürüm bilgisi latest.json'dan (programın güncelleme bildirimi de aynı dosyayı okur)
var h=d.documentElement,m=h.dataset;
fetch(m.kok+'latest.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){if(!j.url)return;
  q('[data-download]').forEach(function(a){a.href=j.url;});
  q('[data-dl-label]')[0].textContent=m.indir.replace('%',j.surum);
  q('[data-version]')[0].textContent='Beta '+j.surum+' · '+(j.boyut/1048576).toFixed(0)+' MB · Windows 10 / 11, 64 bit';
  q('[data-sha]')[0].textContent='SHA-256: '+j.sha256;}).catch(function(){});
})();
