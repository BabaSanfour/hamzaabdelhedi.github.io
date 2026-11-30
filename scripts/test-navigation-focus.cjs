const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');

function fixture() {
  const handlers = {};
  const document = {
    activeElement: null,
    addEventListener(name, fn) { (handlers[name] ||= []).push(fn); },
    querySelectorAll() { return []; }
  };
  function node(tagName = 'BUTTON', parentElement = null) {
    const classes = new Set();
    return {
      tagName, parentElement, open: false, listeners: {}, attrs: {},
      classList: { add: x => classes.add(x), remove: x => classes.delete(x), contains: x => classes.has(x) },
      // Reproduce Chrome's nonempty rectangles inside a closed details element.
      getClientRects: () => [{}],
      setAttribute(name, value) { this.attrs[name] = value; },
      addEventListener(name, fn) { this.listeners[name] = fn; },
      focus() { document.activeElement = this; },
      contains(other) { for (let n = other; n; n = n.parentElement) if (n === this) return true; return false; }
    };
  }
  const body = node('BODY');
  const menu = node('NAV', body);
  const open = node('BUTTON', body);
  const close = node('BUTTON', menu);
  const primary = node('A', menu);
  const details = node('DETAILS', menu);
  const summary = node('SUMMARY', details);
  const hiddenLink = node('A', details);
  details.querySelector = () => summary;
  menu.querySelectorAll = selector => selector === 'a' ? [primary, hiddenLink] : [close, primary, summary, hiddenLink];
  menu.querySelector = () => primary;
  const mapping = { body, '.nav-button': open, '.nav__icon-close': close, '.main-nav': menu, '.nav-more': details };
  document.querySelector = selector => mapping[selector] || null;
  const desktop = { matches: false, addEventListener(name, fn) { this.change = fn; } };
  const context = { document, window: { matchMedia: () => desktop }, Map, Array };
  vm.runInNewContext(fs.readFileSync('site/js/common.js', 'utf8'), context);
  handlers.DOMContentLoaded[0]();
  open.listeners.click();
  function key(target, name, shiftKey = false) {
    target.focus();
    const event = { key: name, shiftKey, prevented: false, preventDefault() { this.prevented = true; } };
    handlers.keydown.forEach(fn => fn(event));
    return event;
  }
  return { document, close, primary, details, summary, hiddenLink, open, desktop, key };
}

test('collapsed More excludes hidden links from both ends of the focus loop', () => {
  const f = fixture();
  assert.equal(f.document.activeElement, f.close);
  assert.equal(f.key(f.summary, 'Tab').prevented, true);
  assert.equal(f.document.activeElement, f.close);
  assert.equal(f.key(f.close, 'Tab', true).prevented, true);
  assert.equal(f.document.activeElement, f.summary);
});

test('expanded More includes its links; Escape and desktop transition restore usable focus', () => {
  const f = fixture();
  f.details.open = true;
  assert.equal(f.key(f.summary, 'Tab').prevented, false);
  f.key(f.hiddenLink, 'Tab');
  assert.equal(f.document.activeElement, f.close);
  f.key(f.close, 'Tab', true);
  assert.equal(f.document.activeElement, f.hiddenLink);
  f.key(f.hiddenLink, 'Escape');
  assert.equal(f.document.activeElement, f.open);
  assert.equal(f.open.attrs['aria-expanded'], 'false');
  f.open.listeners.click();
  f.desktop.matches = true;
  f.desktop.change();
  assert.equal(f.document.activeElement, f.primary);
  assert.equal(f.open.attrs['aria-expanded'], 'false');
});
