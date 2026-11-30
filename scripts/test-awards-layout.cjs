const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

// Exercise the shipped controller with varied card heights, year boundaries,
// filter/history changes, image reflow, and the single-column breakpoint.
function fixture(query = '') {
  const element = (props = {}) => Object.assign({
    hidden: false, dataset: {}, handlers: {}, style: { removeProperty(key) { delete this[key]; } },
    classList: { add() {}, toggle() {} },
    addEventListener(type, fn) { this.handlers[type] = fn; },
    setAttribute(name, value) { this[name] = value; },
    getClientRects() { return this.hidden ? [] : [{}]; },
    scrollIntoView() { this.scrolled = true; }
  }, props);
  const entries = [
    ['imbizo', 'travel scholarships', 360, 2026],
    ['unique', 'scholarships', 330, 2025],
    ['medicine', 'scholarships', 310, 2024],
    ['rbiq', 'travel', 240, 2024],
    ['esp', 'scholarships', 920, 2024],
    ['cosyne', 'travel', 280, 2024],
    ['circa', 'scholarships', 350, 2023],
    ['main', 'distinctions', 500, 2022]
  ].map(([id, types, height, year]) => {
    const body = element({ offsetHeight: height });
    return element({ id, year, body, dataset: { awardType: types.split(' ')[0], awardTypes: types },
      querySelector: () => body,
      closest(selector) { return selector === '[data-award-type]' ? this : years.find(y => y.year === year); }
    });
  });
  const years = [...new Set(entries.map(entry => entry.year))].map(year => {
    const heading = element({ offsetHeight: 32 });
    return element({ year, heading, querySelector: () => heading,
      querySelectorAll: () => entries.filter(entry => entry.year === year) });
  });
  const buttons = ['all', 'scholarships', 'travel', 'distinctions'].map(type => element({ dataset: { awardFilter: type } }));
  const svg = element({ querySelectorAll: () => [element(), element()] });
  const timeline = element({
    querySelector: () => svg, querySelectorAll: () => [], contains: target => entries.includes(target),
    getBoundingClientRect() { return { width: 1180, height: parseFloat(this.style.height) || 2000, left: 0, top: 0 }; }
  });
  const controls = element(), results = element(), window = element();
  const page = { querySelector(selector) {
    return { '[data-awards-timeline]': timeline, '[data-awards-controls]': controls, '[data-awards-results]': results }[selector];
  }, querySelectorAll(selector) {
    return { '[data-award-filter]': buttons, '[data-award-type]': entries, '.awards-year': years }[selector];
  } };
  const media = { matches: false }, frames = [];
  let url = new URL('https://example.test/awards/' + query), resize;
  const context = { document: { querySelector: () => page, getElementById: id => entries.find(entry => entry.id === id) },
    window, URL, matchMedia: () => media,
    requestAnimationFrame(fn) { frames.push(fn); return frames.length; },
    ResizeObserver: class { constructor(fn) { resize = fn; } observe() {} },
    history: { pushState(_s, _t, value) { url = new URL(value); }, replaceState(_s, _t, value) { url = new URL(value); } }
  };
  window.ResizeObserver = context.ResizeObserver;
  Object.defineProperty(context, 'location', { get: () => url });
  runInNewContext(readFileSync('site/js/awards.js', 'utf8'), context);
  function flush() { let n = 0; while (frames.length) { assert.ok(++n < 20, 'layout settles'); frames.shift()(); } }
  flush();
  return { entries, years, timeline, results, media, resize: () => { resize(); flush(); },
    filter(type) { buttons.find(b => b.dataset.awardFilter === type).handlers.click(); flush(); },
    restore(value) { url = new URL(value, url); window.handlers.popstate(); flush(); },
    visible: () => entries.filter(e => !e.hidden), get url() { return url; } };
}

function assertSafe(f) {
  const bottom = [0, 0];
  let previous = -1;
  f.visible().forEach((entry, index) => {
    const top = parseFloat(entry.style.top), side = Number(entry.dataset.side);
    assert.equal(side, index % 2);
    assert.ok(top > previous, 'chronology runs down the page');
    assert.ok(top >= bottom[side], 'cards in the same column never collide');
    bottom[side] = top + entry.body.offsetHeight + 24;
    previous = top;
  });
  assert.ok(parseFloat(f.timeline.style.height) >= Math.max(...bottom), 'footer clears both columns');
}

test('desktop cards overlap vertically across years without colliding', () => {
  const f = fixture();
  assertSafe(f);
  const [first, second] = f.visible();
  const advance = parseFloat(second.style.top) - parseFloat(first.style.top);
  assert.ok(advance >= first.body.offsetHeight * .5 && advance <= first.body.offsetHeight * .67);
  assert.ok(parseFloat(f.timeline.style.height) < f.entries.reduce((sum, e) => sum + e.body.offsetHeight, 0));
});

test('Imbizo matches both filters, counts once, and filter/history layouts stay safe', () => {
  const f = fixture();
  for (const type of ['scholarships', 'travel', 'distinctions', 'all']) {
    f.filter(type); assertSafe(f);
    assert.equal(f.results.textContent, `${f.visible().length} recognitions`.replace('1 recognitions', '1 recognition'));
    if (type !== 'distinctions') assert.equal(f.visible().filter(e => e.id === 'imbizo').length, 1);
  }
  f.restore('?type=scholarships#imbizo');
  assert.equal(f.url.searchParams.get('type'), 'scholarships');
  assert.equal(f.entries[0].scrolled, true);
  f.restore('?type=distinctions#imbizo');
  assert.equal(f.url.searchParams.has('type'), false);
  assert.equal(f.visible().length, 8);
  assertSafe(f);
});

test('image/text resizing relays out cards and mobile removes the desktop height', () => {
  const f = fixture();
  f.entries[0].body.offsetHeight = 1200; f.resize(); assertSafe(f);
  f.media.matches = true; f.resize();
  assert.equal(f.timeline.style.height, undefined);
  f.filter('travel');
  f.media.matches = false; f.resize(); assertSafe(f);
});
