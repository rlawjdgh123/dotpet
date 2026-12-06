/* ================= 행동 ================= */
const curPet = () => S.pets[S.cur];
function act(kind, arg){ const p0 = curPet(), pre = careSnap(p0); actCore(kind, arg); if (p0 && ['feed', 'clean', 'change', 'dish', 'mist'].includes(kind)){ const g = careReward(p0, pre); if (g){ renderTop(); } } }
function actCore(kind, arg){
  const p = curPet(); if (!p) return; const sp = SPI[p.sp];
  if(isMissing(p)){ showIncidents(); return; }
  const aw = awake(sp);
  if (kind === 'feed'){
    const fd = FOODS[arg];
    if (p.molt && p.molt.ph === 'pre'){ say('먹이를 안 먹긔. 탈피 전이라 그렇긔', p); return; }
    if (p.molt && p.molt.ph === 'molt'){ say('탈피 중이라 먹이를 넣으면 안 되긔! 귀뚜라미가 오히려 물 수 있긔', p); p.health = clamp(p.health - 15); return; }
    if (p.molt && p.molt.ph === 'post'){ say('송곳니가 아직 말랑하긔. 조금 더 기다리시긔', p); return; }
    if (p.fast > 0){ if (fd && S.inv[arg]>0) spawnFood(arg,sp,true); say(p.fastK === 'brum' ? '브루메이션 중이라 안 먹긔. 물만 챙겨주시긔' : '먹이를 거부하긔… 거식 중이긔 (볼파이톤은 흔한 일이긔)', p); return; }
    let diet = sp.diet;
    if (sp.beetle){ if (p.stage === 1){ say('번데기는 아무것도 안 먹긔', p); return; } diet = p.stage === 0 ? LARVA_DIET : {jelly:1, fruit:.7}; }
    const eff = diet[arg];
    if (eff === -1){ p.health = clamp(p.health - 10); say(sp.g === 'turt' ? `${sp.n}한테 과일은 독이긔! 당분 때문에 설사·장내 기생충이 늘어나긔. 풀·잎채소만 주시긔` : `${sp.n}는 당분을 먹으면 당뇨 위험이 있긔! 과일은 주지 마시긔`, p); return; }
    if (!eff){ say(`${fd.n}은(는) 안 먹긔. ${sp.n}의 먹이가 아니긔`, p); return; }
    if ((S.inv[arg] || 0) <= 0){ say(`${fd.n} 재고가 없긔. 샵 → 먹이에서 사오시긔`, p); return; }
    if (p.food > 92){ spawnFood(arg,sp,true); say('배불러서 안 먹긔', p); return; }
    const pr = p.pers || {};
    let e2 = eff;
    if (pr.trait === '까다로움' && arg !== pr.fav) e2 *= .6;
    const need = BIG.includes(sp.id) && p.stage === 2 ? 2 : 1;
    if ((S.inv[arg] || 0) < need){ say(`이 덩치는 ${fd.n} ${need}회분이 필요한데 재고가 모자라긔`, p); return; }
    S.inv[arg] -= need; quest('feed'); if (sp.beetle && p.stage === 0) larvaEat(p, sp, arg); if (ROD[sp.id]) rodAte(p, arg);
    p.food = clamp(p.food + fd.v * e2);
    if (!p.fed1){ p.fed1 = 1; diaryAdd(p, `첫 식사! ${fd.n}을(를) 먹었긔`); }
    bondAdd(p, e2 > 0 ? .6 : 0);
    p.mood = clamp(p.mood + 6 * e2 + (arg === pr.fav ? 10 : 0) - (arg === pr.hate ? 8 : 0) + (pr.trait === '먹보' ? 5 : 0));
    let dusted = false;
    if (sp.calc){ if ((fd.ins || fd.dust) && $('dust').checked && (S.inv.calc || 0) > 0){ S.inv.calc--; dusted = true; p.calc = clamp(p.calc + 18); } else if (fd.calc) p.calc = clamp(p.calc + fd.calc); }
    if (arg === pr.fav){ spawnFood(arg, sp); p.poopT = 6 + Math.floor(rnd() * 6); const first = !p.known.fav; p.known.fav = 1; say(first ? `엄청 허겁지겁 먹긔! 이 친구는 ${fd.n}을(를) 제일 좋아하는 것 같긔 (취향 발견)` : `${fd.n}! 이 친구가 제일 좋아하는 먹이긔${dusted ? ' (칼슘 더스팅)' : ''}`, p); save(); renderAll(); return; }
    if (arg === pr.hate){ spawnFood(arg, sp); p.poopT = 6 + Math.floor(rnd() * 6); p.known.hate = 1; say(`먹긴 했는데… 이 친구는 ${fd.n}을(를) 별로 안 좋아하는 것 같긔`, p); save(); renderAll(); return; }
    if (sp.g === 'rod' && sp.id !== 'hedge') cheekT = 30;
    p.poopT = 6 + Math.floor(rnd() * 6);
    spawnFood(arg, sp);
    const lines = sp.g === 'rod' && sp.id !== 'hedge' ? ['볼주머니가 빵빵해졌긔', '오물오물 먹긔'] : eff >= 1 ? ['최애 먹이긔! 냠냠', '허겁지겁 먹긔', '맛있긔'] : ['먹긴 먹긔', '그럭저럭이긔'];
    if (sp.id === 'pacman') lines.push('한입에 꿀꺽했긔');
    if (sp.colony) lines.push('우르르 몰려들긔');
    if (!aw && sp.act === 'n') lines.push('밤에 먹으려고 남겨두긔');
    say(pick(lines) + (dusted ? ' (칼슘 더스팅 완료)' : ((fd.ins || fd.dust) && sp.calc && $('dust').checked ? ' (칼슘 파우더가 떨어졌긔)' : '')), p);
  }
  else if (kind === 'mist'){
    if (sp.g === 'rod'){ p.clean = clamp(p.clean - 15); say('소동물한테 분무하면 안 되긔! 베딩이 젖으면 피부병·감기 걸리긔', p); save(); renderAll(); return; }
    const room = sp.hum[1] - p.hum; p.hum = clamp(p.hum + (room > 20 ? 25 : Math.max(5, room + 3)));   // 적정 위쪽에 가까우면 살짝만 오르긔
    if (sp.mist) p.water = clamp(p.water + 22);
    mistT = 12; actor.mist = frame;
    if (p.hum > sp.hum[1] + 10) say(`습도 ${p.hum.toFixed(0)}%… ${sp.n}에겐 너무 습하긔`, p);
    else say(sp.mist ? '벽에 맺힌 물방울을 핥아 먹긔' : '촉촉해졌긔', p);
  }
  else if (kind === 'dish'){ if (sp.id === 'veiled'){ p.water = clamp(Math.max(p.water, 35)); say('카멜레온은 고인 물을 잘 못 알아보긔. 물그릇으로는 조금만 마셨긔. 분무해주시긔', p); save(); renderAll(); return; } p.water = 100; say(sp.g === 'rod' ? '급수기에 새 물을 채웠긔' : sp.mist ? '물그릇보다 물방울을 더 좋아하긴 하긔' : '물그릇을 새 물로 채웠긔', p); }
  else if (kind === 'change'){ p.clean = 100; p.poop = 0; p.water = 100; say('환수 완료! 물이 맑아졌긔', p); sparkT = 10; }
  else if (kind === 'clean'){ quest('clean'); p.clean = 100; p.poop = 0; sparkT = 10; say(sp.colony ? '청소 완료. 등각류는 배설물도 분해해서 너무 자주 안 해도 되긔' : '깨끗해졌긔', p); }
  else if (kind === 'lamp'){
    const e = EQ(p), nl = Math.max(-1, Math.min(3, p.lamp + arg));
    if (nl > 0 && !e.heat){ say('히팅 램프가 없긔. 사육장 관리 → 장비에서 설치하시긔', p); return; }
    if (nl < 0 && !e.cool){ say('쿨링 팬이 없긔. 사육장 관리 → 장비에서 설치하시긔', p); return; }
    p.lamp = nl; say(p.lamp < 0 ? '쿨러를 켰긔' : p.lamp === 0 ? '히터를 껐긔. 실내 온도로 맞춰지긔' : `히터 ${p.lamp}단계긔. 목표 ${targetTemp(p)}°C`, p); }
  else if (kind === 'observe'){
    if (p.observedDay === dayOf()){ say('오늘은 이미 충분히 지켜봤긔', p); return; }
    p.observedDay = dayOf(); bondAdd(p, 2);
    say(aw ? '가만히 지켜보니 천천히 움직이기 시작했긔' : '조용히 잠든 모습을 지켜봤긔', p);
  }
  else if (kind === 'handle'){
    if (p.molt && p.molt.ph !== 'done'){ say('탈피 시기엔 절대 만지면 안 되긔!', p); return; }
    reactT = 18;
    const sleepy = !aw, nowT = gNow(), tooSoon = p.hT && nowT >= p.hT && nowT - p.hT < 4 * 3600e3;   // 게임 4시간 p.hT = nowT;
    if (!tooSoon && !sleepy && canHold(p)) p.gentleness=clamp((p.gentleness||0)+4);
    if (tooSoon && sp.handle !== 'no'){ p.mood = clamp(p.mood - 8); bondAdd(p, -.3); say(pick(['방금 만졌잖긔… 좀 쉬게 해주시긔', '자꾸 꺼내니까 지쳤긔. 몇 분 쉬게 두시긔', '손이 또 오니까 움찔하긔']), p); return; }
    if (!sleepy && ['love', 'ok', 'roll'].includes(sp.handle)) bondAdd(p, sp.handle === 'love' ? 2.5 : 1.2); else if (sleepy) bondAdd(p, -.5);
    switch (sp.handle){
      case 'love': if ((p.pers || {}).trait === '겁쟁이' && rnd() < .5){ p.mood = clamp(p.mood - 6); say('겁쟁이라 손 위에서 굳어버렸긔', p); break; }
        p.mood = clamp(p.mood + (sleepy ? -4 : 14)); heartT = sleepy ? 0 : 14; say(sleepy ? '자다 깼긔… 비몽사몽이긔' : pick(sp.id === 'beardie' ? ['머리를 까딱까딱 인사하긔', '손 위에서 따뜻해서 좋긔'] : sp.id === 'bts' ? ['파란 혀를 날름거리긔', '묵직하게 손에 안기긔'] : sp.g === 'rod' ? ['손 냄새를 킁킁 맡긔', '손바닥에서 그루밍하긔'] : ['손 위에서 얌전하긔', '기분 좋아 보이긔']), p); break;
      case 'ok': {
        const trt = (p.pers || {}).trait;
        p.mood = clamp(p.mood + (sleepy ? -10 : (trt === '애교쟁이' || trt === '대담함') ? 12 : trt === '겁쟁이' ? -6 : 5));
        if (sp.id === 'crested' && p.tail && p.mood < 40 && rnd() < .4){ p.tail = false; say('놀라서 꼬리를 끊어버렸긔!! 크레는 꼬리가 다시 안 자라긔…', p); break; }
        if (sp.id === 'milli'){ curlT = 30; say('돌돌 말렸긔. 만진 손은 꼭 씻으시긔', p); break; }
        const okMsg = {stick:'가지인 척 몸을 흔들흔들하긔', leafins:'바람에 흔들리는 나뭇잎처럼 살랑살랑하긔', ghost:'죽은 잎인 척 꼼짝 안 하긔', tiger:'통통한 몸으로 손 위를 뒤뚱 걷긔', milk:'손에 끈적한 우윳빛 점액이 묻었긔. 손 씻으시긔'}[sp.id];
        if (okMsg){ heartT = sleepy ? 0 : 6; say(okMsg, p); break; }
        if (sp.id === 'roach'){ hissT = 16; say('쉬이이익! 쉭쉭거리긔', p); break; }
        if (sp.id === 'hedge'){ say(sleepy ? '후욱후욱! 가시를 바짝 세웠긔' : '킁킁… 새 냄새에 거품 침을 가시에 바르긔(셀프 안팅)', p); break; }
        if (sp.id === 'leachie' && rnd() < .5){ say('그르르르… 으르렁거리긔', p); break; }
        if (sp.id === 'crested' || sp.id === 'gargoyle' || sp.id === 'chahoua'){ say(sleepy ? '자다 깨서 폴짝 뛰었긔' : '손에서 손으로 폴짝폴짝 걷긔', p); break; }
        heartT = sleepy ? 0 : 8; say(sleepy ? '자고 있었긔…' : '얌전히 있긔', p); break; }
      case 'hate': {
        bondAdd(p, -1.5);
        p.mood = clamp(p.mood - ((p.pers || {}).trait === '대담함' ? 8 : (p.pers || {}).trait === '겁쟁이' ? 26 : 18));
        if (sp.id === 'frogeye') say('사각사각! 꼬리 비늘을 비벼 경고하긔. 피부가 약해 비늘 벗겨지긔!', p);
        else if (sp.id === 'pristurus') say('꼬리를 전갈처럼 말아 올리고 경고하긔', p);
        else if (sp.id === 'tokay') say('토-케이!! 콱 물었긔. 엄청 아프긔', p);
        else if (sp.id === 'dayg') say('도망가다 피부가 찢어질 뻔했긔. 데이게코는 보는 용이긔', p);
        else if (sp.id === 'pacman') say('덥석! 손가락을 물었긔. 팩맨은 일단 물고 보긔', p);
        else if (sp.id === 'axo' || sp.id === 'newt'){ p.health = clamp(p.health - 5); say('사람 손은 너무 뜨겁긔! 피부 점막이 상하긔', p); }
        else if (sp.id === 'robo') say('순식간에 손에서 탈출했긔. 너무 빠르긔', p);
        else if (sp.id === 'satanic') say('입을 쩍 벌리고 빨간 입속을 보여주며 위협하긔', p);
        else if (sp.id === 'redeye') say('빨간 눈을 번쩍 떠서 깜짝 놀래키긔', p);
        else if (sp.id === 'tomato') say('몸을 빵빵하게 부풀리고 끈적한 진액을 냈긔', p);
        else if (sp.id === 'azureus' || sp.id === 'bumble') say('피부가 예민해서 만지면 안 되긔. 사람 손의 기름이 해롭긔', p);
        else if (sp.id === 'budgett') say('꺄아악!! 비명을 지르며 입을 쩍 벌렸긔', p);
        else if (sp.id === 'firesal' || sp.id === 'emperor'){ p.health = clamp(p.health - 3); say('피부 독샘에서 독액이 나왔긔. 꼭 손 씻으시긔', p); }
        else say('싫어하긔… 스트레스 받았긔', p);
        angryT = 14; break; }
      case 'no': p.mood = clamp(p.mood - 25); angryT = 14; say({scorp:'집게를 번쩍 들고 꼬리를 세웠긔! 만지면 안 되긔', hadrurus:'꼬리를 바짝 세우고 경고하긔! 만지면 안 되긔', gbb:'거미줄 속으로 쏙 숨었긔', cobalt:'구세계 종이라 털 대신 바로 물려고 덤비긔!', pinktoe:'폴짝 뛰어 도망가면서 똥을 쏘았긔', vinegaroon:'꼬리 쪽에서 식초 냄새 나는 산을 뿜었긔!', centi:'왕지네는 독이 세서 절대 맨손 금지긔!'}[sp.id] || '배 털을 발로 차서 날렸긔! 눈에 들어가면 큰일이긔', p); break;
      case 'dead': curlT = 40; say('벌러덩 뒤집혀서 죽은 척하긔. 한참 뒤에 슬그머니 일어나긔', p); break;
      case 'roll': rollT = 30; if (!sp.colony) curlT = 30; say(sp.colony ? '건드리니까 공처럼 동그랗게 말렸긔' : '머리를 몸통 속에 숨기고 공처럼 똘똘 말았긔', p); break;
      case 'run': runT = 20; say('후다닥 흩어져 도망가긔', p); break;
    }
  }
  else if (['chew', 'sand', 'vitc', 'tame'].includes(kind)){ rodAct(kind, p); return; }
  else if (kind === 'play'){
    if (encOf(p) && encOf(p).type === 'cage' && !EQ(p).wheel){ say('쳇바퀴가 없긔. 사육장 관리 → 장비에서 사주시긔', p); return; }
    if (!aw){ p.mood = clamp(p.mood - 6); say('자는 시간이라 귀찮아하긔', p); return; }
    p.mood = clamp(p.mood + 18); p.food = clamp(p.food - 5); wheelT = 40;
    say(sp.id === 'hedge' ? '쳇바퀴를 밤새 달리긔' : sp.id === 'gerbil' ? '신나서 땅을 파고 뒷발을 쿵쿵 치긔' : '쳇바퀴를 신나게 달리긔', p);
  }
  else if (kind === 'uv'){ uvOn = !uvOn; if (uvOn) say(sp.id === 'scorp' ? '블랙라이트를 켜니 형광 청록색으로 빛나긔!' : (sp.morphs[p.morph].c.gfp ? 'GFP라서 초록 형광으로 빛나긔!' : '블랙라이트를 켰긔… 별 변화는 없긔'), p); }
  else if (kind === 'help'){ p.stuck = false; p.stuckH = 0; p.health = clamp(p.health + 5); say('미지근한 물에 불려서 남은 허물을 살살 떼어줬긔', p); }
  else if (kind === 'vet'){ const vc = vetCost(sp); if (S.coins < vc){ say(`병원비 ${vc}코인이 부족하긔`, p); return; } spendCoins(vc, 'vet'); p.sick = false; p.crit = 0; p.health = 72; if (ROD[sp.id]){ p.teeth = Math.min(p.teeth || 30, 35); p.vitc = Math.max(p.vitc || 0, 60); } p.mood = clamp(p.mood + 10); say('병원 다녀왔긔. 이제 괜찮긔! 환경을 다시 점검해주시긔', p); }
  else if (kind === 'mate'){ mateChoice(p); return; }
  else if (kind === 'parth'){
    if (p.stage < 2 || p.gravid || p.breedCD > 0){ say('아직 알을 낳을 준비가 안 됐긔', p); return; }
    p.gravid = {t:24, dad:p.morph}; say('수컷 없이도 알을 품기 시작했긔 (단위생식)', p);
  }
  else if (kind === 'sell'){
    if (p.colony < 30){ say('분양하려면 30마리는 넘어야 하긔 (20마리는 남겨야 군체가 유지되긔)', p); return; }
    const d = isoDemand(sp.id), n = 10, gain = Math.max(1, Math.round(sp.price * .12 * d));
    if (d < .2){ say('찾는 사람이 없긔… 시장이 포화됐긔. 며칠 기다리긔', p); return; }
    p.colony -= n; addCoins(gain, 'iso_sale'); S.isoMarket[sp.id] = Math.max(.1, d - .2);
    say(`${n}마리 분양 → ${gain}코인 (수요 ${Math.round(d * 100)}% → ${Math.round(S.isoMarket[sp.id] * 100)}%)`, p);
  }
  save(); renderAll();
}
