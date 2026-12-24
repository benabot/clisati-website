(() => {
  'use strict';

  const storageKey = 'analytics_optout';
  const production =
    location.origin === 'https://clisati.beabot.fr';

  const privacySignal =
    navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' ||
    navigator.doNotTrack === 'yes' ||
    window.doNotTrack === '1';

  let optedOut = true;
  let storageAvailable = false;

  try {
    optedOut = localStorage.getItem(storageKey) === '1';
    storageAvailable = true;
  } catch {
    // Do not collect if the privacy preference cannot be read.
  }

  const panel = document.querySelector('[data-analytics-panel]');

  if (panel && storageAvailable) {
    const status = panel.querySelector('[data-analytics-status]');
    const buttons = panel.querySelectorAll('[data-optout]');

    panel.hidden = false;

    const active = !privacySignal && !optedOut;

    status.textContent = active
      ? status.dataset.active
      : status.dataset.inactive;

    buttons.forEach((button) => {
      button.disabled =
        button.dataset.optout === '1'
          ? optedOut
          : !optedOut || privacySignal;

      button.addEventListener('click', () => {
        try {
          if (button.dataset.optout === '1') {
            localStorage.setItem(storageKey, '1');
          } else {
            localStorage.removeItem(storageKey);
          }

          location.reload();
        } catch {
          status.textContent = status.dataset.error;
        }
      });
    });
  }

  if (!production || privacySignal || optedOut) return;

  const script = document.createElement('script');

  script.dataset.goatcounter =
    'https://clisati.goatcounter.com/count';

  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';

  document.addEventListener('click', (event) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const link = target.closest('a[data-analytics-event]');
    if (!link) return;

    const name = link.dataset.analyticsEvent;
    if (!name) return;

    try {
      if (localStorage.getItem(storageKey) === '1') return;

      window.goatcounter?.count?.({
        path: name,
        title: name,
        event: true,
      });
    } catch {
      // Analytics must never interfere with navigation.
    }
  }, { capture: true });

  document.head.appendChild(script);
})();
