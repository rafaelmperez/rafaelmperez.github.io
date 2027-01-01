(() => {
  const search = document.querySelector('#project-search');
  const controls = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-area]')];
  const result = document.querySelector('#result');
  const clear = document.querySelector('.clear');
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const index = cards.map(card => normalize(card.textContent + ' ' + card.dataset.key));
  let area = 'all';
  function refresh() {
    const words = normalize(search.value).trim().split(/\s+/);
    let shown = 0;
    cards.forEach((card, i) => {
      const match = area === 'all' || card.dataset.area.split(' ').includes(area);
      card.hidden = !match || !words.every(word => index[i].includes(word));
      if (!card.hidden) shown++;
    });
    controls.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === area)));
    clear.hidden = area === 'all' && !search.value;
    result.textContent = shown ? shown + (shown === 1 ? ' resultado' : ' resultados') : 'Sin resultados. Prueba otra búsqueda.';
  }
  function reset() { search.value = ''; area = 'all'; refresh(); }
  function reveal() {
    const target = document.getElementById(location.hash.slice(1))?.closest('[data-area]');
    if (target?.hidden) { reset(); target.scrollIntoView(); }
  }
  controls.forEach(b => b.addEventListener('click', () => { area = b.dataset.filter; refresh(); }));
  clear.addEventListener('click', () => { reset(); search.focus(); });
  search.addEventListener('input', refresh);
  window.addEventListener('hashchange', reveal);
  document.getElementById('tools').hidden = false;
  refresh();
  reveal();
})();
