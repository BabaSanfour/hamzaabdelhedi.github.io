(() => {
  const button = document.querySelector('[data-copy-email]');
  const status = document.querySelector('.contact-page__copy-status');
  if (!button || !status || !navigator.clipboard?.writeText) return;

  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(button.dataset.copyEmail);
      status.textContent = 'Email copied.';
    } catch {
      status.textContent = 'Please select the email address above and copy it.';
    }
  });
})();
