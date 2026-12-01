// 13주차 AX 캔버스 — 학생 화면(journal/)과 교수자 화면(axcanvas-admin/)이 함께 쓰는 코드
// 화면 흐름·문장은 테스트 페이지 axcanvas_test.html(2026-12-01, 출발점읽기 v0.8 기준)과 같게 둔다.
// 아래 'verbatim' 구간은 테스트 페이지 코드를 그대로 옮긴 것이다. 문구를 바꾸려면 교수자에게 먼저 묻는다.
// 영역은 라이프휠(lifewheel.js)의 이름·저장 코드를, 강점은 강점카드 저장값을 쓴다.
(function(){
const LW=window.LIFEWHEEL;

// ---------- 스타일 (.axc 안에서만 적용. 테스트 페이지의 밝은 화면 색 그대로, 글꼴은 사이트 글꼴) ----------
const CSS=`
@media screen{.axc-printcopy{display:none!important}}
@media print{@page{size:A4;margin:12mm}
body.axc-print>*:not(.axc-printcopy){display:none!important}
body.axc-print .axc-printcopy{display:block!important;background:#fff}
body.axc-print .axc .wrap{max-width:none;margin:0;padding:0}
body.axc-print .axc .nav,body.axc-print .axc .axsaved,body.axc-print .axc .warn{display:none!important}
body.axc-print .axc *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body.axc-print .axc .card,body.axc-print .axc .vision{break-inside:avoid}}
.axc .draftnote{margin:0 0 12px;padding:10px 14px;background:var(--apricot);border:1px solid var(--apricotline);border-radius:10px;color:var(--apricotink);font-size:15px}
.axc{--bg:#F3F6F9;--card:#FFFFFF;--ink:#1B2A44;--sub:#4A5A72;--line:#D5DEE8;--soft:#EEF2F7;--navy:#1B2A44;--coral:#E8684A;--coralsoft:#FCE7E1;--apricot:#FFF8F3;--apricotink:#6B4A3C;--apricotline:#E6C3B4;color:var(--ink);font-size:16px;line-height:1.6}
.axc *{box-sizing:border-box;min-width:0}
.axc button,.axc textarea{font:inherit;color:inherit}
.axc .wrap{max-width:760px;margin:0 auto;padding:0 0 48px}
.axc .wide{max-width:1200px}
.axc .axtop{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;padding:6px 0 14px;flex-wrap:wrap}
.axc .axtop h1{margin:0;font-size:clamp(26px,5vw,34px);line-height:1.1}
.axc .axtop .axwho{font-weight:700;font-size:15px}
.axc .card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px}
.axc .lbl{font-size:13px;color:var(--sub)}
.axc .q{font-size:19px;font-weight:700;line-height:1.5;margin:6px 0 14px}
.axc .hl{background:var(--coralsoft);border-radius:4px;padding:0 4px}
.axc .axfield{display:flex;flex-direction:column;gap:6px;margin-bottom:16px}
.axc .axfield label{font-weight:700;font-size:15px}
.axc .axfield .axhint{font-size:13px;color:var(--sub)}
.axc textarea{width:100%;min-height:84px;border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--card);font-size:16px;line-height:1.6;resize:vertical}
.axc textarea:focus,.axc button:focus-visible{outline:3px solid #7FA3D6;outline-offset:2px;border-color:var(--line)}
.axc .start{display:flex;flex-direction:column}
.axc .start .a{border-radius:16px 16px 0 0;border-bottom:0}
.axc .wheelrow{display:grid;grid-template-columns:200px 1fr;gap:18px;align-items:start}
.axc .wheel svg{width:100%;height:auto;display:block}
.axc .wheelcap{font-size:14px;text-align:center;line-height:1.6;margin-top:4px}
.axc .nav{display:flex;justify-content:space-between;gap:10px;margin-top:18px}
.axc .btn{min-height:48px;border-radius:12px;padding:0 20px;border:1px solid var(--line);background:var(--card);cursor:pointer;font-weight:700}
.axc .btn.primary{background:var(--navy);color:#fff;border-color:var(--navy)}
.axc .btn[disabled]{opacity:.4;cursor:default}
.axc .empty{padding:28px;text-align:center}
.axc .axsaved{font-size:14px;color:var(--sub);text-align:right;margin-top:8px;min-height:22px}
.axc .warn{background:var(--coralsoft);border-radius:12px;padding:12px 14px;margin-bottom:14px;font-size:15px}
.axc .warn button{background:none;border:0;padding:0;text-decoration:underline;cursor:pointer;color:inherit;font-weight:700}
.axc .cv{display:flex;flex-direction:column;gap:14px}
.axc .vision{background:var(--navy);color:#fff;border-radius:16px;padding:20px 24px}
.axc .vision h2{margin:0;font-size:22px}.axc .vision .vq{color:#D6DEEA;font-size:15px;margin:4px 0 10px}
.axc .vision .vt{font-size:20px;line-height:1.55;border-bottom:1px solid #6F84A6;padding-bottom:6px;min-height:34px}
.axc .three{display:grid;grid-template-columns:1fr;gap:14px}
.axc .three h3{margin:0 0 6px;font-size:20px}
.axc .three .card.exp{border:1.5px solid var(--ink)}
.axc .val{border-bottom:1px solid var(--line);padding-bottom:6px;min-height:28px;margin-bottom:10px;white-space:pre-wrap;word-break:break-word}
.axc .val.none{color:var(--sub);font-size:14px}
.axc .copy{text-align:right;font-size:13px;color:var(--sub);margin-top:6px}
@media(min-width:900px){.axc .three{grid-template-columns:1fr 1.15fr;grid-template-areas:'a e' 'b e'}.axc .three .ca{grid-area:a}.axc .three .cb{grid-area:b}.axc .three .ce{grid-area:e}}
@media(max-width:600px){.axc .wheelrow{grid-template-columns:1fr}.axc .wheel{max-width:240px;margin:0 auto}}
@container (max-width:600px){.axc .wheelrow{grid-template-columns:1fr}.axc .wheel{max-width:240px;margin:0 auto}}
.axc{container-type:inline-size}
.axc .chips{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}.axc .ct{font-weight:700;font-size:15px;margin-bottom:6px}.axc .cr{margin:8px 0}.axc .cl{display:block;font-size:12px;color:var(--sub);margin-bottom:4px}.axc .chip{display:inline-block;margin:0 6px 6px 0;padding:4px 12px;border-radius:999px;font-size:14px;font-weight:700}.axc .chip.on{background:var(--navy);color:#fff}.axc .chip.off{border:1px solid var(--line);color:var(--ink);font-weight:500}.axc .chip.more{border:1.5px dashed var(--coral);color:#B4462C}
.axc .leadin{background:var(--soft);border-radius:12px;padding:14px 16px;margin-bottom:8px;font-size:16px;line-height:1.8}.axc .leadin b{color:var(--ink)}
.axc .story p{margin:0 0 12px;font-size:16px;line-height:1.8;color:inherit}.axc .story p.lead{font-size:16px}.axc .quote{color:#173F75;background:#E3EEFC;font-weight:500;border-radius:4px;padding:2px 5px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.axc textarea::placeholder{color:var(--sub);opacity:.75}
.axc textarea:focus::placeholder{color:transparent}
.axc .ideas{margin:2px 0 6px;padding:10px 12px;background:var(--soft);border-radius:10px;font-size:14px}
.axc .ideas p{margin:0 0 4px;font-weight:700;color:var(--sub);font-size:13px}
.axc .ideas ul{margin:0;padding-left:18px}.axc .ideas li{margin:3px 0}.axc .ideas b{color:#1F4E8C}
.axc .hk{color:#B4462C;font-weight:700}.axc .hs{color:var(--ink)}
.axc .look{margin-top:14px}.axc .look summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--sub);padding:0 4px}.axc .look[open] summary{margin-bottom:8px}
`;
function injectCSS(){if(document.getElementById('axc-style'))return;const s=document.createElement('style');s.id='axc-style';s.textContent=CSS;document.head.appendChild(s)}
const esc=LW.esc;

// ==== verbatim from axcanvas_test.html ====
const STR = {"ai": {"계획": {"r": "무엇을 AI에게 맡기고 무엇을 내가 할지, 일의 순서와 나눔을 정하는 자리에서 힘을 발휘해요.", "o": "다듬는 데 머물러, AI와 직접 해 보는 시도가 늦어질 수 있어요."}, "관찰": {"r": "AI가 만든 결과에서 어긋난 부분을 알아차리는 자리에서 힘을 발휘해요.", "o": "작은 흠에 오래 머물러, 전체 방향을 놓칠 수 있어요."}, "호기심": {"r": "AI에게 묻고 또 물으며 낯선 분야를 넓혀 가는 자리에서 힘을 발휘해요.", "o": "끝맺는 일 없이 탐색만 이어질 수 있어요."}, "몰입": {"r": "한 주제를 AI와 깊이 파고들어 나만의 전문성을 쌓는 자리에서 힘을 발휘해요.", "o": "AI와의 대화가 끝없이 이어져, 정리하고 판단할 시간이 사라질 수 있어요."}, "판단력": {"r": "AI의 여러 답 가운데 근거를 따져 무엇을 받아들일지 정하는 자리에서 힘을 발휘해요.", "o": "무엇도 쉽게 믿지 못해, 결정이 늦어질 수 있어요."}, "아이디어 발상": {"r": "AI와 함께 생각의 폭을 넓히는 일의 첫 단계에서 힘을 발휘해요.", "o": "생각이 늘어나기만 하고, 고르고 다듬는 일이 뒤로 밀릴 수 있어요."}, "융합": {"r": "AI의 답, 배운 개념, 내 경험을 엮어 나만의 결론을 만드는 자리에서 힘을 발휘해요. AI가 쉽게 대신하지 못하는 몫이에요.", "o": "너무 많은 것을 엮으려다, 핵심이 흐려질 수 있어요."}, "응용": {"r": "다른 사람의 AI 활용법을 내 일에 맞게 바꾸는 자리에서 힘을 발휘해요.", "o": "바꿔 쓰는 데 바빠, 그 방법이 내 일에 정말 맞는지 따져 보지 못할 수 있어요."}, "신념": {"r": "AI가 만든 결과가 내가 중요하게 여기는 가치에 맞는지 따지는 자리에서 힘을 발휘해요.", "o": "내 가치에 맞지 않는다는 이유로, 다른 관점까지 밀어낼 수 있어요."}, "도전": {"r": "해 본 적 없는 일을 AI와 먼저 시도해 보는 자리에서 힘을 발휘해요.", "o": "확인 없이 일단 만들고 다음으로 넘어갈 수 있어요."}, "성취지향": {"r": "AI로 빨리 끝내는 데 그치지 않고, 목표한 수준까지 끌어올리는 자리에서 힘을 발휘해요.", "o": "AI 결과를 끝없이 다듬느라, 멈출 때를 놓칠 수 있어요."}, "의사결정": {"r": "AI가 내놓은 선택지 가운데 하나를 고르고 그 결과를 책임지는 자리에서 힘을 발휘해요. 끝까지 사람의 몫으로 남는 자리예요.", "o": "충분히 살펴보기 전에, 서둘러 정해 버릴 수 있어요."}}, "pp": {"경청": {"r": "다른 사람의 이야기를 끝까지 듣고, 사람에게서 배우는 길을 여는 자리에서 힘을 발휘해요.", "o": "듣기만 하고, 내 생각은 말하지 않을 수 있어요."}, "공감": {"r": "", "o": "상대의 입장에 깊이 들어가, 내 판단까지 흔들릴 수 있어요."}, "표현": {"r": "내 생각을 꺼내 놓아, 함께하는 사람들이 더 나은 결론에 닿게 하는 자리에서 힘을 발휘해요.", "o": "내 생각을 꺼내 놓느라, 다른 사람의 생각을 들을 틈이 줄어들 수 있어요."}, "공유": {"r": "해 보고 알게 된 방법을 나눠, 함께 배우는 사람들이 같은 시행착오를 줄이게 하는 자리에서 힘을 발휘해요.", "o": "충분히 확인하지 않은 것까지 서둘러 나눌 수 있어요."}, "연결": {"r": "", "o": "여러 사람을 잇느라, 내가 깊이 파고들 시간이 줄어들 수 있어요."}, "피드백": {"r": "서로의 결과물에 의견을 주고받아, 함께 더 낫게 만드는 자리에서 힘을 발휘해요.", "o": "의견을 주고받는 데 머물러, 내 판단으로 정하는 일이 늦어질 수 있어요."}, "도움 주기": {"r": "막히거나 도움을 청한 사람을 도와, 일이 멈추지 않게 하는 자리에서 힘을 발휘해요.", "o": "다른 사람 일을 돕느라, 내 일은 뒤로 미룰 수 있어요."}, "갈등 조율": {"r": "생각이 다를 때 모두가 받아들일 수 있는 방향을 찾는 자리에서 힘을 발휘해요.", "o": "모두를 맞추려다, 꼭 필요한 반대 의견까지 덮을 수 있어요."}, "책임감": {"r": "맡은 몫을 끝까지 해내, 함께 일을 믿고 나눌 수 있게 하는 자리에서 힘을 발휘해요.", "o": "혼자 다 해내려다, 도움을 청하지 못할 수 있어요."}, "동기부여": {"r": "다른 사람의 작은 성공을 함께 기뻐해, 계속 해 볼 힘을 주는 자리에서 힘을 발휘해요.", "o": "분위기를 밝게 지키려다, 내가 힘든 점은 말하지 못할 수 있어요."}, "인정": {"r": "", "o": "좋은 점만 말하느라, 아쉬운 점은 꺼내지 못할 수 있어요."}, "방향 정렬": {"r": "흩어진 시도를 모아, 함께 가는 방향을 정리하는 자리에서 힘을 발휘해요.", "o": "한 방향으로 모으느라, 다양한 시도를 너무 일찍 줄일 수 있어요."}}};
const AREAS=LW.NAMES.slice();
const SHORT=LW.NAMES.slice();
const AIK=Object.keys(STR.ai), PPK=Object.keys(STR.pp);
const bat=w=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0};
const j=(w,a,b)=>w+(bat(w)?a:b);
const ro=w=>{const c=w.charCodeAt(w.length-1),k=(c-0xAC00)%28;return w+(c<0xAC00||c>0xD7A3||k===0||k===8?'로':'으로')};
const list=a=>a.join(', ');
const jl=(a,x,y)=>list(a.slice(0,-1).concat([j(a[a.length-1],x,y)]));
const score=(s,area)=>s.scores[AREAS.indexOf(area)];
const fmtS=(s,area)=>{const v=score(s,area);return v==null?area+' 미입력':area+' '+v+'점'};
const TRAIT={계획:'일의 큰 그림을 먼저 그리는',관찰:'작은 차이를 놓치지 않는',호기심:'궁금한 것을 끝까지 알아보는',몰입:'한 가지에 깊이 빠져드는',판단력:'근거를 따져 보고 판단하는','아이디어 발상':'새로운 생각이 꼬리를 무는',융합:'서로 다른 것을 엮어 내는',응용:'배운 것을 내 상황에 맞게 바꿔 쓰는',신념:'중요하게 여기는 가치를 지키는',도전:'해 보지 않은 일에 먼저 뛰어드는',성취지향:'목표한 곳까지 끝까지 가는',의사결정:'선택하고 그 결과를 책임지는',
경청:'다른 사람의 말을 끝까지 듣는',공감:'상대의 입장을 이해하는',표현:'자기 생각을 꺼내 놓는',공유:'알게 된 것을 먼저 나누는',연결:'필요한 사람끼리 이어 주는',피드백:'서로의 작업에 의견을 주고받는','도움 주기':'필요한 사람을 기꺼이 돕는','갈등 조율':'생각이 다를 때 함께 받아들일 길을 찾는',책임감:'맡은 일을 끝까지 지키는',동기부여:'다른 사람을 북돋우는',인정:'다른 사람의 기여를 알아보고 말해 주는','방향 정렬':'흩어진 힘을 한 방향으로 모으는'};
function patterns(s){
  const k=[],sc=score(s,s.focus),same=s.high===s.focus;
  k.push(sc==null?'영역: 미입력':sc<=4?'영역: 4점 이하':sc<=6?'영역: 5~6점':'영역: 7점 이상');
  const ai=s.fs.some(x=>AIK.includes(x)),pp=s.fs.some(x=>PPK.includes(x));
  k.push(ai&&pp?'강점: 양쪽':ai?'강점: AI와 일하는 나만':'강점: 함께 배우는 나만');
  if(same)k.push('잘되는 영역 = 집중 영역');else k.push(s.hs.some(x=>s.fs.includes(x))?'옮겨 쓰기: 겹침':'옮겨 쓰기: 안 겹침');
  if(s.more.length)k.push('더 써 볼 강점 있음');
  if(!ok(s.wish)||!ok(s.change)||!ok(s.reflect))k.push('뜻 없는 답 있음');
  return k.map(x=>({k:x}));
}
// 뜻 있는 답이면 true (출발점읽기 v0.9 4.6). 뜻 없는 답은 화면에서 인용하지 않을 뿐, 저장값은 그대로 둔다.
const ok=t=>{const x=String(t||'').trim();return (x.match(/[가-힣A-Za-z]/g)||[]).length>=2&&!/^(없음|없다|없어요|모름|모르겠(다|음|어요)|x)[.!]?$/i.test(x)};
// 출발점 글 네 문단 — 출발점글 사이트수정지시서 v1 5절 기준 코드 그대로
function reading(s){
  const nm=esc(s.name)+' 님',F='<span class="hk">'+esc(s.focus)+'</span>',H='<span class="hk">'+esc(s.high)+'</span>';
  const K=x=>'<b class="hs">'+esc(x)+'</b>',KS=a=>a.map(K).join(', '),Q=t=>'<span class="quote">“'+esc(t)+'”</span>';
  const eun=w=>bat(w)?'은':'는',eul=w=>bat(w)?'을':'를',iga=w=>bat(w)?'이':'가';
  let h=0;for(const ch of String(s.no)+s.name)h=(h*31+ch.charCodeAt(0))%9973;
  const pick=(arr,salt)=>arr[(h+salt*7)%arr.length];
  const same=s.high===s.focus,sc=score(s,s.focus),P=[];
  const ways=s.fs.map(x=>TRAIT[x]+' 방식').join(', ');
  // 문단 1
  P.push(nm+'은 이번에 집중하고 싶은 영역으로 '+F+eul(s.focus)+' 골랐어요. '+(sc==null?'':'지금 만족도는 '+sc+'점이에요.')
    +(ok(s.wish)?' '+pick(['이 영역에서 AI와 함께하는 방식이 어떻게 달라지면 좋을지 이렇게 적었어요. ','어떻게 달라지면 만족도가 올라갈지도 적었지요. '],1)+Q(s.wish):''));
  // 문단 2
  if(!ok(s.change))P.push(F+'에서 활용할 강점으로 '+KS(s.fs)+eul(s.fs[s.fs.length-1])+' 골랐어요. '+esc(ways)+(s.fs.length>1?'이 함께 쓰일 수 있어요.':'이 쓰일 수 있어요.'));
  else P.push(pick(['그리고 '+KS(s.fs)+iga(s.fs[s.fs.length-1])+' '+F+'에서 발휘되면 이렇게 달라질 것 같다고 했어요. ',KS(s.fs)+iga(s.fs[s.fs.length-1])+' '+F+'에서 발휘된다면 어떨지도 적었어요. '],2)
    +Q(s.change)+' 여기에는 '+esc(ways)+pick([(s.fs.length>1?'이 함께 쓰일 수 있어요.':'이 쓰일 수 있어요.'),(s.fs.length>1?'을 함께 써 볼 수 있어요.':'을 써 볼 수 있어요.')],3));
  // 문단 3
  {let p3;const ov=s.hs.filter(x=>s.fs.includes(x)),rest=s.hs.filter(x=>!s.fs.includes(x));
   const add=s.fs.filter(x=>!s.hs.includes(x));
   if(same)p3=F+eun(s.focus)+' 지금 가장 만족하는 영역이기도 해요. 이 영역에서 지금 '+KS(s.hs)+eul(s.hs[s.hs.length-1])+' 쓰고 있다고 했어요.'
     +(add.length?' '+KS(add)+eun(add[add.length-1])+' 여기에 더해 보려고 고른 강점이에요.':' 지금 쓰는 방식을 그대로 이어서 키워 갈 수 있어요.');
   else if(ov.length)p3=H+'에서도 '+KS(ov)+eul(ov[ov.length-1])+' 쓰고 있다고 했어요. 이미 쓰고 있는 방식에서 출발할 수 있어요.'+(rest.length?' '+KS(rest)+'도 함께 가져가 볼 수 있어요.':'');
   else p3=H+'에서는 '+KS(s.hs)+eul(s.hs[s.hs.length-1])+' 쓰고 있다고 했어요. '+pick(['그 방식도 '+F+'에 가져가 볼 수 있어요.',F+'에서도 그 방식을 꺼내 써 볼 수 있어요.'],6);
   P.push(p3);}
  // 문단 4
  {const k0=s.fs[0],o=(STR.ai[k0]||STR.pp[k0]).o;
   let p4=pick(['어떤 강점이든 지나치면 걸림돌이 될 수 있어요. ','강점도 지나치게 쓰면 걸림돌이 될 수 있어요. '],7)+K(k0)+eul(k0)+' 과용하면 '+esc(o);
   if(s.more.length)p4+=' '+KS(s.more)+eun(s.more[s.more.length-1])+(s.more.some(x=>s.hs.includes(x))?' 더 활용해 보고 싶다고 고른 강점이에요.':pick([' 더 활용해 보고 싶다고 고른 강점이에요.',' 이번에 새로 꺼내 보고 싶은 강점이에요.'],8));
   if(ok(s.reflect))p4+=' '+pick(['강점을 모아 놓고 보니 이런 생각이 들었다고 했어요. ','모아 놓은 강점을 보고는 이렇게 적었어요. '],9)+Q(s.reflect);
   P.push(p4);}
  return P;   // 문단 네 개. 첫 문단도 본문과 같은 크기로 표시
}
function wheel(s){
  const R=80,cx=130,cy=120,pt=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)].map(n=>n.toFixed(2));
  let g='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="var(--soft)"/>',lab='';
  AREAS.forEach((ar,i)=>{const a0=-Math.PI/2+i*2*Math.PI/AREAS.length,a1=a0+2*Math.PI/AREAS.length,v=s.scores[i];
    const fill=ar===s.focus?'#E8684A':ar===s.high?'#2B4A7A':'#9DB3CF';
    if(v==null){const[p,q]=[pt(R,a0),pt(R,a1)];g+='<path d="M'+cx+' '+cy+' L'+p+' A'+R+' '+R+' 0 0 1 '+q+' Z" fill="#B8C0CC" opacity=".55"/>'}
    else if(v>0){const r=R*v/10,[p,q]=[pt(r,a0),pt(r,a1)];g+='<path d="M'+cx+' '+cy+' L'+p+' A'+r+' '+r+' 0 0 1 '+q+' Z" fill="'+fill+'"/>'}
    const[x,y]=pt(R+18,(a0+a1)/2);lab+='<text x="'+x+'" y="'+y+'" font-size="11" text-anchor="middle" dominant-baseline="middle" fill="var(--sub)">'+SHORT[i]+'</text>';
    const[lx,ly]=pt(R,a0);g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+lx+'" y2="'+ly+'" stroke="var(--card)" stroke-width="1.5"/>'});
  return '<svg viewBox="0 0 260 240" role="img" aria-label="나의 AX 라이프휠">'+g+lab+'</svg>';
}

