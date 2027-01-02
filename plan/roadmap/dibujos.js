// Dibujos del plan: grises sobre el fondo oscuro, con uno o dos detalles en violeta, ámbar o amarillo. SVG armado acá, sin imágenes.
// Son parte de la explicación: la escalera marca la etapa, el cuello de botella se ve trabado y los bloques son los pasos a trabajar.
(function () {
  var R = '#ffb829', A = '#8052ff', Y = '#fffa77', G = '#2c2c32', G2 = '#3b3b42', G3 = '#6a6a74', T = '#0b0b0c';
  var svg = function (w, h, dentro, clase) { return '<svg class="' + (clase || 'dibujo') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">' + dentro + '</svg>'; };
  var r = function (x, y, w, h, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + f + '"/>'; };
  var c = function (x, y, rad, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + f + '"/>'; };
  var p = function (d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; };

  window.DIBUJO = {
    // Círculo, cuadrado y triángulo: la firma de la portada
    formas: function () { return svg(92, 24, c(12, 12, 11, A) + '<rect x="35" y="2" width="20" height="20" rx="3" fill="' + R + '"/>' + p('M79 2 L91 22 L67 22 Z', Y), 'formas'); },
    // Barras que suben (Por qué ahora)
    barras: function () { return svg(320, 200, r(0, 150, 68, 50, G) + r(84, 112, 68, 88, G) + r(168, 64, 68, 136, G2) + r(252, 10, 68, 190, Y) + c(34, 128, 13, A) + c(118, 90, 13, R)); },
    // Cuatro escalones, uno por etapa: el amarillo es el suyo
    escalera: function (n) {
      var s = '';
      for (var i = 0; i < 4; i++) { var h = 36 + i * 38; s += r(i * 84, 200 - h, 68, h, i === n - 1 ? Y : i < n - 1 ? G2 : G); }
      return svg(320, 200, s + c((n - 1) * 84 + 34, 200 - (36 + (n - 1) * 38) - 22, 15, A));
    },
    // El embudo, con la gente entrando arriba. Un filo de color por parte
    embudo: function () {
      return svg(320, 200, c(104, 12, 7, G3) + c(136, 22, 7, A) + c(164, 10, 7, G3) + c(192, 22, 7, R) + c(222, 12, 7, Y) +
        p('M30 42 L290 42 L264 88 L56 88 Z', G) + p('M30 42 L290 42 L287.5 46.5 L32.5 46.5 Z', A) +
        p('M60 96 L260 96 L234 142 L86 142 Z', G) + p('M60 96 L260 96 L257.5 100.5 L62.5 100.5 Z', Y) +
        p('M90 150 L230 150 L204 196 L116 196 Z', G) + p('M90 150 L230 150 L227.5 154.5 L92.5 154.5 Z', R));
    },
    // Un bloque por paso a trabajar. El recomendado va en amarillo
    bloques: function (cuantos, cual) {
      var cols = cuantos > 6 ? 4 : 3, lado = 84, s = '';
      for (var i = 0; i < cuantos; i++) {
        var x = (i % cols) * lado, y = Math.floor(i / cols) * lado, es = i === cual;
        s += r(x, y, 72, 72, es ? Y : G) + '<text x="' + (x + 36) + '" y="' + (y + 47) + '" text-anchor="middle" font-size="30" font-weight="800" fill="' + (es ? T : '#fff') + '">' + (i + 1) + '</text>';
      }
      return svg(cols * lado - 12, Math.ceil(cuantos / cols) * lado - 12, s);
    },
    // El cuello de botella: muchos arriba, uno solo pasando
    cuello: function () {
      return svg(320, 110, p('M0 18 L100 18 L142 66 L142 110 L0 110 Z', G) + p('M320 18 L220 18 L178 66 L178 110 L320 110 Z', G) +
        c(129, 20, 12, G3) + c(158, 14, 12, A) + c(189, 20, 12, G3) + c(145, 44, 12, R) + c(174, 45, 12, G3) + c(160, 92, 9, Y), 'dibujo dibujo--cuello');
    },
    // Dos números comparados, con las barras a escala desde cero
    comparar: function (pares) {
      var max = Math.max.apply(null, pares.map(function (x) { return x[1]; }));
      return '<div class="comparar">' + pares.map(function (x) { return '<div><small>' + x[0] + '</small><i style="width:' + (x[1] / max * 100).toFixed(1) + '%"></i><b>' + x[2] + '</b></div>'; }).join('') + '</div>';
    },
  };
})();
