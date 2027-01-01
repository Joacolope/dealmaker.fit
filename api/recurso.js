// POST /api/recurso — registro del Roadmap DealMaker FIT (plan.dealmakerconsulting.com)
// Califica en el servidor; solo si califica manda el lead a GHL y, en paralelo, el Lead a Meta por CAPI desde acá.
// La respuesta trae el event_id de ese Lead para que el píxel del navegador mande el mismo (deduplicación).
// Todos los registros (califiquen o no) quedan en la base propia (Neon + respaldo en Vercel Blob, ver _leads.js).
// Registro parcial (parcial: true): el formulario pide primero el contacto y lo manda apenas la persona pasa ese paso.
// Queda en Vercel Blob (carpeta roadmap-parciales). No va a Meta ni a la tabla de Neon: no es un lead hasta que termina.
// Webhook de contactos (GHL_WEBHOOK_CONTACTOS_URL, opcional, ver _ghl.js): recibe los parciales y los que no califican,
// para poder mandarles emails. Los calificados siguen yendo solo a GHL_WEBHOOK_URL.
// Emails (apagados hasta que se carguen sus variables, ver _emails.js): el parcial, el que califica y el que no, cada uno con su secuencia.
// Variables de entorno: GHL_WEBHOOK_URL, META_PIXEL_ID, META_CAPI_ACCESS_TOKEN, DATABASE_URL, BLOB_READ_WRITE_TOKEN,
// META_TEST_EVENT_CODE (opc.), GHL_WEBHOOK_CONTACTOS_URL (opc.)
const { enviarLead, idDeRespaldo } = require('./_meta-capi');
const { guardarRegistro, guardarEnCarpeta } = require('./_leads');
const { enviarGHL, enviarContacto } = require('./_ghl');
const emails = require('./_emails');

const RECURSO = 'roadmap-dealmaker-fit';
const SITIO_PLAN = 'https://plan.dealmakerconsulting.com';

// Valores permitidos de cada pregunta: valor → texto de la opción, que va a GHL como <campo>_texto
const EJERCE = { si: 'Sí, ya tengo clientes', no: 'Todavía no' };
const PROFESION = {
  online: 'Entrenador online',
  entrenador: 'Entrenador personal o profe de gimnasio',
  empleado: 'Empleado en relación de dependencia',
  nutricionista: 'Nutricionista',
  kinesiologo: 'Kinesiólogo',
  dueno: 'Dueño de gimnasio o estudio',
  estudiante: 'Todavía estoy estudiando',
  otro: 'Trabajo en otra cosa',
  // Opciones anteriores: las acepta por si alguien tenía la página vieja abierta
  osteopata: 'Osteópata',
};
// Profesiones que no califican aunque facturen (desde el 2026-11-16)
const NO_CALIFICA = ['empleado', 'estudiante', 'otro'];
const FACTURACION = {
  nada: 'Todavía nada',
  'menos-1000': 'Menos de 1.000 USD',
  '1000-2000': 'Entre 1.000 y 2.000 USD',
  '2000-3000': 'Entre 2.000 y 3.000 USD',
  '3000-4000': 'Entre 3.000 y 4.000 USD',
  '4000-5000': 'Entre 4.000 y 5.000 USD',
  'mas-5000': 'Más de 5.000 USD',
  // Rangos anteriores: los acepta por si alguien tenía la página vieja abierta
  '1000-3000': 'Entre $1k y $3k',
  '3000-5000': 'Entre $3k y $5k',
};
// ¿Qué te frena hoy? (paso 7). Se sigue llamando "bottleneck" en GHL y en la base.
const BOTTLENECK = {
  consultas: 'No me llegan consultas',
  'no-compran': 'Me escriben pero no me compran',
  horas: 'Trabajo por hora',
  'pasar-online': 'No sé cómo pasar del presencial al online',
  precio: 'Cobro muy barato',
  solo: 'Vendo bien, pero TODO depende de mí',
  // Opciones anteriores (¿En qué sentís que necesitás más ayuda?): las acepta por si alguien tenía la página vieja abierta
  captar: 'Saber conseguir clientes por redes sociales',
  estables: 'Tener ingresos más estables',
  presencial: 'No depender de lo presencial y generar nuevas fuentes de ingresos',
  organico: 'Mejorar mi contenido orgánico',
  publicidad: 'Optimizar mis campañas de publicidad',
  equipo: 'Armar equipo y saber delegar',
  clientes: 'Necesito más clientes',
  contenido: 'No sé qué contenido subir para atraer clientes',
  convertir: 'Tengo seguidores, pero no se convierten en clientes',
  precios: 'Cobro poco por lo que hago',
  tiempo: 'No me da el tiempo, todo depende de mí',
  diferenciacion: 'Diferenciarme en mi mercado',
  leads: 'No tengo suficientes leads',
  calificados: 'Tengo leads pero no son calificados',
  conversion: 'Convertir mejor a los leads que ya genero',
  escalar: 'Escalar sin depender de mí',
};