function chips(s){
  const c=(arr,cls)=>arr.map(x=>'<span class="chip '+cls+'">'+esc(x)+'</span>').join('');
  return '<div class="chips"><div class="ct">나의 강점</div>'+
  '<div class="cr"><span class="cl">'+esc(s.focus)+'에서 활용할 강점</span>'+c(s.fs,'on')+'</div>'+
  (s.more.length?'<div class="cr"><span class="cl">더 써 보고 싶은 강점</span>'+c(s.more,'more')+'</div>':'')+
  '<div class="cr"><span class="cl">'+esc(s.high)+(s.high===s.focus?'에서 지금 쓰고 있는 강점':'에서 쓰고 있는 강점')+'</span>'+c(s.hs,'off')+'</div>'+'</div>';
}
function startCard(s){
  const sc=score(s,s.focus);
  return '<section class="start"><div class="card a" style="border-radius:16px;border-bottom:1px solid var(--line)"><div class="lbl">월요일 AX 라이프휠과 수요일 강점 카드를 엮어 읽어 보면</div><h2 style="margin:4px 0 14px;font-size:22px">나의 출발점</h2>'+
  '<div class="wheelrow"><div class="wheel">'+wheel(s)+'<div class="wheelcap"><span style="color:#B4462C;font-weight:700">★ 더 집중하고 싶은 영역</span> <b>'+esc(fmtS(s,s.focus))+'</b><br><span class="lbl">가장 만족하는 영역</span> <b>'+esc(fmtS(s,s.high))+'</b></div>'+chips(s)+'</div>'+
  '<div class="story">'+reading(s).map((p,i)=>'<p'+(i===0?' class="lead"':'')+'>'+p+'</p>').join('')+'</div></div></div></section>';
}
const FIELDS={a1:'관심 있는 일',a2:'원하는 목표',a3:'목표에 다가가기 위해 배울 것',e1:'해볼 과업과 기한',e2:'AI가 도울 일',e3:'내가 직접 판단할 일',e4:'결과를 함께 나눌 사람',v:'나의 AX 비전'};
const STEP_OF={a1:1,a2:2,a3:2,e1:3,e2:3,e3:3,e4:3,v:4};
const PHA={"배움": {"a1": "전공 수업 내용을 시험이 끝나도 남는 내 지식으로 만드는 공부 방법", "a2": "기말까지 매 수업 개념 정리 노트를 빠짐없이 완성하기", "a3": "내 생각을 짧게 정리하는 법, AI 답의 근거를 확인하는 법", "e1": "2주 챌린지 · 매 수업 뒤 개념 하나를 내 말로 설명해 보고, AI에게 빠진 점 확인받기", "e2": "내 설명에서 틀리거나 빠진 부분 짚어 주기", "e3": "AI가 짚은 것이 맞는지 교재로 확인하고, 받아들일지 정하기", "e4": "같은 수업 친구와 서로의 설명을 들어 보고 질문하기"}, "진로 준비": {"a1": "브랜드 마케터가 실제로 어떤 일을 하고, 어떤 성과로 평가받는지", "a2": "12월 안에 관심 직무 인턴십 세 곳의 지원서를 완성해 제출하기", "a3": "현직자가 무엇을 기준으로 판단하는지, 고객 반응을 읽는 법", "e1": "한 달 프로젝트 · 관심 직무 채용 공고 4개를 AI로 정리하고 현직자 글과 비교하기 (12월 31일까지)", "e2": "채용 공고에서 하는 일과 필요한 역량을 표로 정리하기", "e3": "정리한 내용이 정말 나에게 맞는 일인지, 내 경험과 어떻게 이어지는지", "e4": "같은 직무를 준비하는 친구와 표를 나누고, 서로 빠진 점 찾아 주기"}, "일": {"a1": "카페 아르바이트에서 손님 응대와 재고 관리를 더 수월하게 하는 방법", "a2": "이번 달 안에 손님이 자주 묻는 질문 10개와 답을 정리한 응대 메모 만들기", "a3": "손님이 자주 묻는 것을 읽는 법, 일하는 순서를 정리하는 법", "e1": "한 달 프로젝트 · 근무가 끝날 때마다 받은 질문을 적고, AI와 응대 메모로 정리해 보기", "e2": "적어 둔 질문을 비슷한 것끼리 묶고 답 초안 쓰기", "e3": "가게 규칙에 맞는 답인지, 실제로 써도 되는지 확인하기", "e4": "같이 일하는 동료와 메모를 나누고, 빠진 질문 보태기"}, "관계": {"a1": "가족·친구에게 마음을 전하는 메시지를 내 말투로 분명하게 쓰는 방법", "a2": "이번 달 안에 미뤄 둔 고마움이나 사과 메시지 세 개 보내기", "a3": "상대와 상황에 맞게 말을 고르는 법, 내 말투의 특징", "e1": "2주 챌린지 · 중요한 메시지는 내가 먼저 쓰고, AI에게는 어색한 곳만 점검받기", "e2": "오해받을 만한 표현이나 어색한 문장 찾아 주기", "e3": "AI가 고친 표현을 쓸지, 내 말투를 지킬지", "e4": "친한 친구에게 전후 메시지를 보여 주고 어떤 게 나답게 느껴지는지 묻기"}, "생활": {"a1": "한 달 생활비를 계획대로 쓰는 방법", "a2": "12월 한 달 동안 매주 일요일에 지출을 정리하고 예산과 비교하기", "a3": "지출을 항목별로 나누는 법, 광고와 정보를 구별하는 법", "e1": "한 달 프로젝트 · 결제 내역을 AI로 항목별로 정리하고, 다음 주 예산 세우기", "e2": "결제 내역을 항목별로 묶고 합계 내기", "e3": "어느 지출을 줄일지, 다음 주 예산을 얼마로 할지", "e4": "자취하는 친구와 아낀 방법을 나누기"}, "여가": {"a1": "취미로 하는 그림·사진을 꾸준히 이어 가는 방법", "a2": "석 달 동안 작품 30개를 완성해 내 기록장에 모으기", "a3": "내 작업의 기준(색깔, 분위기)을 말로 정리하는 법, AI 결과를 고르는 눈", "e1": "100일 프로젝트 · 매일 AI와 아이디어 세 개를 내고, 하나를 내 방식으로 완성하기", "e2": "주제와 구도 아이디어 내기", "e3": "세 아이디어 중 무엇이 내 색깔에 맞는지 고르고 다듬기", "e4": "같은 취미를 가진 사람들에게 작업 과정을 공유하고 반응 듣기"}, "참여": {"a1": "동아리 행사에 더 많은 사람이 오게 하는 홍보 방법", "a2": "행사 2주 전부터 채널 세 곳에 홍보물 6개 올리기", "a3": "사람들이 반응하는 홍보 문구와 채널, 지난 행사 반응을 읽는 법", "e1": "한 달 프로젝트 · 다음 행사 홍보물 세 가지를 AI와 만들어 보고 반응 비교하기", "e2": "홍보 문구 후보 만들기, 채널별 게시 일정 정리하기", "e3": "어떤 문구가 우리 동아리다운지, 반응을 보고 다음에 무엇을 바꿀지", "e4": "운영진과 반응 결과를 나누고, 다음 행사에 쓸 방법 정하기"}};
let PH={};
const PHV='예시) 다른 사람의 이야기를 잘 듣고 엮는 힘을 살려, AI가 만든 결과 속에서도 사람에게 정말 필요한 것을 찾아내는 사람으로 성장하고 싶다';
const IDEAS='<div class="ideas"><p>이런 모양으로 해 볼 수 있어요</p><ul><li><b>100일 프로젝트</b> · 매일 AI와 영어 문장 하나를 만들고, 내 말로 다시 써 보기</li><li><b>한 달 프로젝트</b> · 관심 직무 채용 공고 4개를 AI로 정리하고, 현직자 글과 비교해 보기</li><li><b>2주 챌린지</b> · 과제마다 내 초안을 먼저 쓰고, AI에게는 피드백만 받기</li><li><b>방학 프로젝트</b> · 동아리 홍보물 하나를 기획부터 완성까지 AI와 나눠 만들어 보기</li><li><b>이번 주 한 번</b> · 조별 과제 회의록 정리를 AI에게 맡기고, 결정 사항은 내가 확인하기</li></ul></div>';
function ta(id,d,label,hint,ph,extra){return '<div class="axfield"><label for="f-'+id+'">'+label+'</label>'+(hint?'<span class="axhint">'+hint+'</span>':'')+(extra||'')+'<textarea id="f-'+id+'" data-k="'+id+'" placeholder="'+esc(ph||PH[id]||'')+'">'+esc(d[id])+'</textarea></div>'}
function lookBack(s){return '<details class="look"><summary>나의 출발점 다시 보기</summary>'+startCard(s)+'</details>'}
function finished(s,d,editable){
  const miss=Object.keys(FIELDS).filter(k=>!d[k].trim());
  const v=(k)=>d[k].trim()?'<div class="val">'+esc(d[k])+'</div>':'<div class="val none">아직 쓰지 않았어요</div>';
  const warn=editable&&miss.length?'<div class="warn">빈칸이 있어요: '+miss.map(k=>'<button type="button" data-go="'+STEP_OF[k]+'">'+FIELDS[k]+'</button>').join(', ')+'</div>':'';
  const aiS=s.fs.filter(x=>AIK.includes(x)),ppS=s.fs.filter(x=>PPK.includes(x));
  return warn+(editable?'<p class="draftnote">오늘 쓴 AX 캔버스는 초안이에요. 여기에 MIS 관점을 더해 최종본을 직접 완성해 제출합니다.</p>':'')+'<div class="cv"><div class="vision"><h2>나의 AX 비전 <span style="font-size:15px;font-weight:500;color:#AFC0D8">· 자기 선언문</span></h2><div class="vq">AI로 일이 바뀌는 시대에, 나는 어떤 기여를 하는 사람으로 성장하고 싶은가?</div><div class="vt">'+esc(d.v)+'</div></div>'+
  startCard(s)+
  '<div class="three"><div class="card ca"><h3>관심 있는 일</h3><p class="q" style="font-size:16px"><span class="hl">'+esc(s.focus)+'</span>에서 AI와 함께 더 탐색해 보고 싶은 일이나 문제</p>'+v('a1')+'</div>'+
  '<div class="card cb"><h3>원하는 변화와 배움</h3><div class="lbl">원하는 목표</div>'+v('a2')+'<div class="lbl">목표에 다가가기 위해 배울 것</div>'+v('a3')+'</div>'+
  '<div class="card exp ce"><h3>AI와 해볼 실험</h3><div class="lbl">해볼 과업과 기한</div>'+v('e1')+'<div class="lbl">AI가 도울 일</div>'+v('e2')+'<div class="lbl">내가 직접 판단할 일'+(aiS.length?' ('+esc(list(aiS))+')':'')+'</div>'+v('e3')+'<div class="lbl">결과를 함께 나눌 사람'+(ppS.length?' ('+esc(list(ppS))+')':'')+'</div>'+v('e4')+'</div></div>'+
  (editable?'<p class="lbl" style="text-align:center">저장한 내용은 언제든 수정할 수 있어요.</p>':'')+
  '</div>';
}
// ==== end verbatim ====

