const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

function fixture(query = '', { pageSize = 15, includeCategorySelect = true, docLang = '', topicLabelsOverride = null } = {}) {
  let focused = null;
  const element = (props = {}) => {
    const el = Object.assign({
      value: '', hidden: false, handlers: {}, attrs: {}, children: [], dataset: {},
      classList: { classes: new Set(), toggle(name, force) { if (force) this.classes.add(name); else this.classes.delete(name); } },
      addEventListener(type, fn) { this.handlers[type] = fn; },
      setAttribute(name, value) { this.attrs[name] = value; },
      appendChild(child) { this.children.push(child); return child; },
      focus() { focused = el; }
    }, props);
    return el;
  };
  const search = element({ id: 'update-search' });
  const category = includeCategorySelect ? element({ options: ['all', 'teaching', 'talks', 'community', 'volunteering', 'artificial-neural-networks', 'convolutional-neural-networks'].map(value => ({ value })) }) : null;
  const year = element({ options: ['all', '2026', '2025'].map(value => ({ value })) });
  const catsLabel = element({ textContent: 'Categories' });
  const catsToggle = element({ attrs: { 'aria-expanded': 'false' } });
  const pillsWrap = element({ dataset: { mobileOpen: 'false' } });
  const activeTopicLabel = element({ textContent: '' });
  const activeTopicClear = element({ textContent: 'Clear topic ×' });
  const activeTopicWrap = element({ hidden: true });
  const archiveResults = element({ id: 'news-archive-results' });
  const pills = ['all', 'teaching', 'talks', 'community'].map(value => {
    const badge = element({ textContent: '' });
    return element({
      dataset: { newsCategoryPill: value },
      querySelector(sel) { return sel === '[data-news-pill-count]' ? badge : null; },
      badge
    });
  });
  const items = [
    element({ id: 'course', textContent: 'Neural models tutorial', dataset: { category: 'teaching', categories: '["teaching","convolutional-neural-networks","artificial-neural-networks"]', topics: 'CNN CNNs Convolutional neural networks', year: '2026' } }),
    element({ id: 'service', textContent: 'Student Q&A', dataset: { category: 'volunteering', categories: '["volunteering","community"]', topics: 'Volunteering', year: '2026' } }),
    element({ id: 'talk', textContent: 'Research presentation', dataset: { category: 'talks', categories: '["talks"]', topics: 'Talk Talks', year: '2025' } })
  ];
  const groups = ['2026', '2025'].map(value => {
    const countEl = element({ textContent: '' });
    return element({
      dataset: { newsYear: value },
      querySelector(sel) { return sel === '[data-news-year-count]' ? countEl : null; },
      querySelectorAll() { return items.filter(item => item.dataset.year === value); },
      countEl
    });
  });
  const form = element({
    hidden: true,
    dataset: {
      pageSize: String(pageSize),
      topicAliases: JSON.stringify({ talk: 'talks', talks: 'talks', teaching: 'teaching', anns: 'artificial-neural-networks', community: 'community' }),
      topicLabels: JSON.stringify(topicLabelsOverride || { 'artificial-neural-networks': 'Artificial neural networks', teaching: 'Teaching', talks: 'Talks', community: 'Community' })
    },
    querySelector(selector) {
      return {
        '#update-search': search,
        '#update-category': category,
        '#update-year': year,
        '[data-news-cats-toggle]': catsToggle,
        '[data-news-cats-label]': catsLabel,
        '#news-category-pills': pillsWrap,
        '[data-news-active-topic]': activeTopicWrap,
        '[data-news-active-topic-label]': activeTopicLabel,
        '[data-news-active-topic-clear]': activeTopicClear
      }[selector];
    },
    querySelectorAll(selector) { return selector === '[data-news-category-pill]' ? pills : []; }
  });
  const pagination = element({ hidden: true });
  const results = element(), empty = element();
  const archive = {
    querySelector(selector) {
      return {
        '[data-news-controls]': form,
        '#news-archive-results': archiveResults,
        '[data-news-pagination]': pagination,
        '#updates-results': results,
        '#updates-no-results': empty
      }[selector];
    },
    querySelectorAll(selector) { return selector === '[data-news-item]' ? items : selector === '[data-news-year]' ? groups : []; }
  };
  let url = new URL('https://example.test/updates/' + query);
  const window = element();
  const context = {
    document: { documentElement: { lang: docLang }, querySelector: () => archive, createElement: tag => element({ tag }) },
    window, URL, URLSearchParams,
    history: { replaceState(_state, _title, value) { url = new URL(value); } }
  };
  Object.defineProperty(context, 'location', { get: () => url });
  runInNewContext(readFileSync('site/js/updates-filter.js', 'utf8'), context);
  return {
    form, search, category, year, pills, groups, items, pagination, results,
    catsToggle, catsLabel, pillsWrap, activeTopicWrap, activeTopicLabel, activeTopicClear, archiveResults,
    get focused() { return focused; },
    get url() { return url; },
    visible: () => items.filter(item => !item.hidden).map(item => item.id)
  };
}

