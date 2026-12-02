/* 손놀이: 공기놀이 · 딱지치기 */
(function () {
  K.addT({
    en: { gonggi: 'Gonggi · five-stone catch', ddakji: 'Ddakji · paper tile flip', g_s1: 'Toss one stone', g_s2: 'Pick up stones', g_s3: 'Catch it', toss: 'Toss', catch: 'Catch', pickn: 'Pick up', got: 'Caught!', drop: 'Dropped!', notall: 'Not all picked up', st1: 'one at a time', st2: 'two at a time', st3: 'three, then one', st4: 'all four', kk: 'back-of-hand catch', nyeon: 'years (points)', stone: 'gonggi stones', pts: 'points',
      d_s1: 'Aim near the edge', d_s2: 'Hit hard on green', d_s3: 'Flip it over', aim: 'Aim', hit: 'Hit', flipped: 'It flipped!', close: 'So close!', miss: 'Missed!', tile: 'paper tile', hard: 'hard', edge: 'edge' },
    fr: { gonggi: 'Gonggi · osselets coréens', ddakji: 'Ddakji · retourner le carré', g_s1: 'Lancez un caillou', g_s2: 'Ramassez des cailloux', g_s3: 'Rattrapez-le', toss: 'Lancer', catch: 'Attraper', pickn: 'Ramasser', got: 'Attrapé !', drop: 'Tombé !', notall: 'Pas tous ramassés', st1: 'un par un', st2: 'deux par deux', st3: 'trois, puis un', st4: 'les quatre', kk: 'revers de la main', nyeon: 'ans (points)', stone: 'cailloux', pts: 'points',
      d_s1: 'Visez près du bord', d_s2: 'Frappez fort sur le vert', d_s3: 'Retournez-le', aim: 'Viser', hit: 'Frapper', flipped: 'Retourné !', close: 'Presque !', miss: 'Raté !', tile: 'carré de papier', hard: 'fort', edge: 'bord' },
    vi: { gonggi: 'Gonggi · tung bắt đá', ddakji: 'Ddakji · lật giấy gấp', g_s1: 'Tung một viên', g_s2: 'Nhặt đá', g_s3: 'Bắt lấy', toss: 'Tung', catch: 'Bắt', pickn: 'Nhặt', got: 'Bắt được!', drop: 'Rơi rồi!', notall: 'Chưa nhặt đủ', st1: 'từng viên', st2: 'hai viên một', st3: 'ba rồi một', st4: 'cả bốn viên', kk: 'bắt bằng mu bàn tay', nyeon: 'năm (điểm)', stone: 'đá gonggi', pts: 'điểm',
      d_s1: 'Nhắm gần mép', d_s2: 'Đập mạnh ở vùng xanh', d_s3: 'Lật nó lại', aim: 'Nhắm', hit: 'Đập', flipped: 'Lật rồi!', close: 'Tiếc quá!', miss: 'Trượt rồi!', tile: 'thẻ giấy gấp', hard: 'mạnh', edge: 'mép' },
    zh: { gonggi: '抓石子', ddakji: '翻纸牌', g_s1: '抛一颗石子', g_s2: '捡起石子', g_s3: '接住它', toss: '抛', catch: '接', pickn: '捡', got: '接住了！', drop: '掉了！', notall: '没捡完', st1: '一次一颗', st2: '一次两颗', st3: '三颗再一颗', st4: '四颗一起', kk: '手背接石子', nyeon: '年（分数）', stone: '石子', pts: '分',
      d_s1: '瞄准边缘', d_s2: '在绿色时用力打', d_s3: '把它翻过来', aim: '瞄准', hit: '打', flipped: '翻过来了！', close: '可惜！', miss: '没打中！', tile: '纸牌', hard: '用力', edge: '边缘' }
  });

  /* ───────── 공기놀이 ───────── */
  const STONE_COL = ['#E8473C', '#F2B630', '#2FA866', '#3D8BFD', '#F3EEE4'];
  const gArt = `<svg viewBox="0 0 200 140"><rect x="0" y="80" width="200" height="60" fill="#D9A866"/>${[0, 1, 2].map(i => `<line x1="0" y1="${92 + i * 16}" x2="200" y2="${92 + i * 16}" stroke="#B98544" stroke-width="2"/>`).join('')}
    <path d="M60 136c0-22 18-34 40-34s40 12 40 34z" fill="#FFD9B8" stroke="#C98B5C" stroke-width="3"/>
    ${[[100, 30], [58, 112], [146, 116], [80, 124], [124, 106]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M-10 -4 Q-9 -11 0 -11 Q9 -11 10 -4 Q11 6 0 9 Q-11 6 -10 -4z" fill="${STONE_COL[i]}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/><ellipse cx="-3" cy="-5" rx="3" ry="2" fill="#fff" opacity=".6"/></g>`).join('')}
    <path d="M100 44v40" stroke="#8A7B6C" stroke-width="2" stroke-dasharray="3 4"/></svg>`;
  const STG = [
    { need: [1, 1, 1, 1], ko: '한 알씩', k: 'st1' },
    { need: [2, 2], ko: '두 알씩', k: 'st2' },
    { need: [3, 1], ko: '세 알, 한 알', k: 'st3' },
    { need: [4], ko: '네 알', k: 'st4' },
    { kk: true, ko: '꺾기', k: 'kk' }
  ];
  function gonggi(root, api) {
    root.innerHTML = `<div class="hud" id="hud"></div><div class="cvwrap" id="cw"></div><div class="flash" id="fl"></div>
      <div class="ctrl"><div class="turn" id="turn"></div>${K.btn('던지기', 'toss', 'b', 'act')}</div>`;
    const $ = id => root.querySelector('#' + id);
    const C = K.canvas($('cw'), 640, 400), x = C.x, fl = $('fl'), act = $('act');
    const HAND = { x: 320, y: 338 }, G = 700, CATCH_T = 215;   // 아이 손에 맞게 느린 중력 · 넓은 받는 곳(215 ~ 손)
    const TURNS = 2;
    const T = { b: { stage: 0, step: 0, pts: 0, turns: 0 }, r: { stage: 0, step: 0, pts: 0, turns: 0 } };
    const S = { turn: 'b', mode: 'ready', stones: [], tosser: null, picked: 0, need: 0 }; K.dbg.gonggi = { S, T };
    const stoneDraw = (s, sc = 1) => {
      x.fillStyle = 'rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(s.x + 2, s.y + 10 * sc, 12 * sc, 4 * sc, 0, 0, 7); x.fill();
      x.save(); x.translate(s.x, s.y); x.rotate(Math.sin(s.rot || 0) * .5); x.scale(sc, sc);
      x.fillStyle = STONE_COL[s.c]; x.strokeStyle = 'rgba(0,0,0,.28)'; x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(-12, -4); x.quadraticCurveTo(-11, -13, 0, -13); x.quadraticCurveTo(11, -13, 12, -4); x.quadraticCurveTo(13, 7, 0, 10); x.quadraticCurveTo(-13, 7, -12, -4); x.fill(); x.stroke();
      x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.ellipse(-4, -6, 4, 2.4, -.4, 0, 7); x.fill();
      x.restore();
    };
    function scatter() {
      S.stones = [];
      for (let c = 1; c < 5; c++) {
        let p, tries = 0;
        do { p = { x: 110 + Math.random() * 420, y: 150 + Math.random() * 120 }; tries++; } while (tries < 80 && (S.stones.some(s => Math.hypot(s.x - p.x, s.y - p.y) < 60) || Math.hypot(p.x - HAND.x, p.y - HAND.y) < 90));
        S.stones.push({ ...p, c, rot: Math.random() * 2, state: 'floor' });
      }
    }
    const team = () => T[S.turn];
    const curStage = () => STG[team().stage];
    function hud() {
      $('hud').innerHTML = ['b', 'r'].map(t => `<span class="it"><span class="dot ${t}"></span><b class="ko">${T[t].pts}</b><span class="tr" data-k="pts" style="display:inline"></span></span>`).join('') +
        `<span class="it"><b class="ko" style="color:var(--coral-d)">${curStage().ko}</b><span class="tr" data-k="${curStage().k}" style="display:inline"></span></span>`;
      K.applyLang();
    }
    function ready(fresh) {
      S.mode = 'ready'; S.picked = 0; S.flying = null;
      if (fresh || !S.stones.length || curStage().kk) { if (!curStage().kk) scatter(); else S.stones = []; }
      S.need = curStage().kk ? 0 : curStage().need[team().step];
      S.tosser = { x: HAND.x, y: HAND.y - 14, c: 0, vy: 0 };
      K.setTurn(S.turn); $('turn').innerHTML = K.turnHTML(S.turn);
      act.className = 'btn ' + S.turn; act.innerHTML = `<b class="ko">던지기</b>${K.tr('toss')}`; act.disabled = false;
      hud();
    }
    function toss() {
      K.sfx('whoosh');
      if (curStage().kk) {
        S.mode = 'kk';
        S.flying = [0, 1, 2, 3, 4].map(i => ({ x: HAND.x - 40 + i * 20, y: HAND.y - 16, c: i, vy: -(500 + Math.random() * 115), vx: (Math.random() - .5) * 40, rot: 0 }));
        S.tosser = null;
      } else { S.mode = 'air'; S.tosser.vy = -610; }
      act.innerHTML = `<b class="ko">받기</b>${K.tr('catch')}`; K.applyLang();
    }
    function catchIt() {
      if (S.mode === 'kk') {
        if (S.flying.every(s => s.vy < 0 || s.y < CATCH_T)) return;   // 아직 다 위에 있다: 너무 이르면 기다린다
        const got = S.flying.filter(s => s.vy > 0 && s.y > CATCH_T && s.y < 372).length;
        S.mode = 'done';
        if (got) {
          team().pts += got; team().stage = 0; team().step = 0;
          K.sfx('good'); K.flash(fl, got + '년!', 'nyeon', 'good');
          S.flying.forEach(s => { if (s.vy > 0 && s.y > CATCH_T && s.y < 372) s.caught = true; });
          return K.later(() => endTurn(), 1500);
        }
        return fail('drop', '놓쳤다!');
      }
      if (S.mode !== 'air') return;
      const t = S.tosser;
      if (t.vy < 0 || t.y < CATCH_T) return;   // 아직 위에 있다
      if (S.picked < S.need) return fail('notall', '다 못 집었다!');
      S.mode = 'caught'; K.sfx('clink'); K.flash(fl, '받았다!', 'got', 'good');
      team().pts += 1; team().step++;
      const st = curStage();
      if (team().step >= st.need.length) { team().stage++; team().step = 0; K.later(() => { ready(true); }, 900); }
      else K.later(() => ready(false), 700);
      t.y = HAND.y - 14; t.vy = 0;
      K.later(hud, 50);
    }
    function fail(k, ko) {
      S.mode = 'done'; K.sfx('bad'); K.flash(fl, ko, k, 'bad');
      team().step = 0;
      K.later(() => endTurn(), 1300);
    }
    function endTurn() {
      team().turns++;
      if (T.b.turns >= TURNS && T.r.turns >= TURNS) return api.done(T.b.pts === T.r.pts ? null : T.b.pts > T.r.pts ? 'b' : 'r');
      S.turn = K.other(S.turn); K.flash(fl, ''); ready(true);
    }
    act.onclick = () => { if (S.mode === 'ready') toss(); else catchIt(); };
    C.cv.addEventListener('pointerdown', e => {
      const p = C.pt(e);
      if (S.mode === 'air' && S.picked < S.need) {
        const s = S.stones.find(s => s.state === 'floor' && Math.hypot(s.x - p.x, s.y - p.y) < 42);
        if (s) { s.state = 'fly'; S.picked++; K.sfx('tap'); return; }
      }
      if ((S.mode === 'air' || S.mode === 'kk') && Math.hypot(p.x - HAND.x, p.y - HAND.y) < 90) catchIt();
      else if (S.mode === 'ready' && Math.hypot(p.x - HAND.x, p.y - HAND.y) < 90) toss();
    });
    K.onKey(e => { if (e.code === 'Space') { e.preventDefault(); act.click(); } });

    function floor() {
      const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#E7BE82'); g.addColorStop(1, '#C9965A');
      x.fillStyle = g; x.fillRect(0, 0, 640, 400);
      x.strokeStyle = 'rgba(120,70,30,.35)'; x.lineWidth = 2;
      for (let i = 0; i < 7; i++) { const yy = 40 + i * 58; x.beginPath(); x.moveTo(0, yy); x.lineTo(640, yy); x.stroke(); for (let j = 0; j < 3; j++) { const xx = ((i * 173 + j * 251) % 640); x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 58); x.stroke(); } }
      x.strokeStyle = 'rgba(120,70,30,.12)'; x.lineWidth = 1;
      for (let i = 0; i < 30; i++) { const yy = 50 + (i * 37) % 340; x.beginPath(); x.moveTo((i * 97) % 640, yy); x.bezierCurveTo((i * 97) % 640 + 40, yy - 3, (i * 97) % 640 + 80, yy + 3, (i * 97) % 640 + 130, yy); x.stroke(); }
    }
    function hand() {
      // 위에서 본 오므린 손: 손바닥 + 손가락 넷 + 엄지
      x.save(); x.translate(HAND.x, HAND.y + 22);
      x.fillStyle = 'rgba(0,0,0,.13)'; x.beginPath(); x.ellipse(6, 44, 92, 12, 0, 0, 7); x.fill();
      x.fillStyle = '#FFD9B8'; x.strokeStyle = '#C98B5C'; x.lineWidth = 3;
      [[-46, -26, -.35], [-17, -36, -.1], [14, -36, .1], [43, -26, .35]].forEach(([fx, fy, a]) => {
        x.save(); x.translate(fx, fy); x.rotate(a); K.rr(x, -13, -26, 26, 44, 13); x.fill(); x.stroke();
        x.strokeStyle = 'rgba(201,139,92,.5)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-6, -10); x.lineTo(6, -10); x.stroke(); x.restore();
        x.strokeStyle = '#C98B5C'; x.lineWidth = 3;
      });
      x.beginPath(); x.ellipse(0, 12, 66, 34, 0, 0, 7); x.fill(); x.stroke();
      x.save(); x.translate(-70, 14); x.rotate(-.9); K.rr(x, -12, -30, 24, 46, 12); x.fill(); x.stroke(); x.restore();
      x.fillStyle = '#FFD9B8'; x.beginPath(); x.ellipse(0, 12, 63, 31, 0, 0, 7); x.fill();
      x.strokeStyle = 'rgba(201,139,92,.55)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(-36, 4); x.quadraticCurveTo(0, 18, 38, 2); x.stroke();
      x.beginPath(); x.moveTo(-28, 22); x.quadraticCurveTo(4, 30, 30, 18); x.stroke();
      x.restore();
      // 손 안의 돌
      const inHand = S.stones.filter(s => s.state === 'hand');
      inHand.forEach((s, i) => stoneDraw({ x: HAND.x - 30 + i * 18, y: HAND.y + 6 + (i % 2) * 6, c: s.c, rot: s.rot }, .9));
    }
    K.loop(dt => {
      floor();
      // 받는 곳 표시
      if (S.mode === 'air' || S.mode === 'kk') {
        x.fillStyle = 'rgba(34,181,115,.14)'; x.fillRect(0, CATCH_T, 640, 400 - CATCH_T);
        x.strokeStyle = 'rgba(34,181,115,.6)'; x.setLineDash([6, 6]); x.lineWidth = 2; x.beginPath(); x.moveTo(0, CATCH_T); x.lineTo(640, CATCH_T); x.stroke(); x.setLineDash([]);
      }
      // 바닥 돌
      S.stones.forEach(s => {
        if (s.state === 'fly') { s.x += (HAND.x - 20 - s.x) * Math.min(1, dt * 9); s.y += (HAND.y - s.y) * Math.min(1, dt * 9); if (Math.hypot(s.x - HAND.x + 20, s.y - HAND.y) < 8) s.state = 'hand'; }
        if (s.state === 'floor') {
          if (S.mode === 'air' && S.picked < S.need) { x.strokeStyle = 'rgba(255,107,74,.8)'; x.lineWidth = 3; x.beginPath(); x.arc(s.x, s.y - 2, 22 + Math.sin(performance.now() / 120) * 2, 0, 7); x.stroke(); }
          stoneDraw(s);
        }
        if (s.state === 'fly') stoneDraw(s);
      });
      hand();
      // 던진 돌
      const t = S.tosser;
      if (t && (S.mode === 'air' || S.mode === 'ready' || S.mode === 'caught')) {
        if (S.mode === 'air') {
          t.vy += G * dt; t.y += t.vy * dt;
          if (t.y > HAND.y + 30) { t.y = HAND.y + 30; fail('drop', '떨어졌다!'); }
        }
        stoneDraw({ x: t.x, y: t.y, c: 0, rot: performance.now() / 200 }, S.mode === 'air' ? 1.15 : 1);
      }
      if (S.mode === 'kk' || (S.mode === 'done' && S.flying)) {
        (S.flying || []).forEach(s => {
          if (s.caught) { s.y += (HAND.y - 4 - s.y) * Math.min(1, dt * 10); }
          else if (S.mode === 'kk' || s.y < 380) { s.vy += G * dt; s.y += s.vy * dt; s.x += s.vx * dt; s.rot += dt * 6; if (s.y > 380) s.y = 380; }
          stoneDraw(s);
        });
        if (S.mode === 'kk' && S.flying.every(s => s.y >= 380)) { S.mode = 'done'; fail('drop', '놓쳤다!'); }
      }
      // 남은 집기 수
      if (S.mode === 'air' && S.need) {
        x.font = '28px Jua, sans-serif'; x.textAlign = 'left'; x.fillStyle = '#2B2118';
        x.fillText(`${S.picked} / ${S.need}`, 20, 40);
      }
      if (S.mode === 'kk' || (S.mode === 'ready' && curStage().kk)) {
        x.font = '30px Jua, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#E04E2E'; x.fillText('꺾기', 320, 50);
        if (S.mode === 'ready') [0, 1, 2, 3, 4].forEach(i => stoneDraw({ x: HAND.x - 40 + i * 20, y: HAND.y - 16, c: i, rot: i }));
      }
    });
    ready(true);
  }

  /* ───────── 딱지치기 ───────── */
  const dArt = `<svg viewBox="0 0 200 140"><ellipse cx="100" cy="112" rx="92" ry="22" fill="#E6CFA0"/>
    <g transform="translate(100 104) scale(1 .5) rotate(45)"><rect x="-46" y="-46" width="92" height="92" fill="#F0524A"/><path d="M-46 -46 0 0 46 -46M-46 46 0 0 46 46" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none"/><rect x="-18" y="-18" width="36" height="36" fill="#FF8E86" transform="rotate(45)"/></g>
    <g transform="translate(112 40) rotate(-18)"><rect x="-34" y="-34" width="68" height="68" fill="#3D8BFD" stroke="#2367D3" stroke-width="2"/><path d="M-34 -34 34 34M34 -34 -34 34" stroke="rgba(0,0,0,.25)" stroke-width="3"/><rect x="-13" y="-13" width="26" height="26" fill="#7DB4FF" transform="rotate(45)"/></g>
    <path d="M60 70l-10 -6M150 74l12 -4M70 90l-14 2" stroke="#B98544" stroke-width="3" stroke-linecap="round"/></svg>`;
  function ddakji(root, api) {
    const TURNS = 3;
    root.innerHTML = `<div class="hud" id="hud"></div><div class="cvwrap" id="cw"></div><div class="flash" id="fl"></div>
      <div class="ctrl"><div class="turn" id="turn"></div>${K.btn('겨누기', 'aim', 'b', 'act')}</div>`;
    const $ = id => root.querySelector('#' + id);
    const C = K.canvas($('cw'), 640, 380), x = C.x, fl = $('fl'), act = $('act');
    const CX = 320, CY = 268, HW = 92;   // 상대 딱지 가운데 · 반 너비
    const S = { turn: 'b', res: { b: [], r: [] }, mode: 'aim', aimX: CX, aimDir: 1, pow: 0, powDir: 1, anim: null, shake: 0, dust: [], speed: 1 }; K.dbg.ddakji = S;
    const dcol = t => [K.COL[t], t === 'b' ? '#7DB4FF' : '#FF8E86', t === 'b' ? '#2367D3' : '#C93A33'];
    function tile(cx, cy, size, flipY, t, backSide, rot = 0, squash = .42) {
      const [c1, c2, c3] = dcol(t), h = size / 2;
      // 두께: 같은 꼴을 조금 아래에 어둡게
      x.save(); x.translate(cx, cy + 7 * Math.abs(flipY) * (squash < .6 ? 1 : .4)); x.scale(1, squash * flipY); x.rotate(Math.PI / 4 + rot);
      x.fillStyle = backSide ? '#B9A57E' : c3; x.fillRect(-h, -h, size, size); x.restore();
      x.save(); x.translate(cx, cy); x.scale(1, squash * flipY); x.rotate(Math.PI / 4 + rot);
      if (backSide) {
        x.fillStyle = '#F4E6C8'; x.fillRect(-h, -h, size, size);
        x.strokeStyle = c3; x.lineWidth = 6; x.strokeRect(-h + 10, -h + 10, size - 20, size - 20);
        x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 2; x.beginPath(); x.moveTo(-h, 0); x.lineTo(h, 0); x.moveTo(0, -h); x.lineTo(0, h); x.stroke();
      } else {
        x.fillStyle = c1; x.fillRect(-h, -h, size, size);
        x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-h, -h); x.lineTo(h, h); x.moveTo(h, -h); x.lineTo(-h, h); x.stroke();
        x.save(); x.rotate(Math.PI / 4); x.fillStyle = c2; x.fillRect(-h * .38, -h * .38, h * .76, h * .76); x.restore();
        x.strokeStyle = c3; x.lineWidth = 3; x.strokeRect(-h, -h, size, size);
      }
      x.restore();
    }
    function ground() {
      // 돌담
      x.fillStyle = '#D8CDB8'; x.fillRect(0, 0, 640, 120);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) { const w = 54 + ((r * 7 + c * 13) % 20), xx = c * 58 + (r % 2) * 26 - 20, yy = r * 30 + 4; x.fillStyle = ['#C9BBA1', '#BFB096', '#D3C6AE'][(r + c) % 3]; K.rr(x, xx, yy, w, 26, 10); x.fill(); }
      x.fillStyle = '#8F8068'; x.fillRect(0, 118, 640, 6);
      const g = x.createLinearGradient(0, 124, 0, 380); g.addColorStop(0, '#E3C792'); g.addColorStop(1, '#D2AF72');
      x.fillStyle = g; x.fillRect(0, 124, 640, 256);
      x.fillStyle = 'rgba(140,100,50,.25)';
      for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse((i * 137) % 640, 140 + (i * 71) % 230, 3 + i % 3, 1.5, 0, 0, 7); x.fill(); }
    }
    const team = () => S.turn;
    function hud() {
      $('hud').innerHTML = ['b', 'r'].map(t => `<span class="it"><span class="dot ${t}"></span>${[0, 1, 2].map(i => { const v = S.res[t][i]; return `<span style="width:20px;height:20px;border-radius:5px;display:inline-block;${v === true ? `background:${K.COL[t]}` : v === false ? 'border:2px solid var(--sub)' : 'border:2px dashed var(--line)'}"></span>`; }).join('')}</span>`).join('');
    }
    function ready() {
      S.mode = 'aim'; S.anim = null; S.speed = 1 + .12 * (S.res.b.length + S.res.r.length);
      K.setTurn(S.turn); $('turn').innerHTML = K.turnHTML(S.turn);
      act.className = 'btn ' + S.turn; act.innerHTML = `<b class="ko">겨누기</b>${K.tr('aim')}`; act.disabled = false; K.applyLang(); hud();
    }
    function press() {
      if (S.mode === 'aim') { S.mode = 'power'; S.pow = 0; S.powDir = 1; K.sfx('tap'); act.innerHTML = `<b class="ko">치기</b>${K.tr('hit')}`; K.applyLang(); return; }
      if (S.mode !== 'power') return;
      S.mode = 'drop'; act.disabled = true;
      const edge = Math.abs(S.aimX - CX) / HW;
      const edgeQ = Math.max(0, Math.min(1, (edge - .25) / .6));
      const powQ = Math.max(0, 1 - Math.abs(S.pow - .87) / .22);
      const off = edge > 1.08;
      const ok = !off && edgeQ * .5 + powQ * .5 > .6 && powQ > .35;
      S.anim = { t: 0, ok, off, x0: S.aimX + (Math.random() - .5) * 20 };
    }
    act.onclick = press;
    C.cv.addEventListener('pointerdown', e => { e.preventDefault(); press(); });
    K.onKey(e => { if (e.code === 'Space') { e.preventDefault(); press(); } });

    K.loop((dt, ts) => {
      x.save();
      if (S.shake > 0) { S.shake -= dt; x.translate((Math.random() - .5) * 10 * S.shake / .3, (Math.random() - .5) * 6 * S.shake / .3); }
      ground();
      const me = S.turn, op = K.other(me);
      // 상대 딱지
      let flipY = 1, lift = 0, back = false, wob = 0;
      const A = S.anim;
      if (A && A.t > .32) {
        const k = Math.min(1, (A.t - .32) / .5);
        if (A.ok) { flipY = Math.cos(k * Math.PI); lift = Math.sin(k * Math.PI) * 70; back = flipY < 0; }
        else if (!A.off) { lift = Math.sin(Math.min(1, k * 2) * Math.PI) * 16; wob = Math.sin(k * 20) * .05 * (1 - k); }
      }
      x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(CX + 6, CY + 10, HW * 1.05 * (1 - lift / 200), 30, 0, 0, 7); x.fill();
      tile(CX, CY - lift, HW * 1.41, Math.abs(flipY) < .08 ? .08 : flipY, op, back, wob);
      // 겨눔 표시
      if (S.mode === 'aim') {
        S.aimX += S.aimDir * 260 * S.speed * dt;
        if (S.aimX > CX + HW * 1.25) { S.aimX = CX + HW * 1.25; S.aimDir = -1; } if (S.aimX < CX - HW * 1.25) { S.aimX = CX - HW * 1.25; S.aimDir = 1; }
      }
      if (S.mode === 'aim' || S.mode === 'power') {
        // 가장자리 띠
        x.fillStyle = 'rgba(34,181,115,.18)';
        x.fillRect(CX - HW * 1.05, 150, HW * .55, 170); x.fillRect(CX + HW * .5, 150, HW * .55, 170);
        x.strokeStyle = K.COL[me]; x.lineWidth = 3; x.setLineDash([7, 6]);
        x.beginPath(); x.moveTo(S.aimX, 140); x.lineTo(S.aimX, CY + 30); x.stroke(); x.setLineDash([]);
        x.beginPath(); x.arc(S.aimX, CY, 16, 0, 7); x.stroke();
        tile(S.aimX, 112, 84, 1, me, false, .2, .9);
      }
      // 힘 막대
      if (S.mode === 'power') {
        S.pow += S.powDir * 1.25 * S.speed * dt; if (S.pow > 1) { S.pow = 1; S.powDir = -1; } if (S.pow < 0) { S.pow = 0; S.powDir = 1; }
      }
      if (S.mode === 'power' || S.mode === 'drop') {
        const bx = 586, by = 150, bh = 200;
        K.rr(x, bx, by, 30, bh, 15); x.fillStyle = 'rgba(255,255,255,.75)'; x.fill();
        x.fillStyle = '#22B573'; x.fillRect(bx + 3, by + bh * (1 - .95), 24, bh * .16);
        x.fillStyle = K.COL[me]; x.fillRect(bx + 3, by + bh * (1 - S.pow), 24, bh * S.pow);
        x.strokeStyle = '#2B2118'; x.lineWidth = 2; K.rr(x, bx, by, 30, bh, 15); x.stroke();
      }
      // 떨어지는 내 딱지
      if (A) {
        A.t += dt;
        if (A.t <= .32) {
          const k = A.t / .32, yy = 112 + (CY - 22 - 112) * k * k, sz = 84 + 40 * k, sq = .9 - .45 * k;
          tile(A.x0, yy, sz, 1, me, false, .2 * (1 - k), sq);
        } else {
          if (!A.hit) {
            A.hit = true; S.shake = .3; K.sfx('slap');
            for (let i = 0; i < 18; i++) S.dust.push({ x: A.x0, y: CY + 10, vx: (Math.random() - .5) * 320, vy: -Math.random() * 120, life: .6 });
          }
          const k = Math.min(1, (A.t - .32) / .4);
          x.globalAlpha = 1 - k; tile(A.x0 + k * 160, CY - 22 + k * 60, 124, 1, me, false, k * 1.5, .47); x.globalAlpha = 1;
        }
        if (A.t > .9 && !A.said) {
          A.said = true;
          if (A.ok) { K.sfx('good'); K.flash(fl, '넘어갔다!', 'flipped', 'good'); }
          else if (A.off) { K.sfx('bad'); K.flash(fl, '빗나갔다!', 'miss', 'bad'); }
          else { K.sfx('bad'); K.flash(fl, '아깝다!', 'close', 'bad'); }
          S.res[me].push(A.ok); hud();
          K.later(() => {
            K.flash(fl, '');
            if (S.res.b.length >= TURNS && S.res.r.length >= TURNS) {
              const nb = S.res.b.filter(Boolean).length, nr = S.res.r.filter(Boolean).length;
              return api.done(nb === nr ? null : nb > nr ? 'b' : 'r');
            }
            S.turn = K.other(S.turn); ready();
          }, 1500);
        }
      }
      S.dust = S.dust.filter(d => (d.life -= dt) > 0);
      S.dust.forEach(d => { d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 300 * dt; x.fillStyle = `rgba(160,120,70,${d.life})`; x.beginPath(); x.arc(d.x, d.y, 4 + (0.6 - d.life) * 10, 0, 7); x.fill(); });
      x.restore();
    });
    ready();
  }

  K.GAMES.gonggi = {
    ko: '공기놀이', k: 'gonggi', art: gArt,
    steps: [['tap', '한 알을 던져요', 'g_s1'], ['tap', '바닥 돌을 집어요', 'g_s2'], ['ring', '떨어지기 전에 받아요', 'g_s3']],
    words: [['공깃돌', 'stone'], ['던지기', 'toss'], ['받기', 'catch'], ['꺾기', 'kk'], ['년', 'nyeon']],
    mount: gonggi
  };
  K.GAMES.ddakji = {
    ko: '딱지치기', k: 'ddakji', art: dArt,
    steps: [['ring', '가장자리를 겨눠요', 'd_s1'], ['tap', '초록에서 세게 쳐요', 'd_s2'], ['flag', '넘기면 내 것', 'd_s3']],
    words: [['딱지', 'tile'], ['세게', 'hard'], ['넘어갔다!', 'flipped', '넘어갔다'], ['아깝다!', 'close', '아깝다']],
    mount: ddakji
  };
})();
