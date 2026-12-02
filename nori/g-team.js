/* 다 함께: 줄다리기 · 무궁화 꽃이 피었습니다 — 두 팀이 한 화면에서 동시에 */
(function () {
  K.addT({
    en: { jul: 'Juldarigi · tug of war', u_s1: 'Tap together: yeong-cha!', u_s2: 'On the drum beat = double', u_s3: 'Pull the ribbon over the line', yc: 'heave-ho!', pull: 'pull!', rope: 'rope', onbeat: 'On the beat!',
      mugung: 'Mugunghwa · red light, green light', m_s1: 'Hold to walk', m_s2: 'Freeze when it turns', m_s3: 'Touch it first', walk: 'Hold to walk', mgot: 'Caught moving!', tag: 'Tagged!', flower: 'rose of Sharon (national flower)', bloomed: 'the flower has bloomed', caughtw: 'caught you', it: 'it (the seeker)' },
    fr: { jul: 'Juldarigi · tir à la corde', u_s1: 'Appuyez ensemble : yeong-cha !', u_s2: 'Sur le tambour = double', u_s3: 'Tirez le ruban au-delà de la ligne', yc: 'oh hisse !', pull: 'tirez !', rope: 'corde', onbeat: 'En rythme !',
      mugung: 'Mugunghwa · 1, 2, 3, soleil', m_s1: 'Maintenez pour marcher', m_s2: 'Figez-vous quand il se retourne', m_s3: 'Touchez-le en premier', walk: 'Maintenir pour marcher', mgot: 'Pris en mouvement !', tag: 'Touché !', flower: 'hibiscus de Syrie (fleur nationale)', bloomed: 'la fleur a fleuri', caughtw: 'pris !', it: 'celui qui compte' },
    vi: { jul: 'Juldarigi · kéo co', u_s1: 'Cùng bấm: yeong-cha!', u_s2: 'Đúng nhịp trống = gấp đôi', u_s3: 'Kéo dải lụa qua vạch', yc: 'dô ta!', pull: 'kéo!', rope: 'dây thừng', onbeat: 'Đúng nhịp!',
      mugung: 'Mugunghwa · đèn xanh đèn đỏ', m_s1: 'Giữ để đi', m_s2: 'Đứng yên khi bạn quay lại', m_s3: 'Chạm đến trước', walk: 'Giữ để đi', mgot: 'Bị bắt rồi!', tag: 'Chạm được rồi!', flower: 'hoa dâm bụt (quốc hoa)', bloomed: 'hoa đã nở', caughtw: 'bắt được rồi', it: 'người đi bắt' },
    zh: { jul: '拔河', u_s1: '一起按：嘿哟！', u_s2: '跟着鼓点按加倍', u_s3: '把红绸拉过线', yc: '嘿哟！', pull: '拉！', rope: '绳子', onbeat: '踩准鼓点！',
      mugung: '木槿花开了 · 一二三木头人', m_s1: '按住就走', m_s2: '转身时不要动', m_s3: '先碰到就赢', walk: '按住走', mgot: '被抓到了！', tag: '碰到了！', flower: '木槿花（国花）', bloomed: '花开了', caughtw: '抓到了', it: '捉人的人' }
  });

  const kid = (x, X, Y, col, lean, step, face, arms) => {
    // 머리 · 몸 · 팔다리를 둥글게. arms: 줄을 잡은 손이 향하는 쪽(1 오른쪽, -1 왼쪽)
    x.save(); x.translate(X, Y); x.rotate(lean);
    x.strokeStyle = '#4A3A2A'; x.lineWidth = 6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(-4, -2); x.lineTo(-8 + Math.sin(step) * 8, 26); x.moveTo(4, -2); x.lineTo(8 - Math.sin(step) * 8, 26); x.stroke();
    x.fillStyle = col; K.rr(x, -12, -34, 24, 36, 10); x.fill();
    if (arms) { x.strokeStyle = col; x.lineWidth = 7; x.beginPath(); x.moveTo(arms * 4, -26); x.lineTo(arms * 20, -16); x.stroke(); x.fillStyle = '#FFD9B8'; x.beginPath(); x.arc(arms * 22, -15, 4.5, 0, 7); x.fill(); }
    x.fillStyle = '#FFD9B8'; x.beginPath(); x.arc(0, -46, 13, 0, 7); x.fill();
    x.fillStyle = '#2B2118'; x.beginPath(); x.arc(0, -50, 13, Math.PI * 1.05, Math.PI * 1.95); x.fill();
    if (face) { x.fillStyle = '#2B2118'; x.beginPath(); x.arc(face * 5 - 2, -45, 1.8, 0, 7); x.arc(face * 5 + 4, -45, 1.8, 0, 7); x.fill(); }
    x.restore();
  };

  /* ───────── 줄다리기 ───────── */
  const uArt = `<svg viewBox="0 0 200 140"><rect x="0" y="96" width="200" height="44" fill="#CDE3B0"/><line x1="100" y1="86" x2="100" y2="140" stroke="#fff" stroke-width="4"/>
    <path d="M6 78 Q100 90 194 78" stroke="#C9A56A" stroke-width="8" fill="none"/><path d="M6 78 Q100 90 194 78" stroke="#8B6A3A" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
    <path d="M100 84l-8 26 8-6 8 6z" fill="#C8392F"/>
    ${[22, 48].map(px => `<g transform="translate(${px} 92) rotate(-.3)"><rect x="-9" y="-30" width="18" height="28" rx="8" fill="#3D8BFD"/><circle cx="0" cy="-40" r="10" fill="#FFD9B8"/><path d="M-4 -2 -8 18M4 -2 8 18" stroke="#4A3A2A" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
    ${[152, 178].map(px => `<g transform="translate(${px} 92) rotate(.3)"><rect x="-9" y="-30" width="18" height="28" rx="8" fill="#F0524A"/><circle cx="0" cy="-40" r="10" fill="#FFD9B8"/><path d="M-4 -2 -8 18M4 -2 8 18" stroke="#4A3A2A" stroke-width="5" stroke-linecap="round"/></g>`).join('')}</svg>`;
  function jul(root, api) {
    root.innerHTML = `<div class="cvwrap" id="cw"></div><div class="flash" id="fl"></div>
      <div class="ctrl duo">${K.btn('영차!', 'yc', 'b', 'pb', 'A')}${K.btn('영차!', 'yc', 'r', 'pr', 'L')}</div>`;
    const $ = id => root.querySelector('#' + id);
    const C = K.canvas($('cw'), 640, 330), x = C.x, fl = $('fl');
    const WIN = 150, BEAT = .75, LIMIT = 30;
    const S = { mode: 'count', cd: 3.2, p: 0, f: { b: 0, r: 0 }, t: 0, beatT: 0, pulse: 0, spark: [], lean: { b: 0, r: 0 }, last: { b: 0, r: 0 } }; K.dbg.jul = S;
    K.setTurn('both');
    function pull(t) {
      const btn = $(t === 'b' ? 'pb' : 'pr'); btn.classList.add('down'); setTimeout(() => btn.classList.remove('down'), 90);
      if (S.mode !== 'play') return;
      const phase = S.t % BEAT, near = Math.min(phase, BEAT - phase);
      const on = near < .14;
      S.f[t] += on ? 2.2 : 1; S.lean[t] = 1; S.last[t] = S.t;
      if (on) { S.spark.push({ t, life: .5 }); }
      K.sfx('tap');
    }
    ['b', 'r'].forEach(t => $(t === 'b' ? 'pb' : 'pr').addEventListener('pointerdown', e => { e.preventDefault(); pull(t); }));
    K.onKey(e => { if (e.code === 'KeyA') pull('b'); if (e.code === 'KeyL') pull('r'); });
    function finish(w) {
      S.mode = 'end'; K.flash(fl, w ? `${K.TEAM[w]} 이겼다!` : '비겼다!', w ? w : 'tie', 'good');
      K.later(() => api.done(w), 1600);
    }
    K.loop(dt => {
      // 운동장
      x.fillStyle = '#D7EBBE'; x.fillRect(0, 0, 640, 330);
      x.fillStyle = '#C7E0A8'; for (let i = 0; i < 9; i++) x.fillRect(i * 80, 0, 40, 330);
      x.fillStyle = '#E9D6AE'; x.fillRect(0, 230, 640, 100);
      x.strokeStyle = '#fff'; x.lineWidth = 5;
      x.beginPath(); x.moveTo(320, 180); x.lineTo(320, 330); x.stroke();
      x.setLineDash([10, 8]); x.lineWidth = 4; x.strokeStyle = K.COL.b; x.beginPath(); x.moveTo(320 - WIN, 180); x.lineTo(320 - WIN, 330); x.stroke();
      x.strokeStyle = K.COL.r; x.beginPath(); x.moveTo(320 + WIN, 180); x.lineTo(320 + WIN, 330); x.stroke(); x.setLineDash([]);
      if (S.mode === 'play') {
        S.t += dt;
        S.f.b *= Math.exp(-2.6 * dt); S.f.r *= Math.exp(-2.6 * dt);
        S.p += (S.f.r - S.f.b) * 22 * dt;
        if (Math.floor((S.t) / BEAT) !== Math.floor((S.t - dt) / BEAT)) { K.drum(Math.floor(S.t / BEAT) % 2 ? 'deok' : 'dung'); S.pulse = 1; }
        if (S.p >= WIN) finish('r'); else if (S.p <= -WIN) finish('b');
        else if (S.t >= LIMIT) finish(Math.abs(S.p) < 6 ? null : S.p > 0 ? 'r' : 'b');
      }
      S.pulse = Math.max(0, S.pulse - dt * 2.5);
      ['b', 'r'].forEach(t => S.lean[t] = Math.max(0, S.lean[t] - dt * 2));
      // 줄
      const off = S.p, ry = 196;
      x.strokeStyle = '#C9A56A'; x.lineWidth = 10; x.beginPath(); x.moveTo(0, ry); x.lineTo(640, ry); x.stroke();
      x.strokeStyle = '#8B6A3A'; x.lineWidth = 2; x.setLineDash([6, 5]); x.lineDashOffset = -off; x.beginPath(); x.moveTo(0, ry); x.lineTo(640, ry); x.stroke(); x.setLineDash([]);
      // 가운데 천
      const mx = 320 + off;
      x.fillStyle = '#C8392F'; x.beginPath(); x.moveTo(mx - 10, ry); x.lineTo(mx + 10, ry); x.lineTo(mx + 6 + Math.sin(S.t * 8) * 3, ry + 40); x.lineTo(mx, ry + 32); x.lineTo(mx - 6 + Math.sin(S.t * 8) * 3, ry + 40); x.closePath(); x.fill();
      // 아이들
      [0, 1, 2, 3].forEach(i => {
        const bx = 110 + i * 48 + off, rx2 = 530 - i * 48 + off;
        kid(x, bx, ry + 18, K.COL.b, -.25 - S.lean.b * .25, 0, 0, 1);
        kid(x, rx2, ry + 18, K.COL.r, .25 + S.lean.r * .25, 0, 0, -1);
      });
      // 박자 북
      const r0 = 26 + S.pulse * 10;
      x.fillStyle = '#C8392F'; x.beginPath(); x.ellipse(320, 70, r0 + 10, r0 * .75, 0, 0, 7); x.fill();
      x.fillStyle = '#F7F1E3'; x.beginPath(); x.ellipse(320, 70, r0 + 4, r0 * .62, 0, 0, 7); x.fill();
      x.strokeStyle = '#E9C33B'; x.lineWidth = 3; x.beginPath(); x.ellipse(320, 70, r0 + 10, r0 * .75, 0, 0, 7); x.stroke();
      x.font = `${30 + S.pulse * 10}px Jua, sans-serif`; x.textAlign = 'center'; x.fillStyle = '#2B2118';
      if (S.mode === 'play') x.fillText(Math.floor(S.t / BEAT) % 2 ? '차!' : '영', 320, 82);
      // 불꽃
      S.spark = S.spark.filter(s => (s.life -= dt) > 0);
      S.spark.forEach(s => { const sx = s.t === 'b' ? 150 : 490; x.fillStyle = `rgba(217,165,32,${s.life * 2})`; x.font = '28px Jua, sans-serif'; x.fillText('★', sx + (Math.random() - .5) * 10, 120 - (.5 - s.life) * 60); });
      // 남은 시간
      x.textAlign = 'left'; x.font = '22px Jua, sans-serif'; x.fillStyle = '#8A7B6C';
      if (S.mode === 'play') x.fillText(Math.max(0, LIMIT - S.t).toFixed(0) + '초', 18, 34);
      // 세기
      if (S.mode === 'count') {
        S.cd -= dt;
        const n = Math.ceil(S.cd);
        if (n !== S.lastN) { S.lastN = n; if (n > 0) K.drum('kung'); else { K.drum('dung'); } }
        x.fillStyle = 'rgba(255,248,239,.75)'; x.fillRect(0, 0, 640, 330);
        x.font = '90px Jua, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#E04E2E';
        x.fillText(n > 0 ? ['', '하나', '둘', '셋'][n] : '시작!', 320, 190);
        if (S.cd <= -.4) S.mode = 'play';
      }
    });
  }

  /* ───────── 무궁화 꽃이 피었습니다 ───────── */
  const SYL = ['무', '궁', '화', '꽃', '이', '피', '었', '습', '니', '다'];
  const mArt = `<svg viewBox="0 0 200 140"><rect x="0" y="92" width="200" height="48" fill="#CDE3B0"/>
    <g transform="translate(166 64)"><circle r="30" fill="#5E9E5A"/>${[[-14, -10], [10, -16], [16, 8], [-8, 14], [0, -2]].map(([a, b]) => `<g transform="translate(${a} ${b})"><circle r="7" fill="#E8A4D0"/><circle r="2.5" fill="#B8326E"/></g>`).join('')}</g>
    <g transform="translate(138 104)"><rect x="-9" y="-30" width="18" height="28" rx="8" fill="#9B6BFF"/><circle cx="0" cy="-40" r="10" fill="#2B2118"/><path d="M-4 -2 -6 16M4 -2 6 16" stroke="#4A3A2A" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(40 104)"><rect x="-9" y="-30" width="18" height="28" rx="8" fill="#3D8BFD"/><circle cx="0" cy="-40" r="10" fill="#FFD9B8"/><path d="M-4 -2 -10 16M4 -2 10 14" stroke="#4A3A2A" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(76 120)"><rect x="-9" y="-30" width="18" height="28" rx="8" fill="#F0524A"/><circle cx="0" cy="-40" r="10" fill="#FFD9B8"/><path d="M-4 -2 -6 16M4 -2 6 16" stroke="#4A3A2A" stroke-width="5" stroke-linecap="round"/></g>
    ${SYL.map((s, i) => `<text x="${12 + i * 18}" y="24" font-size="16" font-family="sans-serif" font-weight="900" fill="${i < 4 ? '#E04E2E' : '#C9BBA1'}">${s}</text>`).join('')}</svg>`;
  function mugung(root, api) {
    root.innerHTML = `<div class="cvwrap" id="cw"></div><div class="flash" id="fl"></div>
      <div class="ctrl duo">${K.btn('가기', 'walk', 'b', 'hb', 'A')}${K.btn('가기', 'walk', 'r', 'hr', 'L')}</div>`;
    const $ = id => root.querySelector('#' + id);
    const C = K.canvas($('cw'), 640, 360), x = C.x, fl = $('fl');
    const START = 70, GOAL = 520, LANE = { b: 250, r: 318 }, SPEED = 88;
    const S = { mode: 'chant', hold: { b: false, r: false }, pos: { b: START, r: START }, step: { b: 0, r: 0 }, si: -1, sT: 0, gaps: [], watch: 0, turnK: 0, back: { b: 0, r: 0 }, caughtT: { b: 0, r: 0 } }; K.dbg.mugung = S;
    K.setTurn('both');
    const setHold = (t, v) => { S.hold[t] = v; $(t === 'b' ? 'hb' : 'hr').classList.toggle('down', v); };
    ['b', 'r'].forEach(t => {
      const b = $(t === 'b' ? 'hb' : 'hr');
      b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); setHold(t, true); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, () => setHold(t, false)));
    });
    K.onKey(e => { if (e.code === 'KeyA') setHold('b', true); if (e.code === 'KeyL') setHold('r', true); }, e => { if (e.code === 'KeyA') setHold('b', false); if (e.code === 'KeyL') setHold('r', false); });
    function newChant() {
      S.mode = 'chant'; S.si = -1; S.sT = .5;
      // 빠르기를 들쭉날쭉: 느리게 시작해 갑자기 빨라지기도
      const base = .2 + Math.random() * .2, style = Math.random();
      S.gaps = SYL.map((_, i) => style < .33 ? base : style < .66 ? (i < 5 ? base * 1.6 : base * .6) : (i < 7 ? base * .7 : base * 1.8));
      S.gaps[2] += base * 1.1; S.gaps[4] += base * .7;   // 무궁화 / 꽃이 / 피었습니다 — 말 덩어리마다 짧게 숨
    }
    function scene() {
      const g = x.createLinearGradient(0, 0, 0, 360); g.addColorStop(0, '#DFF0FF'); g.addColorStop(.45, '#F2F9EC'); g.addColorStop(.46, '#CFE6B2'); g.addColorStop(1, '#BBDA98');
      x.fillStyle = g; x.fillRect(0, 0, 640, 360);
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(START, 200); x.lineTo(START, 350); x.stroke();
      [LANE.b, LANE.r].forEach(y => { x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 30; x.beginPath(); x.moveTo(START, y + 6); x.lineTo(GOAL + 20, y + 6); x.stroke(); });
      // 무궁화 나무
      x.fillStyle = '#7A5A3A'; x.fillRect(590, 170, 12, 90);
      x.fillStyle = '#5E9E5A'; [[596, 150, 46], [570, 176, 30], [620, 178, 30]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
      [[580, 136], [606, 126], [622, 160], [566, 172], [596, 170], [612, 190], [578, 196]].forEach(([a, b], i) => {
        x.fillStyle = '#E8A4D0'; for (let k = 0; k < 5; k++) { const an = k * 1.2566 + i; x.beginPath(); x.ellipse(a + Math.cos(an) * 5, b + Math.sin(an) * 5, 5, 3.4, an, 0, 7); x.fill(); }
        x.fillStyle = '#B8326E'; x.beginPath(); x.arc(a, b, 2.6, 0, 7); x.fill();
      });
    }
    K.loop(dt => {
      scene();
      // 노래
      if (S.mode === 'chant') {
        S.sT -= dt;
        if (S.sT <= 0) {
          S.si++;
          if (S.si < SYL.length) {
            S.sT = S.gaps[S.si];
            // 말하듯 오르내리는 가락(평조 음만) + 덩어리 끝마다 장구
            K.tone([523, 523, 587, 440, 523, 587, 523, 440, 392, 349][S.si], .15, 'triangle', .11);
            if (S.si === 2 || S.si === 4) K.drum('deok');
          }
          else { S.mode = 'turn'; S.turnK = 0; K.drum('dung'); }
        }
      } else if (S.mode === 'turn') {
        S.turnK += dt / .18; if (S.turnK >= 1) { S.turnK = 1; S.mode = 'watch'; S.watch = 1.5 + Math.random() * 1.1; S.grace = .2; }
      } else if (S.mode === 'watch') {
        S.grace -= dt; S.watch -= dt;
        if (S.grace <= 0) ['b', 'r'].forEach(t => {
          if (S.hold[t] && !S.back[t]) { S.back[t] = 1; S.caughtT[t] = 1.2; K.sfx('bad'); K.flash(fl, `${K.TEAM[t]} 걸렸다!`, 'mgot', 'bad'); }
        });
        if (S.watch <= 0) { S.mode = 'unturn'; S.turnK = 1; }
      } else if (S.mode === 'unturn') {
        S.turnK -= dt / .18; if (S.turnK <= 0) { K.flash(fl, ''); newChant(); }
      }
      // 달리기
      ['b', 'r'].forEach(t => {
        if (S.back[t]) { S.pos[t] += (START - S.pos[t]) * Math.min(1, dt * 4); if (Math.abs(S.pos[t] - START) < 2) { S.pos[t] = START; S.back[t] = 0; } }
        else if (S.hold[t] && S.mode !== 'end') { S.pos[t] += SPEED * dt; S.step[t] += dt * 12; }
        if (S.caughtT[t] > 0) S.caughtT[t] -= dt;
        if (S.pos[t] >= GOAL && S.mode !== 'end') { S.mode = 'end'; K.sfx('good'); K.flash(fl, `${K.TEAM[t]} 찍었다!`, 'tag', 'good'); K.later(() => api.done(t), 1500); }
      });
      // 술래
      const facing = S.mode === 'watch' || (S.mode === 'turn' && S.turnK > .5) || (S.mode === 'unturn' && S.turnK > .5) || S.mode === 'end';
      x.save(); x.translate(560, 270); x.scale(facing ? 1 : -1, 1);
      kid(x, 0, 0, '#9B6BFF', 0, 0, facing ? -1 : 0);
      if (!facing) { x.fillStyle = '#2B2118'; x.beginPath(); x.arc(0, -46, 13, 0, 7); x.fill(); x.strokeStyle = '#9B6BFF'; x.lineWidth = 5; x.beginPath(); x.moveTo(-6, -30); x.lineTo(14, -44); x.stroke(); }
      x.restore();
      if (S.mode === 'watch') { x.strokeStyle = 'rgba(240,82,74,.5)'; x.lineWidth = 3; x.setLineDash([6, 6]); x.beginPath(); x.moveTo(548, 226); x.lineTo(120, LANE.b - 40); x.moveTo(548, 226); x.lineTo(120, LANE.r - 30); x.stroke(); x.setLineDash([]); }
      // 아이 둘
      ['b', 'r'].forEach(t => {
        const moving = S.hold[t] && !S.back[t];
        x.globalAlpha = S.caughtT[t] > 0 ? (Math.sin(performance.now() / 60) > 0 ? .35 : 1) : 1;
        kid(x, S.pos[t], LANE[t], K.COL[t], moving ? .12 : 0, moving ? S.step[t] : 0, 1);
        x.globalAlpha = 1;
      });
      // 글자 띠
      const w = 52, x0 = 320 - (SYL.length * w) / 2;
      SYL.forEach((s, i) => {
        const lit = (S.mode === 'chant' && i <= S.si) || S.mode !== 'chant';
        const cur = S.mode === 'chant' && i === S.si;
        K.rr(x, x0 + i * w + 3, 18, w - 6, 56, 12);
        x.fillStyle = cur ? '#FF6B4A' : lit ? '#FFE3E0' : 'rgba(255,255,255,.75)'; x.fill();
        x.font = `${cur ? 40 : 34}px Jua, sans-serif`; x.textAlign = 'center'; x.fillStyle = cur ? '#fff' : lit ? '#C93A33' : '#C9BBA1';
        x.fillText(s, x0 + i * w + w / 2, 60);
      });
      if (S.mode === 'watch') { x.font = '26px Jua, sans-serif'; x.fillStyle = '#C93A33'; x.textAlign = 'center'; x.fillText('멈춰!', 320, 112); }
    });
    newChant();
  }

  K.GAMES.jul = {
    ko: '줄다리기', k: 'jul', art: uArt, both: true,
    steps: [['tap', '다 같이 "영차!"', 'u_s1'], ['beat', '북소리에 맞추면 두 배', 'u_s2'], ['flag', '천을 우리 쪽 선까지', 'u_s3']],
    words: [['줄', 'rope'], ['영차', 'yc'], ['당겨', 'pull']],
    mount: jul
  };
  K.GAMES.mugung = {
    ko: '무궁화 꽃이 피었습니다', k: 'mugung', art: mArt, both: true,
    steps: [['hold', '누르는 동안 걸어요', 'm_s1'], ['stop', '돌아보면 멈춰요', 'm_s2'], ['flag', '먼저 찍으면 이겨요', 'm_s3']],
    words: [['무궁화', 'flower'], ['꽃이 피었습니다', 'bloomed'], ['걸렸다', 'caughtw'], ['술래', 'it']],
    mount: mugung
  };
})();
