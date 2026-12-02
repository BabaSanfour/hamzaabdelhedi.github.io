(() => {
  const page = document.querySelector('.about-page');
  if (!page) return;

  const setExpanded = (button, panel, expanded) => {
    panel.hidden = !expanded;
    button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    const label = button.querySelector('.about-extend__label');
    const meta = button.querySelector('.about-extend__meta');
    if (label) {
      label.textContent = expanded ? (button.dataset.lessLabel || 'Show less') : (button.dataset.moreLabel || 'Show more');
    }
    if (meta) {
      meta.hidden = expanded;
    }
  };

  const pairs = [];
  page.querySelectorAll('[data-about-extend-toggle]').forEach(button => {
    const panelId = button.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    button.hidden = false;
    setExpanded(button, panel, false);
    button.addEventListener('click', () => {
      setExpanded(button, panel, panel.hidden);
    });
    pairs.push({ button, panel });
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const active = document.activeElement;
    let handled = false;
    pairs.forEach(({ button, panel }) => {
      if (panel.hidden) return;
      const hadFocus = active === button || (active && panel.contains(active));
      setExpanded(button, panel, false);
      if (hadFocus) button.focus();
      handled = true;
    });
    if (handled) event.preventDefault();
  });

  const revealHashTarget = () => {
    const rawHash = window.location.hash.replace(/^#/, '');
    if (!rawHash) return;
    let id;
    try {
      id = decodeURIComponent(rawHash);
    } catch {
      return;
    }
    if (!id) return;
    const target = document.getElementById(id);
    if (!target || !page.contains(target)) return;
    const pair = pairs.find(({ panel }) => panel.contains(target));
    if (pair && pair.panel.hidden) {
      setExpanded(pair.button, pair.panel, true);
      target.scrollIntoView();
    }
  };
  revealHashTarget();
  window.addEventListener('hashchange', revealHashTarget);

  const docLang = ((document.documentElement && document.documentElement.lang) || '').toLowerCase();
  const isFr = docLang.startsWith('fr');
  const isAr = docLang.startsWith('ar');
  const copyBtn = page.querySelector('[data-about-copy-bio]');
  const bioEl = document.getElementById('about-bio-text');
  const statusEl = page.querySelector('[data-about-copy-status]');
  if (copyBtn && bioEl && navigator.clipboard && navigator.clipboard.writeText) {
    copyBtn.hidden = false;
    const defaultLabel = copyBtn.textContent.trim() || (isAr ? 'انسخ البيو' : isFr ? 'Copier la bio' : 'Copy bio');
    let timer = null;
    copyBtn.addEventListener('click', () => {
      const text = bioEl.textContent.trim();
      navigator.clipboard.writeText(text).then(() => {
        if (statusEl) statusEl.textContent = isAr ? 'البيو القصيرة تنسخت.' : isFr ? 'Courte bio copiée dans le presse-papiers.' : 'Short bio copied to clipboard.';
        copyBtn.textContent = isAr ? 'تنسخت' : isFr ? 'Copié' : 'Copied';
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          copyBtn.textContent = defaultLabel;
          if (statusEl) statusEl.textContent = '';
        }, 2400);
      }).catch(() => {
        if (statusEl) statusEl.textContent = isAr ? 'حدّد نصّ البيو الفوق وانسخو.' : isFr ? 'Sélectionne et copie le texte de la bio ci-dessus.' : 'Select and copy the bio text above.';
      });
    });
  }

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('about-page__entered');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  page.querySelectorAll('.about-main__section, .about-card').forEach(section => observer.observe(section));
  motion.addEventListener('change', event => {
    if (!event.matches) observer.disconnect();
  });
})();