test('historical news category labels and aliases still select the right records', () => {
  const f = fixture('?category=Talk&year=2025');
  assert.equal(f.category.value, 'talks');
  assert.deepEqual(f.visible(), ['talk']);
  f.category.value = 'teaching'; f.category.handlers.change();
  assert.equal(f.url.searchParams.get('category'), 'teaching');
  f.form.handlers.reset({ preventDefault() {} });
  assert.equal(f.visible().length, 3);
  assert.equal(f.url.search, '');
});

test('news uses the same parent matching and alias vocabulary as publications', () => {
  assert.deepEqual(fixture('?category=ANNs').visible(), ['course']);
  assert.deepEqual(fixture('?category=community').visible(), ['service']);
  assert.deepEqual(fixture('?category=Teaching').visible(), ['course']);
  assert.deepEqual(fixture('?category=convolutional-neural-networks').visible(), ['course']);
  assert.equal(fixture('?category=invalid').visible().length, 3);
});

test('anchor link clears stale query parameters while preserving target visibility and hash', () => {
  const f = fixture('?category=Teaching&year=2026#talk');
  assert.equal(f.category.value, 'all');
  assert.equal(f.year.value, 'all');
  assert.equal(f.visible().length, 3);
  assert.equal(f.url.search, '');
  assert.equal(f.url.hash, '#talk');
});

test('quick category pills sync controls, pressed state, URL, pill counts, and year counts', () => {
  const f = fixture('');
  const allPill = f.pills.find(p => p.dataset.newsCategoryPill === 'all');
  const talksPill = f.pills.find(p => p.dataset.newsCategoryPill === 'talks');
  assert.equal(allPill.badge.textContent, '3');
  assert.equal(talksPill.badge.textContent, '1');
  talksPill.handlers.click();
  assert.equal(f.category.value, 'talks');
  assert.equal(talksPill.attrs['aria-pressed'], 'true');
  assert.equal(f.url.searchParams.get('category'), 'talks');
  assert.deepEqual(f.visible(), ['talk']);
  assert.equal(f.groups[1].countEl.textContent, '1 update');
  f.year.value = '2026'; f.year.handlers.change();
  assert.equal(allPill.badge.textContent, '2');
  assert.equal(talksPill.badge.textContent, '0');
});

test('pagination slices items, syncs page URL, supports Show all, and jumps to anchor page', () => {
  const f = fixture('', { pageSize: 2 });
  assert.deepEqual(f.visible(), ['course', 'service']);
  assert.equal(f.pagination.hidden, false);
  assert.equal(f.results.textContent, '1–2 of 3 updates');
  const page2Btn = f.pagination.children[0].children.find(b => b.textContent === '2');
  page2Btn.handlers.click();
  assert.deepEqual(f.visible(), ['talk']);
  assert.equal(f.url.searchParams.get('page'), '2');
  const toggleBtn = f.pagination.children[1];
  toggleBtn.handlers.click();
  assert.deepEqual(f.visible(), ['course', 'service', 'talk']);
  assert.equal(f.url.searchParams.get('page'), 'all');

  const anchored = fixture('?category=Teaching&page=1#talk', { pageSize: 2 });
  assert.deepEqual(anchored.visible(), ['talk']);
  assert.equal(anchored.url.search, '');
  assert.equal(anchored.url.hash, '#talk');
});

