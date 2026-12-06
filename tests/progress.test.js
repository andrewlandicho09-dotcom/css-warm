import '../progress.js';
const PP = window.PlayerProgress;
const { dayNumber } = PP._internals;

function reset(){ localStorage.clear(); }

test('addXP: levels up at threshold, applies streak bonus', () => {
  reset(); const p = PP.load(); p.streak = 2; PP.save(p);
  const r = PP.addXP(100);            // +100 + (2*5)=10 bonus = 110
  eq(r.gained, 110); assert(r.leveledUp); eq(r.level, 2);
});

test('recordResult is the ONLY writer of topic wins (fixes B3)', () => {
  reset(); PP.addXP(50); // must NOT touch topicWins
  const before = PP.load().topicWins['flexbox-centering'] || 0;
  PP.recordResult('flexbox-centering', true);
  eq(PP.load().topicWins['flexbox-centering'], before + 1); // exactly +1, not +2
});

test('mastery rises on win, falls on loss', () => {
  reset(); PP.recordResult('t', true); const up = PP.load().mastery['t'];
  PP.recordResult('t', false); const down = PP.load().mastery['t'];
  assert(down < up);
});

test('difficulty follows mastery, not just level (fixes B7)', () => {
  reset(); let p = PP.load(); p.mastery['t'] = 0.1; PP.save(p);
  eq(PP.getDifficulty('t'), 1);
  p = PP.load(); p.mastery['t'] = 0.95; PP.save(p);
  eq(PP.getDifficulty('t'), 5);
});

test('streak: consecutive day increments, gap resets (fixes B5)', () => {
  reset(); let p = PP.load(); p.lastDay = dayNumber() - 1; p.streak = 3; PP.save(p);
  eq(PP.touchStreak().streak, 4);
  p = PP.load(); p.lastDay = dayNumber() - 5; p.streak = 9; PP.save(p);
  eq(PP.touchStreak().streak, 1);
  eq(PP.touchStreak().streak, 1); // same day → no change
});

test('corrupted storage does not throw (fixes B8)', () => {
  reset(); localStorage.setItem('css_player_progress_v2', '{not json');
  const p = PP.load(); assert(p && typeof p.level === 'number');
});

test('escapeHtml neutralises XSS in display name (fixes B9)', () => {
  eq(PP._internals.escapeHtml('<img src=x onerror=1>'),
     '&lt;img src=x onerror=1&gt;');
});
