// /api/baja — dejar de recibir los emails del embudo. El link va firmado al pie de cada email (api/_emails.js).
// GET muestra la página con el botón (no da de baja solo: los antivirus del correo abren los links). POST da de baja:
// lo manda el botón, o Gmail y otros con su propio "Cancelar suscripción" (List-Unsubscribe-Post).
const { emailDeBaja, darDeBaja } = require('./_emails');

const pagina = (titulo, texto, boton) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${titulo} · DealMaker</title><link rel="stylesheet" href="/assets/base.css"></head>
<body><main style="max-width:480px;margin:0 auto;padding:80px 20px;text-align:center"><img src="/assets/logo-dm.svg" alt="DealMaker" width="44" height="44">
<h1 style="margin:20px 0 10px;font-size:28px;line-height:1.15;letter-spacing:-.02em">${titulo}</h1><p style="margin:0 0 24px;font-size:17px;line-height:1.45;color:var(--text-2)">${texto}</p>
${boton ? '<form method="post"><button class="btn" type="submit" style="border:0;cursor:pointer;font-family:inherit">' + boton + '</button></form>' : ''}</main></body></html>`;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).send('');
  const q = new URL(req.url, 'https://x').searchParams;
  const email = emailDeBaja(q.get('e'), q.get('t'));
  if (!email) return res.status(400).send(pagina('Este link no funciona', 'Abrilo de nuevo desde el mail, o respondé cualquiera de nuestros mails y te sacamos de la lista.'));
  if (req.method === 'GET') return res.status(200).send(pagina('¿Dejar de recibir los mails?', 'Vas a dejar de recibir nuestros mails. Si tenés una llamada agendada, los recordatorios te llegan igual.', 'No quiero más mails'));
  try {
    const r = await darDeBaja(email);
    if (r.fallos) throw new Error(r.fallos + ' sin cancelar');
  } catch (e) {
    console.error('baja: falló', e.message);
    return res.status(500).send(pagina('No se pudo completar', 'Probá de nuevo en un minuto.', 'Probar de nuevo'));
  }
  return res.status(200).send(pagina('Listo', 'No te mandamos más mails.'));
};
