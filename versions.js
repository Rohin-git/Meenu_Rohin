/* Card versions, chosen by the link:
     (nothing)          -> everything: engagement + wedding
     ?only=wedding      -> engagement details hidden
     ?only=engagement   -> wedding details and the countdown hidden
   Elements are marked in index.html with data-for="engagement" or data-for="wedding". */
(function(){
  var m=(location.search.match(/[?&]only=(wedding|engagement)/)||[])[1];
  if(!m) return;
  var de=document.documentElement; de.setAttribute('data-only',m);
  if(m==='engagement'){
    /* Text shown on the cover and the intro for the engagement-only version: edit here */
    window.CARD_TEXT={ tag:'We\u2019re getting engaged', date:'14 April' };
    document.title='Meenu & Rohin are getting engaged';
    document.addEventListener('DOMContentLoaded',function(){
      var t=document.querySelector('[data-cover="tag"]'), d=document.querySelector('[data-cover="date"]');
      if(t) t.textContent=window.CARD_TEXT.tag; if(d) d.textContent=window.CARD_TEXT.date;
    });
  }
})();
