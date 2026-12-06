import { getStages } from './game-data.js';
import { grade, isLikelyValid } from './css-grader.js';

const PP = window.PlayerProgress;
const stages = getStages();
const qs = (s) => document.querySelector(s);

const state = {
  stageIndex: Number(new URLSearchParams(location.search).get('stage') || 0),
  player: { maxHp: 3, hp: 3 },
  enemy: null, hintsUsed: 0, wrongTries: 0, challenge: null
};

// ── Sound unlock on first gesture (fixes B12) ──────────────────────────────
const Sound = { ctx: null, enabled: true,
  unlock() { if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) this.ctx = new C(); }
             if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  beep(freq, dur, type = 'sine') { if (!this.enabled || !this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = 0.2;
    g.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(); o.stop(this.ctx.currentTime + dur); } };
window.addEventListener('pointerdown', () => Sound.unlock(), { once: true });

function renderHearts(el, count, full, empty = '🖤') {   // fixes B4
  if (!el) return;
  el.innerHTML = Array.from({ length: Math.max(count, 0) }, (_, i) =>
    `<span class="heart">${i < full ? '' : empty}</span>`).join('')
    .replace(/<span class="heart"><\/span>/g, `<span class="heart">${el.dataset.icon || '❤️'}</span>`);
}
function paintHp() {
  const ph = qs('#player-hearts'); if (ph) { ph.dataset.icon = '❤️';
    ph.innerHTML = Array.from({ length: state.player.maxHp }, (_, i) =>
      `<span class="heart ${i < state.player.hp ? 'full' : 'empty'}">${i < state.player.hp ? '❤️' : '🖤'}</span>`).join(''); }
  const eh = qs('#enemy-hearts'); const e = state.enemy; if (eh && e) {
    eh.innerHTML = Array.from({ length: e.maxHp }, (_, i) =>
      `<span class="heart ${i < e.hp ? 'full' : 'empty'}">${i < e.hp ? e.heart : '🖤'}</span>`).join(''); }
}

function loadStage(i) {
  const st = stages[Math.max(0, Math.min(i, stages.length - 1))];  // clamp → never undefined (fixes B2)
  if (!st) return;
  state.stageIndex = i;
  state.enemy = { ...st.enemy, maxHp: st.enemy.hp, hp: st.enemy.hp, heart: st.enemy.heart };
  state.player.hp = state.player.maxHp;
  state.hintsUsed = 0; state.wrongTries = 0; state.challenge = st.challenge; state.stage = st;
  qs('#chapter-title') && (qs('#chapter-title').textContent = st.chapterTitle);
  qs('#enemy-name') && (qs('#enemy-name').textContent = st.enemy.name);
  qs('#enemy-img') && (qs('#enemy-img').src = st.enemy.sprite);
  qs('#quest-instruction') && (qs('#quest-instruction').textContent = st.challenge.task);
  qs('#arena-background') && (qs('#arena-background').style.backgroundImage = `url('${st.bg}')`);
  qs('#player-score') && (qs('#player-score').textContent = '0'); // fixes B13
  renderChips(st.challenge.chips);
  renderTarget(st.challenge.goal);
  qs('#css-input') && (qs('#css-input').value = '');
  updatePreview();
  paintHp();
}

function renderChips(chips = []) {
  const bar = qs('#quick-chips'); if (!bar) return;
  bar.querySelectorAll('.css-chip').forEach(n => n.remove());
  chips.forEach(c => { const b = document.createElement('button');
    b.type = 'button'; b.className = 'css-chip'; b.textContent = c;
    b.onclick = () => { const ta = qs('#css-input'); ta.value += (ta.value && !ta.value.endsWith('\n') ? '\n' : '') + c; updatePreview(); };
    bar.appendChild(b); });
}

// Apply the player's declarations to the live preview box safely.
function updatePreview() {
  const css = qs('#css-input').value;
  const box = qs('#player-sandbox-element');
  if (box) { box.style.cssText = ''; box.style.cssText = css; } // scoped to one element only
  const badge = qs('#syntax-status');
  if (badge) { const ok = isLikelyValid(css); badge.textContent = ok ? 'Valid CSS' : 'Check syntax';
    badge.classList.toggle('ok', ok); badge.classList.toggle('err', !ok); }
  const g = grade(css, state.challenge.goal);
  const power = qs('#power-badge'); if (power) power.textContent = `Power: ${Math.round(g.score * 100)}%`;
}

function attack() {
  const css = qs('#css-input').value;
  const result = grade(css, state.challenge.goal);
  if (result.pass) return onCorrect(result);
  return onWrong(result);
}

