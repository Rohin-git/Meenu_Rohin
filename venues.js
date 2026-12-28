/* "Where" cards: swipe sideways, or use the small heart arrows. Dots show which place you are on. */
(function(){
  var t=document.querySelector('.venues'); if(!t) return;
  var cards=[].slice.call(t.children).filter(function(c){ return getComputedStyle(c).display!=='none'; }), n=cards.length;
  if(n<2){ t.classList.add('single'); return; }
  var wrap=document.createElement('div'); wrap.className='vwrap'; t.parentNode.insertBefore(wrap,t); wrap.appendChild(t);
  var HEART='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21S3 14.800 3 8.800C3 5.200 5.400 3 8.200 3c1.800 0 3.100 1 3.800 2.200C12.700 4 14 3 15.800 3 18.600 3 21 5.200 21 8.800 21 14.800 12 21 12 21z"/></svg>';
  function btn(cls,label){ var b=document.createElement('button'); b.type='button'; b.className='g-btn '+cls; b.setAttribute('aria-label',label); b.innerHTML=HEART; wrap.appendChild(b); return b; }
  var prev=btn('g-prev','Previous place'), next=btn('g-next','Next place');
  var dots=document.createElement('div'); dots.className='dots'; dots.setAttribute('aria-hidden','true');
  cards.forEach(function(){ dots.appendChild(document.createElement('i')); }); wrap.parentNode.insertBefore(dots,wrap.nextSibling);
  function step(){ return cards[1].offsetLeft-cards[0].offsetLeft; }
  function update(){
    var x=t.scrollLeft, atEnd=x+t.clientWidth>=t.scrollWidth-4, c=x+t.clientWidth/2, best=0, bd=1e9;
    cards.forEach(function(el,i){ var d=Math.abs(el.offsetLeft+el.offsetWidth/2-c); if(d<bd){ bd=d; best=i; } });
    var idx= x<4 ? 0 : atEnd ? n-1 : best;
    [].forEach.call(dots.children,function(d,i){ d.className=i===idx?'on':''; });
    prev.classList.toggle('off',x<4); next.classList.toggle('off',atEnd);
  }
  prev.addEventListener('click',function(){ t.scrollBy({left:-step(),behavior:'smooth'}); });
  next.addEventListener('click',function(){ t.scrollBy({left:step(),behavior:'smooth'}); });
  t.addEventListener('scroll',function(){ requestAnimationFrame(update); },{passive:true});
  window.addEventListener('resize',update); update();
})();
