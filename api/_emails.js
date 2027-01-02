// Emails del embudo por Resend. Cada secuencia se programa entera cuando la persona hace algo (scheduled_at de Resend, hasta 30 días)
// y se cancela lo pendiente cuando pasa a otra etapa, agenda o se da de baja. Los textos están en docs/EMAILS-embudo.md.
// Quién dispara cada una:
//   plan-parcial   dejó el contacto y no terminó el quiz   api/recurso.js
//   plan-califica  amarillo y verde del semáforo           api/recurso.js
//   no-califica    rojo del semáforo, o no califica en la aplicación   api/recurso.js y api/aplicacion.js
//   aplicacion     empezó a aplicar y todavía no agendó    api/aplicacion.js
//   cita           agendó la llamada                       api/cita.js (aviso de GoHighLevel)
// Los recordatorios con día, hora y link de la llamada NO salen de acá: van en GoHighLevel.
//
// APAGADO por defecto. No sale ningún email hasta que estén todas: EMAILS_ACTIVOS=si, RESEND_API_KEY, EMAILS_REMITENTE,
// EMAILS_SECRETO y DATABASE_URL. Opcionales: EMAILS_RESPONDER_A y EMAILS_SOLO_A (lista de emails separados por coma: solo esos
// reciben, para probar). Fuera de producción solo manda si EMAILS_SOLO_A está cargada.
const crypto = require('crypto');
const { neon } = require('@neondatabase/serverless');
const { waitUntil } = require('@vercel/functions');
const TEXTOS = require('./_emails-textos');
const TABLAS = require('./_emails-tablas');

const SITIO = 'https://dealmakerconsulting.com';
const PLAN = 'https://plan.dealmakerconsulting.com';
const ZONA = 'America/Argentina/Buenos_Aires';
const MIN = 60e3, HORA = 60 * MIN, DIA = 24 * HORA;

// Cuándo sale cada correo: min = minutos después · dia = días después, a las 10:00 de la persona.
// entrega = lleva el plan que pidió: no se corta aunque agende o pase a otra secuencia (solo con la baja).
// El 1.1 sale a los 5 minutos, para que primero se abra WhatsApp, y a cualquier hora (nocturno): lo está esperando.
const SECUENCIAS = {
  'plan-parcial': { prioridad: 1, correos: [{ id: '3.1', min: 60 }, { id: '3.2', dia: 1 }] },
  'plan-califica': { prioridad: 2, correos: [{ id: '1.1', min: 5, entrega: true, nocturno: true }, { id: '1.2', min: 24 * 60 }, { id: '1.3', dia: 3 }, { id: '1.4', dia: 5 }, { id: '1.5', dia: 7 }, { id: '1.6', dia: 9 }, { id: '1.7', dia: 11 }] },
  'no-califica': { prioridad: 2, correos: [{ id: '2.1', min: 30, entrega: true }, { id: '2.2', dia: 4 }, { id: '2.3', dia: 10 }, { id: '2.4', dia: 20 }] },
  aplicacion: { prioridad: 3, correos: [{ id: '4.1', min: 30 }, { id: '4.2', dia: 1 }, { id: '4.3', dia: 3 }] },
  // 18 correos en 72 horas: ver turnosCita()
  cita: { prioridad: 4, correos: Array.from({ length: 18 }, (_, i) => ({ id: '5.' + (i + 1) })) },
};
const TURNOS_DEL_DIA = [[9, 0], [11, 0], [13, 0], [15, 0], [17, 0], [19, 0]];
// Lo que marcó en el quiz (bottleneck) → {{frena}}. Las opciones viejas no están: ese párrafo no sale.
const FRENA = {
  consultas: 'que no te llegan consultas',
  'no-compran': 'que te escriben pero no te compran',
  horas: 'que cambiás horas por plata y no podés crecer',
  'pasar-online': 'que no sabés cómo pasar del presencial al online',
  precio: 'que no sabés cuánto cobrar ni cómo venderlo',
  solo: 'que tenés clientes pero hacés todo solo',
};

