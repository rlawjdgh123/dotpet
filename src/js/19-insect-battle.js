/* ================= 곤충 배틀 ================= */
const FIGHT = {
  herc:{hp:96, atk:23, def:13, spd:6, fav:'throw', skill:'헤라클레스 집게 던지기'},
  caucasus:{hp:100, atk:25, def:14, spd:7, fav:'rock', skill:'삼지창 들이받기'},
  giraffa:{hp:96, atk:26, def:11, spd:8, fav:'scis', skill:'롱 턱 들어 던지기'},
  kabuto:{hp:86, atk:19, def:12, spd:8, fav:'throw', skill:'Y뿔 뒤집기'},
  stag:{hp:88, atk:22, def:15, spd:8, fav:'scis', skill:'큰턱 조이기'},
  mantis:{hp:76, atk:25, def:9, spd:14, fav:'scis', skill:'난초 낫 연속베기'},
  ghost:{hp:72, atk:23, def:9, spd:15, fav:'scis', skill:'유령 기습'},
  scorp:{hp:86, atk:21, def:17, spd:7, fav:'scis', skill:'황제의 독침'},
  hadrurus:{hp:80, atk:22, def:13, spd:9, fav:'rock', skill:'사막 독침'},
  vinegaroon:{hp:78, atk:18, def:14, spd:9, fav:'throw', skill:'식초 분사'},
  centi:{hp:76, atk:25, def:9, spd:13, fav:'scis', skill:'독턱 휘감기'}
};
/* 애벌레 육성: 먹은 매트 품질 → 성충 크기 */
const BSIZE = {herc:[110, 172], caucasus:[75, 130], kabuto:[45, 85], stag:[40, 82], giraffa:[65, 118]};
function larvaEat(p, sp, k){ const q = k === 'mat2' ? 2 : k === 'kinshi' ? (['stag', 'giraffa'].includes(sp.id) ? 2.6 : 1.4) : 1; p.lq = (p.lq || 0) + q; p.lf = (p.lf || 0) + 1;
  if (p.lf % 5 === 0) say(`애벌레 먹이 평균 품질 ${(p.lq / p.lf).toFixed(1)} · ${['stag', 'giraffa'].includes(sp.id) ? '사슴벌레류는 균사병' : '장수풍뎅이류는 고급 발효매트'}를 먹이면 성충이 커지긔`, p); }
function beetleR(p){ if (p.bsz == null){ const avg = p.lf ? p.lq / p.lf : 1 + rnd() * .8; p.bsz = Math.max(0, Math.min(1, .1 + .5 * Math.min(1, (avg - 1) / 1.4) + .25 * ((p.health == null ? 80 : p.health) / 100) + rnd() * .15)); } return p.bsz; }
function beetleMM(p){ const r = BSIZE[p.sp]; if (!r) return 0; return Math.round((r[0] + (r[1] - r[0]) * beetleR(p)) * (p.sex === 'F' ? .78 : 1)); }
Object.assign(FIGHT, {
  milli:{hp:112, atk:18, def:20, spd:4, fav:'rock', skill:'독액 똬리'},
  roach:{hp:90, atk:20, def:18, spd:10, fav:'rock', skill:'쉬익 위협'},
  darkling:{hp:80, atk:18, def:22, spd:6, fav:'rock', skill:'죽은 척'},
  stick:{hp:88, atk:19, def:15, spd:11, fav:'scis', skill:'나뭇가지 의태'},
  leafins:{hp:84, atk:18, def:16, spd:8, fav:'rock', skill:'잎사귀 의태'},
});
/* 종별 필살기 효과 */
const SKILLFX = {
  herc:{d:'상대 방어를 무시하고 던지긔', pierce:1, power:1.4},
  caucasus:{d:'세 뿔로 2연타', hits:2, power:.9},
  giraffa:{d:'긴 턱으로 들어 올려 속도 크게 하락', slow:2},
  kabuto:{d:'뒤집어서 상대 다음 행동 봉쇄', stun:1, power:1.3},
  stag:{d:'조여서 2턴 동안 지속 피해', bleed:2},
  mantis:{d:'낫으로 3연속 베기', hits:3, power:.75},
  ghost:{d:'무조건 선공 · 치명타', priority:2, crit:1},
  scorp:{d:'5턴 동안 강한 중독', toxin:5},
  hadrurus:{d:'중독 + 방어 하락', toxin:3, armor:1},
  vinegaroon:{d:'식초 분사로 상대 공격 하락', weaken:1},
  centi:{d:'준 피해의 40%를 흡혈', drain:.4},
  milli:{d:'방어 2단계 상승 + 중독', selfArmor:2, toxin:2, power:.8},
  roach:{d:'상대 공격 하락 + 내 방어 상승', weaken:1, selfArmor:1, power:.9},
  darkling:{d:'죽은 척하며 체력 40% 회복 + 방어 상승', heal:.4, selfArmor:1, power:.6},
  stick:{d:'의태로 상대 다음 공격을 피하긔', evade:1, power:1},
  leafins:{d:'체력 25% 회복 + 다음 공격 회피', heal:.25, evade:1, power:.8},
};
const FTYPE = {milli:'guard', roach:'guard', darkling:'guard', stick:'guard', leafins:'guard', herc:'horn', caucasus:'horn', kabuto:'horn', stag:'jaw', giraffa:'jaw', mantis:'blade', ghost:'blade', scorp:'sting', hadrurus:'sting', vinegaroon:'sting', centi:'venom'};
const TNAME = {horn:'뿔', jaw:'큰턱', blade:'낫', sting:'독침', venom:'독턱', guard:'갑옷'};
const TBEAT = {horn:'jaw', jaw:'blade', blade:'sting', sting:'venom', venom:'guard', guard:'horn'};
function tAdv(a, b){ const ta = FTYPE[a], tb = FTYPE[b]; return TBEAT[ta] === tb ? 1.2 : TBEAT[tb] === ta ? .85 : 1; }
const MOVES = {
  basic:{n:'몸통치기',power:1,desc:'위력 100 · 기본기'},
  quick:{n:'기습',power:.72,priority:1,pp:4,desc:'위력 72 · 선제'},
  brace:{n:'껍질 굳히기',pp:2,desc:'방어 1단계 상승'},
  mend:{n:'숨 고르기',pp:1,desc:'최대 체력 30% 회복'},
  crush:{n:'뿔 밀치기',power:1.05,pp:3,armor:true,desc:'위력 105 · 상대 방어 하락'},
  clampJaw:{n:'턱 조이기',power:1.12,pp:3,slow:true,desc:'위력 112 · 상대 속도 하락'},
  slash:{n:'연속 베기',power:.75,hits:2,pp:3,desc:'위력 75 × 2회'},
  poison:{n:'독침 찌르기',power:.7,toxin:true,pp:2,desc:'위력 70 · 중독 3턴'},
  curl:{n:'웅크리기',power:.6,pp:3,guardUp:true,desc:'위력 60 · 내 방어 상승'},
  skill:{n:'필살기',power:1.85,desc:'종 특기 · 필살 게이지 3 소모'}
};
const TYPE_MOVE={horn:'crush',jaw:'clampJaw',blade:'slash',sting:'poison',venom:'poison',guard:'curl'};
function moveSet(u){return ['basic','quick',TYPE_MOVE[FTYPE[u.p.sp]] || 'crush','brace','mend','skill'];}
function fighter(p,st){return {p,st,hp:st.hp,g:0,armor:0,slow:0,toxin:0,stun:0,bleed:0,weak:0,evade:0,pp:{}};}
function usable(u,k){return moveSet(u).includes(k) && (!MOVES[k].pp || (u.pp[k]||0)<MOVES[k].pp) && (k!=='skill'||u.g===3) && (k!=='mend'||u.hp<u.st.hp) && (k!=='brace'||u.armor<2);}
function enemyMove(u,foe){
  const choices=moveSet(u).filter(k=>usable(u,k));
  if(u.hp<u.st.hp*.42 && choices.includes('mend'))return 'mend';
  if(foe.hp<u.st.atk*.5 && choices.includes('quick'))return 'quick';
  if(choices.includes('skill'))return 'skill';
  const special=TYPE_MOVE[FTYPE[u.p.sp]];
  if(choices.includes(special) && !(special==='poison' && foe.toxin) && rnd()<.65)return special;
  if(choices.includes('brace') && u.armor<1 && rnd()<.45)return 'brace';
  return 'basic';
}