// Preguntas nuevas del formulario de 8 pasos. Son opcionales para el servidor: la página vieja no las manda.
const MODALIDAD = { presencial: 'Solo presencial', mixto: 'Presencial y algo online', online: 'Solo online', 'sin-clientes': 'Todavía no tengo clientes' };
const HORAS = { 'no-presencial': 'No hago presencial', 'menos-4': 'Menos de 4', '4-8': 'De 4 a 8', '8-10': 'De 8 a 10', 'mas-10': 'Más de 10' };
const ASESORADOS = { ninguno: 'Ninguno', '1-5': 'De 1 a 5', '6-15': 'De 6 a 15', '16-30': 'De 16 a 30', 'mas-30': 'Más de 30' };
const CONTENIDO = { 'casi-nunca': 'Casi nunca', 'a-veces': 'A veces, sin plan', semanal: 'Todas las semanas', diario: 'Todos los días' };
const NUEVAS = { modalidad: MODALIDAD, horas: HORAS, asesorados: ASESORADOS, contenido: CONTENIDO };

// La etapa sale solo del rango de facturación
const ETAPA = {
  nada: 1, 'menos-1000': 1, '1000-2000': 2, '2000-3000': 2, '3000-4000': 3, '4000-5000': 3, 'mas-5000': 4,
  '1000-3000': 2, '3000-5000': 3,
};
const SLUG = [null, 'tecnico', 'crecimiento', 'emprendedor', 'empresario'];
const NOMBRE = [null, 'Coach Técnico', 'Coach online', 'Experto', 'Marca fitness'];

// api/reintentar-meta.js no reintenta los que tienen este estado
const SIN_PERMISO = 'sin permiso de cookies';

// Respuestas que viajan en el link del plan (&d=, un dígito por pregunta): con eso plan/roadmap/cuello.js arma su cuello de botella.
// Mismas listas y mismo orden que CODIGO en ese archivo. Una opción nueva va al final.
const CODIGO_PLAN = [
  ['profesion', ['online', 'entrenador', 'nutricionista', 'kinesiologo', 'dueno', 'estudiante', 'otro', 'empleado']],
  ['bottleneck', ['consultas', 'no-compran', 'horas', 'pasar-online', 'precio', 'solo']],
  ['modalidad', ['presencial', 'mixto', 'online', 'sin-clientes']],
  ['horas', ['no-presencial', 'menos-4', '4-8', '8-10', 'mas-10']],
  ['asesorados', ['ninguno', '1-5', '6-15', '16-30', 'mas-30']],
  ['contenido', ['casi-nunca', 'a-veces', 'semanal', 'diario']],
];
const codigoPlan = d => CODIGO_PLAN.map(([campo, valores]) => { const i = valores.indexOf(d[campo]); return i < 0 ? '-' : i; }).join('');

