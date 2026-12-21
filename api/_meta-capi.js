// Meta Conversions API: manda eventos desde el servidor con el mismo event_id que el píxel del navegador (deduplicación).
// Variables de entorno (las dos obligatorias, nada queda escrito en el código):
//   META_PIXEL_ID           ID del píxel. Es el mismo que usa el navegador (api/medicion.js).
//   META_CAPI_ACCESS_TOKEN  token de la API de conversiones. Nunca se imprime ni se devuelve.
const crypto = require('crypto');

function sha256(valor) {
  return crypto.createHash('sha256').update(String(valor).trim().toLowerCase()).digest('hex');
}

// Mismo email + mismo recurso = mismo event_id: Meta descarta el duplicado
function idDeRespaldo(email, recurso) {
  return sha256(recurso + ':' + email).slice(0, 40);
}

function credenciales() {
  return {
    pixel: String(process.env.META_PIXEL_ID || '').trim(),
    token: String(process.env.META_CAPI_ACCESS_TOKEN || '').trim(),
  };
}

// Meta a veces repite el token dentro del mensaje de error: se tacha antes de guardarlo o mostrarlo
function sinToken(mensaje, token) {
  let s = String(mensaje || '');
  if (token) s = s.split(token).join('[token]');
  return s.replace(/EAA[A-Za-z0-9_-]{20,}/g, '[token]').slice(0, 300);
}

// Datos de coincidencia: lo personal va hasheado en SHA-256; IP, navegador, fbp y fbc van tal cual
function datosDeUsuario(d) {
  const user = {
    client_ip_address: d.ip || undefined,
    client_user_agent: d.userAgent || undefined,
    fbp: d.fbp || undefined,
    fbc: d.fbc || (d.fbclid ? 'fb.1.' + Date.now() + '.' + d.fbclid : undefined),
  };
  if (d.email) {
    user.em = [sha256(d.email)];
    user.external_id = [sha256(d.email)];
  }
  if (d.nombre) {
    const partes = d.nombre.trim().split(/\s+/);
    user.fn = [sha256(partes[0])];
    if (partes.length > 1) user.ln = [sha256(partes[partes.length - 1])];
  }
  if (d.telefono) user.ph = telefonos(d.telefono).map(sha256);
  if (d.pais) user.country = [sha256(d.pais)];
  return user;
}

// d: { nombre del evento (evento), eventId, eventTime, pagina, custom, testEventCode, topes } + los datos de la persona
async function enviarEvento(d) {
  const { pixel, token } = credenciales();
  if (!pixel) return { ok: false, motivo: 'falta META_PIXEL_ID' };
  if (!token) return { ok: false, motivo: 'falta META_CAPI_ACCESS_TOKEN' };
  if (!d.evento || !d.eventId) return { ok: false, motivo: 'falta el evento o su event_id' };

  const cuerpo = {
    data: [{
      event_name: d.evento,
      event_time: d.eventTime || Math.floor(Date.now() / 1000),
      event_id: d.eventId,
      action_source: 'website',
      event_source_url: d.pagina || undefined,
      user_data: datosDeUsuario(d),
      custom_data: d.custom || {},
    }],
  };
  if (d.testEventCode) cuerpo.test_event_code = d.testEventCode;

  // Se reintenta si Meta no responde o da error de su lado (5xx o 429). Un error de datos (4xx) no se reintenta.
  const TOPES = d.topes || [6000, 4000];
  let motivo = 'sin respuesta';
  for (let intento = 0; intento < TOPES.length; intento++) {
    try {
      const r = await fetch('https://graph.facebook.com/v24.0/' + encodeURIComponent(pixel) + '/events?access_token=' + encodeURIComponent(token), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cuerpo),
        signal: AbortSignal.timeout(TOPES[intento]),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) return { ok: true, recibidos: j.events_received, prueba: !!d.testEventCode };
      motivo = sinToken((j.error && j.error.message) || 'HTTP ' + r.status, token);
      if (r.status < 500 && r.status !== 429) break;
    } catch (e) {
      motivo = e.name === 'TimeoutError' ? 'Meta tardó más de ' + TOPES[intento] / 1000 + ' s' : sinToken(e.message, token);
    }
    console.error('meta-capi:', d.evento, 'intento', intento + 1, motivo);
  }
  return { ok: false, motivo };
}

// Lead del formulario: el event_id sale del email, así el reintento diario y el píxel del navegador mandan el mismo.
// Si igual falla, el reintento diario (api/reintentar-meta.js) lo vuelve a mandar.
function enviarLead(d) {
  return enviarEvento({ ...d, evento: 'Lead', eventId: idDeRespaldo(d.email, d.recurso) });
}

// Teléfono en formato internacional sin "+". Argentina: va con y sin el 9 de celular, así Meta lo encuentra como lo tenga.
function telefonos(t) {
  let d = String(t).replace(/\D/g, '');
  if (!d.startsWith('54')) return [d];
  d = d.slice(2);
  if (d.startsWith('54') && d.length > 11) d = d.slice(2);   // cargó el código de país dos veces
  d = d.replace(/^9/, '').replace(/^0/, '');
  return ['54' + d, '549' + d];
}

module.exports = { enviarEvento, enviarLead, idDeRespaldo };
