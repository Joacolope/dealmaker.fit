// POST /api/evento — la mitad "servidor" de cada evento que dispara el píxel del navegador (api/medicion.js).
// Recibe el mismo event_id que usó el navegador y lo manda a Meta por la API de conversiones, con la IP,
// el navegador y las cookies _fbp / _fbc de la visita. Funciona igual en los dos dominios.
// El Lead no entra por acá: lo manda /api/recurso, después de calificar en el servidor.
// Variables de entorno: META_PIXEL_ID, META_CAPI_ACCESS_TOKEN
const { enviarEvento } = require('./_meta-capi');

const EVENTOS = ['PageView', 'Schedule'];
const SITIOS = ['dealmakerconsulting.com', 'www.dealmakerconsulting.com', 'plan.dealmakerconsulting.com'];

const texto = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 200);
const sitioPropio = host => SITIOS.includes(host) || host.endsWith('.vercel.app');
const hostDe = url => { try { return new URL(url).hostname; } catch (e) { return ''; } };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }

  const evento = texto(b.evento, 40);
  const id = texto(b.id, 64);
  const pagina = texto(b.url, 500);
  const origen = req.headers.origin;
  // Solo eventos conocidos, con un id bien formado y desde páginas de estos sitios
  if (!EVENTOS.includes(evento) || !/^[A-Za-z0-9._-]{8,64}$/.test(id) || !sitioPropio(hostDe(pagina)) ||
      (origen && !sitioPropio(hostDe(origen)))) {
    return res.status(400).json({ ok: false });
  }

  // Cookies de Meta: se aceptan solo con su formato (fb.<n>.<fecha>.<valor>)
  const cookieMeta = v => (/^fb\.[0-9]\.[0-9]{10,}\.[A-Za-z0-9_.-]{1,400}$/.test(v) ? v : '');
  const fbclid = /^[A-Za-z0-9_-]{1,400}$/.test(texto(b.fbclid, 400)) ? texto(b.fbclid, 400) : '';

  const r = await enviarEvento({
    evento, eventId: id, pagina,
    ip: (req.headers['x-forwarded-for'] || '').split(',')[0].trim(),
    userAgent: texto(req.headers['user-agent'], 400),
    fbp: cookieMeta(texto(b.fbp, 200)),
    fbc: cookieMeta(texto(b.fbc, 500)),
    fbclid,
    testEventCode: /^[A-Za-z0-9]{1,40}$/.test(texto(b.test_event_code, 40)) ? texto(b.test_event_code, 40) : '',
    topes: [4000],   // un solo intento corto: es un evento de navegación, no un lead
  });
  if (!r.ok) console.error('evento: Meta no recibió', evento, r.motivo);
  return res.status(200).json({ ok: r.ok });
};
