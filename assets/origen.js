// De qué anuncio vino la persona (utm_* y fbclid), en todo el recorrido: anuncio → cuestionario → plan → agenda → GHL.
// La guarda en la cookie dm_origen (30 días), compartida entre dealmakerconsulting.com y plan.dealmakerconsulting.com, porque
// los links de adentro (y el plan que llega por WhatsApp) no traen los UTM en la dirección.
//   dmOrigen.leer()            {utm_source, …, fbclid}: lo que trae la dirección o, si no trae nada, lo guardado.
//   dmOrigen.sumar(url)        la misma url con esos datos agregados (sin pisar los que ya tenga).
//   dmOrigen.calendario(url)   el calendario de GHL con el origen y, si ya llenó el cuestionario, con nombre, email y WhatsApp.
// Si vuelve por otro anuncio con UTM, vale el último. Si vuelve sin UTM, queda el que ya tenía.
(function () {
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];
  var q = new URLSearchParams(location.search);
  function cookie(k) {
    try { var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + k + '=([^;]*)')); return m ? JSON.parse(decodeURIComponent(m[1])) || {} : {}; } catch (e) { return {}; }
  }
  var o = cookie('dm_origen'), nuevo = false;
  if (UTM.some(function (k) { return q.get(k); })) {
    var n = {};
    UTM.forEach(function (k) { if (q.get(k)) n[k] = q.get(k).slice(0, 200); });
    // El mismo anuncio (por ejemplo, del cuestionario a la web): se conserva su fbclid. Otro anuncio: se empieza de cero
    if (UTM.every(function (k) { return n[k] === o[k]; })) { n.fbclid = o.fbclid; n.t = o.t; }
    o = n;
    nuevo = true;
  }
  if (q.get('fbclid') && q.get('fbclid') !== o.fbclid) { o.fbclid = q.get('fbclid').slice(0, 300); o.t = Date.now(); nuevo = true; }
  if (nuevo) {
    try {
      var v = encodeURIComponent(JSON.stringify(o));
      if (v.length < 3600) document.cookie = 'dm_origen=' + v + '; Path=/; Max-Age=2592000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '') +
        (/(^|\.)dealmakerconsulting\.com$/.test(location.hostname) ? '; Domain=dealmakerconsulting.com' : '');
    } catch (e) {}
  }

  function sumar(url, datos) {
    try {
      var u = new URL(url, location.href);
      UTM.concat('fbclid').forEach(function (k) { if (o[k] && !u.searchParams.has(k)) u.searchParams.set(k, o[k]); });
      for (var k in datos || {}) if (datos[k]) u.searchParams.set(k, datos[k]);
      return u.toString();
    } catch (e) { return url; }
  }
  window.dmOrigen = {
    leer: function () { return o; },
    sumar: function (url) { return sumar(url); },
    calendario: function (url) {
      var l = cookie('dm_lead');
      if (!l.n || !l.e) return sumar(url);
      var partes = String(l.n).trim().split(/\s+/);
      return sumar(url, { first_name: partes[0], last_name: partes.slice(1).join(' '), email: l.e, phone: l.t ? '+' + String(l.t).replace(/\D/g, '') : '' });
    }
  };
})();
