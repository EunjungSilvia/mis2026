// 13주차 AX 라이프휠 — 학생 워크북(journal/)과 교수자 화면(lifewheel-admin/)이 함께 쓰는 코드
// 화면 문구는 기준 화면(lifewheel_test_reference.html, 2026-11-29)과 같게 둔다. 문구를 바꾸려면 교수자에게 먼저 묻는다.
(function(){
// [화면 이름, 예시, 휠 라벨(비면 화면 이름), 정의] — 순서 고정. 슈퍼의 생애 역할(Super, 1980)을 바탕으로 재구성한 7개 영역 (교수자 11/29, 지시서 v1.8)
const A=[['배움','수업·과제·시험, 외국어·자격증, 관심 분야 공부','','새로 배우고 익히는 일 (학교 공부든 스스로 하는 공부든)'],['진로 준비','진로 탐색, 채용 정보, 자기소개서·포트폴리오, 면접','','앞으로의 진로를 찾고 지원을 준비하는 일'],['일','아르바이트, 인턴, 맡은 프로젝트','','맡아서 책임지고 하는 일'],['관계','가족·친구에게 보내는 메시지, 부탁·사과·축하 글, 관계 고민','','사람과의 관계와 대화'],['생활','생활 정보, 쇼핑, 돈 관리, 건강, 집안일','','하루하루의 생활을 꾸리고 챙기는 일'],['여가','취미, 여행, 운동, 게임, 볼거리·읽을거리, SNS','','즐기려고 하는 일'],['참여','동아리·학생회 운영, 봉사, 사회 이슈 이해','','공동체와 사회에 참여하는 일']];
// 저장 코드 (화면 이름과 같은 순서)
const CODES=['study','career','work','comm','daily','hobby','civic'];
const NAMES=A.map(a=>a[0]);
const nameOf=c=>{const i=CODES.indexOf(c);return i>=0?NAMES[i]:''};
const codeOf=n=>{const i=NAMES.indexOf(n);return i>=0?CODES[i]:null};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=t=>t?new Date(t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const IND='#4b3fa8',COR='#c8502a';

// ---------- 스타일 (.lw 안에서만 적용) ----------
const CSS=`
.lw{--bg:#f6f5f1;--paper:#fff;--ink:#1d1c22;--sub:#5b5a63;--line:#e3e1da;--ind:${IND};--indf:rgba(75,63,168,.12);--cor:${COR};--gray:#c9c7bf;--err:#b3261e;color:var(--ink);font-size:16px;line-height:1.6}
.lw *{box-sizing:border-box;min-width:0}
.lw .crumb{font-size:13px;color:var(--sub)}
.lw h1.lw-title{font-size:clamp(26px,5vw,34px);line-height:1.15;margin:4px 0 16px;font-weight:700}
.lw .card{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:20px clamp(16px,3vw,28px);margin:0 0 16px}
.lw .card h2{font-size:21px;margin:0 0 12px;font-weight:800;display:flex;gap:10px;align-items:center}
.lw .card h2 .n{background:var(--ind);color:#fff;font-size:14px;font-weight:800;border-radius:999px;padding:3px 11px;line-height:1.4;white-space:nowrap}
.lw .card.intro{background:#f3f1fd;border-color:#d9d3f6}
.lw .card.intro p{font-size:16.5px;line-height:1.75}
.lw .card.intro b{color:#2f2780}
.lw .guide{background:#fff8e6;border:1px solid #f1dfae;border-left:5px solid #e0a52a;border-radius:10px;padding:12px 16px;margin:10px 0 16px}
.lw .guide .hint{color:#5a4410;font-size:15px;margin:4px 0;line-height:1.65}
.lw .hint.tip{display:inline-block;background:#fff8e6;color:#5a4410;border-radius:8px;padding:4px 10px;font-size:14px}
.lw .savenote{background:#f3f1fd;border-radius:10px;padding:10px 14px;margin:0 0 14px!important}
.lw .q{font-weight:800;font-size:17px;margin:20px 0 8px;padding-left:12px;border-left:4px solid var(--ind);line-height:1.45}
.lw .notice{color:#c0392b;font-weight:700;font-size:15px;line-height:1.6;margin:0 0 12px;padding:10px 14px;background:#fdf0ee;border:1px solid #f3c7c0;border-radius:10px}
.lw .card h2+.q{margin-top:6px}
.lw .hint{color:var(--sub);font-size:14px;margin:4px 0;line-height:1.6}
.lw p{margin:6px 0}
.lw .split{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px;align-items:start}
.lw{container-type:inline-size}
@media(max-width:820px){.lw .split{grid-template-columns:minmax(0,1fr)}}
@container (max-width:760px){.lw .split{grid-template-columns:minmax(0,1fr)}.lw .wheelbox{position:static}.lw .fig{max-width:420px}}
.lw .wheelbox{position:sticky;top:16px}
.lw .lrow{display:grid;grid-template-columns:minmax(0,12em) minmax(0,1fr);gap:4px 12px;padding:10px 0;border-top:1px solid var(--line);align-items:center}
.lw .lrow:first-child{border-top:0}
.lw .an b{display:block;font-weight:800;font-size:17px}.lw .an span{display:block;font-size:13px;color:var(--sub);line-height:1.45}.lw .an span.ex{opacity:.8}
.lw .ctl{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}
.lw .ctl input[type=range]{flex:1 1 140px;accent-color:var(--ind);height:44px;margin:0}
.lw .ctl input.unset{opacity:.35}
.lw .ctl output{min-width:4.2em;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ind)}
.lw .ctl output.empty{color:var(--sub);font-weight:400;font-size:14px}
.lw .ctl output.na{color:var(--sub)}
.lw .chk{display:inline-flex;align-items:center;gap:6px;font-size:14px;min-height:44px;cursor:pointer}
.lw .picks .chk{font-size:15px;font-weight:600;background:#fff;border:1.5px solid #d6d2ea;border-radius:999px;padding:4px 14px 4px 10px;min-height:44px}
.lw .picks .chk:has(input:checked){background:#f3f1fd;border-color:var(--ind);color:#2f2780}
.lw .chk input{width:20px;height:20px;accent-color:var(--ind);margin:0}
@media(max-width:520px){.lw .lrow{grid-template-columns:minmax(0,1fr)}}
@container (max-width:480px){.lw .lrow{grid-template-columns:minmax(0,1fr)}}
.lw .scale{display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:600;color:#3b3570;background:#f3f1fd;border-radius:8px;padding:6px 10px;margin:2px 0 6px}
.lw select,.lw textarea{font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1.5px solid #b9b4d6;border-radius:10px;padding:11px 13px;width:100%;box-shadow:0 1px 2px rgba(40,30,110,.06)}
.lw textarea::placeholder{color:#8f8c9e}
.lw select:hover,.lw textarea:hover{border-color:var(--ind)}
.lw select{min-height:44px;max-width:22em}
.lw textarea{min-height:76px;resize:vertical;line-height:1.55}
.lw select:focus,.lw textarea:focus{border-color:var(--ind);box-shadow:0 0 0 3px rgba(75,63,168,.18)}
.lw select:focus,.lw textarea:focus,.lw input:focus-visible,.lw button:focus-visible{outline:2px solid var(--ind);outline-offset:2px}
.lw .grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}
@media(max-width:600px){.lw .grid2{grid-template-columns:minmax(0,1fr)}}
.lw .picks{display:flex;flex-wrap:wrap;gap:8px 10px;margin:6px 0 4px}
.lw .pickbox{background:#f3f1fd;border:1px solid #d9d3f6;border-radius:10px;padding:10px 14px;margin:0 0 4px}.lw .pickbox .big{font-size:20px;font-weight:700;color:var(--ind)}.lw .pickbox .big small{font-size:15px;color:var(--sub);font-weight:500;margin-left:6px}
.lw .fine{font-size:13px;color:var(--sub);margin:12px 0 0;line-height:1.5}
.lw .err{color:var(--err);font-size:14px;font-weight:700;margin:8px 0 0;background:#fdeceb;border-radius:8px;padding:8px 12px}
.lw .err:empty{display:none}
.lw button.lwb{font:inherit;font-weight:600;border-radius:10px;padding:10px 20px;min-height:44px;cursor:pointer;border:1px solid var(--ind);background:var(--paper);color:var(--ind)}
.lw button.lwb.main{background:var(--ind);color:#fff}
.lw button.lwb:disabled{opacity:.6;cursor:wait}
.lw .actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.lw .status{color:var(--sub);font-size:14px}
.lw [hidden]{display:none!important}
.lw .card.result{border:2px solid #d9d3f6}
.lw .ans{margin:10px 0;white-space:pre-wrap;word-break:break-word}.lw .ans b{display:block;font-size:13.5px;color:var(--sub);font-weight:700;white-space:normal}
.lw .sum{font-size:19px;line-height:1.65;margin:10px 0 18px;background:#f3f1fd;border-radius:12px;padding:14px 18px}.lw .sum b{color:var(--ind)}.lw .sum b.f{color:var(--cor)}
.lw .tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@media(max-width:520px){.lw .tiles{grid-template-columns:minmax(0,1fr)}}
@container (max-width:480px){.lw .tiles{grid-template-columns:minmax(0,1fr)}}
.lw .tile{border:1px solid var(--line);border-radius:12px;padding:14px 16px;background:var(--bg)}
.lw .tile.focus{grid-column:1/-1;border:2px solid var(--cor);background:var(--paper)}
.lw .tile .lb{font-size:13px;color:var(--sub);font-weight:600}
.lw .tile .nm{font-size:22px;font-weight:700;line-height:1.25;margin:2px 0 6px}
.lw .tile.focus .nm{color:var(--cor)}
.lw .meter{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--sub);font-variant-numeric:tabular-nums}
.lw .meter .tr{flex:1;max-width:140px;height:8px;border-radius:4px;background:var(--line);overflow:hidden}
.lw .meter .fl{height:100%;background:var(--ind)}.lw .tile.focus .meter .fl{background:var(--cor)}
.lw .tile .qt{margin:10px 0 0;padding-left:10px;border-left:3px solid var(--line);white-space:pre-wrap;word-break:break-word}.lw .tile.focus .qt{border-left-color:var(--cor)}
.lw .tile .qt small{display:block;color:var(--sub);font-size:12px;white-space:normal}
.lw .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.lw .chip{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:14px}.lw .chip.f{border-color:var(--cor);color:var(--cor);font-weight:600}
.lw .fig{position:relative;width:100%;max-width:480px;margin:0 auto;aspect-ratio:500/400}
.lw .fig svg{position:absolute;inset:0;width:100%;height:100%}
.lw .legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;color:var(--sub);justify-content:center;margin-top:4px}
.lw .legend i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-1px;margin-right:5px}
`;
function injectCSS(){if(document.getElementById('lw-style'))return;const s=document.createElement('style');s.id='lw-style';s.textContent=CSS;document.head.appendChild(s)}

// ---------- 휠 (칸 채우기). scores: 영역 순서 배열, 값은 0~10 / 'na' / null ----------
const CX=200,CY=200,R=120,STEP=360/A.length;
const pt=(i,r)=>{const a=(-90+STEP*i)*Math.PI/180;return[CX+r*Math.cos(a),CY+r*Math.sin(a)]};
function radar(svg,scores,o={}){
  const wedge=(i,r)=>{const[a1,b1]=pt(i-.5,r),[a2,b2]=pt(i+.5,r);return `M${CX},${CY} L${a1},${b1} A${r},${r} 0 0 1 ${a2},${b2} Z`};
  let h='';
  scores.forEach((v,i)=>{if(v==='na')h+=`<path d="${wedge(i,R)}" fill="var(--gray)" opacity=".6"/>`;
    else if(typeof v==='number'&&v>0)h+=`<path d="${wedge(i,R*v/10)}" fill="${IND}" opacity=".78"/>`});
  [2,4,6,8,10].forEach(k=>{h+=`<circle cx="${CX}" cy="${CY}" r="${R*k/10}" fill="none" stroke="var(--line)" stroke-width="${k===10?1.5:1}"/>`});
  A.forEach((_,i)=>{const[x,y]=pt(i-.5,R);h+=`<line x1="${CX}" y1="${CY}" x2="${x}" y2="${y}" stroke="var(--paper)" stroke-width="2.5"/><line x1="${CX}" y1="${CY}" x2="${x}" y2="${y}" stroke="var(--line)" stroke-width="1"/>`});
  scores.forEach((v,i)=>{if(v===0){const[x,y]=pt(i,14);h+=`<circle cx="${x}" cy="${y}" r="5" fill="${COR}"/>`}});
  (o.mark||[]).forEach(n=>{const i=A.findIndex(a=>a[0]===n);if(i>=0){const[a1,b1]=pt(i-.5,R),[a2,b2]=pt(i+.5,R);h+=`<path d="M${CX},${CY} L${a1},${b1} A${R},${R} 0 0 1 ${a2},${b2} Z" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`}});
  if(o.overlay){const Q=o.overlay.map((v,i)=>typeof v==='number'?pt(i,R*v/10):null).filter(Boolean);
    if(Q.length>=2)h+=`<polygon points="${Q.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${COR}" stroke-width="2.5" stroke-dasharray="6 4" stroke-linejoin="round"/>`}
  A.forEach(([n,,sh],i)=>{const[x,y]=pt(i,R+34),c=Math.cos((-90+STEP*i)*Math.PI/180),an=Math.abs(c)<.2?'middle':c>0?'start':'end';
    const v=scores[i],star=o.star===n?'★ ':'';
    const sub=o.sub?o.sub(i):(v==='na'?'해당 없음':typeof v==='number'?String(v):'');
    const dy=Math.abs(c)<.2?(y<CY?-6:10):0;
    h+=`<text x="${x}" y="${y+dy}" text-anchor="${an}" font-size="16" font-weight="600" fill="${star?COR:'var(--ink)'}">${esc(star+(sh||n))}</text>`;
    if(sub)h+=`<text x="${x}" y="${y+dy+18}" text-anchor="${an}" font-size="13" fill="var(--sub)">${esc(sub)}</text>`});
  svg.innerHTML=h;
}
// DB 기록의 scores 객체({study:7,...}) → 영역 순서 배열
const scoresArr=obj=>CODES.map(c=>{const v=obj&&obj[c];return v==='na'?'na':typeof v==='number'?v:null});

const HEAD='<div class="crumb">MIS Learning Hub › My AX Workspace › 13주차 워크숍</div><h1 class="lw-title">AX 라이프휠</h1>';
function closedHTML(){injectCSS();return '<div class="lw">'+HEAD+'<section class="card"><p>월요일 수업 시간에 열립니다.</p></section></div>'}

// ---------- 학생 워크북 ----------
// opts.record: DB 기록(없으면 null) / opts.draft: 같은 접속 중 저장 전 상태 / opts.save(payload) → {ok, updated_at, code}
function mountWorkbook(el,opts){
  injectCSS();
  const blank=()=>({scores:Array(A.length).fill(null),high:'',highWhy:'',low:'',lowWhy:'',mean:[],top:'',topAns:'',saved:''});
  let st=blank(),dirty=false,editing=false;
  if(opts.draft){st=Object.assign(blank(),JSON.parse(JSON.stringify(opts.draft.st)));dirty=!!opts.draft.dirty;editing=!!opts.draft.editing}
  else if(opts.record){const r=opts.record;
    st=Object.assign(blank(),{scores:scoresArr(r.scores),high:nameOf(r.high_area),highWhy:r.high_reason||'',low:nameOf(r.low_area),lowWhy:r.low_reason||'',
      mean:(r.meaningful_areas||[]).map(nameOf).filter(Boolean),top:nameOf(r.focus_area),topAns:r.focus_answer||'',saved:fmt(r.updated_at)})}
  const $=id=>document.getElementById('lw-'+id);

  el.innerHTML=`<div class="lw">${HEAD}
  <section class="card result" id="lw-result" hidden>
    <h2>나의 AX 라이프휠</h2>
    <p class="status" id="lw-rStatus"></p>
    <p class="sum" id="lw-rSum"></p>
    <div class="split">
      <div>
        <div class="fig"><svg id="lw-rWheel" viewBox="-50 0 500 400" role="img" aria-label="나의 AX 라이프휠"></svg></div>
        <div class="legend"><span><i style="background:var(--gray)"></i>해당 없음</span><span><i style="background:var(--cor);border-radius:50%"></i>0점 (빈 칸)</span><span><i style="border:2px solid var(--ink)"></i>가장 높은·낮은 영역</span><span style="color:var(--cor)">★ 더 집중하고 싶은 영역</span></div>
      </div>
      <div id="lw-rAns"></div>
    </div>
    <p class="hint" style="margin-top:16px">AX 라이프휠은 수요일 워크숍 활동의 재료로 다시 씁니다. 고치고 싶은 곳이 있으면 언제든 수정할 수 있어요.</p>
    <div class="actions" style="margin-top:8px"><button class="lwb main" id="lw-edit">다시 수정하기</button></div>
  </section>
  <div id="lw-form">
  <section class="card intro">
    <h2><span class="n">1</span>시작하기 전에</h2>
    <p>AX 라이프휠은 내 삶의 여러 영역에서 AI와 함께하는 지금의 방식을 한눈에 보는 그림입니다.</p>
    <p>AI 시대에는 일하는 방식을 조직만 설계하지 않습니다. 무엇을 AI에게 맡기고 무엇을 내가 판단할지, 이제 각자가 자기 일과 삶의 방식을 설계합니다.</p>
    <p><b>그 설계는 지금 내가 AI와 어떻게 함께하고 있는지 아는 데서 시작합니다.</b> 휠을 그려 보면, 지금의 방식을 이어 가고 싶은 영역과 다르게 해 보고 싶은 영역이 보입니다.</p>
    <p><b>AI를 많이 쓰는지 적게 쓰는지가 아니라, 지금 그 방식이 나에게 맞는지를 점수로 매겨 보세요.</b> 정답은 없고, 다른 사람과 비교할 필요도 없습니다.</p>
  </section>
  <section class="card">
    <h2><span class="n">2</span>점수 매기기와 나의 AX 라이프휠</h2>
    <p class="q">이 영역에서 AI와 함께하는 지금 나의 방식에 얼마나 만족하나요?</p>
    <p class="notice">점수는 성적과 관계없습니다. AI를 많이 쓰는지 적게 쓰는지와도 상관없이, 지금의 활용에 내가 스스로 얼마나 만족하는지만 매겨 주세요.</p>
    <div class="guide"><p class="hint">'해당 없음'은 이 영역의 경험이 아예 없을 때만 고르세요. 지금은 쉬고 있거나 가끔 하는 활동이라도 경험이 있다면 점수를 매깁니다. AI를 쓰지 않은 영역도 점수를 매겨 주세요. AI 없이 하는 지금 방식이 만족스러우면 높게, 아쉬우면 낮게 주면 됩니다.</p>
    <p class="hint">한 가지 일이 여러 영역에 걸치면, 그 일을 무엇을 위해 했는지로 고르세요.</p>
    <p class="hint">글·디자인·영상을 만드는 일은, 그 일을 한 영역에 매기세요.</p></div>
    <div class="split">
      <div>
        <div class="scale"><span>0 전혀 만족하지 않는다</span><span>10 매우 만족한다</span></div>
        <div id="lw-rows"></div>
        <p class="err" id="lw-e2"></p>
        <p class="fine">입력한 내용은 참여도로만 성적에 반영되고, 교수자는 수업 운영을 위해 기록을 볼 수 있어요. 점수의 높고 낮음은 성적과 상관없으니 솔직하게 매겨 주세요.</p>
      </div>
      <div class="wheelbox">
        <div class="fig"><svg id="lw-wheel" viewBox="-50 0 500 400" role="img" aria-label="나의 AX 라이프휠"></svg></div>
        <div class="legend"><span><i style="background:var(--gray)"></i>해당 없음</span><span><i style="background:var(--cor);border-radius:50%"></i>0점 (빈 칸)</span><span><i style="border:2px solid var(--ink)"></i>가장 높은·낮은 영역</span></div>
      </div>
    </div>
  </section>
  <section class="card">
    <h2><span class="n">3</span>높은 영역과 낮은 영역</h2>
    <div class="grid2">
      <div>
        <p class="q">만족도가 가장 높은 영역</p>
        <div id="lw-highBox" class="pickbox"></div>
        <p class="q">그 방식이 나에게 맞는 이유를 한 줄로 써 보세요.</p>
        <textarea id="lw-highWhy"></textarea>
      </div>
      <div>
        <p class="q">만족도가 가장 낮은 영역</p>
        <div id="lw-lowBox" class="pickbox"></div>
        <p class="q">만족하지 못하는 이유를 한 줄로 써 보세요.</p>
        <textarea id="lw-lowWhy" placeholder="AI를 안 써서? 충분히 못 써서? 너무 많이 맡겨서?"></textarea>
      </div>
    </div>
    <p class="err" id="lw-e4"></p>
  </section>
  <section class="card">
    <h2><span class="n">4</span>의미 있는 영역</h2>
    <p class="q">점수와 상관없이, 지금 나에게 의미 있는 영역을 1~3개 고르세요.</p>
    <p class="hint tip">'해당 없음'으로 표시한 영역도 고를 수 있어요.</p>
    <div class="picks" id="lw-picks"></div>
    <p class="q">그중 앞으로 더 집중하고 싶은 영역 하나는?</p>
    <select id="lw-top"></select>
    <p class="q">이 영역에서 AI와 함께하는 방식이 어떻게 달라지면 만족도가 올라갈까요?</p>
    <textarea id="lw-topAns"></textarea>
    <p class="err" id="lw-e6"></p>
  </section>
  <section class="card">
    <h2><span class="n">5</span>저장과 마무리</h2>
    <p class="savenote">AX 라이프휠은 수요일 워크숍 활동의 재료로 다시 씁니다. <b>저장해야 수요일 워크숍에서 이 휠을 다시 볼 수 있어요.</b> 저장한 내용은 언제든 수정할 수 있어요.</p>
    <div class="actions"><button class="lwb main" id="lw-save">저장하기</button><span class="status" id="lw-status" role="status" aria-live="polite"></span></div>
    <p class="err" id="lw-e7"></p>
  </section></div></div>`;

  $('rows').innerHTML=A.map(([n,ex,,df],i)=>`<div class="lrow"><div class="an"><b>${n}</b><span>${df}</span><span class="ex">예) ${ex}</span></div><div class="ctl"><input type="range" min="0" max="10" step="1" value="5" id="lw-r${i}" aria-label="${n} 만족도" class="unset"><output id="lw-o${i}" class="empty">미입력</output><label class="chk"><input type="checkbox" id="lw-n${i}">해당 없음</label></div></div>`).join('');
  $('picks').innerHTML=A.map(([n],i)=>`<label class="chk"><input type="checkbox" id="lw-p${i}" value="${n}">${n}</label>`).join('');

  const fill=(sel,list,cur,ph)=>{sel.innerHTML=`<option value="">${ph}</option>`+list.map(n=>`<option${n===cur?' selected':''}>${n}</option>`).join('');if(!list.includes(cur))sel.value=''};
  function refresh(){
    const nm=NAMES,sv=st.scores;
    const box=(k,fn)=>{const el=$(k+'Box');const vals=sv.filter(v=>typeof v==='number');
      if(!vals.length){st[k]='';el.innerHTML='<span class="hint">점수를 매기면 자동으로 표시됩니다.</span>';return}
      const t=fn(...vals),tied=nm.filter((_,i)=>sv[i]===t);
      if(tied.length===1){st[k]=tied[0];el.innerHTML=`<div class="big">${tied[0]}<small>${t}점</small></div>`;return}
      if(!tied.includes(st[k]))st[k]='';
      el.innerHTML=`<p class="hint" style="margin-top:0">${t}점인 영역이 ${tied.length}개예요. 하나를 골라 이유를 써 보세요.</p><select data-k="${k}"><option value="">영역 고르기</option>${tied.map(n=>`<option${n===st[k]?' selected':''}>${n}</option>`).join('')}</select>`};
    box('high',Math.max);box('low',Math.min);
    fill($('top'),st.mean,st.top,st.mean.length?'영역 고르기':'먼저 위에서 1~3개를 고르세요');if(st.mean.length===1)$('top').value=st.mean[0];st.top=$('top').value;
    A.forEach((_,i)=>{const v=st.scores[i],o=$('o'+i),r=$('r'+i),c=$('n'+i);
      c.checked=v==='na';r.disabled=v==='na';r.classList.toggle('unset',typeof v!=='number');
      if(typeof v==='number')r.value=v;
      o.textContent=v==='na'?'해당 없음':typeof v==='number'?v+'점':'미입력';
      o.className=v==='na'?'na':typeof v==='number'?'':'empty'});
    A.forEach(([n],i)=>{$('p'+i).checked=st.mean.includes(n)});
    radar($('wheel'),st.scores,{mark:[st.high,st.low]});
  }
  const touch=()=>{dirty=true};
  function result(){
    $('rStatus').textContent='저장했어요 · '+st.saved;
    radar($('rWheel'),st.scores,{mark:[st.high,st.low],star:st.top});
    const val=n=>st.scores[NAMES.indexOf(n)];
    const meter=n=>{const v=val(n);return v==='na'?'<div class="meter">아직 경험이 없는 영역이에요</div>':`<div class="meter"><div class="tr"><div class="fl" style="width:${v*10}%"></div></div>${v}점</div>`};
    const tile=(cls,lb,n,qlb,q)=>`<div class="tile ${cls}"><div class="lb">${lb}</div><div class="nm">${esc(n)}</div>${meter(n)}<div class="qt"><small>${qlb}</small>${esc(q)}</div></div>`;
    const same=st.high===st.low;
    $('rSum').innerHTML=`지금 <b>${esc(st.high)}</b>에서는 AI와 함께하는 방식이 잘 맞${same?'아요.':`고, <b>${esc(st.low)}</b>에서는 아쉬움이 있어요.`} 앞으로는 <b class="f">${esc(st.top)}</b>에 더 집중해 보려고 해요.`;
    $('rAns').innerHTML=`<div class="tiles">${tile('','가장 만족하는 영역',st.high,'잘 맞는 이유',st.highWhy)}${same?'':tile('','가장 아쉬운 영역',st.low,'아쉬운 이유',st.lowWhy)}${tile('focus','★ 앞으로 더 집중하고 싶은 영역',st.top,'이렇게 달라지면 만족도가 올라갈 것 같아요',st.topAns)}</div>
    <p class="q" style="margin-top:16px">나에게 의미 있는 영역</p><div class="chips">${st.mean.map(n=>`<span class="chip${n===st.top?' f':''}">${n===st.top?'★ ':''}${esc(n)}</span>`).join('')}</div>`;
  }
  // 저장한 학생은 결과 화면부터, '다시 수정하기'를 누르면 입력 화면
  function route(){const r=!!st.saved&&!editing;$('form').hidden=r;$('result').hidden=!r;if(r)result();else refresh()}
  ['highWhy','lowWhy','topAns'].forEach(k=>$(k).value=st[k]||'');
  $('status').textContent=st.saved?'마지막 저장: '+st.saved:'';
  route();
  $('edit').addEventListener('click',()=>{editing=true;route();el.scrollIntoView({block:'start'});window.scrollTo({top:0})});

  A.forEach((_,i)=>{
    $('r'+i).addEventListener('input',e=>{st.scores[i]=+e.target.value;$('e2').textContent='';touch();refresh()});
    $('n'+i).addEventListener('change',e=>{st.scores[i]=e.target.checked?'na':null;touch();refresh()});
    $('p'+i).addEventListener('change',e=>{const n=A[i][0];
      if(e.target.checked){if(st.mean.length>=3){e.target.checked=false;$('e6').textContent='의미 있는 영역은 최대 3개까지 고를 수 있어요.';return}st.mean.push(n)}
      else st.mean=st.mean.filter(x=>x!==n);
      st.mean.sort((a,b)=>NAMES.indexOf(a)-NAMES.indexOf(b));$('e6').textContent='';touch();refresh()});
  });
  ['highBox','lowBox'].forEach(id=>$(id).addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;st[k]=e.target.value;$('e4').textContent='';touch();refresh()}));
  ['top'].forEach(k=>$(k).addEventListener('change',e=>{st[k]=e.target.value;['e4','e6'].forEach(x=>$(x).textContent='');touch();refresh()}));
  ['highWhy','lowWhy','topAns'].forEach(k=>$(k).addEventListener('input',e=>{st[k]=e.target.value;touch()}));

  $('save').addEventListener('click',async()=>{
    const miss=NAMES.filter((_,i)=>st.scores[i]===null);
    const e2=miss.length?'아직 점수를 매기지 않은 영역: '+miss.join(', '):'';
    const e4=!st.high||!st.low?'동점인 영역 중 하나를 골라 주세요.':!st.highWhy.trim()||!st.lowWhy.trim()?'두 영역의 이유를 한 줄씩 써 주세요.':'';
    const e6=st.mean.length<1?'의미 있는 영역을 1개 이상 골라 주세요.':!st.top?'더 집중하고 싶은 영역 하나를 골라 주세요.':!st.topAns.trim()?'마지막 질문에 답을 써 주세요.':'';
    $('e2').textContent=e2;$('e4').textContent=e4;$('e6').textContent=e6;
    if(e2||e4||e6){$('e7').textContent='채우지 않은 칸이 있어요. 위의 빨간 안내를 확인해 주세요.';return}
    $('e7').textContent='';
    const hi=st.scores[NAMES.indexOf(st.high)],lo=st.scores[NAMES.indexOf(st.low)];
    const payload={
      scores:Object.fromEntries(CODES.map((c,i)=>[c,st.scores[i]])),
      high_area:codeOf(st.high),high_score:hi,high_reason:st.highWhy.trim(),
      low_area:codeOf(st.low),low_score:lo,low_reason:st.lowWhy.trim(),
      meaningful_areas:st.mean.map(codeOf),
      focus_area:codeOf(st.top),focus_answer:st.topAns.trim()
    };
    const b=$('save');b.disabled=true;$('status').textContent='저장 중…';
    let r=null;try{r=await opts.save(payload)}catch(e){r=null}
    b.disabled=false;
    if(r&&r.ok){st.saved=fmt(r.updated_at||new Date());dirty=false;editing=false;$('status').textContent='저장했어요 · '+st.saved;opts.onSaved&&opts.onSaved(payload,r);route();window.scrollTo({top:0})}
    else if(r&&r.code==='closed'){opts.onClosed&&opts.onClosed()}
    else{$('status').textContent='';$('e7').textContent='저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.'}
  });

  return {isDirty:()=>dirty,draft:()=>({st:JSON.parse(JSON.stringify(st)),dirty,editing})};
}

window.LIFEWHEEL={A,CODES,NAMES,nameOf,codeOf,esc,fmt,radar,scoresArr,injectCSS,closedHTML,mountWorkbook};
})();