const TIERS = [
  {n:'동네 대회', mult:.78, prize:30, rivals:['초등학생 민준', '곤충채집 소년 지호', '라이벌 한카이']},
  {n:'구 대회', mult:.95, prize:60, rivals:['곤충 유튜버 벌레왕', '숲해설가 박씨', '라이벌 한카이']},
  {n:'전국 대회', mult:1.15, prize:120, rivals:['사슴벌레 브리더 김씨', '박물관 연구원', '라이벌 한카이']},
  {n:'세계 챔피언십', mult:1.4, prize:220, rivals:['정글의 왕 카를로스', '전설의 채집가', '라이벌 한카이']},
  {n:'시즌 리그', mult:1.5, prize:200, league:true, rivals:['리그 랭커 수아', '리그 랭커 도윤', '정글의 왕 카를로스', '전설의 채집가', '라이벌 한카이']}
];
/* 고정 라이벌 한카이 */
const RIVAL = {n:'한카이', team:[['kabuto', '꼬마 장군'], ['giraffa', '기린'], ['caucasus', '아틀라스'], ['caucasus', '아틀라스'], ['herc', '아틀라스 2세']],
  pre:['처음 보는 얼굴이네? 동네 대회라고 봐주는 거 없어.', '또 너야? 이번엔 기린 턱이 상대해 줄게.', '전국이면 얘기가 다르지. 아틀라스, 가자.', '세계 결승까지 올라올 줄은 몰랐네. …기다렸어.', '이번 주 리그 1위는 내 거야. 덤벼.'],
  lose:['…좋아, 인정. 근데 다음엔 안 져.', '턱이 밀렸다고? 하, 재밌어지네.', '아틀라스가 진 건 처음이야. 너 대체 뭘 먹여 키운 거야?', '세계 챔피언 축하해. 다음 시즌엔 내가 뺏으러 간다.', '이번 주는 네 거. 다음 주에 다시 붙자.'],
  win:['동네에서 이 정도면 나쁘지 않네. 더 키워서 와.', '아직이야. 훈련장 좀 더 다니고 와.', '전국은 만만하지 않지? 다시 와.', '결승은 원래 이런 거야. 기다릴게.', '리그는 길어. 다음 판에서 보자.'],
  story:[['첫 만남', '"곤충은 크기가 다가 아니야. 근데 크면 좋긴 하지." 한카이가 자기 장수풍뎅이 애벌레 사진을 슬쩍 보여 줬긔. 고급 발효매트를 듬뿍 먹였다고 하긔.'],
    ['기린의 턱', '"톱사슴벌레는 균사병이 전부야. 비밀인데, 온도는 낮게 잡아." 지고 나서도 팁을 흘리고 갔긔.'],
    ['아틀라스', '"아틀라스는 일본 교류전에서 처음 우승한 애야. 오늘 처음 졌어." 한카이가 아틀라스 등을 오래 쓰다듬었긔.'],
    ['라이벌', '"세계 챔피언이라… 그 자리, 매주 뺏으러 올 거야." 한카이가 엄지를 척 들었긔. 이제 매주 시즌 리그에서 만나긔.']]};
