/**
 * css-grader.js — parse and grade CSS against a structured goal.
 * Fixes B1: accepts ANY valid CSS that produces the required result.
 * Pure functions only — unit-tested in tests/grader.test.js.
 */

const NAMED_COLORS = {
  black:'#000000', white:'#ffffff', red:'#ff0000', green:'#008000', blue:'#0000ff',
  gold:'#ffd700', silver:'#c0c0c0', gray:'#808080', grey:'#808080', cyan:'#00ffff',
  magenta:'#ff00ff', yellow:'#ffff00', orange:'#ffa500', purple:'#800080',
  lightblue:'#add8e6', tomato:'#ff6347', powderblue:'#b0e0e6'
};

/** "#FFD700" | "gold" | "rgb(255,215,0)" | "rgba(..)" -> canonical "#rrggbb" or null */
export function normalizeColor(v) {
  if (!v) return null;
  let s = String(v).trim().toLowerCase();
  if (NAMED_COLORS[s]) return NAMED_COLORS[s];
  if (/^#[0-9a-f]{3}$/.test(s)) return '#' + s.slice(1).split('').map(c => c + c).join('');
  if (/^#[0-9a-f]{6}$/.test(s)) return s;
  const m = s.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(',').map(x => x.trim());
    if (parts.length >= 3) {
      const hex = parts.slice(0, 3).map(n => {
        const num = Math.max(0, Math.min(255, parseInt(n, 10) || 0));
        return num.toString(16).padStart(2, '0');
      }).join('');
      return '#' + hex;
    }
  }
  return null;
}

/** "0px" and "0" are equal; "1rem" kept as-is; trims units sanely. */
export function normalizeLength(v) {
  const s = String(v).trim().toLowerCase();
  const m = s.match(/^(-?\d*\.?\d+)(px|rem|em|%|vh|vw)?$/);
  if (!m) return s;
  const num = parseFloat(m[1]);
  const unit = m[2] || '';
  if (num === 0) return '0';               // 0px === 0 === 0rem
  return num + unit;
}

/** Generic value normaliser: lowercase, collapse whitespace, strip trailing ; */
export function normalizeValue(v) {
  return String(v).trim().toLowerCase().replace(/\s+/g, ' ').replace(/;$/, '');
}

/**
 * Parse a declaration block body ("display:flex; color: red") into a map.
 * Tolerant of missing trailing semicolons and extra whitespace.
 */
export function parseDeclarations(cssText) {
  const out = {};
  if (!cssText) return out;
  // Strip comments and an optional wrapping selector { ... }
  let body = String(cssText).replace(/\/\*[\s\S]*?\*\//g, '');
  const brace = body.match(/\{([\s\S]*)\}/);
  if (brace) body = brace[1];
  body.split(';').forEach(decl => {
    const idx = decl.indexOf(':');
    if (idx === -1) return;
    const prop = decl.slice(0, idx).trim().toLowerCase();
    const val = decl.slice(idx + 1).trim();
    if (prop && val) out[prop] = val;        // later wins, like the cascade
  });
  return out;
}

/** Parse "3px solid gold" (any order) into {width, style, color}. */
export function parseBorderShorthand(v) {
  const parts = normalizeValue(v).split(' ');
  const styles = ['none','solid','dashed','dotted','double','groove','ridge','inset','outset'];
  const res = { width: null, style: null, color: null };
  parts.forEach(p => {
    if (styles.includes(p)) res.style = p;
    else if (/^-?\d*\.?\d+(px|rem|em|%)?$/.test(p)) res.width = normalizeLength(p);
    else if (normalizeColor(p)) res.color = normalizeColor(p);
  });
  return res;
}

/** Check one goal entry against the parsed declarations. Returns boolean. */
function checkEntry(decls, entry) {
  const actualRaw = decls[entry.prop];
  if (actualRaw == null) return false;
  const actual = normalizeValue(actualRaw);

  if (entry.equals != null) {
    const want = normalizeValue(entry.equals);
    if (normalizeColor(entry.equals) && normalizeColor(actualRaw)) {
      return normalizeColor(actualRaw) === normalizeColor(entry.equals);
    }
    return actual === want || normalizeLength(actual) === normalizeLength(want);
  }
  if (entry.oneOf) {
    return entry.oneOf.some(o => normalizeValue(o) === actual);
  }
  if (entry.satisfies === 'fullRound') {
    if (actual === '50%') return true;
    const px = actual.match(/^(\d+)px$/);
    return !!(px && parseInt(px[1], 10) >= 500);
  }
  if (entry.satisfies && entry.satisfies.border) {
    const want = entry.satisfies.border;
    const got = parseBorderShorthand(actualRaw);
    const wColor = normalizeColor(want.color);
    return got.width === normalizeLength(want.width)
      && got.style === want.style
      && got.color === wColor;
  }
  return false;
}

/**
 * Grade a submission against a structured goal.
 * Returns { pass, satisfied, total, missing:[{prop, reason}], score }.
 * score is 0..1 for partial credit / damage scaling.
 */
export function grade(cssText, goal) {
  const decls = parseDeclarations(cssText);
  const missing = [];
  let satisfied = 0;
  goal.forEach(entry => {
    if (checkEntry(decls, entry)) satisfied++;
    else missing.push({ prop: entry.prop, reason: explainMiss(decls, entry) });
  });
  const total = goal.length;
  return {
    pass: satisfied === total,
    satisfied, total, missing,
    score: total ? satisfied / total : 0
  };
}

/** Human-readable reason for the rule-diff shown to the learner. */
function explainMiss(decls, entry) {
  const actual = decls[entry.prop];
  if (actual == null) return `You haven\u2019t set \`${entry.prop}\` yet.`;
  const want = entry.equals ?? (entry.oneOf ? entry.oneOf.join(' or ') : 'the required value');
  return `\`${entry.prop}\` is \`${actual}\`, but the goal needs \`${want}\`.`;
}

/** Lightweight syntax validity check for the editor badge (B6 adjacent). */
export function isLikelyValid(cssText) {
  const open = (cssText.match(/\{/g) || []).length;
  const close = (cssText.match(/\}/g) || []).length;
  if (open !== close) return false;
  const decls = parseDeclarations(cssText);
  return Object.keys(decls).length > 0;
}