const KEYS=Object.keys(FIELDS); // a1 a2 a3 e1 e2 e3 e4 v
const blankCanvas=()=>Object.fromEntries(KEYS.map(k=>[k,'']));
// 사이트 저장값 → 테스트 페이지의 학생 객체 모양
// lw: ax_lifewheel 기록, sc: ax_strengthcard 기록. 둘 중 하나라도 없으면 scores:null (기록 없음 화면)
function makeStudent(person,lw,sc){
  const base={name:String(person.full_name||''),no:String(person.student_number||'')};
  if(!lw||!sc)return Object.assign(base,{scores:null});
  let fs=(sc.br||[]).slice(),more=(sc.ex||[]).slice();
  if(!fs.length){fs=more;more=[]} // 활용할 강점 없이 '더 활용해 보고 싶은 강점'만 고른 경우: 그 강점을 활용할 강점으로 쓴다
  return Object.assign(base,{scores:LW.scoresArr(lw.scores),high:LW.nameOf(sc.high_area),focus:LW.nameOf(sc.focus_area),
    wish:lw.focus_answer||'',hs:(sc.hi||[]).slice(),fs,more,change:sc.tg||'',reflect:sc.rf||''});
}
const canvasOf=rec=>{const d=blankCanvas();if(rec)KEYS.forEach(k=>{if(typeof rec[k]==='string')d[k]=rec[k]});return d};
function closedHTML(){injectCSS();return '<div class="axc"><div class="wrap"><div class="axtop"><h1>나의 AX 캔버스</h1></div><div class="card"><p>수요일 수업 시간에 열립니다.</p></div></div></div>'}

