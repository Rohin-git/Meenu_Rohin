/* Intro: gold ice-flower video, names fade in, tap to open the invitation (the tap also starts the music). */
(function(){
  var de=document.documentElement;
  try{
    var seen=false; try{ seen=sessionStorage.getItem('intro-seen')==='1'; }catch(e){}
    var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(/[?&]replay=1/.test(location.search)) seen=false;
    if(seen||calm||/[?&]intro=0/.test(location.search)) return;
    de.classList.add('intro-on');
    setTimeout(function(){ if(!document.querySelector('.intro')) de.classList.remove('intro-on'); },12000);   // safety net
    function build(){
      var o=document.createElement('div'); o.className='intro';
      o.innerHTML='<video class="intro-v" muted playsinline preload="auto" poster="images/intro-poster.jpg">'+
        '<source src="video/intro.mp4?v=1" type="video/mp4"><source src="video/intro.webm?v=1" type="video/webm"></video>'+
        '<div class="intro-names"><p class="intro-small">We\u2019re getting married</p><h1>Meenu &amp; Rohin</h1><p class="intro-small">19 April 2027</p></div>'+
        '<p class="intro-tap">Tap to open</p>';
      document.body.appendChild(o);
      var v=o.querySelector('video'), done=false;
      function names(){ o.classList.add('show-names'); }
      function ready(){ o.classList.add('ready'); }
      function drop(){ o.remove(); de.classList.remove('intro-on'); }
      function open(){ if(done) return; done=true; o.classList.add('leave'); de.classList.remove('intro-on');
        try{ sessionStorage.setItem('intro-seen','1'); }catch(e){} setTimeout(function(){ o.remove(); },1400); }
      v.addEventListener('ended',function(){ names(); ready(); });
      v.addEventListener('timeupdate',function(){ if(v.duration&&v.currentTime>v.duration-1.8) names(); });
      v.addEventListener('error',drop);
      v.querySelectorAll('source')[1].addEventListener('error',function(){ if(v.networkState===3) drop(); });
      var p=v.play(); if(p&&p.catch) p.catch(function(){ names(); ready(); });       // autoplay blocked: show poster and names
      setTimeout(ready,3500);
      o.addEventListener('click',open);
      document.addEventListener('keydown',function(e){ if(!done&&(e.key==='Enter'||e.key===' '||e.key==='Escape')) open(); });
    }
    if(document.body) build(); else document.addEventListener('DOMContentLoaded',build);
  }catch(err){ de.classList.remove('intro-on'); }
})();