const texto = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 200);
const permitido = (lista, v) => Object.prototype.hasOwnProperty.call(lista, v);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Método no permitido' });
  }

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }

  // Honeypot: si un bot llenó el campo oculto, se responde ok y no se hace nada
  if (b.website) return res.status(200).json({ ok: true });

  const email = texto(b.email, 160).toLowerCase();
  const d = {
    nombre: texto(b.nombre, 80),
    email,
    instagram: texto(b.instagram, 30).replace(/^@/, '').toLowerCase(),
    telefono: texto(b.telefono, 30),
    pais: texto(b.pais, 2).toUpperCase(),
    codigo_pais: texto(b.codigo_pais, 6),
    zona_horaria: texto(b.zona_horaria, 60),
    ejerce: texto(b.ejerce, 10),
    profesion: texto(b.profesion, 20),
    facturacion: texto(b.facturacion, 20),
    // Cuello de botella: se guarda en GHL, no va a Meta
    bottleneck: texto(b.bottleneck, 20),
    modalidad: texto(b.modalidad, 20), horas: texto(b.horas, 20), asesorados: texto(b.asesorados, 20), contenido: texto(b.contenido, 20),
    utm_source: texto(b.utm_source), utm_medium: texto(b.utm_medium), utm_campaign: texto(b.utm_campaign),
    utm_content: texto(b.utm_content), utm_term: texto(b.utm_term), utm_id: texto(b.utm_id),
    fbclid: texto(b.fbclid, 300), pagina: texto(b.pagina, 500),
  };

  const contactoMal = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !d.nombre || !d.telefono ||
    (d.instagram && !/^[a-z0-9._]{1,30}$/.test(d.instagram));

  // Registro parcial: solo el contacto. Se guarda y se responde; no califica, no va a Meta.
  if (b.parcial === true) {
    if (contactoMal) return res.status(400).json({ ok: false, error: 'Datos incompletos o inválidos' });
    const parcial = {
      parcial: true, tipo: 'plan-parcial', recurso: RECURSO, fecha: new Date().toISOString(),
      nombre: d.nombre, email, instagram: d.instagram, telefono: d.telefono, pais: d.pais, codigo_pais: d.codigo_pais,
      zona_horaria: d.zona_horaria, utm_source: d.utm_source, utm_medium: d.utm_medium, utm_campaign: d.utm_campaign,
      utm_content: d.utm_content, utm_term: d.utm_term, utm_id: d.utm_id, fbclid: d.fbclid, pagina: d.pagina,
      prueba: email.endsWith('@resend.dev') || d.utm_source === 'prueba-tecnica',
    };
    emails.enSegundoPlano(emails.iniciar('plan-parcial', { email, nombre: d.nombre, zona: d.zona_horaria }));
    const [respaldo, ghl] = await Promise.all([guardarEnCarpeta(parcial, 'roadmap-parciales'), enviarContacto(parcial, 'recurso')]);
    return res.status(200).json({ ok: true, parcial: true, guardado: { respaldo: respaldo.ok || respaldo.motivo, ghl: ghl.ok || ghl.motivo } });
  }

  if (contactoMal ||
      !permitido(EJERCE, d.ejerce) || !permitido(PROFESION, d.profesion) || !permitido(FACTURACION, d.facturacion) ||
      !permitido(BOTTLENECK, d.bottleneck) ||
      Object.keys(NUEVAS).some(k => d[k] && !permitido(NUEVAS[k], d[k]))) {
    return res.status(400).json({ ok: false, error: 'Datos incompletos o inválidos' });
  }

  // Califica el que genera USD 1.000 o más al mes y no es empleado ni estudiante. El paso de ayuda no califica ni descalifica.
  // Desde el 2026-11-16 no se pregunta si trabaja con clientes: "Todavía nada" cuenta como que no. La etapa sale solo de la facturación.
  if (!d.ejerce) d.ejerce = d.facturacion === 'nada' ? 'no' : 'si';
  if (d.ejerce === 'no' && d.facturacion !== 'nada') d.facturacion = 'menos-1000';   // formulario viejo (preguntaba si trabaja con clientes)
  d.ejerce_texto = EJERCE[d.ejerce];
  d.profesion_texto = PROFESION[d.profesion];
  d.facturacion_texto = FACTURACION[d.facturacion];
  d.bottleneck_texto = BOTTLENECK[d.bottleneck];
  Object.keys(NUEVAS).forEach(k => { if (d[k]) d[k + '_texto'] = NUEVAS[k][d[k]]; });
  const califica = d.facturacion !== 'menos-1000' && d.facturacion !== 'nada' && !NO_CALIFICA.includes(d.profesion);
  // Prioridad para el setter (va a GHL y a la base, no cambia quién califica): "alta" es el que ya tiene asesorados online
  // y publica contenido todas las semanas o todos los días. Sin esas respuestas (página vieja) queda en "media".
  const prioridad = !califica ? 'baja'
    : (d.asesorados && d.asesorados !== 'ninguno' && (d.contenido === 'semanal' || d.contenido === 'diario')) ? 'alta' : 'media';
  // Semáforo: a dónde va la persona al terminar (plan/app.js). rojo = no califica · amarillo = califica · verde = califica del todo
  const semaforo = !califica ? 'rojo' : prioridad === 'alta' ? 'verde' : 'amarillo';
  const etapa = ETAPA[d.facturacion];
  // n: el primer nombre, para la portada del plan. La página lo guarda y lo saca de la dirección apenas abre.
  const primerNombre = String(d.nombre || '').trim().split(/\s+/)[0].replace(/[^\p{L}'-]/gu, '').slice(0, 30);
  const url = SITIO_PLAN + '/roadmap/' + SLUG[etapa] + '?c=' + d.facturacion + '&d=' + codigoPlan(d) + (primerNombre ? '&n=' + encodeURIComponent(primerNombre) : '');
  const prueba = email.endsWith('@resend.dev') || d.utm_source === 'prueba-tecnica';
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const fbp = texto(b.fbp, 200);
  const fbc = texto(b.fbc, 300) || (d.fbclid ? 'fb.1.' + Date.now() + '.' + d.fbclid : '');
  const extra = {
    recurso: RECURSO, califica, prioridad, semaforo, etapa, etapa_nombre: NOMBRE[etapa], roadmap_url: url,
    fbp, fbc, ip, user_agent: texto(req.headers['user-agent'], 400), event_id: idDeRespaldo(email, RECURSO),
    prueba, consentimiento: true, fecha: new Date().toISOString(),
  };

  emails.enSegundoPlano(emails.iniciar(califica ? 'plan-califica' : 'no-califica', { email, nombre: d.nombre, zona: d.zona_horaria, frena: d.bottleneck, plan: url }));

  // 1. GoHighLevel (Inbound Webhook): el que califica va al webhook de siempre. GHL guarda el contacto; el Lead a Meta
  // no sale de su workflow, sale de acá (paso 2). El que no califica va al webhook de contactos, si está cargado.
  const pedidoGHL = califica
    ? enviarGHL({ ...d, ...extra })
    : enviarContacto({ ...d, ...extra, tipo: 'plan-no-califica' }, 'recurso');

  // 2. Lead por CAPI: solo si califica, aunque GHL falle o tarde
  let pedidoCAPI = Promise.resolve('no corresponde (no califica)');
  const custom = { recurso: RECURSO, califica, prioridad, semaforo, etapa, ejerce: d.ejerce, profesion: d.profesion, facturacion: d.facturacion };
  // La persona rechazó las cookies de medición, o está en Europa y no las aceptó: su Lead no va a Meta
  const sinPermiso = b.cookies === 'no' || b.cookies === 'pendiente';
  if (califica && sinPermiso) {
    pedidoCAPI = Promise.resolve(SIN_PERMISO);
  } else if (califica) {
    const testEventCode = email.endsWith('@resend.dev') ? texto(b.test_event_code || process.env.META_TEST_EVENT_CODE, 40) : '';
    if (!prueba || testEventCode) {
      pedidoCAPI = enviarLead({
        email, nombre: d.nombre, telefono: d.telefono, pais: d.pais, recurso: RECURSO,
        fbp, fbc, fbclid: d.fbclid, pagina: d.pagina,
        ip, userAgent: req.headers['user-agent'],
        testEventCode,
        custom,
      }).then(r => {
        if (!r.ok) console.error('recurso: Meta no recibió el Lead', r.motivo, email);
        return r.ok ? (r.prueba ? 'prueba' : true) : r.motivo;
      });
    } else {
      pedidoCAPI = Promise.resolve('no se manda (prueba sin test_event_code)');
    }
  }
  const [ghl, capi] = await Promise.all([pedidoGHL, pedidoCAPI]);
  if (califica && !ghl.ok) console.error('recurso: GHL no recibió el lead', ghl.motivo, email);

  // 3. Base propia: se guarda todo, con lo que respondieron GHL y Meta
  const base = await guardarRegistro({ ...d, ...extra, envio: { ghl: ghl.ok || ghl.motivo, capi } });

  return res.status(200).json({
    ok: true, califica, prioridad, semaforo, etapa, url,
    // El navegador manda este mismo Lead por el píxel, con el mismo event_id. Las pruebas no: contarían como lead real.
    evento: califica && !prueba && !sinPermiso ? { nombre: 'Lead', id: extra.event_id, custom } : null,
    guardado: { ghl: ghl.ok || ghl.motivo, base: base.ok || base.motivo, respaldo: base.respaldo, mail: 'no se manda', capi, califica, etapa },
  });
};
