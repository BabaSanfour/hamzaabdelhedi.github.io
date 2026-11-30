// DOM-facing behavior tests, without a browser dependency. Rendered layout,
// native disclosure interaction and accessibility still need browser checks.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');
const source = readFileSync('site/js/publications.js', 'utf8');

function fixture(query = '', extraRecords = []) {
  let focused;
  function element(props = {}) {
    const handlers = {};
    return Object.assign({
      hidden: false, open: false, value: '', textContent: '',
      addEventListener(type, fn) { (handlers[type] ||= []).push(fn); },
      emit(type, event = {}) { (handlers[type] || []).forEach(fn => fn(event)); },
      focus() { focused = this; },
      closest() { return null; }
    }, props);
  }
  const groups = Object.entries({
    type: ['journal', 'preprint'], year: ['2026', '2025'],
    keyword: ['eeg', 'meg', 'réseaux & ai', 'artificial-neural-networks', 'convolutional-neural-networks', 'transformers']
  }).map(([key, values]) => {
    const inputs = values.map(value => element({ value, checked: false, nextElementSibling: { textContent: value } }));
    const summary = element(), count = element(), clear = element();
    return element({
      dataset: { filterGroup: key }, tagName: 'DETAILS', inputs, summary, count, clear,
      contains(target) { return target === this || inputs.includes(target) || target === summary || target === clear; },
      querySelectorAll(selector) { return selector === 'input:checked' ? inputs.filter(input => input.checked) : inputs; },
      querySelector(selector) {
        return { summary, '[data-filter-summary]': count, '[data-clear-filter]': clear }[selector]
          || (selector === 'input:checked' ? inputs.find(input => input.checked) : null);
      }
    });
  });
  const wrappers = [
    { type: 'preprint', year: '2026', keywords: 'eeg,meg', search: 'brain trajectories' },
    { type: 'journal', year: '2025', keywords: 'meg,réseaux & ai', search: 'face representations' },
    { type: 'journal', year: '2026', keywords: 'eeg', search: 'clinical brain states' }
  ].concat(extraRecords).map(dataset => element({ dataset }));
  const years = ['2026', '2025'].map(year => element({
    querySelectorAll() { return wrappers.filter(item => item.dataset.year === year); }
  }));
  const search = element(), match = element({ value: 'any' }), results = element();
  const reset = element(), emptyReset = element();
  const empty = element({ contains(button) { return button === emptyReset; } });
  const controls = element({ hidden: true });
  const page = {
    querySelector(selector) {
      return { '#pub-search': search, '#pub-keyword-match': match, '#no-results': empty, '#publications-results': results,
        '#publication-topic-aliases': { textContent: JSON.stringify({
          anns: 'artificial-neural-networks', 'artificial neural networks': 'artificial-neural-networks',
          cnn: 'convolutional-neural-networks', cnns: 'convolutional-neural-networks'
        }) }
      }[selector];
    },
    querySelectorAll(selector) {
      return { '[data-filter-group]': groups, '.publication-wrapper': wrappers, '.publication-year-group': years,
        '.js-publications-reset': [reset, emptyReset], '[data-publication-controls]': [controls] }[selector] || [];
    }
  };
  const entries = [`https://example.test/publications/${query}`];
  let index = 0;
  const window = element();
  const timers = new Map();
  let timerId = 0;
  window.setTimeout = fn => { timers.set(++timerId, fn); return timerId; };
  window.clearTimeout = id => timers.delete(id);
  Object.defineProperty(window, 'location', { get: () => new URL(entries[index]), configurable: true });
  window.history = {
    state: null,
    replaceState(_state, _title, url) { entries[index] = String(url); },
    pushState(_state, _title, url) { entries.splice(index + 1); entries.push(String(url)); index += 1; }
  };
  const document = element({ readyState: 'complete',
    querySelector: selector => selector === '.publications-page' ? page : null, querySelectorAll: () => [] });
  Object.defineProperty(document, 'activeElement', { get: () => focused });
  runInNewContext(source, { document, window, URL, URLSearchParams });
  return {
    groups, wrappers, years, search, match, results, reset, emptyReset, empty, controls, window, document, entries,
    get focused() { return focused; },
    get params() { return window.location.searchParams; },
    flushTimers() { const pending = [...timers.values()]; timers.clear(); pending.forEach(fn => fn()); },
    visible() { return wrappers.filter(item => !item.hidden).map(item => item.dataset.search); },
    select(key, value, checked = true) {
      const group = groups.find(item => item.dataset.filterGroup === key);
      group.inputs.find(input => input.value === value).checked = checked;
      group.emit('change');
    },
    navigate(step) { index += step; window.emit('popstate'); }
  };
}

