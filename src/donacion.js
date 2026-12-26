// Link de pago de Nave (Banco Galicia) de la fundación. Es el único lugar donde se cambia:
// lo usan la página de la charla y donar.html, que es adonde apuntan los mails.
// Pasada la fecha de 'vence', el botón deja de mostrarse.
const DONACION = {
  url: 'https://checkout.ranty.io/nave?payment_request_id=6c069b05-03a2-4605-b198-69290c86d5e7',
  monto: '$30.000',
  vence: '2027-01-02T12:00:00-03:00',
};
const donacionVigente = Boolean(DONACION.url) && Date.now() < Date.parse(DONACION.vence);
