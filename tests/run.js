// Minimal test harness: no deps. Usage: node tests/run.js
let passed = 0, failed = 0;
globalThis.__cases = [];
globalThis.test = (name, fn) => __cases.push({ name, fn });
globalThis.assert = (cond, msg) => { if (!cond) throw new Error(msg || 'assertion failed'); };
globalThis.eq = (a, b, msg) => assert(JSON.stringify(a) === JSON.stringify(b), `${msg||''} expected ${JSON.stringify(b)} got ${JSON.stringify(a)}`);

// localStorage shim for progress tests
const store = {};
globalThis.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; },
  clear: () => { for (const k in store) delete store[k]; }
};
globalThis.document = { addEventListener(){}, getElementById(){ return null; }, createElement(){ return { classList:{add(){},remove(){},toggle(){}}, style:{}, appendChild(){}, setAttribute(){} }; }, querySelectorAll(){ return []; } };
globalThis.window = globalThis;

await import('./grader.test.js');
await import('./progress.test.js');

for (const c of __cases) {
  try { await c.fn(); console.log('  ✓', c.name); passed++; }
  catch (e) { console.error('  ✗', c.name, '\n     ', e.message); failed++; }
}
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
