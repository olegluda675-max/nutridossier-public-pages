(() => {
  const buttons = document.querySelectorAll('.route-toggle');
  buttons.forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    const name = (btn.getAttribute('aria-label') || '').replace(/^Раскрыть: /,'');
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      buttons.forEach((other) => {
        const p = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-expanded', 'false');
        other.setAttribute('aria-label', 'Раскрыть: ' + (other.getAttribute('aria-label') || '').replace(/^(Раскрыть|Свернуть): /,''));
        if (p) p.hidden = true;
        other.closest('.route-node')?.classList.remove('is-open');
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', 'Свернуть: ' + name);
        panel.hidden = false;
        btn.closest('.route-node')?.classList.add('is-open');
      }
    });
  });
})();
