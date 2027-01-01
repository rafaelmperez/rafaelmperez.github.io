// Demostración local de tres controles. No usa cuentas ni datos de producción.
(() => {
  const panel = document.getElementById('conditions');
  const output = document.getElementById('review-result');
  const duplicate = document.getElementById('duplicate');
  const attachment = document.getElementById('attachment');
  const changed = document.getElementById('changed');

  function update() {
    const actions = [];
    if (duplicate.checked) actions.push('Mantener el bloqueo y comprobar el hilo anterior.');
    if (attachment.checked) actions.push('Conservar el original hasta recuperar el archivo completo.');
    if (changed.checked) actions.push('Pedir una nueva aprobación para el texto actual.');

    const heading = document.createElement('strong');
    heading.textContent = actions.length ? 'En pausa' : 'Pasar a revisión final';
    if (!actions.length) actions.push('Confirmar el destinatario, los enlaces y los permisos antes de decidir.');
    output.replaceChildren(heading, document.createTextNode(actions.join(' ')));
  }

  panel.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  panel.hidden = false;
  document.getElementById('plain-rules').hidden = true;
})();
