(() => {
  const key = 'preferenze-cookie-v1';
  const duration = 180 * 24 * 60 * 60 * 1000;
  let choice;
  try { choice = JSON.parse(localStorage.getItem(key)); } catch (_) { /* storage unavailable */ }

  const banner = document.createElement('section');
  banner.className = 'cookie-banner';
  banner.setAttribute('aria-label', 'Preferenze cookie');
  banner.hidden = true;
  banner.innerHTML = `
    <button class="cookie-close" type="button" aria-label="Chiudi senza accettare">×</button>
    <h2>La tua privacy</h2>
    <p>Usiamo la memoria del browser per ricordare la tua scelta. Al momento non utilizziamo cookie di analisi o pubblicitari. <a href="privacy.html">Leggi l’informativa</a>.</p>
    <div class="cookie-actions"><button type="button" data-choice="necessary">Solo necessari</button><button type="button" data-choice="accept">Accetta</button></div>`;
  document.body.appendChild(banner);

  function save(value) {
    try { localStorage.setItem(key, JSON.stringify({ value, expires: Date.now() + duration })); } catch (_) { /* ask again next visit */ }
    banner.hidden = true;
  }
  banner.querySelector('.cookie-close').addEventListener('click', () => save('necessary'));
  banner.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => save(button.dataset.choice)));
  document.querySelectorAll('.cookie-settings').forEach(button => button.addEventListener('click', () => {
    banner.hidden = false;
    banner.querySelector('.cookie-close').focus();
  }));
  if (!choice || !['necessary', 'accept'].includes(choice.value) || !Number.isFinite(choice.expires) || choice.expires <= Date.now()) banner.hidden = false;
})();
