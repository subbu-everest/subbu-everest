const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('home page shows the Hi there! message', () => {
  assert.match(html, /<h1>Hi there!<\/h1>/);
});

test('message is centred horizontally and vertically in the full viewport', () => {
  assert.match(html, /html,\s*body\s*{[^}]*height:\s*100%/);
  assert.match(html, /body\s*{[^}]*display:\s*flex/);
  assert.match(html, /body\s*{[^}]*align-items:\s*center/);
  assert.match(html, /body\s*{[^}]*justify-content:\s*center/);
  assert.match(html, /margin:\s*0/);
});

test('clicking the message moves it to a random place within the viewport', () => {
  const vm = require('node:vm');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const vw = 800, vh = 600, w = 100, h = 40;
  let handler;
  const h1 = {
    style: {},
    addEventListener: (type, fn) => { if (type === 'click') handler = fn; },
    getBoundingClientRect() {
      const m = /translate\(([-\d.e]+)px, ([-\d.e]+)px\)/.exec(this.style.transform || '');
      const dx = m ? Number(m[1]) : 0, dy = m ? Number(m[2]) : 0;
      return { left: (vw - w) / 2 + dx, top: (vh - h) / 2 + dy, width: w, height: h };
    },
  };
  const ctx = {
    Math: Object.assign(Object.create(Math), { random: () => 0 }),
    document: { querySelector: () => h1, documentElement: { clientWidth: vw, clientHeight: vh } },
  };
  vm.createContext(ctx);
  vm.runInContext(script, ctx);
  assert.equal(typeof handler, 'function');

  const rands = [[0, 0], [1, 1], [0.5, 0.25]];
  for (const [rx, ry] of rands) {
    const seq = [rx, ry];
    ctx.Math.random = () => seq.shift();
    const before = h1.getBoundingClientRect();
    handler();
    const r = h1.getBoundingClientRect();
    assert.ok(r.left >= 0 && r.left + w <= vw && r.top >= 0 && r.top + h <= vh);
    assert.equal(r.left, rx * (vw - w));
    assert.equal(r.top, ry * (vh - h));
    assert.notDeepEqual([r.left, r.top], [before.left, before.top]);
  }
});
