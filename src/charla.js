const INSCRIPCION = 'https://fedeandino.app.n8n.cloud/webhook/conecta-charla-inscripcion';

const $ = id => document.getElementById(id);

document.querySelectorAll('[data-copiar]').forEach(b => {
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copiar); b.textContent = 'Copiado'; }
    catch { getSelection().selectAllChildren(b.parentElement.querySelector('dd')); }
    setTimeout(() => { b.textContent = 'Copiar'; }, 2000);
  });
});

function marcar(id, mal) {
  $(id).setAttribute('aria-invalid', mal);
  $(`${id}-error`).hidden = !mal;
  return mal;
}

$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const datos = Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, v.trim()]));
  const malNombre = marcar('nombre', !datos.nombre);
  const malMail = marcar('mail', !/^[a-z0-9][^\s@,;<>"]*@[^\s@,;<>"]+\.[a-z]{2,}$/i.test(datos.mail));
  $('form-error').hidden = true;
  if (malNombre || malMail) { $(malNombre ? 'nombre' : 'mail').focus(); return; }

  $('enviar').disabled = true;
  $('enviar').textContent = 'Anotando…';
  try {
    const r = await fetch(INSCRIPCION, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    const res = await r.json();
    if (!r.ok || !res.ok) throw new Error(`Respuesta ${r.status}`);
    $('listo-titulo').textContent = res.ya ? 'Ya estabas en la lista' : 'Ya tenés tu lugar';
    $('listo-texto').textContent = res.ya
      ? `El link está en el mail de confirmación que le mandamos a ${datos.mail}.`
      : `Le mandamos el link y la invitación para el calendario a ${datos.mail}.`;
    $('form').hidden = true;
    $('listo').hidden = false;
    $('listo').focus();
  } catch {
    $('form-error').hidden = false;
    $('enviar').disabled = false;
    $('enviar').textContent = 'Anotarme';
  }
});
