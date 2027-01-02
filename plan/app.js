// Formulario del Roadmap DealMaker FIT: 8 pasos, valida solo el formato y la calificación la decide el servidor.
// Orden: primero los datos de contacto (nombre, WhatsApp, email e Instagram) y después 7 preguntas de un toque:
// a qué te dedicás → cómo trabajás → horas de presencial → cuánto generás (USD) → asesorados online → qué te frena
// → si publicás contenido. El último toque envía todo.
// Al pasar el paso 1 el contacto se guarda como registro parcial (api/recurso.js), por si la persona abandona.
// También queda en la cookie dm_lead (30 días), para que la aplicación a la llamada (/aplicar) no vuelva a pedir lo mismo.
// Nada personal viaja en la URL: nombre, Instagram y profesión van por sessionStorage.
(function () {
  var form = document.getElementById('lm-form');
  if (!form) return;
  var pasos = form.querySelectorAll('.paso');
  var respuestas = {};
  var actual = 1;
  var ULTIMO = 8;
  var contacto = null;       // datos del paso 1, ya validados
  var parcialEnviado = '';   // último contacto que se guardó como parcial
  var barra = form.querySelector('.progreso .barra');
  var atras = form.querySelector('.progreso .atras');

  function ir(n) {
    actual = n;
    pasos.forEach(function (p) { p.hidden = p.getAttribute('data-paso') !== String(n); });
    form.style.setProperty('--avance', n / ULTIMO);
    barra.setAttribute('aria-valuenow', n);
    atras.hidden = n === 1;
    // Si el teclado del celular dejó el formulario arriba de la pantalla, se vuelve a mostrar desde el principio
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function siguiente(n) { return n + 1; }
  function anterior(n) { return n - 1; }

  // Opciones: al tocar una, pasa al siguiente paso con 160 ms de demora
  form.querySelectorAll('.paso[data-campo]').forEach(function (paso) {
    var n = +paso.getAttribute('data-paso');
    paso.querySelectorAll('.opcion').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        paso.querySelectorAll('.opcion').forEach(function (x) { x.classList.remove('elegida'); });
        b.classList.add('elegida');
        respuestas[paso.getAttribute('data-campo')] = b.getAttribute('data-valor');
        setTimeout(function () { if (n < ULTIMO) ir(siguiente(n)); else enviar(paso); }, 160);
      });
    });
  });
  atras.addEventListener('click', function () { if (actual > 1) ir(anterior(actual)); });

  // País obligatorio: se completa solo con la cookie del país de la IP o la zona horaria; si no se detecta, lo elige la persona
  var ZONAS = {
    'America/Argentina': 'AR', 'America/Buenos_Aires': 'AR', 'America/Montevideo': 'UY', 'America/Santiago': 'CL',
    'America/Asuncion': 'PY', 'America/La_Paz': 'BO', 'America/Lima': 'PE', 'America/Bogota': 'CO', 'America/Guayaquil': 'EC',
    'America/Caracas': 'VE', 'America/Mexico_City': 'MX', 'America/Monterrey': 'MX', 'America/Cancun': 'MX', 'America/Tijuana': 'MX',
    'America/Costa_Rica': 'CR', 'America/Panama': 'PA', 'America/Guatemala': 'GT', 'America/El_Salvador': 'SV',
    'America/Tegucigalpa': 'HN', 'America/Managua': 'NI', 'America/Santo_Domingo': 'DO', 'America/Puerto_Rico': 'PR',
    'Europe/Madrid': 'ES', 'America/Sao_Paulo': 'BR', 'America/New_York': 'US', 'America/Chicago': 'US',
    'America/Denver': 'US', 'America/Los_Angeles': 'US'
  };
  var zona = '';
  try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var cookie = function (k) { var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + k + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; };
  var pais = cookie('pais_ip') || ZONAS[zona] || ZONAS[zona.split('/').slice(0, 2).join('/')] || '';
  var select = form.elements.prefijo;
  for (var i = 0; pais && i < select.options.length; i++) {
    if (select.options[i].value.indexOf(pais + '|') === 0) { select.selectedIndex = i; break; }
  }

  // Error: mensaje debajo de los campos y el campo en rojo (con foco) hasta que se corrija
  function mostrarError(paso, t, campo) {
    var e = paso.querySelector('.error'); e.textContent = t; e.hidden = false;
    if (campo) { campo.classList.add('invalido'); campo.focus(); }
  }
  form.querySelectorAll('.campo input, .campo select').forEach(function (c) {
    c.addEventListener(c.tagName === 'SELECT' ? 'change' : 'input', function () { c.classList.remove('invalido'); });
  });

  // Paso 1: Enter o "Siguiente" valida el contacto, lo guarda como parcial y pasa a las preguntas
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (actual !== 1) return;
    var paso = form.querySelector('.paso[data-paso="' + actual + '"]');
    var f = form.elements;
    paso.querySelector('.error').hidden = true;
    var nombre = f.nombre.value.trim();
    var email = f.email.value.trim().toLowerCase();
    // Instagram: acepta @usuario, el link completo o el usuario pelado
    var ig = f.instagram.value.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[/?#].*$/, '').replace(/^@/, '').toLowerCase();
    var digitos = f.whatsapp.value.replace(/\D/g, '');
    var pre = select.value.split('|');

    if (!nombre) return mostrarError(paso, 'Escribí tu nombre.', f.nombre);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return mostrarError(paso, 'Revisá tu email.', f.email);
    if (!select.value) return mostrarError(paso, 'Elegí tu país.', select);
    if (digitos.length < 8) return mostrarError(paso, 'Revisá tu número de WhatsApp.', f.whatsapp);
    if (!/^[A-Za-z0-9._]{1,30}$/.test(ig)) return mostrarError(paso, 'Escribí tu usuario de Instagram, por ejemplo @ramiro.previley.', f.instagram);

    if (document.activeElement) document.activeElement.blur();
    contacto = { nombre: nombre, email: email, ig: ig, telefono: pre[1] + ' ' + digitos, pais: pre[0], codigo_pais: pre[1] };
    guardarParcial();
    recordarLead();
    ir(2);
  });

  // Cookie dm_lead: contacto, profesión e ingresos, compartida con dealmakerconsulting.com/aplicar (assets/aplicar.js)
  function recordarLead() {
    var l = { n: contacto.nombre, e: contacto.email, t: contacto.telefono, p: contacto.pais, cp: contacto.codigo_pais, ig: contacto.ig };
    if (respuestas.profesion) l.pr = respuestas.profesion;
    if (respuestas.facturacion) l.f = respuestas.facturacion;
    var dominio = /(^|\.)dealmakerconsulting\.com$/.test(location.hostname) ? '; Domain=dealmakerconsulting.com' : '';
    try { document.cookie = 'dm_lead=' + encodeURIComponent(JSON.stringify(l)) + '; Path=/; Max-Age=2592000; SameSite=Lax; Secure' + dominio; } catch (e) {}
  }

  // Anuncio de origen: el de la dirección o, si llegó antes y volvió, el guardado (assets/origen.js)
  function origen() { return (window.dmOrigen && window.dmOrigen.leer()) || {}; }

  // Lo que viaja en los dos envíos (parcial y completo): contacto y de dónde vino la visita
  function base() {
    var o = origen();
    return {
      nombre: contacto.nombre, email: contacto.email, instagram: contacto.ig,
      telefono: contacto.telefono, pais: contacto.pais, codigo_pais: contacto.codigo_pais, zona_horaria: zona,
      utm_source: o.utm_source || '', utm_medium: o.utm_medium || '',
      utm_campaign: o.utm_campaign || '', utm_content: o.utm_content || '',
      utm_term: o.utm_term || '', utm_id: o.utm_id || '',
      fbclid: o.fbclid || '', pagina: location.href, website: form.elements.website.value
    };
  }

  // Registro parcial: sale una vez por contacto, sin esperar la respuesta. No va a Meta.
  function guardarParcial() {
    var huella = JSON.stringify(contacto);
    if (huella === parcialEnviado) return;
    parcialEnviado = huella;
    var cuerpo = base();
    cuerpo.parcial = true;
    try {
      fetch('/api/recurso', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), keepalive: true })
        .catch(function () {});
    } catch (e) {}
  }

  // Envío: mientras tanto el último paso muestra "Armando tu plan…" y no deja tocar otra opción
  var CAMPOS = ['profesion', 'modalidad', 'horas', 'facturacion', 'asesorados', 'bottleneck', 'contenido'];
  function enviar(paso) {
    if (!contacto) return ir(1);
    for (var k = 0; k < CAMPOS.length; k++) { if (!respuestas[CAMPOS[k]]) return ir(k + 2); }
    var datos = contacto;
    var controles = paso.querySelectorAll('button');
    var aviso = paso.querySelector('.enviando');
    controles.forEach(function (x) { x.disabled = true; });
    atras.disabled = true;
    paso.querySelector('.error').hidden = true;
    aviso.hidden = false;
    recordarLead();

    var q = new URLSearchParams(location.search);
    var cuerpo = base();
    var extra = {
      ejerce: respuestas.facturacion === 'nada' ? 'no' : 'si', profesion: respuestas.profesion, facturacion: respuestas.facturacion,
      bottleneck: respuestas.bottleneck, modalidad: respuestas.modalidad, horas: respuestas.horas,
      asesorados: respuestas.asesorados, contenido: respuestas.contenido,
      fbp: cookie('_fbp'), fbc: cookie('_fbc') || (origen().fbclid ? 'fb.1.' + origen().t + '.' + origen().fbclid : ''),
      test_event_code: q.get('test_event_code') || '',
      // Permiso de cookies (assets/aviso.js): con 'no' o 'pendiente' el servidor no manda el Lead a Meta
      cookies: (window.dmCookies && window.dmCookies.estado) || cookie('dm_cookies') || (/^Europe\//.test(zona) ? 'pendiente' : '')
    };
    for (var x in extra) cuerpo[x] = extra[x];

    // Si falla una vez (red, servidor lento), se reintenta solo a los 1,5 s antes de avisar
    var pedir = function () {
      return fetch('/api/recurso', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    };
    pedir()
      .catch(function () { return new Promise(function (ok) { setTimeout(ok, 1500); }).then(pedir); })
      .then(function (j) {
        // Semáforo (lo decide el servidor):
        //   rojo     no califica: pide el plan por WhatsApp y queda en el seguimiento por email.
        //   amarillo califica: pide el plan por WhatsApp y el setter busca agendarle la llamada.
        //   verde    califica del todo: va directo a la landing (video + calendario), con la opción de pedir el plan por WhatsApp.
        // La etapa (qué documento recibe) sale siempre de la facturación. Nada de esto es un dato personal.
        var semaforo = j.semaforo || (j.califica ? 'amarillo' : 'rojo');
        var datosLink = 'e=' + (j.etapa || 1) + '&c=' + encodeURIComponent(respuestas.facturacion) +
          '&v=' + encodeURIComponent(respuestas.profesion) + '&b=' + encodeURIComponent(respuestas.bottleneck);
        // Las respuestas en 6 dígitos (las arma el servidor): con eso el plan abre con su cuello de botella
        var dPlan = (String(j.url || '').match(/[?&]d=([0-9-]{6})(?:&|$)/) || [])[1];
        if (dPlan) datosLink += '&d=' + dPlan;
        try { sessionStorage.setItem('lm', JSON.stringify({ n: datos.nombre.split(/\s+/)[0], ig: datos.ig, pr: respuestas.profesion, cb: respuestas.bottleneck })); } catch (err) {}

        if (semaforo === 'verde') {
          // Lead: el servidor ya lo mandó a Meta; el píxel manda el mismo acá, antes de salir a la landing (mismo event_id)
          if (j.evento && j.evento.id && window.dmMeta && window.dmMeta.pixel) window.dmMeta.pixel(j.evento.nombre, j.evento.id, j.evento.custom);
          var destino = 'de=plan&' + datosLink;
          ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'].forEach(function (k) {
            if (origen()[k]) destino += '&' + k + '=' + encodeURIComponent(origen()[k]);
          });
          try { sessionStorage.setItem('dm_de_plan', datosLink); } catch (err) {}
          // En plan.dealmakerconsulting.com la landing es el dominio principal. En la vista previa de Vercel se sale del
          // "modo plan" (/?plan=0) y los datos del link viajan en sessionStorage.
          var landing = /^plan\./.test(location.hostname)
            ? location.protocol + '//' + location.host.replace(/^plan\./, '') + '/?' + destino
            : '/?plan=0';
          setTimeout(function () { location.href = landing; }, 350);
          return;
        }

        try {
          // Lead (solo amarillo): la página que sigue lo manda por el píxel con el mismo event_id (api/medicion.js).
          // Los datos de la persona quedan en esta pestaña solo hasta que carga esa página, para la coincidencia del píxel.
          if (j.evento && j.evento.id) {
            var partes = datos.nombre.toLowerCase().split(/\s+/);
            var ud = { em: datos.email, ph: datos.telefono.replace(/\D/g, ''), fn: partes[0], country: datos.pais.toLowerCase() };
            if (partes.length > 1) ud.ln = partes[partes.length - 1];
            sessionStorage.setItem('dm_meta_pendiente', JSON.stringify({ n: j.evento.nombre, id: j.evento.id, c: j.evento.custom, ud: ud }));
          }
        } catch (err) {}
        location.href = '/confirmacion-2?' + datosLink + '&s=' + semaforo;
      })
      .catch(function () {
        controles.forEach(function (x) { x.disabled = false; });
        atras.disabled = false;
        aviso.hidden = true;
        paso.querySelectorAll('.opcion').forEach(function (x) { x.classList.remove('elegida'); });
        mostrarError(paso, 'No se pudo enviar. Tocá tu respuesta de nuevo.');
      });
  }
})();

// Tiras de testimonios y casos: avanzan solas una tarjeta cada 3 s y vuelven al principio al llegar al final.
// Se frenan 8 s cuando la persona las toca o desliza, mientras hay un video abierto y cuando no están en pantalla.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.tira').forEach(function (tira, i) {
    var visible = false;
    var pausaHasta = 0;
    var pausar = function () { pausaHasta = Date.now() + 8000; };
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(function (ev) { tira.addEventListener(ev, pausar, { passive: true }); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }, { threshold: .4 }).observe(tira);
    } else {
      visible = true;
    }
    // Las dos tiras no se mueven al mismo tiempo
    setTimeout(function () {
      setInterval(function () {
        var video = document.querySelector('.case-modal');
        if (!visible || document.hidden || Date.now() < pausaHasta || (video && !video.hidden)) return;
        var tarjeta = tira.firstElementChild;
        if (!tarjeta) return;
        var paso = tarjeta.getBoundingClientRect().width + 12;
        var fin = tira.scrollLeft + tira.clientWidth >= tira.scrollWidth - 8;
        tira.scrollTo({ left: fin ? 0 : tira.scrollLeft + paso, behavior: 'smooth' });
      }, 3000);
    }, i * 1500);
  });
})();
