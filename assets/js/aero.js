(() => {
  const toggle = document.querySelector('.aero-toggle');
  const preference = 'arbat-vista-simple';

  function apply(enabled) {
    document.body.toggleAttribute('data-aero-simple', enabled);
    toggle.setAttribute('aria-pressed', String(enabled));
  }

  try {
    apply(localStorage.getItem(preference) === 'true');
  } catch {
    // The button still works when browser storage is unavailable.
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const enabled = toggle.getAttribute('aria-pressed') === 'false';
    apply(enabled);
    try {
      localStorage.setItem(preference, String(enabled));
    } catch {
      // Keep the current page in the selected mode.
    }
  });
})();
