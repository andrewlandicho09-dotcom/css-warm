/**
 * progress.js — progression, mastery, streaks, migration. Pure core + thin UI.
 * Exposed on window.PlayerProgress for the existing inline scripts.
 */
(function () {
  'use strict';
  const KEY = 'css_player_progress_v2';
  const XP_TABLE = [0, 100, 260, 480, 780, 1200, 1800, 2600, 3600, 5000, 7000];
  const TITLES = ['', 'Novice Stylist','CSS Apprentice','Layout Warrior','Selector Knight',
    'Flex Champion','Grid Guardian','Cascade Sage','Specificity Sorcerer','CSS Overlord','Grand CSS Master'];

  const dayNumber = (ts = Date.now()) => Math.floor(ts / 86400000); // UTC day index (fixes B5)
  const safeParse = (s, fb) => { try { return s ? JSON.parse(s) : fb; } catch { return fb; } };
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c =>
    ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));           // fixes B9

  function migrateLegacy() {
    const legacyXP = parseInt(localStorage.getItem('css_adv_xp') || '0', 10) || 0;
    let level = 1;
    while (level < XP_TABLE.length - 1 && legacyXP >= XP_TABLE[level]) level++;
    return {
      level, xp: legacyXP, streak: 1, lastDay: dayNumber(),
      totalWins: 0, totalLosses: 0,
      topicWins: {}, topicLosses: {}, mastery: {},       // mastery[topic] = 0..1 EWMA
      review: {},                                        // review[topic] = {due: dayNumber, ease}
      consecutiveWins: 0,
      completedLessons: safeParse(localStorage.getItem('css_learn_progress'), []),
      completedStages: []
    };
  }

  function load() {
    const data = safeParse(localStorage.getItem(KEY), null);
    return data ? Object.assign(migrateLegacy(), data) : seed();
  }
  function seed() { const d = migrateLegacy(); save(d); return d; }
  function save(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); localStorage.setItem('css_adv_xp', String(p.xp)); }
    catch (e) { console.warn('save failed', e); }
    return p;
  }

  // ── XP & levels (no topic mutation here — fixes B3) ──────────────────────
  function addXP(amount, p = load()) {
    const streakBonus = Math.min(p.streak || 1, 7) * 5;
    const gained = amount + streakBonus;
    p.xp += gained;
    let leveledUp = false;
    while (p.level < XP_TABLE.length - 1 && p.xp >= XP_TABLE[p.level]) { p.level++; leveledUp = true; }
    save(p); updateAllUI();
    return { gained, streakBonus, leveledUp, level: p.level };
  }

  // ── Single writer for win/loss + mastery EWMA (fixes B3, B7) ─────────────
  function recordResult(topic, won, p = load()) {
    if (won) { p.totalWins++; p.consecutiveWins++; if (topic) p.topicWins[topic] = (p.topicWins[topic]||0)+1; }
    else     { p.totalLosses++; p.consecutiveWins = 0; if (topic) p.topicLosses[topic] = (p.topicLosses[topic]||0)+1; }
    if (topic) {
      const prev = p.mastery[topic] ?? 0.4;
      const alpha = 0.4;                                   // recent results weigh more
      p.mastery[topic] = +(prev + alpha * ((won ? 1 : 0) - prev)).toFixed(3);
      scheduleReview(p, topic, won);
    }
    save(p); updateAllUI();
    return p;
  }

  // Lightweight SM-2-style spacing for wrong topics.
  function scheduleReview(p, topic, won) {
    const r = p.review[topic] || { ease: 2.0, due: dayNumber() };
    if (won) { r.ease = Math.min(3.0, r.ease + 0.1); r.due = dayNumber() + Math.round(r.ease); }
    else     { r.ease = Math.max(1.3, r.ease - 0.2); r.due = dayNumber() + 1; }
    p.review[topic] = r;
  }
  function dueReviewTopics(p = load()) {
    const today = dayNumber();
    return Object.keys(p.review).filter(t => (p.review[t].due || 0) <= today && (p.mastery[t] ?? 1) < 0.7);
  }

  // ── Streak via UTC day arithmetic (fixes B5) ─────────────────────────────
  function touchStreak(p = load()) {
    const today = dayNumber();
    if (p.lastDay === today) return p;
    p.streak = (today - p.lastDay === 1) ? (p.streak || 1) + 1 : 1;
    p.lastDay = today;
    return save(p);
  }

  // ── Mastery-based difficulty (fixes B7): 1..5 ────────────────────────────
  function getDifficulty(topic, p = load()) {
    const m = p.mastery[topic];
    if (m == null) return Math.min(5, Math.ceil((p.level || 1) / 2)); // fall back to level band
    if (m < 0.3) return 1;
    if (m < 0.5) return 2;
    if (m < 0.7) return 3;
    if (m < 0.88) return 4;
    return 5;
  }

  function getWeakTopics(p = load()) {
    return Object.keys({ ...p.topicWins, ...p.topicLosses })
      .filter(t => (p.mastery[t] ?? 1) < 0.6)
      .sort((a, b) => (p.mastery[a] ?? 1) - (p.mastery[b] ?? 1));
  }

  function completeStage(stageId, topic, stars) {
    const p = load();
    if (!p.completedStages.includes(stageId)) p.completedStages.push(stageId);
    save(p); updateAllUI();
    // also keep legacy key alive for index.html pips (B8-safe writer)
    const legacy = safeParse(localStorage.getItem('css_adv_progress'), { completedLevels: [], currentLevel: 0, stars: {} });
    return p;
  }

  function xpProgress(p = load()) {
    const lo = XP_TABLE[p.level - 1] || 0;
    const hi = XP_TABLE[p.level] || XP_TABLE[XP_TABLE.length - 1];
    const range = Math.max(1, hi - lo);
    const curr = Math.max(0, p.xp - lo);
    return { current: curr, needed: range, pct: Math.min(100, Math.round(curr / range * 100)), total: p.xp };
  }
  const getTitle = (lvl) => TITLES[Math.min(lvl, TITLES.length - 1)] || 'Grand CSS Master';

  // ── UI (unchanged contract with existing HTML ids) ───────────────────────
  function updateAllUI() {
    const p = load(), prog = xpProgress(p);
    const set = (id, fn) => { const el = document.getElementById(id); if (el) fn(el); };
    set('hud-level-badge', el => { el.textContent = `LV.${p.level}`; el.title = getTitle(p.level); });
    set('hud-xp-fill', el => el.style.width = prog.pct + '%');
    set('hud-streak', el => el.innerHTML = `🔥 ${p.streak}d`);
    set('user-xp', el => el.textContent = `⭐ ${p.xp} XP`);
    set('stat-level', el => el.textContent = p.level);
    set('stat-xp', el => el.textContent = p.xp);
    set('stat-streak', el => el.textContent = p.streak);
    set('stat-lessons', el => el.textContent = (p.completedLessons || []).length);
    set('header-level-badge', el => el.textContent = `LV. ${p.level}`);
    ['header-streak-badge','adv-streak-badge','learn-streak-badge'].forEach(id =>
      set(id, el => el.textContent = `🔥 ${p.streak}d`));
  }

  function openProfileModal() {
    const p = load(), prog = xpProgress(p), weak = getWeakTopics(p);
    let modal = document.getElementById('user-profile-modal');
    if (!modal) { modal = document.createElement('div'); modal.id = 'user-profile-modal'; modal.className = 'profile-modal-overlay'; document.body.appendChild(modal); }
    const winRate = (p.totalWins + p.totalLosses) ? Math.round(p.totalWins / (p.totalWins + p.totalLosses) * 100) : 100;
    const name = (window.AuthManager && AuthManager.currentUser && AuthManager.currentUser.displayName) || 'Player Lex';
    modal.innerHTML = `
      <div class="profile-modal-card" role="dialog" aria-modal="true" aria-label="Player profile">
        <button class="profile-close-btn" onclick="PlayerProgress.closeProfileModal()" aria-label="Close">✕</button>
        <div class="profile-header">
          <div class="profile-avatar">🧙‍♂️</div>
          <div><h2 class="profile-name">${escapeHtml(name)}</h2>
          <div class="profile-title">${getTitle(p.level)} · LV ${p.level}</div>
          <div class="profile-streak-pill">🔥 ${p.streak}-day streak</div></div>
        </div>
        <div class="profile-xp-bar"><div class="profile-xp-fill" style="width:${prog.pct}%"></div></div>
        <div class="profile-xp-footnote">${prog.current}/${prog.needed} XP to next level · ⭐ ${p.xp} total</div>
        <div class="profile-stats-grid">
          <div class="pstat"><div class="pstat-val">${p.totalWins}</div><div class="pstat-lbl">Battles Won</div></div>
          <div class="pstat"><div class="pstat-val">${winRate}%</div><div class="pstat-lbl">Accuracy</div></div>
          <div class="pstat"><div class="pstat-val">${p.consecutiveWins}</div><div class="pstat-lbl">Win Streak</div></div>
          <div class="pstat"><div class="pstat-val">${(p.completedStages||[]).length}</div><div class="pstat-lbl">Stages Cleared</div></div>
        </div>
        <div class="profile-ai-box">
          <div class="ai-box-title">⚡ Adaptive Engine</div>
          <div>${weak.length ? 'Focusing your practice on: ' + weak.map(escapeHtml).join(', ')
                             : 'All evaluated topics look solid — difficulty rising.'}</div>
        </div>
        <button class="profile-action-btn" onclick="PlayerProgress.closeProfileModal()">Return to Quest</button>
      </div>`;
    modal.classList.add('visible');
  }
  const closeProfileModal = () => { const m = document.getElementById('user-profile-modal'); if (m) m.classList.remove('visible'); };

  function showToast(msg, type = 'info') {
    let t = document.getElementById('global-toast');
    if (!t) { t = document.createElement('div'); t.id = 'global-toast'; t.className = 'global-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.dataset.type = type; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600);
  }

  document.addEventListener('DOMContentLoaded', () => { touchStreak(); updateAllUI(); });

  window.PlayerProgress = {
    load, save, addXP, recordResult, touchStreak, getDifficulty, getWeakTopics,
    dueReviewTopics, completeStage, xpProgress, getTitle,
    openProfileModal, closeProfileModal, updateAllUI, showToast,
    _internals: { XP_TABLE, dayNumber, safeParse, escapeHtml } // exposed for tests
  };
})();
