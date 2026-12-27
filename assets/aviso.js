// Aviso de cookies de los dos dominios y permiso para medir. Se incluye en cada página con <script async src="/assets/aviso.js"></script>.
// Es el único lugar que decide si se puede medir. El píxel (api/medicion.js) y Google Tag Manager esperan su respuesta:
//   (window.dmCookies = window.dmCookies || []).push(function () { … })  → corre solo si está permitido.
// - Europa (según la zona horaria): no se carga nada hasta que la persona acepta.
// - Resto: se mide y se avisa; si rechaza, se corta, se borran las cookies y no se vuelve a cargar.
// La respuesta queda en la cookie dm_cookies (si / no), compartida entre los dos dominios, por 180 días.
// Google Tag Manager se carga desde acá en las páginas que traen data-gtm="GTM-…".
// Un enlace o botón con data-cookies vuelve a abrir el aviso.
(function () {
  if (window.dmCookies && window.dmCookies.abrir) return;
  var yo = document.currentScript;
  var GTM = yo && yo.getAttribute('data-gtm');
  var DOMINIO = 'dealmakerconsulting.com';
  var EUROPA = /^(Europe\/|Arctic\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe|Faeroe)$|Africa\/Ceuta$|Asia\/(Nicosia|Famagusta)$)/;
  var propio = location.hostname === DOMINIO || location.hostname.slice(-DOMINIO.length - 1) === '.' + DOMINIO;

  var zona = '';
  try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var leida = (document.cookie.match(/(?:^|;\s*)dm_cookies=(si|no)(?:;|$)/) || [])[1];
  // si / no: lo eligió la persona · pendiente: falta que elija y no se mide · aviso: se mide mientras no lo rechace
  var estado = leida || (EUROPA.test(zona) ? 'pendiente' : 'aviso');
  var cola = [].concat(window.dmCookies || []);
  var permitido = function () { return estado === 'si' || estado === 'aviso'; };
  var correr = function () { while (permitido() && cola.length) { try { cola.shift()(); } catch (e) { console.error(e); } } };

  function guardar(v) {
    document.cookie = 'dm_cookies=' + v + '; path=/; max-age=15552000; SameSite=Lax' + (propio ? '; domain=.' + DOMINIO : '') + (location.protocol === 'https:' ? '; Secure' : '');
  }
  function borrarMedicion() {
    document.cookie.split(';').forEach(function (c) {
      var k = c.split('=')[0].trim();
      if (!/^(_fbp|_fbc|_ga|_gid|_gat|_gcl)/.test(k)) return;
      ['', '; domain=' + location.hostname, '; domain=.' + DOMINIO].forEach(function (d) { document.cookie = k + '=; path=/; max-age=0' + d; });
    });
    try { sessionStorage.removeItem('dm_meta_pendiente'); } catch (e) {}
  }
  function consentimiento(v) {
    if (window.fbq) window.fbq('consent', v === 'si' ? 'grant' : 'revoke');
    if (!window.dataLayer) return;
    var g = v === 'si' ? 'granted' : 'denied';
    (function () { window.dataLayer.push(arguments); })('consent', 'update', { ad_storage: g, ad_user_data: g, ad_personalization: g, analytics_storage: g });
  }
  function elegir(v) {
    estado = window.dmCookies.estado = v;
    guardar(v);
    consentimiento(v);
    if (v === 'no') borrarMedicion();
    cerrar();
    correr();
  }

  // ===== Aviso =====
  var caja = null;
  function cerrar() {
    if (!caja) return;
    caja.remove(); caja = null;
    document.documentElement.style.removeProperty('--aviso');
  }
  // La barra fija de la landing se corre hacia arriba mientras el aviso está abierto (assets/landing.css usa --aviso)
  function medir() { if (caja) document.documentElement.style.setProperty('--aviso', (caja.offsetHeight + 8) + 'px'); }
  function abrir() {
    if (caja) return;
    if (!document.getElementById('dm-aviso-css')) {
      var css = document.createElement('style');
      css.id = 'dm-aviso-css';
      css.textContent = '.dm-aviso{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:90;box-sizing:border-box;width:min(640px,calc(100% - 24px));display:flex;align-items:center;gap:14px;padding:12px 14px 12px 18px;border:1px solid #e0e0db;border-radius:16px;background:#fff;color:#0a0a0a;box-shadow:0 16px 40px -12px rgba(0,0,0,.35);font:400 13.5px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",Arial,sans-serif;text-align:left}' +
        '.dm-aviso p{flex:1;margin:0}.dm-aviso a{color:inherit;text-decoration:underline;text-underline-offset:2px}' +
        '.dm-aviso div{display:flex;gap:8px;flex:none}.dm-aviso button{min-height:44px;margin:0;padding:0 16px;border:1px solid #0a0a0a;border-radius:999px;background:#fff;color:#0a0a0a;font-family:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer}' +
        '.dm-aviso button:focus-visible,.dm-aviso a:focus-visible{outline:3px solid #ffe100;outline-offset:2px}' +
        '@media(max-width:560px){.dm-aviso{flex-direction:column;align-items:stretch;gap:8px;padding:12px 14px}.dm-aviso div button{flex:1}}' +
        '@media print{.dm-aviso{display:none}}';
      document.head.appendChild(css);
    }
    caja = document.createElement('section');
    caja.className = 'dm-aviso';
    caja.setAttribute('aria-label', 'Aviso de cookies');
    caja.innerHTML = '<p>Usamos cookies para medir las visitas y mostrarte anuncios. <a href="https://' + DOMINIO + '/privacidad#cookies">Más información</a></p>' +
      '<div><button type="button" data-v="no">Rechazar</button><button type="button" data-v="si">Aceptar</button></div>';
    caja.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) elegir(b.getAttribute('data-v')); });
    document.body.appendChild(caja);
    medir();
  }
  addEventListener('resize', medir);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-cookies]');
    if (b) { e.preventDefault(); abrir(); }
  });

  window.dmCookies = { estado: estado, push: function (f) { cola.push(f); correr(); }, abrir: abrir };

  // Google Tag Manager: después de la carga (o a los 3,5 s), para no frenar la página
  if (GTM) cola.push(function () {
    var hecho = false;
    var cargar = function () {
      if (hecho || !permitido()) return;
      hecho = true;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      var s = document.createElement('script');
      s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
      document.head.appendChild(s);
    };
    if (document.readyState === 'complete') cargar(); else addEventListener('load', cargar);
    setTimeout(cargar, 3500);
  });
  correr();

  if (!leida) { if (document.body && document.readyState !== 'loading') abrir(); else document.addEventListener('DOMContentLoaded', abrir); }
})();
