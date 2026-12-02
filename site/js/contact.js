(() => {
  const docLang = ((document.documentElement && document.documentElement.lang) || '').toLowerCase();
  const isFr = docLang.startsWith('fr');
  const isAr = docLang.startsWith('ar');
  const button = document.querySelector('[data-copy-email]');
  const status = document.querySelector('.contact-page__copy-status');
  if (!button || !status || !navigator.clipboard?.writeText) return;

  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(button.dataset.copyEmail);
      status.textContent = isAr ? 'الإيميل تنسخ.' : isFr ? 'Courriel copié.' : 'Email copied.';
    } catch {
      status.textContent = isAr ? 'حدّد الإيميل الفوق وانسخو.' : isFr ? 'Sélectionne l’adresse courriel ci-dessus pour la copier.' : 'Please select the email address above and copy it.';
    }
  });
})();
