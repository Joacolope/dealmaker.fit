// La nube de triángulos de la portada, en movimiento: llegan dispersos y arman los grupos, quedan flotando,
// se abren al pasar el mouse y se dispersan al bajar. Es la misma nube que nube.svg (mismas posiciones).
// Con "reducir movimiento", en el PDF o en capturas queda la imagen quieta.
(function () {
  var GRUPOS = [['#fffa77', .24, .24], ['#8052ff', .5, .3], ['#4c8dff', .76, .46], ['#ffb829', .25, .52], ['#22a98e', .54, .62], ['#fbe1d1', .35, .8], ['#e0489e', .75, .78]];
  var semilla = 11;
  function azar() { return (semilla = semilla * 16807 % 2147483647) / 2147483647; }
  function campana() { return (azar() + azar() + azar() - 1.5) / 1.5; }
  var T = [];
  GRUPOS.forEach(function (g, i) {
    [.5, .95].forEach(function (op, j) {
      for (var k = 0; k < 65; k++) T.push({ g: i, capa: i * 2 + j, dx: campana() * .2, dy: campana() * .19, r: 2 + azar() * 4, a: azar() * 6 });
    });
  });
  // Lo propio del movimiento va después, para no correr las posiciones
  T.forEach(function (t) {
    t.ix = azar(); t.iy = azar(); t.f = azar() * 6.28; t.v = .35 + azar() * .5; t.giro = (azar() - .5) * .7;
    t.espera = t.g * 90 + azar() * 450; t.mx = 0; t.my = 0;
  });
  var LLEGA = 1500, TAU = Math.PI * 2 / 3;
  var inicio = 0, corte = null;

  window.NUBE = function (lamina) {
    if (corte) corte();
    var b = document.body, caja = document.createElement('div');
    caja.className = 'nube';
    lamina.insertBefore(caja, lamina.firstChild);
    if (b.classList.contains('pdf') || b.classList.contains('solo') || !window.requestAnimationFrame || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var lienzo = document.createElement('canvas'), c = lienzo.getContext('2d');
    if (!c) return;
    lienzo.className = 'nube-viva';
    lienzo.setAttribute('aria-hidden', 'true');
    lamina.insertBefore(lienzo, caja);
    caja.style.visibility = 'hidden';
    var w = lamina.clientWidth, h = lamina.clientHeight, lado = caja.offsetWidth, x0 = caja.offsetLeft, y0 = caja.offsetTop;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), esc = lado / 600;
    lienzo.width = w * dpr; lienzo.height = h * dpr;
    lienzo.style.width = w + 'px'; lienzo.style.height = h + 'px';
    var mouse = null, pedido = 0, seVe = true;
    var radio = Math.max(90, lado * .2);

    function cuadro(ahora) {
      pedido = 0;
      if (!inicio) inicio = ahora;
      var pasado = ahora - inicio, s = ahora / 1000;
      var baja = Math.min(1, Math.max(0, window.scrollY / h)), abre = 1 + baja * 1.5;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      c.lineWidth = Math.max(.8, 1.1 * esc);
      var n = 0;
      for (var capa = 0; capa < GRUPOS.length * 2; capa++) {
        var g = GRUPOS[capa >> 1];
        // Cada grupo gira despacio sobre su centro, uno para cada lado, y se prende de a uno como una ola
        var ang = Math.sin(s * .12 + capa) * .22, ca = Math.cos(ang), sa = Math.sin(ang);
        var ola = Math.max(0, Math.sin(s * .9 - (capa >> 1) * .9)), respira = 1 + .05 * Math.sin(s * .55 + (capa >> 1));
        var llegada = Math.min(1, Math.max(0, (pasado - (capa >> 1) * 90) / 900));
        c.globalAlpha = (capa % 2 ? .78 + .22 * ola : .42 + .2 * ola) * llegada * (1 - baja * .85);
        c.strokeStyle = g[0];
        c.beginPath();
        for (; n < T.length && T[n].capa === capa; n++) {
          var t = T[n], p = Math.min(1, Math.max(0, (pasado - t.espera) / LLEGA)), q = 1 - Math.pow(1 - p, 4);
          var dx = (t.dx * ca - t.dy * sa) * respira * abre, dy = (t.dx * sa + t.dy * ca) * respira * abre;
          var x = x0 + (g[1] + dx) * lado + Math.sin(s * t.v + t.f) * 5 * esc, y = y0 + (g[2] + dy) * lado + Math.cos(s * t.v * .8 + t.f) * 5 * esc;
          if (q < 1) { x = t.ix * w + (x - t.ix * w) * q; y = t.iy * h + (y - t.iy * h) * q; }
          // El mouse los corre y vuelven solos
          var ex = 0, ey = 0;
          if (mouse) {
            var mx = x - mouse.x, my = y - mouse.y, d = Math.sqrt(mx * mx + my * my) || 1;
            if (d < radio) { var k = (1 - d / radio) * radio * .55 / d; ex = mx * k; ey = my * k; }
          }
          t.mx += (ex - t.mx) * .1; t.my += (ey - t.my) * .1;
          x += t.mx; y += t.my;
          var a = t.a + s * t.giro + (1 - q) * 5, r = t.r * esc;
          c.moveTo(x + r * Math.cos(a), y + r * Math.sin(a));
          c.lineTo(x + r * Math.cos(a + TAU), y + r * Math.sin(a + TAU));
          c.lineTo(x + r * Math.cos(a + TAU * 2), y + r * Math.sin(a + TAU * 2));
          c.closePath();
        }
        c.stroke();
      }
      seguir();
    }
    function seguir() { if (seVe && !pedido) pedido = requestAnimationFrame(cuadro); }
    function mueve(e) { if (e.pointerType !== 'touch') { var k = lamina.getBoundingClientRect(); mouse = { x: e.clientX - k.left, y: e.clientY - k.top }; } }
    function sale() { mouse = null; }
    lamina.addEventListener('pointermove', mueve);
    lamina.addEventListener('pointerleave', sale);
    // Fuera de la pantalla no gasta nada
    var ojo = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { seVe = es[es.length - 1].isIntersecting; seguir(); }) : null;
    if (ojo) ojo.observe(lamina);
    corte = function () { seVe = false; cancelAnimationFrame(pedido); if (ojo) ojo.disconnect(); corte = null; };
    seguir();
  };
})();
