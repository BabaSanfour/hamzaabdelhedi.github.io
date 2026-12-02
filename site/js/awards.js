(() => {
  'use strict';
  const page = document.querySelector('.awards-page');
  if (!page) return;
  const timeline = page.querySelector('[data-awards-timeline]');
  const controls = page.querySelector('[data-awards-controls]');
  const buttons = [...page.querySelectorAll('[data-award-filter]')];
  const entries = [...page.querySelectorAll('[data-award-type]')];
  const years = [...page.querySelectorAll('.awards-year')];
  const svg = timeline.querySelector('svg');
  const paths = [...svg.querySelectorAll('path')];
  const results = page.querySelector('[data-awards-results]');
  const types = new Set(buttons.map(button => button.dataset.awardFilter));
  const narrow = matchMedia('(max-width: 900px)');
  let drawFrame = 0;
  const matchesType = (entry, type) => type === 'all' ||
    (entry.dataset.awardTypes || entry.dataset.awardType).split(/\s+/).includes(type);

  function layoutTimeline() {
    timeline.classList.toggle('is-staggered', !narrow.matches);
    if (narrow.matches) {
      timeline.style.removeProperty('height');
      return;
    }
    const columnBottom = [0, 0];
    let cursor = 0;
    let previousTop = null;
    years.filter(year => !year.hidden).forEach(year => {
      const heading = year.querySelector('h2');
      const headingTop = previousTop === null ? 0 :
        Math.max(previousTop + 56, cursor - heading.offsetHeight - 16);
      heading.style.top = `${Math.round(headingTop)}px`;
      cursor = headingTop + heading.offsetHeight + 16;
      [...year.querySelectorAll('[data-award-type]')].filter(entry => !entry.hidden).forEach(entry => {
        const side = Number(entry.dataset.side);
        const top = Math.round(Math.max(cursor, columnBottom[side]));
        entry.style.top = `${top}px`;
        const height = entry.querySelector('.award-entry__body').offsetHeight;
        columnBottom[side] = top + height + 24;
        previousTop = top;
        cursor = top + Math.max(80, height * .6);
      });
    });
    timeline.style.height = `${Math.ceil(Math.max(...columnBottom))}px`;
  }

  function drawRoad() {
    drawFrame = 0;
    layoutTimeline();
    const bounds = timeline.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const stops = [...timeline.querySelectorAll('[data-road-stop]')]
      .filter(stop => stop.getClientRects().length)
      .map(stop => {
        const rect = stop.getBoundingClientRect();
        return {
          x: narrow.matches ? 18 : rect.left + rect.width / 2 - bounds.left,
          y: rect.top + rect.height / 2 - bounds.top
        };
      });
    if (!stops.length) return;
    let path = `M ${stops[0].x} ${stops[0].y}`;
    for (let i = 1; i < stops.length; i += 1) {
      const previous = stops[i - 1];
      const next = stops[i];
      const middle = (previous.y + next.y) / 2;
      path += ` C ${previous.x} ${middle}, ${next.x} ${middle}, ${next.x} ${next.y}`;
    }
    svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    paths.forEach(element => element.setAttribute('d', path));
  }
  function scheduleDraw() {
    if (!drawFrame) drawFrame = requestAnimationFrame(drawRoad);
  }
  function render(type) {
    let visible = 0;
    entries.forEach(entry => {
      entry.hidden = !matchesType(entry, type);
      if (!entry.hidden) entry.dataset.side = String(visible++ % 2);
    });
    years.forEach(year => {
      year.hidden = ![...year.querySelectorAll('[data-award-type]')].some(entry => !entry.hidden);
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.awardFilter === type)));
    const docLang = ((document.documentElement && document.documentElement.lang) || '').toLowerCase();
    const isFr = docLang.startsWith('fr');
    const isAr = docLang.startsWith('ar');
    results.textContent = isAr
      ? `${visible} تتويج ومنحة`
      : isFr
        ? `${visible} distinction${visible === 1 ? '' : 's'}`
        : `${visible} recognition${visible === 1 ? '' : 's'}`;
    scheduleDraw();
  }
  function anchorTarget() {
    try {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      return target && timeline.contains(target) ? target : null;
    } catch (_) { return null; }
  }
  function restore() {
    const url = new URL(location.href);
    const requested = url.searchParams.get('type');
    let type = types.has(requested) ? requested : 'all';
    const target = anchorTarget();
    if (target && type !== 'all') {
      const record = target.closest('[data-award-type]');
      const year = target.closest('.awards-year');
      const matches = record ? matchesType(record, type) :
        [...year.querySelectorAll('[data-award-type]')].some(entry => matchesType(entry, type));
      if (!matches) type = 'all';
    }
    if (type === 'all') url.searchParams.delete('type');
    else url.searchParams.set('type', type);
    if (url.href !== location.href) history.replaceState(null, '', url);
    render(type);
    if (target) requestAnimationFrame(() => target.scrollIntoView({block: 'start', behavior: 'instant'}));
  }
  controls.hidden = false;
  timeline.classList.add('is-enhanced');
  buttons.forEach(button => button.addEventListener('click', () => {
    const type = button.dataset.awardFilter;
    const url = new URL(location.href);
    if (type === 'all') url.searchParams.delete('type');
    else url.searchParams.set('type', type);
    url.hash = '';
    if (url.href !== location.href) history.pushState(null, '', url);
    render(type);
  }));
  window.addEventListener('popstate', restore);
  window.addEventListener('hashchange', restore);
  window.addEventListener('resize', scheduleDraw);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleDraw);
    observer.observe(timeline);
    entries.forEach(entry => observer.observe(entry.querySelector('.award-entry__body')));
  }
  if (document.fonts) document.fonts.ready.then(scheduleDraw);
  restore();
})();
