// Viteza schimbă numărul de pași pe cadru, nu nivelul sau traiectoria.
// node tests/sim-speed.test.mjs (NODE_PW, CHROMIUM_PATH)
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require = createRequire(process.env.NODE_PW || '/opt/node-tools/package.json');
const {chromium} = require('playwright');
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || process.env.CHROME || undefined});
try {
  const p = await b.newPage({offline: true, serviceWorkers: 'block'});
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(() => {
    // Avansăm manual doar bucla jocului, independent de rata de afișare.
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = f => {
      if (f.name !== 'loop') return raf(f);
      window.tickGame = f;
      return 0;
    };
  });
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.waitForFunction(() => typeof window.__icPlayCustom === 'function');
  await p.evaluate(() => {
    // La al 20-lea pas cometa atinge ținta la limită. Cu un pas înainte
    // sau după, distanța este mai mare decât suma razelor (30).
    window.__icPlayCustom({
      id: 900001, custom: true, cat: 'cus', n: 'Test', goal: 'g_def', diff: 1, tools: [], stars: [1, 1, 1],
      fixed: [{type: 'target', x: 0, y: 29.99}, {type: 'comet', x: -20, y: 0, vx: 1, vy: 0}]
    });
    const step = window.stepPhys;
    window.pathX = [];
    window.stepPhys = objs => {
      const events = step(objs);
      window.pathX.push(objs[1].x);
      if (events.includes('win')) window.wonAt = objs[1].x;
      return events;
    };
  });
  const frames = n => p.evaluate(n => {
    for (let i = 0; i < n; i++) window.tickGame();
    return window.pathX.length;
  }, n);
  const click = text => p.getByText(text, {exact: true}).click({timeout: 5000});
  for (const speed of [0.5, 1, 2, 4]) {
    await p.evaluate(() => { window.pathX = []; window.wonAt = null; });
    await click('▶ PLAY');
    await click(speed + '×');
    assert.equal(await frames(2), 2 * speed, 'pași în două cadre la ' + speed + '×');
    assert.equal(await frames(40), 20);
    assert.equal(await p.evaluate(() => window.wonAt), 0);
    assert.deepEqual(await p.evaluate(() => window.pathX), Array.from({length: 20}, (_, i) => i - 19));
    await p.keyboard.press('r');
  }
  await p.evaluate(() => { window.pathX = []; });
  await click('▶ PLAY');
  assert.equal(await frames(3), 3);
  await click('0.5×');
  assert.equal(await frames(4), 5);
  await click('4×');
  assert.equal(await frames(1), 9);
  assert.equal(await p.evaluate(() => window.pathX.at(-1)), -11);
  assert.deepEqual(errors, []);
  console.log('ok   0.5×, 1×, 2×, 4× și schimbarea vitezei în zbor');
} finally {
  await b.close();
}
