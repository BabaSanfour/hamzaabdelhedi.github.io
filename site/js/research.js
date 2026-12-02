document.querySelectorAll('[data-research-explorer]').forEach((explorer) => {
  const controls = explorer.querySelector('.research-explorer__controls');
  const map = explorer.querySelector('.research-map');
  if (!controls || !map) return;

  const methods = [...explorer.querySelectorAll('[data-method]')];
  const mapMethods = [...map.querySelectorAll('[data-method]')];
  const projects = [...map.querySelectorAll('[data-project]')];
  const cards = [...explorer.querySelectorAll('[data-research-methods]')];
  const panels = [...controls.querySelectorAll('[data-map-panel]')];
  const fields = [...map.querySelectorAll('[data-field]')];
  const edges = map.querySelector('[data-map-edges]');
  const count = explorer.querySelector('[data-research-count]');
  const resetBtn = controls.querySelector('.research-map-bar__reset');
  const filterNote = explorer.querySelector('[data-projects-filter-note]');
  const filterLabel = explorer.querySelector('[data-projects-filter-label]');
  let selection = { type: 'method', id: 'all' };
  let connections = [];

  const projectMethods = (project) => project.dataset.projectMethods.split(' ').filter(Boolean);

  function drawConnections() {
    const bounds = map.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    edges.replaceChildren();
    connections.forEach(([start, end]) => {
      if (!start || !end) return;
      const point = (element) => {
        const rect = element.getBoundingClientRect();
        return {
          x: ((rect.x + rect.width / 2 - bounds.x) / bounds.width) * 1000,
          y: ((rect.y + rect.height / 2 - bounds.y) / bounds.height) * 1000,
        };
      };
      const a = point(start);
      const b = point(end);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const mid = (a.y + b.y) / 2;
      path.setAttribute('d', `M ${a.x} ${a.y} C ${a.x} ${mid}, ${b.x} ${mid}, ${b.x} ${b.y}`);
      path.setAttribute('pathLength', '1');
      edges.append(path);
    });
  }

  function showSelection(type, requested, updateURL = false) {
    const project = type === 'project' && projects.find((button) => button.dataset.project === requested);
    const method = type === 'method' && mapMethods.find((button) => button.dataset.method === requested);
    const next = project ? { type: 'project', id: requested } : { type: 'method', id: method ? requested : 'all' };
    const changed = next.type !== selection.type || next.id !== selection.id;
    selection = next;

    const all = selection.id === 'all';
    const relatedMethods = project ? projectMethods(project) : all ? [] : [selection.id];
    const relatedProjects = project
      ? [project]
      : projects.filter((button) => all || projectMethods(button).includes(selection.id));

    methods.forEach((button) => {
      const pressed = selection.type === 'method' && button.dataset.method === selection.id;
      button.setAttribute('aria-pressed', String(pressed));
      button.classList.toggle('is-connected', relatedMethods.includes(button.dataset.method));
    });
    projects.forEach((button) => {
      button.setAttribute('aria-pressed', String(button === project));
      button.classList.toggle('is-connected', !all && relatedProjects.includes(button));
      button.classList.toggle('is-muted', !all && !relatedProjects.includes(button));
    });
    fields.forEach((field) => field.classList.toggle('is-connected', relatedMethods.includes(field.dataset.field)));
    map.classList.toggle('has-selection', !all);

    const panel = all ? 'all' : `${selection.type}-${selection.id}`;
    panels.forEach((element) => {
      element.hidden = element.dataset.mapPanel !== panel;
    });
    cards.forEach((card) => {
      card.hidden = !relatedProjects.some((button) => button.dataset.project === card.dataset.researchProject);
    });

    const docLang = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '';
    const isFr = /^fr\b/i.test(docLang);
    const isAr = /^ar\b/i.test(docLang);
    const allLabel = isAr ? 'الكلّ' : isFr ? 'Tous les liens' : 'All connections';
    const label = all
      ? allLabel
      : project
        ? project.textContent.trim().replace(/\s+/g, ' ')
        : method?.textContent.trim().replace(/\s+/g, ' ') || allLabel;
    if (count) {
      count.textContent = all
        ? (isAr ? `معروضين الكلّ (${cards.length} مشاريع)` : isFr ? `Affichage des ${cards.length} projets` : `Showing all ${cards.length} projects`)
        : (isAr ? `${label}: ${relatedProjects.length} من ${cards.length} مشاريع` : isFr ? `${label} : ${relatedProjects.length} sur ${cards.length} projets` : `${label}: ${relatedProjects.length} of ${cards.length} projects`);
    }
    if (filterNote && filterLabel) {
      filterNote.hidden = all;
      filterLabel.textContent = all ? '' : (isAr ? `مفلتَر حسب ${label} (${relatedProjects.length} من ${cards.length})` : isFr ? `Filtré par ${label} (${relatedProjects.length} sur ${cards.length})` : `Filtered by ${label} (${relatedProjects.length} of ${cards.length})`);
    }

    connections = [];
    relatedProjects.forEach((button) => {
      projectMethods(button).forEach((id) => {
        if (relatedMethods.includes(id)) {
          connections.push([button, map.querySelector(`[data-method="${id}"]`)]);
        }
      });
    });
    drawConnections();

    if (updateURL && changed) {
      const url = new URL(window.location.href);
      url.searchParams.delete('method');
      url.searchParams.delete('project');
      if (!all) url.searchParams.set(selection.type, selection.id);
      window.history.pushState(selection, '', url);
    }
  }

  function readURL() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('project')) showSelection('project', params.get('project'), false);
    else showSelection('method', params.get('method'), false);
  }

  methods.forEach((button) => {
    button.addEventListener('click', () => {
      const isReset = button.dataset.method === 'all';
      if (!isReset && selection.type === 'method' && selection.id === button.dataset.method) {
        showSelection('method', 'all', true);
      } else {
        showSelection('method', button.dataset.method, true);
      }
    });
  });

  projects.forEach((button) => {
    button.addEventListener('click', () => {
      if (selection.type === 'project' && selection.id === button.dataset.project) {
        showSelection('method', 'all', true);
      } else {
        showSelection('project', button.dataset.project, true);
      }
    });
  });

  controls.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selection.id !== 'all') {
      showSelection('method', 'all', true);
      if (document.activeElement?.closest('[hidden]') && resetBtn) resetBtn.focus();
    }
  });

  window.addEventListener('popstate', readURL);
  controls.hidden = false;
  const fallback = explorer.querySelector('[data-map-fallback]');
  if (fallback) fallback.hidden = true;
  readURL();
  if ('ResizeObserver' in window) new ResizeObserver(drawConnections).observe(map);
  else window.addEventListener('resize', drawConnections);
});

