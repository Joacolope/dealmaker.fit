// POST /api/respuesta — aviso de Resend (webhook email.received): alguien respondió un email.
// Se lo reenvía a EMAILS_REENVIAR_A (separados por coma: el primero recibe, el resto va en copia), con "Responder" apuntando a la persona.
// Del aviso solo se usa el número de email: el contenido se lee de Resend con nuestra clave, así un aviso inventado no manda nada.
// Si algo falla contesta 500 y Resend vuelve a avisar. La clave de idempotencia evita que llegue dos veces.
const { resend } = require('./_emails');

const DIAS = 3; // los avisos de mails más viejos no se reenvían
const direccion = s => (/<([^<>]+)>\s*$/.exec(String(s || '')) || [, String(s || '')])[1].trim().toLowerCase();
const linea = (s, max) => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

async function leer(ruta) {
  const r = await fetch('https://api.resend.com/emails/receiving/' + ruta, {
    headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY }, signal: AbortSignal.timeout(8000),
  });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Resend HTTP ' + r.status);
  return r.json();
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const id = String((b.data && b.data.email_id) || '');
  if (b.type !== 'email.received' || !/^[0-9a-f-]{36}$/i.test(id)) return res.status(200).json({ ok: true, reenviado: false });

  const { EMAILS_REMITENTE: remitente, RESEND_API_KEY } = process.env;
  const [destino, ...copia] = String(process.env.EMAILS_REENVIAR_A || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!destino || !remitente || !RESEND_API_KEY) { console.error('respuesta: falta EMAILS_REENVIAR_A, EMAILS_REMITENTE o RESEND_API_KEY'); return res.status(500).json({ ok: false }); }

  try {
    const m = await leer(id);
    const casilla = direccion(remitente);
    // Un mail nuestro que vuelve a entrar no se reenvía: daría vueltas para siempre
    if (!m || direccion(m.from) === casilla || Date.now() - new Date(m.created_at) > DIAS * 864e5) return res.status(200).json({ ok: true, reenviado: false });

    const responder = (m.reply_to && m.reply_to.length ? m.reply_to : [m.from]);
    let pie = '';
    if (m.attachments && m.attachments.length) {
      const a = await leer(id + '/attachments');
      pie = '\n\nAdjuntos (los links vencen pronto):\n' + ((a && a.data) || []).map(x => linea(x.filename || 'archivo', 120) + ': ' + x.download_url).join('\n');
    }
    const cuerpo = {
      from: remitente,
      to: [destino],
      ...(copia.length ? { cc: copia } : {}),
      reply_to: responder,
      subject: linea(m.subject, 200) || 'Respuesta sin asunto',
      text: 'De: ' + linea(m.from, 200) + '\n\n' + (m.text || (m.html ? 'Abrí este mail con formato para leerlo.' : '(sin texto)')) + pie,
    };
    if (m.html && !m.text) cuerpo.html = m.html;
    const r = await resend('/emails', cuerpo, 'respuesta-' + id);
    if (!r.ok) throw new Error(r.motivo);
    return res.status(200).json({ ok: true, reenviado: true });
  } catch (e) {
    console.error('respuesta: no se pudo reenviar', id, e.message);
    return res.status(500).json({ ok: false });
  }
};
