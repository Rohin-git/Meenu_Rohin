/* Intro: still image + "Tap to begin". The first tap starts the video and the music together.
   When the video ends the names fade in; a tap then opens the invitation. */
(function(){
  var de=document.documentElement;
  try{
    var seen=false; try{ seen=sessionStorage.getItem('intro-seen')==='1'; }catch(e){}
    var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(/[?&]replay=1/.test(location.search)) seen=false;
    if(seen||calm||/[?&]intro=0/.test(location.search)) return;
    de.classList.add('intro-on','intro-gate');
    setTimeout(function(){ if(!document.querySelector('.intro')) de.classList.remove('intro-on','intro-gate'); },12000);   // safety net
    function build(){
      var TX=window.CARD_TEXT||{tag:'We\u2019re getting married',date:'19 April 2027'};
      var o=document.createElement('div'); o.className='intro ready';
      o.innerHTML='<video class="intro-v" muted playsinline preload="auto" poster="images/intro-poster.jpg">'+
        '<source src="video/intro.mp4?v=2" type="video/mp4"><source src="video/intro.webm?v=2" type="video/webm"></video>'+
        '<div class="intro-names"><p class="intro-small">'+TX.tag+'</p><h1>Meenu &amp; Rohin</h1><p class="intro-small">'+TX.date+'</p></div>'+
        '<p class="intro-tap">Tap to begin<span class="intro-note">best with sound on</span></p>';
      document.body.appendChild(o);
      var v=o.querySelector('video'), tap=o.querySelector('.intro-tap'), done=false, started=false, ended=false, t0=0;
      function drop(){ o.remove(); de.classList.remove('intro-on','intro-gate'); }
      function finish(){ if(ended) return; ended=true; o.classList.add('show-names'); tap.textContent='Tap to open'; o.classList.add('ready'); }
      function begin(){ started=true; t0=Date.now(); de.classList.remove('intro-gate'); o.classList.remove('ready'); o.classList.add('playing');
        var p=v.play(); if(p&&p.catch) p.catch(drop);
        setTimeout(finish,12000); }                                           // if the video stalls, still let them in
      function open(){ if(done) return; done=true; o.classList.add('leave'); de.classList.remove('intro-on');
        try{ sessionStorage.setItem('intro-seen','1'); }catch(e){} setTimeout(function(){ o.remove(); },1400); }
      function press(){ if(!started){ begin(); return; } if(ended||Date.now()-t0>1500) open(); }   // ignore accidental double taps
      v.addEventListener('ended',finish);
      v.addEventListener('timeupdate',function(){ if(v.duration&&v.currentTime>v.duration-1.8) o.classList.add('show-names'); });
      v.addEventListener('error',drop);
      o.addEventListener('click',press);
      document.addEventListener('keydown',function(e){ if(done) return; if(e.key==='Enter'||e.key===' ') press(); else if(e.key==='Escape') open(); });
    }
    if(document.body) build(); else document.addEventListener('DOMContentLoaded',build);
  }catch(err){ de.classList.remove('intro-on','intro-gate'); }
})();
