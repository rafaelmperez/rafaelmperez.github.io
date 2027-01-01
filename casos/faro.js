(() => {
  const medio = document.querySelector('#medio');
  const obra = document.querySelector('#obra');
  const output = document.querySelector('#decision');
  const previous = { email: 'cultura@diario.example', obra: 'Olvera' };
  const domain = email => email.split('@')[1].toLowerCase();
  function evaluate() {
    const sameEmail = medio.value === previous.email;
    const sameDomain = domain(medio.value) === domain(previous.email);
    const sameWork = obra.value === previous.obra;
    if (sameEmail && sameWork) {
      show('Detener la propuesta', 'Coinciden el correo y la obra. Recuperaría el hilo anterior para ver si hay respuesta.');
    } else if (sameDomain && sameWork) {
      show('Revisar el medio', 'El buzón cambia, pero coinciden el dominio y la obra. Comprobaría si la redacción ya recibió la propuesta por otra vía.');
    } else if (sameDomain) {
      show('Revisar el historial', (sameEmail ? 'Ya escribí a esta dirección.' : 'Ya contacté con otra sección del medio.') + ' La obra es distinta. Antes de continuar, revisaría la respuesta y si procede retomar el contacto.');
    } else {
      show('Preparar un borrador', 'El ejemplo no contiene contactos previos con esta radio. Verificaría el programa y sus destinatarios antes de proponer «' + obra.value + '».');
    }
  }
  function show(title, explanation) {
    const heading = document.createElement('strong');
    heading.textContent = title;
    output.replaceChildren(heading, document.createTextNode(explanation));
  }
  medio.addEventListener('change', evaluate);
  obra.addEventListener('change', evaluate);
  evaluate();
  document.querySelector('#choices').hidden = false;
})();

function openRecord() {
  if (location.hash === '#recuento') document.getElementById('recuento').open = true;
}
window.addEventListener('hashchange', openRecord);
openRecord();