test('plain archive is complete with compact filters collapsed', () => {
  const f = fixture();
  assert.equal(f.visible().length, 3);
  assert.ok(f.groups.every(group => !group.open));
  assert.equal(f.controls.hidden, false);
  assert.equal(f.results.textContent, '3 of 3 publications shown');
  assert.equal(f.entries.length, 1);
});

test('search matches every term in any order, retaining partial-word matching', () => {
  const f = fixture('?q=traject+brain');
  assert.deepEqual(f.visible(), ['brain trajectories']);
  f.search.value = 'brain missing';
  f.search.emit('input');
  assert.deepEqual(f.visible(), []);
  assert.equal(f.results.textContent, '0 of 3 publications shown');
  assert.equal(f.empty.hidden, false);
});

test('search folds accents and Unicode forms in metadata and queries', () => {
  const record = { type: 'journal', year: '2026', keywords: 'meg',
    search: 'Étude des réseaux — Philipp Thölke — MEG' };
  for (const query of ['tholke reseaux', 'RÉSEAUX THÖLKE', 're\u0301seaux tho\u0308lke']) {
    const f = fixture(`?q=${encodeURIComponent(query)}`, [record]);
    assert.deepEqual(f.visible(), [record.search]);
    assert.equal(f.search.value, query);
    assert.equal(f.params.get('q'), query);
  }
  assert.deepEqual(fixture('?q=bráín').visible(), ['brain trajectories', 'clinical brain states']);
});

test('search tolerates punctuation and spacing, and still intersects other filters', () => {
  const record = { type: 'journal', year: '2025', keywords: 'meg', search: 'Task-optimized neural networks Hamza Abdelhedi' };
  const f = fixture('?q=Abdelhedi%20%20task-optimized&year=2025&keyword=meg', [record]);
  assert.deepEqual(f.visible(), [record.search]);
  f.select('year', '2025', false);
  f.select('year', '2026');
  assert.deepEqual(f.visible(), []);
  f.reset.emit('click');
  f.search.value = '  — / ,  ';
  f.search.emit('input');
  assert.equal(f.visible().length, 4);
});

test('shared multi-select URL restores controls, matching, year groups and selection summaries', () => {
  const f = fixture('?type=preprint&type=journal&year=2026&keyword=eeg&keyword=meg&match=all');
  assert.deepEqual(f.visible(), ['brain trajectories']);
  assert.equal(f.groups[1].count.textContent, '2026');
  assert.equal(f.groups[2].count.textContent, '2 selected');
  assert.equal(f.years[1].hidden, true);
  assert.equal(f.groups[0].count.textContent, '2 selected');
  f.match.value = 'any';
  f.groups[2].emit('change');
  assert.equal(f.visible().length, 2);
  assert.equal(f.params.has('match'), false);
  assert.equal(fixture(f.window.location.search).visible().length, 2);
});

test('URL decoding and invalid/duplicate values are normalized without losing unrelated state', () => {
  const f = fixture('?keyword=r%C3%A9seaux+%26+ai&keyword=r%C3%A9seaux+%26+ai&type=invalid&year=1900&match=invalid&utm_source=profile#papers');
  assert.deepEqual(f.visible(), ['face representations']);
  assert.deepEqual(f.params.getAll('keyword'), ['réseaux & ai']);
  assert.equal(f.params.has('type'), false);
  assert.equal(f.params.has('year'), false);
  assert.equal(f.params.has('match'), false);
  assert.equal(f.params.get('utm_source'), 'profile');
  assert.equal(f.window.location.hash, '#papers');
});