// ---------- 학생 화면 ----------
// opts.student: makeStudent() 결과 / opts.record: ax_canvas 기록 / opts.draft: 같은 접속 중 상태
// opts.save(data) → {ok, updated_at, code} / opts.onSaved(data, r) / opts.onClosed()
function mount(el,opts){
  injectCSS();
  const s=opts.student,d=canvasOf(opts.record);
  let step=0,dirty=false,saving=false,timer=null,rev=0,msg='';
  if(opts.draft){Object.assign(d,opts.draft.d);step=opts.draft.step||0;dirty=!!opts.draft.dirty}
  el.innerHTML='<div class="axc"></div>';
  const root=el.firstChild,$=sel=>root.querySelector(sel);
  const setMsg=t=>{msg=t;const m=$('#axc-saved');if(m)m.textContent=t};
  function schedule(){clearTimeout(timer);timer=setTimeout(()=>{timer=null;save()},900)}
  async function save(){
    if(!dirty||saving)return true;
    saving=true;dirty=false;const my=rev,snap=Object.assign({},d);
    let r=null;try{r=await opts.save(snap)}catch(e){r=null}
    saving=false;
    if(r&&r.ok){opts.onSaved&&opts.onSaved(snap,r);if(rev!==my){dirty=true;schedule()}else setMsg('자동 저장됨');return true}
    if(r&&r.code==='closed'){opts.onClosed&&opts.onClosed();return false}
    dirty=true;setMsg('저장 실패 · 인터넷 연결을 확인해 주세요');clearTimeout(timer);timer=setTimeout(()=>{timer=null;save()},4000);return false;
  }
  async function flush(){clearTimeout(timer);timer=null;while(saving)await new Promise(r=>setTimeout(r,100));return save()}
  function student(){
    PH={v:PHV};if(s.focus&&PHA[s.focus])for(const k in PHA[s.focus])PH[k]='예시) '+PHA[s.focus][k];
    if(!s.scores){return '<div class="wrap"><div class="axtop"><h1>나의 AX 캔버스</h1><div class="axwho">'+esc(s.name)+' · '+esc(s.no)+'</div></div><div class="card empty"><p class="q" style="margin-top:0">아직 AX 라이프휠과 강점 카드 기록이 없어요.</p><p>AX 캔버스는 월요일 AX 라이프휠과 수요일 강점 카드에서 쓴 답을 바탕으로 써요. 먼저 두 활동을 마쳐 주세요.</p></div></div>'}
    const aiS=s.fs.filter(x=>AIK.includes(x)),ppS=s.fs.filter(x=>PPK.includes(x));
    let body='';
    if(step===0)body=startCard(s);
    const nm=esc(s.name)+' 님',Fh='<span class="hk">'+esc(s.focus)+'</span>',Q=t=>'<span class="quote">“'+esc(t)+'”</span>',KS=a=>a.map(x=>'<b>'+esc(x)+'</b>').join(', '),iga=w=>bat(w)?'이':'가',eun=w=>bat(w)?'은':'는';
    const lead=t=>'<div class="leadin">'+t+'</div>';
    if(step===1)body='<section class="card"><h2 style="margin:0 0 10px;font-size:22px">관심 있는 일</h2>'+lead(ok(s.wish)
      ? nm+'은 '+Fh+'에서 AI와 함께하는 방식이 어떻게 달라지면 좋을지 이렇게 적었어요. '+Q(s.wish)+'<br>여기에서 출발해 볼까요?'
      : nm+'은 더 집중하고 싶은 영역으로 '+Fh+(bat(s.focus)?'을':'를')+' 골랐어요.<br>여기에서 출발해 볼까요?')+'<p class="q">'+Fh+'에서 AI와 함께 더 탐색해 보고 싶은 일이나 문제는 무엇인가요?</p>'+ta('a1',d,'관심 있는 일')+'</section>';
    if(step===2)body='<section class="card"><h2 style="margin:0 0 10px;font-size:22px">원하는 변화와 배움</h2>'+lead((ok(s.change)
      ? nm+'의 강점 '+KS(s.fs)+iga(s.fs[s.fs.length-1])+' '+Fh+'에서 제대로 발휘되면, 이런 모습이 될 거라고 했어요. '+Q(s.change)
      : nm+'은 '+Fh+'에서 활용할 강점으로 '+KS(s.fs)+(bat(s.fs[s.fs.length-1])?'을':'를')+' 골랐어요.')+(d.a1.trim()?'<br>그리고 더 탐색해 보고 싶은 일로 이것을 골랐지요. '+Q(d.a1):''))+'<p class="q">그 변화에 다가가기 위해, 어떤 목표를 세우고 무엇을 배워 볼까요?</p>'+ta('a2',d,'원하는 목표','내 힘으로 해낼 수 있는 결과를, 기한이나 숫자와 함께 써 보세요.',PH.a2)+ta('a3',d,'목표에 다가가기 위해 배울 것','',PH.a3)+'</section>';
    if(step===3)body='<section class="card"><h2 style="margin:0 0 10px;font-size:22px">AI와 해볼 실험</h2>'+lead((d.a2.trim()?nm+'이 세운 목표는 이거예요. '+Q(d.a2)+'<br>':'')+(d.a3.trim()?'그러기 위해 이것을 배워 보려고 해요. '+Q(d.a3)+'<br>':'')+'이제 작게 시험해 볼 차례예요. '+KS(s.fs)+' 같은 '+nm+'의 강점이 쓰일 실험을 떠올려 보세요.')+'<p class="q">그 배움을 작은 실험으로 시험해 본다면?</p>'+ta('e1',d,'해볼 과업과 기한','기간을 정해 작게 시작해 보세요.',PH.e1,IDEAS)+ta('e2',d,'AI가 도울 일')+ta('e3',d,'내가 직접 판단할 일','이 실험에서 내 강점은 어디에서 쓰일까요? (AI와 일하는 나에서 고른 강점 어느 것이든)')+ta('e4',d,'결과를 함께 나눌 사람','누구와 어떻게 나눌까요? (함께 배우는 나에서 고른 강점 어느 것이든)')+'</section>';
    if(step===4)body='<section class="card"><h2 style="margin:0 0 10px;font-size:22px">나의 AX 비전</h2>'+lead('<b>'+nm+'은 '+KS(s.fs)+(bat(s.fs[s.fs.length-1])?'을':'를')+' 살려,</b> '+Fh+'에서 '+(d.a1.trim()?Q(d.a1)+'에 관심을 두고, ':'')+(d.e1.trim()?'이런 실험을 해 보기로 했지요. '+Q(d.e1):'작은 실험을 해 보기로 했지요.')+'<br>이 모든 것을 한 문장으로 모아 볼까요?')+'<p class="q">AI로 일이 바뀌는 시대에, 나는 어떤 기여를 하는 사람으로 성장하고 싶은가?</p>'+ta('v',d,'나의 AX 비전')+'</section>';
    if(step===5)body=finished(s,d,true);
    const last=5;
    if(step>=1&&step<=4)body+=lookBack(s);
    return '<div class="wrap'+(step===5?' wide':'')+'"><div class="axtop"><h1>'+(step===5?'나의 AX 캔버스 (초안)':'나의 AX 캔버스')+'</h1><div class="axwho">'+esc(s.name)+' · '+esc(s.no)+'</div></div>'+body+
    '<div class="axsaved" id="axc-saved" role="status" aria-live="polite"></div><div class="nav"><button class="btn" id="axc-prev" type="button"'+(step===0?' disabled':'')+'>이전</button>'+(step===last?'<button class="btn primary" id="axc-pdf" type="button">PDF로 저장</button>':'<button class="btn primary" id="axc-next" type="button">'+(step===4?'저장하고 캔버스 보기':'다음')+'</button>')+'</div></div>';
  }
  function render(){
    root.innerHTML=student();
    setMsg(msg);
    root.querySelectorAll('textarea[data-k]').forEach(t=>t.addEventListener('input',()=>{d[t.dataset.k]=t.value;dirty=true;rev++;schedule()}));
    const p=$('#axc-prev'),n=$('#axc-next');
    const move=k=>{step=k;if(!dirty)msg='';render();window.scrollTo(0,0)};
    if(p)p.onclick=()=>move(Math.max(0,step-1));
    if(n)n.onclick=async()=>{if(step===4){n.disabled=true;await flush()}move(Math.min(5,step+1))};
    root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>move(+b.dataset.go));
    // 완성 화면 'PDF로 저장': 캔버스만 인쇄하고, 파일 이름에 '초안'을 넣는다 (교수자 12/2)
    const pdf=$('#axc-pdf');
    if(pdf)pdf.onclick=async()=>{pdf.disabled=true;await flush();pdf.disabled=false;
      const old=document.title;document.title='AX캔버스_초안_'+s.name+'_'+s.no;const cp=document.createElement('div');cp.className='axc axc-printcopy';cp.innerHTML=root.innerHTML;document.body.appendChild(cp);document.body.classList.add('axc-print');
      const done=()=>{document.title=old;document.body.classList.remove('axc-print');cp.remove();removeEventListener('afterprint',done)};
      addEventListener('afterprint',done);setTimeout(()=>window.print(),50)};
  }
  render();
  return {isDirty:()=>dirty||saving||!!timer,flush,draft:()=>({d:Object.assign({},d),step,dirty})};
}

window.AXCANVAS={ok,AREAS,AIK,PPK,FIELDS,KEYS,esc,score,fmtS,patterns,reading,startCard,finished,makeStudent,canvasOf,injectCSS,closedHTML,mount};
})();
