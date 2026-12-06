/**
 * progress.js — Universal Player Progression & Profile System
 * Tracks Level, EXP, Daily Streaks, Weak/Strong Topics, and Renders Profile Modal
 */

window.PlayerProgress = (() => {
  const KEY = 'css_player_progress';
  const XP_TABLE = [0, 100, 260, 480, 780, 1200, 1800, 2600, 3600, 5000, 7000];
  const LEVEL_TITLES = [
    '',
    'Novice Stylist',
    'CSS Apprentice',
    'Layout Warrior',
    'Selector Knight',
    'Flex Champion',
    'Grid Guardian',
    'Cascade Sage',
    'Specificity Sorcerer',
    'CSS Overlord',
    'Grand CSS Master'
  ];

  function _default() {
    // Check if legacy XP exists
    const legacyXP = parseInt(localStorage.getItem('css_adv_xp') || '0', 10);
    const legacyLessons = JSON.parse(localStorage.getItem('css_learn_progress') || '[]');
    const legacyAdv = JSON.parse(localStorage.getItem('css_adv_progress') || '{"completedLevels":[]}');

    let initialLvl = 1;
    while (initialLvl < XP_TABLE.length - 1 && legacyXP >= XP_TABLE[initialLvl]) {
      initialLvl++;
    }

    return {
      level: initialLvl,
      xp: legacyXP,
      streak: 1,
      lastDate: new Date().toDateString(),
      totalWins: legacyAdv.completedLevels ? legacyAdv.completedLevels.length : 0,
      totalLosses: 0,
      topicWins: {},
      topicLosses: {},
      sessionWins: 0,
      sessionLosses: 0,
      consecutiveWins: 0,
      completedLessons: legacyLessons,
      completedAdventureLevels: legacyAdv.completedLevels || []
    };
  }

  function completeAdventureLevel(levelId, stars = 3) {
    const advKey = 'css_adv_progress';
    let adv;
    try {
      adv = JSON.parse(localStorage.getItem(advKey) || '{"completedLevels":[],"currentLevel":0,"stars":{}}');
    } catch (e) {
      adv = { completedLevels: [], currentLevel: 0, stars: {} };
    }
    if (!Array.isArray(adv.completedLevels)) adv.completedLevels = [];
    if (!adv.stars || typeof adv.stars !== 'object') adv.stars = {};

    if (!adv.completedLevels.includes(levelId)) {
      adv.completedLevels.push(levelId);
    }
    adv.stars[levelId] = Math.max(adv.stars[levelId] || 0, stars);
    if (levelId >= (adv.currentLevel || 0)) {
      adv.currentLevel = Math.min(7, levelId + 1);
    }
    localStorage.setItem(advKey, JSON.stringify(adv));

    const p = load();
    if (!Array.isArray(p.completedAdventureLevels)) p.completedAdventureLevels = [];
    if (!p.completedAdventureLevels.includes(levelId)) {
      p.completedAdventureLevels.push(levelId);
    }
    save(p);
    updateAllUI();
    return adv;
  }

  function load() {
    try {
      const data = localStorage.getItem(KEY);
      if (!data) {
        const d = _default();
        save(d);
        return d;
      }
      return Object.assign(_default(), JSON.parse(data));
    } catch (e) {
      return _default();
    }
  }

  function save(p) {
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
      localStorage.setItem('css_adv_xp', String(p.xp));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  }

  function addXP(amount, topic) {
    const p = load();
    const streakBonus = Math.min(p.streak || 1, 7) * 5; // Up to +35 bonus XP for streak!
    const total = amount + streakBonus;
    p.xp += total;

    let didLevelUp = false;
    while (p.level < XP_TABLE.length - 1 && p.xp >= XP_TABLE[p.level]) {
      p.level++;
      didLevelUp = true;
    }

    if (topic) {
      p.topicWins[topic] = (p.topicWins[topic] || 0) + 1;
    }

    save(p);
    updateAllUI();
    return { p, total, didLevelUp, streakBonus };
  }

  function recordResult(topic, won) {
    const p = load();
    if (won) {
      p.totalWins++;
      p.sessionWins++;
      p.consecutiveWins++;
      if (topic) p.topicWins[topic] = (p.topicWins[topic] || 0) + 1;
    } else {
      p.totalLosses++;
      p.sessionLosses++;
      p.consecutiveWins = 0;
      if (topic) p.topicLosses[topic] = (p.topicLosses[topic] || 0) + 1;
    }
    save(p);
    updateAllUI();
  }

  function updateStreak() {
    const p = load();
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    if (p.lastDate === today) {
      return p;
    }

    if (p.lastDate === yesterday) {
      p.streak = (p.streak || 1) + 1;
    } else if (!p.lastDate) {
      p.streak = 1;
    } else {
      // missed a day
      p.streak = 1;
    }

    p.lastDate = today;
    save(p);
    updateAllUI();
    return p;
  }

  function getWeakTopics() {
    const p = load();
    return Object.keys(p.topicLosses || {}).filter(t => {
      const losses = p.topicLosses[t] || 0;
      const wins = p.topicWins[t] || 0;
      return losses > wins;
    });
  }

  function getDifficulty(topic) {
    const p = load();
    const isWeak = getWeakTopics().includes(topic);
    // Dynamic difficulty scaled to level
    let diff = 1;
    if (p.level === 1) diff = 1;
    else if (p.level >= 2 && p.level <= 3) diff = 2;
    else if (p.level >= 4 && p.level <= 5) diff = 3;
    else if (p.level >= 6 && p.level <= 8) diff = 4;
    else diff = 5;

    // If struggling with this topic, ease difficulty by 1 tier to build confidence
    if (isWeak && diff > 1) {
      diff -= 1;
    }
    return diff;
  }

  function xpProgress() {
    const p = load();
    const lo = XP_TABLE[p.level - 1] || 0;
    const hi = XP_TABLE[p.level] || XP_TABLE[XP_TABLE.length - 1];
    const range = hi - lo;
    const curr = Math.max(0, p.xp - lo);
    const pct = Math.min(100, Math.max(0, Math.round((curr / range) * 100)));
    return { current: curr, needed: range, pct, total: p.xp, nextAt: hi };
  }

  function getTitle(level) {
    return LEVEL_TITLES[Math.min(level, LEVEL_TITLES.length - 1)] || 'Grand CSS Master';
  }

  // ── Profile Modal Injection & Rendering ──────────────────────────
  function openProfileModal() {
    const p = load();
    const prog = xpProgress();
    const weak = getWeakTopics();
    const title = getTitle(p.level);

    let modal = document.getElementById('user-profile-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'user-profile-modal';
      modal.className = 'profile-modal-overlay';
      document.body.appendChild(modal);
    }

    const winRate = (p.totalWins + p.totalLosses > 0)
      ? Math.round((p.totalWins / (p.totalWins + p.totalLosses)) * 100)
      : 100;

    const diffLevel = getDifficulty('CSS General');
    const diffNames = ['Novice (Level 1)', 'Easy (Level 2-3)', 'Intermediate (Level 4-5)', 'Challenging (Level 6-8)', 'Master (Level 9+)'];
    const totalLessonsCount = (window.W3_LESSONS && window.W3_LESSONS.length) || 97;
    const playerName = (window.AuthManager && AuthManager.currentUser && AuthManager.currentUser.displayName)
      ? AuthManager.currentUser.displayName
      : 'Player Lex';

    modal.innerHTML = `
      <div class="profile-modal-card">
        <button class="profile-close-btn" onclick="PlayerProgress.closeProfileModal()" aria-label="Close Profile">✕</button>
        
        <div class="profile-header">
          <div class="profile-avatar-wrap">
            <div class="profile-avatar">🧙‍♂️</div>
            <div class="profile-level-badge">LV ${p.level}</div>
          </div>
          <div class="profile-meta">
            <h2 class="profile-name">${playerName.replace(/</g, '&lt;')}</h2>
            <div class="profile-title">${title}</div>
            <div class="profile-streak-pill">
              🔥 <strong>${p.streak} Day Streak</strong> — Keep styling daily!
            </div>
          </div>
        </div>

        <!-- EXP Progression Bar -->
        <div class="profile-xp-section">
          <div class="profile-xp-labels">
            <span>Level ${p.level} Progress</span>
            <span><strong>${prog.current}</strong> / ${prog.needed} XP (${prog.pct}%)</span>
          </div>
          <div class="profile-xp-bar">
            <div class="profile-xp-fill" style="width: ${prog.pct}%"></div>
          </div>
          <div class="profile-xp-footnote">Total Lifetime Experience: ⭐ ${p.xp} EXP</div>
        </div>

        <!-- Quick Stats Grid -->
        <div class="profile-stats-grid">
          <div class="pstat-item">
            <div class="pstat-val">${p.totalWins}</div>
            <div class="pstat-lbl">Battles Won</div>
          </div>
          <div class="pstat-item">
            <div class="pstat-val">${winRate}%</div>
            <div class="pstat-lbl">Accuracy Rate</div>
          </div>
          <div class="pstat-item">
            <div class="pstat-val">${p.consecutiveWins}</div>
            <div class="pstat-lbl">Win Streak</div>
          </div>
          <div class="pstat-item">
            <div class="pstat-val">${(p.completedLessons || []).length}/${totalLessonsCount}</div>
            <div class="pstat-lbl">Lessons Passed</div>
          </div>
        </div>

        <!-- Adaptive Difficulty Status -->
        <div class="profile-ai-box">
          <div class="ai-box-title">⚡ Adaptive Difficulty Engine</div>
          <div class="ai-box-content">
            <div class="ai-stat-row">
              <span class="ai-key">Current Problem Tier:</span>
              <span class="ai-val highlight">${diffNames[diffLevel - 1] || 'Dynamic'}</span>
            </div>
            <div class="ai-stat-row">
              <span class="ai-key">Learning Diagnosis:</span>
              <span class="ai-val">${weak.length > 0 ? 'Practicing: ' + weak.join(', ') : 'All evaluated topics solid! Ready for higher difficulty.'}</span>
            </div>
            <p class="ai-desc">
              Evaluates your battle wins, accuracy, and EXP to calibrate CSS challenges to your current skill tier.
            </p>
          </div>
        </div>

        <button class="profile-action-btn" onclick="PlayerProgress.closeProfileModal()">Return to Quest</button>
      </div>
    `;

    modal.classList.add('visible');
  }

  function closeProfileModal() {
    const modal = document.getElementById('user-profile-modal');
    if (modal) modal.classList.remove('visible');
  }

  function updateAllUI() {
    const p = load();
    const prog = xpProgress();

    // Game HUD elements
    const levelBadge = document.getElementById('hud-level-badge');
    if (levelBadge) {
      levelBadge.textContent = `LV.${p.level}`;
      levelBadge.title = `${getTitle(p.level)} (Click to view Profile)`;
    }

    const xpFill = document.getElementById('hud-xp-fill');
    if (xpFill) {
      xpFill.style.width = prog.pct + '%';
    }

    const streakEl = document.getElementById('hud-streak');
    if (streakEl) {
      streakEl.innerHTML = `🔥 ${p.streak}d`;
      streakEl.title = `${p.streak} Day Learning Streak`;
    }

    // Landing page elements
    const userXp = document.getElementById('user-xp');
    if (userXp) userXp.textContent = `⭐ ${p.xp} XP`;

    const statLevel = document.getElementById('stat-level');
    if (statLevel) statLevel.textContent = p.level;

    const statXp = document.getElementById('stat-xp');
    if (statXp) statXp.textContent = p.xp;

    const statStreak = document.getElementById('stat-streak');
    if (statStreak) statStreak.textContent = p.streak;

    const statLessons = document.getElementById('stat-lessons');
    if (statLessons) statLessons.textContent = (p.completedLessons || []).length;

    // Header badges across index, adventure, and learn pages
    const headerLevel = document.getElementById('header-level-badge');
    if (headerLevel) headerLevel.textContent = `LV. ${p.level}`;

    ['header-streak-badge', 'adv-streak-badge', 'learn-streak-badge'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = `🔥 ${p.streak}d`;
    });
  }

  function showToast(msg, type = 'info') {
    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:100000;max-width:360px;padding:12px 18px;border-radius:10px;font-family:"Nunito",sans-serif;font-size:0.84rem;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,0.6);transition:opacity 0.25s ease,transform 0.25s ease;opacity:0;transform:translateY(10px);pointer-events:none;';
      document.body.appendChild(toast);
    }
    const palette = {
      success: { bg: '#132a1d', border: '#2ecc71', color: '#a7f3d0' },
      error:   { bg: '#2c1215', border: '#e74c3c', color: '#fecaca' },
      info:    { bg: '#1b1626', border: '#d4af37', color: '#f5d77f' }
    }[type] || { bg: '#1b1626', border: '#d4af37', color: '#f5d77f' };
    toast.style.background = palette.bg;
    toast.style.border = `1.5px solid ${palette.border}`;
    toast.style.color = palette.color;
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
    }, 3200);
  }

  // Ensure modal styling is loaded
  function injectStyles() {
    if (document.getElementById('profile-styles')) return;
    const style = document.createElement('style');
    style.id = 'profile-styles';
    style.textContent = `
      .profile-modal-overlay {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: rgba(8, 6, 12, 0.85);
        backdrop-filter: blur(8px);
        align-items: center;
        justify-content: center;
        padding: 20px;
        animation: profFadeIn 0.25s ease;
      }
      .profile-modal-overlay.visible {
        display: flex;
      }
      @keyframes profFadeIn {
        from { opacity: 0; transform: scale(0.96); }
        to { opacity: 1; transform: scale(1); }
      }
      .profile-modal-card {
        background: linear-gradient(180deg, #18121f 0%, #0d0a14 100%);
        border: 2px solid #d4af37;
        box-shadow: 0 0 40px rgba(212, 175, 55, 0.35), 0 20px 50px rgba(0, 0, 0, 0.9);
        border-radius: 16px;
        max-width: 520px;
        width: 100%;
        padding: 28px;
        color: #e8dfc8;
        font-family: 'Cinzel', serif;
        position: relative;
        max-height: 90vh;
        overflow-y: auto;
      }
      .profile-close-btn {
        position: absolute;
        top: 14px;
        right: 16px;
        background: none;
        border: none;
        color: #9e8c6f;
        font-size: 1.3rem;
        cursor: pointer;
        transition: color 0.2s;
      }
      .profile-close-btn:hover { color: #ffe082; }
      .profile-header {
        display: flex;
        align-items: center;
        gap: 18px;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid rgba(212, 175, 55, 0.25);
      }
      .profile-avatar-wrap {
        position: relative;
      }
      .profile-avatar {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background: radial-gradient(circle, #3d2314 0%, #1a0e08 100%);
        border: 3px solid #d4af37;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2.2rem;
        box-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
      }
      .profile-level-badge {
        position: absolute;
        bottom: -6px;
        right: -6px;
        background: linear-gradient(135deg, #d4af37, #8a6d1c);
        color: #0d0a14;
        font-weight: 900;
        font-size: 0.65rem;
        padding: 3px 7px;
        border-radius: 10px;
        border: 1.5px solid #fff;
      }
      .profile-name {
        font-size: 1.35rem;
        color: #ffe082;
        margin: 0 0 4px 0;
        letter-spacing: 1.5px;
      }
      .profile-title {
        font-size: 0.8rem;
        color: #c8963a;
        margin-bottom: 8px;
        letter-spacing: 1px;
      }
      .profile-streak-pill {
        display: inline-block;
        background: rgba(231, 76, 60, 0.15);
        border: 1px solid rgba(231, 76, 60, 0.4);
        color: #ff7675;
        font-size: 0.7rem;
        padding: 4px 10px;
        border-radius: 12px;
      }
      .profile-xp-section {
        background: rgba(0, 0, 0, 0.45);
        border: 1px solid rgba(212, 175, 55, 0.2);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 18px;
      }
      .profile-xp-labels {
        display: flex;
        justify-content: space-between;
        font-size: 0.72rem;
        color: #ffe082;
        margin-bottom: 8px;
      }
      .profile-xp-bar {
        height: 10px;
        background: #231b2c;
        border-radius: 6px;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .profile-xp-fill {
        height: 100%;
        background: linear-gradient(90deg, #d4af37, #f39c12, #2ecc71);
        border-radius: 6px;
        transition: width 0.4s ease;
      }
      .profile-xp-footnote {
        font-size: 0.65rem;
        color: #9e8c6f;
        margin-top: 8px;
        text-align: right;
      }
      .profile-stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
        margin-bottom: 18px;
      }
      .pstat-item {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 8px;
        padding: 10px 6px;
        text-align: center;
      }
      .pstat-val {
        font-size: 1.25rem;
        font-weight: 900;
        color: #ffe082;
      }
      .pstat-lbl {
        font-size: 0.58rem;
        color: #9e8c6f;
        margin-top: 2px;
        letter-spacing: 0.5px;
      }
      .profile-ai-box {
        background: rgba(26, 58, 122, 0.2);
        border: 1.5px solid rgba(52, 152, 219, 0.45);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 20px;
      }
      .ai-box-title {
        font-size: 0.72rem;
        color: #74b9ff;
        font-weight: 700;
        letter-spacing: 1px;
        margin-bottom: 10px;
      }
      .ai-stat-row {
        display: flex;
        justify-content: space-between;
        font-size: 0.72rem;
        margin-bottom: 6px;
      }
      .ai-key { color: #b2bec3; }
      .ai-val { color: #dfe6e9; font-weight: 700; }
      .ai-val.highlight { color: #55efc4; }
      .ai-desc {
        font-size: 0.65rem;
        color: #81ecec;
        line-height: 1.45;
        margin: 8px 0 0 0;
        font-family: sans-serif;
      }
      .profile-action-btn {
        width: 100%;
        background: linear-gradient(135deg, #d4af37 0%, #8a6d1c 100%);
        color: #0d0a14;
        font-family: 'Cinzel', serif;
        font-weight: 900;
        letter-spacing: 1.5px;
        padding: 12px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: transform 0.15s, filter 0.15s;
      }
      .profile-action-btn:hover {
        transform: translateY(-2px);
        filter: brightness(1.15);
      }
    `;
    document.head.appendChild(style);
  }

  // Auto-init on script load
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        injectStyles();
        updateStreak();
        updateAllUI();
      });
    } else {
      injectStyles();
      updateStreak();
      updateAllUI();
    }
  }

  return {
    load,
    save,
    addXP,
    recordResult,
    completeAdventureLevel,
    updateStreak,
    getWeakTopics,
    getDifficulty,
    xpProgress,
    getTitle,
    openProfileModal,
    closeProfileModal,
    updateAllUI,
    showToast,
    XP_TABLE,
    LEVEL_TITLES
  };
})();
