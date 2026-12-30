// GoHighLevel (Inbound Webhook). Lo usan api/recurso.js (quiz del plan) y api/aplicacion.js (aplicación a la llamada).
// Dos webhooks, cada uno con su workflow en GHL:
//   GHL_WEBHOOK_URL            leads calificados del plan (el de siempre).
//   GHL_WEBHOOK_CONTACTOS_URL  opcional: todos los demás contactos, para las secuencias de email y WhatsApp. Cada envío lleva
//                              "tipo": plan-parcial, plan-no-califica, aplicacion-parcial, aplicacion-califica o aplicacion-no-califica.
// GHL a veces tarda: cada intento tiene su tope (5 s y 3 s) para que el lead nunca se quede esperando.
// Si GHL no responde, igual se le contesta al formulario y la persona sigue su camino.
async function enviarGHL(datos, destino = process.env.GHL_WEBHOOK_URL, quien = 'recurso') {
  if (!destino) return { ok: false, motivo: 'falta el webhook de GHL' };
  const TOPES = [5000, 3000];
  let motivo = 'sin respuesta';
  for (let intento = 0; intento < TOPES.length; intento++) {
    const control = new AbortController();
    const timer = setTimeout(() => control.abort(), TOPES[intento]);
    const inicio = Date.now();
    try {
      const r = await fetch(destino, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
        signal: control.signal,
      });
      console.log(quien + ': GHL respondió', r.status, 'en', Date.now() - inicio, 'ms');
      if (r.ok) return { ok: true };
      motivo = 'HTTP ' + r.status;
    } catch (e) {
      motivo = e.name === 'AbortError' ? 'GHL tardó más de ' + TOPES[intento] / 1000 + ' s' : e.message;
      console.error(quien + ': GHL intento', intento + 1, motivo);
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, motivo };
}

// Webhook de contactos: si no está cargado, no se manda nada y no es un error
function enviarContacto(datos, quien) {
  const destino = process.env.GHL_WEBHOOK_CONTACTOS_URL;
  if (!destino) return Promise.resolve({ ok: false, motivo: 'no se manda (falta GHL_WEBHOOK_CONTACTOS_URL)' });
  return enviarGHL(datos, destino, quien);
}

module.exports = { enviarGHL, enviarContacto };
