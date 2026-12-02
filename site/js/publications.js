(function () {
  'use strict';

  function initPublicationPreviews() {
    const dialog = document.querySelector('#publication-figure-preview');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    const content = dialog.querySelector('[data-publication-preview-content]');
    let opener;
    let previousOverflow;

    document.addEventListener('click', (event) => {
      const link = event.target.closest('[data-publication-figure]');
      if (!link || event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const template = document.getElementById(`publication-figure-template-${link.dataset.publicationFigure}`);
      if (!template?.content) return;
      event.preventDefault();
      opener = link;
      content.replaceChildren(template.content.cloneNode(true));
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    dialog.querySelector('[data-close-publication-preview]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = previousOverflow;
      content.replaceChildren();
      opener?.focus({ preventScroll: true });
    });
  }

  function initPublicationFilters() {
    const page = document.querySelector('.publications-page');
    if (!page) return;

    const searchInput = page.querySelector('#pub-search');
    const groups = Array.from(page.querySelectorAll('[data-filter-group]'));
    const keywordMatch = page.querySelector('#pub-keyword-match');
    const aliases = JSON.parse(page.querySelector('#publication-topic-aliases')?.textContent || '{}');
    const topicId = (value) => {
      const key = value.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
      return Object.prototype.hasOwnProperty.call(aliases, key) ? aliases[key] : value;
    };
    const wrappers = Array.from(page.querySelectorAll('.publication-wrapper'));
    const yearGroups = Array.from(page.querySelectorAll('.publication-year-group'));
    const noResults = page.querySelector('#no-results');
    const results = page.querySelector('#publications-results');
    if (!searchInput || groups.length !== 3 || !keywordMatch) return;

    const normalizeSearch = value => value.normalize('NFKD').toLowerCase()
      .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const searchableText = new Map(wrappers.map(wrapper => [
      wrapper, normalizeSearch(wrapper.dataset.search || '')
    ]));

    function readLocation() {
      const params = new URLSearchParams(window.location.search);
      searchInput.value = params.get('q') || '';
      groups.forEach((group) => {
        const key = group.dataset.filterGroup;
        const values = params.getAll(key).map(value => key === 'keyword' ? topicId(value) : value);
        group.querySelectorAll('input').forEach((input) => {
          input.checked = values.includes(input.value);
        });
      });
      keywordMatch.value = params.get('match') === 'all' ? 'all' : 'any';
    }

    function syncLocation(selected, mode) {
      const url = new URL(window.location.href);
      ['q', 'type', 'year', 'keyword', 'match'].forEach((key) => url.searchParams.delete(key));
      if (searchInput.value.trim()) url.searchParams.set('q', searchInput.value.trim());
      groups.forEach((group) => {
        const key = group.dataset.filterGroup;
        selected[key].forEach((value) => url.searchParams.append(key, value));
      });
      if (keywordMatch.value === 'all') url.searchParams.set('match', 'all');
      if (url.href !== window.location.href) {
        window.history[mode === 'push' ? 'pushState' : 'replaceState'](window.history.state, '', url);
      }
    }

    function applyFilters(historyMode = 'replace') {
      const docLang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '';
      const isFr = /^fr\b/i.test(docLang);
      const isAr = /^ar\b/i.test(docLang);
      const searchTerms = normalizeSearch(searchInput.value).split(/\s+/).filter(Boolean);
      const selected = {};
      groups.forEach((group) => {
        const checked = Array.from(group.querySelectorAll('input:checked'));
        selected[group.dataset.filterGroup] = checked.map((input) => input.value);
        group.querySelector('[data-filter-summary]').textContent = checked.length && (checked.length > 1 || group.dataset.filterGroup !== 'year')
          ? (isAr ? `${checked.length} مختارين` : isFr ? `${checked.length} sélectionné${checked.length > 1 ? 's' : ''}` : `${checked.length} selected`)
          : checked[0]?.nextElementSibling.textContent.trim() || (isAr ? 'الكل' : isFr ? 'Tout' : 'All');
      });
      let visibleCount = 0;
      wrappers.forEach((wrapper) => {
        const keywords = (wrapper.dataset.keywords || '').split(',').filter(Boolean);
        const matches = searchTerms.every(term => searchableText.get(wrapper).includes(term))
          && (!selected.type.length || selected.type.includes(wrapper.dataset.type))
          && (!selected.year.length || selected.year.includes(wrapper.dataset.year))
          && (!selected.keyword.length || (keywordMatch.value === 'all'
            ? selected.keyword.every((keyword) => keywords.includes(keyword))
            : selected.keyword.some((keyword) => keywords.includes(keyword))));
        wrapper.hidden = !matches;
        if (matches) visibleCount += 1;
      });
      yearGroups.forEach((group) => {
        group.hidden = !Array.from(group.querySelectorAll('.publication-wrapper')).some((wrapper) => !wrapper.hidden);
      });
      if (noResults) noResults.hidden = visibleCount !== 0;
      if (results) {
        results.textContent = isAr
          ? `${visibleCount} من ${wrappers.length} منشور`
          : isFr
            ? `${visibleCount} sur ${wrappers.length} publications affichées`
            : `${visibleCount} of ${wrappers.length} publications shown`;
      }
      syncLocation(selected, historyMode);
    }

    let editingSearch = false;
    searchInput.addEventListener('input', () => {
      applyFilters(editingSearch ? 'replace' : 'push');
      editingSearch = true;
    });
    searchInput.addEventListener('blur', () => { editingSearch = false; });
    function commitFilters() {
      editingSearch = false;
      applyFilters('push');
    }
    const dismissTimers = new Map();
    let keyboardInteraction = false;
    function cancelDismiss(group) {
      window.clearTimeout(dismissTimers.get(group));
      dismissTimers.delete(group);
    }
    function closeFilter(group, restoreFocus = false) {
      cancelDismiss(group);
      if (restoreFocus && group.contains(document.activeElement)) {
        group.querySelector('summary').focus({ preventScroll: true });
      }
      group.open = false;
    }
    function closeOthers(active) {
      groups.forEach((group) => { if (group !== active) closeFilter(group); });
    }
    groups.forEach((group) => {
      group.querySelector('summary').addEventListener('click', (event) => {
        event.preventDefault();
        const opening = !group.open;
        closeOthers(group);
        cancelDismiss(group);
        group.open = opening;
      });
      group.addEventListener('pointerdown', () => { keyboardInteraction = false; });
      group.addEventListener('pointerenter', () => cancelDismiss(group));
      group.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse' || keyboardInteraction) return;
        cancelDismiss(group);
        dismissTimers.set(group, window.setTimeout(() => {
          if (!keyboardInteraction) closeFilter(group, true);
        }, 250));
      });
      group.addEventListener('toggle', () => {
        if (group.open) closeOthers(group);
        else cancelDismiss(group);
      });
      group.addEventListener('change', commitFilters);
      group.querySelector('[data-clear-filter]').addEventListener('click', () => {
        group.querySelectorAll('input').forEach((input) => { input.checked = false; });
        commitFilters();
      });
      group.addEventListener('keydown', (event) => {
        keyboardInteraction = true;
        cancelDismiss(group);
        if (event.key === 'Escape' && group.tagName === 'DETAILS' && group.open) {
          event.preventDefault();
          event.stopPropagation();
          closeFilter(group);
          group.querySelector('summary').focus();
        }
      });
    });
    document.addEventListener('click', (event) => {
      groups.forEach((group) => { if (!group.contains(event.target)) closeFilter(group); });
    });
    document.addEventListener('focusin', (event) => {
      groups.forEach((group) => { if (!group.contains(event.target)) closeFilter(group); });
    });
    page.querySelectorAll('.js-publications-reset').forEach((button) => {
      button.addEventListener('click', () => {
        searchInput.value = '';
        groups.forEach((group) => group.querySelectorAll('input').forEach((input) => { input.checked = false; }));
        keywordMatch.value = 'any';
        if (noResults?.contains(button)) searchInput.focus();
        commitFilters();
      });
    });
    function restoreFilters() {
      editingSearch = false;
      readLocation();
      applyFilters();
    }
    window.addEventListener('popstate', restoreFilters);
    window.addEventListener('pageshow', restoreFilters);
    readLocation();
    applyFilters();
    page.querySelectorAll('[data-publication-controls]').forEach((control) => { control.hidden = false; });
  }

  function copyCitation(button) {
    const citation = button.dataset.copyBibtex;
    if (!citation) return;

    const card = button.closest('[data-citation-scope]');
    const status = card?.querySelector('[data-citation-status]');
    const fallback = card?.querySelector('[data-citation-fallback]');
    const announce = (message) => {
      if (status) status.textContent = message;
    };

    const docLang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '';
    const isFr = /^fr\b/i.test(docLang);
    const isAr = /^ar\b/i.test(docLang);
    const copiedMsg = isAr ? 'الـ BibTeX تنسخ.' : isFr ? 'Citation copiée.' : 'Citation copied.';
    const failedMsg = isAr ? 'ما نجمتش ننسخ. حدّد النصّ لوطة وانسخو وحدك.' : isFr ? 'Échec de la copie. Sélectionne la citation ci-dessous pour la copier.' : 'Copy failed. Select the citation below to copy it manually.';

    const showFallback = () => {
      if (fallback) {
        fallback.value = citation;
        fallback.hidden = false;
        fallback.focus();
        fallback.select();
      }
      announce(failedMsg);
    };

    const copyWithLegacyApi = () => {
      const focused = document.activeElement;
      const textarea = document.createElement('textarea');
      try {
        textarea.value = citation;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        return document.execCommand('copy');
      } catch (error) {
        return false;
      } finally {
        textarea.remove();
        focused?.focus({ preventScroll: true });
      }
    };

    const clipboard = navigator.clipboard;
    if (clipboard?.writeText) {
      clipboard.writeText(citation)
        .then(() => announce(copiedMsg))
        .catch(() => {
          if (copyWithLegacyApi()) announce(copiedMsg);
          else showFallback();
        });
    } else if (copyWithLegacyApi()) {
      announce(copiedMsg);
    } else {
      showFallback();
    }
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-copy-bibtex]');
    if (!button) return;
    if (button.tagName === 'A' && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    copyCitation(button);
  });

  function initPublications() {
    initPublicationPreviews();
    initPublicationFilters();
    document.querySelectorAll('[data-copy-bibtex]').forEach((button) => { button.hidden = false; });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPublications, { once: true });
  } else {
    initPublications();
  }
}());
