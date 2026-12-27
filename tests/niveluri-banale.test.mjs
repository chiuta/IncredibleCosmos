// Niciun nivel nu se câștigă fără obiecte. Rulare: node tests/niveluri-banale.test.mjs [--solve]
import fs from 'node:fs';
import vm from 'node:vm';
const h = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const cut = (a, b) => { const i = h.indexOf(a), j = h.indexOf(b, i); if (i < 0 || j < 0) throw new Error('lipsă: ' + a); return h.slice(i, j); };
const src = cut('var TAU = Math.PI * 2;', '// ═══ I18N') + cut('var TYPES = {\n', '\n};') + '\n};\n' +
  cut('var PZ_ROT = ', 'var CUSTOM = null') + cut('var loseCause', '// ═══ DRAW OBJECTS') + ';globalThis.X = {PZ, stepPhys, TYPES, mkSeed};';
const c = {}; vm.createContext(c); vm.runInContext(src, c);
const {PZ, stepPhys, TYPES, mkSeed} = c.X;
const obj = f => { const t = TYPES[f.type] || {}; return {type: f.type, x: f.x, y: f.y, vx: f.vx || 0, vy: f.vy || 0, mass: f.type === 'comet' ? 5 : t.mass || 0, r: t.r || 15, static: f.type !== 'comet', hasGrav: t.grav || false, canAbsorb: t.absorb || false, wormId: t.worm || null, isBoost: t.boost || false, isBomb: t.explode || false, isShield: t.reflect || false, hasSpin: t.spin || false, alive: true, trail: [], wcd: 0}; };
const wins = (p, placed, steps) => { const o = p.fixed.concat(placed).map(obj); for (let i = 0; i < steps; i++) { if (stepPhys(o).includes('win')) return true; if (!o[1].alive) break; } return false; };
let bad = PZ.filter(p => wins(p, [], 20000)).map(p => p.id);
console.log(bad.length ? 'FAIL câștigate fără obiecte: ' + bad : 'ok   toate cele ' + PZ.length + ' niveluri cer obiecte');
if (process.argv.includes('--solve')) {   // căutare aleatoare de soluție cu cel mult stars[2] obiecte (3 stele)
  const un = [];
  for (const p of PZ) {
    const all = p.tools.flatMap(t => Array(t.c).fill(t.t)), rnd = mkSeed(p.id), [a, b] = p.fixed, max = p.stars[2];
    let found = false; const t0 = Date.now();
    while (!found && Date.now() - t0 < 900) {
      const pool = all.slice(), n = 1 + Math.floor(rnd() * max), w = [];
      for (let k = 0; k < n; k++) w.push({type: pool.splice(Math.floor(rnd() * pool.length), 1)[0], x: Math.min(a.x, b.x) - 70 + rnd() * (Math.abs(a.x - b.x) + 140), y: Math.min(a.y, b.y) - 70 + rnd() * (Math.abs(a.y - b.y) + 140)});
      found = wins(p, w, 1500);
    }
    if (!found) un.push(p.id);
  }
  console.log(un.length ? 'FAIL fără soluție de 3 stele găsită: ' + un : 'ok   toate au soluție de 3 stele');
  if (un.length) process.exitCode = 1;
}
if (bad.length) process.exitCode = 1;
