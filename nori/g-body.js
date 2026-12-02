/* 몸놀이: 제기차기 · 투호 · 팽이치기 */
(function () {
  K.addT({
    en: { jegi: 'Jegi · shuttle kick', tuho: 'Tuho · arrows into a jar', paengi: 'Paengi · whip the spinning top',
      j_s1: 'Tap under the jegi', j_s2: 'Kick it up again', j_s3: 'Count in Korean', kick: 'Kick', tapstart: 'Tap to start', dropped: 'It fell!', times: 'times', jg: 'shuttlecock',
      t_s1: 'Pull back', t_s2: 'Let go', t_s3: 'Into the jar!', arrow: 'arrow', jar: 'jar', inn: 'It went in!', ear: 'ear (2 points)', clang: 'Clang!', close: 'So close!', pts: 'points',
      p_s1: 'Start the top', p_s2: 'Hit when rings meet', p_s3: 'Keep it spinning', spinst: 'Spin', whip: 'Whip', top: 'spinning top', whipw: 'whip', spins: 'it spins', fell: 'It fell over', good: 'Great hit!', weak: 'Too weak', sec: 'seconds' },
    fr: { jegi: 'Jegi · volant au pied', tuho: 'Tuho · flèches dans la jarre', paengi: 'Paengi · toupie à fouet',
      j_s1: 'Touchez sous le jegi', j_s2: 'Renvoyez-le', j_s3: 'Comptez en coréen', kick: 'Taper', tapstart: 'Touchez pour commencer', dropped: 'Il est tombé !', times: 'fois', jg: 'volant',
      t_s1: 'Tirez en arrière', t_s2: 'Lâchez', t_s3: 'Dans la jarre !', arrow: 'flèche', jar: 'jarre', inn: 'Dedans !', ear: 'oreille (2 points)', clang: 'Bing !', close: 'Presque !', pts: 'points',
      p_s1: 'Lancez la toupie', p_s2: 'Frappez quand les cercles se touchent', p_s3: 'Faites-la tourner longtemps', spinst: 'Lancer', whip: 'Fouetter', top: 'toupie', whipw: 'fouet', spins: 'elle tourne', fell: 'Elle est tombée', good: 'Beau coup !', weak: 'Trop faible', sec: 'secondes' },
    vi: { jegi: 'Jegi · đá cầu', tuho: 'Tuho · ném tên vào bình', paengi: 'Paengi · quất con quay',
      j_s1: 'Chạm dưới quả cầu', j_s2: 'Đá lên lại', j_s3: 'Đếm bằng tiếng Hàn', kick: 'Đá', tapstart: 'Chạm để bắt đầu', dropped: 'Rơi rồi!', times: 'lần', jg: 'quả cầu',
      t_s1: 'Kéo về sau', t_s2: 'Thả ra', t_s3: 'Vào bình!', arrow: 'mũi tên', jar: 'cái bình', inn: 'Vào rồi!', ear: 'tai bình (2 điểm)', clang: 'Keng!', close: 'Tiếc quá!', pts: 'điểm',
      p_s1: 'Cho con quay chạy', p_s2: 'Quất khi hai vòng trùng nhau', p_s3: 'Giữ cho nó quay', spinst: 'Quay', whip: 'Quất', top: 'con quay', whipw: 'roi quất', spins: 'nó quay', fell: 'Đổ rồi', good: 'Quất hay!', weak: 'Yếu quá', sec: 'giây' },
    zh: { jegi: '踢毽子', tuho: '投壶', paengi: '抽陀螺',
      j_s1: '点毽子的下方', j_s2: '再踢上去', j_s3: '用韩语数数', kick: '踢', tapstart: '点击开始', dropped: '掉了！', times: '次', jg: '毽子',
      t_s1: '向后拉', t_s2: '松开', t_s3: '投进壶里！', arrow: '箭', jar: '壶', inn: '进了！', ear: '壶耳（2分）', clang: '当！', close: '可惜！', pts: '分',
      p_s1: '让陀螺转起来', p_s2: '圆圈重合时抽', p_s3: '让它一直转', spinst: '转', whip: '抽', top: '陀螺', whipw: '鞭子', spins: '在转', fell: '倒了', good: '抽得好！', weak: '太轻了', sec: '秒' }
  });
  const NUM = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
  const numKo = n => n <= 10 ? NUM[n] : n < 20 ? '열' + NUM[n - 10] : n === 20 ? '스물' : n < 30 ? '스물' + NUM[n - 20] : n === 30 ? '서른' : n < 40 ? '서른' + NUM[n - 30] : String(n);
  const STRIP = ['#F0524A', '#F2B630', '#2FA866', '#3D8BFD', '#9B6BFF'];

  /* ───────── 제기차기 ───────── */
  const jArt = `<svg viewBox="0 0 200 140"><ellipse cx="100" cy="128" rx="80" ry="8" fill="#E6CFA0"/>
    <g transform="translate(104 4)">${STRIP.map((c, i) => `<path d="M0 62 C${-26 + i * 13} 40 ${-30 + i * 15} 18 ${-22 + i * 11} 2" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
    <ellipse cx="0" cy="68" rx="20" ry="9" fill="#D9A520" stroke="#A87B10" stroke-width="2"/><rect x="-4" y="64" width="8" height="8" fill="#A87B10"/></g>
    <path d="M40 120 C40 104 62 100 84 104 L118 110 C138 112 150 116 150 122 L40 124Z" fill="#fff" stroke="#2B2118" stroke-width="3"/></svg>`;
  function jegi(root, api) {
    root.innerHTML = `<div class="hud" id="hud"></div><div class="cvwrap" id="cw"></div>
      <div class="ctrl"><div class="turn" id="turn"></div>${K.btn('차기', 'kick', 'b', 'act')}</div>`;
    const $ = id => root.querySelector('#' + id);
    const C = K.canvas($('cw'), 640, 420), x = C.x, act = $('act');
    const GROUND = 392, ZT = 262, ZB = 372;
    const S = { turn: 'b', score: { b: null, r: null }, n: 0, mode: 'ready', j: { x: 320, y: 330, vx: 0, vy: 0 }, foot: 320, footT: 320, kickT: 0, trail: [], pop: 0, msg: '' }; K.dbg.jegi = S;
    const g = () => Math.min(820 + S.n * 38, 1700);
    function hud() { $('hud').innerHTML = ['b', 'r'].map(t => `<span class="it"><span class="dot ${t}"></span><b class="ko">${S.score[t] == null ? '–' : S.score[t] + '번'}</b></span>`).join(''); }
    function ready() {
      S.mode = 'ready'; S.n = 0; S.j = { x: 320, y: GROUND - 70, vx: 0, vy: 0 }; S.foot = S.footT = 320; S.msg = '';
      K.setTurn(S.turn); $('turn').innerHTML = K.turnHTML(S.turn); act.className = 'btn ' + S.turn; act.disabled = false; K.applyLang(); hud();
    }
    function kickAt(px) {
      S.footT = Math.max(60, Math.min(580, px)); S.kickT = .16;
      if (S.mode === 'ready') { S.mode = 'play'; S.j.vy = -620; S.j.vx = (Math.random() - .5) * 60; K.sfx('tap'); return; }
      if (S.mode !== 'play') return;
      const j = S.j;
      if (j.vy > 0 && j.y > ZT && j.y < ZB && Math.abs(px - j.x) < 72) {
        S.n++; const h = 230 + Math.random() * 50; j.vy = -Math.sqrt(2 * g() * h);
        j.vx = (Math.random() - .5) * Math.min(80 + S.n * 14, 300);
        S.pop = .3; K.sfx('slap');
      } else K.sfx('whoosh');
    }
    // 단추 · 스페이스는 제기 쪽으로 발을 옮겨 찬다(때만 맞추면 됨). 화면을 누르면 누른 자리로 발이 간다(자리 + 때)
    act.onclick = () => kickAt(S.mode === 'ready' ? 320 : S.j.x);
    C.cv.addEventListener('pointerdown', e => { e.preventDefault(); kickAt(C.pt(e).x); });
    K.onKey(e => {
      if (e.code === 'Space') { e.preventDefault(); kickAt(S.mode === 'ready' ? 320 : S.j.x); }
      if (e.key === 'ArrowLeft') S.footT = Math.max(60, S.footT - 70);
      if (e.key === 'ArrowRight') S.footT = Math.min(580, S.footT + 70);
    });
    function scene() {
      const sky = x.createLinearGradient(0, 0, 0, 300); sky.addColorStop(0, '#CFE6FF'); sky.addColorStop(1, '#F4F9FF');
      x.fillStyle = sky; x.fillRect(0, 0, 640, 420);
      x.fillStyle = '#BFD9B4'; x.beginPath(); x.moveTo(0, 230); x.bezierCurveTo(120, 160, 220, 200, 320, 180); x.bezierCurveTo(430, 160, 520, 210, 640, 190); x.lineTo(640, 300); x.lineTo(0, 300); x.fill();
      x.fillStyle = '#9EC594'; x.beginPath(); x.moveTo(0, 260); x.bezierCurveTo(160, 220, 300, 250, 420, 232); x.bezierCurveTo(520, 220, 600, 250, 640, 246); x.lineTo(640, 300); x.lineTo(0, 300); x.fill();
      // 돌담
      for (let c = 0; c < 14; c++) { x.fillStyle = ['#C9BBA1', '#BFB096', '#D3C6AE'][c % 3]; K.rr(x, c * 48 - 10, 270, 50, 28, 10); x.fill(); }
      x.fillStyle = '#E3C792'; x.fillRect(0, 298, 640, 122);
      // 차는 곳
      x.fillStyle = 'rgba(34,181,115,.12)'; x.fillRect(0, ZT, 640, ZB - ZT);
      x.strokeStyle = 'rgba(34,181,115,.55)'; x.setLineDash([6, 6]); x.lineWidth = 2; x.beginPath(); x.moveTo(0, ZT); x.lineTo(640, ZT); x.stroke(); x.setLineDash([]);
    }
    function foot() {
      S.foot += (S.footT - S.foot) * .35;
      x.save(); x.translate(S.foot, GROUND - 4); x.rotate(S.kickT > 0 ? -.35 : 0);
      x.fillStyle = 'rgba(0,0,0,.15)'; x.beginPath(); x.ellipse(0, 8, 62, 7, 0, 0, 7); x.fill();
      // 버선 신은 발목 + 코가 올라간 고무신
      x.fillStyle = '#FFFFFF'; x.strokeStyle = '#2B2118'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(-40, -14); x.lineTo(-38, -80); x.lineTo(-6, -80); x.lineTo(-4, -22); x.bezierCurveTo(10, -26, 30, -24, 40, -16); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#C8392F'; x.fillRect(-39, -86, 34, 10);
      x.fillStyle = '#F2F2F2'; x.strokeStyle = '#2B2118';
      x.beginPath(); x.moveTo(-54, -18); x.bezierCurveTo(-58, 0, -40, 6, -10, 6); x.lineTo(40, 4); x.bezierCurveTo(56, 2, 62, -10, 66, -26);
      x.bezierCurveTo(58, -22, 50, -16, 40, -16); x.bezierCurveTo(20, -12, -20, -10, -54, -18); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = 'rgba(43,33,24,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(-50, -4); x.lineTo(52, -6); x.stroke();
      x.restore();
    }
    function jegiDraw() {
      const j = S.j;
      S.trail.push({ x: j.x, y: j.y }); if (S.trail.length > 6) S.trail.shift();
      const sp = Math.hypot(j.vx, j.vy) || 1, ux = -j.vx / sp, uy = -j.vy / sp;
      const dirx = S.mode === 'play' ? ux : 0, diry = S.mode === 'play' ? uy : -1;
      STRIP.forEach((c, i) => {
        const a = (i - 2) * .32;
        const ex = j.x + (dirx * Math.cos(a) - diry * Math.sin(a)) * 62, ey = j.y + (dirx * Math.sin(a) + diry * Math.cos(a)) * 62;
        x.strokeStyle = c; x.lineWidth = 7; x.lineCap = 'round';
        x.beginPath(); x.moveTo(j.x, j.y); x.quadraticCurveTo((j.x + ex) / 2 + Math.sin(performance.now() / 90 + i) * 6, (j.y + ey) / 2, ex, ey); x.stroke();
      });
      x.fillStyle = '#D9A520'; x.strokeStyle = '#A87B10'; x.lineWidth = 2;
      x.beginPath(); x.ellipse(j.x, j.y, 17, 8, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#A87B10'; x.fillRect(j.x - 4, j.y - 4, 8, 8);
    }
    K.loop(dt => {
      scene();
      if (S.kickT > 0) S.kickT -= dt;
      const j = S.j;
      if (S.mode === 'play') {
        j.vy += g() * dt; j.y += j.vy * dt; j.x += j.vx * dt;
        if (j.x < 40 || j.x > 600) { j.vx *= -1; j.x = Math.max(40, Math.min(600, j.x)); }
        if (j.y > GROUND - 6) {
          j.y = GROUND - 6; S.mode = 'down'; K.sfx('thud'); S.score[S.turn] = S.n; hud();
          K.later(() => {
            if (S.score.b != null && S.score.r != null) return api.done(S.score.b === S.score.r ? null : S.score.b > S.score.r ? 'b' : 'r');
            S.turn = K.other(S.turn); ready();
          }, 1700);
        }
      }
      foot(); jegiDraw();
      // 세는 말
      x.textAlign = 'left';
      if (S.mode === 'ready') { x.font = '30px Jua, sans-serif'; x.fillStyle = K.COL[S.turn]; x.fillText(K.TEAM[S.turn], 24, 50); x.font = '15px "Noto Sans KR", sans-serif'; x.fillStyle = '#8A7B6C'; const t = K.t('tapstart'); if (t) x.fillText(t, 24, 74); }
      else {
        if (S.pop > 0) S.pop -= dt;
        const sc = 1 + Math.max(0, S.pop) * 1.2;
        x.save(); x.translate(24, 74); x.scale(sc, sc);
        x.font = '58px Jua, sans-serif'; x.fillStyle = '#2B2118'; x.fillText(S.n ? numKo(S.n) : '', 0, 0); x.restore();
        x.font = '22px Jua, sans-serif'; x.fillStyle = '#8A7B6C'; x.fillText(S.n ? S.n + '' : '', 26, 104);
        if (S.mode === 'down') { x.font = '34px Jua, sans-serif'; x.fillStyle = '#C93A33'; x.textAlign = 'center'; x.fillText(`${S.n}번!`, 320, 200); const t = K.t('dropped'); if (t) { x.font = '16px "Noto Sans KR", sans-serif'; x.fillText(t, 320, 226); } }
      }
    });
    ready();
  }

  /* ───────── 투호 ───────── */
  const tArt = `<svg viewBox="0 0 200 140"><ellipse cx="120" cy="132" rx="70" ry="6" fill="#E6CFA0"/>
    <path d="M90 60h60v10c26 8 36 30 30 50-4 12-16 14-60 14s-56-2-60-14c-6-20 4-42 30-50z" fill="#F8F6F0" stroke="#9AA8C0" stroke-width="2.5"/>
    <ellipse cx="120" cy="60" rx="30" ry="6" fill="#2B2118"/><rect x="80" y="68" width="12" height="24" rx="3" fill="#F8F6F0" stroke="#9AA8C0" stroke-width="2"/><rect x="148" y="68" width="12" height="24" rx="3" fill="#F8F6F0" stroke="#9AA8C0" stroke-width="2"/>
    <path d="M96 100c10-12 20 6 30-4s18 8 26-2" stroke="#2F6FB5" stroke-width="3" fill="none"/><path d="M100 114c8 6 16-4 24 2s14-4 20 0" stroke="#2F6FB5" stroke-width="2" fill="none"/>
    <g transform="rotate(14 120 60)"><line x1="120" y1="64" x2="120" y2="4" stroke="#B98544" stroke-width="4"/><path d="M114 4l6 -6 6 6v10l-6 -4-6 4z" fill="#3D8BFD"/></g>
    <g transform="rotate(-50 40 120)"><line x1="40" y1="120" x2="40" y2="60" stroke="#B98544" stroke-width="4"/><path d="M34 120l6 6 6-6v10l-6 4-6-4z" fill="#F0524A"/></g></svg>`;
  function tuho(root, api) {
    const ARROWS = 4;
    root.innerHTML = `<div class="hud" id="hud"></div><div class="cvwrap" id="cw"></div><div class="flash" id="fl"></div>
      <div class="ctrl center"><div class="turn" id="turn"></div></div>`;
    const $ = id => root.querySelector('#' + id);
    const C = K.canvas($('cw'), 640, 400), x = C.x, fl = $('fl');
    const O = { x: 108, y: 292 }, JX = 500, MOUTH = 232, GROUND = 372;
    const S = { turn: 'b', left: { b: ARROWS, r: ARROWS }, pts: { b: 0, r: 0 }, mode: 'aim', drag: null, arrow: null, stuck: [], lying: [] }; K.dbg.tuho = S;
    function hud() {
      $('hud').innerHTML = ['b', 'r'].map(t => `<span class="it"><span class="dot ${t}"></span><b class="ko">${S.pts[t]}점</b><span style="display:inline-flex;gap:3px;margin-left:6px">${Array.from({ length: ARROWS }, (_, i) => `<span style="width:5px;height:22px;border-radius:3px;background:${i < S.left[t] ? K.COL[t] : 'var(--line)'}"></span>`).join('')}</span></span>`).join('');
    }
    function ready() { S.mode = 'aim'; S.drag = null; S.arrow = null; K.setTurn(S.turn); $('turn').innerHTML = K.turnHTML(S.turn); K.applyLang(); hud(); }
    const vel = d => { const dx = d.sx - d.x, dy = d.sy - d.y, m = Math.hypot(dx, dy), k = Math.min(m, 150) / (m || 1); return { vx: dx * k * 5.4, vy: dy * k * 5.4 }; };
    C.cv.addEventListener('pointerdown', e => { if (S.mode !== 'aim') return; const p = C.pt(e); S.drag = { sx: p.x, sy: p.y, x: p.x, y: p.y }; C.cv.setPointerCapture(e.pointerId); });
    C.cv.addEventListener('pointermove', e => { if (!S.drag) return; const p = C.pt(e); S.drag.x = p.x; S.drag.y = p.y; });
    C.cv.addEventListener('pointerup', () => {
      if (!S.drag) return; const v = vel(S.drag); S.drag = null;
      if (Math.hypot(v.vx, v.vy) < 120) return;
      S.mode = 'fly'; S.left[S.turn]--; hud(); K.sfx('whoosh');
      S.arrow = { x: O.x, y: O.y, vx: v.vx, vy: v.vy, t: S.turn };
    });
    function inBody(px, py) {
      const ex = (px - JX) / 62, ey = (py - 316) / 56;
      return ex * ex + ey * ey < 1 || (py > MOUTH + 4 && py < 270 && Math.abs(px - JX) < 23);
    }
    function scene() {
      x.fillStyle = '#F6EFE2'; x.fillRect(0, 0, 640, 400);
      // 한옥 벽 · 기둥
      x.fillStyle = '#8B5E2B'; x.fillRect(0, 0, 640, 18); x.fillRect(0, 150, 640, 14);
      [40, 250, 460].forEach(px => x.fillRect(px, 0, 16, 300));
      x.strokeStyle = 'rgba(139,94,43,.35)'; x.lineWidth = 2;
      [[60, 24, 186, 122], [270, 24, 186, 122], [480, 24, 160, 122]].forEach(([a, b, w, h]) => { x.strokeRect(a, b, w, h); for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(a + w * i / 4, b); x.lineTo(a + w * i / 4, b + h); x.stroke(); } x.beginPath(); x.moveTo(a, b + h / 2); x.lineTo(a + w, b + h / 2); x.stroke(); });
      x.fillStyle = '#C9965A'; x.fillRect(0, 290, 640, 110);
      x.strokeStyle = 'rgba(120,70,30,.3)'; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(0, 300 + i * 26); x.lineTo(640, 300 + i * 26); x.stroke(); }
      x.fillStyle = 'rgba(0,0,0,.12)'; x.beginPath(); x.ellipse(JX + 6, GROUND, 80, 10, 0, 0, 7); x.fill();
      // 던지는 줄
      x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.moveTo(150, 300); x.lineTo(150, 400); x.stroke();
    }
    function jar(front) {
      x.save();
      if (!front) {
        // 귀
        [JX - 48, JX + 48].forEach(ex => { x.fillStyle = '#F8F6F0'; x.strokeStyle = '#9AA8C0'; x.lineWidth = 2.5; K.rr(x, ex - 9, 246, 18, 34, 4); x.fill(); x.stroke(); x.fillStyle = '#2B2118'; x.beginPath(); x.ellipse(ex, 247, 7, 3, 0, 0, 7); x.fill(); });
        x.fillStyle = '#2B2118'; x.beginPath(); x.ellipse(JX, MOUTH, 24, 6, 0, 0, 7); x.fill();
      } else {
        const g = x.createRadialGradient(JX - 20, 300, 10, JX, 316, 80); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#E6E4DC');
        x.fillStyle = g; x.strokeStyle = '#9AA8C0'; x.lineWidth = 2.5;
        x.beginPath(); x.moveTo(JX - 23, MOUTH + 2); x.lineTo(JX - 23, 262); x.bezierCurveTo(JX - 80, 270, JX - 72, 360, JX - 40, 370); x.lineTo(JX + 40, 370); x.bezierCurveTo(JX + 72, 360, JX + 80, 270, JX + 23, 262); x.lineTo(JX + 23, MOUTH + 2); x.fill(); x.stroke();
        x.strokeStyle = '#9AA8C0'; x.beginPath(); x.ellipse(JX, MOUTH, 24, 6, 0, 0, Math.PI); x.stroke();
        x.strokeStyle = '#2F6FB5'; x.lineWidth = 3;
        x.beginPath(); x.moveTo(JX - 44, 312); x.bezierCurveTo(JX - 30, 292, JX - 16, 330, JX, 310); x.bezierCurveTo(JX + 16, 292, JX + 30, 330, JX + 44, 310); x.stroke();
        x.lineWidth = 2; x.beginPath(); x.moveTo(JX - 36, 342); x.bezierCurveTo(JX - 20, 352, JX - 8, 334, JX + 6, 346); x.bezierCurveTo(JX + 18, 354, JX + 30, 340, JX + 38, 344); x.stroke();
        x.beginPath(); x.moveTo(JX - 18, 274); x.lineTo(JX + 18, 274); x.stroke();
      }
      x.restore();
    }
    function arrowDraw(a, ang) {
      x.save(); x.translate(a.x, a.y); x.rotate(ang);
      x.strokeStyle = '#A06A30'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(-40, 0); x.lineTo(34, 0); x.stroke();
      x.fillStyle = '#4A3A2A'; x.beginPath(); x.moveTo(40, 0); x.lineTo(32, -4); x.lineTo(32, 4); x.fill();
      x.fillStyle = K.COL[a.t]; x.beginPath(); x.moveTo(-40, 0); x.lineTo(-30, -8); x.lineTo(-22, -8); x.lineTo(-30, 0); x.lineTo(-22, 8); x.lineTo(-30, 8); x.fill();
      x.restore();
    }
    function result(kind, a) {
      S.mode = 'wait';
      if (kind === 'mouth') { S.pts[a.t] += 1; K.sfx('clink'); K.sfx('good'); K.flash(fl, '들어갔다!', 'inn', 'good'); }
      else if (kind === 'ear') { S.pts[a.t] += 2; K.sfx('clink'); K.sfx('good'); K.flash(fl, '귀에 쏙! +2', 'ear', 'good'); }
      else if (kind === 'clang') { K.sfx('clink'); K.flash(fl, '땡!', 'clang', 'bad'); }
      else { K.sfx('thud'); K.flash(fl, '아깝다!', 'close', 'bad'); }
      hud();
      K.later(() => {
        K.flash(fl, '');
        if (!S.left.b && !S.left.r) return api.done(S.pts.b === S.pts.r ? null : S.pts.b > S.pts.r ? 'b' : 'r');
        const o = K.other(S.turn); if (S.left[o]) S.turn = o; ready();
      }, 1300);
    }
    K.loop(dt => {
      scene(); jar(false);
      S.stuck.forEach(s => arrowDraw(s, s.ang));
      jar(true);
      S.lying.forEach(s => arrowDraw(s, s.ang));
      // 겨눔
      if (S.mode === 'aim') {
        x.font = '26px Jua, sans-serif'; x.fillStyle = K.COL[S.turn]; x.textAlign = 'left'; x.fillText(K.TEAM[S.turn], 20, 230);
        let ang = -.6, prev = null;
        if (S.drag) {
          const v = vel(S.drag); ang = Math.atan2(v.vy, v.vx);
          let px = O.x, py = O.y, vx = v.vx, vy = v.vy;
          x.fillStyle = 'rgba(43,33,24,.45)';
          // 날아갈 길: 앞쪽은 진하게, 멀수록 흐리게(끝까지는 안 보여 줌)
          for (let i = 0; i < 28; i++) { for (let k = 0; k < 3; k++) { vy += 900 * .012; px += vx * .012; py += vy * .012; } x.globalAlpha = Math.max(.08, 1 - i / 30); x.beginPath(); x.arc(px, py, Math.max(1.6, 3.4 - i * .07), 0, 7); x.fill(); }
          x.globalAlpha = 1;
          x.strokeStyle = 'rgba(43,33,24,.3)'; x.lineWidth = 2; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(S.drag.sx, S.drag.sy); x.lineTo(S.drag.x, S.drag.y); x.stroke(); x.setLineDash([]);
        } else {
          x.strokeStyle = 'rgba(255,107,74,.8)'; x.lineWidth = 3; x.beginPath(); x.arc(O.x, O.y, 30 + Math.sin(performance.now() / 200) * 4, 0, 7); x.stroke();
        }
        arrowDraw({ x: O.x, y: O.y, t: S.turn }, ang);
      }
      const a = S.arrow;
      if (S.mode === 'fly' && a) {
        const steps = 3;
        for (let i = 0; i < steps && S.mode === 'fly'; i++) {
          const h = dt / steps, ang0 = Math.atan2(a.vy, a.vx), py0 = a.y + Math.sin(ang0) * 38;
          a.vy += 900 * h; a.x += a.vx * h; a.y += a.vy * h;
          const ang = Math.atan2(a.vy, a.vx), tx = a.x + Math.cos(ang) * 38, ty = a.y + Math.sin(ang) * 38;
          if (a.vy > 0 && py0 < MOUTH && ty >= MOUTH && Math.abs(tx - JX) < 20) { S.stuck.push({ x: tx - Math.cos(ang) * 30, y: MOUTH + 14, t: a.t, ang: Math.max(.9, Math.min(2.2, ang)) }); result('mouth', a); break; }
          const ear = [JX - 48, JX + 48].find(ex => Math.abs(tx - ex) < 8);
          if (a.vy > 0 && py0 < 247 && ty >= 247 && ear) { S.stuck.push({ x: ear - Math.cos(ang) * 30 + 0, y: 262, t: a.t, ang: Math.max(1.1, Math.min(2, ang)) }); result('ear', a); break; }
          if (inBody(tx, ty)) { a.vx = -a.vx * .3 - 60; a.vy = -Math.abs(a.vy) * .25; a.bounced = true; K.sfx('clink'); }
          if (ty >= GROUND || a.y >= GROUND - 4 || a.x > 660 || a.x < -40) { S.lying.push({ x: Math.max(20, Math.min(620, a.x)), y: GROUND - 4, t: a.t, ang: a.vx > 0 ? .05 : Math.PI - .05 }); result(a.bounced ? 'clang' : 'miss', a); break; }
        }
        if (S.mode === 'fly') arrowDraw(a, Math.atan2(a.vy, a.vx));
      }
    });
    ready();
  }

  /* ───────── 팽이치기 ───────── */
  const pArt = `<svg viewBox="0 0 200 140"><ellipse cx="100" cy="118" rx="90" ry="18" fill="#DCEBF5"/><path d="M40 112l20-6M140 120l24-4" stroke="#fff" stroke-width="3"/>
    <path d="M62 70 L100 124 L138 70z" fill="#A9733A" stroke="#8B5E2B" stroke-width="3"/>
    <ellipse cx="100" cy="68" rx="40" ry="16" fill="#F7F1E3" stroke="#8B5E2B" stroke-width="3"/>
    ${['#C8392F', '#E9C33B', '#2F6FB5', '#2B8A5E'].map((c, i) => `<ellipse cx="100" cy="68" rx="${32 - i * 8}" ry="${13 - i * 3.2}" fill="none" stroke="${c}" stroke-width="4"/>`).join('')}
    <path d="M150 20 C120 30 130 60 104 64" stroke="#5A4630" stroke-width="3" fill="none"/><line x1="150" y1="20" x2="176" y2="8" stroke="#8B5E2B" stroke-width="6" stroke-linecap="round"/></svg>`;
  function paengi(root, api) {
    root.innerHTML = `<div class="hud" id="hud"></div><div class="cvwrap" id="cw"></div><div class="flash" id="fl"></div>
      <div class="ctrl"><div class="turn" id="turn"></div>${K.btn('돌리기', 'spinst', 'b', 'act')}</div>`;
    const $ = id => root.querySelector('#' + id);
    const C = K.canvas($('cw'), 640, 400), x = C.x, fl = $('fl'), act = $('act');
    const CX = 320, CY = 236, TR = 74;
    const S = { turn: 'b', score: { b: null, r: null }, mode: 'ready', spin: 0, ang: 0, t: 0, ring: 150, whip: 0, fallK: 0, drift: { x: 0, y: 0 } }; K.dbg.paengi = S;
    function hud() { $('hud').innerHTML = ['b', 'r'].map(t => `<span class="it"><span class="dot ${t}"></span><b class="ko">${S.score[t] == null ? '–' : S.score[t].toFixed(1) + '초'}</b></span>`).join(''); }
    function ready() {
      S.mode = 'ready'; S.spin = 0; S.t = 0; S.ring = 150; S.fallK = 0; S.drift = { x: 0, y: 0 };
      K.setTurn(S.turn); $('turn').innerHTML = K.turnHTML(S.turn);
      act.className = 'btn ' + S.turn; act.innerHTML = `<b class="ko">돌리기</b>${K.tr('spinst')}`; act.disabled = false; K.applyLang(); hud();
    }
    function press() {
      if (S.mode === 'ready') { S.mode = 'spin'; S.spin = 75; K.sfx('whoosh'); act.innerHTML = `<b class="ko">치기</b>${K.tr('whip')}`; K.applyLang(); return; }
      if (S.mode !== 'spin') return;
      const q = Math.max(0, 1 - Math.abs(S.ring - TR) / 38);
      S.spin = Math.min(100, S.spin + 34 * q); S.whip = .22; S.ring = 150;
      K.sfx('whip');
      if (q > .7) { K.flash(fl, '딱!', 'good', 'good'); } else if (q < .3) K.flash(fl, '약해!', 'weak', 'bad'); else K.flash(fl, '');
    }
    act.onclick = press;
    C.cv.addEventListener('pointerdown', e => { e.preventDefault(); press(); });
    K.onKey(e => { if (e.code === 'Space') { e.preventDefault(); press(); } });
    function ice() {
      const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#E8F2FA'); g.addColorStop(1, '#CFE3F2');
      x.fillStyle = g; x.fillRect(0, 0, 640, 400);
      // 얼음판 둘레 눈더미 · 먼 소나무
      x.fillStyle = '#FBFDFF'; x.strokeStyle = '#B9D3E6'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 74); x.bezierCurveTo(60, 58, 110, 80, 180, 66); x.bezierCurveTo(280, 48, 380, 72, 470, 58); x.bezierCurveTo(540, 48, 600, 66, 640, 56); x.lineTo(640, 0); x.closePath(); x.fill();
      x.beginPath(); x.moveTo(0, 74); x.bezierCurveTo(60, 58, 110, 80, 180, 66); x.bezierCurveTo(280, 48, 380, 72, 470, 58); x.bezierCurveTo(540, 48, 600, 66, 640, 56); x.stroke();
      [[48, 66], [118, 70], [512, 56], [590, 58]].forEach(([px, by]) => { x.fillStyle = '#5E8A6A'; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(px, by - 62 + k * 16); x.lineTo(px - 14 - k * 5, by - 30 + k * 14); x.lineTo(px + 14 + k * 5, by - 30 + k * 14); x.fill(); } x.fillStyle = '#7A5A3A'; x.fillRect(px - 3, by - 4, 6, 8); });
      x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2;
      [[60, 300, 140, 340, 180, 330], [420, 330, 480, 300, 560, 320], [100, 160, 160, 140, 200, 170], [480, 140, 520, 170, 600, 160]].forEach(([a, b, c, d, e, f]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.lineTo(e, f); x.stroke(); });
      x.strokeStyle = 'rgba(140,180,210,.35)'; x.beginPath(); x.ellipse(CX, CY + 60, 210, 70, 0, 0, 7); x.stroke();
    }
    function top() {
      const wob = Math.max(0, (35 - S.spin) / 35);
      const fall = S.fallK;
      const tilt = wob * 16 + fall * 60;
      const px = CX + S.drift.x, py = CY + S.drift.y;
      const ox = Math.cos(S.ang * .15) * tilt, oy = Math.sin(S.ang * .15) * tilt * .4;
      // 그림자
      x.fillStyle = 'rgba(40,70,100,.22)'; x.beginPath(); x.ellipse(px + 8, py + 70, 50 + fall * 20, 12, 0, 0, 7); x.fill();
      // 몸통
      const tipx = px, tipy = py + 70 - fall * 10;
      const topx = px + ox, topy = py + oy + fall * 40;
      x.fillStyle = '#A9733A'; x.strokeStyle = '#8B5E2B'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(topx - 52, topy); x.lineTo(tipx, tipy); x.lineTo(topx + 52, topy); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = 'rgba(0,0,0,.15)'; x.lineWidth = 2;
      for (let i = 1; i < 4; i++) { const k = i / 4; x.beginPath(); x.moveTo(topx - 52 * (1 - k) + (tipx - topx) * k, topy + (tipy - topy) * k); x.lineTo(topx + 52 * (1 - k) + (tipx - topx) * k, topy + (tipy - topy) * k); x.stroke(); }
      // 윗면: 오방색 고리 + 도는 무늬
      x.save(); x.translate(topx, topy); x.scale(1, .4 + fall * .3);
      x.fillStyle = '#F7F1E3'; x.beginPath(); x.arc(0, 0, 54, 0, 7); x.fill();
      const cols = ['#C8392F', '#E9C33B', '#2F6FB5', '#2B8A5E', '#2B2118'];
      const blur = Math.min(1, S.spin / 60);
      for (let i = 0; i < 6; i++) {
        const a0 = S.ang + i * Math.PI / 3;
        x.fillStyle = cols[i % 5]; x.globalAlpha = 1 - blur * .55;
        x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 50, a0, a0 + Math.PI / 6 + blur * .4); x.closePath(); x.fill();
      }
      x.globalAlpha = 1;
      cols.slice(0, 3).forEach((c, i) => { x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 50 - i * 14, 0, 7); x.stroke(); });
      x.fillStyle = '#8B5E2B'; x.beginPath(); x.arc(0, 0, 6, 0, 7); x.fill();
      x.restore();
      return { x: topx, y: topy };
    }
    K.loop(dt => {
      ice();
      if (S.mode === 'spin') {
        S.t += dt;
        S.spin -= (9 + S.t * 1.7) * dt;
        S.ang += (S.spin / 100) * 24 * dt;
        S.drift.x = Math.sin(S.t * .9) * 30; S.drift.y = Math.sin(S.t * 1.3) * 12;
        const period = Math.max(.65, 1.25 - S.t * .02);
        S.ring -= (150 - 30) / period * dt; if (S.ring < 30) S.ring = 150;
        if (S.spin <= 0) {
          S.spin = 0; S.mode = 'fall'; S.score[S.turn] = Math.round(S.t * 10) / 10; K.sfx('thud'); K.flash(fl, '쓰러졌다', 'fell', 'bad'); hud();
          K.later(() => {
            K.flash(fl, '');
            if (S.score.b != null && S.score.r != null) return api.done(S.score.b === S.score.r ? null : S.score.b > S.score.r ? 'b' : 'r');
            S.turn = K.other(S.turn); ready();
          }, 1800);
        }
      } else if (S.mode === 'fall') { S.fallK = Math.min(1, S.fallK + dt * 3); }
      const tp = top();
      if (S.mode === 'spin') {
        x.save(); x.translate(tp.x, tp.y); x.scale(1, .42);
        x.strokeStyle = '#D9A520'; x.lineWidth = 5; x.setLineDash([10, 8]); x.beginPath(); x.arc(0, 0, TR, 0, 7); x.stroke(); x.setLineDash([]);
        x.strokeStyle = K.COL[S.turn]; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, S.ring, 0, 7); x.stroke();
        x.restore();
      }
      if (S.whip > 0) {
        S.whip -= dt; const k = 1 - S.whip / .22;
        x.strokeStyle = '#5A4630'; x.lineWidth = 3; x.beginPath(); x.moveTo(80, 120); x.quadraticCurveTo(200, 60 + k * 120, tp.x - 40, tp.y + 10); x.stroke();
        x.strokeStyle = '#8B5E2B'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, 150); x.lineTo(80, 120); x.stroke();
      }
      // 시간 · 힘
      x.textAlign = 'right'; x.font = '44px Jua, sans-serif'; x.fillStyle = S.mode === 'ready' ? K.COL[S.turn] : '#2B2118';
      x.fillText(S.mode === 'ready' ? K.TEAM[S.turn] : S.t.toFixed(1) + '초', 616, 124);
      if (S.mode !== 'ready') {
        K.rr(x, 456, 140, 160, 14, 7); x.fillStyle = 'rgba(255,255,255,.85)'; x.fill();
        x.fillStyle = S.spin > 35 ? '#22B573' : '#F0524A'; K.rr(x, 456, 140, Math.max(0, 160 * S.spin / 100), 14, 7); x.fill();
      }
    });
    ready();
  }

  K.GAMES.jegi = {
    ko: '제기차기', k: 'jegi', art: jArt,
    steps: [['tap', '제기 밑을 눌러요', 'j_s1'], ['ring', '다시 차 올려요', 'j_s2'], ['count', '하나, 둘, 셋!', 'j_s3']],
    words: [['제기', 'jg'], ['차기', 'kick'], ['하나', '1'], ['둘', '2'], ['셋', '3'], ['넷', '4'], ['다섯', '5'], ['열', '10']],
    mount: jegi
  };
  K.GAMES.tuho = {
    ko: '투호', k: 'tuho', art: tArt,
    steps: [['drag', '뒤로 당겨요', 't_s1'], ['tap', '손을 놓아요', 't_s2'], ['flag', '항아리에 쏙!', 't_s3']],
    words: [['화살', 'arrow'], ['항아리', 'jar'], ['귀', 'ear'], ['들어갔다!', 'inn', '들어갔다']],
    mount: tuho
  };
  K.GAMES.paengi = {
    ko: '팽이치기', k: 'paengi', art: pArt,
    steps: [['tap', '팽이를 돌려요', 'p_s1'], ['ring', '고리가 맞을 때 쳐요', 'p_s2'], ['count', '오래 돌려요', 'p_s3']],
    words: [['팽이', 'top'], ['팽이채', 'whipw'], ['돈다', 'spins'], ['쓰러졌다', 'fell']],
    mount: paengi
  };
})();