test('typing is one history step; filter changes and Back/Forward restore results', () => {
  const f = fixture();
  f.search.value = 'bra'; f.search.emit('input');
  f.search.value = 'brain'; f.search.emit('input');
  assert.equal(f.entries.length, 2);
  assert.equal(f.params.get('q'), 'brain');
  assert.equal(f.visible().length, 2);
  f.select('type', 'preprint');
  assert.deepEqual(f.visible(), ['brain trajectories']);
  f.navigate(-1);
  assert.equal(f.visible().length, 2);
  assert.equal(f.search.value, 'brain');
  f.navigate(-1);
  assert.equal(f.visible().length, 3);
  assert.equal(f.search.value, '');
  f.navigate(1);
  assert.equal(f.params.get('q'), 'brain');
  assert.equal(f.visible().length, 2);
});

test('returning with cached form values restores the URL and filter summaries', () => {
  const f = fixture('?year=2025');
  f.search.value = 'stale browser-restored value';
  f.groups[1].inputs.forEach(input => { input.checked = false; });
  f.window.emit('pageshow');
  assert.equal(f.search.value, '');
  assert.equal(f.groups[1].count.textContent, '2025');
  assert.deepEqual(f.visible(), ['face representations']);
});

test('per-group clearing and empty-state reset update URL and keep focus usable', () => {
  const f = fixture('?year=2025&keyword=eeg&match=all');
  assert.equal(f.empty.hidden, false);
  f.groups[2].clear.emit('click');
  assert.equal(f.params.has('keyword'), false);
  assert.equal(f.visible().length, 1);
  f.search.value = 'no such paper'; f.search.emit('input');
  f.emptyReset.emit('click');
  assert.equal(f.params.size, 0);
  assert.equal(f.visible().length, 3);
  assert.equal(f.focused, f.search);
  f.navigate(-1);
  assert.equal(f.empty.hidden, false);
});

test('filter popovers close on Escape, outside click, focus departure, or opening another filter', () => {
  const f = fixture('?year=2025');
  const [type, year, keyword] = f.groups;
  year.open = true;
  year.emit('keydown', { key: 'Escape', preventDefault() {}, stopPropagation() {} });
  assert.equal(year.open, false);
  assert.equal(f.focused, year.summary);
  assert.equal(f.params.get('year'), '2025');
  type.open = true;
  keyword.open = true; keyword.emit('toggle');
  assert.equal(type.open, false);
  f.document.emit('click', { target: keyword.inputs[0] });
  assert.equal(keyword.open, true);
  f.document.emit('click', { target: f.search });
  assert.equal(keyword.open, false);
  year.open = true;
  f.document.emit('focusin', { target: f.search });
  assert.equal(year.open, false);
});


test('summary activation closes siblings immediately, without waiting for toggle', () => {
  const f = fixture();
  const activate = group => group.summary.emit('click', { preventDefault() {} });
  activate(f.groups[0]);
  assert.equal(f.groups[0].open, true);
  activate(f.groups[1]);
  assert.deepEqual(f.groups.map(group => group.open), [false, true, false]);
  activate(f.groups[2]);
  assert.deepEqual(f.groups.map(group => group.open), [false, false, true]);
  activate(f.groups[2]);
  assert.ok(f.groups.every(group => !group.open));
});

test('mouse departure dismisses after a grace period, re-entry cancels, and focused options return focus', () => {
  const f = fixture();
  const group = f.groups[0];
  group.open = true;
  group.emit('pointerleave', { pointerType: 'mouse' });
  assert.equal(group.open, true);
  group.emit('pointerenter'); f.flushTimers();
  assert.equal(group.open, true);
  group.inputs[0].focus();
  group.emit('pointerleave', { pointerType: 'mouse' }); f.flushTimers();
  assert.equal(group.open, false);
  assert.equal(f.focused, group.summary);
});

