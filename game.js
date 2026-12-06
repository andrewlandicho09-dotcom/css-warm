/**
 * CSS Adventures: The Style Quest (Expansion Phase 2)
 * Player Progression System, Adaptive AI Difficulty, Profile Panel
 */

// Use Universal PlayerProgress from progress.js
const PlayerProgress = window.PlayerProgress;

(function () {
  'use strict';

  // Procedural Web Audio Synthesizer (Native Web Audio API)
  const SoundEngine = {
    ctx: null,
    enabled: true,
    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },
    toggle() {
      this.enabled = !this.enabled;
      return this.enabled;
    },
    playChip() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.05);
      } catch (e) {}
    },
    playAttack() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(260, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(700, this.ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.18);
      } catch (e) {}
    },
    playLaser() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(880, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, this.ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.35);
      } catch (e) {}
    },
    playCrit() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const boomOsc = this.ctx.createOscillator();
        const boomGain = this.ctx.createGain();
        boomOsc.type = 'sawtooth';
        boomOsc.frequency.setValueAtTime(160, now);
        boomOsc.frequency.exponentialRampToValueAtTime(35, now + 0.35);
        boomGain.gain.setValueAtTime(0.32, now);
        boomGain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);
        boomOsc.connect(boomGain);
        boomGain.connect(this.ctx.destination);
        boomOsc.start(now);
        boomOsc.stop(now + 0.38);

        const chimeOsc = this.ctx.createOscillator();
        const chimeGain = this.ctx.createGain();
        chimeOsc.type = 'triangle';
        chimeOsc.frequency.setValueAtTime(987.77, now + 0.04);
        chimeOsc.frequency.setValueAtTime(1318.51, now + 0.12);
        chimeGain.gain.setValueAtTime(0.22, now);
        chimeGain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        chimeOsc.connect(chimeGain);
        chimeGain.connect(this.ctx.destination);
        chimeOsc.start(now);
        chimeOsc.stop(now + 0.35);
      } catch (e) {}
    },
    playEnemyDamage() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(130, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(45, this.ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.22, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.2);
      } catch (e) {}
    },
    playVictory() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          const startTime = this.ctx.currentTime + i * 0.12;
          gain.gain.setValueAtTime(0.2, startTime);
          gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.35);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.35);
        });
      } catch (e) {}
    }
  };

  // 7 Enemies Roster
  const ENEMY_ROSTER = [
    {
      id: "box-beast",
      name: "Box Model Beast",
      topic: "CSS Box Model and Flexbox",
      sprite: "assets/enimies/3d3fea87-af77-45b0-9488-32adaa22e8f7.png",
      heartsColor: "💜",
      maxHp: 4,
      bg: "assets/background/f9cf59e3-aad4-4ed9-9372-81420baab176.png",
      speechIntro: "Your layout will collapse!",
      speechHit: "GAAAH! Perfect specificity!",
      speechOuch: "Ouch! That style hurts!",
      challenges: [
        {
          task: "Center the magical ruby horizontally and vertically using Flexbox!",
          hint: "Set 'display: flex', then 'justify-content: center' and 'align-items: center'.",
          targetStyleText: "display: flex; justify-content: center; align-items: center;",
          targetRules: { "display": ["flex"], "justify-content": ["center"], "align-items": ["center"] },
          chips: ["display: flex;", "justify-content: center;", "align-items: center;", "flex-direction: column;"]
        },
        {
          task: "Forge a circular shield with a golden border and ruby background!",
          hint: "Use 'border-radius: 50%', 'border: 3px solid gold', and 'background-color: #5c1414'.",
          targetStyleText: "border-radius: 50%; border: 3px solid gold; background-color: #5c1414; display: flex; justify-content: center; align-items: center;",
          targetRules: { "border-radius": ["50%"], "border": ["3px solid gold", "3px solid #ffd700"], "background-color": ["#5c1414"] },
          chips: ["border-radius: 50%;", "border: 3px solid gold;", "background-color: #5c1414;", "box-shadow: 0 0 10px red;"]
        }
      ]
    },
    {
      id: "flex-fiend",
      name: "Flexbox Fiend",
      topic: "CSS Flexbox alignment and direction",
      sprite: "assets/enimies/5c26c4a8-58b4-423d-8e37-92ce1ad1f296.png",
      heartsColor: "💛",
      maxHp: 4,
      bg: "assets/background/f9cf59e3-aad4-4ed9-9372-81420baab176.png",
      speechIntro: "Can you align under pressure?",
      speechHit: "Ack! Your alignment is impeccable!",
      speechOuch: "My flex lines are breaking!",
      challenges: [
        {
          task: "Distribute all 3 magical orbs evenly with maximum space between them!",
          hint: "Use 'display: flex', 'justify-content: space-between', and 'align-items: center'.",
          targetStyleText: "display: flex; justify-content: space-between; align-items: center; padding: 0 10px;",
          targetRules: { "display": ["flex"], "justify-content": ["space-between"], "align-items": ["center"] },
          chips: ["display: flex;", "justify-content: space-between;", "align-items: center;", "flex-direction: row;"]
        },
        {
          task: "Stack the 3 orbs vertically in a column and align them to the bottom right!",
          hint: "Use 'flex-direction: column', 'justify-content: flex-end', and 'align-items: flex-end'.",
          targetStyleText: "display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-end;",
          targetRules: { "display": ["flex"], "flex-direction": ["column"], "justify-content": ["flex-end"], "align-items": ["flex-end"] },
          chips: ["display: flex;", "flex-direction: column;", "justify-content: flex-end;", "align-items: flex-end;"]
        }
      ]
    },
    {
      id: "shadow-syntactician",
      name: "Shadow Syntactician",
      topic: "CSS filters, shadows and border-radius",
      sprite: "assets/enimies/masked_character.png",
      heartsColor: "🖤",
      maxHp: 5,
      bg: "assets/background/f9cf59e3-aad4-4ed9-9372-81420baab176.png",
      speechIntro: "Darkness conceals my hidden selectors!",
      speechHit: "Cursed luminescence!",
      speechOuch: "My shadows falter!",
      challenges: [
        {
          task: "Illuminate the dark gem with an ethereal cyan drop-shadow and circular border!",
          hint: "Apply 'filter: drop-shadow(0 0 15px cyan)' and 'border-radius: 50%'.",
          targetStyleText: "filter: drop-shadow(0 0 15px cyan); border-radius: 50%; display: flex; justify-content: center; align-items: center;",
          targetRules: { "filter": ["drop-shadow(0 0 15px cyan)", "drop-shadow(0px 0px 15px cyan)"], "border-radius": ["50%"] },
          chips: ["filter: drop-shadow(0 0 15px cyan);", "border-radius: 50%;", "display: flex;", "align-items: center;"]
        }
      ]
    },
    {
      id: "grid-ghoul",
      name: "The Grid Ghoul",
      topic: "CSS Grid and gap spacing",
      sprite: "assets/enimies/e9522c2c-ef65-4a57-a0e4-3771acd09005.png",
      heartsColor: "💚",
      maxHp: 5,
      bg: "assets/background/cc2958a1-794a-4f2a-bc28-e62411e645c5.png",
      speechIntro: "Dare you enter my two-dimensional maze?",
      speechHit: "My grid tracks are fractured!",
      speechOuch: "Shattered rows!",
      challenges: [
        {
          task: "Distribute orbs with gap spacing and centered alignments!",
          hint: "Use 'display: flex', 'gap: 16px', and 'justify-content: center'.",
          targetStyleText: "display: flex; gap: 16px; justify-content: center; align-items: center;",
          targetRules: { "display": ["flex"], "gap": ["16px", "1rem"], "justify-content": ["center"] },
          chips: ["display: flex;", "gap: 16px;", "justify-content: center;", "align-items: center;"]
        }
      ]
    },
    {
      id: "sorcerer",
      name: "The Specificity Sorcerer",
      topic: "CSS transforms and specificity",
      sprite: "assets/enimies/boss.png",
      heartsColor: "🧡",
      maxHp: 6,
      bg: "assets/background/cc2958a1-794a-4f2a-bc28-e62411e645c5.png",
      speechIntro: "!important is child's play to me!",
      speechHit: "My spell rules have been overridden!",
      speechOuch: "A true cascade counter!",
      challenges: [
        {
          task: "Magnify and tilt the talisman by 45 degrees to deflect the sorcerer!",
          hint: "Use 'transform: rotate(45deg) scale(1.2)' and center it with flexbox.",
          targetStyleText: "transform: rotate(45deg) scale(1.2); display: flex; justify-content: center; align-items: center;",
          targetRules: { "transform": ["rotate(45deg) scale(1.2)", "scale(1.2) rotate(45deg)"], "display": ["flex"] },
          chips: ["transform: rotate(45deg) scale(1.2);", "display: flex;", "justify-content: center;", "align-items: center;"]
        }
      ]
    },
    {
      id: "cascade-titan",
      name: "The Cascade Titan",
      topic: "CSS cascade, transforms and box-shadow",
      sprite: "assets/enimies/8f580690-2803-4b53-b4e5-3fd4b47ef8ed.png",
      heartsColor: "❤️",
      maxHp: 6,
      bg: "assets/background/cc2958a1-794a-4f2a-bc28-e62411e645c5.png",
      speechIntro: "All styles bow before my specificity!",
      speechHit: "IMPOSSIBLE! My cascade is shattered!",
      speechOuch: "A master of transforms...",
      challenges: [
        {
          task: "Scale the talisman by 1.3x and apply an amber glow to overcome the Titan!",
          hint: "Use 'transform: scale(1.3)' and 'box-shadow: 0 0 20px gold'.",
          targetStyleText: "transform: scale(1.3); box-shadow: 0 0 20px gold; border-radius: 50%; display: flex; justify-content: center; align-items: center;",
          targetRules: { "transform": ["scale(1.3)"], "border-radius": ["50%"], "display": ["flex"] },
          chips: ["transform: scale(1.3);", "box-shadow: 0 0 20px gold;", "border-radius: 50%;", "display: flex;"]
        }
      ]
    },
    {
      id: "big-boss",
      name: "The Grand CSS Overlord",
      topic: "Advanced CSS: flexbox, transforms, border-radius combined",
      sprite: "assets/enimies/big boss.png",
      heartsColor: "💖",
      maxHp: 7,
      bg: "assets/background/cc2958a1-794a-4f2a-bc28-e62411e645c5.png",
      speechIntro: "I am the root document! Nothing escapes my cascading dominion!",
      speechHit: "THE WHOLE STYLESHEET COLLAPSES!",
      speechOuch: "Your specificity is astronomical!",
      challenges: [
        {
          task: "Execute the ultimate triumvirate: Flex centering, 50% border radius, and scale transform!",
          hint: "Combine 'display: flex; justify-content: center; align-items: center; border-radius: 50%; transform: scale(1.3);'",
          targetStyleText: "display: flex; justify-content: center; align-items: center; border-radius: 50%; transform: scale(1.3);",
          targetRules: { "display": ["flex"], "justify-content": ["center"], "border-radius": ["50%"], "transform": ["scale(1.3)"] },
          chips: ["display: flex;", "justify-content: center;", "border-radius: 50%;", "transform: scale(1.3);"]
        }
      ]
    },
    {
      id: "typography-tyrant",
      name: "The Typography Tyrant",
      topic: "CSS Text Styling & Typography",
      sprite: "assets/enimies/5c26c4a8-58b4-423d-8e37-92ce1ad1f296.png",
      heartsColor: "💎",
      maxHp: 6,
      bg: "assets/background/cc2958a1-794a-4f2a-bc28-e62411e645c5.png",
      speechIntro: "My serif decrees are absolute! None shall restyle my text!",
      speechHit: "GAAAH! Such crisp letter-spacing and alignment!",
      speechOuch: "My hierarchy is crumbling!",
      challenges: [
        {
          task: "Center the text, make it gold, and set bold 700 weight with uppercase!",
          hint: "Use 'text-align: center;', 'color: gold;', 'font-weight: 700;', and 'text-transform: uppercase;'.",
          targetStyleText: "display: flex; justify-content: center; align-items: center; text-align: center; color: gold; font-weight: 700; text-transform: uppercase;",
          targetRules: { "text-align": ["center"], "color": ["gold", "#ffd700"], "font-weight": ["700", "bold"], "text-transform": ["uppercase"] },
          chips: ["text-align: center;", "color: gold;", "font-weight: 700;", "text-transform: uppercase;"]
        }
      ]
    }
  ];

  // Game State
  const state = {
    gameMode: "story", // "story", "impossible", "blitz", "endless"
    stageIndex: 0,
    challengeIndex: 0,
    blitzSecondsLeft: 60,
    blitzTimerId: null,
    player: {
      name: "LEX",
      maxHp: 5,
      currentHp: 5,
      score: 1250,
      shields: 1
    },
    enemy: {
      name: ENEMY_ROSTER[0].name,
      maxHp: ENEMY_ROSTER[0].maxHp,
      currentHp: ENEMY_ROSTER[0].maxHp,
      heartsColor: ENEMY_ROSTER[0].heartsColor
    },
    lastEval: {
      matchedCount: 0,
      totalRules: 0,
      scorePct: 0,
      damage: 0,
      isCrit: false
    },
    activeChallenge: null,
    shieldUsedThisStage: false
  };

  // DOM Elements Cache
  const el = {
    container: document.getElementById('game-container'),
    playerHearts: document.getElementById('player-hearts'),
    enemyHearts: document.getElementById('enemy-hearts'),
    enemyName: document.getElementById('enemy-name'),
    enemyImg: document.getElementById('enemy-img'),
    arenaBackground: document.getElementById('arena-background'),
    playerSpeech: document.getElementById('player-speech'),
    enemySpeech: document.getElementById('enemy-speech'),
    playerSprite: document.querySelector('.player-sprite'),
    enemySprite: document.querySelector('.enemy-sprite'),
    combatFx: document.getElementById('combat-fx'),
    questInstruction: document.getElementById('quest-instruction'),
    targetBox: document.querySelector('.target-box'),
    playerSandbox: document.getElementById('player-sandbox-element'),
    cssInput: document.getElementById('css-input'),
    syntaxStatus: document.getElementById('syntax-status'),
    powerBadge: document.getElementById('power-badge'),
    quickChips: document.getElementById('quick-chips'),
    impossibleNotice: document.getElementById('impossible-notice'),
    btnAttack: document.getElementById('btn-attack'),
    btnMenu: document.getElementById('btn-menu'),
    btnSound: document.getElementById('btn-sound'),
    btnModeToggle: document.getElementById('btn-mode-toggle'),
    playerScore: document.getElementById('player-score'),
    stageNodes: document.querySelectorAll('.stage-node'),
    timeAttackTimer: document.getElementById('time-attack-timer'),
    // Modals
    loadingScreen: document.getElementById('loading-screen'),
    loadingBarFill: document.getElementById('loading-bar-fill'),
    loadingStatusText: document.getElementById('loading-status-text'),
    btnEnterGame: document.getElementById('btn-enter-game'),
    modeModal: document.getElementById('mode-modal'),
    modeCloseBtn: document.getElementById('mode-close-btn'),
    gameModal: document.getElementById('game-modal'),
    modalCard: document.querySelector('.modal-card'),
    modalRibbon: document.getElementById('modal-ribbon'),
    modalTitle: document.getElementById('modal-title'),
    modalDesc: document.getElementById('modal-desc'),
    modalReward: document.getElementById('modal-reward'),
    modalBtn: document.getElementById('modal-btn'),
    codexModal: document.getElementById('codex-modal'),
    codexTabs: document.querySelectorAll('.codex-tab'),
    codexBody: document.getElementById('codex-body'),
    codexCloseBtn: document.getElementById('codex-close-btn')
  };

  function getCurrentEnemy() {
    return ENEMY_ROSTER[state.stageIndex % ENEMY_ROSTER.length];
  }

  // ── Adaptive Challenge Generator (Secure Local Engine + Optional Proxy) ──
  // Never store API keys in client-side JS. Set window.CSS_ADV_AI_ENDPOINT to use a backend proxy.
  function deriveTargetRules(styleText) {
    const rules = {};
    (styleText || '').split(';').forEach(decl => {
      const idx = decl.indexOf(':');
      if (idx === -1) return;
      const prop = cleanVal(decl.slice(0, idx));
      const val = cleanVal(decl.slice(idx + 1));
      if (prop && val) rules[prop] = [val];
    });
    return rules;
  }

  const ADAPTIVE_BANK = {
    1: [
      { task: 'Give the container a fiery crimson background!', hint: 'Use background-color: #e74c3c;', targetStyleText: 'background-color: #e74c3c; display: flex; justify-content: center; align-items: center;', chips: ['background-color: #e74c3c;', 'background-color: #3498db;', 'display: flex;', 'align-items: center;'] },
      { task: 'Tint the arena with a royal sapphire background!', hint: 'Use background-color: #2980b9;', targetStyleText: 'background-color: #2980b9; display: flex; justify-content: center; align-items: center;', chips: ['background-color: #2980b9;', 'color: white;', 'display: flex;', 'justify-content: center;'] }
    ],
    2: [
      { task: 'Forge a golden border with rounded corners!', hint: 'Use border: 3px solid gold; and border-radius: 12px;', targetStyleText: 'border: 3px solid gold; border-radius: 12px; display: flex; justify-content: center; align-items: center;', chips: ['border: 3px solid gold;', 'border-radius: 12px;', 'display: flex;', 'justify-content: center;'] },
      { task: 'Add generous padding and an emerald border!', hint: 'Use padding: 16px; and border: 2px solid #2ecc71;', targetStyleText: 'padding: 16px; border: 2px solid #2ecc71; display: flex; justify-content: center; align-items: center;', chips: ['padding: 16px;', 'border: 2px solid #2ecc71;', 'display: flex;', 'align-items: center;'] }
    ],
    3: [
      { task: 'Center the gem with flexbox mastery!', hint: 'display: flex; justify-content: center; align-items: center;', targetStyleText: 'display: flex; justify-content: center; align-items: center; gap: 10px;', chips: ['display: flex;', 'justify-content: center;', 'align-items: center;', 'gap: 10px;'] },
      { task: 'Align the gem to the right end of the flex container!', hint: 'Use display: flex; justify-content: flex-end; align-items: center;', targetStyleText: 'display: flex; justify-content: flex-end; align-items: center;', chips: ['display: flex;', 'justify-content: flex-end;', 'align-items: center;', 'flex-direction: row;'] }
    ],
    4: [
      { task: 'Stack in a column and add a teal glow shield!', hint: 'flex-direction: column; box-shadow: 0 0 20px teal;', targetStyleText: 'display: flex; flex-direction: column; justify-content: center; align-items: center; box-shadow: 0 0 20px teal; border-radius: 8px;', chips: ['display: flex;', 'flex-direction: column;', 'box-shadow: 0 0 20px teal;', 'border-radius: 8px;'] },
      { task: 'Craft a circular badge with a glowing gold shadow!', hint: 'border-radius: 50%; box-shadow: 0 0 20px gold;', targetStyleText: 'display: flex; justify-content: center; align-items: center; border-radius: 50%; box-shadow: 0 0 20px gold;', chips: ['display: flex;', 'border-radius: 50%;', 'box-shadow: 0 0 20px gold;', 'justify-content: center;'] }
    ],
    5: [
      { task: 'Rotate and scale the talisman for the final blow!', hint: 'transform: rotate(15deg) scale(1.2); box-shadow: 0 0 30px gold;', targetStyleText: 'display: flex; justify-content: center; align-items: center; transform: rotate(15deg) scale(1.2); box-shadow: 0 0 30px gold; border-radius: 50%;', chips: ['transform: rotate(15deg) scale(1.2);', 'box-shadow: 0 0 30px gold;', 'border-radius: 50%;', 'display: flex;'] }
    ]
  };

  async function generateAIChallenge(topic) {
    const p = PlayerProgress.load();
    const difficulty = PlayerProgress.getDifficulty(topic);
    const tier = Math.min(Math.max(difficulty, 1), 5);
    const pool = ADAPTIVE_BANK[tier] || ADAPTIVE_BANK[3];
    const pick = pool[Math.floor(Math.random() * pool.length)];

    if (window.CSS_ADV_AI_ENDPOINT) {
      try {
        const res = await fetch(window.CSS_ADV_AI_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, level: p.level, difficulty: tier })
        });
        if (res.ok) {
          const challenge = await res.json();
          if (challenge && challenge.task && challenge.targetStyleText && challenge.chips) {
            if (!challenge.targetRules) challenge.targetRules = deriveTargetRules(challenge.targetStyleText);
            return challenge;
          }
        }
      } catch (err) {
        console.warn('[Adaptive] Proxy unavailable, using local bank:', err.message);
      }
    }

    return {
      ...pick,
      targetRules: pick.targetRules || deriveTargetRules(pick.targetStyleText)
    };
  }

  function getCurrentChallenge() {
    if (state.activeChallenge) return state.activeChallenge;
    const enemy = getCurrentEnemy();
    const predefined = enemy.challenges;
    const ch = predefined[Math.min(state.challengeIndex, predefined.length - 1)];
    if (!ch.targetRules) ch.targetRules = deriveTargetRules(ch.targetStyleText);
    return ch;
  }

  // ── HUD: Level + XP bar + Streak ────────────────────────────────────────
  function renderHUD() {
    const p = PlayerProgress.load();
    const prog = PlayerProgress.xpProgress();
    // Update level badge
    const badge = document.getElementById('hud-level-badge');
    if (badge) {
      badge.textContent = `LV.${p.level}`;
      badge.title = PlayerProgress.getTitle(p.level) + ` | ${prog.current}/${prog.needed} XP`;
    }
    // XP bar
    const xpBar = document.getElementById('hud-xp-fill');
    if (xpBar) xpBar.style.width = prog.pct + '%';
    // Streak
    const streakEl = document.getElementById('hud-streak');
    if (streakEl) streakEl.textContent = p.streak > 0 ? `🔥${p.streak}` : '';
  }

  function showXPToast(msg) {
    let toast = document.getElementById('xp-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'xp-toast';
      toast.style.cssText = 'position:fixed;bottom:80px;right:24px;z-index:9999;background:rgba(212,175,55,0.9);color:#000;font-family:Cinzel,serif;font-size:0.8rem;font-weight:700;padding:8px 18px;border-radius:20px;pointer-events:none;transition:opacity 0.4s;opacity:0;';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2000);
  }

  function showLevelUpBanner(newLevel) {
    const banner = document.createElement('div');
    banner.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,0.75);backdrop-filter:blur(6px);animation:fadeIn .3s ease;pointer-events:none;';
    banner.innerHTML = `
      <div style="text-align:center;animation:popIn .4s cubic-bezier(0.34,1.56,0.64,1)">
        <div style="font-size:4rem;margin-bottom:12px;">⭐</div>
        <div style="font-family:Cinzel,serif;font-size:1rem;color:#ffe082;letter-spacing:3px;margin-bottom:8px;">LEVEL UP!</div>
        <div style="font-family:Cinzel,serif;font-size:3rem;font-weight:900;color:#d4af37;text-shadow:0 0 30px gold;">LEVEL ${newLevel}</div>
        <div style="font-family:Cinzel,serif;font-size:0.9rem;color:#c8963a;margin-top:8px;">${PlayerProgress.getTitle(newLevel)}</div>
        <div style="color:#9e8c6f;font-size:0.75rem;margin-top:16px;font-family:sans-serif;">AI challenges are now harder — keep it up!</div>
      </div>`;
    document.body.appendChild(banner);
    setTimeout(() => { banner.style.opacity = '0'; banner.style.transition = 'opacity 0.5s'; setTimeout(() => banner.remove(), 500); }, 2800);
    renderHUD();
  }

  function renderHearts() {
    el.playerHearts.innerHTML = '';
    for (let i = 0; i < state.player.maxHp; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart ' + (i < state.player.currentHp ? 'full' : 'empty');
      heart.textContent = i < state.player.currentHp ? '❤️' : '🖤';
      el.playerHearts.appendChild(heart);
    }

    el.enemyHearts.innerHTML = '';
    for (let i = 0; i < state.enemy.maxHp; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart ' + (i < state.enemy.currentHp ? 'full' : 'empty');
      heart.textContent = i < state.enemy.currentHp ? state.enemy.heartsColor : '🖤';
      el.enemyHearts.appendChild(heart);
    }

    el.playerScore.textContent = String(state.player.score).padStart(6, '0');
  }

  function loadStage(stageIdx) {
    state.stageIndex = Math.max(0, stageIdx % ENEMY_ROSTER.length);
    state.challengeIndex = 0;
    state.shieldUsedThisStage = false;
    state.player.currentHp = state.player.maxHp;
    state.player.shields = 1;
    const enemy = getCurrentEnemy();

    state.enemy.name = enemy.name;
    state.enemy.maxHp = enemy.maxHp;
    state.enemy.currentHp = enemy.maxHp;
    state.enemy.heartsColor = enemy.heartsColor;

    el.enemyName.textContent = enemy.name;
    el.enemyImg.src = enemy.sprite;
    el.arenaBackground.style.backgroundImage = `url('${enemy.bg}')`;
    el.enemySpeech.textContent = enemy.speechIntro;
    el.playerSpeech.textContent = "Ready to style!";
    el.enemySprite.style.opacity = "1";
    el.enemySprite.style.transform = "";

    updateStageTracker();
    loadChallenge(0);
  }

  function updateStageTracker() {
    const tracker = document.getElementById('stage-tracker');
    if (tracker && tracker.children.length !== ENEMY_ROSTER.length * 2 - 1) {
      tracker.innerHTML = ENEMY_ROSTER.map((e, idx) => {
        const isBoss = idx === ENEMY_ROSTER.length - 1;
        const icon = isBoss ? '👑' : (idx + 1);
        const node = `<div class="stage-node${isBoss ? ' boss' : ''}" title="Stage ${idx + 1}: ${e.name}"><span class="node-icon">${icon}</span></div>`;
        return idx < ENEMY_ROSTER.length - 1 ? node + '<div class="stage-line"></div>' : node;
      }).join('');
      el.stageNodes = tracker.querySelectorAll('.stage-node');
    }
    el.stageNodes.forEach((node, idx) => {
      node.classList.remove('active');
      if (idx < state.stageIndex) {
        node.classList.add('completed');
        const icon = node.querySelector('.node-icon');
        if (icon) icon.textContent = '✓';
      } else if (idx === state.stageIndex) {
        node.classList.remove('completed');
        node.classList.add('active');
      } else {
        node.classList.remove('completed');
      }
    });
  }

  function syncPreviewItems(challenge) {
    const text = ((challenge && challenge.task) || '') + ' ' + ((challenge && challenge.targetStyleText) || '');
    const multi = /3|orbs|space-between|gap|flex-direction:\s*column/i.test(text);
    const html = multi
      ? '<div class="preview-gem ruby-gem">💎</div><div class="preview-gem">🔮</div><div class="preview-gem">✨</div>'
      : '<div class="preview-gem ruby-gem">💎</div>';
    if (el.targetBox) el.targetBox.innerHTML = html;
    if (el.playerSandbox) el.playerSandbox.innerHTML = html;
  }

  function loadChallenge(challengeIdx) {
    state.challengeIndex = challengeIdx;
    const enemy = getCurrentEnemy();
    const predefined = enemy.challenges;

    // If we're beyond predefined challenges, fetch AI-generated one
    if (challengeIdx >= predefined.length) {
      // Show loading state immediately
      el.questInstruction.textContent = '🤖 Generating AI challenge...';
      el.cssInput.value = '';
      el.targetBox.style.cssText = 'display:flex;justify-content:center;align-items:center;';

      generateAIChallenge(enemy.topic || enemy.name).then(aiChallenge => {
        state.activeChallenge = aiChallenge;
        syncPreviewItems(aiChallenge);
        el.questInstruction.textContent = '[Adaptive] ' + aiChallenge.task;
        el.targetBox.style.cssText = aiChallenge.targetStyleText;

        if (state.gameMode === 'impossible') {
          el.quickChips.classList.add('hidden');
          el.impossibleNotice.classList.remove('hidden');
        } else {
          el.quickChips.classList.remove('hidden');
          el.impossibleNotice.classList.add('hidden');
          el.quickChips.innerHTML = '<span class="chips-label">SUGGESTIONS:</span>';
          (aiChallenge.chips || []).forEach(chipText => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'css-chip';
            btn.textContent = chipText;
            btn.addEventListener('click', () => { SoundEngine.playChip(); insertCssChip(chipText); });
            el.quickChips.appendChild(btn);
          });
        }
        evaluateCss();
        renderHearts();
      });
      return; // exit early — AI callback handles the rest
    }

    const challenge = predefined[challengeIdx];
    state.activeChallenge = challenge;
    syncPreviewItems(challenge);
    el.questInstruction.textContent = challenge.task;
    el.targetBox.style.cssText = challenge.targetStyleText;
    el.cssInput.value = '';

    // Check game mode for suggestion chips
    if (state.gameMode === 'impossible') {
      el.quickChips.classList.add('hidden');
      el.impossibleNotice.classList.remove('hidden');
    } else {
      el.quickChips.classList.remove('hidden');
      el.impossibleNotice.classList.add('hidden');
      el.quickChips.innerHTML = '<span class="chips-label">SUGGESTIONS:</span>';
      challenge.chips.forEach(chipText => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'css-chip';
        btn.textContent = chipText;
        btn.addEventListener('click', () => {
          SoundEngine.playChip();
          insertCssChip(chipText);
        });
        el.quickChips.appendChild(btn);
      });
    }

    evaluateCss();
    renderHearts();
  }

  function triggerAIAdaptiveChallenge() {
    const enemy = getCurrentEnemy();
    const p = PlayerProgress.load();
    const diff = PlayerProgress.getDifficulty(enemy.topic || enemy.name);
    el.questInstruction.textContent = `🤖 [LV.${p.level} AI] Generating tailored challenge (Tier ${diff})...`;
    el.cssInput.value = '';
    el.targetBox.style.cssText = 'display:flex;justify-content:center;align-items:center;';

    generateAIChallenge(enemy.topic || enemy.name).then(aiChallenge => {
      state.activeChallenge = aiChallenge;
      syncPreviewItems(aiChallenge);
      el.questInstruction.textContent = `⚡ [LV.${p.level}] ${aiChallenge.task}`;
      el.targetBox.style.cssText = aiChallenge.targetStyleText;

      if (state.gameMode === 'impossible') {
        el.quickChips.classList.add('hidden');
        el.impossibleNotice.classList.remove('hidden');
      } else {
        el.quickChips.classList.remove('hidden');
        el.impossibleNotice.classList.add('hidden');
        el.quickChips.innerHTML = `<span class="chips-label">LV.${p.level} SUGGESTIONS:</span>`;
        (aiChallenge.chips || []).forEach(chipText => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'css-chip';
          btn.textContent = chipText;
          btn.addEventListener('click', () => { SoundEngine.playChip(); insertCssChip(chipText); });
          el.quickChips.appendChild(btn);
        });
      }
      evaluateCss();
      renderHearts();
    });
  }

  function insertCssChip(chipText) {
    if (state.gameMode === "impossible") return;
    const val = el.cssInput.value;
    if (val.includes(chipText)) {
      el.playerSpeech.textContent = "Property already added!";
      return;
    }
    el.cssInput.value = val ? (val.trim() + '\n' + chipText) : (chipText + '\n');
    el.playerSpeech.textContent = `Applied: ${chipText}`;
    evaluateCss();
    el.cssInput.focus();
  }

  function cleanVal(v) {
    return v ? v.trim().toLowerCase().replace(/\s+/g, ' ').replace(/;$/, '') : '';
  }

  function evaluateCss() {
    const rawCss = el.cssInput.value.trim();
    const challenge = getCurrentChallenge();

    el.playerSandbox.style.cssText = "";

    if (!rawCss) {
      el.syntaxStatus.textContent = "Empty";
      el.syntaxStatus.style.color = "#8b949e";
      el.syntaxStatus.style.background = "rgba(139, 148, 158, 0.15)";
      el.powerBadge.textContent = "Power: 0 DMG";
      el.powerBadge.className = "power-meter-badge";
      state.lastEval = { matchedCount: 0, totalRules: Object.keys(challenge.targetRules).length, scorePct: 0, damage: 0, isCrit: false };
      return;
    }

    try {
      el.playerSandbox.style.cssText = rawCss;
      el.syntaxStatus.textContent = "Valid CSS";
      el.syntaxStatus.style.color = "#3fb950";
      el.syntaxStatus.style.background = "rgba(63, 185, 80, 0.15)";
    } catch (e) {
      el.syntaxStatus.textContent = "Syntax Error";
      el.syntaxStatus.style.color = "#f85149";
      el.syntaxStatus.style.background = "rgba(248, 81, 73, 0.15)";
      el.powerBadge.textContent = "Power: 0 DMG";
      el.powerBadge.className = "power-meter-badge";
      state.lastEval = { matchedCount: 0, totalRules: 1, scorePct: 0, damage: 0, isCrit: false };
      return;
    }

    const userDeclarations = {};
    const rules = rawCss.split(';');
    for (let rule of rules) {
      rule = rule.trim();
      if (!rule || rule.startsWith('/*')) continue;
      const parts = rule.split(':');
      if (parts.length >= 2) {
        const prop = cleanVal(parts[0]);
        const val = cleanVal(parts.slice(1).join(':'));
        userDeclarations[prop] = val;
      }
    }

    const targetRules = challenge.targetRules;
    const totalTargetProps = Object.keys(targetRules).length;
    let matchedProps = 0;

    for (const [targetProp, acceptableVals] of Object.entries(targetRules)) {
      if (userDeclarations[targetProp]) {
        const userVal = userDeclarations[targetProp];
        const isMatch = acceptableVals.some(acc => {
          const cAcc = cleanVal(acc);
          return userVal === cAcc || userVal.includes(cAcc) || cAcc.includes(userVal);
        });
        if (isMatch) matchedProps++;
      }
    }

    const scorePct = Math.round((matchedProps / totalTargetProps) * 100);
    let damage = 0;
    let isCrit = false;

    if (scorePct === 100) {
      damage = 2;
      isCrit = true;
      el.powerBadge.textContent = "⚔️ CRITICAL: 2 DMG (100%)";
      el.powerBadge.className = "power-meter-badge critical";
    } else if (scorePct >= 50) {
      damage = 1;
      el.powerBadge.textContent = `⚡ GOOD: 1 DMG (${scorePct}%)`;
      el.powerBadge.className = "power-meter-badge";
    } else {
      damage = 0;
      el.powerBadge.textContent = `⚠️ WEAK: 0 DMG (${scorePct}%)`;
      el.powerBadge.className = "power-meter-badge";
    }

    state.lastEval = { matchedCount: matchedProps, totalRules: totalTargetProps, scorePct, damage, isCrit };
  }

  // Combat Animations & Attack Variations
  function triggerPlayerLaser() {
    SoundEngine.playLaser();
    const beam = document.createElement('div');
    beam.className = 'laser-beam-player';
    
    const pRect = el.playerSprite.getBoundingClientRect();
    const eRect = el.enemySprite.getBoundingClientRect();
    const cRect = el.container.getBoundingClientRect();

    const startX = (pRect.right - cRect.left) - 30;
    const startY = (pRect.top - cRect.top) + pRect.height * 0.45;
    const width = (eRect.left - cRect.left) - startX + 40;

    beam.style.left = `${startX}px`;
    beam.style.top = `${startY}px`;
    beam.style.width = `${width}px`;

    el.combatFx.appendChild(beam);
    setTimeout(() => { if (beam.parentNode) beam.parentNode.removeChild(beam); }, 450);
  }

  function triggerEnemyDistortionBeam() {
    SoundEngine.playLaser();
    const beam = document.createElement('div');
    beam.className = 'laser-beam-enemy';

    const pRect = el.playerSprite.getBoundingClientRect();
    const eRect = el.enemySprite.getBoundingClientRect();
    const cRect = el.container.getBoundingClientRect();

    const startX = (eRect.left - cRect.left);
    const startY = (eRect.top - cRect.top) + eRect.height * 0.45;
    const width = startX - (pRect.left - cRect.left) + 20;

    beam.style.left = `${pRect.left - cRect.left + 20}px`;
    beam.style.top = `${startY}px`;
    beam.style.width = `${width}px`;

    el.combatFx.appendChild(beam);
    setTimeout(() => { if (beam.parentNode) beam.parentNode.removeChild(beam); }, 450);
  }

  function triggerGroundShockwave() {
    const wave = document.createElement('div');
    wave.className = 'ground-shockwave';
    el.combatFx.appendChild(wave);
    setTimeout(() => { if (wave.parentNode) wave.parentNode.removeChild(wave); }, 500);
  }

  function spawnHitSparks(targetElement, isCrit) {
    const rect = targetElement.getBoundingClientRect();
    const containerRect = el.container.getBoundingClientRect();
    const count = isCrit ? 18 : 8;

    const originX = (rect.left - containerRect.left) + rect.width / 2;
    const originY = (rect.top - containerRect.top) + rect.height / 2;

    for (let i = 0; i < count; i++) {
      const spark = document.createElement('div');
      spark.className = 'hit-spark';
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const distance = (isCrit ? 70 : 40) + Math.random() * 30;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;

      spark.style.left = `${originX}px`;
      spark.style.top = `${originY}px`;
      spark.style.setProperty('--tx', `${tx}px`);
      spark.style.setProperty('--ty', `${ty}px`);

      el.combatFx.appendChild(spark);
      setTimeout(() => { if (spark.parentNode) spark.parentNode.removeChild(spark); }, 700);
    }

    if (isCrit) {
      const flash = document.createElement('div');
      flash.className = 'crit-flash-overlay';
      el.container.appendChild(flash);
      setTimeout(() => { if (flash.parentNode) flash.parentNode.removeChild(flash); }, 350);
    }
  }

  function spawnDamageEffect(amount, isCrit, targetElement) {
    const rect = targetElement.getBoundingClientRect();
    const containerRect = el.container.getBoundingClientRect();

    const dmgEl = document.createElement('div');
    dmgEl.className = 'floating-dmg-number';
    if (isCrit) {
      dmgEl.textContent = `💥 -${amount} HP! CRITICAL!`;
      dmgEl.style.color = '#ffdd57';
      dmgEl.style.fontSize = '2.2rem';
    } else if (amount > 0) {
      dmgEl.textContent = `-${amount} HP!`;
      dmgEl.style.color = '#ff9f43';
    } else {
      dmgEl.textContent = `MISSED! (0 DMG)`;
      dmgEl.style.color = '#8395a7';
      dmgEl.style.fontSize = '1.3rem';
    }

    const posX = (rect.left - containerRect.left) + rect.width / 2 - 60;
    const posY = (rect.top - containerRect.top) + 20;

    dmgEl.style.left = `${posX}px`;
    dmgEl.style.top = `${posY}px`;

    el.combatFx.appendChild(dmgEl);
    setTimeout(() => { if (dmgEl.parentNode) dmgEl.parentNode.removeChild(dmgEl); }, 1200);
  }

  function handleAttack() {
    if (el.btnAttack.disabled) return;
    el.btnAttack.disabled = true;

    evaluateCss();
    const result = state.lastEval;
    const currentEnemy = getCurrentEnemy();

    // Pick attack style
    if (result.isCrit) {
      triggerPlayerLaser();
      el.playerSpeech.textContent = "SPECIFICITY BEAM! ⚡";
    } else {
      SoundEngine.playAttack();
      el.playerSpeech.textContent = "Styling Strike! ⚔️";
    }

    el.playerSprite.style.transition = "transform 0.18s ease-out";
    el.playerSprite.style.transform = "translateX(75px) scale(1.08)";

    setTimeout(() => {
      el.playerSprite.style.transform = "translateX(0) scale(1)";

      if (result.damage > 0) {
        el.container.classList.add('screen-shake');
        setTimeout(() => el.container.classList.remove('screen-shake'), 400);

        spawnDamageEffect(result.damage, result.isCrit, el.enemySprite);
        spawnHitSparks(el.enemySprite, result.isCrit);

        if (result.isCrit) SoundEngine.playCrit();
        else SoundEngine.playEnemyDamage();

        el.enemySprite.style.filter = "brightness(2) contrast(1.5) drop-shadow(0 0 25px #ff3838)";
        el.enemySprite.style.transform = "translateX(30px) scale(0.95)";
        el.enemySpeech.textContent = result.isCrit ? currentEnemy.speechHit : currentEnemy.speechOuch;

        // Impossible mode awards double score!
        const scoreBonus = (result.isCrit ? 400 : 200) * (state.gameMode === "impossible" ? 2 : 1);
        state.enemy.currentHp = Math.max(0, state.enemy.currentHp - result.damage);
        state.player.score += scoreBonus;

        // ── Award XP + record topic performance ────────────────────────
        const xpAmt = result.isCrit ? 50 : 25;
        const topic = currentEnemy.topic || currentEnemy.name;
        PlayerProgress.recordResult(topic, true);
        const xpResult = PlayerProgress.addXP(xpAmt, topic);
        renderHUD();
        if (xpResult.didLevelUp) {
          setTimeout(() => showLevelUpBanner(xpResult.p.level), 900);
        } else {
          showXPToast(`+${xpResult.total} XP${xpResult.streakBonus > 0 ? ' (🔥 streak bonus +'+xpResult.streakBonus+')' : ''}`);
        }
        // ───────────────────────────────────────────────────────────────

        renderHearts();

        setTimeout(() => {
          el.enemySprite.style.filter = "";
          el.enemySprite.style.transform = "";

          if (state.enemy.currentHp <= 0) {
            handleStageClear();
          } else {
            if (result.isCrit) {
              state.challengeIndex++;
              loadChallenge(state.challengeIndex);
            }
            el.btnAttack.disabled = false;
          }
        }, 800);

      } else {
        spawnDamageEffect(0, false, el.enemySprite);
        el.enemySpeech.textContent = "Ha! Syntax error!";
        
        // Record weakness for adaptive AI
        const currentEnemy = getCurrentEnemy();
        PlayerProgress.recordResult(currentEnemy.topic || currentEnemy.name, false);

        setTimeout(() => { handleEnemyCounterAttack(); }, 700);
      }
    }, 200);
  }

  function handleEnemyCounterAttack() {
    const randomAttack = Math.random();
    if (randomAttack > 0.5) {
      triggerEnemyDistortionBeam();
    } else {
      triggerGroundShockwave();
    }

    el.enemySprite.style.transition = "transform 0.18s ease-out";
    el.enemySprite.style.transform = "translateX(-60px) scale(1.06)";
    el.enemySpeech.textContent = "Take this: Style Distortion!";

    setTimeout(() => {
      el.enemySprite.style.transform = "translateX(0) scale(1)";

      if (state.player.shields > 0) {
        state.player.shields--;
        el.playerSpeech.textContent = "Shield absorbed the hit! 🛡️";
        spawnDamageEffect(0, false, el.playerSprite);
      } else {
        state.player.currentHp = Math.max(0, state.player.currentHp - 1);
        spawnDamageEffect(1, false, el.playerSprite);
        SoundEngine.playEnemyDamage();
        el.playerSpeech.textContent = "Ouch! Syntax glitch!";
        renderHearts();
        if (state.player.currentHp <= 0) {
          setTimeout(() => handleDefeat(), 450);
          return;
        }
      }

      setTimeout(() => { el.btnAttack.disabled = false; }, 600);
    }, 250);
  }

  function handleDefeat() {
    const enemy = getCurrentEnemy();
    el.modalRibbon.textContent = "DEFEATED!";
    el.modalTitle.textContent = `${enemy.name} Overwhelmed You`;
    el.modalDesc.textContent = "Your stylesheet collapsed under pressure. Review your CSS or retry the stage!";
    el.modalReward.textContent = `SCORE: ${state.player.score.toLocaleString()} PTS`;
    el.modalBtn.querySelector('.btn-text').textContent = "RETRY STAGE ↺";
    el.modalBtn.onclick = () => {
      closeModal();
      loadStage(state.stageIndex);
      el.btnAttack.disabled = false;
    };
    openModal();
  }

  function handleStageClear() {
    el.enemySpeech.textContent = "NOOO! Vanquished by CSS!";
    el.enemySprite.style.transition = "all 0.9s ease";
    el.enemySprite.style.opacity = "0.2";
    el.enemySprite.style.transform = "translateY(50px) scale(0.7)";

    state.player.score += 1000;
    renderHearts();
    SoundEngine.playVictory();

    // Persist adventure level completion & star rating
    const stars = state.player.currentHp >= 4 ? 3 : state.player.currentHp >= 2 ? 2 : 1;
    if (PlayerProgress && PlayerProgress.completeAdventureLevel) {
      PlayerProgress.completeAdventureLevel(state.stageIndex, stars);
    }

    setTimeout(() => {
      const enemy = getCurrentEnemy();
      const isFinalStage = state.stageIndex >= ENEMY_ROSTER.length - 1;
      el.modalRibbon.textContent = isFinalStage ? "CHAPTER COMPLETE!" : "STAGE CLEAR!";
      el.modalTitle.textContent = `${enemy.name} Defeated! (${'⭐'.repeat(stars)})`;
      el.modalDesc.textContent = isFinalStage
        ? "You conquered every foe in Chapter I! Replay any stage or test Endless Mode."
        : "Your cascading dominance prevails! Ready for the next encounter?";
      el.modalReward.textContent = "+1,000 SCORE | STAGE UNLOCKED";
      el.modalBtn.querySelector('.btn-text').textContent = isFinalStage ? "BACK TO MAP ➔" : "ADVANCE ➔";
      el.modalBtn.onclick = () => {
        closeModal();
        if (isFinalStage && state.gameMode === 'story') {
          window.location.href = 'adventure.html';
          return;
        }
        loadStage(state.stageIndex + 1);
        el.btnAttack.disabled = false;
      };
      openModal();
    }, 1000);
  }

  function openModal() { el.gameModal.classList.remove('hidden'); }
  function closeModal() {
    el.gameModal.classList.add('hidden');
    el.enemySprite.style.opacity = "1";
    el.enemySprite.style.transform = "";
  }

  // Game Mode Selection
  function setGameMode(modeKey) {
    state.gameMode = modeKey;
    const modeLabels = {
      story: "MODE: STORY",
      impossible: "MODE: IMPOSSIBLE 🔥",
      blitz: "MODE: BLITZ ⏳",
      endless: "MODE: ENDLESS 🛡️"
    };

    el.btnModeToggle.textContent = modeLabels[modeKey] || "MODE: STORY";

    if (modeKey === "blitz") {
      el.timeAttackTimer.classList.remove('hidden');
      startBlitzTimer();
    } else {
      el.timeAttackTimer.classList.add('hidden');
      if (state.blitzTimerId) clearInterval(state.blitzTimerId);
    }

    loadStage(0);
    el.modeModal.classList.add('hidden');
  }

  function startBlitzTimer() {
    state.blitzSecondsLeft = 60;
    el.timeAttackTimer.textContent = `⏳ 60s`;
    if (state.blitzTimerId) clearInterval(state.blitzTimerId);

    state.blitzTimerId = setInterval(() => {
      state.blitzSecondsLeft--;
      el.timeAttackTimer.textContent = `⏳ ${state.blitzSecondsLeft}s`;
      if (state.blitzSecondsLeft <= 0) {
        clearInterval(state.blitzTimerId);
        el.modalRibbon.textContent = "TIME'S UP!";
        el.modalTitle.textContent = "60-Second Blitz Complete";
        el.modalDesc.textContent = "Great styling speed! Return to Story Mode or play another Blitz round.";
        el.modalReward.textContent = `BLITZ SCORE: ${state.player.score.toLocaleString()} PTS`;
        el.modalBtn.querySelector('.btn-text').textContent = "RETURN TO STORY ➔";
        el.modalBtn.onclick = () => {
          closeModal();
          setGameMode("story");
        };
        openModal();
      }
    }, 1000);
  }

  // Simulated Loading Screen Flow
  function runLoadingScreen(autoEnter = false) {
    const statuses = [
      "Binding CSS Selectors...",
      "Polishing Golden Columns...",
      "Balancing Specificity...",
      "Summoning Enemies...",
      "Grimoire Ready!"
    ];

    let progress = 0;
    let statusIdx = 0;

    function dismissLoading() {
      SoundEngine.init();
      SoundEngine.playChip();
      el.loadingScreen.classList.add('fade-out');
      setTimeout(() => { el.loadingScreen.classList.add('hidden'); }, 450);
    }

    const interval = setInterval(() => {
      progress += 25;
      el.loadingBarFill.style.width = `${progress}%`;
      el.loadingStatusText.textContent = statuses[statusIdx % statuses.length];
      statusIdx++;

      if (progress >= 100) {
        clearInterval(interval);
        el.loadingStatusText.textContent = "Quest Loaded! Entering Arena...";
        el.btnEnterGame.classList.remove('hidden');
        if (autoEnter) {
          setTimeout(dismissLoading, 350);
        }
      }
    }, 150);

    el.btnEnterGame.addEventListener('click', dismissLoading);
  }

  // ── Codex (Grimoire) Data & Controls ────────────────────────────────────
  const CODEX_DATA = {
    flexbox: [
      { prop: 'display: flex;', desc: 'Activates Flexbox layout on the container.' },
      { prop: 'justify-content: center;', desc: 'Centers items along the main horizontal axis.' },
      { prop: 'justify-content: space-between;', desc: 'Distributes items with equal space between them.' },
      { prop: 'align-items: center;', desc: 'Centers items along the cross vertical axis.' },
      { prop: 'flex-direction: column;', desc: 'Stacks flex items vertically instead of horizontally.' },
      { prop: 'gap: 16px;', desc: 'Adds consistent spacing between flex or grid items.' }
    ],
    boxmodel: [
      { prop: 'padding: 16px;', desc: 'Adds inner breathing room inside the element border.' },
      { prop: 'border: 3px solid gold;', desc: 'Draws a 3px solid golden frame around the element.' },
      { prop: 'border-radius: 50%;', desc: 'Rounds corners into a circle or pill shape.' },
      { prop: 'background-color: #5c1414;', desc: 'Sets the fill color behind the element content.' },
      { prop: 'box-shadow: 0 0 20px gold;', desc: 'Casts an ambient glow or drop shadow around the box.' }
    ],
    transforms: [
      { prop: 'transform: scale(1.3);', desc: 'Enlarges the element to 130% of its original size.' },
      { prop: 'transform: rotate(45deg) scale(1.2);', desc: 'Rotates 45 degrees and scales up by 20%.' },
      { prop: 'filter: drop-shadow(0 0 15px cyan);', desc: 'Applies a glowing cyan aura around non-rectangular shapes.' },
      { prop: 'text-align: center;', desc: 'Centers inline text and elements horizontally.' },
      { prop: 'text-transform: uppercase;', desc: 'Transforms text to uppercase letters.' }
    ]
  };

  function renderCodexTab(tabKey) {
    if (!el.codexBody) return;
    const entries = CODEX_DATA[tabKey] || CODEX_DATA.flexbox;
    el.codexBody.innerHTML = entries.map(item => `
      <div class="codex-entry">
        <div class="codex-entry-info">
          <span class="codex-prop-name">${item.prop}</span>
          <span class="codex-prop-desc">${item.desc}</span>
        </div>
        <button type="button" class="codex-insert-btn" data-css="${item.prop}">+ Insert</button>
      </div>
    `).join('');
    el.codexBody.querySelectorAll('.codex-insert-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        SoundEngine.playChip();
        insertCssChip(btn.getAttribute('data-css'));
        el.codexModal.classList.add('hidden');
      });
    });
  }

  function wirePedestalsAndCodex() {
    const pedestals = document.querySelectorAll('.pedestal-slot');
    if (pedestals[0]) {
      pedestals[0].addEventListener('click', () => {
        SoundEngine.playChip();
        const ch = getCurrentChallenge();
        const hintMsg = ch.hint || 'Check the target preview and match its CSS properties.';
        el.playerSpeech.textContent = '💡 ' + hintMsg;
        if (PlayerProgress && PlayerProgress.showToast) PlayerProgress.showToast('Hint: ' + hintMsg, 'info');
      });
    }
    if (pedestals[1]) {
      pedestals[1].addEventListener('click', () => {
        SoundEngine.playChip();
        el.cssInput.value = '';
        evaluateCss();
        el.playerSpeech.textContent = 'Canvas reset! 🧪';
      });
    }
    if (pedestals[2]) {
      pedestals[2].addEventListener('click', () => {
        SoundEngine.playChip();
        if (state.player.shields > 0) {
          el.playerSpeech.textContent = `🛡️ Syntax Shield active (${state.player.shields})`;
        } else if (!state.shieldUsedThisStage) {
          state.player.shields = 1;
          state.shieldUsedThisStage = true;
          el.playerSpeech.textContent = '🛡️ Syntax Shield recharged!';
        } else {
          el.playerSpeech.textContent = '🛡️ Shield recharge used this stage!';
        }
      });
    }

    if (el.btnMenu && el.codexModal) {
      el.btnMenu.addEventListener('click', () => {
        SoundEngine.playChip();
        renderCodexTab('flexbox');
        el.codexModal.classList.remove('hidden');
      });
    }
    if (el.codexCloseBtn && el.codexModal) {
      el.codexCloseBtn.addEventListener('click', () => {
        el.codexModal.classList.add('hidden');
      });
    }
    el.codexTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        el.codexTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderCodexTab(tab.getAttribute('data-tab'));
      });
    });
  }

  function init() {
    PlayerProgress.updateStreak();
    renderHearts();
    renderHUD();

    // Parse URL parameters from Adventure Map (?level=X&enemy=Y&mode=Z)
    const params = new URLSearchParams(window.location.search);
    const paramMode = params.get('mode');
    const paramLevel = parseInt(params.get('level') ?? params.get('enemy') ?? '0', 10);
    const startStage = Number.isFinite(paramLevel) && paramLevel >= 0 ? paramLevel % ENEMY_ROSTER.length : 0;

    if (paramMode && ['story', 'impossible', 'blitz', 'endless'].includes(paramMode)) {
      setGameMode(paramMode);
      if (startStage !== 0) loadStage(startStage);
    } else {
      loadStage(startStage);
    }

    runLoadingScreen(params.has('level') || params.has('enemy'));
    wirePedestalsAndCodex();

    el.cssInput.addEventListener('input', evaluateCss);
    el.btnAttack.addEventListener('click', handleAttack);

    const btnAiGen = document.getElementById('btn-ai-gen');
    if (btnAiGen) {
      btnAiGen.addEventListener('click', () => {
        SoundEngine.playChip();
        triggerAIAdaptiveChallenge();
      });
    }

    if (el.btnSound) {
      el.btnSound.addEventListener('click', () => {
        const isEnabled = SoundEngine.toggle();
        el.btnSound.textContent = isEnabled ? '🔊' : '🔇';
        el.playerSpeech.textContent = isEnabled ? "Sound Enabled!" : "Sound Muted";
      });
    }

    // Mode Toggle
    el.btnModeToggle.addEventListener('click', () => {
      SoundEngine.playChip();
      el.modeModal.classList.remove('hidden');
    });

    el.modeCloseBtn.addEventListener('click', () => {
      el.modeModal.classList.add('hidden');
    });

    document.querySelectorAll('.mode-card').forEach(card => {
      card.addEventListener('click', () => {
        SoundEngine.playChip();
        const mode = card.getAttribute('data-mode');
        setGameMode(mode);
      });
    });

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleAttack();
      } else if (e.key === 'Escape') {
        closeModal();
        el.modeModal.classList.add('hidden');
        if (el.codexModal) el.codexModal.classList.add('hidden');
      }
    });

    console.log("🎮 CSS Adventures: Full-Browser & Expanded Modes Loaded!");
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
