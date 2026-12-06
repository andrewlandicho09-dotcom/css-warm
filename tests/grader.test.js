import { normalizeColor, normalizeLength, parseDeclarations, parseBorderShorthand, grade } from '../css-grader.js';

test('color: hex shorthand expands', () => eq(normalizeColor('#fff'), '#ffffff'));
test('color: named gold == hex == rgb', () => {
  assert(normalizeColor('gold') === normalizeColor('#FFD700'));
  assert(normalizeColor('gold') === normalizeColor('rgb(255,215,0)'));
});
test('length: 0px equals 0', () => eq(normalizeLength('0px'), normalizeLength('0')));
test('length: 16px stays', () => eq(normalizeLength('16px'), '16px'));

test('parse: tolerant of missing final semicolon', () => {
  const d = parseDeclarations('display:flex; justify-content: center');
  eq(d['display'], 'flex'); eq(d['justify-content'], 'center');
});
test('parse: strips wrapping selector + comments', () => {
  const d = parseDeclarations('.x { /* c */ color: red; }');
  eq(d['color'], 'red');
});
test('border shorthand any order', () => {
  const b = parseBorderShorthand('solid 3px gold');
  eq(b.width, '3px'); eq(b.style, 'solid'); eq(b.color, '#ffd700');
});

const centerGoal = [
  { prop:'display', equals:'flex' },
  { prop:'justify-content', equals:'center' },
  { prop:'align-items', equals:'center' }
];
test('grade: canonical answer passes', () =>
  assert(grade('display:flex;justify-content:center;align-items:center;', centerGoal).pass));
test('grade: messy-but-valid answer passes (THE B1 FIX)', () =>
  assert(grade('  display : FLEX ;\n JUSTIFY-CONTENT:center; align-items : center', centerGoal).pass));
test('grade: partial gives partial score', () => {
  const r = grade('display:flex;', centerGoal);
  assert(!r.pass); eq(r.satisfied, 1); assert(Math.abs(r.score - 1/3) < 1e-9);
});
test('grade: wrong value reported in missing', () => {
  const r = grade('display:flex;justify-content:left;align-items:center;', centerGoal);
  assert(r.missing.some(m => m.prop === 'justify-content'));
});

const shieldGoal = [
  { prop:'border-radius', satisfies:'fullRound' },
  { prop:'border', satisfies:{ border:{ width:'3px', style:'solid', color:'gold' } } }
];
test('grade: fullRound accepts 50%', () =>
  assert(grade('border-radius:50%;border:3px solid #ffd700;', shieldGoal).pass));
test('grade: border accepts reordered + rgb color', () =>
  assert(grade('border-radius:50%;border:solid 3px rgb(255,215,0);', shieldGoal).pass));
