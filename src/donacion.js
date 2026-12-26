// Links de pago de Nave (Banco Galicia) de la fundación. Es el único lugar donde se cambian:
// los usan la página de la charla y donar.html, que es adonde apuntan los mails (donar.html?monto=5000).
// Los links de Nave parecen ser de un solo uso: no cargar acá links sueltos sin confirmarlo.
// Formato: { monto: 5000, vence: '2027-01-02T12:00:00-03:00', url: 'https://…' },
// Pasada la fecha de 'vence', ese botón deja de mostrarse.
const DONACIONES = [
].filter(d => Date.now() < Date.parse(d.vence));
