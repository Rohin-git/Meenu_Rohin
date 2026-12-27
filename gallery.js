/* Photo gallery: swipe or tap the heart arrows; loops forever. Just add more <img> tags inside <section class="photos">. */
(function(){
  var sec=document.querySelector('.photos'); if(!sec) return;
  var imgs=[].slice.call(sec.querySelectorAll('img')); var n=imgs.length; if(n<2) return;   // one photo: leave as is
  var HEART='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21S3 14.800 3 8.800C3 5.200 5.400 3 8.200 3c1.800 0 3.100 1 3.800 2.200C12.700 4 14 3 15.800 3 18.600 3 21 5.200 21 8.800 21 14.800 12 21 12 21z"/></svg>';
  var wrap=document.createElement('div'); wrap.className='g'; wrap.setAttribute('role','region'); wrap.setAttribute('aria-label','Photos');
  var track=document.createElement('div'); track.className='g-track';
  function slide(im,clone){ var d=document.createElement('div'); d.className='g-slide'; var x=clone?im.cloneNode(true):im;
    if(clone){ d.setAttribute('aria-hidden','true'); x.removeAttribute('id'); } d.appendChild(x); return d; }
  var sets=[imgs.map(function(i){return i.cloneNode(true);}), imgs, imgs.map(function(i){return i.cloneNode(true);})];
  sets.forEach(function(set,r){ set.forEach(function(im){ track.appendChild(slide(im,r!==1)); }); });
  function btn(cls,label){ var b=document.createElement('button'); b.type='button'; b.className='g-btn '+cls; b.setAttribute('aria-label',label); b.innerHTML=HEART; return b; }
  var prev=btn('g-prev','Previous photo'), next=btn('g-next','Next photo');
  wrap.appendChild(track); wrap.appendChild(prev); wrap.appendChild(next); sec.appendChild(wrap);

  var w=0, timer=0;
  function measure(){ w=track.clientWidth; }
  function setW(){ return w*n; }
  function recentre(){                                    // jump (invisibly) back to the middle copy
    var s=setW(), x=track.scrollLeft;
    if(x<s-w/2||x>=2*s-w/2){ track.style.scrollSnapType='none'; track.scrollLeft= x<s-w/2? x+s : x-s;
      requestAnimationFrame(function(){ track.style.scrollSnapType=''; }); }
  }
  function start(){ measure(); track.style.scrollBehavior='auto'; track.scrollLeft=setW(); track.style.scrollBehavior=''; }
  track.addEventListener('scroll',function(){ clearTimeout(timer); timer=setTimeout(recentre,110); },{passive:true});
  prev.addEventListener('click',function(){ track.scrollBy({left:-w,behavior:'smooth'}); });
  next.addEventListener('click',function(){ track.scrollBy({left:w,behavior:'smooth'}); });
  wrap.addEventListener('keydown',function(e){ if(e.key==='ArrowLeft') prev.click(); else if(e.key==='ArrowRight') next.click(); });
  window.addEventListener('resize',function(){ var k=Math.round(track.scrollLeft/(w||1)); measure(); track.style.scrollBehavior='auto'; track.scrollLeft=k*w; track.style.scrollBehavior=''; });
  window.addEventListener('load',start); start();
})();
