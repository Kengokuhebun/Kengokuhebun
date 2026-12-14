/* Debug Dungeon: game engine. Vanilla JS, no build step. Content lives in content.js (DD). */
(function () {
  'use strict';
  const D = DD;

  /* ======================= helpers ======================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  function fmt(s) {
    return String(s).split('```').map((p, i) => {
      if (i % 2) return '<pre class="code">' + esc(p.replace(/^\n/, '').replace(/\n$/, '')) + '</pre>';
      return p.split('\n').map(line => {
        if (!line.trim()) return '';
        if (line.startsWith('- ')) return '<div class="li">' + inline(line.slice(2)) + '</div>';
        return '<p>' + inline(line) + '</p>';
      }).join('');
    }).join('');
  }
  const rnd = n => Math.floor(Math.random() * n);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  const pad2 = n => (n < 10 ? '0' : '') + n;
  const dstr = (d) => { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
  const parseD = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const daysBetween = (a, b) => Math.round((parseD(b) - parseD(a)) / 86400000);
  function addDays(ts, n) { const d = new Date(ts); d.setDate(d.getDate() + n); d.setHours(0, 0, 0, 0); return d.getTime(); }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const cardById = id => D.CARDS.find(c => c.id === id);
  const fmtTime = s => { s = Math.max(0, Math.round(s)); return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); };

  /* ======================= pixel sprites ======================= */
  const PAL = { k: '#120f1d', w: '#f6efe0', W: '#cfc6b0', r: '#e5484d', R: '#a12a3b', o: '#ff9f43', y: '#ffd45e', Y: '#c9962b', g: '#3ddc97', G: '#1f9d6b', b: '#5aa9ff', B: '#2f5fb8', p: '#a78bfa', P: '#6d4fd0', s: '#f2c3a0', n: '#8a5a3c', N: '#5a3a28', e: '#9aa0b5', E: '#5d6178', C: '#120f1d' };
  const SPR = {
    book: [
      '................', '................', '..kkkkkkkkkkkk..', '.kwwwwwkkwwwwwk.', '.kwkkkwkkwkkkwk.', '.kwwwwwkkwwwwwk.',
      '.kwkkkwkkwkkkwk.', '.kwwwwwkkwwwwwk.', '.kwkkkwkkwkkkwk.', '.kwwwwwkkwwwwwk.', '.kBBBBBBBBBBBBk.', '..kkkkkkkkkkkk..',
      '................', '................', '................', '................'],
    hero: [
      '......kkkk......', '.....kppppk.....', '....kppyppPk....', '....kpppppPk....', '...kppppppPPk...', '.kkkkkkkkkkkkkk.',
      '....kssssssk....', '....kskssksk....', '....kssssssk....', '....kwwwwwwk....', '...kcwwwwwwck...', '..kcccwwwwcccck.',
      '..kccccwwcccck..', '..kcccccccccck..', '...kcccckkcccck.', '....kkkk..kkkk..'],
    slime: [
      '................', '................', '................', '.....kkkkkk.....', '...kkggggggkk...', '..kggggggggggk..',
      '.kggwwkgggwwkggk', '.kggwwkgggwwkggk', '.kggggggggggggk.', '.kgggggkkkggggk.', '..kggggggggggk..', '...kkkkkkkkkk...',
      '................', '................', '................', '................'],
    bat: [
      '................', '................', '...k........k...', '..kpk......kpk..', '.kppk.kkkk.kppk.', '.kpppkPPPPkpppk.',
      'kpppppPrPPrpppPk', 'kppkpkPPPPkpkppk', '.kk.kpPwPwPpk.kk', '.....kPPPPPk....', '......kPPPk.....', '.......kkk......',
      '................', '................', '................', '................'],
    skull: [
      '................', '....kkkkkkkk....', '...kwwwwwwwwk...', '..kwwwwwwwwwwk..', '..kwwkkwwkkwwk..', '..kwkkkwwkkkwk..',
      '..kwwkkwwkkwwk..', '..kwwwwkkwwwwk..', '...kwwwwwwwwk...', '....kwkwkwkwk...', '....kwwwwwwwk...', '.....kkkkkkk....',
      '................', '................', '................', '................'],
    duck: [
      '................', '................', '.......kkk......', '......kyyyk.....', '.....kyykyyk....', '.....kyyyyykk...',
      '.....kyyyyokk...', '......kyyyyk....', '...kk.kyyyk.kk..', '..kyykyyyyykyyk.', '.kyyyyyyyyyyyyyk', '.kyyyyyyyyyyyykk',
      '..kyyyyyyyyyyk..', '...kkyyyyyykk...', '.....kkkkkk.....', '................'],
    anvil: [
      '................', '................', '................', '..kkkkkkkkkkkk..', '.kwWeeeeeeeeeek.', 'kwWeeeeeeeeeeEEk',
      '.kkeeeeeeeeEEk..', '....keeeeeEEk...', '.....keeeEEk....', '.....keeEEEk....', '....keeeEEEEk...', '...kkEEEEEEkk...',
      '..kEEEEEEEEEEk..', '..kkkkkkkkkkkk..', '................', '................'],
    tower: [
      '..k.k.kk.k.k....', '..kkkkkkkkkkk...', '..kEeEeEeEeEk...', '..kEEEEEEEEEk...', '..kEeEkkkEeEk...', '..kEEEkyykEEk...',
      '..kEeEkyykEeEk..', '..kEEEkkkkEEEk..', '..kEeEEEEEeEEk..', '..kEEEEEEEEEEk..', '.kkkkkkkkkkkkkk.', '.kEeEeEeEeEeEek.',
      '.kEEEEEEEEEEEek.', '.kEeEeEeEeEeEek.', '.kkkkkkkkkkkkkk.', '................'],
    dragon: [
      '................', '.k.......kk.....', '.kRk....kRRk....', '.kRRk..kRRRRk...', '..kRRkkRRRRRRk..', '..kRRRRRRrRrRRk.',
      '.kRRRRRRRRRRRRk.', 'kRRkRRRRwwwwRRk.', 'kRkkRRRRRRRRRk..', 'kk.kRRRRRRRRk...', '...kRRRRRRRRk...', '...kRRkkRRkRRk..',
      '..kRRk..kRRkRRk.', '..kkk....kkkkk..', '................', '................'],
    flame: [
      '................', '.......k........', '......kok.......', '......kok.......', '.....kooyk......', '....kooyyk......',
      '....kooyyok.....', '...kooyyyyok....', '...kooyYyyok....', '...kooyYYyok....', '...kooyyyyok....', '....kooyyok.....',
      '.....kooook.....', '......kkkk......', '................', '................'],
    chest: [
      '................', '................', '................', '..kkkkkkkkkkkk..', '.kNnnnnnnnnnnNk.', '.kNnnnnnnnnnnNk.',
      '.kkkkkkyykkkkkk.', '.kNnnnnyyYnnnNk.', '.kNnnnnyyYnnnNk.', '.kNnnnnnnnnnnNk.', '.kNNNNNNNNNNNNk.', '..kkkkkkkkkkkk..',
      '................', '................', '................', '................']
  };
  function sprite(name, scale, extra) {
    extra = extra || {};
    return '<canvas class="spr ' + (extra.cls || '') + '" data-spr="' + name + '" data-scale="' + (scale || 6) + '"' + (extra.cape ? ' data-cape="' + extra.cape + '"' : '') + ' aria-hidden="true"></canvas>';
  }
  function paintSprites() {
    $$('canvas[data-spr]').forEach(cv => {
      if (cv.dataset.done) return;
      const rows = SPR[cv.dataset.spr]; if (!rows) return;
      const sc = +cv.dataset.scale || 6;
      cv.width = 16 * sc; cv.height = rows.length * sc;
      const ctx = cv.getContext('2d');
      rows.forEach((row, y) => {
        row = row.padEnd(16, '.');
        for (let x = 0; x < 16; x++) {
          const ch = row[x]; if (ch === '.') continue;
          ctx.fillStyle = ch === 'c' ? (cv.dataset.cape || '#e5484d') : (PAL[ch] || '#f0f');
          ctx.fillRect(x * sc, y * sc, sc, sc);
        }
      });
      cv.dataset.done = '1';
    });
  }
  const CAPES = ['#e5484d', '#5aa9ff', '#3ddc97', '#ffd45e', '#a78bfa', '#ff9f43', '#f6efe0', '#ff6bd6'];
  const MONSTER_BY_DAY = ['slime', 'bat', 'skull', 'slime', 'bat', 'skull', 'slime', 'bat'];

  /* ======================= state + storage ======================= */
  const KEY = 'debug-dungeon-v1';
  let storageOK = true;
  function defaults() {
    return { v: 1, xp: 0, streak: 0, best: 0, last: null, cards: {}, forgeQ: {}, forgeBest: {}, duckBest: {}, trace: {}, parsons: {}, boss: {}, runs: {}, openbook: {}, lessons: {}, mute: false, exam: '2026-12-17', dayOverride: 0 };
  }
  let S = defaults();
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(defaults(), JSON.parse(raw)); } catch (e) { storageOK = false; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storageOK = false; }
  }
  const PLAN_START = '2026-12-06';
  function planDay() {
    if (S.dayOverride) return S.dayOverride;
    return clamp(daysBetween(PLAN_START, dstr()) + 1, 1, 11);
  }
  const dayInfo = n => D.DAYS[n - 1];
  const lvlOf = xp => Math.floor(Math.sqrt(xp / 60)) + 1;
  const titleOf = l => D.TITLES[Math.min(l - 1, D.TITLES.length - 1)];
  function addXP(n) {
    const before = lvlOf(S.xp);
    S.xp += Math.max(0, Math.round(n));
    const after = lvlOf(S.xp);
    if (after > before) { toast('LEVEL UP! Lv ' + after + ' ' + titleOf(after)); sfx('level'); }
    save(); renderHud();
  }
  function markActive() {
    const t = dstr();
    if (S.last === t) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    S.streak = (S.last === dstr(y)) ? S.streak + 1 : 1;
    S.best = Math.max(S.best, S.streak);
    S.last = t; save(); renderHud();
  }
  function liveStreak() {
    if (!S.last) return 0;
    const y = new Date(); y.setDate(y.getDate() - 1);
    return (S.last === dstr() || S.last === dstr(y)) ? S.streak : 0;
  }

  /* ======================= sound ======================= */
  let AC = null;
  function beep(f, d, type, vol, when) {
    if (S.mute) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'square'; o.frequency.value = f;
      const t0 = AC.currentTime + (when || 0);
      g.gain.setValueAtTime(vol || 0.05, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + 0.02);
    } catch (e) { /* audio not available */ }
  }
  function sfx(n) {
    if (n === 'hit') { beep(660, .08); beep(880, .12, 'square', .05, .07); }
    else if (n === 'almost') { beep(520, .1); }
    else if (n === 'miss') { beep(220, .12, 'sawtooth'); beep(150, .2, 'sawtooth', .05, .1); }
    else if (n === 'click') { beep(440, .03, 'square', .03); }
    else if (n === 'level') { [523, 659, 784, 1046].forEach((f, i) => beep(f, .14, 'square', .05, i * .09)); }
    else if (n === 'win') { [523, 659, 784, 1046, 1318].forEach((f, i) => beep(f, .16, 'square', .05, i * .1)); }
  }

  /* ======================= toast + hud ======================= */
  let toastT = null;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
  }
  function renderHud() {
    const l = lvlOf(S.xp), lo = 60 * (l - 1) * (l - 1), hi = 60 * l * l;
    const pct = Math.round((S.xp - lo) / (hi - lo) * 100);
    $('#hud').innerHTML =
      '<div class="hud-in">' +
      '<button class="hbtn" data-act="home" aria-label="Back to the dungeon">HOME</button>' +
      '<div class="lv"><span class="lvn">LV ' + l + '</span><span class="lvt">' + esc(titleOf(l)) + '</span></div>' +
      '<div class="xpbar" title="' + S.xp + ' XP" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div>' +
      '<div class="streak" title="Day streak">' + sprite('flame', 2, { cls: 'flick' }) + '<b>' + liveStreak() + '</b></div>' +
      '<button class="hbtn" data-act="mute" aria-label="Toggle sound">' + (S.mute ? 'SND OFF' : 'SND ON') + '</button>' +
      '</div>';
    paintSprites();
  }

  /* ======================= spaced repetition ======================= */
  const INTERVALS = [0, 1, 2, 3, 5];
  function gradeCard(id, r) {
    const c = S.cards[id] || (S.cards[id] = { box: 0, due: 0, seen: 0, hit: 0, miss: 0 });
    c.seen++;
    if (r === 'nail') { c.box = Math.min(c.box + 1, 4); c.hit++; }
    else if (r === 'almost') { c.box = Math.max(c.box, 1); }
    else { c.box = 0; c.miss++; }
    let due;
    if (r === 'miss') due = Date.now();
    else if (r === 'almost') due = Date.now() + 6 * 3600 * 1000;
    else due = addDays(Date.now(), INTERVALS[c.box]);
    const eve = addDays(parseD(S.exam).getTime(), -1);          // keep every card due before the exam eve
    if (due > eve) due = Math.max(eve, Date.now() + 3 * 3600 * 1000);
    c.due = due; save();
  }
  function resetCardsDue(ids) {
    ids.forEach(id => { const c = S.cards[id] || (S.cards[id] = { box: 0, due: 0, seen: 0, hit: 0, miss: 0 }); c.box = 0; c.due = Date.now(); });
    save();
  }
  const boxOf = id => (S.cards[id] ? S.cards[id].box : -1);
  /* a day's cards stay locked until its lesson has been read */
  const LESSON_ORDER = ['primer', 1, 2, 3, 4, 5, 6, 7, 8, 'exam'];
  const learned = k => !!(S.lessons && S.lessons[String(k)] && S.lessons[String(k)].done);
  const poolFor = day => D.CARDS.filter(c => c.day <= Math.min(day, 8) && learned(c.day));
  function dueIds(day) {
    const now = Date.now();
    return poolFor(day).filter(c => S.cards[c.id] && S.cards[c.id].due <= now).map(c => c.id);
  }
  function pickWarmup(day, n) {
    const now = Date.now(), pool = poolFor(day);
    const due = pool.filter(c => S.cards[c.id] && S.cards[c.id].due <= now)
      .sort((a, b) => S.cards[a.id].box - S.cards[b.id].box || S.cards[a.id].due - S.cards[b.id].due);
    const fresh = shuffle(pool.filter(c => !S.cards[c.id])).sort((a, b) => (a.day === day) - (b.day === day));
    let out = due.concat(fresh).slice(0, n);
    if (out.length < n) {
      const rest = pool.filter(c => out.indexOf(c) < 0).sort((a, b) => boxOf(a.id) - boxOf(b.id));
      out = out.concat(rest.slice(0, n - out.length));
    }
    return out.map(c => c.id);
  }
  function weakScore(c) { const s = S.cards[c.id]; return s ? s.miss * 2 + (4 - s.box) : 1.5; }
  function pickWeak(n) { return D.CARDS.filter(c => learned(c.day)).sort((a, b) => weakScore(b) - weakScore(a)).slice(0, n).map(c => c.id); }
  function masteryOfDay(d) {
    const cs = D.CARDS.filter(c => c.day === d);
    let m = 0, l = 0, nw = 0;
    cs.forEach(c => { const s = S.cards[c.id]; if (!s) nw++; else if (s.box >= 3) m++; else l++; });
    return { total: cs.length, m, l, nw };
  }
  function forgeDue() {
    const end = addDays(Date.now(), 1);
    return Object.keys(S.forgeQ).filter(k => S.forgeQ[k].due < end);
  }

  /* ======================= run orchestration ======================= */
  let RUN = null; // {day, stages, i}
  const requiredLessons = day => LESSON_ORDER.filter(k => k === 'primer' || (k === 'exam' ? day >= 9 : k <= Math.min(day, 8)));
  const dayLessonsBehind = day => requiredLessons(day).some(k => k !== 'exam' && !learned(k));
  /* the lessons today's run teaches first: everything still unread, at most three per run (keeps the run doable) */
  function lessonsForRun(day, rec) {
    if (rec && rec.lessons) return rec.lessons;
    return requiredLessons(day).filter(k => !learned(k)).slice(0, 3);
  }
  const lessonLabel = k => k === 'primer' ? 'Lesson: ' + D.LESSONS.primer.title : k === 'exam' ? 'Lesson: ' + D.LESSONS.exam.title : 'Lesson, day ' + k + ': ' + D.LESSONS[k].title;
  function buildStages(day) {
    const info = dayInfo(day), st = [], rec = S.runs[runKey(day)];
    lessonsForRun(day, rec).forEach(lk => st.push({ key: 'lesson-' + lk, type: 'lesson', lesson: lk, label: lessonLabel(lk), mins: D.LESSONS[lk].mins }));
    const behindDay = day >= 9 && dayLessonsBehind(day);
    if (info.light) {
      st.push({ key: 'recall', type: 'arena', label: 'Final recall', mins: 15, pick: () => pickWeak(14) });
      st.push({ key: 'openbook', type: 'openbook', label: 'Open-book setup', mins: 15 });
    } else if (info.boss && behindDay) {
      st.push({ key: 'warm', type: 'arena', label: 'Recall what you have learned', mins: 8, pick: () => pickWarmup(8, 10) });
    } else if (info.boss) {
      st.push({ key: 'warm', type: 'arena', label: 'Warm-up recall', mins: 6, pick: () => pickWarmup(8, 8) });
      info.boss.forEach(b => st.push({ key: b, type: 'boss', boss: b, label: 'Boss: ' + D.BOSSES[b].short, mins: D.BOSSES[b].mins }));
      if (day === 10) st.push({ key: 'gap', type: 'arena', label: 'Gap repair', mins: 10, pick: () => pickWeak(10) });
    } else {
      st.push({ key: 'warm', type: 'arena', label: 'Warm-up recall', mins: 8, pick: () => pickWarmup(day, 10) });
      st.push({ key: 'duck', type: 'duck', duck: info.duck, label: 'Duck Shrine', mins: 15 });
      const fq = forgeDue().filter(k => k !== info.forge);
      if (fq.length) st.push({ key: 'rewrite', type: 'forge', forge: fq[0], label: 'Rewrite: ' + D.FORGE[fq[0]].title, mins: 15 });
      st.push({ key: 'forge', type: 'forge', forge: info.forge, label: 'The Forge', mins: 20 });
    }
    return st;
  }
  const runKey = day => dstr() + '-d' + day;
  function runRecord(day) { const k = runKey(day); return S.runs[k] || (S.runs[k] = { day: day, done: {} }); }
  function skipStage() {
    if (RUN && RUN.i < RUN.stages.length - 1) { stageDone(); RUN.i++; startStage(RUN.stages[RUN.i]); }
    else { if (RUN) stageDone(); RUN = null; go({ name: 'home' }); }
  }
  function startStage(st) {
    if (st.type === 'arena') {
      const ids = (st.pick ? st.pick() : st.ids || []).filter(Boolean);
      if (!ids.length) { toast('No cards unlocked yet. Finish a lesson to unlock its cards.'); skipStage(); return; }
      startArena(ids, { label: st.label, stage: st.key });
    }
    else if (st.type === 'lesson') startLesson(st.lesson);
    else if (st.type === 'duck') startDuck(st.duck);
    else if (st.type === 'forge') startForge(st.forge);
    else if (st.type === 'boss') startBoss(st.boss);
    else if (st.type === 'openbook') { view = { name: 'openbook' }; render(); }
  }
  function startRun() {
    const day = planDay(), rec = runRecord(day);
    if (!rec.lessons) { rec.lessons = lessonsForRun(day, null); save(); }
    const stages = buildStages(day);
    let i = stages.findIndex(s => !rec.done[s.key]);
    if (i < 0) i = 0;
    RUN = { day: day, stages: stages, i: i };
    startStage(stages[i]);
  }
  function stageDone() {
    if (!RUN) return;
    const rec = runRecord(RUN.day), st = RUN.stages[RUN.i];
    rec.done[st.key] = true; save();
  }
  function runComplete() {
    if (!RUN) return false;
    const rec = runRecord(RUN.day);
    return RUN.stages.every(s => rec.done[s.key]);
  }

  /* ======================= views ======================= */
  let view = { name: 'home' };
  let TIMERS = [];
  const APP = () => $('#app');
  function clearTimers() { TIMERS.forEach(clearInterval); TIMERS = []; }
  function ticker(fn) { TIMERS.push(setInterval(fn, 1000)); }
  const VIEWS = {}, AFTER = {};
  function render(keepScroll) {
    clearTimers();
    const fn = VIEWS[view.name];
    APP().innerHTML = fn ? fn() : '<p>Unknown screen</p>';
    paintSprites();
    if (AFTER[view.name]) AFTER[view.name]();
    renderHud();
    if (!keepScroll) window.scrollTo(0, 0);
  }
  function go(v) { view = v; render(); }

  /* ---- home ---- */
  VIEWS.home = function () {
    const day = planDay(), info = dayInfo(day), l = lvlOf(S.xp);
    const rec = S.runs[runKey(day)], stages = buildStages(day);
    const doneCount = stages.filter(s => rec && rec.done[s.key]).length;
    const complete = doneCount === stages.length;
    const examDays = daysBetween(dstr(), S.exam);
    const due = dueIds(day).length, fq = forgeDue().length;
    const mins = stages.reduce((a, s) => a + s.mins, 0);
    const mastered = D.CARDS.filter(c => boxOf(c.id) >= 3).length;
    const behind = LESSON_ORDER.some(k => !learned(k) && (k === 'primer' || (k !== 'exam' && k <= Math.min(day, 8))));
    const lessonsDone = LESSON_ORDER.filter(learned).length;
    let h = '<section class="panel hero">' +
      '<div class="stagebox">' + sprite('hero', 7, { cape: CAPES[(l - 1) % CAPES.length], cls: 'bob' }) + sprite('flame', 4, { cls: 'flick' }) + '</div>' +
      '<div class="herotxt"><div class="eyebrow">DEBUG DUNGEON</div><h1>CSCU9A3 Exam Quest</h1>' +
      '<p class="dim">' + (examDays > 0 ? '<b class="gold">' + examDays + ' day' + (examDays === 1 ? '' : 's') + '</b> until the exam.' : examDays === 0 ? '<b class="gold">Exam day.</b> You have done the work.' : 'Exam is over. Nice run.') + ' Mastered <b>' + mastered + '/' + D.CARDS.length + '</b> cards.</p></div></section>';

    const pathHtml = '<h3 class="sect">LEARNING PATH · ' + lessonsDone + ' OF ' + LESSON_ORDER.length + ' LESSONS DONE</h3><section class="panel">' +
      (behind ? '<div class="banner bad">You have lessons to catch up on. Flashcards stay locked until you have read their lesson, so you never face code you were not taught. Today\'s run starts with the next lessons' + (day >= 9 ? ' and skips the timed bosses until the day lessons are done (they stay open in Boss Fights)' : '') + '.</div>' : '<p class="dim small">Every lesson teaches the topic from zero with tiny quizzes. Tap any lesson to read it again.</p>') +
      '<div class="path">' + LESSON_ORDER.map(k => { const L = D.LESSONS[k], dn = learned(k); return '<button class="chip' + (dn ? ' done' : '') + '" data-act="lesson" data-key="' + k + '"><span class="ck">' + (k === 'primer' ? 'START HERE' : k === 'exam' ? 'EXAM' : 'DAY ' + k) + (dn ? ' · DONE' : '') + '</span><span class="cn">' + esc(L.title) + '</span><i>' + L.mins + ' min</i></button>'; }).join('') + '</div></section>';
    if (behind) h += pathHtml;
    h += '<section class="panel run">' +
      '<div class="eyebrow">TODAY\'S RUN · DAY ' + day + ' OF 11' + (S.dayOverride ? ' (manual)' : '') + '</div>' +
      '<h2>' + esc(info.title) + '</h2><p class="dim">' + esc(info.prac) + '</p>' +
      '<ol class="stages">' + stages.map(s => '<li class="' + (rec && rec.done[s.key] ? 'done' : '') + '"><span class="tick">' + (rec && rec.done[s.key] ? 'X' : '') + '</span>' + esc(s.label) + ' <em>' + s.mins + ' min</em></li>').join('') + '</ol>' +
      (complete ? '<div class="banner good">RUN COMPLETE. Bonus rooms below if you want more. Stop here if you are tired: rest is part of revision.</div>' : '') +
      '<button class="btn primary big" data-act="startrun">' + (complete ? 'REPLAY TODAY\'S RUN' : doneCount ? 'RESUME RUN (' + doneCount + '/' + stages.length + ')' : 'START TODAY\'S RUN (' + mins + ' MIN)') + '</button></section>';

    const rooms = [
      ['lesson', 'Lesson Hall', 'Learn it from zero', lessonsDone + ' of ' + LESSON_ORDER.length + ' done', 'book'],
      ['arena', 'Flashcard Arena', 'Active recall + spaced repetition', due ? due + ' due now' : 'nothing due', 'slime'],
      ['duck', 'Duck Shrine', 'Feynman technique', 'explain it simply', 'duck'],
      ['forge', 'The Forge', 'Blank-editor coding', fq ? fq + ' to rewrite' : '8 tasks', 'anvil'],
      ['trace', 'Trace Tower', 'Predict the output', D.TRACE.length + ' puzzles', 'tower'],
      ['parsons', 'Code Assembler', 'Rebuild the method', D.PARSONS.length + ' puzzles', 'chest'],
      ['boss', 'Boss Fights', 'Timed past-paper simulation', '3 bosses', 'dragon']
    ];
    h += '<h3 class="sect">ROOMS</h3><div class="rooms">' + rooms.map(r =>
      '<button class="room" data-act="room" data-room="' + r[0] + '">' + sprite(r[4], 4) + '<span class="rt">' + r[1] + '</span><span class="rs">' + r[2] + '</span><span class="rc">' + r[3] + '</span></button>').join('') + '</div>';

    if (!behind) h += pathHtml;
    h += '<h3 class="sect">MASTERY MAP</h3><section class="panel map">' + [1, 2, 3, 4, 5, 6, 7, 8].map(d => {
      const m = masteryOfDay(d), t = m.total;
      return '<div class="mrow"><span class="ml">D' + d + '</span><div class="mbar" title="' + m.m + ' mastered, ' + m.l + ' learning, ' + m.nw + ' new"><i class="m1" style="width:' + (m.m / t * 100) + '%"></i><i class="m2" style="width:' + (m.l / t * 100) + '%"></i></div><span class="mp">' + Math.round(m.m / t * 100) + '%</span></div>';
    }).join('') + '<p class="dim small">Green = mastered (answered right 3 times in a row). Orange = learning. Empty = not met yet.</p></section>';

    h += '<div class="foot"><button class="btn ghost" data-act="settings">SETTINGS AND SAVE CODE</button>' + (storageOK ? '' : '<p class="warn small">Your browser is blocking saving here. Use SETTINGS to copy a save code so you do not lose progress.</p>') + '</div>';
    return h;
  };

  /* ---- room chooser ---- */
  VIEWS.choose = function () {
    const day = planDay(), r = view.room;
    let h = '<button class="btn ghost small" data-act="home">BACK</button>';
    if (r === 'lesson') {
      h += '<div class="eyebrow">LEARN FIRST</div><h2>Lesson Hall</h2><p class="dim">Short pages, plain English, tiny quizzes. Start with the primer if the code looks like noise. Each day\'s flashcards unlock when its lesson is done.</p><div class="list">' +
        LESSON_ORDER.map(k => { const L = D.LESSONS[k]; return '<button class="item' + (learned(k) ? '' : ' flag') + '" data-act="lesson" data-key="' + k + '"><b>' + (k === 'primer' ? 'Primer' : k === 'exam' ? 'Exam technique' : 'Day ' + k) + ': ' + esc(L.title) + '</b><span>' + (learned(k) ? 'done · read again' : 'not read yet') + ' · ' + L.mins + ' min</span></button>'; }).join('') + '</div>';
    } else if (r === 'arena') {
      const due = dueIds(day).length, maxd = Math.min(day, 8);
      h += '<div class="eyebrow">ACTIVE RECALL + SPACED REPETITION</div><h2>Flashcard Arena</h2><p class="dim">Pick your fight. A card you miss comes back in the same fight and again soon; a card you nail waits longer.</p><div class="list">' +
        (due ? '<button class="item" data-act="arena" data-mode="due"><b>Due now</b><span>' + due + ' cards ready for review</span></button>' : '') +
        '<button class="item" data-act="arena" data-mode="mix"><b>Mixed review</b><span>12 cards from days 1 to ' + maxd + ', weakest first</span></button>' +
        '<button class="item" data-act="arena" data-mode="weak"><b>Weak spots</b><span>The 10 cards you miss most</span></button>' +
        [1, 2, 3, 4, 5, 6, 7, 8].map(d => '<button class="item" data-act="arena" data-mode="day" data-day="' + d + '"><b>Day ' + d + ' deck</b><span>' + esc(dayInfo(d).title) + ' · ' + D.CARDS.filter(c => c.day === d).length + ' cards' + (learned(d) ? '' : ' · read the lesson first') + '</span></button>').join('') + '</div>';
    } else if (r === 'duck') {
      h += '<div class="eyebrow">FEYNMAN TECHNIQUE</div><h2>Duck Shrine</h2><p class="dim">Explain it so a rubber duck could follow. No textbook words.</p><div class="list">' +
        Object.keys(D.DUCKS).map((k, i) => { const b = S.duckBest[k]; return '<button class="item" data-act="duck" data-key="' + k + '"><b>Day ' + (i + 1) + ': ' + esc(D.DUCKS[k].title) + '</b><span>' + (b != null ? 'best ' + Math.round(b * 100) + '%' : 'not tried') + '</span></button>'; }).join('') + '</div>';
    } else if (r === 'forge') {
      const q = forgeDue();
      h += '<div class="eyebrow">BLANK-EDITOR CODING</div><h2>The Forge</h2><p class="dim">No autocomplete, no AI, no peeking. Write it from memory, then compare. Tasks you miss come back to be rewritten.</p><div class="list">' +
        Object.keys(D.FORGE).map((k, i) => { const b = S.forgeBest[k], inq = S.forgeQ[k]; return '<button class="item' + (inq ? ' flag' : '') + '" data-act="forge" data-key="' + k + '"><b>Day ' + (i + 1) + ': ' + esc(D.FORGE[k].title) + '</b><span>' + (inq ? 'REWRITE: missed ' + inq.missed.length + ' points' : b != null ? 'best ' + Math.round(b * 100) + '%' : 'not tried') + ' · ' + D.FORGE[k].mins + ' min</span></button>'; }).join('') + '</div>' + (q.length ? '<p class="dim small">' + q.length + ' task(s) are due for a rewrite.</p>' : '');
    } else if (r === 'trace') {
      const wrong = D.TRACE.filter(t => S.trace[t.id] && S.trace[t.id].wrong > S.trace[t.id].right).length;
      h += '<div class="eyebrow">PREDICT, THEN CHECK</div><h2>Trace Tower</h2><p class="dim">Exams ask you to hand-trace code. Work out the output in your head before you pick.</p><div class="list">' +
        '<button class="item" data-act="trace" data-mode="six"><b>Quick climb</b><span>6 random puzzles from days 1 to ' + Math.min(day, 8) + '</span></button>' +
        '<button class="item" data-act="trace" data-mode="all"><b>Full tower</b><span>12 puzzles, any day</span></button>' +
        (wrong ? '<button class="item flag" data-act="trace" data-mode="wrong"><b>My mistakes</b><span>' + wrong + ' puzzles you got wrong more than right</span></button>' : '') + '</div>';
    } else if (r === 'parsons') {
      h += '<div class="eyebrow">REBUILD FROM PIECES</div><h2>Code Assembler</h2><p class="dim">The lines are shuffled and a few are decoys. Tap lines in order to build the method. An easier step before the blank editor.</p><div class="list">' +
        D.PARSONS.map(p => '<button class="item" data-act="parsons" data-id="' + p.id + '"><b>' + esc(p.title) + '</b><span>Day ' + p.day + (S.parsons[p.id] ? ' · solved' : '') + '</span></button>').join('') + '</div>';
    } else if (r === 'boss') {
      h += '<div class="eyebrow">TIMED PAST-PAPER SIMULATION</div><h2>Boss Fights</h2><p class="dim">Exam rules: write your answer first, with the clock running, then mark yourself against the scheme. Best done once you have covered most of the syllabus.</p><div class="list">' +
        Object.keys(D.BOSSES).map(k => { const b = D.BOSSES[k], best = S.boss[k]; return '<button class="item" data-act="boss" data-key="' + k + '"><b>' + esc(b.name) + '</b><span>' + esc(b.short) + ' · ' + b.marks + ' marks · ' + b.mins + ' min' + (best != null ? ' · best ' + best + '/' + b.marks : '') + '</span></button>'; }).join('') + '</div>';
    }
    return h;
  };

  /* ---- summary ---- */
  function finish(title, lines, xp, extraHtml) {
    markActive(); sfx('win');
    stageDone();
    view = { name: 'summary', title: title, lines: lines, xp: xp, extra: extraHtml || '' };
    render();
  }
  VIEWS.summary = function () {
    const v = view; let nextBtn;
    if (RUN && RUN.i < RUN.stages.length - 1) {
      const nx = RUN.stages[RUN.i + 1];
      nextBtn = '<button class="btn primary big" data-act="nextstage">NEXT: ' + esc(nx.label.toUpperCase()) + ' (' + nx.mins + ' MIN)</button>';
    } else if (RUN) nextBtn = '<button class="btn primary big" data-act="endrun">FINISH RUN</button>';
    else nextBtn = '<button class="btn primary big" data-act="home">BACK TO THE DUNGEON</button>';
    return '<section class="panel center">' + sprite('chest', 8, { cls: 'bob' }) + '<div class="eyebrow">ROOM CLEARED</div><h2>' + esc(v.title) + '</h2>' +
      '<div class="xpgain">+' + v.xp + ' XP</div><ul class="sumlist">' + v.lines.map(l => '<li>' + l + '</li>').join('') + '</ul>' + v.extra + nextBtn + '</section>';
  };

  /* ---- LESSONS ---- */
  function startLesson(key) {
    key = String(key);
    if (!D.LESSONS[key]) { toast('That lesson is missing.'); return; }
    view = { name: 'lesson', key: key, i: 0, picks: {}, orders: {}, firstTry: 0, checks: 0 };
    render();
  }
  function lessonTitle(k) { return (k === 'primer' ? 'PRIMER' : k === 'exam' ? 'EXAM TECHNIQUE' : 'DAY ' + k + ' LESSON'); }
  VIEWS.lesson = function () {
    const v = view, L = D.LESSONS[v.key], n = L.steps.length, pages = n + 1;
    let h = '<div class="roomhead"><span class="eyebrow">' + lessonTitle(v.key) + '</span><span class="combo">PAGE ' + (v.i + 1) + ' OF ' + pages + '</span></div>' +
      '<div class="progress"><i style="width:' + Math.round(v.i / pages * 100) + '%"></i></div><section class="panel lesson">';
    if (v.i === 0) h += '<div class="banner"><b>' + esc(L.title) + '</b> · about ' + L.mins + ' min<br><span class="dim">' + inline(L.why) + '</span></div>';
    if (v.i >= n) {
      h += '<h2 class="q">Cheat sheet: the words to own</h2><div class="gloss">' +
        L.glossary.map(g => '<div class="grow"><b>' + inline(g[0]) + '</b><span>' + inline(g[1]) + '</span></div>').join('') + '</div>' +
        '<p class="dim small">These are the terms the flashcards and the exam use. You do not need to memorise them yet: the flashcards do that job.</p>' +
        '<div class="lnav"><button class="btn ghost" data-act="lessonback">BACK</button><button class="btn primary big" data-act="lessondone">FINISH LESSON</button></div>';
      return h + '</section>';
    }
    const st = L.steps[v.i], picked = v.picks[v.i];
    if (st.t === 'check') {
      if (!v.orders[v.i]) v.orders[v.i] = shuffle(st.opts.map((_, i) => i));
      const order = v.orders[v.i];
      h += '<div class="eyebrow">QUICK CHECK</div><h2 class="q">' + inline(st.q) + '</h2>' + (st.code ? '<pre class="code big">' + esc(st.code) + '</pre>' : '') + '<div class="opts">';
      order.forEach((oi, pos) => {
        let cls = 'opt';
        if (picked != null) { if (oi === st.ans) cls += ' right'; else if (pos === picked) cls += ' wrong'; }
        h += '<button class="' + cls + '" data-act="lpick" data-pos="' + pos + '"' + (picked != null ? ' disabled' : '') + '><span class="ol">' + 'ABCD'[pos] + '</span><span>' + esc(st.opts[oi]) + '</span></button>';
      });
      h += '</div>';
      if (picked != null) { const ok = order[picked] === st.ans; h += '<div class="banner ' + (ok ? 'good' : 'bad') + '">' + (ok ? 'Correct. ' : 'Not quite. ') + inline(st.why) + '</div>'; }
    } else {
      h += '<h2 class="q">' + inline(st.h) + '</h2>';
      if (st.p) h += '<div class="ltext">' + fmt(st.p) + '</div>';
      if (st.analogy) h += '<div class="analogy"><span class="mk">THINK OF IT LIKE THIS</span>' + inline(st.analogy) + '</div>';
      if (st.code) h += '<pre class="code big">' + esc(st.code) + '</pre>';
      if (st.walk) h += '<div class="walk">' + st.walk.map(w => '<div class="wrow"><pre>' + esc(w[0]) + '</pre><div>' + inline(w[1]) + '</div></div>').join('') + '</div>';
      if (st.after) h += '<div class="ltext">' + fmt(st.after) + '</div>';
      if (st.trap) h += '<div class="banner bad"><span class="mk">WATCH OUT</span> ' + inline(st.trap) + '</div>';
      if (st.tip) h += '<div class="banner good"><span class="mk">TIP</span> ' + inline(st.tip) + '</div>';
    }
    const gate = st.t === 'check' && picked == null;
    h += '<div class="lnav">' + (v.i > 0 ? '<button class="btn ghost" data-act="lessonback">BACK</button>' : '<span></span>') +
      '<button class="btn primary big" data-act="lessonnext"' + (gate ? ' disabled' : '') + '>' + (gate ? 'PICK AN ANSWER' : v.i + 1 >= n ? 'CHEAT SHEET' : 'NEXT') + '</button></div>';
    return h + '</section>';
  };
  function lessonPick(pos) {
    const v = view, st = D.LESSONS[v.key].steps[v.i];
    if (v.picks[v.i] != null) return;
    v.picks[v.i] = pos; v.checks++;
    const ok = v.orders[v.i][pos] === st.ans;
    if (ok) { v.firstTry++; sfx('hit'); } else sfx('miss');
    render(true);
  }
  function lessonDone() {
    const v = view, first = !learned(v.key);
    const xp = first ? 30 + v.firstTry * 4 : 5;
    S.lessons[v.key] = { done: true, at: Date.now(), score: v.checks ? Math.round(v.firstTry / v.checks * 100) : 100 };
    addXP(xp); save();
    const L = D.LESSONS[v.key];
    const unlock = /^\d$/.test(v.key) ? D.CARDS.filter(c => c.day === +v.key).length : 0;
    finish('Lesson cleared: ' + L.title, [
      v.checks ? 'Quick checks right first time: <b>' + v.firstTry + ' of ' + v.checks + '</b>.' : 'Lesson read.',
      unlock ? '<b>' + unlock + ' flashcards unlocked</b> for Day ' + v.key + '. They will make sense now.' : (v.key === 'primer' ? 'You can now read the code in every other lesson.' : 'Ready for the timed bosses.'),
      first ? '' : 'Replay: reduced XP.'
    ].filter(Boolean), xp);
  }

  /* ---- ARENA (flashcards) ---- */
  function startArena(ids, opts) {
    ids = ids.filter(Boolean);
    if (!ids.length) { toast('No cards in that deck yet.'); return; }
    view = { name: 'arena', queue: ids.slice(), idx: 0, total: ids.length, resolved: 0, hit: 0, almost: 0, miss: 0, combo: 0, maxCombo: 0, xp: 0, revealed: false, typed: '', retries: {}, missed: [], opts: opts || {} };
    render();
  }
  VIEWS.arena = function () {
    const v = view;
    const c = cardById(v.queue[v.idx]);
    const pct = Math.round(v.resolved / v.total * 100);
    const mult = 1 + Math.min(2, Math.floor(v.combo / 3) * 0.5);
    let h = '<div class="roomhead"><span class="eyebrow">' + esc(v.opts.label || 'FLASHCARD ARENA') + '</span><span class="combo">COMBO x' + mult.toFixed(1) + '</span></div>' +
      '<div class="progress" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div>' +
      '<section class="panel arena"><div class="battle">' + sprite('hero', 5, { cape: CAPES[(lvlOf(S.xp) - 1) % CAPES.length] }) + '<span class="vs">VS</span>' + sprite(MONSTER_BY_DAY[c.day - 1], 6, { cls: 'bob' }) + '</div>' +
      '<div class="meta">CARD ' + Math.min(v.resolved + 1, v.total) + ' OF ' + v.total + ' · DAY ' + c.day + (S.cards[c.id] ? ' · BOX ' + S.cards[c.id].box : ' · NEW') + '</div>' +
      '<h2 class="q">' + inline(c.q) + '</h2>';
    if (!v.revealed) {
      h += '<label class="lbl" for="ans">Say or type your answer first. Committing to an answer beats peeking.</label>' +
        '<textarea id="ans" class="input" rows="3" spellcheck="false" autocomplete="off" placeholder="Your answer (optional)">' + esc(v.typed) + '</textarea>' +
        '<button class="btn primary big" data-act="reveal">REVEAL ANSWER</button><p class="dim small">Keys: Ctrl+Enter to reveal. After that press 1, 2 or 3.</p>';
    } else {
      h += (v.typed.trim() ? '<div class="yours"><div class="eyebrow">YOU WROTE</div><div class="yt" id="yt"></div></div>' : '') +
        '<div class="answer">' + fmt(c.a) + (c.code ? '<pre class="code">' + esc(c.code) + '</pre>' : '') + '</div>' +
        '<div class="rate"><div class="eyebrow">HOW DID YOU DO?</div><div class="ratebtns">' +
        '<button class="btn bad" data-act="rate" data-r="miss"><span>1</span> MISSED</button>' +
        '<button class="btn mid" data-act="rate" data-r="almost"><span>2</span> ALMOST</button>' +
        '<button class="btn good" data-act="rate" data-r="nail"><span>3</span> NAILED IT</button></div></div>';
    }
    return h + '</section>';
  };
  AFTER.arena = function () {
    if (!view.revealed) { const a = $('#ans'); if (a) a.focus(); }
    else { const y = $('#yt'); if (y) y.textContent = view.typed; }
  };
  function arenaReveal() {
    const a = $('#ans'); if (a) view.typed = a.value;
    view.revealed = true; sfx('click'); render(true);
  }
  function arenaRate(r) {
    const v = view, id = v.queue[v.idx];
    gradeCard(id, r);
    let gain = 0;
    if (r === 'nail') {
      v.hit++; v.combo++; v.maxCombo = Math.max(v.maxCombo, v.combo);
      gain = Math.round(10 * (1 + Math.min(2, Math.floor(v.combo / 3) * 0.5))); sfx('hit');
      if (v.combo === 3 || v.combo === 6 || v.combo === 9) toast('COMBO x' + v.combo + '!');
    } else if (r === 'almost') { v.almost++; v.combo = 0; gain = 4; sfx('almost'); }
    else { v.miss++; v.combo = 0; gain = 1; sfx('miss'); if (v.missed.indexOf(id) < 0) v.missed.push(id); }
    v.xp += gain; addXP(gain);
    const retried = v.retries[id] || 0;
    if (r === 'miss' && retried < 2) {
      v.retries[id] = retried + 1;
      v.queue.splice(Math.min(v.idx + 4, v.queue.length), 0, id);
    } else v.resolved++;
    v.idx++; v.revealed = false; v.typed = '';
    if (v.idx >= v.queue.length) return arenaDone();
    render();
  }
  function arenaDone() {
    const v = view, tot = v.hit + v.almost + v.miss;
    const weak = v.missed.map(id => '<li class="weakitem">' + inline(cardById(id).q) + '</li>').join('');
    const bonus = v.miss === 0 ? 25 : 10; addXP(bonus);
    finish(v.opts.label || 'Flashcard Arena',
      ['Nailed <b>' + v.hit + '</b>, almost <b>' + v.almost + '</b>, missed <b>' + v.miss + '</b> of ' + tot + ' answers.', 'Best combo: <b>x' + v.maxCombo + '</b>.', v.miss === 0 ? 'Flawless clear: +25 bonus XP.' : 'Clear bonus: +10 XP.'],
      v.xp + bonus, v.missed.length ? '<div class="eyebrow">REVISIT THESE</div><ul class="weaklist">' + weak + '</ul>' : '');
  }

  /* ---- DUCK SHRINE ---- */
  function hasWord(text, w) {
    w = w.toLowerCase();
    if (/^[a-z ]+$/.test(w)) return new RegExp('\\b' + w.replace(/ /g, '\\s+') + '\\b').test(text);
    return text.indexOf(w) >= 0;
  }
  function jargonIn(text, list) { const t = text.toLowerCase(); return list.filter(w => hasWord(t, w)); }
  const wc = t => (t.trim() ? t.trim().split(/\s+/).length : 0);
  let DICT = null;
  function startDuck(key) {
    view = { name: 'duck', key: key, text: '', revealed: false, ticks: [], mic: false };
    render();
  }
  VIEWS.duck = function () {
    const v = view, d = D.DUCKS[v.key], day = Object.keys(D.DUCKS).indexOf(v.key) + 1;
    let h = '<div class="roomhead"><span class="eyebrow">DUCK SHRINE · FEYNMAN TECHNIQUE</span><span class="combo">DAY ' + day + '</span></div>' +
      '<section class="panel duck"><div class="battle">' + sprite('duck', 6, { cls: 'bob' }) + '<div class="bubble">' + inline(d.duckLine) + '</div></div>' +
      '<h2>' + esc(d.title) + '</h2><p class="task">' + inline(d.prompt) + '</p>';
    if (!v.revealed) {
      h += '<div class="rules"><b>Rules:</b> plain everyday words, a story or comparison is welcome, no looking at your notes.</div>' +
        '<textarea id="duckText" class="input tall" spellcheck="true" placeholder="Explain it to the duck here..." aria-label="Your explanation">' + esc(v.text) + '</textarea>' +
        '<div class="counts"><span id="wcount">' + wc(v.text) + ' words</span><span id="jargon" class="jargon"></span></div>' +
        '<div class="row"><button class="btn ghost" id="micBtn" data-act="mic" hidden>MIC: SPEAK IT</button>' +
        '<button class="btn primary" data-act="duckreveal" id="duckGo">CHECK MY EXPLANATION</button></div>' +
        '<p class="dim small">Stuck? That is the point of this exercise. Write what you do know, then check. You can also explain out loud and just tap the button.</p>';
    } else {
      const used = jargonIn(v.text, d.jargon);
      h += '<div class="yours"><div class="eyebrow">YOUR EXPLANATION</div><div class="yt" id="yt"></div>' +
        (used.length ? '<p class="warn">Duck says: what does <b>' + used.map(esc).join(', ') + '</b> mean? Say it in plain words next time.</p>' : (v.text.trim() ? '<p class="okay">No jargon. The duck is happy.</p>' : '')) + '</div>' +
        '<div class="eyebrow">TICK EVERY IDEA YOU COVERED</div><div class="checks">' +
        d.ideas.map((t, i) => '<label class="chk"><input type="checkbox" data-tick="' + i + '"' + (v.ticks[i] ? ' checked' : '') + '><span>' + inline(t) + '</span></label>').join('') + '</div>' +
        '<div class="eyebrow">A PLAIN-ENGLISH VERSION</div><div class="answer">' + fmt(d.model) + '</div>' +
        '<button class="btn primary big" data-act="duckdone">LOCK IT IN</button>';
    }
    return h + '</section>';
  };
  AFTER.duck = function () {
    const v = view;
    if (v.revealed) { const y = $('#yt'); if (y) y.textContent = v.text.trim() || '(you explained it out loud)'; return; }
    const ta = $('#duckText'), d = D.DUCKS[v.key];
    function upd() {
      v.text = ta.value; $('#wcount').textContent = wc(v.text) + ' words';
      const j = jargonIn(v.text, d.jargon);
      $('#jargon').textContent = j.length ? 'Jargon alert: ' + j.join(', ') : '';
    }
    ta.addEventListener('input', upd); upd();
    if (window.claude && claude.use) {
      claude.use('dictation').then(dd => { if (dd && view.name === 'duck' && !view.revealed) { DICT = dd; const b = $('#micBtn'); if (b) b.hidden = false; try { dd.onFinal(r => { const t = $('#duckText'); if (t) { t.value = (t.value + ' ' + r.text).trim() + ' '; t.dispatchEvent(new Event('input')); } }); dd.onState(s => { const b2 = $('#micBtn'); if (b2) b2.textContent = s.state === 'listening' ? 'LISTENING... TAP TO STOP' : 'MIC: SPEAK IT'; }); } catch (e) { } } }).catch(() => { });
    }
  };
  function duckDone() {
    const v = view, d = D.DUCKS[v.key];
    const got = d.ideas.filter((_, i) => v.ticks[i]).length, score = got / d.ideas.length;
    const used = jargonIn(v.text, d.jargon).length;
    const xp = Math.round(20 + 60 * score - Math.min(10, used * 2));
    addXP(xp);
    S.duckBest[v.key] = Math.max(S.duckBest[v.key] || 0, score);
    let note;
    if (score < 0.6) { resetCardsDue(d.link); note = 'Gaps found. I put <b>' + d.link.length + ' related flashcards</b> back in your next warm-up.'; }
    else if (score < 1) note = 'Solid. Re-read the plain-English version once and explain the missing idea out loud.';
    else note = 'Full marks. Explaining it simply means you understand it.';
    save();
    finish('Duck Shrine', ['You covered <b>' + got + ' of ' + d.ideas.length + '</b> key ideas.', used ? 'Jargon words used: ' + used + '. Aim for zero next time.' : 'Zero jargon words.', note], Math.max(0, xp));
  }

  /* ---- THE FORGE ---- */
  function startForge(key) {
    view = { name: 'forge', key: key, t0: Date.now(), text: '', hinted: false, revealed: false, ticks: [] };
    render();
  }
  VIEWS.forge = function () {
    const v = view, f = D.FORGE[v.key], day = Object.keys(D.FORGE).indexOf(v.key) + 1, q = S.forgeQ[v.key];
    let h = '<div class="roomhead"><span class="eyebrow">THE FORGE · BLANK-EDITOR CODING</span><span class="combo" id="timer">00:00 / ' + f.mins + ':00</span></div>' +
      '<section class="panel forge"><div class="battle">' + sprite('anvil', 5) + '<div class="bubble">' + (q ? 'Rewrite from memory. Last time you missed ' + q.missed.length + ' points.' : 'No autocomplete. No AI. Write it, then compare.') + '</div></div>' +
      '<h2>Day ' + day + ': ' + esc(f.title) + '</h2><p class="task">' + inline(f.prompt) + '</p>';
    if (!v.revealed) {
      h += '<textarea id="code" class="input code tall" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="Your code" placeholder="// write your code here (Tab inserts spaces)"></textarea>' +
        (v.hinted ? '<div class="hint"><b>Hint:</b> ' + inline(f.hint) + '</div>' : '') +
        '<div class="row">' + (v.hinted ? '' : '<button class="btn ghost" data-act="hint">GIVE ME A HINT (-15 XP)</button>') + '<button class="btn primary" data-act="forgereveal">COMPARE WITH THE SOLUTION</button></div>' +
        '<p class="dim small">Stuck on one bug for ages? Take the hint, close the box, and rewrite the whole thing tomorrow.</p>';
    } else {
      h += '<div class="twocol"><div><div class="eyebrow">YOUR CODE</div><pre class="code" id="mine"></pre></div><div><div class="eyebrow">REFERENCE</div><pre class="code">' + esc(f.ref) + '</pre></div></div>' +
        (f.note ? '<p class="dim small">' + esc(f.note) + '</p>' : '') +
        '<div class="eyebrow">TICK WHAT YOU GOT RIGHT</div><div class="checks">' + f.checks.map((t, i) => '<label class="chk"><input type="checkbox" data-tick="' + i + '"' + (v.ticks[i] ? ' checked' : '') + '><span>' + inline(t) + '</span></label>').join('') + '</div>' +
        '<button class="btn primary big" data-act="forgedone">LOCK IT IN</button>';
    }
    return h + '</section>';
  };
  AFTER.forge = function () {
    const v = view, f = D.FORGE[v.key];
    if (v.revealed) { const m = $('#mine'); if (m) m.textContent = v.text.trim() || '(nothing written)'; }
    else {
      const ta = $('#code');
      ta.value = v.text;
      ta.addEventListener('input', () => { v.text = ta.value; });
      ta.addEventListener('keydown', e => {
        if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4; v.text = ta.value; }
      });
    }
    const tm = $('#timer'), upd = () => { if (tm) { const s = (Date.now() - v.t0) / 1000; tm.textContent = fmtTime(s) + ' / ' + f.mins + ':00'; tm.classList.toggle('over', s > f.mins * 60); } };
    upd(); ticker(upd);
  };
  function forgeDone() {
    const v = view, f = D.FORGE[v.key];
    const got = f.checks.filter((_, i) => v.ticks[i]).length, score = got / f.checks.length;
    const xp = Math.round(25 + 65 * score - (v.hinted ? 15 : 0));
    addXP(xp);
    S.forgeBest[v.key] = Math.max(S.forgeBest[v.key] || 0, score);
    const missed = f.checks.map((c, i) => v.ticks[i] ? -1 : i).filter(i => i >= 0);
    let note;
    if (missed.length) { S.forgeQ[v.key] = { due: addDays(Date.now(), 1), missed: missed }; note = 'Queued for a <b>rewrite from scratch tomorrow</b>. That is the rule: look at the solution, delete it, write it again next day.'; }
    else { delete S.forgeQ[v.key]; note = 'Perfect. Out of the rewrite queue.'; }
    save();
    finish('The Forge', ['Matched <b>' + got + ' of ' + f.checks.length + '</b> key points.', v.hinted ? 'Hint used (-15 XP).' : 'No hint used.', note], Math.max(0, xp),
      missed.length ? '<div class="eyebrow">YOU MISSED</div><ul class="weaklist">' + missed.map(i => '<li class="weakitem">' + inline(f.checks[i]) + '</li>').join('') + '</ul>' : '');
  }

  /* ---- TRACE TOWER ---- */
  function startTrace(mode) {
    const day = Math.min(planDay(), 8);
    let pool;
    if (mode === 'wrong') pool = D.TRACE.filter(t => S.trace[t.id] && S.trace[t.id].wrong > S.trace[t.id].right);
    else if (mode === 'all') pool = D.TRACE;
    else pool = D.TRACE.filter(t => t.day <= day);
    const n = mode === 'six' ? 6 : mode === 'wrong' ? 6 : 12;
    const qs = shuffle(pool).slice(0, n).map(t => ({ t: t, order: shuffle(t.opts.map((_, i) => i)) }));
    view = { name: 'trace', qs: qs, i: 0, correct: 0, picked: -1, xp: 0 };
    render();
  }
  VIEWS.trace = function () {
    const v = view, q = v.qs[v.i], t = q.t, ans = v.picked >= 0;
    let h = '<div class="roomhead"><span class="eyebrow">TRACE TOWER · FLOOR ' + (v.i + 1) + ' OF ' + v.qs.length + '</span><span class="combo">' + v.correct + ' RIGHT</span></div>' +
      '<div class="progress"><i style="width:' + Math.round(v.i / v.qs.length * 100) + '%"></i></div>' +
      '<section class="panel"><p class="dim small">Work it out in your head or on paper first. Day ' + t.day + ' topic.</p><pre class="code big">' + esc(t.code) + '</pre><h2 class="q">' + inline(t.q) + '</h2><div class="opts">';
    q.order.forEach((oi, pos) => {
      let cls = 'opt';
      if (ans) { if (oi === t.ans) cls += ' right'; else if (pos === v.picked) cls += ' wrong'; }
      h += '<button class="' + cls + '" data-act="pick" data-pos="' + pos + '"' + (ans ? ' disabled' : '') + '><span class="ol">' + 'ABCD'[pos] + '</span><span>' + esc(t.opts[oi]) + '</span></button>';
    });
    h += '</div>';
    if (ans) {
      const ok = q.order[v.picked] === t.ans;
      h += '<div class="banner ' + (ok ? 'good' : 'bad') + '">' + (ok ? 'Correct.' : 'Not quite.') + ' ' + inline(t.why) + '</div>' +
        '<button class="btn primary big" data-act="tracenext">' + (v.i + 1 >= v.qs.length ? 'FINISH' : 'NEXT FLOOR') + '</button>';
    }
    return h + '</section>';
  };
  function tracePick(pos) {
    const v = view, q = v.qs[v.i], t = q.t;
    if (v.picked >= 0) return;
    v.picked = pos;
    const ok = q.order[pos] === t.ans;
    const rec = S.trace[t.id] || (S.trace[t.id] = { right: 0, wrong: 0 });
    if (ok) { rec.right++; v.correct++; v.xp += 15; addXP(15); sfx('hit'); } else { rec.wrong++; sfx('miss'); }
    save(); render(true);
  }
  function traceNext() {
    const v = view;
    if (v.i + 1 >= v.qs.length) {
      const bonus = v.correct === v.qs.length ? 20 : 0; if (bonus) addXP(bonus);
      return finish('Trace Tower', ['<b>' + v.correct + ' of ' + v.qs.length + '</b> traced correctly.', bonus ? 'Perfect climb: +20 bonus XP.' : 'Every wrong one is saved in "My mistakes" so you can retry it.'], v.xp + bonus);
    }
    v.i++; v.picked = -1; render();
  }

  /* ---- CODE ASSEMBLER ---- */
  function startParsons(id) {
    const p = D.PARSONS.find(x => x.id === id);
    const items = p.lines.map(t => ({ text: t, decoy: false })).concat(p.decoys.map(t => ({ text: t, decoy: true })));
    view = { name: 'parsons', p: p, pool: shuffle(items.map((it, i) => ({ id: i, text: it.text, decoy: it.decoy }))), sol: [], checks: 0, marks: null, won: false };
    render();
  }
  const indentOf = s => (s.match(/^ */)[0].length);
  function lineBtn(it, act) {
    return '<button class="pl" data-act="' + act + '" data-id="' + it.id + '" style="padding-left:' + (10 + indentOf(it.text) * 7) + 'px"><code>' + esc(it.text.trim()) + '</code></button>';
  }
  VIEWS.parsons = function () {
    const v = view, p = v.p;
    let h = '<div class="roomhead"><span class="eyebrow">CODE ASSEMBLER · ' + esc(p.title.toUpperCase()) + '</span><span class="combo">CHECKS ' + v.checks + '</span></div>' +
      '<section class="panel"><p class="task">Tap lines to build <b>' + esc(p.title) + '</b> in order. Some lines are decoys that do not belong. Tap a placed line to send it back. Indentation is shown for you.</p>' +
      '<div class="eyebrow">YOUR METHOD (' + v.sol.length + ' lines)</div><div class="sol">' +
      (v.sol.length ? v.sol.map((it, i) => {
        const cls = v.marks ? (v.marks[i] ? ' ok' : ' no') : '';
        return '<div class="pls' + cls + '">' + lineBtn(it, 'unplace') + '</div>';
      }).join('') : '<div class="empty">Tap lines below to place them here</div>') + '</div>' +
      '<div class="eyebrow">LINE POOL</div><div class="pool">' + v.pool.map(it => lineBtn(it, 'place')).join('') + '</div>';
    if (v.won) h += '<div class="banner good">Assembled correctly. ' + (v.checks === 1 ? 'First try!' : '') + '</div><button class="btn primary big" data-act="parsonsdone">COLLECT XP</button>';
    else {
      h += '<div class="row"><button class="btn primary" data-act="parsonscheck"' + (v.sol.length ? '' : ' disabled') + '>CHECK</button><button class="btn ghost" data-act="parsonsreset">START OVER</button>' +
        (v.checks >= 2 ? '<button class="btn ghost" data-act="parsonsreveal">SHOW SOLUTION</button>' : '') + '</div>';
      if (v.marks) h += '<div class="banner bad">' + v.marks.filter(Boolean).length + ' of ' + v.sol.length + ' placed lines are in the right spot. Green is right, red is wrong (a decoy, or the wrong position).</div>';
    }
    return h + '</section>';
  };
  function parsonsCheck() {
    const v = view, p = v.p; v.checks++;
    v.marks = v.sol.map((it, i) => !it.decoy && it.text === p.lines[i]);
    v.won = v.sol.length === p.lines.length && v.marks.every(Boolean);
    sfx(v.won ? 'hit' : 'miss'); render(true);
  }
  function parsonsDone() {
    const v = view, xp = v.checks === 1 ? 45 : v.checks <= 3 ? 30 : 20;
    addXP(xp); S.parsons[v.p.id] = true; save();
    finish('Code Assembler', ['Assembled <b>' + esc(v.p.title) + '</b> in ' + v.checks + ' check' + (v.checks === 1 ? '' : 's') + '.', 'Next step: open the Forge and write it from a blank box.'], xp);
  }

  /* ---- BOSS FIGHT ---- */
  function startBoss(key) { view = { name: 'boss', key: key, t0: Date.now(), text: '', phase: 'write', ticks: [], elapsed: 0 }; render(); }
  VIEWS.boss = function () {
    const v = view, b = D.BOSSES[v.key];
    let h = '<div class="roomhead"><span class="eyebrow">BOSS FIGHT · ' + esc(b.short.toUpperCase()) + '</span><span class="combo" id="timer">' + fmtTime(b.mins * 60) + '</span></div>' +
      '<section class="panel boss"><div class="battle">' + sprite('dragon', 6, { cls: 'bob' }) + '<div class="bubble">' + esc(b.name) + ': ' + b.marks + ' marks. ' + (v.phase === 'write' ? 'Exam rules: no AI, no peeking at the model answer.' : 'Mark yourself honestly against the scheme.') + '</div></div>';
    if (v.phase === 'write') {
      h += '<div class="qpaper">' + esc(b.question).replace(/\n/g, '<br>') + '</div>' +
        '<textarea id="bossText" class="input tall xl" spellcheck="false" aria-label="Your exam answer" placeholder="Write your answer as you would in the exam. Open-book is fine: your own notes only."></textarea>' +
        '<button class="btn primary big" data-act="bossdone">SUBMIT AND MARK</button><p class="dim small">The clock does not stop you, but treat it as real. About 1.2 minutes per mark.</p>';
    } else {
      const total = b.marks_scheme.reduce((a, m, i) => a + (v.ticks[i] ? m.m : 0), 0);
      h += '<div class="yours"><div class="eyebrow">YOUR ANSWER (' + fmtTime(v.elapsed) + ' used of ' + b.mins + ' min)</div><div class="yt long" id="yt"></div></div>' +
        '<div class="eyebrow">MODEL ANSWER</div><div class="answer">' + fmt(b.model) + '</div>' +
        '<div class="eyebrow">MARK SCHEME: TICK WHAT YOUR ANSWER CLEARLY HAD</div><div class="checks">' +
        b.marks_scheme.map((m, i) => '<label class="chk"><input type="checkbox" data-tick="' + i + '"' + (v.ticks[i] ? ' checked' : '') + '><span><b class="mk">' + (m.m ? m.m + ' mk' : 'habit') + '</b> ' + inline(m.t) + '</span></label>').join('') + '</div>' +
        '<div class="score" id="score">Score: <b>' + total + ' / ' + b.marks + '</b></div>' +
        '<button class="btn primary big" data-act="bossfinish">LOCK IN SCORE</button>';
    }
    return h + '</section>';
  };
  AFTER.boss = function () {
    const v = view, b = D.BOSSES[v.key];
    if (v.phase === 'write') {
      const ta = $('#bossText'); ta.value = v.text; ta.addEventListener('input', () => { v.text = ta.value; });
      const tm = $('#timer'), upd = () => { const left = b.mins * 60 - (Date.now() - v.t0) / 1000; tm.textContent = left >= 0 ? fmtTime(left) : '+' + fmtTime(-left) + ' OVER'; tm.classList.toggle('over', left < 0); tm.classList.toggle('warn', left >= 0 && left < 300); };
      upd(); ticker(upd);
    } else { const y = $('#yt'); if (y) y.textContent = v.text.trim() || '(nothing written)'; $('#timer').textContent = 'MARKING'; }
  };
  function bossFinish() {
    const v = view, b = D.BOSSES[v.key];
    const total = b.marks_scheme.reduce((a, m, i) => a + (v.ticks[i] ? m.m : 0), 0);
    const pct = Math.round(total / b.marks * 100), xp = total * 3;
    addXP(xp); S.boss[v.key] = Math.max(S.boss[v.key] || 0, total); save();
    const gaps = b.marks_scheme.filter((m, i) => !v.ticks[i] && m.m > 0);
    finish('Boss: ' + b.name, ['You scored <b>' + total + ' / ' + b.marks + '</b> (' + pct + '%).', 'Time used: ' + fmtTime(v.elapsed) + ' of ' + b.mins + ' min.', pct >= 70 ? 'That is a first-class pace. Keep the weak spots tidy.' : pct >= 50 ? 'Passing zone. The gaps below are where the easy marks are.' : 'Plenty of marks to recover. Use the gaps list, then redo the Forge task for that topic.'], xp,
      gaps.length ? '<div class="eyebrow">GAPS TO REPAIR (' + gaps.length + ')</div><ul class="weaklist">' + gaps.map(m => '<li class="weakitem"><b>' + m.m + ' mk</b> ' + inline(m.t) + '</li>').join('') + '</ul>' : '');
  }

  /* ---- OPEN-BOOK SETUP ---- */
  VIEWS.openbook = function () {
    return '<div class="roomhead"><span class="eyebrow">OPEN-BOOK SETUP</span></div><section class="panel"><div class="battle">' + sprite('chest', 6) + '<div class="bubble">The exam is open-book, so finding things fast is a skill. Set up now, then rest.</div></div>' +
      '<div class="checks">' + D.OPENBOOK.map((t, i) => '<label class="chk"><input type="checkbox" data-ob="' + i + '"' + (S.openbook[i] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>').join('') + '</div>' +
      '<button class="btn primary big" data-act="obdone">DONE. LIGHTS OUT.</button></section>';
  };

  /* ---- SETTINGS ---- */
  VIEWS.settings = function () {
    const code = (function () { try { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) { return ''; } })();
    return '<button class="btn ghost small" data-act="home">BACK</button><h2>Settings</h2><section class="panel">' +
      '<label class="lbl" for="examDate">Exam date</label><input id="examDate" class="input" type="date" value="' + esc(S.exam) + '">' +
      '<label class="lbl" for="dayPick">Plan day</label><select id="dayPick" class="input"><option value="0"' + (S.dayOverride ? '' : ' selected') + '>Automatic (from the date)</option>' + D.DAYS.map(d => '<option value="' + d.n + '"' + (S.dayOverride === d.n ? ' selected' : '') + '>Day ' + d.n + ': ' + esc(d.title) + '</option>').join('') + '</select>' +
      '<p class="dim small">Day 1 is Dec 6. If you fell behind, pick the day you are really on.</p></section>' +
      '<h3 class="sect">SAVE CODE</h3><section class="panel"><p class="dim small">Progress saves in this browser. If it does not (private window, other device), copy this code and paste it back later.</p>' +
      '<textarea id="saveCode" class="input code" rows="4" readonly>' + esc(code) + '</textarea><div class="row"><button class="btn ghost" data-act="copycode">COPY CODE</button></div>' +
      '<label class="lbl" for="loadCode">Paste a code to restore progress</label><textarea id="loadCode" class="input code" rows="3"></textarea><button class="btn ghost" data-act="loadcode">LOAD CODE</button></section>' +
      '<h3 class="sect">DANGER ZONE</h3><section class="panel"><button class="btn bad" data-act="reset">' + (view.confirmReset ? 'TAP AGAIN TO ERASE EVERYTHING' : 'RESET ALL PROGRESS') + '</button></section>';
  };
  AFTER.settings = function () {
    $('#examDate').addEventListener('change', e => { if (e.target.value) { S.exam = e.target.value; save(); toast('Exam date saved'); } });
    $('#dayPick').addEventListener('change', e => { S.dayOverride = +e.target.value; save(); toast(S.dayOverride ? 'Plan day set to ' + S.dayOverride : 'Plan day is automatic'); });
  };

  /* ======================= events ======================= */
  const ACT = {
    home() { RUN = null; go({ name: 'home' }); },
    mute() { S.mute = !S.mute; save(); renderHud(); },
    startrun() { sfx('click'); startRun(); },
    room(b) { sfx('click'); go({ name: 'choose', room: b.dataset.room }); },
    lesson(b) { sfx('click'); RUN = null; startLesson(b.dataset.key); },
    lessonnext() { const v = view; if (v.i <= D.LESSONS[v.key].steps.length) { v.i++; sfx('click'); render(); } },
    lessonback() { if (view.i > 0) { view.i--; render(); } },
    lpick(b) { lessonPick(+b.dataset.pos); },
    lessondone() { lessonDone(); },
    settings() { go({ name: 'settings' }); },
    arena(b) {
      const day = Math.min(planDay(), 8), m = b.dataset.mode; let ids;
      if (m === 'due') ids = shuffle(dueIds(day)).slice(0, 20);
      else if (m === 'weak') ids = pickWeak(10);
      else if (m === 'day') ids = shuffle(D.CARDS.filter(c => c.day === +b.dataset.day).map(c => c.id));
      else ids = pickWeak(40).filter(id => cardById(id).day <= day).slice(0, 12);
      RUN = null; startArena(ids, { label: m === 'day' ? 'Day ' + b.dataset.day + ' deck' : m === 'due' ? 'Due cards' : m === 'weak' ? 'Weak spots' : 'Mixed review' });
    },
    duck(b) { RUN = null; startDuck(b.dataset.key); },
    forge(b) { RUN = null; startForge(b.dataset.key); },
    trace(b) { RUN = null; startTrace(b.dataset.mode); },
    parsons(b) { RUN = null; startParsons(b.dataset.id); },
    boss(b) { RUN = null; startBoss(b.dataset.key); },
    reveal() { arenaReveal(); },
    rate(b) { arenaRate(b.dataset.r); },
    mic() { if (DICT) { try { DICT.start().catch(() => { }); } catch (e) { } } },
    duckreveal() { view.revealed = true; sfx('click'); render(); },
    duckdone() { duckDone(); },
    hint() { view.hinted = true; const ta = $('#code'); if (ta) view.text = ta.value; render(true); },
    forgereveal() { const ta = $('#code'); if (ta) view.text = ta.value; view.revealed = true; sfx('click'); render(); },
    forgedone() { forgeDone(); },
    pick(b) { tracePick(+b.dataset.pos); },
    tracenext() { traceNext(); },
    place(b) { const v = view, i = v.pool.findIndex(x => x.id === +b.dataset.id); if (i < 0) return; v.sol.push(v.pool.splice(i, 1)[0]); v.marks = null; sfx('click'); render(true); },
    unplace(b) { const v = view, i = v.sol.findIndex(x => x.id === +b.dataset.id); if (i < 0) return; v.pool.push(v.sol.splice(i, 1)[0]); v.marks = null; sfx('click'); render(true); },
    parsonscheck() { parsonsCheck(); },
    parsonsreset() { const v = view; v.pool = shuffle(v.pool.concat(v.sol)); v.sol = []; v.marks = null; render(true); },
    parsonsreveal() {
      const v = view, all = v.pool.concat(v.sol), sol = [];
      v.p.lines.forEach(t => { const it = all.find(x => !x.decoy && x.text === t && sol.indexOf(x) < 0); if (it) sol.push(it); });
      v.sol = sol; v.pool = all.filter(x => sol.indexOf(x) < 0); v.marks = sol.map(() => true); v.won = true; v.checks = Math.max(v.checks, 4); render(true);
    },
    parsonsdone() { parsonsDone(); },
    bossdone() { const ta = $('#bossText'); if (ta) view.text = ta.value; view.elapsed = (Date.now() - view.t0) / 1000; view.phase = 'mark'; sfx('click'); render(); },
    bossfinish() { bossFinish(); },
    obdone() { addXP(30); finish('Open-book setup', ['Your notes are organised. Sleep well.'], 30); },
    nextstage() { RUN.i++; startStage(RUN.stages[RUN.i]); },
    endrun() {
      const day = RUN.day; const complete = runComplete(); RUN = null;
      if (complete) { addXP(50); toast('Run complete! +50 XP'); sfx('level'); }
      go({ name: 'home' });
    },
    copycode() {
      const t = $('#saveCode'); t.select();
      let ok = false;
      try { if (navigator.clipboard) { navigator.clipboard.writeText(t.value).then(() => toast('Code copied'), () => toast('Copy blocked: select the text and copy it yourself')); ok = true; } } catch (e) { }
      if (!ok) toast('Select the text and copy it yourself');
    },
    loadcode() {
      const raw = $('#loadCode').value.trim();
      try { const obj = JSON.parse(decodeURIComponent(escape(atob(raw)))); S = Object.assign(defaults(), obj); save(); toast('Progress restored'); go({ name: 'home' }); }
      catch (e) { toast('That code did not work. Copy it again in full.'); }
    },
    reset() {
      if (!view.confirmReset) { view.confirmReset = true; render(true); return; }
      S = defaults(); save(); toast('Progress erased'); go({ name: 'home' });
    }
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const fn = ACT[b.dataset.act]; if (fn) fn(b, e);
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset && t.dataset.tick != null) {
      view.ticks[+t.dataset.tick] = t.checked;
      if (view.name === 'boss') { const b = D.BOSSES[view.key]; const total = b.marks_scheme.reduce((a, m, i) => a + (view.ticks[i] ? m.m : 0), 0); $('#score').innerHTML = 'Score: <b>' + total + ' / ' + b.marks + '</b>'; }
    } else if (t.dataset && t.dataset.ob != null) { S.openbook[+t.dataset.ob] = t.checked; save(); }
  });
  document.addEventListener('keydown', e => {
    if (view.name !== 'arena') return;
    const typing = /^(TEXTAREA|INPUT)$/.test((e.target.tagName || ''));
    if (!view.revealed && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); arenaReveal(); }
    else if (view.revealed && !typing) {
      if (e.key === '1') arenaRate('miss'); else if (e.key === '2') arenaRate('almost'); else if (e.key === '3') arenaRate('nail');
    }
  });

  /* ======================= boot ======================= */
  function start(data) {
    load();
    if (data && data.S && !localStorageHas()) S = Object.assign(defaults(), data.S);
    render();
  }
  function localStorageHas() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ S: S }));
  if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start({});
  window.__dd = { get S() { return S; }, ACT: ACT, go: go, get view() { return view; } };
})();
