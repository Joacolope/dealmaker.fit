// POST /api/aplicacion — aplicación a la llamada (dealmakerconsulting.com/aplicar): las preguntas antes del calendario.
// Es independiente del quiz del plan (api/recurso.js): tiene su propia calificación, su propio evento y su propia carpeta.
// Califica en el servidor. Si califica, la página muestra el calendario y sale SubmitApplication a Meta por CAPI desde acá;
// la respuesta trae el event_id para que el píxel del navegador mande el mismo (deduplicación).
// Todo queda en Vercel Blob (carpetas aplicaciones y aplicaciones-parciales) y, si está cargado, va al webhook de contactos
// de GHL con su "tipo": aplicacion-parcial, aplicacion-califica o aplicacion-no-califica (ver _ghl.js).
// Variables de entorno: META_PIXEL_ID, META_CAPI_ACCESS_TOKEN, BLOB_READ_WRITE_TOKEN, GHL_WEBHOOK_CONTACTOS_URL (opc.),
// META_TEST_EVENT_CODE (opc.)
const { enviarEvento, idDeRespaldo } = require('./_meta-capi');
const { guardarEnCarpeta } = require('./_leads');
const { enviarContacto } = require('./_ghl');
const emails = require('./_emails');

const RECURSO = 'aplicacion-llamada';

// Valores permitidos de cada pregunta: valor → texto de la opción, que va a GHL como <campo>_texto.
// Profesión e ingresos usan los mismos valores que el quiz del plan, así GHL los lee igual vengan de donde vengan.
const PROFESION = {
  online: 'Entrenador online',
  entrenador: 'Entrenador personal o profe de gimnasio',
  nutricionista: 'Nutricionista',
  kinesiologo: 'Kinesiólogo',
  dueno: 'Dueño de gimnasio o estudio',
  estudiante: 'Todavía estoy estudiando',
  otro: 'Trabajo en otra cosa',
};
const FACTURACION = {
  nada: 'Todavía nada',
  'menos-1000': 'Menos de 1.000 USD',
  '1000-2000': 'Entre 1.000 y 2.000 USD',
  '2000-3000': 'Entre 2.000 y 3.000 USD',
  '3000-4000': 'Entre 3.000 y 4.000 USD',
  '4000-5000': 'Entre 4.000 y 5.000 USD',
  'mas-5000': 'Más de 5.000 USD',
};
const PROBADO = {
  contenido: 'Publicar contenido en Instagram',
  anuncios: 'Anuncios pagos',
  recomendaciones: 'Recomendaciones y boca a boca',
  curso: 'Un curso o una mentoría',
  nada: 'Todavía nada',
};
const PRECIO = {
  'no-cobro': 'Todavía no cobro online',
  'menos-50': 'Menos de 50 USD',
  '50-100': 'Entre 50 y 100 USD',
  '100-200': 'Entre 100 y 200 USD',
  'mas-200': 'Más de 200 USD',
};
const URGENCIA = { 'este-mes': 'Este mes', '1-3-meses': 'En 1 a 3 meses', 'mas-adelante': 'Más adelante', mirando: 'Solo estoy mirando' };
const INVERSION = { si: 'Sí', financiar: 'Sí, pero tendría que financiarlo', no: 'Hoy no puedo' };
const DECISION = { solo: 'Sí, decido yo', acompanado: 'La hablo con mi pareja o socio' };
const OPCIONES = { profesion: PROFESION, facturacion: FACTURACION, precio: PRECIO, urgencia: URGENCIA, inversion: INVERSION, decision: DECISION };

// No califican para la llamada (van a seguimiento por email): mismas reglas del plan + los que hoy no pueden o solo miran
const PROFESION_NO = ['estudiante', 'otro'];
const FACTURACION_NO = ['nada', 'menos-1000'];

// El que no califica recibe por email el plan de su etapa (mismas etapas que api/recurso.js)
const PLAN_DE = {
  nada: 'tecnico', 'menos-1000': 'tecnico', '1000-2000': 'crecimiento', '2000-3000': 'crecimiento',
  '3000-4000': 'emprendedor', '4000-5000': 'emprendedor', 'mas-5000': 'empresario',
};

