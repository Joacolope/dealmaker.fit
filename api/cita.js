// POST /api/cita — aviso de GoHighLevel: alguien agendó, reprogramó o canceló la llamada (ver "Conectar GoHighLevel" en docs/PLAYBOOK-lead-magnet.md)
// Se llama desde un workflow, con la acción Webhook. En "Custom Data" van:
//   clave   el valor de EMAILS_CITA_CLAVE     (también se acepta en el encabezado x-clave)
//   evento  agendada | reprogramada | cancelada
// El email, el nombre y la hora de la cita (calendar.startTime y calendar.selectedTimezone) los agrega GHL solo.
const crypto = require('crypto');
const { activo, citaAgendada, citaCancelada, enSegundoPlano, deLocal, zonaValida } = require('./_emails');

const texto = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 200);
const resumen = s => crypto.createHash('sha256').update(String(s)).digest();

// "2027-01-05T15:00:00" es hora local de selectedTimezone; con Z o +00:00 ya es una hora exacta. Otro formato no se adivina.
function fechaDe(v, zona) {
  const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)(?::\d\d(?:\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.exec(texto(v, 40));
  if (!m) return null;
  if (m[6]) { const f = new Date(texto(v, 40)); return isNaN(f) ? null : f; }
  return zonaValida(zona) ? deLocal(+m[1], +m[2], +m[3], +m[4], +m[5], zona) : null;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const extra = b.customData || {}, cal = b.calendar || {};

  const clave = process.env.EMAILS_CITA_CLAVE;
  const recibida = texto(req.headers['x-clave'] || extra.clave || b.clave, 200);
  if (!clave || !crypto.timingSafeEqual(resumen(recibida), resumen(clave))) return res.status(401).json({ ok: false, error: 'clave incorrecta' });

  const email = texto(b.email || extra.email, 160).toLowerCase();
  const evento = texto(extra.evento || b.evento, 20).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !['agendada', 'reprogramada', 'cancelada'].includes(evento)) {
    return res.status(400).json({ ok: false, error: 'falta el email o el evento (agendada, reprogramada o cancelada)' });
  }
  if (!activo(email)) return res.status(200).json({ ok: true, emails: 'apagados' });
  if (evento === 'cancelada') { enSegundoPlano(citaCancelada(email)); return res.status(200).json({ ok: true }); }

  const zona = texto(cal.selectedTimezone || extra.zona, 60);
  const inicio = fechaDe(extra.inicio || cal.startTime, zona);
  // Aunque la fecha no se entienda, se cortan los emails que la empujaban a agendar
  enSegundoPlano(citaAgendada({ email, nombre: texto(b.first_name || b.full_name || extra.nombre, 80), zona: '' }, inicio));
  if (!inicio) {
    console.error('cita: no se entendió la fecha', texto(extra.inicio || cal.startTime, 60), zona);
    return res.status(422).json({ ok: false, error: 'no se entendió la fecha de la cita' });
  }
  return res.status(200).json({ ok: true, inicio: inicio.toISOString() });
};
