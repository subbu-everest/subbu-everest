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