function rivalBox(line, img){ return `<div class="rival-box"><img src="rival_${img}.jpg" alt="" onerror="this.remove()"><p><b>${RIVAL.n}</b> ${line}</p></div>`; }
function league(){ const sid = Math.floor((Date.now() + 9 * 3600e3) / 864e5 / 7), L0 = S.league || {}; if (L0.sid !== sid) S.league = {sid, w:0, l:0, done:0, titles:L0.titles || 0, best:L0.best || 0}; return S.league; }
function leagueBoard(){ const L = league(), dow = Math.floor((Date.now() + 9 * 3600e3) / 864e5 + 4) % 7, me = L.w * 3;
  const rows = [['나', me], [RIVAL.n, 3 * Math.min(5, 1 + Math.floor(dow * .75))], ['리그 랭커 수아', 3 * Math.min(4, Math.floor(dow * .6))], ['정글의 왕 카를로스', 3 * Math.min(4, Math.floor(dow * .5) + 1)], ['리그 랭커 도윤', 3 * Math.min(3, Math.floor(dow * .4))]].sort((a, b) => b[1] - a[1]);
  return {rows, left:7 - dow, rank:rows.findIndex(r => r[0] === '나') + 1}; }
let BAT = null, batRaf = 0;
function canFight(p){ return !!FIGHT[p.sp] && p.stage === 2; }
function arena(){ S.arena = S.arena || {tier:0, prog:0, day:0, n:0}; if (S.cups && S.cups[3] && S.arena.tier === 3) S.arena.tier = 4; const d = realDay(); if (S.arena.day !== d){ S.arena.day = d; S.arena.n = 0; S.arena.tr = 0; } return S.arena; }
const BATTLE_GENES = ['hp','atk','def','spd'];
function battleGenes(p){
  return p.bgenes || Object.fromEntries(BATTLE_GENES.map((k,i) => [k,p.id ? 2 + Math.floor(hash(Number.parseInt(p.id,36) | 0,i,34) * 7) : 5]));
}
function inheritBattleGenes(mother, father){
  return Object.fromEntries(BATTLE_GENES.map(k => {
    const a = mother[k], b = father[k];
    return [k, Math.max(0, Math.min(10, (rnd() < .5 ? a : b) + Math.floor(rnd() * 3) - 1))];
  }));
}
function fStats(p, mult = 1){
  const sp = SPI[p.sp], f = FIGHT[p.sp], tr = (p.pers || {}).trait;
  const fem = sp.beetle && p.sex === 'F' ? .82 : 1;
  const genes = battleGenes(p), level = Math.min(20, Math.floor((p.bxp || 0) / 3) + 1);
  const k = (.7 + .3 * p.health / 100) * (p.mood >= 70 ? 1.06 : p.mood < 40 ? .9 : 1) * (1 + (level - 1) * .028) * mult * fem;
  const bonus={atk:0,def:0,spd:0};
  for(const drill of (p.drills||[]).slice(-6))if(Object.hasOwn(bonus,drill))bonus[drill]+=1.5;
  const bz = BSIZE[p.sp] ? .88 + .24 * beetleR(p) : 1;
  return {hp:Math.round((f.hp*k+genes.hp*2)*bz),atk:(f.atk*k+genes.atk*.6+bonus.atk)*bz,mm:beetleMM(p),def:f.def*k+genes.def*.6+bonus.def,spd:f.spd+genes.spd*.6+bonus.spd,level,skill:f.skill};
}
const DRILLS={atk:'밀어내기',def:'자리 지키기',spd:'가지 건너기'};
function openDrills(p){
  if(p.drillRun)return drillCourse(p);
  const recent=p.drills||[], st=fStats(p);
  modal('<h2>곤충 훈련장</h2><p>최근 여섯 번의 훈련이 경기 능력에 반영되긔. 한 칸당 해당 능력 +1.5.</p><p>'+Array.from({length:6},(_,i)=>DRILLS[recent[i]]||'□').join(' · ')+'</p><div class="all">'+Object.entries(DRILLS).map(([k,n])=>'<button data-drill="'+k+'">'+n+(S.drillVouchers?.[k]?' (무료권 '+S.drillVouchers[k]+'장)':'')+' · '+({atk:'공격',def:'방어',spd:'속도'})[k]+' '+st[k].toFixed(1)+' → '+(st[k]+1.5-(recent.length===6&&recent[0]===k?1.5:0)).toFixed(1)+'</button>').join('')+'</div><p class="sub">곤충젤리 1개 · '+(recent.length===6?'교체할 훈련 · '+DRILLS[recent[0]]:'빈 칸부터 채우긔')+'</p><button id="drillBack">아레나로</button>');
  $('drillBack').onclick=()=>openArena(p);
  document.querySelectorAll('[data-drill]').forEach(b=>b.onclick=()=>{
    const a=arena();if((a.tr||0)>=2||(!(S.inv.jelly>0)&&!(S.drillVouchers?.[b.dataset.drill]>0))||boarded(p)){toast('오늘은 훈련을 진행할 수 없긔');return;}
    if(!b.isConnected)return;const k=b.dataset.drill;
    if(S.drillVouchers?.[k]>0)S.drillVouchers[k]--;else S.inv.jelly--;a.tr=(a.tr||0)+1;
    const lanes=Array.from({length:4},()=>{const offset=Math.floor(rnd()*3);return [0,1,2].map(i=>(offset+i)%3);});
    p.drillRun={k,lanes,row:0,lane:1,energy:3,marks:0};save();drillCourse(p);
  });
}
function drillCourse(p){
  const run=p.drillRun;if(!run)return openArena(p);
  const terrain=['발판','쉼터',DRILLS[run.k]],icons=['map','case','tool'];
  function choose(lane){
    if(!p.drillRun||Math.abs(lane-run.lane)>1)return;
    const t=run.lanes[run.row][lane];if(t===2&&run.energy===0)return;
    if(t===2){run.energy--;run.marks++;}if(t===1)run.energy=Math.min(3,run.energy+1);
    run.lane=lane;run.row++;
    if(run.row===run.lanes.length){
      p.drills=[...(p.drills||[]),run.k].slice(-6);const xp=1+run.marks;p.bxp=(p.bxp||0)+xp;p.mood=clamp(p.mood+2);
      delete p.drillRun;projectProgress('drill');addLog(DRILLS[run.k]+' · 과제 '+run.marks+'회 · 경험 '+xp,p);save();
      modal('<h2>훈련 완주</h2><canvas id="drillPortrait" width="84" height="52"></canvas><p>'+DRILLS[run.k]+' +1칸 · 과제 '+run.marks+'회 · 경험 +'+xp+'</p><button id="drillEnd">아레나로</button>');drawThumb($('drillPortrait'),p.sp,false,p.morph,p.stage);$('drillEnd').onclick=()=>openArena(p);return;
    }
    save();drillCourse(p);
  }
  modal('<h2>'+DRILLS[run.k]+'</h2><div class="ex-guests"><b>구간 '+(run.row+1)+'/4</b><b>체력 '+run.energy+'/3</b><b>과제 '+run.marks+'</b></div><div class="drill-track">'+run.lanes.map((row,y)=>'<div>'+row.map((t,x)=>'<button data-step="'+x+'" '+(y!==run.row||Math.abs(x-run.lane)>1||(t===2&&!run.energy)?'disabled':'')+'>'+activityIcon(icons[t])+'<small>'+terrain[t]+'</small></button>').join('')+'</div>').join('')+'</div><p class="sub">붙어 있는 칸으로 이동하긔. 과제는 체력 −1, 쉼터는 +1. 네 구간을 마치면 훈련 한 칸이 남긔.</p><button id="mClose">잠시 쉬기</button>');
  document.querySelectorAll('[data-step]:enabled').forEach(b=>b.onclick=()=>{if(b.isConnected)choose(Number(b.dataset.step));});
}
function openArena(p){
  const a = arena(), st = fStats(p), sp = SPI[p.sp];
  let why = '';
  if (boarded(p)) why = p.hotel.name+'에서 호텔링 중이긔';
  else if (p.sick || p.health < 40) why = '몸이 안 좋아서 오늘은 못 싸우긔';
  else if (p.molt && p.molt.ph !== 'done') why = '탈피 중이라 못 싸우긔';
  else if (a.n >= 5) why = '오늘 배틀은 다 했긔 (실제 하루 5판, 자정에 초기화)';
  let html = `<h2>곤충 배틀 아레나</h2><div class="arena-entry"><canvas id="arenaPortrait" width="48" height="36"></canvas><div><strong id="arenaName"></strong><div class="sub">Lv.${st.level} · ${TNAME[FTYPE[p.sp]]} 타입</div></div><span>오늘 ${5-a.n}/5판</span></div><div class="ib"><div class="t"><b>${sp.n} ${sexMark(p)}</b><span class="sub">${sp.beetle && p.sex === 'F' ? ' (암컷은 뿔·턱이 작아서 조금 약하긔)' : ''}</span></div>
  <div class="stt"><div>체력<b>${st.hp}</b></div><div>공격<b>${Math.round(st.atk)}</b></div><div>방어<b>${Math.round(st.def)}</b></div><div>속도<b>${Math.round(st.spd)}</b></div></div>
  <details class="arena-details"><summary>특기 · 전적 · DNA</summary><div class="d">타입 ${TNAME[FTYPE[p.sp]]} (${TNAME[TBEAT[FTYPE[p.sp]]]}에 강함) · Lv.${st.level} · 필살기 「${st.skill}」 (${(SKILLFX[p.sp] || {}).d || ''})${st.mm ? ` · 체장 ${st.mm}mm` : ''} · 전적 ${p.bw || 0}승 ${p.bl || 0}패 · 훈련 ${Math.round(p.bxp || 0)} · 오늘 남은 배틀 ${5 - a.n}/5</div><div class="d">DNA (10점 만점) · 체력 ${battleGenes(p).hp} · 공격 ${battleGenes(p).atk} · 방어 ${battleGenes(p).def} · 속도 ${battleGenes(p).spd}</div></details><div class="bt"><button id="bTrain">곤충젤리 훈련 (젤리 1개 · 오늘 ${2 - (a.tr || 0)}번)</button></div></div>
  <details class="arena-details"><summary>대회 규칙</summary><p class="sub">한 턴에 한 번씩 행동하긔. 기습은 먼저 움직이고, 같은 우선도에서는 빠른 쪽이 먼저이긔. 방어 변화는 경기 내내 유지되긔. 종 특기와 회복은 경기마다 사용 횟수가 정해져 있긔. 3턴을 버티면 필살기를 쓸 수 있긔. 배틀과 훈련으로 레벨이 오르고, 번식하면 부모의 DNA를 물려받을 수 있긔.</p></details>${why ? `<p class="tagno" style="margin:0">${why}</p>` : ''}<div id="tierL"></div><button id="mClose">닫기</button>`;
  modal(html);
  $('arenaName').textContent=p.name;drawThumb($('arenaPortrait'),p.sp,false,p.morph,p.stage);
  $('bTrain').disabled = (a.tr || 0) >= 2 || boarded(p) || ((S.inv.jelly || 0) <= 0 && !Object.values(S.drillVouchers||{}).some(n=>n>0));
  if(p.drillRun){$('bTrain').disabled=false;$('bTrain').textContent='진행 중인 훈련 이어가긔';}
  $('bTrain').onclick = () => openDrills(p);
  TIERS.slice(0, 4).forEach((t, i) => {
    const box = document.createElement('div'); box.className = 'ib';
    const locked = i > a.tier, done = i < a.tier;
    box.innerHTML = `<div class="t"><b>${t.n}</b><span class="sub">${locked ? '잠김' : done ? '우승!' : `진행 ${a.prog}/3`} · 상금 ${t.prize}코인</span></div><div class="d">${locked ? '앞 대회에서 우승하면 열리긔' : '상대: ' + t.rivals.join(', ')}</div>`;
    if (!locked){ const bt = document.createElement('div'); bt.className = 'bt'; const b = document.createElement('button'); b.className = 'hi'; b.textContent = done ? '연습 경기' : `${t.rivals[Math.min(2, a.prog)]}에게 도전`; b.disabled = !!why; b.onclick = () => startBattle(p, i, done); bt.appendChild(b); box.appendChild(bt); }
    $('tierL').appendChild(box);
  });
  if (a.tier >= 4){ const L = league(), B = leagueBoard(), t = TIERS[4], box = document.createElement('div'); box.className = 'ib';
    box.innerHTML = `<div class="t"><b>시즌 리그</b><span class="sub">이번 시즌 ${L.w}승 ${L.l}패 · 남은 ${B.left}일 · 시즌 챔피언 ${L.titles}회</span></div><div class="d">${L.done ? '이번 주 시즌 챔피언 달성! 다음 주에 새 시즌이 열리긔' : `5승하면 시즌 챔피언 (마지막 상대 한카이) · 승리 ${t.prize}코인`}<br>순위 ${B.rank}위 · ${B.rows.map(r => `${r[0]} ${r[1]}점`).join(' · ')}</div>`;
    const bt = document.createElement('div'); bt.className = 'bt'; const b = document.createElement('button'); b.className = 'hi'; b.textContent = L.done ? '리그 연습 경기' : `${L.w >= 4 ? '라이벌 한카이' : t.rivals[Math.min(3, L.w)]}에게 도전`; b.disabled = !!why; b.onclick = () => startBattle(p, 4, !!L.done); bt.appendChild(b); box.appendChild(bt); $('tierL').appendChild(box); }
  const seen = (S.rivalSeen || []).map((v, i) => v ? i : -1).filter(i => i >= 0);
  if (seen.length){ const b = document.createElement('button'); b.textContent = `라이벌 한카이 이야기 ${seen.length}/4`; b.style.width = '100%'; b.onclick = () => modal(`<h2>라이벌 한카이</h2>${rivalBox(RIVAL.pre[0], 1)}${seen.map(i => `<div class="ib"><b>${RIVAL.story[i][0]}</b><p style="margin:4px 0">${RIVAL.story[i][1]}</p></div>`).join('')}<button id="mClose">닫기</button>`); $('tierL').appendChild(b); }
}
function startBattle(p, ti, practice){
  const a = arena(), t = TIERS[ti];
  if (!canFight(p) || boarded(p) || p.sick || p.health < 40 || (p.molt && p.molt.ph !== 'done') || a.n >= 5 || ti > a.tier) return;
  a.n++; save();
  const pool = Object.keys(FIGHT).filter(k => ti >= 2 || SPI[k].rar <= 2 + ti);
  const L = t.league ? league() : null, step = L ? L.w : a.prog, last = L ? 4 : 2;
  const boss = !practice && step >= last, rv = boss ? RIVAL.team[ti] : null;
  const esp = rv ? rv[0] : pick(pool);
  const rival = rv ? RIVAL.n : practice ? pick(t.rivals.filter(r => !r.includes(RIVAL.n))) : t.rivals[Math.min(last - 1, step)];
  const ep = {sp:esp, morph:0, stage:2, sex:'M', health:100, mood:80, bxp:ti * 6 + (boss ? 9 : 0), pers:{trait:pick(Object.keys(TRAITS))}, name:rv ? `한카이의 ${rv[1]}` : rival + '의 ' + SPI[esp].n.split(' ').pop()};
  if (rv){ ep.bgenes = {hp:7 + Math.min(2, ti), atk:7 + Math.min(2, ti), def:7, spd:7}; ep.bsz = .55 + ti * .1; }
  const ms = fStats(p), es = fStats(ep, t.mult * (boss ? 1.1 : 1));
  BAT = {ti, practice, boss, rival:!!rv, me:fighter(p,ms), en:fighter(ep,es), round:0, anim:null, over:false, lock:false};
  const side=(id,label,sp)=>`<section class="fighter-card ${id}"><header>${label}<span>${TNAME[FTYPE[sp]]}</span></header><strong id="${id}Name"></strong><div class="fighter-hp">HP <b id="b${id}Hp"></b></div><div class="hpb"><i id="b${id}Bar"></i></div><div class="charge" id="b${id}G"></div></section>`;
  const advantage=tAdv(p.sp,esp);
  modal(`<div class="bat duel"><div class="duel-heading"><strong>${t.n}</strong><span>${practice?'연습 경기':boss?'결승 · 라이벌전':(step+1)+'회전'}</span></div>${rv?`<div id="rivalTalk">${rivalBox(RIVAL.pre[ti],2)}</div>`:''}<div class="duel-pair">${side('Me','내 곤충',p.sp)}${side('En','상대 곤충',esp)}</div>
    <div class="duel-stage"><canvas id="bCv" width="128" height="72" aria-label="곤충 경기장"></canvas><span>상성 ${advantage>1?'유리':advantage<1?'불리':'보통'}</span></div>
    <div class="duel-strip"><b id="bRound"></b><span id="bHint" role="status"></span></div><div class="bmoves" id="bMoves"></div>
    <div id="bLatest" aria-live="polite" hidden></div><details class="battle-history"><summary>전체 전투 기록</summary><div class="blog" id="bLog">경기 시작</div></details></div>`);
  $('MeName').textContent=p.name;$('EnName').textContent=rv?ep.name:SPI[esp].n;$('EnName').title=ep.name;
  planRound(); batUI();
  cancelAnimationFrame(batRaf); batLoop();
}
function planRound(){
  BAT.round++;
  $('bRound').textContent=BAT.round+'턴';
  $('bHint').textContent='기술 선택';
}
function battleStatus(u){
  const effects=[u.armor?'방어 '+(u.armor>0?'+':'')+u.armor:'',u.slow?'속도 −'+u.slow:'',u.toxin?'중독 '+u.toxin+'턴':'',u.weak?'공격 −'+u.weak:'',u.bleed?'조임 '+u.bleed+'턴':'',u.stun?'뒤집힘':'',u.evade?'의태':''].filter(Boolean);
  return '<span aria-label="필살 '+u.g+'/3">필살 <b>'+'◆'.repeat(u.g)+'◇'.repeat(3-u.g)+'</b></span>'+effects.map(x=>'<em>'+x+'</em>').join('');
}
function batUI(){
  const me = BAT.me, en = BAT.en;
  $('bMeHp').textContent = `${Math.max(0, Math.ceil(me.hp))}/${me.st.hp}`; $('bEnHp').textContent = `${Math.max(0, Math.ceil(en.hp))}/${en.st.hp}`;
  $('bMeBar').style.width = Math.max(0, me.hp / me.st.hp * 100) + '%'; $('bEnBar').style.width = Math.max(0, en.hp / en.st.hp * 100) + '%';
  $('bMeG').innerHTML=battleStatus(me); $('bEnG').innerHTML=battleStatus(en);
  const el = $('bMoves'); el.innerHTML = '';
  if (BAT.over){ const b = document.createElement('button'); b.className = 'sk'; b.textContent = '돌아가긔'; b.onclick = () => { cancelAnimationFrame(batRaf); const p = BAT.me.p; BAT = null; closeModal(); renderAll(); if (canFight(p)) openArena(p); }; el.appendChild(b); return; }
  for(const key of moveSet(me)){
    const m=MOVES[key],b=document.createElement('button'),detail=document.createElement('small');
    const count=document.createElement('span');count.className='move-count';
    b.dataset.kind=key;b.textContent=key==='skill'?me.st.skill:m.n;
    count.textContent=key==='skill'?me.g+'/3':m.pp?(m.pp-(me.pp[key]||0))+'/'+m.pp:'∞';
    detail.textContent=key==='skill'?(me.g===3?'준비 완료 · ':'충전 중 · ')+((SKILLFX[me.p.sp]||{}).d||'강력한 일격'):key==='mend'&&me.hp===me.st.hp?'체력 가득':m.desc;b.append(count);
    b.append(detail);b.disabled=BAT.lock||!usable(me,key);b.onclick=()=>turn(key);el.append(b);
  }
}
function resolveMove(att,def,key){
  if(att.stun){att.stun=0;battleLine(att.p.name+' · 뒤집혀서 이번 턴은 움직이지 못했긔');return;}
  const fx=key==='skill'?(SKILLFX[att.p.sp]||{}):{},move=key==='skill'?{...MOVES.skill,power:fx.power||MOVES.skill.power,hits:fx.hits||1}:MOVES[key],label=key==='skill'?att.st.skill:move.n;
  if(move.pp)att.pp[key]=(att.pp[key]||0)+1;
  att.g=key==='skill'?0:Math.min(3,att.g+1);
  let result='';
  if(key==='brace'){att.armor=Math.min(2,att.armor+1);result='방어 상승';}
  else if(key==='mend'){const prev=att.hp;att.hp=Math.min(att.st.hp,prev+Math.ceil(att.st.hp*.3));result='체력 +'+(att.hp-prev);}
  else{
    const typed=!['basic','quick'].includes(key),mult=typed?tAdv(att.p.sp,def.p.sp):1;
    let total=0;
    if(def.evade){def.evade=0;result='의태에 속아서 빗나갔긔!';}
    else{
    for(let i=0;i<(move.hits||1);i++)total+=Math.max(2,Math.round((att.st.atk*Math.pow(.8,att.weak||0)*move.power*(.93+rnd()*.14)-def.st.def*(fx.pierce?.15:.44))*mult*(fx.pierce?1:Math.pow(.8,def.armor))*(fx.crit?1.5:1)));
    def.hp=Math.max(0,def.hp-total);result=total+' 피해'+((move.hits||1)>1?' ('+move.hits+'연타)':'')+(fx.crit?' · 치명타!':'')+(mult>1?' · 효과가 뛰어나다!':mult<1?' · 효과가 약하다':'');
    if(fx.drain){const h=Math.round(total*fx.drain);att.hp=Math.min(att.st.hp,att.hp+h);result+=' · 흡혈 +'+h;}
    if(move.guardUp&&att.armor<2){att.armor++;result+=' · 방어 상승';}
    if(fx.selfArmor){att.armor=Math.min(2,att.armor+fx.selfArmor);result+=' · 방어 상승';}
    if(move.heal){const prev=att.hp;att.hp=Math.min(att.st.hp,att.hp+Math.ceil(att.st.hp*move.heal));result+=' · 체력 +'+(att.hp-prev);}
    if(fx.heal){const prev=att.hp;att.hp=Math.min(att.st.hp,att.hp+Math.ceil(att.st.hp*fx.heal));result+=' · 체력 +'+(att.hp-prev);}
    if(fx.evade){att.evade=1;result+=' · 의태';}
    }
    if(def.hp>0&&total>0){
      if(fx.armor&&def.armor>-2){def.armor--;result+=' · 방어 하락';}
      if(fx.slow){def.slow=Math.min(2,def.slow+fx.slow);result+=' · 속도 크게 하락';}
      if(fx.toxin){def.toxin=Math.max(def.toxin,fx.toxin);result+=' · 중독 '+fx.toxin+'턴';}
      if(fx.stun){def.stun=1;result+=' · 뒤집힘!';}
      if(fx.bleed){def.bleed=fx.bleed;result+=' · 조이기';}
      if(fx.weaken&&(def.weak||0)<2){def.weak=(def.weak||0)+1;result+=' · 공격 하락';}
      if(move.armor && def.armor>-2){def.armor--;result+=' · 방어 하락';}
      if(move.slow && def.slow<2){def.slow++;result+=' · 속도 하락';}
      if(move.toxin){def.toxin=3;result+=' · 중독';}
      if(move.bleed){def.bleed=2;result+=' · 조이기 2턴';}
      if(move.weaken&&(def.weak||0)<2){def.weak=(def.weak||0)+1;result+=' · 공격 하락';}
    }
    BAT.anim={who:att===BAT.me?'me':'en',t:0,big:key==='skill'};
  }
  battleLine(att.p.name+'의 '+label+' → '+result);
}
function battleLine(line){
  const log=$('bLog'),row=document.createElement('div');row.textContent=line;log.append(row);log.scrollTop=log.scrollHeight;
  $('bLatest').hidden=false;$('bLatest').textContent=line;
}
function turn(key){
  const battle=BAT;if(!battle||battle.lock||battle.over||!usable(battle.me,key))return;
  const {me,en}=battle,reply=enemyMove(en,me);
  const speed=(u,k)=>((k==='skill'&&SKILLFX[u.p.sp]?.priority)||MOVES[k].priority||0)*10000+u.st.spd*Math.pow(.75,u.slow);
  const actions=[[me,en,key],[en,me,reply]];
  if(speed(en,reply)>speed(me,key)||(speed(en,reply)===speed(me,key)&&rnd()<.5))actions.reverse();
  battle.lock=true;$('bHint').textContent='행동 중';battleLine('── '+battle.round+'턴 ──');
  const live=()=>BAT===battle&&!$('modal').hidden;
  const next=()=>{
    if(!live())return;
    if(me.hp<=0||en.hp<=0){battle.lock=false;finishBattle(me.hp>0);return;}
    if(actions.length){resolveMove(...actions.shift());batUI();setTimeout(next,420);return;}
    for(const u of [me,en])if(u.toxin){u.toxin--;const hit=Math.min(u.hp,Math.max(1,Math.ceil(u.st.hp*.07)));u.hp-=hit;battleLine(u.p.name+' · 독 피해 '+hit);}
    for(const u of [me,en])if(u.bleed&&u.hp>0){u.bleed--;const hit=Math.min(u.hp,Math.max(1,Math.ceil(u.st.hp*.08)));u.hp-=hit;battleLine(u.p.name+' · 조이기 피해 '+hit);}
    battle.lock=false;
    if(me.hp<=0||en.hp<=0){finishBattle(me.hp>0);return;}
    planRound();batUI();
  };
  next();
}
function finishBattle(win){
  const a = arena(), t = TIERS[BAT.ti], p = BAT.me.p;
  if(BAT.over)return;BAT.over = true;projectProgress('battle');
  let msg;
  if (win){
    const prize = BAT.practice ? Math.round(t.prize / 3) : t.prize * (BAT.boss ? 2 : 1);
    addCoins(prize, 'battle'); p.bw = (p.bw || 0) + 1; p.bxp = (p.bxp || 0) + (BAT.boss ? 3 : 1); p.mood = clamp(p.mood + 6);
    msg = `승리!! 상금 ${prize}코인`;
    if (!BAT.practice && rnd() < .3){ S.inv.jelly = (S.inv.jelly || 0) + 2; msg += ' · 곤충젤리 2개'; }
    if (BAT.rival){ S.rivalSeen ||= []; const ch = Math.min(3, BAT.ti); if (!S.rivalSeen[ch] && BAT.ti <= 3){ S.rivalSeen[ch] = 1; setTimeout(() => toast(`라이벌 이야기 「${RIVAL.story[ch][0]}」가 열렸긔`), 600); } if ($('rivalTalk')) $('rivalTalk').innerHTML = rivalBox(RIVAL.lose[BAT.ti], 3); }
    if (t.league && !BAT.practice){ const L = league(); L.w++; if (BAT.boss && !L.done){ L.done = 1; L.titles = (L.titles || 0) + 1; addCoins(500, 'battle'); S.inv.jelly = (S.inv.jelly || 0) + 10; S.drillVouchers ||= {}; ['atk', 'def', 'spd'].forEach(k => S.drillVouchers[k] = (S.drillVouchers[k] || 0) + 2); S.rep ||= {xp:0}; S.rep.xp += 40; msg += ' · 시즌 챔피언!! 500코인 · 젤리 10 · 훈련 무료권 6장 · 평판 +40'; bump('cup'); } }
    if (!BAT.practice && !t.league){ a.prog++; if (a.prog >= 3){ S.inv.jelly = (S.inv.jelly || 0) + 10; S.drillVouchers ||= {}; ['atk', 'def', 'spd'].forEach(k => S.drillVouchers[k] = (S.drillVouchers[k] || 0) + 1); msg += ' · 우승 상품: 곤충젤리 10개 · 훈련 무료권 3장'; msg += ` · ${t.n} 우승!!`; if (!S.cups) S.cups = {}; if (!S.cups[a.tier]){ S.cups[a.tier] = 1; bump('cup'); } if (a.tier < TIERS.length - 1){ a.tier++; msg += ` 다음 대회 「${TIERS[a.tier].n}」가 열렸긔`; } a.prog = 0; } }
    addLog(`${t.n} 배틀 승리! +${prize}코인`, p);
  } else {
    if (BAT.rival && $('rivalTalk')) $('rivalTalk').innerHTML = rivalBox(RIVAL.win[BAT.ti], 2); if (t.league && !BAT.practice) league().l++;
    p.bl = (p.bl || 0) + 1; p.bxp = (p.bxp || 0) + .3; p.mood = clamp(p.mood - 10); p.health = clamp(p.health - 6);
    msg = '졌긔… 기분이랑 건강이 조금 깎였긔. 컨디션 좋을 때 다시 도전하시긔';
    addLog(`${t.n} 배틀 패배…`, p);
  }
  battleLine(msg);$('bHint').textContent=win?'승리':'패배';
  save(); renderTop(); batUI();
}
function batLoop(){
  const cv = $('bCv'); if (!cv || !BAT){ return; }
  const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  // 그루터기 경기장
  g.fillStyle = '#1E3A22'; g.fillRect(0, 0, 128, 72);
  for (let i = 0; i < 30; i++){ g.fillStyle = i % 2 ? '#2A4A2A' : '#24422A'; g.fillRect(Math.floor(hash(i, 3) * 128), Math.floor(hash(i, 4) * 30), 6, 3); }
  E(g, 64, 60, 62, 13, '#5A3A20'); E(g, 64, 58, 60, 11, '#A8784A'); E(g, 64, 58, 44, 8, '#B88A58'); E(g, 64, 58, 26, 5, '#A8784A'); E(g, 64, 58, 10, 2, '#B88A58');
  const A = BAT.anim; let dm = 0, de = 0, shake = 0;
  if (A){ A.t += .07; const k = Math.sin(Math.min(1, A.t) * Math.PI); if (A.who === 'me' || A.who === 'both') dm = k * 18; if (A.who === 'en' || A.who === 'both') de = k * 18; if (A.t > .45 && A.t < .7) shake = A.big ? 3 : 1.5; if (A.t >= 1) BAT.anim = null; }
  const fr = Math.floor(performance.now() / 160);
  const drawF = (p, x, flip, hurt) => { const sp = SPI[p.sp]; const b = petSprite(p, fr, 'idle', {}); const oy = TOPV.has(sp.spr.k) ? 58 - 38 : 58 - 46; const sx = (hurt ? (rnd() - .5) * shake * 2 : 0); b.draw(g, x - 42 + sx, oy, flip); };
  const meHurt = A && (A.who === 'en' || A.who === 'both'), enHurt = A && (A.who === 'me' || A.who === 'both');
  drawF(BAT.en.p, 92 - de, true, enHurt);
  drawF(BAT.me.p, 36 + dm, false, meHurt);
  if (A && A.t > .4 && A.t < .75){ const cx = 64, cy = 44; g.fillStyle = A.big ? '#FFE070' : '#FFFFFF'; [[0, -4], [0, 4], [-4, 0], [4, 0], [-3, -3], [3, 3], [3, -3], [-3, 3]].forEach(([a2, b2]) => g.fillRect(cx + a2, cy + b2, 2, 2)); g.fillRect(cx - 1, cy - 1, 3, 3); }
  batRaf = requestAnimationFrame(batLoop);
}
