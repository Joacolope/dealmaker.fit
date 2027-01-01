// Dibujos del plan: círculo, cuadrado y triángulo en rojo, azul y amarillo. SVG armado acá, sin imágenes.
// Son parte de la explicación: la escalera marca la etapa, el cuello de botella se ve trabado y los bloques son los pasos a trabajar.
(function () {
  var R = '#D9281E', A = '#1E4BD8', Y = '#FFD91A', N = '#131316', B = '#fff';
  var svg = function (w, h, dentro, clase) { return '<svg class="' + (clase || 'dibujo') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">' + dentro + '</svg>'; };
  var r = function (x, y, w, h, f, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (extra || '') + '/>'; };
  var c = function (x, y, rad, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + f + '"/>'; };
  var p = function (d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; };

  // Mosaico de la portada: 12 piezas. En el celular van en 6 × 2, en la compu en 3 × 4 (roadmap.css)
  var PIEZAS = [
    r(0, 0, 100, 100, R) + c(50, 50, 50, Y),                                                             // sol
    r(0, 0, 100, 100, A) + p('M30 20 L82 50 L30 80 Z', B),                                               // play: reels y YouTube
    r(0, 0, 100, 100, Y) + p('M0 100 A100 100 0 0 1 100 0 L100 100 Z', R),                               // cuarto de círculo
    r(0, 0, 100, 100, B) + r(12, 28, 14, 44, N) + r(74, 28, 14, 44, N) + r(26, 20, 10, 60, R) + r(64, 20, 10, 60, R) + r(36, 45, 28, 10, N), // pesa
    r(0, 0, 100, 100, Y) + p('M0 0 L100 0 L0 100 Z', A),                                                 // triángulo
    r(0, 0, 100, 100, R) + p('M14 50 A36 36 0 1 1 50 86 L14 86 Z', B) + c(36, 50, 5, N) + c(50, 50, 5, N) + c(64, 50, 5, N), // mensaje
    r(0, 0, 100, 100, B) + p('M0 0 A50 50 0 0 0 100 0 Z', A) + p('M0 100 A50 50 0 0 1 100 100 Z', R),     // dos mitades
    r(0, 0, 100, 100, Y) + r(14, 62, 18, 38, N) + r(41, 40, 18, 60, N) + r(68, 16, 18, 84, R),           // barras
    r(0, 0, 100, 100, A) + c(50, 50, 38, B) + c(50, 50, 24, A) + c(50, 50, 10, Y),                       // blanco
    r(0, 0, 100, 100, R) + p('M10 16 L90 16 L60 54 L60 88 L40 88 L40 54 Z', Y),                          // embudo
    r(0, 0, 100, 100, A) + p('M0 0 L100 0 A100 100 0 0 1 0 100 Z', Y),                                   // cuarto de círculo
    r(0, 0, 100, 100, B) + p('M50 10 L92 86 L8 86 Z', R),                                                // triángulo
  ];

  window.DIBUJO = {
    mosaico: function () { return '<div class="mosaico" aria-hidden="true">' + PIEZAS.map(function (x) { return svg(100, 100, x, 'pieza'); }).join('') + '</div>'; },
    // Barras que suben (Por qué ahora)
    barras: function () { return svg(400, 310, '<g transform="translate(0 10)">' + r(0, 210, 88, 90, B) + r(104, 150, 88, 150, Y) + r(208, 80, 88, 220, B) + r(312, 0, 88, 300, R) + c(44, 166, 44, Y) + c(252, 36, 44, R) + '</g>'); },
    // Cuatro escalones, uno por etapa: el círculo está parado en la suya
    escalera: function (n, fondo) {
      var act = fondo === 'amarillo' ? R : Y, antes = fondo === 'amarillo' ? N : B, despues = fondo === 'amarillo' ? B : N, s = '';
      for (var i = 0; i < 4; i++) { var h = 50 + i * 55; s += r(i * 100, 310 - h, 97, h, i === n - 1 ? act : i < n - 1 ? antes : despues); }
      return svg(397, 310, s + c((n - 1) * 100 + 48, 310 - (50 + (n - 1) * 55) - 42, 42, fondo === 'rojo' || fondo === 'amarillo' ? A : R));
    },
    // El embudo, con la gente entrando arriba
    embudo: function () {
      return svg(400, 300, c(90, 26, 22, B) + c(150, 40, 14, Y) + c(205, 20, 20, R) + c(262, 40, 16, B) + c(316, 24, 22, A) +
        p('M20 76 L380 76 L340 144 L60 144 Z', A) + p('M64 152 L336 152 L296 220 L104 220 Z', Y) + p('M108 228 L292 228 L252 296 L148 296 Z', R));
    },
    // Un bloque por paso a trabajar. El recomendado va en otro color
    bloques: function (cuantos, cual) {
      var cols = cuantos > 6 ? 4 : 3, lado = 400 / cols, filas = Math.ceil(cuantos / cols), s = '';
      for (var i = 0; i < cuantos; i++) {
        var x = (i % cols) * lado, y = Math.floor(i / cols) * lado, es = i === cual, f = es ? Y : B;
        s += r(x, y, lado - 8, lado - 8, f) + '<text x="' + (x + 14) + '" y="' + (y + lado - 24) + '" font-size="' + lado * .46 + '" font-weight="700" fill="' + N + '">' + (i + 1) + '</text>';
      }
      return svg(392, filas * lado - 8, s);
    },
    // El cuello de botella: muchos arriba, uno solo pasando
    cuello: function () {
      return svg(400, 150, p('M-3000 24 L120 24 L178 86 L178 150 L-3000 150 Z', N) + p('M3400 24 L280 24 L222 86 L222 150 L3400 150 Z', N) +
        c(158, 30, 17, Y) + c(196, 24, 17, B) + c(238, 30, 17, Y) + c(180, 60, 17, B) + c(217, 61, 17, Y) + c(200, 126, 13, B), 'dibujo dibujo--cuello');
    },
    // Dos números comparados, con las barras a escala desde cero
    comparar: function (pares) {
      var max = Math.max.apply(null, pares.map(function (x) { return x[1]; }));
      return '<div class="comparar">' + pares.map(function (x) { return '<div><small>' + x[0] + '</small><i style="width:' + (x[1] / max * 100).toFixed(1) + '%"></i><b>' + x[2] + '</b></div>'; }).join('') + '</div>';
    },
  };
})();