// ---------- Encendido ----------
function activo(email) {
  if (process.env.EMAILS_ACTIVOS !== 'si') return false;
  const faltan = ['RESEND_API_KEY', 'EMAILS_REMITENTE', 'EMAILS_SECRETO', 'DATABASE_URL'].filter(k => !process.env[k]);
  if (faltan.length) { console.error('emails: EMAILS_ACTIVOS=si pero falta', faltan.join(', ')); return false; }
  const solo = String(process.env.EMAILS_SOLO_A || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  if (solo.length) return solo.includes(email);
  return !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';
}

// Si las tablas todavía no existen (42P01), las crea y repite. Dos pedidos juntos pueden crearlas a la vez: el segundo se ignora.
async function consulta(texto, valores) {
  const sql = neon(process.env.DATABASE_URL);
  try { return await sql.query(texto, valores); } catch (e) {
    if (e.code !== '42P01') throw e;
    for (const t of TABLAS) await sql.query(t).catch(x => { if (!['23505', '42P07', '42710'].includes(x.code)) throw x; });
    return sql.query(texto, valores);
  }
}

// ---------- Horarios en la zona de la persona ----------
function zonaValida(z) {
  try { if (z) { new Intl.DateTimeFormat('en-US', { timeZone: z }); return z; } } catch (e) {}
  return '';
}
function local(fecha, zona) {
  const p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: zona, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
    .formatToParts(fecha).forEach(x => { p[x.type] = +x.value; });
  return p;
}
// Hora local → fecha real. Se corrige dos veces por si justo cambia la hora oficial.
function deLocal(anio, mes, dia, hora, minuto, zona) {
  const quiero = Date.UTC(anio, mes - 1, dia, hora, minuto);
  let t = quiero;
  for (let i = 0; i < 2; i++) {
    const p = local(new Date(t), zona);
    t += quiero - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  }
  return new Date(t);
}
// Ningún correo sale entre las 22 y las 8: pasa a las 8:30 siguientes
function deDia(fecha, zona) {
  const p = local(fecha, zona);
  if (p.hour >= 8 && p.hour < 22) return fecha;
  return deLocal(p.year, p.month, p.day + (p.hour >= 22 ? 1 : 0), 8, 30, zona);
}
function cuando(correo, ahora, zona) {
  if (correo.min) { const t = new Date(ahora.getTime() + correo.min * MIN); return correo.nocturno ? t : deDia(t, zona); }
  const p = local(ahora, zona);
  return deLocal(p.year, p.month, p.day + correo.dia, 10, 0, zona);
}
// Llamada agendada: uno al instante, uno cada 2 horas ese día (hasta 6) y 6 por día los siguientes, hasta 72 horas después
// o hasta una hora antes de la llamada, lo que pase primero.
function turnosCita(ahora, inicio, zona) {
  const fin = Math.min(ahora.getTime() + 3 * DIA, inicio.getTime() - HORA);
  const p = local(ahora, zona);
  const turnos = [ahora];
  if (p.hour < 8) TURNOS_DEL_DIA.slice(1).forEach(([h, m]) => turnos.push(deLocal(p.year, p.month, p.day, h, m, zona)));   // agendó de madrugada
  else for (let i = 1; i < 6; i++) {
    const t = new Date(ahora.getTime() + i * 2 * HORA), q = local(t, zona);
    if (q.day === p.day && q.hour < 22) turnos.push(t);
  }
  for (let d = 1; d <= 3; d++) {
    TURNOS_DEL_DIA.forEach(([h, m]) => turnos.push(deLocal(p.year, p.month, p.day + d, h, m, zona)));
  }
  return turnos.filter((t, i) => i === 0 || t.getTime() <= fin);
}

// ---------- Texto ----------
// Solo la primera palabra y solo letras: el nombre lo escribe cualquiera en el formulario y no puede meter links en un email
function primerNombre(n) {
  const x = String(n || '').trim().split(/\s+/)[0] || '';
  return /^[\p{L}\p{M}'’-]{2,30}$/u.test(x) ? x[0].toUpperCase() + x.slice(1) : '';
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mayuscula = s => s.replace(/^([¿¡"]*)(\p{L})/u, (_, a, b) => a + b.toUpperCase());

function armar(id, persona) {
  const t = TEXTOS[id];
  if (!t) throw new Error('no existe el correo ' + id);
  const nombre = primerNombre(persona.nombre);
  const conNombre = s => nombre ? s.replace(/\{\{nombre\}\}/g, nombre)
    : (/^\{\{nombre\}\}, /.test(s) ? mayuscula(s.replace(/^\{\{nombre\}\}, /, '')) : s).replace(/,? \{\{nombre\}\}/g, '').replace(/\{\{nombre\}\}/g, '');
  const LINKS = {
    LINK_PLAN: [persona.plan || PLAN, 'Abrir mi plan'],
    LINK_LLAMADA: [persona.llamada || SITIO + '/agenda', 'Elegir día y horario'],
    LINK_QUIZ: [PLAN, 'Terminar mi plan'],
    LINK_CASOS: [SITIO + '/#casos', 'Ver los casos'],
    LINK_INSTAGRAM: ['https://www.instagram.com/ramiro.previley', 'mi Instagram'],
  };
  const baja = linkBaja(persona.email);
  const frena = Object.prototype.hasOwnProperty.call(FRENA, persona.frena || '') ? FRENA[persona.frena] : '';
  const parrafos = t.cuerpo.filter(s => frena || !s.includes('{{frena}}')).map(s => conNombre(s).replace(/\{\{frena\}\}/g, frena));
  const pie = 'Recibís este mail porque dejaste tus datos en DealMaker';
  const text = parrafos.map(s => s.replace(/\[(LINK_[A-Z]+)\]/g, (_, k) => LINKS[k][0])).join('\n\n') +
    '\n\n' + pie + ', si no querés más mails, ' + baja;
  const html = '<!doctype html><html lang="es"><body style="margin:0;padding:24px 16px;background:#fff">' +
    '<div style="max-width:560px;margin:0 auto;font:16px/1.6 -apple-system,BlinkMacSystemFont,\'Segoe UI\',Arial,sans-serif;color:#111">' +
    parrafos.map(s => '<p style="margin:0 0 16px">' +
      esc(s).replace(/\[(LINK_[A-Z]+)\]/g, (_, k) => '<a href="' + esc(LINKS[k][0]) + '" style="color:#111;font-weight:600">' + LINKS[k][1] + '</a>') + '</p>').join('') +
    '<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #eee;font-size:12px;color:#777">' + pie +
    ', <a href="' + esc(baja) + '" style="color:#777">no quiero recibir más mails</a></p></div></body></html>';
  return { subject: conNombre(t.asunto).replace(/[\r\n]+/g, ' '), text, html };
}

// ---------- Baja ----------
const firma = email => crypto.createHmac('sha256', process.env.EMAILS_SECRETO || '').update('baja:' + email).digest('base64url').slice(0, 32);
const linkBaja = email => SITIO + '/api/baja?e=' + Buffer.from(email).toString('base64url') + '&t=' + firma(email);
// Devuelve el email si el link es legítimo, o ''
function emailDeBaja(e, t) {
  if (!process.env.EMAILS_SECRETO) return '';
  const email = Buffer.from(String(e || ''), 'base64url').toString();
  const a = Buffer.from(String(t || '')), b = Buffer.from(firma(email));
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? email : '';
}

// ---------- Resend ----------
// Reintenta si Resend está saturado (429), con error de su lado (5xx) o sin respuesta. La clave de idempotencia evita duplicados.
async function resend(ruta, cuerpo, clave) {
  let motivo = 'sin respuesta', status = 0;
  for (let intento = 0; intento < 4; intento++) {
    if (intento) await new Promise(ok => setTimeout(ok, 600 * intento));
    try {
      const r = await fetch('https://api.resend.com' + ruta, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json', ...(clave ? { 'Idempotency-Key': clave } : {}) },
        body: cuerpo ? JSON.stringify(cuerpo) : undefined,
        signal: AbortSignal.timeout(8000),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) return { ok: true, id: j.id };
      status = r.status;
      motivo = 'HTTP ' + r.status + ' ' + String(j.message || '').slice(0, 200);
      if (r.status < 500 && r.status !== 429) break;
    } catch (e) { motivo = e.message; }
  }
  return { ok: false, status, motivo };
}

// Cancela lo que todavía no salió. filtro: condición SQL extra (texto fijo de este archivo, nunca datos de afuera)
async function cancelar(email, filtro = 'true') {
  const filas = await consulta(
    `update emails_programados set estado = 'cancelado'
     where email = $1 and estado in ('reservado', 'programado', 'cancelar-fallo') and enviar_en > now() and ${filtro} returning id, resend_id`, [email]);
  let fallos = 0;
  for (const f of filas) {
    if (!f.resend_id) continue;
    const r = await resend('/emails/' + encodeURIComponent(f.resend_id) + '/cancel');
    if (r.ok) continue;
    fallos++;
    console.error('emails: no se pudo cancelar', f.id, r.motivo);
    await consulta("update emails_programados set estado = 'cancelar-fallo', detalle = $2 where id = $1", [f.id, r.motivo]);
  }
  return { cancelados: filas.length - fallos, fallos };
}

async function programar(persona, secuencia, correos) {
  if (!correos.length) return 0;
  // Se reserva la secuencia entera de una vez, así un aviso que llega en el medio (agendó, se dio de baja) la encuentra y la corta.
  // Los que ya recibió o ya están programados no se reservan de nuevo.
  const reservados = await consulta(
    `insert into emails_programados (email, secuencia, correo, entrega, enviar_en)
     select $1, $2, x.id, x.entrega, x.cuando from jsonb_to_recordset($3::jsonb) as x(id text, entrega boolean, cuando timestamptz)
     on conflict do nothing returning id, correo`,
    [persona.email, secuencia, JSON.stringify(correos.map(c => ({ id: c.id, entrega: !!c.entrega, cuando: c.cuando.toISOString() })))]);
  // Y al revés: si agendó o se dio de baja justo antes de la reserva, se corta acá
  const [c0] = await consulta('select baja, cita_inicio from emails_contactos where email = $1', [persona.email]);
  if (c0 && c0.baja) await cancelar(persona.email);
  else if (secuencia !== 'cita' && c0 && c0.cita_inicio && new Date(c0.cita_inicio) > new Date()) await cancelar(persona.email, "secuencia <> 'cita' and not entrega");

  let programados = 0;
  const baja = linkBaja(persona.email);
  for (const c of correos) {
    const fila = reservados.find(f => f.correo === c.id);
    if (!fila) continue;
    const id = fila.id;
    if (!(await consulta("select 1 from emails_programados where id = $1 and estado = 'reservado'", [id])).length) continue;
    const m = armar(c.id, persona);
    const cuerpo = {
      from: process.env.EMAILS_REMITENTE, to: [persona.email], subject: m.subject, html: m.html, text: m.text,
      headers: { 'List-Unsubscribe': '<' + baja + '>', 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
      tags: [{ name: 'secuencia', value: secuencia }, { name: 'correo', value: c.id.replace('.', '-') }],
    };
    if (process.env.EMAILS_RESPONDER_A) cuerpo.reply_to = process.env.EMAILS_RESPONDER_A;
    if (c.cuando.getTime() > Date.now() + 30e3) cuerpo.scheduled_at = c.cuando.toISOString();
    // La clave no puede ser solo el número de fila: otra base (una de prueba) repite números y Resend rechaza el envío (409)
    const clave = 'dm-' + id + '-' + crypto.createHash('sha256').update([persona.email, c.id, c.cuando.toISOString()].join('|')).digest('hex').slice(0, 24);
    const r = await resend('/emails', cuerpo, clave);
    if (!r.ok) {
      console.error('emails: Resend no aceptó', c.id, r.motivo);
      await consulta("update emails_programados set estado = 'error', detalle = $2 where id = $1", [id, r.motivo]);
      continue;
    }
    const sigue = await consulta("update emails_programados set estado = 'programado', resend_id = $2 where id = $1 and estado = 'reservado' returning id", [id, r.id]);
    if (sigue.length) programados++;
    else await resend('/emails/' + encodeURIComponent(r.id) + '/cancel');   // lo cancelaron mientras se programaba (agendó o se dio de baja)
  }
  return programados;
}

async function contacto(email, zona) {
  const filas = await consulta(
    `insert into emails_contactos (email, zona) values ($1, nullif($2, ''))
     on conflict (email) do update set zona = coalesce(nullif($2, ''), emails_contactos.zona), actualizado = now() returning zona, cita_inicio, baja`, [email, zonaValida(zona)]);
  return filas[0];
}

// persona: { email, nombre, zona, frena (respuesta del quiz), plan (link a su plan), llamada (link para agendar) } · cierra: secuencia que se corta antes de empezar
async function iniciar(secuencia, persona, { cierra } = {}) {
  if (!activo(persona.email)) return { ok: false, motivo: 'emails apagados' };
  const def = SECUENCIAS[secuencia], ahora = new Date();
  const c = await contacto(persona.email, persona.zona);
  if (c.baja) return { ok: false, motivo: 'se dio de baja' };
  const zona = zonaValida(c.zona) || ZONA;
  // Los que recibió hace más de 60 días se pueden volver a mandar si vuelve a entrar
  await consulta("update emails_programados set estado = 'vencido' where email = $1 and estado in ('reservado', 'programado', 'cancelar-fallo') and enviar_en < now() - interval '60 days'", [persona.email]);
  if (cierra && SECUENCIAS[cierra]) await cancelar(persona.email, `secuencia = '${cierra}'`);

  // Una sola secuencia a la vez: si está en una más avanzada (por ejemplo, ya agendó), de esta solo sale el plan que pidió
  const enCurso = await consulta("select distinct secuencia from emails_programados where email = $1 and estado in ('reservado', 'programado') and enviar_en > now() and not entrega", [persona.email]);
  const conCita = c.cita_inicio && new Date(c.cita_inicio) > ahora;
  const tapada = conCita || enCurso.some(f => SECUENCIAS[f.secuencia] && SECUENCIAS[f.secuencia].prioridad > def.prioridad);
  if (!tapada) await cancelar(persona.email, 'not entrega');
  let correos = def.correos.map(x => ({ ...x, cuando: cuando(x, ahora, zona) }));
  if (tapada) correos = correos.filter(x => x.entrega);
  if (correos.some(x => x.entrega)) {
    // El plan se manda una sola vez: si estaba por salir se reemplaza por el nuevo, si ya salió no se repite
    await cancelar(persona.email, 'entrega');
    const ya = await consulta("select 1 from emails_programados where email = $1 and entrega and estado in ('reservado', 'programado') limit 1", [persona.email]);
    if (ya.length) correos = correos.filter(x => !x.entrega);
  }
  return { ok: true, programados: await programar(persona, secuencia, correos) };
}

// Agendó o reprogramó: corta todo lo que empujaba a agendar y programa los de antes de la llamada, sin repetir los que ya recibió
async function citaAgendada(persona, inicio) {
  if (!activo(persona.email)) return { ok: false, motivo: 'emails apagados' };
  const c = await contacto(persona.email, persona.zona);
  const conFecha = inicio && inicio > new Date();
  // Primero la fecha y después el corte: así una secuencia que se esté programando a la vez ve la cita
  if (conFecha) await consulta('update emails_contactos set cita_inicio = $2 where email = $1', [persona.email, inicio.toISOString()]);
  await cancelar(persona.email, 'not entrega');
  if (!conFecha) return { ok: false, motivo: 'sin fecha futura' };
  if (c.baja) return { ok: false, motivo: 'se dio de baja' };
  const vistos = (await consulta("select correo from emails_programados where email = $1 and secuencia = 'cita' and estado in ('reservado', 'programado') and enviar_en > now() - interval '60 days'", [persona.email])).map(f => f.correo);
  const ids = SECUENCIAS.cita.correos.map(x => x.id).filter(id => !vistos.includes(id));
  let turnos = turnosCita(new Date(), inicio, zonaValida(c.zona) || ZONA);
  if (vistos.length) turnos = turnos.slice(1);   // reprogramó: nada al instante, sigue en el próximo turno
  // Si no entran todos, el último turno es siempre el de cierre (5.18)
  const n = Math.min(turnos.length, ids.length);
  const elegidos = n < ids.length ? (n ? [...ids.slice(0, n - 1), n > 1 || vistos.length ? ids[ids.length - 1] : ids[0]] : []) : ids;
  return { ok: true, programados: await programar(persona, 'cita', elegidos.map((id, i) => ({ id, cuando: turnos[i] }))) };
}

async function citaCancelada(email) {
  if (!activo(email)) return { ok: false, motivo: 'emails apagados' };
  await consulta('update emails_contactos set cita_inicio = null, actualizado = now() where email = $1', [email]);
  return { ok: true, ...(await cancelar(email, "secuencia = 'cita'")) };
}

// La baja funciona aunque los envíos estén apagados
async function darDeBaja(email) {
  await consulta('insert into emails_contactos (email, baja) values ($1, now()) on conflict (email) do update set baja = coalesce(emails_contactos.baja, now()), actualizado = now()', [email]);
  return cancelar(email);
}

// Sigue trabajando después de responder: la persona no espera a Resend, y si falla no afecta al formulario
function enSegundoPlano(promesa) {
  waitUntil(Promise.resolve(promesa).then(
    r => { if (r && r.motivo !== 'emails apagados') console.log('emails:', JSON.stringify(r)); },
    e => console.error('emails: falló', e.message)));
}

module.exports = { SECUENCIAS, SITIO, resend, activo, iniciar, citaAgendada, citaCancelada, darDeBaja, emailDeBaja, linkBaja, enSegundoPlano, armar, turnosCita, cuando, deLocal, zonaValida };