test('pill-only mode works without a topic select element', () => {
  const f = fixture('?category=Talk', { includeCategorySelect: false });
  assert.deepEqual(f.visible(), ['talk']);
  const talksPill = f.pills.find(p => p.dataset.newsCategoryPill === 'talks');
  const communityPill = f.pills.find(p => p.dataset.newsCategoryPill === 'community');
  assert.equal(talksPill.attrs['aria-pressed'], 'true');
  communityPill.handlers.click();
  assert.deepEqual(f.visible(), ['service']);
  assert.equal(communityPill.attrs['aria-pressed'], 'true');
  assert.equal(f.url.searchParams.get('category'), 'community');
  f.form.handlers.reset({ preventDefault() {} });
  assert.equal(f.visible().length, 3);
  assert.equal(f.url.search, '');
});

test('non-pill topic filters display explicitly and can be cleared', () => {
  const f = fixture('?category=ANNs', { includeCategorySelect: false });
  assert.deepEqual(f.visible(), ['course']);
  assert.equal(f.activeTopicWrap.hidden, false);
  assert.equal(f.activeTopicLabel.textContent, 'Artificial neural networks');
  assert.equal(f.activeTopicClear.attrs['aria-label'], 'Clear topic filter: Artificial neural networks');
  assert.equal(f.pills.every(p => p.attrs['aria-pressed'] === 'false'), true);
  f.activeTopicClear.handlers.click();
  assert.equal(f.activeTopicWrap.hidden, true);
  assert.equal(f.visible().length, 3);
  assert.equal(f.url.search, '');
  assert.ok(f.focused, 'clearing topic restores focus');
});

test('mobile category toggle expands/collapses pills and reflects selected category', () => {
  const f = fixture('', { includeCategorySelect: false });
  assert.equal(f.pillsWrap.dataset.mobileOpen, 'false');
  assert.equal(f.catsToggle.attrs['aria-expanded'], 'false');
  assert.equal(f.catsLabel.textContent, 'Categories');
  f.catsToggle.handlers.click();
  assert.equal(f.pillsWrap.dataset.mobileOpen, 'true');
  assert.equal(f.catsToggle.attrs['aria-expanded'], 'true');
  const talksPill = f.pills.find(p => p.dataset.newsCategoryPill === 'talks');
  talksPill.handlers.click();
  assert.equal(f.catsLabel.textContent, 'Category: Talks');
  assert.equal(f.catsToggle.classList.classes.has('is-filtered'), true);
});

test('pagination moves keyboard focus deliberately to the results container', () => {
  const f = fixture('', { pageSize: 2, includeCategorySelect: false });
  const page2Btn = f.pagination.children[0].children.find(b => b.textContent === '2');
  page2Btn.handlers.click();
  assert.equal(f.focused, f.archiveResults);
  assert.match(f.archiveResults.attrs['aria-label'], /page 2 of 2/);
  const toggleBtn = f.pagination.children[1];
  toggleBtn.handlers.click();
  assert.equal(f.focused, f.archiveResults);
});

test('localized news filters use localized topic labels and clear-topic aria labels', () => {
  const qc = fixture('?category=ANNs', {
    includeCategorySelect: false,
    docLang: 'fr-CA',
    topicLabelsOverride: { 'artificial-neural-networks': 'Réseaux de neurones artificiels', talks: 'Présentations' }
  });
  assert.equal(qc.activeTopicLabel.textContent, 'Réseaux de neurones artificiels');
  assert.equal(qc.activeTopicClear.attrs['aria-label'], 'Retirer le filtre de thème : Réseaux de neurones artificiels');
  qc.pills.find(p => p.dataset.newsCategoryPill === 'talks').handlers.click();
  assert.equal(qc.catsLabel.textContent, 'Catégorie : Présentations');

  const tn = fixture('?category=ANNs', {
    includeCategorySelect: false,
    docLang: 'ar-TN',
    topicLabelsOverride: { 'artificial-neural-networks': 'الشبكات العصبية الاصطناعية', talks: 'محاضرات' }
  });
  assert.equal(tn.activeTopicLabel.textContent, 'الشبكات العصبية الاصطناعية');
  assert.equal(tn.activeTopicClear.attrs['aria-label'], 'نحّي فلتر الموضوع: الشبكات العصبية الاصطناعية');
  tn.pills.find(p => p.dataset.newsCategoryPill === 'talks').handlers.click();
  assert.equal(tn.catsLabel.textContent, 'الفئة: محاضرات');
});