function onCorrect(result) {
  Sound.beep(880, 0.15, 'triangle');
  const noHelp = state.hintsUsed === 0 && state.wrongTries === 0;
  const dmg = noHelp ? state.enemy.maxHp : Math.max(1, Math.ceil(state.enemy.maxHp * result.score / 2));
  state.enemy.hp = Math.max(0, state.enemy.hp - dmg);
  flash('#enemy-character', noHelp ? 'crit' : 'hit');
  paintHp();
  if (state.enemy.hp <= 0) return onVictory();
  speak('#enemy-speech', state.enemy.speech.ouch);
}

function onWrong(result) {
  Sound.beep(130, 0.2, 'square');
  state.wrongTries++;
  state.player.hp = Math.max(0, state.player.hp - 1);
  paintHp();
  showRuleDiff(result.missing);                     // teaching: rule-level diff
  if (state.player.hp <= 0) return onDefeat();
}

function onVictory() {
  const stars = state.hintsUsed === 0 && state.wrongTries === 0 ? 3 : state.hintsUsed <= 1 ? 2 : 1;
  PP.recordResult(state.stage.topic, true);
  const xp = PP.addXP(state.stage.xp);
  PP.completeStage(state.stage.id, state.stage.topic, stars);
  Sound.beep(1046, 0.3, 'triangle');
  showOutcome(true, stars, xp);
}
function onDefeat() {
  PP.recordResult(state.stage.topic, false);
  showOutcome(false);
}

function useHint() {
  const h = state.challenge.hints;
  const i = Math.min(state.hintsUsed, h.length - 1);
  PP.showToast('💡 ' + h[i]);
  state.hintsUsed++;
}

// ── small DOM helpers (flash, speak, diff, outcome, target render) ─────────
function flash(sel, kind) { const el = qs(sel); if (!el) return; el.classList.add(kind); setTimeout(() => el.classList.remove(kind), 450); }
function speak(sel, txt) { const el = qs(sel); if (el) el.textContent = txt; }
function showRuleDiff(missing) {
  const box = qs('#rule-diff'); if (!box) return;
  box.innerHTML = '<strong>Not quite:</strong><ul>' + missing.map(m => `<li>${m.reason}</li>`).join('') + '</ul>';
  box.classList.add('show'); box.setAttribute('aria-live', 'polite');
}
function renderTarget(goal) { /* builds the 🎯 target preview by applying goal.equals values to the target box */
  const box = qs('#target-viewport .target-box'); if (!box) return;
  const css = goal.filter(g => g.equals).map(g => `${g.prop}: ${g.equals}`).join('; ');
  box.style.cssText = css;
}
function showOutcome(win, stars = 0, xp = {}) {
  const o = qs('#outcome') || Object.assign(document.createElement('div'), { id: 'outcome', className: 'outcome-overlay' });
  if (!o.parentNode) document.body.appendChild(o);
  o.innerHTML = win
    ? `<div class="outcome-card win"><h2>Victory!</h2><div class="stars">${'⭐'.repeat(stars)}${'·'.repeat(3-stars)}</div>
       <p>+${xp.gained} XP${xp.leveledUp ? ' · Level up!' : ''}</p>
       <p class="explain">${state.challenge.explain}</p>
       <button onclick="location.href='adventure.html'">🗺️ Map</button>
       ${stages[state.stageIndex+1] ? `<button class="primary" onclick="location.search='?stage=${state.stageIndex+1}'">Next ▶</button>` : ''}</div>`
    : `<div class="outcome-card lose"><h2>Defeated</h2><p>${state.challenge.explain}</p>
       <button class="primary" onclick="location.search='?stage=${state.stageIndex}'">Try again</button></div>`;
  o.classList.add('show');
}

// ── wiring ─────────────────────────────────────────────────────────────────
function boot() {
  qs('#loading-screen')?.classList.add('fade-out');
  qs('#btn-attack') && qs('#btn-attack').addEventListener('click', attack);
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') attack(); });
  qs('#css-input') && qs('#css-input').addEventListener('input', debounce(updatePreview, 120));
  document.querySelector('[data-action="hint"]')?.addEventListener('click', useHint);
  qs('#btn-sound') && qs('#btn-sound').addEventListener('click', e => { Sound.enabled = !Sound.enabled; e.target.textContent = Sound.enabled ? '🔊' : '🔇'; });
  loadStage(state.stageIndex);
}
function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
document.addEventListener('DOMContentLoaded', boot);

export { grade };                                   // re-export for any inline test
