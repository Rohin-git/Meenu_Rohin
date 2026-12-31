/* Before / on / after the wedding.
     before : normal card with the countdown
     day    : "Today is the day" (from midnight on the wedding day until a few hours after the ceremony starts)
     after  : "We're married!" plus the "Share your memories" section (if ALBUM_URL is set)
   Preview any phase while editing:  ?phase=day   ?phase=after   ?phase=before
   Not applied to the engagement-only version. All times are India time (+05:30). */
(function(){
  var CEREMONY  ='2027-04-19T10:30:00+05:30';   // ceremony start
  var DAY_START ='2027-04-19T00:00:00+05:30';   // "Today is the day" begins
  var AFTER_HOURS=6;                            // "We're married!" begins this many hours after the ceremony starts
  var ALBUM_URL ='';                            // paste your shared-album link here to switch on "Share your memories"

  var de=document.documentElement;
  if(de.getAttribute('data-only')==='engagement') return;
  var now=Date.now(), ceremony=new Date(CEREMONY).getTime(), start=new Date(DAY_START).getTime();
  var phase= now>=ceremony+AFTER_HOURS*36e5 ? 'after' : now>=start ? 'day' : 'before';
  var forced=(location.search.match(/[?&]phase=(before|day|after)/)||[])[1]; if(forced) phase=forced;
  de.setAttribute('data-phase',phase);
  if(phase==='before') return;

  var T= phase==='after' ? {tag:'We\u2019re married',date:'19 April 2027',title:'Meenu & Rohin are married'}
                         : {tag:'Today is the day',date:'19 April 2027',title:'Meenu & Rohin \u00b7 Today is the day'};
  window.CARD_TEXT={tag:T.tag,date:T.date};           // used by the intro
  document.title=T.title;
  document.addEventListener('DOMContentLoaded',function(){
    var t=document.querySelector('[data-cover="tag"]'), d=document.querySelector('[data-cover="date"]');
    if(t) t.textContent=T.tag; if(d) d.textContent=T.date;
    var s=document.querySelector('.share'), a=s&&s.querySelector('a');
    if(phase==='after'&&s&&a&&ALBUM_URL){ a.href=ALBUM_URL; s.classList.add('on'); }
  });
})();
