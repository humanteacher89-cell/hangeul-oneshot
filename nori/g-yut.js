/* 윷놀이 — 말 두 개씩, 지름길(모서리 · 방에서 꺾기), 업기, 잡기, 빽도 */
(function () {
  K.addT({
    en: { yut: 'Yut · stick throwing board game', pig: 'pig · 1', dog: 'dog · 2', sheep: 'sheep · 3', cow: 'cow · 4', horse: 'horse · 5', backdo: 'one step back', again1: 'Throw again!', caught: 'Caught! Throw again!', pickp: 'Choose a piece', nomove: 'No piece can go back', ups: 'Piggyback! They move together', homein: 'Home!', y_s1: 'Throw the sticks', y_s2: 'Move a piece', y_s3: 'Bring both pieces home first', throw: 'Throw' },
    fr: { yut: 'Yut · jeu de bâtons', pig: 'cochon · 1', dog: 'chien · 2', sheep: 'mouton · 3', cow: 'vache · 4', horse: 'cheval · 5', backdo: 'un pas en arrière', again1: 'Relancez !', caught: 'Attrapé ! Relancez !', pickp: 'Choisissez un pion', nomove: 'Aucun pion ne peut reculer', ups: 'Sur le dos ! Ils avancent ensemble', homein: 'Arrivé !', y_s1: 'Lancez les bâtons', y_s2: 'Avancez un pion', y_s3: 'Ramenez vos deux pions en premier', throw: 'Lancer' },
    vi: { yut: 'Yut · ném que', pig: 'lợn · 1', dog: 'chó · 2', sheep: 'cừu · 3', cow: 'bò · 4', horse: 'ngựa · 5', backdo: 'lùi một bước', again1: 'Ném lại!', caught: 'Bắt được! Ném lại!', pickp: 'Chọn quân', nomove: 'Không có quân để lùi', ups: 'Cõng nhau! Đi cùng nhau', homein: 'Về đích!', y_s1: 'Ném que', y_s2: 'Đi quân', y_s3: 'Đưa cả hai quân về trước', throw: 'Ném' },
    zh: { yut: '掷柶 · 棋盘游戏', pig: '猪 · 1', dog: '狗 · 2', sheep: '羊 · 3', cow: '牛 · 4', horse: '马 · 5', backdo: '后退一步', again1: '再掷一次！', caught: '抓到了！再掷一次！', pickp: '选一个棋子', nomove: '没有能后退的棋子', ups: '背起来了！一起走', homein: '到家了！', y_s1: '掷木棍', y_s2: '走棋子', y_s3: '两个棋子先回家就赢', throw: '掷' }
  });

  const art = `<svg viewBox="0 0 200 140"><ellipse cx="100" cy="92" rx="88" ry="40" fill="#E8C690"/><ellipse cx="100" cy="92" rx="88" ry="40" fill="none" stroke="#B98544" stroke-width="3" stroke-dasharray="2 5"/>
    ${[0, 1, 2, 3].map(i => { const x = 48 + i * 30, r = [-18, 8, -6, 20][i], fl = i === 1; return `<g transform="rotate(${r} ${x + 9} 70)"><rect x="${x}" y="22" width="18" height="96" rx="9" fill="${fl ? '#F6DFB5' : '#A9733A'}" stroke="#8B5E2B" stroke-width="2.5"/>${fl ? '' : `<path d="M${x + 6} 32v76M${x + 12} 32v76" stroke="#8B5E2B" stroke-width="1.5" opacity=".5"/>`}</g>`; }).join('')}
    <circle cx="30" cy="40" r="11" fill="#3D8BFD" stroke="#fff" stroke-width="3"/><circle cx="172" cy="40" r="11" fill="#F0524A" stroke="#fff" stroke-width="3"/></svg>`;

  // 판: 바깥 20칸(0 = 출발 · 참먹이, 오른쪽 아래) + 대각선 8칸 + 방(C)
  const P = {};
  for (let i = 0; i < 20; i++) {
    let r, c;
    if (i === 0) { r = 5; c = 5; } else if (i <= 5) { r = 5 - i; c = 5; } else if (i <= 10) { r = 0; c = 5 - (i - 5); } else if (i <= 15) { r = i - 10; c = 0; } else { r = 5; c = i - 15; }
    P[i] = [8 + c * 16.8, 8 + r * 16.8];
  }
  Object.assign(P, { a1: [78, 22], a2: [64, 36], C: [50, 50], a3: [36, 64], a4: [22, 78], b1: [22, 22], b2: [36, 36], b3: [64, 64], b4: [78, 78] });
  const R = {
    OUT: [...Array(20).keys(), 'H'],
    R5: [0, 1, 2, 3, 4, 5, 'a1', 'a2', 'C', 'a3', 'a4', 15, 16, 17, 18, 19, 'H'],
    R10: [...Array(11).keys(), 'b1', 'b2', 'C', 'b3', 'b4', 'H']
  };
  const RES = { 1: ['도', '돼지', 'pig'], 2: ['개', '개', 'dog'], 3: ['걸', '양', 'sheep'], 4: ['윷', '소', 'cow'], 5: ['모', '말', 'horse'], '-1': ['빽도', '', 'backdo'] };

  function mount(root, api) {
    const pcs = [];
    ['b', 'r'].forEach(t => { for (let i = 0; i < 2; i++) pcs.push({ id: t + i, t, route: 'OUT', idx: 0, on: false, home: false }); });
    const S = { turn: 'b', busy: false, n: 0, cands: null }; K.dbg.yut = { S, pcs };
    const big = k => [0, 5, 10, 15, 'C'].includes(k);
    const nodesHTML = Object.keys(P).map(k => { const kk = isNaN(k) ? k : +k; return `<div class="node${big(kk) ? ' big' : ''}" style="left:${P[k][0]}%;top:${P[k][1]}%">${kk === 0 ? '<span class="lab">출발</span>' : ''}</div>`; }).join('');
    const L = (a, b) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`;
    root.innerHTML = `<div class="yut">
      <div class="board" id="board"><svg class="lines" viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="#B98544" stroke-width="1" fill="none">
        <rect x="8" y="8" width="84" height="84"/>${L(5, 15)}${L(10, 0)}</g></svg>${nodesHTML}
        ${pcs.map(p => `<div class="pc ${p.t}" id="pc-${p.id}" hidden></div>`).join('')}</div>
      <div class="yside">
        <div class="tray" id="tray"></div>
        <div class="yard"><div class="sticks" id="sticks">${'<div class="stick"></div>'.repeat(4)}</div><div class="res" id="res"></div></div>
        <div class="flash" id="fl"></div>
        <div class="ctrl"><div class="turn" id="turn"></div>${K.btn('던지기', 'throw', 'b', 'act')}</div>
      </div></div>`;
    const $ = id => root.querySelector('#' + id);
    const act = $('act'), fl = $('fl'), sticks = [...root.querySelectorAll('.stick')];
    sticks[0].classList.add('mark-able');
    const nodeOf = p => R[p.route][p.idx];
    const groupsOf = t => {
      const m = new Map();
      pcs.filter(p => p.t === t && p.on && !p.home).forEach(p => { const k = String(nodeOf(p)); if (!m.has(k)) m.set(k, []); m.get(k).push(p); });
      return [...m.values()];
    };
    function draw(pickSet) {
      const seen = new Map();
      pcs.forEach(p => {
        const el = root.querySelector('#pc-' + p.id);
        el.classList.toggle('pick', !!(pickSet && pickSet.has(p.id)));
        if (!p.on || p.home) { el.hidden = true; return; }
        const k = p.t + String(nodeOf(p));
        const n = seen.get(k) || 0; seen.set(k, n + 1);
        const [x, y] = P[nodeOf(p)];
        el.hidden = false; el.style.left = x + '%'; el.style.top = y + '%';
        el.style.transform = `translate(calc(-50% + ${n * 5}px), calc(-50% - ${n * 5}px))`;
        el.style.zIndex = 3 + n;
        el.textContent = '';
      });
      // 업힌 말은 맨 위 말에 숫자
      const cnt = {};
      pcs.forEach(p => { if (p.on && !p.home) { const k = p.t + String(nodeOf(p)); (cnt[k] = cnt[k] || []).push(p); } });
      Object.values(cnt).forEach(a => { if (a.length > 1) root.querySelector('#pc-' + a[a.length - 1].id).textContent = a.length; });
      // 받침
      $('tray').innerHTML = ['b', 'r'].map(t => `<div class="tt"><span class="dot ${t}"></span>${pcs.filter(p => p.t === t).map(p => p.home ? `<span class="tok ${t} home"></span>` : p.on ? '' : `<span class="tok ${t}${pickSet && pickSet.has('new' + t) ? ' pick' : ''}" data-new="${t}"></span>`).join('')}</div>`).join('');
    }
    const turnUI = () => { K.setTurn(S.turn); $('turn').innerHTML = K.turnHTML(S.turn); act.className = 'btn ' + S.turn; act.disabled = false; K.applyLang(); };

    function throwSticks() {
      if (S.busy) return; S.busy = true; act.disabled = true; K.flash(fl, '');
      K.sfx('whoosh');
      const faces = [0, 0, 0, 0].map(() => Math.random() < .55);
      sticks.forEach(s => { s.classList.remove('flat', 'mark', 'spin'); void s.offsetWidth; s.classList.add('spin'); });
      $('res').innerHTML = '';
      K.later(() => {
        K.sfx('clack');
        sticks.forEach((s, i) => { s.classList.remove('spin'); s.classList.toggle('flat', faces[i]); s.classList.toggle('mark', i === 0 && faces[i]); });
        const f = faces.filter(Boolean).length;
        const n = f === 0 ? 5 : (f === 1 && faces[0]) ? -1 : f;
        S.n = n;
        const r = RES[n];
        $('res').innerHTML = `<b class="ko big">${r[0]}</b><span class="an">${r[1] ? `<b class="ko">${r[1]}</b>` : ''}${K.tr(r[2])}</span><span class="n">${n > 0 ? '+' + n : n}</span>`;
        K.applyLang();
        K.later(choose, 650);
      }, 830);
    }
    function choose() {
      const t = S.turn, n = S.n;
      const cands = groupsOf(t).map(g => ({ g }));
      if (n > 0 && pcs.some(p => p.t === t && !p.on && !p.home)) cands.push({ g: [pcs.find(p => p.t === t && !p.on && !p.home)], isNew: true });
      if (n < 0) {
        // 빽도: 참먹이(바깥 0)에 선 말은 더 물러날 수 없다
        const ok = cands.filter(c => !c.isNew && c.g[0].idx > 0);
        if (!ok.length) { K.flash(fl, '빽도', 'nomove', 'bad'); K.sfx('bad'); return K.later(() => endTurn(false), 1100); }
        return pickFrom(ok);
      }
      pickFrom(cands);
    }
    // 고른 말이 가게 될 자리(move와 같은 셈, 말은 건드리지 않음)
    function destOf(g, n) {
      const p = g[0]; let route = p.route, idx = p.idx;
      if (!p.on) { route = 'OUT'; idx = 0; }
      else {
        if (n > 0 && idx === 0) return 'H';
        const nd = R[route][idx];
        if (route === 'OUT' && nd === 5) route = 'R5';
        else if (route === 'OUT' && nd === 10) route = 'R10';
        else if (route === 'R5' && nd === 'C') { route = 'R10'; idx = R.R10.indexOf('C'); }
      }
      return R[route][Math.min(idx + n, R[route].length - 1)];
    }
    function pickFrom(cands) {
      if (cands.length === 1) return move(cands[0].g, S.n);
      const set = new Set();
      cands.forEach(c => c.isNew ? set.add('new' + S.turn) : c.g.forEach(p => set.add(p.id)));
      draw(set); K.flash(fl, '말을 골라요', 'pickp');
      // 갈 자리를 점선 고리로: 고리를 눌러도 그 말이 간다
      const board = root.querySelector('#board');
      cands.forEach((c, i) => {
        const d = destOf(c.g, S.n), pos = P[d === 'H' ? 0 : d];
        const m = document.createElement('div'); m.className = 'dest ' + S.turn; m.dataset.ci = i;
        m.style.left = pos[0] + '%'; m.style.top = pos[1] + '%'; if (d === 'H') m.textContent = '났다';
        board.appendChild(m);
      });
      const onPick = e => {
        const tok = e.target.closest('[data-new]'), pe = e.target.closest('.pc'), dm = e.target.closest('.dest');
        let c = null;
        if (dm) c = cands[+dm.dataset.ci];
        else if (tok && set.has('new' + tok.dataset.new)) c = cands.find(c => c.isNew);
        else if (pe) { const id = pe.id.slice(3); c = cands.find(c => !c.isNew && c.g.some(p => p.id === id)); }
        if (!c) return;
        root.removeEventListener('click', onPick);
        board.querySelectorAll('.dest').forEach(m => m.remove());
        K.sfx('tap'); K.flash(fl, ''); move(c.g, S.n);
      };
      root.addEventListener('click', onPick);
    }
    function move(group, n) {
      const t = S.turn, o = K.other(t);
      // 멈춘 자리에서 꺾기
      group.forEach(p => {
        if (!p.on) return;
        const nd = nodeOf(p);
        if (p.route === 'OUT' && nd === 5) p.route = 'R5';
        else if (p.route === 'OUT' && nd === 10) p.route = 'R10';
        else if (p.route === 'R5' && nd === 'C') { p.route = 'R10'; p.idx = R.R10.indexOf('C'); }
      });
      const atGoal = group[0].on && group[0].idx === 0;   // 빽도로 참먹이에 선 말: 다음엔 바로 난다
      group.forEach(p => p.on = true);
      let k = 0; const steps = Math.abs(n), dir = n > 0 ? 1 : -1;
      const tick = () => {
        if (dir > 0 && atGoal) { group.forEach(p => p.home = true); return arrive(true); }
        if (k < steps) {
          k++;
          group.forEach(p => { p.idx += dir; if (R[p.route][p.idx] === 'H') p.home = true; });
          K.sfx('tick'); draw();
          if (group[0].home) return arrive(true);
          return K.later(tick, 260);
        }
        arrive(false);
      };
      const arrive = home => {
        draw();
        if (home) {
          K.sfx('good'); K.flash(fl, '났다!', 'homein', 'good');
          if (pcs.filter(p => p.t === t).every(p => p.home)) return K.later(() => api.done(t), 900);
          return K.later(() => endTurn(S.n >= 4), 900);
        }
        const nd = String(nodeOf(group[0]));
        const hit = pcs.filter(p => p.t === o && p.on && !p.home && String(nodeOf(p)) === nd);
        const mine = pcs.filter(p => p.t === t && p.on && !p.home && String(nodeOf(p)) === nd);
        if (hit.length) {
          hit.forEach(p => { p.on = false; p.route = 'OUT'; p.idx = 0; });
          K.sfx('slap'); K.flash(fl, '잡았다! 한 번 더!', 'caught', 'good');
          return K.later(() => { draw(); endTurn(true); }, 900);
        }
        if (mine.length > group.length) { K.flash(fl, '업었다!', 'ups', 'good'); K.sfx('good'); }
        else if (S.n >= 4) K.flash(fl, '한 번 더!', 'again1', 'good');
        K.later(() => endTurn(S.n >= 4), mine.length > group.length ? 900 : 300);
      };
      tick();
    }
    function endTurn(extra) {
      if (!extra) S.turn = K.other(S.turn);
      S.busy = false; draw(); turnUI();
    }
    act.onclick = throwSticks;
    K.onKey(e => { if (e.code === 'Space') { e.preventDefault(); if (!act.disabled) throwSticks(); } });
    draw(); turnUI();
  }

  K.GAMES.yut = {
    ko: '윷놀이', k: 'yut', art,
    steps: [['tap', '윷을 던져요', 'y_s1'], ['move', '말을 옮겨요', 'y_s2'], ['flag', '먼저 다 나면 이겨요', 'y_s3']],
    words: [['도', 'pig'], ['개', 'dog'], ['걸', 'sheep'], ['윷', 'cow'], ['모', 'horse'], ['빽도', 'backdo']],
    mount
  };
})();
