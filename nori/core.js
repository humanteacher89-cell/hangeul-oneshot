/* 한국 전통놀이 마당 — 뼈대: 언어 · 소리 · 팀 · 화면 차례(첫 화면 → 설명 → 놀이 → 끝) */
(function () {
  const K = window.K = { GAMES: {}, CATS: [], dbg: {} };   // dbg: 놀이 상태를 검수 스크립트가 읽는 자리
  K.LANGS = [['ko', '한국어'], ['en', 'English'], ['fr', 'Français'], ['vi', 'Tiếng Việt'], ['zh', '中文']];
  K.T = { en: {}, fr: {}, vi: {}, zh: {} };
  K.addT = o => { for (const l in o) Object.assign(K.T[l], o[l]); };
  K.addT({
    en: { home: 'Korean traditional games', b: 'Blue team', r: 'Red team', start: 'Start', back: 'Games', replay: 'Again', won: 'won!', tie: 'Tie!', mine: 'In my country?', similar: 'Is there a similar game?', learned: 'Words we used', turn: 'turn', c_board: 'Board game', c_hand: 'Hand games', c_body: 'Moving games', c_team: 'Whole class together', both: 'Both teams at once', sound: 'Sound', ready: 'Ready', go: 'Go!', next: 'Next game' },
    fr: { home: 'Jeux traditionnels coréens', b: 'Équipe bleue', r: 'Équipe rouge', start: 'Commencer', back: 'Jeux', replay: 'Rejouer', won: 'a gagné !', tie: 'Égalité !', mine: 'Et dans mon pays ?', similar: 'Y a-t-il un jeu semblable ?', learned: 'Les mots du jeu', turn: 'à vous', c_board: 'Jeu de plateau', c_hand: 'Jeux de mains', c_body: 'Jeux de mouvement', c_team: 'Toute la classe', both: 'Les deux équipes en même temps', sound: 'Son', ready: 'Prêts', go: 'Partez !', next: 'Jeu suivant' },
    vi: { home: 'Trò chơi dân gian Hàn Quốc', b: 'Đội xanh', r: 'Đội đỏ', start: 'Bắt đầu', back: 'Trò chơi', replay: 'Chơi lại', won: 'thắng rồi!', tie: 'Hòa!', mine: 'Ở nước mình thì sao?', similar: 'Có trò chơi giống vậy không?', learned: 'Từ đã dùng', turn: 'đến lượt', c_board: 'Trò chơi bàn cờ', c_hand: 'Trò chơi bằng tay', c_body: 'Trò chơi vận động', c_team: 'Cả lớp cùng chơi', both: 'Hai đội cùng lúc', sound: 'Âm thanh', ready: 'Chuẩn bị', go: 'Bắt đầu!', next: 'Trò tiếp theo' },
    zh: { home: '韩国传统游戏', b: '蓝队', r: '红队', start: '开始', back: '游戏', replay: '再玩', won: '赢了！', tie: '平局！', mine: '在我的国家呢？', similar: '有类似的游戏吗？', learned: '用到的词', turn: '轮到', c_board: '棋盘游戏', c_hand: '手上游戏', c_body: '运动游戏', c_team: '全班一起玩', both: '两队同时', sound: '声音', ready: '准备', go: '开始！', next: '下一个游戏' }
  });
  // 언어: 아이가 이 놀이에서 고른 것 → 주소의 ?lang=(한글원샷 화면 말) → 기기 말 → 영어
  const CODES = ['ko', 'en', 'fr', 'vi', 'zh'];
  let lang = null;
  try { const s = localStorage.getItem('kp-lang'); if (CODES.includes(s)) lang = s; } catch (e) { }
  if (!lang) try { const q = new URLSearchParams(location.search).get('lang'); if (CODES.includes(q)) lang = q; } catch (e) { }
  if (!lang) { const n = (navigator.language || 'en').slice(0, 2).toLowerCase(); lang = CODES.includes(n) ? n : 'en'; }
  K.lang = () => lang;
  K.tr = k => `<i class="tr" data-k="${k}"></i>`;
  K.t = k => (lang === 'ko' ? '' : ((K.T[lang] || {})[k] || ''));
  K.applyLang = () => {
    document.querySelectorAll('[data-k]').forEach(e => { const v = K.t(e.dataset.k); e.textContent = v; e.hidden = !v; });
    document.querySelectorAll('#langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
  };
  K.setLang = l => { lang = l; try { localStorage.setItem('kp-lang', l); } catch (e) { } K.applyLang(); };

  /* 소리: 장구(덩 · 쿵 · 덕)와 평조 다섯 음(도 레 파 솔 라) */
  let AC = null, soundOn = true;
  try { soundOn = localStorage.getItem('kp-sound') !== '0'; } catch (e) { }
  K.soundOn = () => soundOn;
  K.toggleSound = () => { soundOn = !soundOn; try { localStorage.setItem('kp-sound', soundOn ? '1' : '0'); } catch (e) { } return soundOn; };
  function ac() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  K.tone = (f, d = .15, type = 'sine', v = .18, when = 0) => {
    if (!soundOn) return; const a = ac(); if (!a) return;
    const t = a.currentTime + when, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .03);
  };
  function noise(a, t, len, freq, q, vol) {
    const buf = a.createBuffer(1, Math.max(1, a.sampleRate * len), a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const s = a.createBufferSource(); s.buffer = buf;
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = a.createGain(); g.gain.value = vol;
    s.connect(f).connect(g).connect(a.destination); s.start(t);
  }
  K.drum = (kind = 'dung', when = 0) => {
    if (!soundOn) return; const a = ac(); if (!a) return; const t = a.currentTime + when;
    if (kind !== 'deok') {
      const o = a.createOscillator(), g = a.createGain();
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(55, t + .28);
      g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.001, t + .34);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + .36);
    }
    if (kind !== 'kung') noise(a, t, .09, 2300, 1.1, .7);
  };
  K.sfx = name => {
    if (!soundOn) return; const a = ac(); if (!a) return;
    switch (name) {
      case 'tap': K.tone(660, .06, 'triangle', .1); break;
      case 'tick': K.tone(880, .04, 'square', .05); break;
      case 'good': [523, 587, 698, 784, 880].forEach((f, i) => K.tone(f, .2, 'triangle', .13, i * .06)); break;
      case 'bad': K.tone(233, .25, 'sawtooth', .07); K.tone(196, .32, 'sawtooth', .06, .12); break;
      case 'win': K.drum('dung'); K.drum('deok', .22); K.drum('deok', .36); K.drum('dung', .56);
        [523, 698, 784, 1046].forEach((f, i) => K.tone(f, .4, 'triangle', .13, .6 + i * .13)); break;
      case 'thud': K.drum('kung'); break;
      case 'slap': K.drum('deok'); break;
      case 'clack': noise(a, a.currentTime, .05, 3200, 3, .5); noise(a, a.currentTime + .07, .04, 2800, 3, .35); break;
      case 'whip': noise(a, a.currentTime, .06, 4200, .7, .9); break;
      case 'whoosh': noise(a, a.currentTime, .25, 900, .6, .25); break;
      case 'clink': K.tone(1568, .25, 'sine', .12); K.tone(2093, .2, 'sine', .07, .03); break;
    }
  };

  /* 놀이 하나가 도는 동안만 사는 타이머 · 그리기 · 키 */
  let gen = 0, keys = [], keysUp = [];
  K.later = (fn, ms) => { const g = gen; setTimeout(() => { if (g === gen) fn(); }, ms); };
  K.loop = fn => {
    const g = gen; let last = 0;
    const step = ts => { if (g !== gen) return; const dt = last ? Math.min((ts - last) / 1000, .05) : 0; last = ts; if (fn(dt, ts) !== false) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  K.onKey = (down, up) => { if (down) keys.push(down); if (up) keysUp.push(up); };
  addEventListener('keydown', e => { if (e.repeat) return; keys.forEach(f => f(e)); });
  addEventListener('keyup', e => keysUp.forEach(f => f(e)));
  K.alive = () => { const g = gen; return () => g === gen; };

  /* 캔버스: 논리 크기 W×H, 화면 폭에 맞춰 늘고 준다 */
  K.canvas = (parent, W, H) => {
    const cv = document.createElement('canvas'), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = W + '/' + H;
    const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    parent.appendChild(cv);
    const pt = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    return { cv, x, W, H, pt };
  };
  K.rr = (x, X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };

  /* 팀 */
  K.TEAM = { b: '청팀', r: '홍팀' };
  K.COL = { b: '#3D8BFD', r: '#F0524A', bd: '#2367D3', rd: '#C93A33' };
  K.other = t => (t === 'b' ? 'r' : 'b');
  const stars = { b: 0, r: 0 };
  K.setTurn = t => {
    document.getElementById('tb').classList.toggle('on', t === 'b' || t === 'both');
    document.getElementById('tr').classList.toggle('on', t === 'r' || t === 'both');
  };
  const drawStars = () => {
    ['b', 'r'].forEach(t => { document.getElementById('s' + t).innerHTML = stars[t] ? `<span class="star">★</span><b>${stars[t]}</b>` : ''; });
  };
  K.turnHTML = t => `<span class="dot ${t}"></span><span><b class="ko">${K.TEAM[t]} 차례</b>${K.tr(t)}</span>`;
  K.flash = (el, ko, k, cls) => {
    el.className = 'flash' + (cls ? ' ' + cls : '');
    el.innerHTML = ko ? `<b class="ko">${ko}</b>${k ? K.tr(k) : ''}` : '';
    void el.offsetWidth; if (ko) el.classList.add('pop'); K.applyLang();
  };
  const nextId = id => { const o = K.CATS.flatMap(c => c[2]); return o[(o.indexOf(id) + 1) % o.length]; };
  K.btn = (ko, k, cls, id, key) => `<button class="btn ${cls || ''}"${id ? ` id="${id}"` : ''}>${key ? `<span class="kb">${key}</span>` : ''}<b class="ko">${ko}</b>${k ? K.tr(k) : ''}</button>`;

  /* 작은 그림 */
  K.ICON = {
    tap: '<svg viewBox="0 0 48 48"><circle cx="24" cy="18" r="9" fill="none" stroke="currentColor" stroke-width="3" opacity=".35"/><path d="M21 44V20a3 3 0 0 1 6 0v10l7 2c3 1 4 3 3 6l-2 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    hold: '<svg viewBox="0 0 48 48"><rect x="8" y="30" width="32" height="12" rx="6" fill="currentColor" opacity=".25"/><path d="M21 34V12a3 3 0 0 1 6 0v12l7 2c3 1 4 3 3 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    drag: '<svg viewBox="0 0 48 48"><path d="M38 12 14 34" stroke="currentColor" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/><circle cx="12" cy="36" r="6" fill="currentColor"/><path d="M30 10h9v9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    ring: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="3" opacity=".35"/><circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="3" fill="currentColor"/></svg>',
    flag: '<svg viewBox="0 0 48 48"><path d="M12 44V6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M12 8h24l-6 8 6 8H12" fill="currentColor"/></svg>',
    move: '<svg viewBox="0 0 48 48"><circle cx="10" cy="34" r="5" fill="currentColor" opacity=".35"/><circle cx="38" cy="34" r="5" fill="currentColor"/><path d="M14 26c6-12 18-12 22 0" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 4"/><path d="m31 23 5 4 3-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    count: '<svg viewBox="0 0 48 48"><text x="24" y="33" text-anchor="middle" font-size="24" font-weight="900" fill="currentColor" font-family="sans-serif">1·2·3</text></svg>',
    stop: '<svg viewBox="0 0 48 48"><circle cx="24" cy="16" r="7" fill="currentColor"/><path d="M14 44V30c0-5 4-8 10-8s10 3 10 8v14" fill="currentColor" opacity=".8"/><path d="M6 8l6 6M42 8l-6 6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    beat: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="24" rx="18" ry="12" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6 24h36" stroke="currentColor" stroke-width="3"/><path d="M38 6l-8 12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  /* 화면 차례 */
  const stage = () => document.getElementById('stage');
  function show(html) { gen++; keys = []; keysUp = []; stage().innerHTML = html; K.applyLang(); window.scrollTo({ top: 0 }); }
  const backBtn = () => `<button class="back" data-go="home"><span class="arrow">←</span><span><b class="ko">놀이 고르기</b>${K.tr('back')}</span></button>`;

  K.home = () => {
    K.setTurn(null);
    show(`<div class="hero"><div><h1 class="ko">한국 전통놀이 마당</h1>${K.tr('home')}</div></div>
      <div class="games">${K.CATS.map(([ck, ko, ids]) => ids.map(id => { const g = K.GAMES[id]; return `<button class="game" data-go="intro:${id}"><span class="cchip ${ck}">${ko}</span><span class="art">${g.art}</span><span class="gtxt"><b class="ko">${g.ko}</b>${K.tr(g.k)}</span></button>`; }).join('')).join('')}</div>`);
  };
  K.intro = id => {
    const g = K.GAMES[id]; K.setTurn(g.both ? 'both' : null);
    show(`<div class="gtop">${backBtn()}<div class="gname"><b class="ko">${g.ko}</b>${K.tr(g.k)}</div></div>
      <div class="intro">
        <div class="bigart">${g.art}</div>
        <ol class="steps">${g.steps.map(([ic, ko, k], i) => `<li><span class="sn">${i + 1}</span><span class="si">${K.ICON[ic]}</span><span><b class="ko">${ko}</b>${K.tr(k)}</span></li>`).join('')}</ol>
        ${g.both ? `<div class="keys"><span class="key b">A</span><b class="ko">청팀</b><span class="vs">·</span><span class="key r">L</span><b class="ko">홍팀</b><span class="kbn">${K.tr('both')}</span></div>` : ''}
      </div>
      <div class="ctrl center">${K.btn('시작', 'start', 'big', 'go')}</div>`);
    document.getElementById('go').onclick = () => { K.sfx('slap'); K.play(id); };
  };
  K.play = id => {
    const g = K.GAMES[id];
    show(`<div class="gtop">${backBtn()}<div class="gname"><b class="ko">${g.ko}</b>${K.tr(g.k)}</div></div><div class="groot" id="groot"></div>`);
    const root = document.getElementById('groot');
    g.mount(root, { done: win => K.end(id, win) });
    K.applyLang();
  };
  K.end = (id, win) => {
    const g = K.GAMES[id];
    if (win) { stars[win]++; drawStars(); }
    K.setTurn(win || 'both'); K.sfx('win');
    show(`<div class="gtop">${backBtn()}<div class="gname"><b class="ko">${g.ko}</b>${K.tr(g.k)}</div></div>
      <div class="endbox">
        <div class="win ${win || ''}">${win ? `<b class="ko">${K.TEAM[win]} 이겼다!</b><i class="tr"><span data-k="${win}"></span> <span data-k="won"></span></i>` : `<b class="ko">비겼다!</b>${K.tr('tie')}`}</div>
        <div class="learned"><div class="lh"><b class="ko">놀이 속 말</b>${K.tr('learned')}</div>
        <div class="words">${g.words.map(([ko, k]) => `<div class="word"><b class="ko">${ko}</b>${k ? (/^\d+$/.test(k) ? `<i class="tr">${k}</i>` : K.tr(k)) : ''}</div>`).join('')}</div></div>
        <div class="mycountry"><b class="ko">우리 나라에서는?</b>${K.tr('mine')}<div class="sm"><b class="ko">비슷한 놀이가 있나요?</b>${K.tr('similar')}</div></div>
        <div class="endbtns"><button class="btn soft" data-go="play:${id}"><b class="ko">다시</b>${K.tr('replay')}</button><button class="btn" data-go="intro:${nextId(id)}"><b class="ko">다음 놀이</b>${K.tr('next')}<span class="nx">${K.GAMES[nextId(id)].ko}</span></button><button class="btn soft" data-go="home"><b class="ko">놀이 고르기</b>${K.tr('back')}</button></div>
      </div>`);
    if (lang === 'ko') { const w = stage().querySelector('.win .tr'); if (w) w.hidden = true; }
  };

  K.boot = () => {
    document.getElementById('langs').innerHTML = K.LANGS.map(([l, n]) => `<button data-l="${l}">${n}</button>`).join('');
    document.getElementById('langs').onclick = e => { const b = e.target.closest('button'); if (b) K.setLang(b.dataset.l); };
    const sb = document.getElementById('snd');
    const paint = () => { sb.classList.toggle('off', !soundOn); sb.setAttribute('aria-pressed', soundOn); };
    sb.onclick = () => { K.toggleSound(); paint(); if (soundOn) K.sfx('tap'); }; paint();
    // 교실 TV · 프로젝터용 크게 보기(되는 브라우저에서만 보임)
    const fsb = document.getElementById('fs');
    if (!document.fullscreenEnabled) fsb.hidden = true;
    fsb.onclick = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => { }); } catch (e) { } };
    document.getElementById('stage').addEventListener('click', e => {
      const b = e.target.closest('[data-go]'); if (!b) return;
      const [v, id] = b.dataset.go.split(':');
      if (v === 'home') K.home(); else if (v === 'intro') { K.sfx('tap'); K.intro(id); } else if (v === 'play') K.play(id);
    });
    drawStars(); K.home();
  };
})();
