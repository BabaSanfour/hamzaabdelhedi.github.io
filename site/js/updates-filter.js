(function () {
  'use strict';
  const archive = document.querySelector('.updates-page');
  const form = archive?.querySelector('[data-news-controls]');
  if (!form) return;
  const search = form.querySelector('#update-search');
  const category = form.querySelector('#update-category');
  const year = form.querySelector('#update-year');
  const resetBtn = form.querySelector('.news-controls__reset');
  const catsToggle = form.querySelector('[data-news-cats-toggle]');
  const catsLabel = form.querySelector('[data-news-cats-label]');
  const pillsWrap = form.querySelector('#news-category-pills');
  const activeTopicWrap = form.querySelector('[data-news-active-topic]');
  const activeTopicLabel = form.querySelector('[data-news-active-topic-label]');
  const activeTopicClear = form.querySelector('[data-news-active-topic-clear]');
  const archiveResults = archive.querySelector('#news-archive-results');
  const pagination = archive.querySelector('[data-news-pagination]');
  const pills = form.querySelectorAll ? Array.from(form.querySelectorAll('[data-news-category-pill]')) : [];
  const pillIds = new Set(pills.map(pill => pill.dataset.newsCategoryPill).filter(Boolean));
  const items = Array.from(archive.querySelectorAll('[data-news-item]'));
  const groups = Array.from(archive.querySelectorAll('[data-news-year]'));
  const results = archive.querySelector('#updates-results');
  const empty = archive.querySelector('#updates-no-results');
  const pageSize = Math.max(1, Number(form.dataset.pageSize) || 15);
  const topicAliases = JSON.parse(form.dataset.topicAliases || '{}');
  const topicLabels = JSON.parse(form.dataset.topicLabels || '{}');
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const searchable = new Map(items.map(item => [item, normalize(item.textContent + ' ' + item.dataset.topics)]));
  const parsedCategories = new Map(items.map(item => [item, JSON.parse(item.dataset.categories || '[]')]));
  const validCategories = new Set(['all']);
  pills.forEach(pill => { if (pill.dataset.newsCategoryPill) validCategories.add(pill.dataset.newsCategoryPill); });
  if (category && category.options) Array.from(category.options).forEach(option => validCategories.add(option.value));
  items.forEach(item => {
    if (item.dataset.category) validCategories.add(item.dataset.category);
    parsedCategories.get(item).forEach(cat => validCategories.add(cat));
  });
  let selectedCategory = 'all';
  let currentPage = 1;
  let showAll = false;

  function formatCategoryLabel(id) {
    if (Object.prototype.hasOwnProperty.call(topicLabels, id)) return topicLabels[id];
    const pill = pills.find(p => p.dataset.newsCategoryPill === id);
    if (pill) {
      const labelSpan = pill.querySelector ? pill.querySelector('span:not(.news-pill__dot):not(.news-pill__count)') : null;
      if (labelSpan && labelSpan.textContent) return labelSpan.textContent.trim();
    }
    return id.replace(/-/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase());
  }
  function setCategory(value) {
    const next = validCategories.has(value) ? value : 'all';
    selectedCategory = next;
    if (category && category.options) {
      category.value = Array.from(category.options).some(option => option.value === next) ? next : 'all';
    }
  }
  function matchesCategory(item, catValue) {
    return catValue === 'all' || item.dataset.category === catValue || parsedCategories.get(item).includes(catValue);
  }
  function syncPills(baseItems) {
    const isNonPillTopic = selectedCategory !== 'all' && !pillIds.has(selectedCategory);
    pills.forEach(pill => {
      const target = pill.dataset.newsCategoryPill || 'all';
      pill.setAttribute('aria-pressed', String(selectedCategory === target));
      const badge = pill.querySelector ? pill.querySelector('[data-news-pill-count]') : null;
      if (badge) {
        const n = target === 'all' ? baseItems.length : baseItems.filter(item => matchesCategory(item, target)).length;
        badge.textContent = String(n);
      }
    });
    const docLang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '';
    const isFr = /^fr\b/i.test(docLang);
    const isAr = /^ar\b/i.test(docLang);
    if (activeTopicWrap) {
      activeTopicWrap.hidden = !isNonPillTopic;
      if (isNonPillTopic) {
        const label = formatCategoryLabel(selectedCategory);
        if (activeTopicLabel) activeTopicLabel.textContent = label;
        if (activeTopicClear) {
          activeTopicClear.setAttribute(
            'aria-label',
            isAr
              ? `نحّي فلتر الموضوع: ${label}`
              : isFr
                ? `Retirer le filtre de thème : ${label}`
                : `Clear topic filter: ${label}`
          );
        }
      }
    }
    if (catsLabel) {
      catsLabel.textContent = selectedCategory === 'all' || isNonPillTopic
        ? (isAr ? 'الفئات' : isFr ? 'Catégories' : 'Categories')
        : (isAr ? `الفئة: ${formatCategoryLabel(selectedCategory)}` : isFr ? `Catégorie : ${formatCategoryLabel(selectedCategory)}` : `Category: ${formatCategoryLabel(selectedCategory)}`);
    }
    if (catsToggle && catsToggle.classList) {
      catsToggle.classList.toggle('is-filtered', selectedCategory !== 'all' && !isNonPillTopic);
    }
  }
  function focusResults() {
    const target = archiveResults || results;
    if (target && typeof target.focus === 'function') {
      try { target.focus({ preventScroll: true }); } catch (_) { target.focus(); }
    }
  }
  function renderPagination(totalMatching, totalPages) {
    if (!pagination) return;
    if (totalMatching <= pageSize) {
      pagination.hidden = true;
      pagination.textContent = '';
      return;
    }
    pagination.hidden = false;
    pagination.textContent = '';
    const controls = document.createElement('div');
    controls.className = 'news-pagination__pages';

    const makeBtn = (label, { disabled = false, active = false, ariaLabel = '', className = 'news-pagination__btn', onClick }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = className;
      btn.textContent = label;
      if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
      if (disabled) btn.disabled = true;
      if (active) btn.setAttribute('aria-current', 'page');
      btn.addEventListener('click', onClick);
      return btn;
    };

    const docLang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '';
    const isFr = /^fr\b/i.test(docLang);
    const isAr = /^ar\b/i.test(docLang);
    controls.appendChild(makeBtn(isAr ? '→ السابق' : isFr ? '← Préc.' : '← Prev', {
      disabled: showAll || currentPage <= 1,
      ariaLabel: isAr ? 'الصفحة اللي قبلها' : isFr ? 'Page précédente' : 'Previous page',
      className: 'news-pagination__btn news-pagination__nav',
      onClick: () => { showAll = false; currentPage = Math.max(1, currentPage - 1); render(true, true, true); }
    }));

    for (let p = 1; p <= totalPages; p += 1) {
      controls.appendChild(makeBtn(String(p), {
        active: !showAll && p === currentPage,
        ariaLabel: isAr ? `صفحة ${p}` : `Page ${p}`,
        className: 'news-pagination__btn news-pagination__num',
        onClick: () => { showAll = false; currentPage = p; render(true, true, true); }
      }));
    }

    controls.appendChild(makeBtn(isAr ? 'التالي ←' : isFr ? 'Suiv. →' : 'Next →', {
      disabled: showAll || currentPage >= totalPages,
      ariaLabel: isAr ? 'الصفحة اللي بعدها' : isFr ? 'Page suivante' : 'Next page',
      className: 'news-pagination__btn news-pagination__nav',
      onClick: () => { showAll = false; currentPage = Math.min(totalPages, currentPage + 1); render(true, true, true); }
    }));

    pagination.appendChild(controls);

    pagination.appendChild(makeBtn(showAll ? (isAr ? `ورّيني ${pageSize} في الصفحة` : isFr ? `Afficher ${pageSize} par page` : `Show ${pageSize} per page`) : (isAr ? `الكل (${totalMatching})` : isFr ? `Tout afficher (${totalMatching})` : `Show all (${totalMatching})`), {
      className: 'news-pagination__toggle',
      onClick: () => {
        showAll = !showAll;
        if (!showAll) currentPage = 1;
        render(true, !showAll, true);
      }
    }));
  }
  function readLocation() {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') || '';
    let categoryParam = params.get('category') || 'all';
    const alias = categoryParam.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
    if (Object.prototype.hasOwnProperty.call(topicAliases, alias)) categoryParam = topicAliases[alias];
    setCategory(categoryParam);
    const yearParam = params.get('year') || 'all';
    year.value = Array.from(year.options).some(option => option.value === yearParam) ? yearParam : 'all';
    const pageParam = params.get('page');
    if (pageParam === 'all') {
      showAll = true;
      currentPage = 1;
    } else {
      showAll = false;
      const parsed = Number.parseInt(pageParam || '1', 10);
      currentPage = Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
    }
    let anchor;
    try { anchor = decodeURIComponent(location.hash.slice(1)); } catch (_) { anchor = ''; }
    const anchorIndex = anchor ? items.findIndex(item => item.id === anchor) : -1;
    if (anchorIndex !== -1) {
      search.value = '';
      setCategory('all');
      year.value = 'all';
      showAll = false;
      currentPage = Math.floor(anchorIndex / pageSize) + 1;
      if (params.has('q') || params.has('category') || params.has('year') || params.has('page')) {
        const url = new URL(location.href);
        url.searchParams.delete('q');
        url.searchParams.delete('category');
        url.searchParams.delete('year');
        url.searchParams.delete('page');
        history.replaceState(null, '', url);
      }
      return items[anchorIndex];
    }
    return null;
  }
  function render(syncURL, scrollToControls, moveFocusToResults) {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    const baseItems = items.filter(item =>
      words.every(word => searchable.get(item).includes(word)) &&
      (year.value === 'all' || item.dataset.year === year.value)
    );
    const matchingItems = baseItems.filter(item => matchesCategory(item, selectedCategory));
    const totalMatching = matchingItems.length;
    const totalPages = Math.max(1, Math.ceil(totalMatching / pageSize));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const isPaginated = !showAll && totalMatching > pageSize;
    const startIndex = isPaginated ? (currentPage - 1) * pageSize : 0;
    const endIndex = isPaginated ? Math.min(startIndex + pageSize, totalMatching) : totalMatching;
    const pageItems = isPaginated ? matchingItems.slice(startIndex, endIndex) : matchingItems;
    const pageSet = new Set(pageItems);
    const matchingSet = new Set(matchingItems);

    items.forEach(item => { item.hidden = !pageSet.has(item); });

    const docLang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '';
    const isFr = /^fr\b/i.test(docLang);
    const isAr = /^ar\b/i.test(docLang);
    groups.forEach(group => {
      const groupItems = Array.from(group.querySelectorAll('[data-news-item]'));
      const visibleCount = groupItems.filter(item => !item.hidden).length;
      const totalYearMatches = groupItems.filter(item => matchingSet.has(item)).length;
      group.hidden = visibleCount === 0;
      const yearCount = group.querySelector ? group.querySelector('[data-news-year-count]') : null;
      if (yearCount) {
        yearCount.textContent = visibleCount < totalYearMatches
          ? (isAr ? `${visibleCount} من ${totalYearMatches}` : isFr ? `${visibleCount} sur ${totalYearMatches}` : `${visibleCount} of ${totalYearMatches}`)
          : (isAr ? `${visibleCount} أخبار` : isFr ? `${visibleCount} nouvelle${visibleCount === 1 ? '' : 's'}` : `${visibleCount} update${visibleCount === 1 ? '' : 's'}`);
      }
    });
    const hasFilters = Boolean(words.length || selectedCategory !== 'all' || year.value !== 'all');
    if (resetBtn && resetBtn.classList) resetBtn.classList.toggle('is-active', hasFilters);
    if (isPaginated) {
      results.textContent = isAr
        ? `${startIndex + 1}–${endIndex} من ${totalMatching} خبر`
        : isFr
          ? `${startIndex + 1}–${endIndex} sur ${totalMatching} nouvelle${totalMatching === 1 ? '' : 's'}`
          : `${startIndex + 1}–${endIndex} of ${totalMatching} update${totalMatching === 1 ? '' : 's'}`;
      if (archiveResults) archiveResults.setAttribute('aria-label', isAr ? `الأخبار، صفحة ${currentPage} من ${totalPages}` : isFr ? `Nouvelles, page ${currentPage} sur ${totalPages}` : `News updates, page ${currentPage} of ${totalPages} (${startIndex + 1} to ${endIndex} of ${totalMatching})`);
    } else {
      results.textContent = isAr
        ? `${totalMatching} خبر`
        : isFr
          ? `${totalMatching} nouvelle${totalMatching === 1 ? '' : 's'}${hasFilters ? ' trouvée' + (totalMatching === 1 ? '' : 's') : ''}`
          : `${totalMatching} update${totalMatching === 1 ? '' : 's'}${hasFilters ? ' found' : ''}`;
      if (archiveResults) archiveResults.setAttribute('aria-label', isAr ? `الأخبار (${totalMatching})` : isFr ? `Nouvelles (${totalMatching} affichées)` : `News updates (${totalMatching} shown)`);
    }
    empty.hidden = totalMatching !== 0;
    syncPills(baseItems);
    renderPagination(totalMatching, totalPages);
    if (syncURL) {
      const url = new URL(location.href);
      for (const [key, value] of [['q', search.value.trim()], ['category', selectedCategory], ['year', year.value]]) {
        if (value && value !== 'all') url.searchParams.set(key, value); else url.searchParams.delete(key);
      }
      if (showAll && totalMatching > pageSize) url.searchParams.set('page', 'all');
      else if (!showAll && currentPage > 1 && totalMatching > pageSize) url.searchParams.set('page', String(currentPage));
      else url.searchParams.delete('page');
      url.hash = '';
      history.replaceState(null, '', url);
    }
    if (scrollToControls && typeof form.scrollIntoView === 'function') {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (moveFocusToResults) focusResults();
  }
  form.hidden = false;
  const initialTarget = readLocation();
  render(false, false, false);
  if (initialTarget && typeof initialTarget.scrollIntoView === 'function') {
    initialTarget.scrollIntoView({ block: 'start' });
  }
  form.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', () => { currentPage = 1; render(true, false, false); });
  if (category) category.addEventListener('change', () => { setCategory(category.value); currentPage = 1; render(true, false, false); });
  year.addEventListener('change', () => { currentPage = 1; render(true, false, false); });
  if (catsToggle && pillsWrap) {
    catsToggle.addEventListener('click', () => {
      const nextOpen = pillsWrap.dataset.mobileOpen !== 'true';
      pillsWrap.dataset.mobileOpen = String(nextOpen);
      catsToggle.setAttribute('aria-expanded', String(nextOpen));
    });
  }
  if (activeTopicClear) {
    activeTopicClear.addEventListener('click', () => {
      setCategory('all');
      currentPage = 1;
      render(true, false, false);
      const isVisible = el => Boolean(el && el.offsetParent !== null);
      const allPill = pills.find(p => p.dataset.newsCategoryPill === 'all');
      const nextFocus = isVisible(allPill) ? allPill : (isVisible(catsToggle) ? catsToggle : search);
      if (nextFocus && typeof nextFocus.focus === 'function') nextFocus.focus();
    });
  }
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.newsCategoryPill || 'all';
      setCategory(target);
      currentPage = 1;
      render(true, false, false);
    });
  });
  form.addEventListener('reset', event => { event.preventDefault(); search.value = ''; setCategory('all'); year.value = 'all'; currentPage = 1; showAll = false; render(true, false, false); });
  window.addEventListener('popstate', () => { readLocation(); render(false, false, false); });
  window.addEventListener('hashchange', () => {
    const target = readLocation();
    render(false, false, false);
    if (target && typeof target.scrollIntoView === 'function') target.scrollIntoView({ block: 'start' });
  });
}());
