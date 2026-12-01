// 13주차 강점카드 — 학생 화면(journal/)과 교수자 화면(strengthcard-admin/)이 함께 쓰는 코드
// 화면 흐름·문장·카드 데이터는 테스트 페이지 strengthcard_test_v2.html(2026-12-01, 강점카드 사이트수정지시서 v1.3 기준)과 같게 둔다.
// 문구를 바꾸려면 교수자에게 먼저 묻는다. 영역은 라이프휠(lifewheel.js)의 이름·저장 코드를 그대로 쓴다.
(function(){
const LW=window.LIFEWHEEL;
const {esc,fmt}=LW;

// ---------- 카드 24장 (강점카드 데이터 기준 문서 v1.4 1절) ----------
const G=[
 {key:'g1',rep:'r1',line:'t1',cls:'g1',name:'AI와 일하는 나',short:'AI와 일하는 나',
  desc:'나 혼자 발휘하는 강점입니다. AI와 함께 일할 때 나에게서 저절로 나오는 모습을 골라 보세요.',
  label:'AI와 함께 일할 때 이렇게 발휘돼요',ask:'AI와 일할 때 이 강점이 드러난 장면은?',
  cards:[
  ['계획','일을 시작하기 전에 일하는 방식과 큰 그림을 먼저 그리는 힘','어디까지 AI에게 맡기고 어디부터 내가 할지, 일하는 방식부터 설계하게 된다'],
  ['관찰','남들이 지나치는 작은 차이를 알아보는 힘','AI 답에서 앞뒤가 맞지 않거나 어색한 부분이 먼저 눈에 들어온다'],
  ['호기심','새로운 것을 알고 싶어 하고 탐색하는 힘','AI 답을 읽다 보면 "왜 그럴까?", "다르게 보면 어떨까?" 하고 더 알고 싶은 것이 생긴다'],
  ['몰입','한 가지 일에 깊이 빠져들어 오래 집중하는 힘','막히는 지점을 AI와 함께 빨리 넘을 수 있어, 관심 있는 주제에 더 오래, 더 깊이 빠져든다'],
  ['판단력','여러 면을 따져 보고, 근거에 따라 생각을 바꿀 줄 아는 힘','AI 답이 그럴듯해도 근거부터 따져 보게 되고, 근거가 탄탄하면 내 생각도 기꺼이 바꾼다'],
  ['아이디어 발상','새로운 생각을 자유롭게 떠올리는 힘','떠오른 생각을 AI와 빠르게 펼쳐 보고, 거기서 또 다른 생각이 꼬리를 문다'],
  ['융합','서로 다른 것을 엮어 새로운 것을 만드는 힘','AI의 답, 수업에서 배운 개념, 내 경험이 하나로 엮이며 나만의 결론이 생긴다'],
  ['응용','아는 것을 새로운 상황에 맞게 바꿔 쓰는 힘','다른 데서 잘 통한 AI 활용법을 보면, 내 일에는 어떻게 바꿔 쓸지 바로 떠오른다'],
  ['신념','내가 중요하게 여기는 가치를 기준으로 일의 방향을 정하는 힘','AI가 만든 결과를 쓸 때도, 정직이나 공정처럼 내가 중요하게 여기는 가치에 맞는지 먼저 따져 본다'],
  ['도전','새롭고 어려운 일을 시도하고, 잘 안 돼도 다시 해 보는 힘','AI의 도움으로 전에는 엄두가 안 나던 일에도 손을 대 보고, 잘 안 되면 방법을 바꿔 다시 시도한다'],
  ['성취지향','목표를 세우고 끝까지 해내려는 힘','AI로 빨리 끝내는 데 그치지 않고, 목표한 수준에 이를 때까지 끝까지 다듬는다'],
  ['의사결정','여러 선택지 중 하나를 골라 그 결과를 책임지는 힘','AI가 여러 안을 내놓으면, 그중 하나를 골라 그 이유까지 분명히 말할 수 있다']]},
 {key:'g2',rep:'r2',line:'t2',cls:'g2',name:'함께 배우는 나',short:'함께 배우는 나',
  desc:'사람들 사이에서 발휘되는 강점입니다. AI 시대에는 함께 일하면서 서로의 경험을 나누고 배우며 성장합니다. 함께 일하고 배우는 사람들 속에서 나는 어떤 역할을 하는 사람인가요?',
  label:'함께 일하고 배울 때 이렇게 발휘돼요',ask:'함께 일하고 배울 때 이 강점으로 나는 어떤 역할을 하고 싶나요?',
  cards:[
  ['경청','상대의 말을 끝까지 듣고 그 뜻을 이해하는 힘','다른 사람의 이야기를 끝까지 듣고 그 의미를 이해한다'],
  ['공감','상대의 입장을 이해하는 힘','함께하는 사람이 왜 그렇게 말하고 행동하는지, 그 사람의 입장에서 먼저 이해해 본다'],
  ['표현','내 생각을 꺼내 놓는 힘','말이든 글이든 그림이든 나에게 맞는 방식으로 내 생각을 꺼내 놓는다'],
  ['공유','알게 된 것과 경험을 다른 사람과 나누는 힘','효과가 있었던 방법도, 잘 안 된 시도도 다른 사람들과 나눈다'],
  ['연결','서로 도움이 될 사람과 정보를 이어 주는 힘','누가 무엇을 잘하는지 알고, 필요한 사람끼리 이어 준다'],
  ['피드백','서로의 작업에 의견을 주고받으며 함께 나아지게 하는 힘','내 작업을 보여 주고 의견을 들어 고치고, 다른 사람의 작업에도 도움이 될 의견을 건넨다'],
  ['도움 주기','함께하는 사람에게 필요한 도움을 주는 힘','함께하는 사람이 막히거나 도움을 청하면, 기꺼이 돕는다'],
  ['갈등 조율','생각이 다를 때 함께 받아들일 길을 찾는 힘','생각이 다를 때 어느 한쪽으로 몰기보다, 모두가 받아들일 수 있는 방향을 찾게 된다'],
  ['책임감','한 말과 맡은 일을 지켜 믿음을 얻는 힘','맡은 몫은 끝까지 해내고 한 말은 지켜서, 사람들이 믿고 기댈 수 있는 사람이 된다'],
  ['동기부여','함께하는 사람들이 계속 나아가도록 북돋우는 힘','다른 사람의 작은 성공을 함께 기뻐하고 응원해, 계속 해 볼 힘을 얻게 한다'],
  ['인정','다른 사람의 기여와 좋은 점을 알아보고 말해 주는 힘','누군가에게 배운 것을 쓸 때 그 사람을 밝히고, 다른 사람이 잘한 점을 먼저 알아보고 말해 준다'],
  ['방향 정렬','함께하는 사람들의 노력이 같은 방향을 향하도록 맞추는 힘','흩어진 생각과 노력을 모아, 함께 가는 방향을 정리한다']]}];
const gOf=n=>G.findIndex(g=>g.cards.some(c=>c[0]===n));
const card=n=>{const g=G[gOf(n)];return g&&g.cards.find(c=>c[0]===n)};
const ALL=G.flatMap(g=>g.cards.map(c=>c[0]));
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c<11172&&c%28?w+a:w+b};
const SNAME={1:'AI와 일하는 나 카드 고르기',2:'함께 배우는 나 카드 고르기',3:'잘되는 영역의 강점',4:'집중하고 싶은 영역의 강점',5:'나의 강점 돌아보기'};
const LIM={hi:3,br:3,ex:2};

// ---------- 스타일 (.skc 안에서만 적용. 테스트 페이지의 밝은 화면 색 그대로) ----------
const CSS=`
.skc{--bg:#f6f5f1;--paper:#ffffff;--ink:#1d1c22;--sub:#5b5a63;--line:#e3e1da;--ind:#4b3fa8;--indf:rgba(75,63,168,.12);--cor:#b8461f;--corf:rgba(200,80,42,.12);--err:#b3261e;--on:#fff;color:var(--ink);font-size:16px;line-height:1.6}
.skc *{box-sizing:border-box;min-width:0}
.skc .crumb{font-size:13px;color:var(--sub)}
.skc h1.skc-title{font-size:clamp(26px,5vw,34px);line-height:1.15;margin:4px 0 16px;font-weight:700}
.skc .card{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:20px clamp(16px,3vw,28px);margin:0 0 16px}
.skc .card h2{font-size:20px;margin:0 0 6px;font-weight:600}
.skc .hint{color:var(--sub);font-size:14px;margin:4px 0;line-height:1.6}
.skc p{margin:6px 0}
.skc .g1{--gc:var(--ind);--gf:var(--indf)}.skc .g2{--gc:var(--cor);--gf:var(--corf)}
.skc .gname{color:var(--gc);font-size:14px;font-weight:600;margin:0}
.skc .pin{position:sticky;top:0;z-index:3;background:var(--paper);padding:10px 0 8px;margin:0 0 4px}
.skc .tray{display:flex;gap:6px;align-items:center;background:var(--gf);border-radius:12px;padding:8px 10px;min-height:58px}
.skc .tray .cnt{font-weight:600;color:var(--gc);font-variant-numeric:tabular-nums;flex:none;width:2.4em}
.skc .tray .chip,.skc .tray .slot{flex:1 1 0;min-height:40px;border-radius:999px;font-size:15px;padding:4px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.skc .tray .chip{background:var(--gc);color:var(--on);border:0;font-weight:500;white-space:normal;line-height:1.2;word-break:keep-all;border-radius:20px}
@media(max-width:480px){.skc .tray .chip{font-size:14px}}
.skc .tray .slot{border:1.5px dashed var(--gc);color:var(--sub);display:flex;align-items:center;justify-content:center;opacity:.7}
.skc .view{border:1.5px solid var(--line);border-radius:12px;padding:12px 16px;margin-top:8px;min-height:226px}
@media(min-width:640px){.skc .view{min-height:168px}}
.skc .view.has{border-color:var(--gc)}
.skc .view .top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.skc .view h3{font-size:20px;margin:0;color:var(--gc)}
.skc .view .top button{flex:none;padding:8px 16px}
.skc .view .full{font-size:13px;line-height:1.35;color:var(--sub);text-align:right;max-width:15em}
.skc .view .mean{font-size:15px;margin:4px 0 8px}
.skc .view .ph{color:var(--sub);font-size:15px;margin:0;padding-top:70px;text-align:center}
@media(min-width:640px){.skc .view .ph{padding-top:50px}}
.skc .deck{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
@media(min-width:640px){.skc .deck{grid-template-columns:repeat(4,minmax(0,1fr))}}
.skc .sc{border:1.5px solid var(--line);border-radius:12px;background:var(--paper);overflow:hidden}
.skc .sc .face{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:66px;border:0;background:transparent;color:var(--ink);font-size:17px;font-weight:600;padding:8px 6px;border-radius:0;text-align:center;line-height:1.3;word-break:keep-all}
.skc .sc.sel{border-color:var(--gc)}
.skc .sc.sel .face{background:var(--gc);color:var(--on)}
.skc .sc.sel .face::before{content:"✓"}
.skc .sc.look{box-shadow:0 0 0 3px var(--gf);border-color:var(--gc)}
.skc .sc.moretile{border:1.5px dashed var(--gc,var(--ind));background:var(--gf,var(--indf))}.skc .sc.moretile .face{color:var(--gc,var(--ind));font-size:15px;line-height:1.3}
.skc .sc.rest .face{font-weight:500}
.skc-tip{position:fixed;z-index:50;max-width:260px;background:#1d1c22;color:#fff;font-size:14px;line-height:1.45;padding:8px 12px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.18);pointer-events:none;word-break:keep-all}
.skc .sc.mk .face::after{content:"";width:7px;height:7px;border-radius:50%;background:currentColor;margin-left:4px;opacity:.7;flex:none}
.skc .mean{font-size:15px;margin:2px 0 10px}
.skc .scene{border-left:3px solid var(--gc);padding:2px 0 2px 12px;margin:0 0 12px}
.skc .scene b{display:block;font-size:13px;color:var(--sub);font-weight:500}
.skc textarea{font:inherit;font-size:16px;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:10px 12px;width:100%;min-height:76px;resize:vertical;line-height:1.55}
.skc textarea:focus,.skc button:focus-visible{outline:2px solid var(--ind);outline-offset:2px;border-color:var(--ind)}
.skc button{font:inherit;font-weight:500;border-radius:10px;padding:10px 20px;min-height:44px;cursor:pointer;border:1px solid var(--ind);background:var(--paper);color:var(--ind)}
.skc button.main{background:var(--gc,var(--ind));border-color:var(--gc,var(--ind));color:var(--on)}
.skc button:disabled{opacity:.45;cursor:default}
.skc .pager{display:flex;justify-content:space-between;gap:10px;margin-top:18px}
.skc .errbox{border:1px solid var(--err);border-radius:12px;padding:10px 14px;margin:0 0 12px;color:var(--err);font-size:15px}
.skc .meaning{background:var(--corf);border-radius:12px;padding:10px 14px;margin:0 0 4px}
.skc .meaning b{font-size:18px;color:var(--cor);display:block}
.skc .fig{position:relative;width:100%;max-width:440px;margin:0 auto;aspect-ratio:460/380}
.skc .fig svg{position:absolute;inset:0;width:100%;height:100%}
.skc .legend2{text-align:center;font-size:13px;color:var(--sub);margin:0 0 6px}.skc .legend2 .lb{display:inline-block;width:14px;height:12px;border:2.5px solid var(--ind);border-radius:2px;vertical-align:-1px;margin-right:5px}
.skc .part{border-top:1px solid var(--line);margin-top:20px;padding-top:6px}
.skc .board{display:grid;grid-template-columns:minmax(0,6.5em) minmax(0,1fr) minmax(0,1fr);gap:8px;margin:12px 0}
.skc .bh{font-size:14px;font-weight:600;color:var(--gc);padding:0 4px}
.skc .rh{display:flex;flex-direction:column;justify-content:center;font-size:15px}.skc .rh span{font-size:12px;color:var(--sub);line-height:1.35;margin-top:2px}
.skc .bc{border:1.5px solid var(--gc);border-radius:12px;padding:10px 12px;background:var(--paper);word-break:keep-all}
.skc .bc .v{font-size:19px;font-weight:600;color:var(--gc)}.skc .bc .t{font-size:14px;margin-top:4px;line-height:1.45}.skc .bc .miss{color:var(--err);font-size:14px}
@media(max-width:480px){.skc .board{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.skc .board>div:first-child{display:none}.skc .rh{grid-column:1/-1;flex-direction:row;justify-content:flex-start;gap:8px;align-items:baseline;margin-top:6px}}
.skc .actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}
.skc .status{color:var(--sub);font-size:14px}
.skc .qb2{font-size:17px;font-weight:600;margin:18px 0 4px;line-height:1.45}
.skc .lst{font-weight:600}.skc .sub2{font-size:13px;color:var(--sub);font-weight:400}
.skc [hidden]{display:none!important}
`;
function injectCSS(){if(document.getElementById('skc-style'))return;const s=document.createElement('style');s.id='skc-style';s.textContent=CSS;document.head.appendChild(s)}

const HEAD='<div class="crumb">MIS Learning Hub › My AX Workspace › 13주차 워크숍</div><h1 class="skc-title">나의 강점 카드</h1>';
function closedHTML(){injectCSS();return '<div class="skc">'+HEAD+'<section class="card"><p>수요일 수업 시간에 열립니다.</p></section></div>'}
// 라이프휠을 저장하지 않은 학생에게 3~5단계 대신 보이는 문장 (교수자 12/1 확인)
const NO_LW='먼저 AX 라이프휠을 저장해 주세요. 이 단계는 월요일 AX 라이프휠을 바탕으로 이어집니다.';

// ---------- 휠 (테스트 페이지 wheel() 그대로, 영역은 라이프휠 순서) ----------
const AREAS=LW.NAMES.map(n=>[n]);
const CX=200,CY=200,RR=120;
const STEP=360/AREAS.length;
const pt=(i,r)=>{const a=(-90+STEP*i)*Math.PI/180;return[CX+r*Math.cos(a),CY+r*Math.sin(a)]};
function wheel(svg,scores,focus,mark){
  const wedge=(i,r)=>{const[a1,b1]=pt(i-.5,r),[a2,b2]=pt(i+.5,r);return `M${CX},${CY} L${a1},${b1} A${r},${r} 0 0 1 ${a2},${b2} Z`};
  let s='';
  scores.forEach((v,i)=>{if(v>0)s+=`<path d="${wedge(i,RR*v/10)}" fill="var(--ind)" opacity=".75"/>`});
  [2,4,6,8,10].forEach(k=>{s+=`<circle cx="${CX}" cy="${CY}" r="${RR*k/10}" fill="none" stroke="var(--line)"/>`});
  AREAS.forEach((_,i)=>{const[x,y]=pt(i-.5,RR);s+=`<line x1="${CX}" y1="${CY}" x2="${x}" y2="${y}" stroke="var(--line)"/>`});
  const mi=AREAS.findIndex(a=>a[0]===mark);if(mi>=0)s+=`<path d="${wedge(mi,RR)}" fill="none" stroke="var(--ind)" stroke-width="3" stroke-linejoin="round"/>`;
  AREAS.forEach(([n,sh],i)=>{const[x,y]=pt(i,RR+34),c=Math.cos((-90+STEP*i)*Math.PI/180),an=Math.abs(c)<.2?'middle':c>0?'start':'end',dy=Math.abs(c)<.2?(y<CY?-6:10):0,f=n===focus,v=scores[i];
    s+=`<text x="${x}" y="${y+dy}" text-anchor="${an}" font-size="16" font-weight="600" fill="${f?'var(--cor)':n===mark?'var(--ind)':'var(--ink)'}">${f?'★ ':''}${sh||n}</text><text x="${x}" y="${y+dy+18}" text-anchor="${an}" font-size="13" fill="var(--sub)">${v==null?'':v+'점'}</text>`});
  svg.innerHTML=s}

// ---------- 학생 화면 ----------
// opts.lifewheel: 라이프휠 DB 기록(없으면 null) / opts.record: 강점카드 DB 기록 / opts.draft: 같은 접속 중 저장 전 상태
// opts.save(payload) → {ok, updated_at, code} / opts.onSaved(payload, r) / opts.onClosed()
function mount(el,opts){
  injectCSS();
  const lw=opts.lifewheel||null;
  const WHEEL=lw?LW.scoresArr(lw.scores):[];
  const HIGH=lw?LW.nameOf(lw.high_area):'',FOCUS=lw?LW.nameOf(lw.focus_area):'';
  const blank=()=>({g1:[],g2:[],hi:[],br:[],ex:[],tg:'',rf:'',saved:''});
  let st=blank(),ui={step:0,open:'',tried:false,status:'',more:false,moreHi:false},dirty=false,busy=false;
  if(opts.draft){st=Object.assign(blank(),JSON.parse(JSON.stringify(opts.draft.st)));ui=Object.assign(ui,JSON.parse(JSON.stringify(opts.draft.ui)));dirty=!!opts.draft.dirty}
  else if(opts.record){const r=opts.record;
    st=Object.assign(blank(),{g1:r.g1||[],g2:r.g2||[],hi:r.hi||[],br:r.br||[],ex:r.ex||[],tg:r.tg||'',rf:r.rf||'',saved:fmt(r.updated_at)});
    if(st.saved)ui.step=5}
  el.innerHTML='<div class="skc">'+HEAD+'<div class="skc-stage"></div></div>';
  const root=el.querySelector('.skc'),stage=el.querySelector('.skc-stage'); // 이벤트는 이 화면 안(root)에만 붙인다 (메뉴를 오가도 겹치지 않게)

  const six=()=>[...st.g1,...st.g2];
  function errs(){const e={};
    if(st.g1.length<3)e[1]=`AI와 일하는 나에서 카드 3장을 골라 주세요. (지금 ${st.g1.length}장)`;
    if(st.g2.length<3)e[2]=`함께 배우는 나에서 카드 3장을 골라 주세요. (지금 ${st.g2.length}장)`;
    if(!st.hi.length)e[3]=`${HIGH}에서 쓰고 있는 강점을 하나 이상 골라 주세요.`;
    if(!st.br.length&&!st.ex.length)e[4]=`${FOCUS}에서 발휘할 강점을 하나 이상 골라 주세요.`;else if(!st.tg.trim())e[4]='무엇이 달라질 것 같은지 한 줄로 써 주세요.';
    if(!st.rf.trim())e[5]='모아 놓고 본 생각이나 느낌을 써 주세요.';
    return e}
  function deckHTML(names,o){
    return `<div class="deck">${names.map(n=>{const g=G[gOf(n)],sel=o.sel(n);
      return `<div class="sc ${g.cls}${sel?' sel':''}${ui.open===n?' look':''}"><button class="face" data-act="open" data-n="${esc(n)}">${n}</button></div>`}).join('')}</div>`}
  function viewHTML(o){const n=ui.open&&o.names.includes(ui.open)?ui.open:'';
    if(!n)return `<div class="view"><p class="ph">카드를 누르면 뜻과 장면이 여기에 보여요.</p></div>`;
    const c=card(n),g=G[gOf(n)],sel=o.sel(n);let btn;
    if(sel)btn=`<button data-act="pick" data-n="${esc(n)}">고르기 취소</button>`;
    else if(o.full())btn='<span class="full">3장을 다 골랐어요.<br>위에서 한 장을 빼면 고를 수 있어요</span>';
    else btn=`<button class="main" data-act="pick" data-n="${esc(n)}">고르기</button>`;
    return `<div class="view has ${g.cls}"><div class="top"><h3>${sel?'✓ ':''}${n}</h3>${btn}</div><p class="mean">${c[1]}</p><div class="scene"><b>${g.label}</b>${c[2]}</div></div>`}
  function trayHTML(list,max){
    return `<div class="tray"><span class="cnt">${list.length}/${max}</span>${Array.from({length:max},(_,i)=>list[i]?`<button class="chip" data-act="pick" data-n="${esc(list[i])}" aria-label="${esc(list[i])} 빼기">${list[i]} ×</button>`:'<span class="slot">빈 칸</span>').join('')}</div>`}
  const pager=(prev,next)=>`<div class="pager">${prev!=null?`<button data-act="go" data-s="${prev}">이전</button>`:'<span></span>'}${next!=null?`<button class="main" data-act="go" data-s="${next}">다음</button>`:''}</div>`;
  const errLine=s=>ui.tried&&errs()[s]?`<div class="errbox">${errs()[s]}</div>`:'';
  function pickStep(gi){const g=G[gi],picks=st[g.key];
    return `<section class="card ${g.cls}">${errLine(gi+1)}<p class="gname">${g.name}</p><p>${g.desc}</p>
    <p class="hint">잘해야 하는 것 말고, 쓸 때 나답고 힘이 나는 카드 3장을 고르세요.</p>
    <div class="pin">${trayHTML(picks,3)}${viewHTML({names:g.cards.map(c=>c[0]),sel:n=>picks.includes(n),full:()=>picks.length>=3})}</div>
    ${deckHTML(g.cards.map(c=>c[0]),{sel:n=>picks.includes(n)})}
    ${pager(gi,gi+2)}</section>`}
  function togDeck(k,names,mark,moreAct,rest){
    const one=(n,extra)=>{const g=G[gOf(n)],sel=st[k].includes(n),mk=mark&&mark(n);return `<div class="sc ${g.cls}${sel?' sel':''}${mk?' mk':''}${extra||''}"><button class="face" data-act="tog" data-k="${k}" data-n="${esc(n)}" aria-pressed="${sel}">${n}</button></div>`};
    return `<div class="deck">${names.map(n=>one(n)).join('')}${(rest||[]).map(n=>one(n,' rest')).join('')}${moreAct?`<div class="sc moretile"><button class="face" data-act="${moreAct}">+ 다른<br>강점 보기</button></div>`:''}</div>`}
  const notReady=()=>`<p>먼저 앞 화면에서 두 종류의 카드를 3장씩 골라 주세요.</p>`;
  const noLW=(cls,head,prev,next)=>`<section class="card${cls?' '+cls:''}">${head}<p>${NO_LW}</p>${pager(prev,next)}</section>`;
  function highStep(){if(!lw)return noLW('g1','<p class="gname">잘되는 영역에서 내 강점 확인하기</p>',2,4);
    const ok=st.g1.length===3&&st.g2.length===3;const others=ALL.filter(n=>!six().includes(n));
    return `<section class="card g1">${errLine(3)}<p class="gname">잘되는 영역에서 내 강점 확인하기</p><p class="hint">월요일에 그린 나의 AX 라이프휠</p>
    <div class="fig"><svg id="skc-lw" viewBox="-30 10 460 380" role="img" aria-label="나의 AX 라이프휠"></svg></div>
    <p class="legend2"><span class="lb"></span>만족도가 가장 높은 영역 <span style="color:var(--cor);margin-left:12px">★</span> 더 집중하고 싶은 영역</p>
    ${ok?`<p class="qb2">만족도가 가장 높은 <span style="color:var(--ind)">${HIGH}</span>에서, 나는 어떤 강점을 쓰고 있나요?</p>
    <p class="hint">앞에서 고른 내 강점 6장이에요. 다른 강점이 쓰이고 있다면 '+ 다른 강점 보기'에서 골라도 돼요. (1~3장)</p>${ui.moreHi||st.hi.some(n=>others.includes(n))?togDeck('hi',six(),null,null,others):togDeck('hi',six(),null,'moreHi')}`:notReady()}
    ${pager(2,4)}</section>`}
  function focusStep(){if(!lw)return noLW('g2','<p class="gname">집중하고 싶은 영역에서 내 강점 발휘하기</p>',3,5);
    const ok=st.g1.length===3&&st.g2.length===3;
    const cand=[...six(),...st.hi.filter(n=>!six().includes(n))];st.br=st.br.filter(n=>cand.includes(n));st.ex=st.ex.filter(n=>!cand.includes(n));
    const others=ALL.filter(n=>!cand.includes(n));
    const all=[...st.br,...st.ex];
    return `<section class="card g2">${errLine(4)}<p class="gname">집중하고 싶은 영역에서 내 강점 발휘하기</p>
    <div class="meaning"><span class="hint">월요일에 고른 더 집중하고 싶은 영역</span><b>★ ${FOCUS} <small style="font-size:14px;font-weight:500">${WHEEL[AREAS.findIndex(a=>a[0]===FOCUS)]}점</small></b></div>
    ${ok?`<p class="qb2">${FOCUS}에서 나는 어떤 강점을 활용할 수 있을까요?</p>
    <p class="hint">● 표시는 ${HIGH}에서 쓰고 있다고 고른 강점이에요. (1~3장)</p>${togDeck('br',cand,n=>st.hi.includes(n))}
    <p class="qb2">더 활용해 보고 싶은 강점이 있다면? <span class="sub2">(선택, 2장까지)</span></p>
    ${ui.more||st.ex.length?togDeck('ex',others):togDeck('ex',[],null,'more')}
    <p class="qb2">${all.length?esc(all.join('·'))+josa(all[all.length-1],'이','가').slice(-1):'이 강점이'} ${FOCUS}에서 발휘되면, 무엇이 달라질 것 같나요?</p>
    <textarea id="skc-tg" data-f="tg" placeholder="한 줄로 써 보세요">${esc(st.tg)}</textarea>
`:notReady()}
    ${pager(3,5)}</section>`}
  function saveStep(){if(!lw)return noLW('','<h2>나의 강점</h2>',4,null);
    const e=ui.tried?errs():{};const bad=Object.keys(e);
    const by=(list,gi)=>list.filter(n=>gOf(n)===gi);
    const now=st.hi,fut=[...st.br,...st.ex],rep=now.filter(n=>fut.includes(n));
    const cell=(list,gi)=>{const l=by(list,gi);return `<div class="bc ${G[gi].cls}">${l.length?`<div class="v">${l.map(n=>(rep.includes(n)&&(list===now||list===fut)?'● ':'')+esc(n)+(st.ex.includes(n)?' <span class="sub2">+더 활용</span>':'')).join('<br>')}</div>`:`<div class="sub2">—</div>`}</div>`};
    const picks=gi=>`<div class="bc ${G[gi].cls}"><div class="t lst">${esc(st[G[gi].key].join(' · '))||'<span class="miss">아직 고르지 않았어요</span>'}</div></div>`;
    return `<section class="card">${bad.length?`<div class="errbox">채우지 않은 곳이 있어요.${e[5]&&bad.length===1?' 아래 질문에 답을 써 주세요.':''}<br>${bad.filter(s=>s!=='5').map(s=>`<button data-act="go" data-s="${s}" style="margin:6px 6px 0 0;min-height:36px;padding:4px 12px;border-color:var(--err);color:var(--err)">${SNAME[s]} · ${e[s]}</button>`).join('')}</div>`:''}
    <h2>나의 강점</h2><p class="hint">정리한 강점은 AX 캔버스의 'AI와 일하는 나'와 '함께 배우는 나'로 이어집니다.</p>
    <div class="board">
     <div></div><div class="bh g1">AI와 일하는 나</div><div class="bh g2">함께 배우는 나</div>
     <div class="rh"><b>나의 강점 카드</b></div>${picks(0)}${picks(1)}
     <div class="rh"><b>지금의 나</b><span>${HIGH}에서 쓰고 있는 강점</span></div>${cell(now,0)}${cell(now,1)}
     <div class="rh"><b>앞으로의 나</b><span>★ ${FOCUS}에서 발휘할 강점</span></div>${cell(fut,0)}${cell(fut,1)}
    </div>
    ${rep.length?`<p class="hint">● 표시는 두 줄에 모두 나온 강점이에요.</p>`:''}
    ${st.tg.trim()?`<div class="meaning" style="background:var(--corf);margin:12px 0 8px"><span class="hint">${FOCUS}에서 이 강점이 발휘되면</span><div>${esc(st.tg)}</div></div>`:''}
    <div class="part">${e[5]?`<div class="errbox">${e[5]}</div>`:''}<p class="qb2">이렇게 모아 놓고 보니, 어떤 생각이나 느낌이 드나요?</p>
    <p class="hint">새롭게 알게 된 것이나 마음에 남는 것을 자유롭게 써 보세요.</p>
    <textarea id="skc-rf" data-f="rf" style="min-height:110px">${esc(st.rf)}</textarea></div>
    <p>저장한 내용은 언제든 수정할 수 있어요.</p>
    <div class="actions"><button class="main" data-act="save"${busy?' disabled':''}>저장하기</button><span class="status" role="status" aria-live="polite">${esc(statusText())}</span></div>
    ${pager(4,null).replace(/<\/div>$/,st.saved&&opts.canNext&&opts.canNext()?'<button class="main" data-act="next">다음</button></div>':'</div>')}</section>`}
  function startStep(){return `<section class="card g1"><h2>시작하기 전에</h2>
    <p>강점은 일하고 배울 때 나에게서 저절로 드러나는 생각과 행동의 방식이에요. 쓸 때 나답고 힘이 나며, 활용할수록 더욱 커집니다.</p>
    <p>카드는 두 가지 영역으로 나뉘어 있어요.</p>
    <ul style="margin:6px 0;padding-left:1.2em"><li><b style="color:var(--ind)">AI와 일하는 나</b>: AI와 함께 일할 때 나에게서 나오는 방식</li><li><b style="color:var(--cor)">함께 배우는 나</b>: 사람들과 함께 일하고 배울 때 나에게서 나오는 방식</li></ul>
    <p class="meaning" style="background:var(--indf);margin-top:12px"><b style="font-size:17px;color:var(--ind)">잘해야 하는 것 말고, 쓸 때 나답고 힘이 나는 카드를 고르세요.</b></p>
    <div class="pager"><span></span><button class="main" data-act="go" data-s="1">카드 고르기 시작</button></div></section>`}
  function render(){const s=ui.step;
    stage.innerHTML=s===0?startStep():s===1?pickStep(0):s===2?pickStep(1):s===3?highStep():s===4?focusStep():saveStep();
    const svg=stage.querySelector('#skc-lw');if(s===3&&svg)wheel(svg,WHEEL,FOCUS,HIGH)}
  // 저장한 뒤 내용을 바꾸면 '마지막 저장' 대신 아직 저장되지 않았다고 알린다 (교수자 12/2)
  const statusText=()=>ui.status||(st.saved?(dirty?'바꾼 내용이 아직 저장되지 않았어요.':'마지막 저장: '+st.saved):'');
  function go(s){ui.step=s;ui.open='';ui.status='';render();window.scrollTo({top:0,behavior:'smooth'})}

  async function save(){
    ui.tried=true;if(Object.keys(errs()).length||!lw){ui.status='';render();const eb=stage.querySelector('.errbox');if(eb)eb.scrollIntoView({behavior:'smooth',block:'center'});return false} // 빈칸 안내가 화면 위에 있어 보이지 않을 수 있으므로 그 자리로 올려 준다
    busy=true;ui.status='저장 중…';render();
    const payload={g1:st.g1,g2:st.g2,hi:st.hi,br:st.br,ex:st.ex,tg:st.tg.trim(),rf:st.rf.trim()};
    let r=null;try{r=await opts.save(payload)}catch(x){r=null}
    busy=false;
    if(r&&r.ok){st.saved=fmt(r.updated_at||new Date());dirty=false;ui.status='저장했어요 · '+st.saved;render();opts.onSaved&&opts.onSaved(payload,r);return true}
    else if(r&&r.code==='closed'){opts.onClosed&&opts.onClosed()}
    else{ui.status='저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.';render()}
    return false
  }

  root.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,n=b.dataset.n;
    if(a==='go')return go(+b.dataset.s);
    if(a==='open'){ui.open=n;render();return}
    if(a==='pick'){const g=G[gOf(n)],arr=st[g.key];
      if(arr.includes(n))st[g.key]=arr.filter(x=>x!==n);
      else if(arr.length<3){arr.push(n);arr.sort((x,y)=>g.cards.findIndex(c=>c[0]===x)-g.cards.findIndex(c=>c[0]===y))}
      ui.status='';dirty=true;render();return}
    if(a==='tog'){const k=b.dataset.k;if(st[k].includes(n))st[k]=st[k].filter(x=>x!==n);else if(st[k].length<LIM[k])st[k].push(n);else{st[k].shift();st[k].push(n)}ui.status='';dirty=true;render();return}
    if(a==='more'){ui.more=true;render();return}
    if(a==='moreHi'){ui.moreHi=true;render();return}
    if(a==='save'){save();return}
    if(a==='next'){if(busy)return;if(dirty){save().then(ok=>{if(ok&&opts.next)opts.next()});return}opts.next&&opts.next();return} // 바꾼 내용이 있으면 먼저 저장하고 넘어간다 (교수자 12/2) // 저장 화면 '다음' → AX 캔버스 (저장한 뒤, 캔버스가 열려 있을 때만, 교수자 12/1)
  });
  // 3~5단계 카드에 마우스를 올리면 카드 뜻(1절 데이터 그대로)을 띄운다. 마우스가 있는 화면에서만 (교수자 12/2)
  if(window.matchMedia&&matchMedia('(hover:hover)').matches){let tip=null;
    const hide=()=>{if(tip){tip.remove();tip=null}};
    root.addEventListener('mouseover',ev=>{const b=ev.target.closest('[data-act="tog"]');if(!b){hide();return}const c=card(b.dataset.n);if(!c)return;
      hide();tip=document.createElement('div');tip.className='skc-tip';tip.setAttribute('role','tooltip');tip.textContent=c[1];root.appendChild(tip);
      const r=b.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
      tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';
      tip.style.top=(r.top-h-8>=8?r.top-h-8:r.bottom+8)+'px'});
    root.addEventListener('mouseleave',hide);root.addEventListener('click',hide);addEventListener('scroll',hide,{passive:true})}
  root.addEventListener('input',ev=>{const f=ev.target.dataset&&ev.target.dataset.f;if(f==='tg'||f==='rf'){st[f]=ev.target.value;dirty=true;if(!busy){ui.status='';const m=stage.querySelector('.status');if(m)m.textContent=statusText()}}});
  render();
  return {isDirty:()=>dirty,draft:()=>({st:JSON.parse(JSON.stringify(st)),ui:JSON.parse(JSON.stringify(ui)),dirty})};
}

window.STRENGTHCARD={G,gOf,card,ALL,josa,esc,fmt,injectCSS,closedHTML,mount};
})();