(() => {
  const dialog = document.querySelector('#research-figure-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const body = dialog.querySelector('[data-research-figure-body]');
  const titleEl = dialog.querySelector('#research-figure-dialog-title');
  const closeBtn = dialog.querySelector('[data-close-research-figure]');
  if (!body || !closeBtn) return;

  let opener;
  let previousOverflow = '';

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-research-figure]');
    if (
      !trigger ||
      event.defaultPrevented ||
      event.button > 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const fullSrc = trigger.getAttribute('href');
    if (!fullSrc) return;
    event.preventDefault();
    opener = trigger;

    const docLangDlg = (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) || '';
    const isFrDlg = /^fr\b/i.test(docLangDlg);
    const isArDlg = /^ar\b/i.test(docLangDlg);
    if (titleEl) {
      titleEl.textContent = trigger.dataset.figureTitle || (isArDlg ? 'معاينة الشكل' : isFrDlg ? 'Aperçu de la figure' : 'Figure preview');
    }

    const figure = document.createElement('figure');
    figure.className = 'research-figure-dialog__figure';

    const imgLink = document.createElement('a');
    imgLink.className = 'research-figure-dialog__image-link';
    imgLink.href = fullSrc;
    imgLink.setAttribute('aria-label', isArDlg ? 'حلّ التصويرة بالحجم الكامل في صفحة وحدها' : isFrDlg ? 'Ouvrir l’image en grand dans une vue autonome' : 'Open full-size image in a standalone view');

    const img = document.createElement('img');
    img.src = fullSrc;
    img.alt = trigger.dataset.figureAlt || '';
    imgLink.append(img);
    figure.append(imgLink);

    const figcaption = document.createElement('figcaption');
    if (trigger.dataset.figureCaption) {
      const caption = document.createElement('p');
      caption.className = 'research-figure-dialog__caption';
      caption.textContent = trigger.dataset.figureCaption;
      figcaption.append(caption);
    }

    const meta = document.createElement('div');
    meta.className = 'research-figure-dialog__meta';

    if (trigger.dataset.figureCredit) {
      if (trigger.dataset.figureSource) {
        const sourceLink = document.createElement('a');
        sourceLink.href = trigger.dataset.figureSource;
        sourceLink.textContent = `${trigger.dataset.figureCredit}\u00A0↗`;
        meta.append(sourceLink);
      } else {
        const creditSpan = document.createElement('span');
        creditSpan.textContent = trigger.dataset.figureCredit;
        meta.append(creditSpan);
      }
    }

    const fullLink = document.createElement('a');
    fullLink.className = 'research-figure-dialog__full';
    fullLink.href = fullSrc;
    fullLink.textContent = isArDlg ? 'حلّ التصويرة بالحجم الكامل\u00A0↗' : isFrDlg ? 'Ouvrir l’image en grand\u00A0↗' : 'Open full-size image\u00A0↗';
    meta.append(fullLink);

    figcaption.append(meta);
    figure.append(figcaption);
    body.replaceChildren(figure);

    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    body.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
})();
