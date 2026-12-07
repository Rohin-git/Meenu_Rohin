/* Bottom garland + slow poinsettia bloom for the cover.
   Each flower: [x% across, y% up from bottom, width %, rotation°, delay s, mirror(1/-1)] */
(function(){
  var cover=document.querySelector('.cover'); if(!cover) return;
  var F=[[12,11,20,-20,1.0,1],[27,8,17,35,2.4,-1],[38,13,12,-50,3.8,1],
         [62,12,12,15,3.0,-1],[74,7,18,-35,1.7,1],[88,12,21,40,4.2,-1],
         [20,17,10,70,5.0,1],[80,17,10,-75,5.6,-1]];
  var I='images/poinsettia-';
  var html='<img class="garland" src="images/florals-base.webp" alt="">';
  F.forEach(function(f){
    html+='<div class="f" style="left:'+f[0]+'%;bottom:'+f[1]+'%;width:'+f[2]+'%;--r:'+f[3]+'deg;--m:'+f[5]+';--d:'+f[4]+'s">'+
      '<div class="b"><div class="s"><img class="bud" src="'+I+'bud.webp" alt=""><img class="half" src="'+I+'half.webp" alt=""><img class="open" src="'+I+'open.webp" alt=""></div></div></div>';
  });
  var art=document.createElement('div'); art.className='art'; art.setAttribute('aria-hidden','true'); art.innerHTML=html;
  cover.insertBefore(art,cover.firstChild);
})();