test('keyboard and touch do not auto-dismiss; returning to mouse resumes departure behavior', () => {
  const f = fixture();
  const group = f.groups[0];
  group.open = true;
  group.emit('keydown', { key: 'Tab' });
  group.emit('pointerleave', { pointerType: 'mouse' }); f.flushTimers();
  assert.equal(group.open, true);
  group.emit('pointerdown');
  group.emit('pointerleave', { pointerType: 'touch' }); f.flushTimers();
  assert.equal(group.open, true);
  group.emit('pointerleave', { pointerType: 'mouse' }); f.flushTimers();
  assert.equal(group.open, false);
});

test('legacy aliases select the canonical parent and include CNN/transformer descendants', () => {
  const records = [
    { type: 'preprint', year: '2026', keywords: 'convolutional-neural-networks,artificial-neural-networks,eeg', search: 'CNN paper' },
    { type: 'preprint', year: '2026', keywords: 'transformers,artificial-neural-networks,meg', search: 'Transformer paper' },
    { type: 'journal', year: '2025', keywords: 'artificial-neural-networks', search: 'General ANN review' }
  ];
  const f = fixture('?keyword=ANNs&keyword=Artificial+Neural+Networks', records);
  assert.deepEqual(f.params.getAll('keyword'), ['artificial-neural-networks']);
  assert.deepEqual(f.visible(), ['CNN paper', 'Transformer paper', 'General ANN review']);
  const specific = fixture('?keyword=CNNs', records);
  assert.deepEqual(specific.visible(), ['CNN paper']);
  assert.equal(specific.params.get('keyword'), 'convolutional-neural-networks');
  const combined = fixture('?keyword=ANNs&keyword=eeg&match=all', records);
  assert.deepEqual(combined.visible(), ['CNN paper']);
});

function citationFixture({ failClipboard = false } = {}) {
  let click, copied, focused;
  const status = { textContent: '' };
  const fallback = { hidden: true, value: '', focus() { focused = this; }, select() {} };
  const scope = { querySelector: selector => ({ '[data-citation-status]': status, '[data-citation-fallback]': fallback })[selector] };
  const link = { tagName: 'A', href: '/assets/citations/example.bib',
    dataset: { copyBibtex: '@article{example, title={Example}}' }, closest: () => scope };
  const document = {
    readyState: 'complete', querySelector: () => null, querySelectorAll: () => [link],
    addEventListener(name, fn) { if (name === 'click') click = fn; },
    createElement: () => ({ style: {}, setAttribute() {}, select() {}, remove() {} }),
    body: { appendChild() {} }, execCommand: () => false
  };
  const navigator = { clipboard: { writeText(value) {
    if (failClipboard) return Promise.reject(new Error('Clipboard unavailable'));
    copied = value;
    return Promise.resolve();
  } } };
  runInNewContext(source, { document, navigator });
  return {
    link, status, fallback,
    get copied() { return copied; }, get focused() { return focused; },
    async click(modifiers = {}) {
      let prevented = false;
      click({ target: { closest: () => link }, preventDefault() { prevented = true; }, ...modifiers });
      await new Promise(resolve => setImmediate(resolve));
      return prevented;
    }
  };
}

test('Cite copies once while retaining a real citation destination and modified-click navigation', async () => {
  const f = citationFixture();
  assert.equal(await f.click({ metaKey: true }), false);
  assert.equal(f.copied, undefined);
  assert.equal(await f.click(), true);
  assert.equal(f.copied, f.link.dataset.copyBibtex);
  assert.equal(f.status.textContent, 'Citation copied.');
  assert.equal(f.link.href, '/assets/citations/example.bib');
});

test('Cite exposes a selectable citation if clipboard access fails', async () => {
  const f = citationFixture({ failClipboard: true });
  assert.equal(await f.click(), true);
  assert.equal(f.fallback.hidden, false);
  assert.equal(f.fallback.value, f.link.dataset.copyBibtex);
  assert.equal(f.focused, f.fallback);
  assert.match(f.status.textContent, /copy it manually/);
});
