// 교수자 화면 공통 메뉴: 각 교수자 화면의 header 맨 위에 조회 화면 바로가기 단추를 붙인다.
(function(){
  var ITEMS=[
    ['admin','닉네임·명단'],
    ['journal-admin','러닝 저널'],
    ['lifewheel-admin','AX 라이프휠'],
    ['strengthcard-admin','강점카드'],
    ['axcanvas-admin','AX 캔버스']
  ];
  var parts=location.pathname.split('/').filter(Boolean);
  var here=parts.length?parts[parts.length-1]==='index.html'?parts[parts.length-2]:parts[parts.length-1]:'';
  var css='.anav{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 18px}'
    +'.anav a{display:inline-block;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.28);color:#fff;text-decoration:none;font-size:.84rem;font-weight:700;line-height:1.2;background:rgba(255,255,255,.06)}'
    +'.anav a:hover{background:rgba(255,255,255,.16)}'
    +'.anav a.on{background:#fff;color:#18211d;border-color:#fff}'
    +'.anav .sep{flex:1}'
    +'.anav a.ext{border-style:dashed;font-weight:600;color:#e5b29e;border-color:rgba(229,178,158,.5)}'
    +'.afoot{text-align:center;padding:22px 16px 28px;font-size:.78rem;color:#7a7f7b}'
    +'@media print{.anav{display:none}}';
  function build(){
    var wrap=document.querySelector('header .wrap');
    if(!wrap||wrap.querySelector('.anav'))return;
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var nav=document.createElement('nav');nav.className='anav';nav.setAttribute('aria-label','교수자 화면 메뉴');
    var h='';
    ITEMS.forEach(function(it){h+='<a href="../'+it[0]+'/"'+(it[0]===here?' class="on" aria-current="page"':'')+'>'+it[1]+'</a>'});
    h+='<span class="sep"></span><a class="ext" href="../journal/" target="_blank" rel="noopener">학생 화면 ↗</a>';
    nav.innerHTML=h;
    wrap.insertBefore(nav,wrap.firstChild);
  }
  function foot(){if(document.querySelector('.afoot'))return;var f=document.createElement('footer');f.className='afoot';f.textContent='Copyright © 2026 한은정. All rights reserved.';document.body.appendChild(f);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',foot);else foot();
})();
