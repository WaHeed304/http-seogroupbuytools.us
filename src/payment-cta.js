const PAYMENT_URL = 'https://pay.toolstap.com/';
document.addEventListener('click', (event) => {
  const control = event.target.closest('a, button, [role="button"]');
  if (!control) return;
  const label = ((control.getAttribute('aria-label') || '') + ' ' + (control.innerText || control.textContent || '')).replace(/\\s+/g, ' ').trim();
  if (/\\b(login|log\\s*in|sign\\s*up|signup|register|get\\s*started|order(?:\\s*now)?|buy(?:\\s*now)?|purchase)\\b/i.test(label)) {
    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.assign(PAYMENT_URL);
  }
}, true);
