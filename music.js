/* Background music: starts on the first tap, plays at the device's own volume, icon toggles mute. */
(function(){
  var SRC='audio/music.mp3?v=2';
  var a=new Audio(); a.src=SRC; a.loop=true; a.preload='none';           // no volume set: the device volume decides
  var ICON={
    note:'<svg class="i-note" viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
    on:'<svg class="i-on" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.500-4H4z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',
    off:'<svg class="i-off" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.500-4H4z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/></svg>'
  };
  var b=document.createElement('button'); b.type='button'; b.className='music'; b.innerHTML=ICON.note+ICON.on+ICON.off;
  function set(s){ b.setAttribute('data-s',s);
    b.setAttribute('aria-label', s==='idle'?'Play music': s==='on'?'Mute music':'Unmute music');
    b.title=b.getAttribute('aria-label'); }
  set('idle'); document.body.appendChild(b);
  var armed=true, ev=['pointerup','touchend','click','keydown'];
  function start(){ if(b.getAttribute('data-s')==='idle'){ try{ a.currentTime=0; }catch(e){} } a.muted=false; var p=a.play();
    if(p&&p.then){ p.then(function(){ set('on'); disarm(); }).catch(function(){ set(a.muted?'off':'idle'); }); } else { set('on'); disarm(); } }
  function first(e){ if(b.contains(e.target)) return; start(); }
  function disarm(){ if(!armed) return; armed=false; ev.forEach(function(n){ document.removeEventListener(n,first,true); }); }
  ev.forEach(function(n){ document.addEventListener(n,first,true); });
  b.addEventListener('click',function(){
    if(b.getAttribute('data-s')==='idle'){ start(); return; }
    a.muted=!a.muted; set(a.muted?'off':'on'); });
  document.addEventListener('visibilitychange',function(){            // be polite: pause when the tab is hidden
    if(document.hidden){ a.pause(); } else if(b.getAttribute('data-s')!=='idle'){ a.play().catch(function(){}); } });
  a.addEventListener('error',function(){ b.style.display='none'; });  // no audio file? hide the icon
  if(!document.documentElement.classList.contains('intro-on')){                       // with the intro, the first tap starts music and video together
    var t=a.play(); if(t&&t.then){ t.then(function(){ set('on'); disarm(); }).catch(function(){}); } }  // works only if the browser allows autoplay
  // start fetching the song only after the page has finished loading, so it never competes with the intro video
  window.addEventListener('load',function(){ if(a.paused&&b.getAttribute('data-s')==='idle'){ try{ a.preload='auto'; a.load(); }catch(e){} } });
})();