const SIN_PERMISO = 'sin permiso de cookies';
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
  const contacto = {
    nombre: texto(b.nombre, 80),
    email,
    instagram: texto(b.instagram, 30).replace(/^@/, '').toLowerCase(),
    telefono: texto(b.telefono, 30),
    pais: texto(b.pais, 2).toUpperCase(),
    codigo_pais: texto(b.codigo_pais, 6),
    zona_horaria: texto(b.zona_horaria, 60),
    utm_source: texto(b.utm_source), utm_medium: texto(b.utm_medium), utm_campaign: texto(b.utm_campaign),
    utm_content: texto(b.utm_content), utm_term: texto(b.utm_term), utm_id: texto(b.utm_id),
    fbclid: texto(b.fbclid, 300), pagina: texto(b.pagina, 500),
  };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !contacto.nombre || !contacto.telefono ||
      (contacto.instagram && !/^[a-z0-9._]{1,30}$/.test(contacto.instagram))) {
    return res.status(400).json({ ok: false, error: 'Datos incompletos o inválidos' });
  }
  const prueba = email.endsWith('@resend.dev') || contacto.utm_source === 'prueba-tecnica';
  const fecha = new Date().toISOString();

  // Registro parcial: la persona dejó el contacto y empezó las preguntas. Se guarda y se responde; no califica ni va a Meta.
  if (b.parcial === true) {
    const parcial = { ...contacto, parcial: true, tipo: 'aplicacion-parcial', recurso: RECURSO, fecha, prueba };
    emails.enSegundoPlano(emails.iniciar('aplicacion', { email, nombre: contacto.nombre, zona: contacto.zona_horaria }));
    const [respaldo, ghl] = await Promise.all([guardarEnCarpeta(parcial, 'aplicaciones-parciales'), enviarContacto(parcial, 'aplicacion')]);
    return res.status(200).json({ ok: true, parcial: true, guardado: { respaldo: respaldo.ok || respaldo.motivo, ghl: ghl.ok || ghl.motivo } });
  }

  const d = { ...contacto, objetivo: texto(b.objetivo, 300) };
  Object.keys(OPCIONES).forEach(k => { d[k] = texto(b[k], 20); });
  const probado = Array.isArray(b.probado) ? [...new Set(b.probado.map(v => texto(v, 20)))].slice(0, 5) : [];
  if (!d.objetivo || !probado.length || probado.some(v => !permitido(PROBADO, v)) ||
      Object.keys(OPCIONES).some(k => !permitido(OPCIONES[k], d[k]))) {
    return res.status(400).json({ ok: false, error: 'Datos incompletos o inválidos' });
  }
  Object.keys(OPCIONES).forEach(k => { d[k + '_texto'] = OPCIONES[k][d[k]]; });
  d.probado = probado.join(', ');
  d.probado_texto = probado.map(v => PROBADO[v]).join(', ');

  // Califica para la llamada: ejerce, genera 1.000 USD o más al mes, puede invertir (aunque sea financiando) y no está solo mirando.
  const califica = !PROFESION_NO.includes(d.profesion) && !FACTURACION_NO.includes(d.facturacion) &&
    d.inversion !== 'no' && d.urgencia !== 'mirando';
  // Prioridad para el closer: "alta" es el que quiere empezar este mes y puede invertir sin financiar
  const prioridad = !califica ? 'baja' : (d.urgencia === 'este-mes' && d.inversion === 'si') ? 'alta' : 'media';

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const fbp = texto(b.fbp, 200);
  const fbc = texto(b.fbc, 300) || (d.fbclid ? 'fb.1.' + Date.now() + '.' + d.fbclid : '');
  const eventId = idDeRespaldo(email, RECURSO);
  const registro = {
    ...d, tipo: califica ? 'aplicacion-califica' : 'aplicacion-no-califica', recurso: RECURSO, califica, prioridad,
    fbp, fbc, ip, user_agent: texto(req.headers['user-agent'], 400), event_id: eventId, prueba, consentimiento: true, fecha,
  };

  // Emails (apagados hasta que se carguen sus variables, ver _emails.js): si califica, los que lo invitan a elegir horario
  // hasta que agende; si no, se corta eso y entra al seguimiento con el plan de su etapa.
  const persona = { email, nombre: d.nombre, zona: d.zona_horaria, plan: 'https://plan.dealmakerconsulting.com/roadmap/' + PLAN_DE[d.facturacion] + '?c=' + d.facturacion };
  emails.enSegundoPlano(califica ? emails.iniciar('aplicacion', persona) : emails.iniciar('no-califica', persona, { cierra: 'aplicacion' }));

  // SubmitApplication por CAPI: solo si califica. No sale si la persona rechazó las cookies de medición
  // (o está en Europa y no las aceptó), ni en las pruebas sin código de "Probar eventos".
  const custom = { recurso: RECURSO, califica, prioridad, profesion: d.profesion, facturacion: d.facturacion, urgencia: d.urgencia };
  const sinPermiso = b.cookies === 'no' || b.cookies === 'pendiente';
  let pedidoCAPI = Promise.resolve('no corresponde (no califica)');
  if (califica && sinPermiso) {
    pedidoCAPI = Promise.resolve(SIN_PERMISO);
  } else if (califica) {
    const testEventCode = email.endsWith('@resend.dev') ? texto(b.test_event_code || process.env.META_TEST_EVENT_CODE, 40) : '';
    if (!prueba || testEventCode) {
      pedidoCAPI = enviarEvento({
        evento: 'SubmitApplication', eventId,
        email, nombre: d.nombre, telefono: d.telefono, pais: d.pais,
        fbp, fbc, fbclid: d.fbclid, pagina: d.pagina, ip, userAgent: req.headers['user-agent'],
        testEventCode, custom,
      }).then(r => {
        if (!r.ok) console.error('aplicacion: Meta no recibió SubmitApplication', r.motivo, email);
        return r.ok ? (r.prueba ? 'prueba' : true) : r.motivo;
      });
    } else {
      pedidoCAPI = Promise.resolve('no se manda (prueba sin test_event_code)');
    }
  }

  const [ghl, capi] = await Promise.all([enviarContacto(registro, 'aplicacion'), pedidoCAPI]);
  const respaldo = await guardarEnCarpeta({ ...registro, envio: { ghl: ghl.ok || ghl.motivo, capi } }, 'aplicaciones');

  return res.status(200).json({
    ok: true, califica, prioridad,
    // El navegador manda este mismo evento por el píxel, con el mismo event_id. Las pruebas no: contarían como reales.
    evento: califica && !prueba && !sinPermiso ? { nombre: 'SubmitApplication', id: eventId, custom } : null,
    guardado: { ghl: ghl.ok || ghl.motivo, respaldo: respaldo.ok || respaldo.motivo, capi, califica },
  });
};
