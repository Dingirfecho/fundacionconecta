// Datos para donar. Lo que queda vacío no se muestra en la página.
const DONACION = {
  titular: 'Fundación Conecta',
  alias: 'conecta.fund',
  cbu: '0070064120000010465839',
  banco: 'Galicia',
};
const INSCRIPCION = 'https://fedeandino.app.n8n.cloud/webhook/conecta-charla-inscripcion';

const $ = id => document.getElementById(id);

function mostrarDonacion(d) {
  const cuenta = [['Titular', d.titular], ['Alias', d.alias], ['CBU', d.cbu], ['Banco', d.banco]].filter(([, v]) => v);
  if (d.alias || d.cbu) {
    $('cuenta').replaceChildren(...cuenta.map(([k, v]) => {
      const fila = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = k;
      dd.textContent = v;
      fila.append(dt, dd);
      if (k === 'Alias' || k === 'CBU') {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = 'Copiar';
        b.setAttribute('aria-label', `Copiar ${k}`);
        b.onclick = async () => {
          try { await navigator.clipboard.writeText(v); b.textContent = 'Copiado'; }
          catch { getSelection().selectAllChildren(dd); }
          setTimeout(() => { b.textContent = 'Copiar'; }, 2000);
        };
        fila.append(b);
      }
      return fila;
    }));
    document.querySelectorAll('[data-donar]').forEach(el => { el.hidden = false; });
  }
}
mostrarDonacion(DONACION);

// Mercado Pago no publica un link que abra la transferencia con el alias ya cargado:
// copiamos el alias y abrimos Mercado Pago para que la persona lo pegue.
$('mp').addEventListener('click', async () => {
  let copiado = true;
  try { await navigator.clipboard.writeText(DONACION.alias); } catch { copiado = false; }
  $('mp-pasos').textContent = `${copiado ? 'Copiamos el alias' : 'El alias es'} ${DONACION.alias}. En Mercado Pago tocá Transferir, ${copiado ? 'pegalo' : 'escribilo'} y fijate que diga ${DONACION.titular}.`;
  const url = 'https://www.mercadopago.com.ar/';
  if (!window.open(url, '_blank')) location.href = url;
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
