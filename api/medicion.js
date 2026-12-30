// GET /api/medicion — el píxel de Meta del navegador, para los dos dominios.
// Es el único lugar donde se carga el píxel: cada página lo incluye con <script async src="/api/medicion"></script>.
// El ID sale de la variable de entorno META_PIXEL_ID (no hay ningún ID escrito en las páginas ni acá).
// Cada evento sale dos veces con el mismo event_id: por el píxel y por /api/evento (API de conversiones). Meta se queda con uno.
// Solo mide si assets/aviso.js lo permite (aviso de cookies): si ese archivo no carga o la persona rechaza, no se carga el píxel.
//   - PageView: en todas las páginas.
//   - El evento del atributo data-evento del <script> (hoy: Schedule en /gracias), una vez por pestaña.
//   - El evento que dejó pendiente la página anterior (hoy: Lead, que el servidor ya mandó desde /api/recurso).
//   - El que le pide la página con dmMeta.pixel (hoy: SubmitApplication en /aplicar, que el servidor ya mandó desde /api/aplicacion).
// Para probar: abrir cualquier página con ?test_event_code=TEST12345 (queda recordado en esa pestaña).

function navegador() {
  var ID = '__META_PIXEL_ID__';
  if (!ID || window.dmMeta) return;
  var yo = document.currentScript || document.querySelector('script[src^="/api/medicion"]');
  (window.dmCookies = window.dmCookies || []).push(function () {
  if (window.dmMeta) return;
  var q = new URLSearchParams(location.search);
  var sesion = {
    leer: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    poner: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    sacar: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  var cookie = function (k) { var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + k + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; };
  var nuevoId = function () {
    try { return crypto.randomUUID(); } catch (e) {}
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  };

  // Código de "Probar eventos": llega por la URL y se recuerda mientras dure la pestaña
  var prueba = q.get('test_event_code');
  if (prueba) sesion.poner('dm_meta_prueba', prueba); else prueba = sesion.leer('dm_meta_prueba') || '';

  // Evento que dejó pendiente la página anterior (el Lead del formulario, con los datos de la persona para la coincidencia)
  var pendiente = null;
  try { pendiente = JSON.parse(sesion.leer('dm_meta_pendiente') || 'null'); } catch (e) {}
  sesion.sacar('dm_meta_pendiente');

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
    n.queue = []; t = b.createElement(e); t.async = !0;
    t.src = v; s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  // Con datos de la persona, el píxel los hashea solo (SHA-256) antes de mandarlos
  fbq('init', ID, (pendiente && pendiente.ud) || {});

  // trackSingle: el evento va solo a este píxel, aunque otra etiqueta haya cargado uno distinto en la página
  function alPixel(nombre, id, datos) { fbq('trackSingle', ID, nombre, datos || {}, { eventID: id }); }

  // Espera hasta 1,5 s a que el píxel escriba la cookie _fbp (y _fbc si la visita viene de un anuncio)
  function alServidor(nombre, id) {
    var inicio = Date.now();
    (function probar() {
      var fbp = cookie('_fbp'), fbc = cookie('_fbc');
      if ((!fbp || (q.get('fbclid') && !fbc)) && Date.now() - inicio < 1500) return setTimeout(probar, 150);
      try {
        fetch('/api/evento', {
          method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ evento: nombre, id: id, url: location.href, fbp: fbp, fbc: fbc, fbclid: q.get('fbclid') || '', test_event_code: prueba })
        }).catch(function () {});
      } catch (e) {}
    })();
  }

  function evento(nombre) {
    var id = nuevoId();
    alPixel(nombre, id);
    alServidor(nombre, id);
    return id;
  }

  evento('PageView');
  if (pendiente && pendiente.n && pendiente.id) alPixel(pendiente.n, pendiente.id, pendiente.c);
  var propio = yo && yo.getAttribute('data-evento');
  if (propio && !sesion.leer('dm_meta_hecho_' + propio)) {
    sesion.poner('dm_meta_hecho_' + propio, '1');
    evento(propio);
  }
  // pixel: para un evento que el servidor ya mandó por su cuenta (mismo event_id), sin cambiar de página (hoy: SubmitApplication en /aplicar)
  window.dmMeta = { evento: evento, pixel: alPixel };
  });
}

module.exports = (req, res) => {
  const id = String(process.env.META_PIXEL_ID || '').trim();
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  if (!/^[0-9]{5,20}$/.test(id)) {
    console.error('medicion: falta META_PIXEL_ID (o no es un número): no se carga el píxel');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send('/* falta META_PIXEL_ID */');
  }
  // 10 min en el navegador, 1 día en la red de Vercel (cada deploy la vacía)
  res.setHeader('Cache-Control', 'public, max-age=600, s-maxage=86400');
  return res.status(200).send('(' + navegador.toString().replace('__META_PIXEL_ID__', id) + ')();');
};
