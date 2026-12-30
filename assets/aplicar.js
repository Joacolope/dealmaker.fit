// Aplicación a la llamada (/aplicar): contacto + preguntas antes del calendario. Valida solo el formato;
// la calificación la decide el servidor (api/aplicacion.js). Si califica, muestra el calendario con los datos cargados;
// si no, una salida al plan gratis.
// Funciona sola (pide todo) y también después del quiz del plan: lo que ya se sabe de la persona no se vuelve a pedir.
// Eso viaja en la cookie dm_lead (30 días, dominio dealmakerconsulting.com): contacto, profesión e ingresos.
// La escriben esta página y el quiz del plan (plan/app.js). Nada personal va en la URL.
(function () {
  var form = document.getElementById('ap-form');
  if (!form) return;
  var barra = form.querySelector('.progreso .barra');
  var atras = form.querySelector('.progreso .atras');
  var conocido = form.querySelector('.conocido');
  var select = form.elements.prefijo;
  var todos = [].slice.call(form.querySelectorAll('.paso'));
  var porId = function (id) { return form.querySelector('.paso[data-id="' + id + '"]'); };
  var cookie = function (k) { var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + k + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; };
  var q = new URLSearchParams(location.search);
  var zona = '';
  try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}

  var contacto = null;        // { nombre, email, ig, telefono, pais, codigo_pais }
  var respuestas = {};        // campo -> valor
  var pasos = [];             // pasos que le tocan a esta persona
  var actual = 0;
  var parcialEnviado = '';
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // --- Lo que ya se sabe (cookie dm_lead) ---
  var DOMINIO = /(^|\.)dealmakerconsulting\.com$/.test(location.hostname) ? '; Domain=dealmakerconsulting.com' : '';
  function leerLead() { try { return JSON.parse(cookie('dm_lead') || '{}') || {}; } catch (e) { return {}; } }
  function guardarLead() {
    var l = { n: contacto.nombre, e: contacto.email, t: contacto.telefono, p: contacto.pais, cp: contacto.codigo_pais, ig: contacto.ig };
    if (respuestas.profesion) l.pr = respuestas.profesion;
    if (respuestas.facturacion) l.f = respuestas.facturacion;
    document.cookie = 'dm_lead=' + encodeURIComponent(JSON.stringify(l)) + '; Path=/; Max-Age=2592000; SameSite=Lax; Secure' + DOMINIO;
  }
  function borrarLead() { document.cookie = 'dm_lead=; Path=/; Max-Age=0; SameSite=Lax; Secure' + DOMINIO; }
  var existe = function (campo, valor) { return !!valor && !!form.querySelector('.paso[data-campo="' + campo + '"] [data-valor="' + valor + '"]'); };

  var previo = leerLead();
  var sabidos = {};           // pasos que no se muestran porque el dato ya está
  if (previo.n && EMAIL.test(previo.e || '') && String(previo.t || '').replace(/\D/g, '').length >= 8) {
    contacto = { nombre: String(previo.n), email: String(previo.e), ig: String(previo.ig || ''), telefono: String(previo.t), pais: String(previo.p || ''), codigo_pais: String(previo.cp || '') };
    sabidos.contacto = true;
    if (existe('profesion', previo.pr)) { respuestas.profesion = previo.pr; sabidos.profesion = true; }
    if (existe('facturacion', previo.f)) { respuestas.facturacion = previo.f; sabidos.facturacion = true; }
  }

  function armarPasos() {
    pasos = todos.filter(function (p) { return !sabidos[p.getAttribute('data-id')]; });
    barra.setAttribute('aria-valuemax', pasos.length);
    conocido.hidden = !sabidos.contacto;
    if (sabidos.contacto) conocido.querySelector('b').textContent = contacto.nombre.split(/\s+/)[0];
  }
  conocido.querySelector('button').addEventListener('click', function () {
    borrarLead();
    contacto = null; respuestas = {}; sabidos = {};
    form.querySelectorAll('.opcion.elegida').forEach(function (x) { x.classList.remove('elegida'); x.setAttribute('aria-pressed', 'false'); });
    armarPasos();
    ir(0);
  });

  function ir(i) {
    actual = i;
    todos.forEach(function (p) { p.hidden = p !== pasos[i]; });
    form.style.setProperty('--avance', (i + 1) / pasos.length);
    barra.setAttribute('aria-valuenow', i + 1);
    atras.hidden = i === 0;
    // Si el teclado del celular dejó el formulario arriba de la pantalla, se vuelve a mostrar desde el principio
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  function avanzar() {
    guardarParcial();
    if (actual < pasos.length - 1) ir(actual + 1); else enviar();
  }
  atras.addEventListener('click', function () { if (actual > 0) ir(actual - 1); });

  function mostrarError(paso, t, campo) {
    var e = paso.querySelector('.error'); e.textContent = t; e.hidden = false;
    if (campo) { campo.classList.add('invalido'); campo.focus(); }
  }
  form.querySelectorAll('.campo input, .campo select, .campo textarea').forEach(function (c) {
    c.addEventListener(c.tagName === 'SELECT' ? 'change' : 'input', function () { c.classList.remove('invalido'); });
  });

  // --- Opciones de una respuesta: al tocar, pasa al siguiente paso con 160 ms de demora ---
  form.querySelectorAll('.paso[data-tipo="opciones"]').forEach(function (paso) {
    paso.querySelectorAll('.opcion').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        paso.querySelectorAll('.opcion').forEach(function (x) { x.classList.remove('elegida'); });
        b.classList.add('elegida');
        respuestas[paso.getAttribute('data-campo')] = b.getAttribute('data-valor');
        setTimeout(avanzar, 160);
      });
    });
  });

  // --- Opciones de varias respuestas: se marcan y desmarcan; la que tiene data-solo ("Todavía nada") no convive con las otras ---
  form.querySelectorAll('.paso[data-tipo="multi"] .opcion').forEach(function (b) {
    b.addEventListener('click', function () {
      var paso = b.closest('.paso');
      var marcar = !b.classList.contains('elegida');
      var solo = b.hasAttribute('data-solo');
      paso.querySelectorAll('.opcion').forEach(function (x) {
        if (x === b || (marcar && (solo || x.hasAttribute('data-solo')))) {
          var on = x === b && marcar;
          x.classList.toggle('elegida', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
      });
      paso.querySelector('.error').hidden = true;
    });
  });

  // --- País: se completa solo con la zona horaria; si no se detecta, lo elige la persona ---
  var ZONAS = {
    'America/Argentina': 'AR', 'America/Buenos_Aires': 'AR', 'America/Montevideo': 'UY', 'America/Santiago': 'CL',
    'America/Asuncion': 'PY', 'America/La_Paz': 'BO', 'America/Lima': 'PE', 'America/Bogota': 'CO', 'America/Guayaquil': 'EC',
    'America/Caracas': 'VE', 'America/Mexico_City': 'MX', 'America/Monterrey': 'MX', 'America/Cancun': 'MX', 'America/Tijuana': 'MX',
    'America/Costa_Rica': 'CR', 'America/Panama': 'PA', 'America/Guatemala': 'GT', 'America/El_Salvador': 'SV',
    'America/Tegucigalpa': 'HN', 'America/Managua': 'NI', 'America/Santo_Domingo': 'DO', 'America/Puerto_Rico': 'PR',
    'Europe/Madrid': 'ES', 'America/Sao_Paulo': 'BR', 'America/New_York': 'US', 'America/Chicago': 'US',
    'America/Denver': 'US', 'America/Los_Angeles': 'US'
  };
  var pais = cookie('pais_ip') || ZONAS[zona] || ZONAS[zona.split('/').slice(0, 2).join('/')] || '';
  for (var i = 0; pais && i < select.options.length; i++) {
    if (select.options[i].value.indexOf(pais + '|') === 0) { select.selectedIndex = i; break; }
  }

  // --- "Siguiente" o Enter: valida el paso que se está viendo (contacto, texto o varias respuestas) ---
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var paso = pasos[actual];
    var tipo = paso.getAttribute('data-tipo');
    var f = form.elements;
    var err = paso.querySelector('.error');
    if (err) err.hidden = true;

    if (tipo === 'contacto') {
      var nombre = f.nombre.value.trim();
      var email = f.email.value.trim().toLowerCase();
      // Instagram: acepta @usuario, el link completo o el usuario pelado
      var ig = f.instagram.value.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[/?#].*$/, '').replace(/^@/, '').toLowerCase();
      var digitos = f.whatsapp.value.replace(/\D/g, '');
      var pre = select.value.split('|');
      if (!nombre) return mostrarError(paso, 'Escribí tu nombre.', f.nombre);
      if (!select.value) return mostrarError(paso, 'Elegí tu país.', select);
      if (digitos.length < 8) return mostrarError(paso, 'Revisá tu número de WhatsApp.', f.whatsapp);
      if (!EMAIL.test(email)) return mostrarError(paso, 'Revisá tu email.', f.email);
      if (!/^[A-Za-z0-9._]{1,30}$/.test(ig)) return mostrarError(paso, 'Escribí tu usuario de Instagram, por ejemplo @ramiro.previley.', f.instagram);
      if (document.activeElement) document.activeElement.blur();
      contacto = { nombre: nombre, email: email, ig: ig, telefono: pre[1] + ' ' + digitos, pais: pre[0], codigo_pais: pre[1] };
      guardarLead();
      return avanzar();
    }
    if (tipo === 'texto') {
      var t = f.objetivo.value.trim();
      if (t.length < 3) return mostrarError(paso, 'Contanos tu objetivo en una frase.', f.objetivo);
      if (document.activeElement) document.activeElement.blur();
      respuestas.objetivo = t;
      return avanzar();
    }
    if (tipo === 'multi') {
      var elegidas = [].map.call(paso.querySelectorAll('.opcion.elegida'), function (x) { return x.getAttribute('data-valor'); });
      if (!elegidas.length) return mostrarError(paso, 'Marcá al menos una opción.');
      respuestas[paso.getAttribute('data-campo')] = elegidas;
      return avanzar();
    }
  });

  // Lo que viaja en los dos envíos (parcial y completo): contacto y de dónde vino la visita
  function base() {
    return {
      nombre: contacto.nombre, email: contacto.email, instagram: contacto.ig,
      telefono: contacto.telefono, pais: contacto.pais, codigo_pais: contacto.codigo_pais, zona_horaria: zona,
      utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '',
      utm_campaign: q.get('utm_campaign') || '', utm_content: q.get('utm_content') || '',
      utm_term: q.get('utm_term') || '', utm_id: q.get('utm_id') || '',
      fbclid: q.get('fbclid') || '', pagina: location.href, website: form.elements.website.value
    };
  }

  // Registro parcial: sale una vez por contacto, cuando la persona pasa su primer paso. No espera la respuesta ni va a Meta.
  function guardarParcial() {
    if (!contacto) return;
    var huella = JSON.stringify(contacto);
    if (huella === parcialEnviado) return;
    parcialEnviado = huella;
    var cuerpo = base();
    cuerpo.parcial = true;
    try {
      fetch('/api/aplicacion', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), keepalive: true })
        .catch(function () {});
    } catch (e) {}
  }

  // --- Envío: mientras tanto el último paso muestra "Un segundo…" y no deja tocar otra opción ---
  var CAMPOS = ['profesion', 'facturacion', 'objetivo', 'probado', 'precio', 'urgencia', 'inversion', 'decision'];
  function enviar() {
    if (!contacto) return ir(0);
    for (var k = 0; k < CAMPOS.length; k++) {
      if (!respuestas[CAMPOS[k]]) return ir(Math.max(0, pasos.indexOf(porId(CAMPOS[k]))));
    }
    var paso = pasos[actual];
    var controles = paso.querySelectorAll('button');
    var aviso = paso.querySelector('.enviando');
    controles.forEach(function (x) { x.disabled = true; });
    atras.disabled = true;
    paso.querySelector('.error').hidden = true;
    aviso.hidden = false;
    guardarLead();

    var cuerpo = base();
    CAMPOS.forEach(function (c) { cuerpo[c] = respuestas[c]; });
    cuerpo.fbp = cookie('_fbp'); cuerpo.fbc = cookie('_fbc');
    cuerpo.test_event_code = q.get('test_event_code') || '';
    // Permiso de cookies (assets/aviso.js): con 'no' o 'pendiente' el servidor no manda el evento a Meta
    cuerpo.cookies = (window.dmCookies && window.dmCookies.estado) || cookie('dm_cookies') || (/^Europe\//.test(zona) ? 'pendiente' : '');

    // Si falla una vez (red, servidor lento), se reintenta solo a los 1,5 s antes de avisar
    var pedir = function () {
      return fetch('/api/aplicacion', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    };
    pedir()
      .catch(function () { return new Promise(function (ok) { setTimeout(ok, 1500); }).then(pedir); })
      .then(function (j) { if (j.califica) mostrarAgenda(j); else mostrar('despues'); })
      .catch(function () {
        controles.forEach(function (x) { x.disabled = false; });
        atras.disabled = false;
        aviso.hidden = true;
        paso.querySelectorAll('.opcion').forEach(function (x) { x.classList.remove('elegida'); });
        mostrarError(paso, 'No se pudo enviar. Tocá tu respuesta de nuevo.');
      });
  }

  function mostrar(id) {
    document.getElementById('aplicacion').hidden = true;
    var s = document.getElementById(id);
    s.hidden = false;
    window.scrollTo(0, 0);
    return s;
  }

  // Califica: aparece el calendario de GHL con nombre, email y WhatsApp ya cargados (parámetros de precarga del widget)
  function mostrarAgenda(j) {
    var s = mostrar('agenda');
    var partes = contacto.nombre.split(/\s+/);
    document.getElementById('ap-nombre').textContent = 'Listo, ' + partes[0];
    var p = new URLSearchParams();
    p.set('first_name', partes[0]);
    if (partes.length > 1) p.set('last_name', partes.slice(1).join(' '));
    p.set('email', contacto.email);
    p.set('phone', '+' + contacto.telefono.replace(/\D/g, ''));
    var cal = s.querySelector('iframe[data-src]');
    var url = cal.getAttribute('data-src') + '?' + p.toString();
    cal.src = url;
    document.getElementById('ap-calendario').href = url;
    var sc = document.createElement('script');
    sc.src = 'https://link.msgsndr.com/js/form_embed.js';
    document.body.appendChild(sc);
    // El servidor ya mandó SubmitApplication a Meta; el píxel manda el mismo, con el mismo event_id (api/medicion.js)
    if (j.evento && j.evento.id && window.dmMeta && window.dmMeta.pixel) window.dmMeta.pixel(j.evento.nombre, j.evento.id, j.evento.custom);
  }

  armarPasos();
  ir(0);
})();
