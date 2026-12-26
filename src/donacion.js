// Links de pago de Nave (Banco Galicia) de la fundación. Es el único lugar donde se cambian:
// los usan la página de la charla y donar.html, que es adonde apuntan los mails (donar.html?monto=5000).
// Pasada la fecha de 'vence', ese botón deja de mostrarse.
const DONACIONES = [
  { monto: 5000, vence: '2027-01-02T12:00:00-03:00', url: 'https://checkout.ranty.io/nave?payment_request_id=c1e732b6-bb7a-43b6-aa9c-a56ee8d08d31' },
  { monto: 10000, vence: '2027-01-02T12:00:00-03:00', url: 'https://checkout.ranty.io/nave?payment_request_id=af57fb57-e737-40d5-8cee-ca34e65ca89b' },
  { monto: 30000, vence: '2027-01-02T12:00:00-03:00', url: 'https://checkout.ranty.io/nave?payment_request_id=6c069b05-03a2-4605-b198-69290c86d5e7' },
].filter(d => Date.now() < Date.parse(d.vence));
