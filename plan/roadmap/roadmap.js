// Roadmap DealMaker FIT: arma el plan de una etapa (la de hoy + la que sigue) en láminas a pantalla completa que se scrollean.
// El contenido vive en etapas.js, cuello.js (diagnóstico) y practica.js (ideas, ejemplos y cuentas); acá solo se dibuja. Nunca tocar el HTML para cambiar texto.
// ?pdf=1 arma láminas de 450×800 para exportar a PDF (herramientas/armar-roadmap-pdf.sh). ?solo=<id> muestra una sola lámina.
(function () {
  var ETAPAS = window.ETAPAS, RANGO = window.RANGO, EMB = window.EMBUDO;
  var q = new URLSearchParams(location.search);
  var n = parseInt(document.body.getAttribute('data-etapa'), 10) || 1;
  var hoy = ETAPAS[n - 1], sigue = ETAPAS[n] || null;
  var c = q.get('c');
  // Cuello de botella según sus respuestas (cuello.js). null si el link no las trae: el plan sale sin esas láminas
  var K = window.CUELLO ? window.CUELLO(q.get('d'), n) : null;
  var PDF = q.get('pdf') === '1';
  // La agenda, con el anuncio del que vino la persona (assets/origen.js)
  var AGENDA = window.dmOrigen ? window.dmOrigen.sumar(window.AGENDA) : window.AGENDA;
  // Primer nombre: viene en el link (?n=, lo guarda el index.html) o de lo que guardó el cuestionario en este navegador. Solo letras.
  var NOMBRE = '';
  try {
    var crudo = q.get('n') || sessionStorage.getItem('plan_n') || (JSON.parse(sessionStorage.getItem('lm') || '{}').n) || '';
    NOMBRE = String(crudo).trim().split(/\s+/)[0].replace(/[^A-Za-zÀ-ÿ'-]/g, '').slice(0, 30);
    if (NOMBRE) NOMBRE = NOMBRE.charAt(0).toUpperCase() + NOMBRE.slice(1);
  } catch (err) {}
  var pie = 'Roadmap · Etapa 0' + hoy.n + ' · ' + hoy.nombre;
  var LOGO = '/logo.svg';
  if (PDF) document.body.classList.add('pdf');

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); };
  var dos = function (x) { return (x < 10 ? '0' : '') + x; };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ===== Bloques =====
  // Las frases escritas en mayúsculas van en la letra común: con serif quedan gritadas
  function mayus(t) { return t === t.toUpperCase() ? ' mayus' : ''; }
  function bloque(b) {
    if (b.p != null) return '<p class="bloque">' + esc(b.p) + '</p>';
    if (b.lista) return '<ul class="lista">' + b.lista.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (b.lineas) return '<div class="lineas">' + b.lineas.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';
    if (b.grande) return '<p class="grande' + mayus(b.grande) + '"><span>' + esc(b.grande) + '</span></p>';
    if (b.cita) return '<p class="cita">' + esc(b.cita) + '</p>';
    if (b.cadena) return '<div class="cadena">' + b.cadena.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('<i aria-hidden="true">→</i>') + '</div>';
    if (b.preguntas) return '<ol class="preguntas">' + b.preguntas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    if (b.medida) return '<div class="medida"><small>' + esc(b.rotulo || 'Cómo se mide') + '</small><span>' + esc(b.medida) + '</span></div>';
    if (b.sub) return '<h3 class="sub">' + esc(b.sub) + '</h3>';
    if (b.sub2) return '<h4 class="sub2">' + esc(b.sub2) + '</h4>';
    if (b.dimensiones) return '<div class="dimensiones' + (b.compacta ? ' compacta' : '') + '">' + b.dimensiones.map(function (d, i) {
      return '<div><b>' + (i + 1) + '. ' + esc(d[0]) + '</b><span>' + esc(d[1]) + '</span></div>'; }).join('') + '</div>';
    if (b.idea) return '<div class="idea"><small>Miralo así</small>' + b.idea.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div>';
    // Un perfil de Instagram de un cliente, armado con texto para que se lea bien en el celular
    if (b.perfil) { var f = window.PERFILES[b.perfil]; return '<figure class="perfil"><img src="' + esc(f.foto) + '" width="220" height="220" alt=""><figcaption><p class="perfil-cuenta">' + esc(f.cuenta) +
      '<svg viewBox="0 0 24 24" width="15" height="15" role="img" aria-label="cuenta verificada"><path fill="#0095f6" d="M12 1l2.7 2 3.3-.3 1 3.2 2.8 1.8-1 3.2 1 3.2-2.8 1.8-1 3.2-3.3-.3-2.7 2-2.7-2-3.3.3-1-3.2-2.8-1.8 1-3.2-1-3.2L5 5.900l1-3.200 3.300.3z"/><path fill="none" stroke="#fff" stroke-width="2.200" d="M7.700 11.200l2.900 2.900 5.400-5.600"/></svg></p>' +
      '<p class="perfil-nombre">' + esc(f.nombre) + '</p><p class="perfil-numeros">' + f.numeros.map(function (x) { return '<span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span>'; }).join('') + '</p></figcaption><div>' +
      f.bio.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '<p class="perfil-link">' + esc(f.link) + '</p></div></figure>'; }
    if (b.ejemplo) return '<div class="ej"><small>' + esc(b.ejemplo) + '</small><dl class="ficha">' + b.filas.map(function (f) { return '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>'; }).join('') + '</dl></div>';
    if (b.compara) return '<div class="compara">' + b.compara.map(function (x) { return '<div><small>' + esc(x[0]) + '</small>' + x[1].map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>'; }).join('') + '</div>';
    if (b.tabla) return '<table class="tabla' + (b.tabla.cab ? '' : ' tabla--dos') + '">' + (b.tabla.cab ? '<thead><tr>' + b.tabla.cab.map(function (x) { return x ? '<th scope="col">' + esc(x) + '</th>' : '<td></td>'; }).join('') + '</tr></thead>' : '') +
      '<tbody>' + b.tabla.filas.map(function (f) { return '<tr>' + f.map(function (x, i) { return i ? '<td>' + esc(x) + '</td>' : '<th scope="row">' + esc(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    if (b.agenda) return '<div class="semana semana--larga">' + b.agenda.map(function (x) { return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';
    if (b.traba) return '<div class="traba">' + (b.rotulo === '' ? '' : '<small>' + esc(b.rotulo || 'Si te trabás') + '</small>') + b.traba.map(function (x) { return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';
    return '';
  }
  var bloques = function (arr) { return (arr || []).map(bloque); };
  // Ejemplo de publicación: la captura si hay imagen, si no el texto
  function corto(e, i) { // versión chica, para el dibujo del embudo
    var t = e.corto || e.f + ' ' + (i + 1);
    return e.ir ? '<a href="#' + esc(e.ir) + '" data-ir="' + esc(e.ir) + '">' + esc(t) + ' <span aria-hidden="true">↓</span></a>' : '<a href="' + esc(e.url) + '" target="_blank" rel="noopener">' + esc(t) + ' <span aria-hidden="true">↗</span></a>';
  }
  function post(e) {
    var dentro = e.img ? '<img src="' + esc(e.img) + '" alt="' + esc(e.t) + '" loading="lazy">' : '<figcaption>' + esc(e.t) + (e.url ? '\u00a0<span aria-hidden="true">↗</span>' : '') + '</figcaption>';
    if (e.url) dentro = '<a href="' + esc(e.url) + '" target="_blank" rel="noopener">' + dentro + '</a>';
    if (e.ir) dentro = '<a href="#' + esc(e.ir) + '" data-ir="' + esc(e.ir) + '">' + dentro + '</a>';
    return '<figure class="post' + (e.img ? ' post--img' : '') + '"><em>' + esc(e.f) + '</em>' + dentro + '</figure>';
  }

  // ===== Láminas =====
  // { id, kicker, titulo, partes[] (se reparten en las láminas que hagan falta), color }  o  { id, fija: html, clase, color }
  // El fondo lo elige fondo(). color (rojo | azul | amarillo) pinta solo los detalles: la forma del rótulo, los números y las viñetas.
  var D_ = window.DIBUJO, CICLO = ['azul', 'rojo', 'amarillo'];
  var S = [], nCap = 0, COLOR = 'amarillo';
  function lam(id, kicker, titulo, partes, color) { S.push({ id: id, kicker: kicker, titulo: titulo, partes: partes, color: color || COLOR }); }
  function fija(id, html, clase, color) { S.push({ id: id, fija: html, clase: clase || '', color: color || COLOR }); }
  function capitulo(id, titulo, sub, dibujo, color) {
    COLOR = color || 'amarillo';
    fija(id, dibujo + '<p class="cap-num">' + dos(nCap++) + '</p><h2>' + esc(titulo) + '</h2>' + (sub ? '<p class="cap-sub">' + esc(sub) + '</p>' : ''), 'lamina--cap');
  }

  var rangoHoy = c && RANGO[c] ? 'Hoy facturás ' + RANGO[c] + ' por mes.' : hoy.rango;
  fija('portada', D_.formas() +
    '<p class="kicker">' + esc(window.RECURSO_NOMBRE) + ' · Etapa 0' + hoy.n + '</p>' +
    '<h1>' + (NOMBRE ? esc(NOMBRE) + ', tu etapa hoy: ' : 'Tu etapa hoy: ') + '<span>' + esc(hoy.nombre) + '</span></h1>' +
    '<p class="portada-rango">' + esc(rangoHoy) + '</p>' +
    '<p class="portada-corto">' + esc(hoy.corto) + '</p>' +
    '<p class="portada-en">' + (K ? 'Lo armamos con lo que nos contaste. Primero tu cuello de botella, después el plan para resolverlo.' : sigue
      ? 'Acá tenés qué trabajar hoy en la etapa ' + esc(hoy.nombre) + ' y cómo se ve la que sigue, ' + esc(sigue.nombre) + '.'
      : 'Acá tenés qué trabajar para que el negocio siga creciendo sin que todo pase por vos.') + '</p>' +
    '<p class="baja" aria-hidden="true">Deslizá <span>↓</span></p>', 'lamina--portada');

  var PAR = window.PARADIGMA;
  lam('antes', 'Antes de empezar', PAR.inicio.titulo, PAR.inicio.p.map(function (x) { return bloque({ p: x }); }), 'azul');

  // Con respuestas, el plan abre así: tu cuello de botella es X, por qué te pasa, y el plan numerado para resolverlo
  if (K) {
    lam('cuello', 'Tu diagnóstico', '', [
      '<div class="cuello-x">' + D_.cuello() + '<p>' + (NOMBRE ? esc(NOMBRE) + ', tu cuello de botella es:' : 'Tu cuello de botella es:') + '</p><h2>' + esc(K.titulo) + '</h2></div>',
      '<div class="contaste"><small>Sale de lo que nos contaste</small>' + K.datos.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>'], 'rojo');
    lam('cuello-porque', 'Tu cuello de botella', 'Por qué te pasa', K.p.map(function (x) { return bloque({ p: x }); })
      .concat(['<p class="bloque si-sigue">' + esc(K.siSigue) + '</p>', '<h3 class="sub">Cómo se suele notar</h3>', bloque({ lista: K.senales }), '<p class="bloque nota">' + esc(K.resuelto) + '</p>']), 'rojo');
    // La parte práctica de su problema (practica.js): una idea para verlo distinto, cómo se hace, la cuenta, un ejemplo, la primera semana y cómo saber si se resuelve
    var X = window.PRACTICA_FRENO[K.freno](K.r, n), como = K.como || X.como;
    lam('cuello-idea', 'Miralo así', X.idea.titulo, X.idea.p.map(function (x) { return bloque({ p: x }); }), 'amarillo');
    lam('cuello-como', 'Cómo resolverlo', como.titulo, [bloque({ preguntas: como.pasos }), bloque({ p: como.cierre })], 'amarillo');
    lam('cuello-cuenta', 'En números', X.cuenta.titulo, bloques(X.cuenta.bloques), 'azul');
    lam('cuello-ejemplo', 'Fijate la diferencia', X.ejemplo.titulo, bloques(X.ejemplo.bloques), 'rojo');
    lam('cuello-semana', 'Por dónde arrancar', X.semana.titulo, (X.semana.p ? [bloque({ p: X.semana.p })] : []).concat([bloque({ agenda: X.semana.dias })]), 'amarillo');
    lam('cuello-mide', 'Cómo sabés que va bien', 'Un solo número por semana', [bloque({ medida: X.mide.anota, rotulo: 'Anotá esto' }), bloque({ traba: X.mide.si, rotulo: 'Qué revisar si no se mueve' })], 'azul');
    lam('cuello-plan', 'Tu plan', 'Este plan es para que lo resuelvas', [
      '<p class="bloque">Con estos pasos, en este orden:</p>',
      '<ol class="preguntas plan">' + hoy.partes.map(function (p, i) {
        return '<li' + (i === K.parte ? ' class="empieza"' : '') + '><a href="#hoy-p' + i + '" data-ir="hoy-p' + i + '">' + esc(p.titulo) + '</a>' +
          (i === K.parte ? '<em>Empezá por acá</em><small>' + esc(K.porque) + '</small>' : '') + '</li>';
      }).join('') + '</ol>'], 'azul');
  }

  lam('leer', 'Antes de empezar', 'Cómo usar este plan', [bloque({ lista: ['Leelo en orden, cada parte se apoya en la anterior.', 'Cada paso termina con “Cómo se mide”. Cuando lo cumplís, pasás al que sigue.',
    'Guardá el link para volver cuando quieras.', 'Si te trabás en algo, escribinos por WhatsApp.'] })], 'amarillo');

  capitulo('cap-mercado', 'Por qué ahora', 'Primero los números, después el plan.', D_.barras(), 'azul');
  window.MERCADO.forEach(function (m, i) {
    lam('mercado-' + i, m.kicker, '', ['<p class="dato"><b>' + esc(m.dato) + '</b> ' + esc(m.titulo) + '</p>'].concat(m.barras ? [D_.comparar(m.barras)] : [], [bloque({ p: m.p }), '<p class="bloque fuente">' + esc(m.fuente) + '</p>']), i % 2 ? 'rojo' : 'azul');
  });
  lam('mercado-vos', 'Qué significa para vos', window.MERCADO_CIERRE.titulo, window.MERCADO_CIERRE.p.map(function (x) { return bloque({ p: x }); }));

  capitulo('cap-etapa', 'Tu etapa: ' + hoy.nombre, hoy.cita, D_.escalera(n));
  lam('donde', 'Las 4 etapas', 'Dónde estás', ['<div class="mapa">' + ETAPAS.map(function (e) {
    var estado = e.n === hoy.n ? 'Estás acá' : (sigue && e.n === sigue.n ? 'La que sigue' : '');
    return '<div class="mapa-fila' + (estado ? ' activa' : '') + (e.n === hoy.n ? ' hoy' : '') + '"><span class="mapa-n">' + e.n + '</span><div><b>' + esc(e.nombre) +
      '</b><small>' + esc(e.rango) + '</small><span>' + esc(e.corto) + '</span></div>' + (estado ? '<em>' + estado + '</em>' : '') + '</div>';
  }).join('') + '</div>',
    '<p class="bloque nota">' + (sigue ? 'Este plan es sobre esas dos: la tuya y la que sigue.' : 'Este plan es sobre la tuya, que es la última.') + '</p>']);
  lam('aclaracion', 'Una aclaración', 'Lo que facturás no cuenta todo', bloques(window.ACLARACION));
  comoYProblema(hoy, 'hoy');

  // ===== Tu contenido: el camino de Instagram y el embudo TOFU / MOFU / BOFU =====
  capitulo('cap-contenido', 'Tu contenido', 'Qué publicar para que te conozcan, confíen y te escriban.', D_.embudo());
  lam('canales', 'Los canales', 'Qué canal usar y para qué', window.CANALES.map(function (x, i) {
    var k = x.cuando[n - 1];
    // YouTube recién suma desde los $2k: en la etapa 2 con menos de eso, todavía no (igual que la lámina de YouTube)
    if (k === 'comp' && c !== '2000-3000') k = 'no';
    return '<div class="canal canal--' + k + '" data-color="' + CICLO[i % 3] + '"><span class="canal-n">' + (i + 1) + '</span><div><b>' + esc(x.canal) + '</b><em>' + esc(window.CANALES_ROTULO[k]) + '</em>' +
      '<span>' + esc(x.para) + '</span><small>' + esc(x.prioridad) + ' ' + esc(x.nota) + '</small></div></div>';
  }));
  var F = window.FUNNEL;
  lam('funnel', 'Mini Brand Funnel', 'El camino completo', [bloque({ p: F.p }), bloque({ dimensiones: F.pasos, compacta: true }), bloque({ medida: hoy.funnelNota, rotulo: 'En tu etapa' })]);
  lam('embudo-que', 'TOFU · MOFU · BOFU', 'El embudo de contenido', [bloque({ p: EMB.intro }), '<p class="bloque nota">' + esc(EMB.siglas) + '</p>']);
  lam('embudo', 'Qué publicar en cada parte', '', [
    '<div class="embudo" role="img" aria-label="Embudo de contenido: arriba TOFU, en el medio MOFU y abajo BOFU">' + EMB.niveles.map(function (v, i) {
      return '<div class="emb emb--' + (i + 1) + '"><p class="emb-cab"><b>' + esc(v.sigla) + '</b> ' + esc(v.meta) + '<small>' + esc(v.donde) + '</small></p>' +
        '<div class="emb-ej">' + v.ejemplos.map(corto).join('') + '</div></div>';
    }).join('') + '<p class="emb-pie">' + esc(EMB.clientes) + '</p></div>']);
  // Un color por parte del embudo, el mismo en el dibujo, en su lámina y en la semana de historias
  var EMB_COLOR = ['azul', 'amarillo', 'rojo'];
  EMB.niveles.forEach(function (v, i) {
    lam('nivel-' + (i + 1), v.sigla + ' · ' + v.lugar, v.meta, [
      '<dl class="ficha"><dt>A quién le hablás</dt><dd>' + esc(v.quien) + '</dd><dt>Dónde</dt><dd>' + esc(v.donde) + '</dd></dl>',
      '<h3 class="sub">Qué publicar</h3>', bloque({ lista: v.que }),
      '<h3 class="sub">Ejemplos de clientes nuestros</h3>', '<div class="posts">' + v.ejemplos.map(post).join('') + '</div>',
      bloque({ medida: v.medida })], EMB_COLOR[i]);
  });
  // Cómo hacer buen contenido (CONTENIDO en practica.js): reels, historias, ideas y anuncios, cada grupo en su lugar
  var CONT = window.CONTENIDO(n, !!K && K.r.profesion === 'nutricionista');
  var grupo = function (arr) { arr.forEach(function (x) { lam(x.id, x.k, x.t, bloques(x.b), x.c); }); };
  var indice = function (filas) { return '<div class="indice">' + filas.map(function (x, i) { return '<a href="#' + x[0] + '" data-ir="' + x[0] + '"><i>' + (i + 1) + '</i><span><b>' + esc(x[1]) + '</b>' + esc(x[2]) + '</span><em aria-hidden="true">↓</em></a>'; }).join('') + '</div>'; };
  lam('reels', 'Reels', 'De la idea al video publicado', [bloque({ p: EMB.reels.p }), indice(EMB.reels.indice)], 'amarillo');
  grupo(CONT.arranque); grupo(CONT.reels); grupo(CONT.angulos);
  var REELS = window.PRACTICA_REELS;
  REELS.forEach(function (x, i) { lam('reel-' + (i + 1), x.kicker, x.titulo, [bloque({ ejemplo: 'Mientras lo mira', filas: x.filas }), bloque({ p: x.p })], x.color); });
  // Historias: un índice, y cada una en su lámina, grande, con lo que le pasa al que la mira
  lam('historias-todas', 'Historias de clientes nuestros', EMB.todas.titulo, [bloque({ p: EMB.todas.p }),
    '<div class="indice">' + EMB.secuencias.map(function (q, k) {
      return '<a href="#secuencia-' + (k + 1) + '" data-ir="secuencia-' + (k + 1) + '"><i>' + (k + 1) + '</i><span><b>' + esc(q.titulo) + '</b>' + q.fotos.length + ' historias</span><em aria-hidden="true">↓</em></a>'; }).join('') + '</div>']);
  EMB.secuencias.forEach(function (q, k) {
    var id = 'secuencia-' + (k + 1);
    lam(id, 'MOFU · Secuencia ' + (k + 1) + ' de ' + EMB.secuencias.length, q.titulo, [bloque({ p: q.p }), bloque({ cadena: q.fotos.map(function (f) { return f[1]; }) }), bloque({ idea: [q.mira] })]);
    q.fotos.forEach(function (f, i) {
      var src = '/roadmap/ejemplos/' + f[0] + '.jpg', ult = i === q.fotos.length - 1;
      fija(id + '-' + (i + 1), '<figure class="historia"><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" width="620" height="1103" alt="Historia ' + (i + 1) + ' de ' + q.fotos.length + ': ' + esc(f[1]) + '"' + (PDF ? '' : ' loading="lazy"') + '></a>' +
        '<figcaption><p class="kicker">Historia ' + (i + 1) + ' de ' + q.fotos.length + '</p><h2>' + esc(f[1]) + '</h2><p class="bloque">' + esc(f[2]) + '</p></figcaption></figure>', 'lamina--historia', ult ? 'rojo' : 'amarillo');
    });
  });
  lam('historias', 'Historias', 'Una semana de historias', [bloque({ p: EMB.historias.p }),
    '<div class="semana">' + EMB.historias.semana.map(function (d) { return '<div><b>' + esc(d[0]) + '</b><span>' + esc(d[1]) + '</span><em data-n="' + esc(String(d[2]).split(/\W/)[0].toLowerCase()) + '">' + esc(d[2]) + '</em></div>'; }).join('') + '</div>',
    bloque({ lista: EMB.historias.reglas }), bloque({ medida: EMB.historias.medida })]);
  grupo(CONT.historias);
  lam('mezcla', 'Tu mezcla', 'Cuánto de cada uno', [bloque({ p: EMB.mezcla.p }),
    '<div class="dimensiones">' + EMB.mezcla.casos.map(function (d, i) {
      var tuyo = K && K.mezcla === i;
      return '<div' + (tuyo ? ' class="tuyo"' : '') + '><b>' + esc(d[0]) + (tuyo ? ' <em>Tu caso</em>' : '') + '</b><span>' + esc(d[1]) + '</span></div>';
    }).join('') + '</div>',
    '<p class="bloque nota">' + esc(EMB.mezcla.nota) + '</p>']);
  // YouTube: desde los $2k por mes. En la etapa 1 todavía no va.
  if (n >= 2) {
    var ya = n > 2 || c === '2000-3000';
    var Y = EMB.youtube;
    lam('youtube', 'YouTube · desde los $2k por mes', n > 2 ? 'Ya te toca sumar videos largos' : ya ? 'Ya podés sumar videos largos, como complemento' : 'Cuando pases los $2k, sumá videos largos',
      [bloque({ p: Y.p }), '<h3 class="sub">Para qué es ideal</h3>', bloque({ lista: Y.ideal }), '<h3 class="sub">Qué grabar</h3>', bloque({ lista: Y.que }), '<p class="bloque nota">' + esc(Y.nota) + '</p>', bloque({ medida: Y.medida })], 'rojo');
  }

  lam('anuncios', 'Anuncios · desde la etapa 3', n > 2 ? 'Anuncios, para escalar lo que ya te funciona' : 'Anuncios, todavía no',
    ['<ol class="preguntas">' + EMB.anuncios.pasos.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'], 'azul');
  grupo(CONT.anuncios);

  capitulo('cap-trabajar', 'Qué trabajar', 'Paso por paso, en este orden.', D_.bloques(hoy.partes.length, K ? K.parte : -1));
  partesDe(hoy, 'hoy');
  // Estrategias de DM: solo en las etapas 1 y 2
  if (n <= 2) {
    window.DM.forEach(function (d, i) { lam('dm' + i, 'Estrategias de DM', d.titulo, bloques(d.bloques), CICLO[i % 3]); });
  }
  trampasYSenal(hoy, 'hoy');

  if (sigue) {
    capitulo('cap-sigue', 'La que sigue: ' + sigue.nombre, sigue.cita, D_.escalera(n + 1));
    comoYProblema(sigue, 'sigue');
    lam('sigue-trabajo', 'La que sigue · 0' + sigue.n, 'Qué se trabaja ahí', [bloque({ preguntas: sigue.partes.map(function (p) { return p.titulo; }) }),
      '<p class="bloque nota">Cuando llegues, cada uno de estos pasos va a tener su detalle, igual que los tuyos de hoy.</p>']);
  }

  COLOR = 'amarillo';
  lam('resumen', 'Resumen', 'No necesitás hacer todo al mismo tiempo', [
    '<p class="bloque">Con resolver lo que te toca en esta etapa ya avanzás.</p>',
    '<div class="principio"><span>' + esc(hoy.principio[0]) + '</span><b>' + esc(hoy.principio[1]) + '</b></div>',
    '<div class="transicion"><span>' + esc(hoy.transicion.de) + '</span><i>→</i><span class="acento">' + esc(hoy.transicion.a) + '</span><p>' + esc(hoy.transicion.p) + '</p></div>',
    sigue ? '<p class="bloque">Y cuando llegues a la etapa ' + esc(sigue.nombre) + ': ' + esc(sigue.principio[1].toLowerCase()) + '</p>' : '<p class="bloque">Es la última etapa, así que ahora te toca sostenerla y crecer sin que se te desordene todo.</p>']);
  lam('estancan', 'Resumen', 'Por qué muchos se estancan', ['<p class="bloque">Porque se saltean pasos. Quieren:</p>',
    '<div class="lineas">' + window.ESTANCAN.lineas.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>',
    '<p class="grande"><span>' + esc(window.ESTANCAN.frase) + '</span></p>'], 'rojo');

  if (sigue) {
    var D = window.DESTINO;
    lam('destino', 'El destino', D.titulo, ['<p class="bloque">' + esc(D.p) + '</p>',
      '<div class="pildoras">' + D.pildoras.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>',
      '<div class="lineas">' + D.sin.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>'], 'azul');
  } else {
    var V = window.VEHICULO;
    lam('dealmaker', 'DealMaker FIT', 'De dar clases y consultas a tener tu propio negocio', ['<p class="bloque">' + esc(V.p) + '</p>',
      '<div class="pildoras">' + V.pildoras.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>',
      '<h3 class="sub">La promesa</h3>', '<p class="bloque promesa">' + esc(V.promesa) + '</p>']);
  }

  var C = window.CIERRE, dosCaminos = function (x, suyo) { return '<div class="camino' + (suyo ? ' camino--si' : '') + '"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; };
  lam('aplicarlo', 'Lo que sigue', PAR.final.titulo, PAR.final.p.map(function (x) { return bloque({ p: x }); })
    .concat(['<div class="caminos">' + dosCaminos(PAR.final.solo) + dosCaminos(PAR.final.con, true) + '</div>']), 'azul');
  fija('cierre',
    '<img class="cierre-logo" src="' + LOGO + '" alt="DealMaker">' +
    '<h2>' + esc(C.titulo) + '</h2><p class="bloque">' + esc(C.p) + '</p>' +
    '<div class="lineas">' + C.lineas.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
    '<p class="bloque">Ese es el trabajo dentro de DealMaker FIT.</p>' +
    '<div class="cierre-pasos">' + C.pasos.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
    '<a class="boton" href="' + esc(AGENDA) + '">Agendar mi sesión →</a><p class="cierre-remate">Es un clic. Sin vueltas.</p>', 'lamina--cierre', 'amarillo');

  function comoYProblema(e, cual) {
    var k = (cual === 'hoy' ? 'Tu etapa' : 'La que sigue') + ' · 0' + e.n;
    lam(cual + '-como', k, 'Cómo se ve', bloques(e.comoSeVe));
    lam(cual + '-problema', k, cual === 'hoy' ? 'Tu problema principal' : 'El problema de esa etapa',
      bloques(e.problema).concat(['<div class="foco"><small>' + (cual === 'hoy' ? 'Tu prioridad' : 'La prioridad') + '</small><b class="' + mayus(e.prioridad) + '">' + esc(e.prioridad) + '</b></div>']).concat(bloques(e.prioridadBloques)));
  }
  function partesDe(e, cual) {
    var k = cual === 'hoy' ? 'Qué trabajar' : 'La que sigue · qué se trabaja';
    e.partes.forEach(function (p, i) {
      lam(cual + '-p' + i, k + ' · 0' + (i + 1) + (K && cual === 'hoy' && i === K.parte ? ' · Empezá por acá' : ''), p.titulo, bloques(practico(p.bloques, e.slug, i)), CICLO[i % 3]);
      (p.laminas || []).forEach(function (x, j) { lam(cual + '-p' + i + '-' + (j + 1), k + ' · 0' + (i + 1) + ' · ' + p.titulo, x.titulo, bloques(x.bloques), CICLO[i % 3]); });
    });
    (e.extra || []).forEach(function (x, i) { lam(cual + '-x' + i, 'Etapa 0' + e.n, x.titulo, bloques(x.bloques)); });
  }
  // Abre con la idea, suma el ejemplo y el "si te trabás" de practica.js, y deja "Cómo se mide" al final
  function practico(arr, slug, i) {
    var mas = (window.PRACTICA[slug] || [])[i] || [], fin = arr.length && arr[arr.length - 1].medida ? arr.length - 1 : arr.length;
    var idea = (window.PRACTICA_IDEA[slug] || [])[i];
    return (idea ? [{ idea: [idea] }] : []).concat(arr.slice(0, fin), mas, arr.slice(fin));
  }
  function trampasYSenal(e, cual) {
    var k = (cual === 'hoy' ? 'Tu etapa' : 'La que sigue') + ' · 0' + e.n;
    lam(cual + '-trampa', k, e.trampas.length > 1 ? 'Las trampas de esta etapa' : 'La trampa de esta etapa', e.trampas.map(function (t) {
      return '<div class="bloque--trampa"><small>Trampa</small><b>' + esc(t.titulo) + '</b>' + bloques(t.bloques).join('') +
        (t.frase ? '<p class="trampa-frase">' + esc(t.frase) + '</p>' : '') + '</div>';
    }), 'rojo');
    lam(cual + '-senal', k, 'Señal de avance', bloques(e.senal)
      .concat(e.siguiente.length ? ['<h3 class="sub">Para pasar a la siguiente etapa</h3>'].concat(bloques(e.siguiente)) : []), 'azul');
  }

  // ===== Armado: cada sección ocupa las láminas que necesite para que cada una entre en la pantalla =====
  var visor = document.querySelector('.visor');
  var cuenta = document.querySelector('.cuenta');
  var avance = document.querySelector('.avance i');
  var agendar = document.querySelector('.agendar');
  if (agendar) agendar.href = AGENDA;

  // Fondo de la lámina: negro (portada, capítulos, historias y cierre), miel (diagnóstico, mercado y lo que sigue) o papel
  function fondo(sec) {
    if (/lamina--(portada|cap|cierre)/.test(sec.clase || '') || /historia/.test(sec.clase || '') || /class="historia"/.test(sec.fija || '')) return 'negro';
    return /^(cuello|aplicarlo|mercado.*)$/.test(sec.id) ? 'miel' : 'papel';
  }
  function nueva(sec, cont) {
    var l = document.createElement('section');
    l.className = 'lamina' + (sec.clase ? ' ' + sec.clase : '');
    l.className += ' lamina--' + fondo(sec);
    l.setAttribute('data-fondo', fondo(sec));
    l.setAttribute('data-sec', sec.id);
    if (sec.color) l.setAttribute('data-color', sec.color);
    if (!cont) l.id = sec.id;
    l.innerHTML = '<div class="cuerpo"></div><div class="lam-pie"><span>' + esc(pie) + '</span><span class="pag"></span></div>';
    visor.appendChild(l);
    var cuerpo = l.firstChild;
    if (sec.fija) cuerpo.innerHTML = sec.fija;
    else cuerpo.innerHTML = '<header class="titulo' + (cont ? ' titulo--sigue' : '') + '"><p class="kicker">' + esc(cont ? (sec.titulo || sec.kicker) + ' · sigue' : sec.kicker) + '</p>' + (cont || !sec.titulo ? '' : '<h2>' + esc(sec.titulo) + '</h2>') + '</header>';
    return cuerpo;
  }
  function abre(x) { return /^H\d$/.test(x.tagName) || (x.tagName === 'P' && /:$/.test(x.textContent.trim())); }
  // Pasa los últimos renglones de una lista, tabla o ficha a una copia, hasta que lo que queda entra. Devuelve la copia
  var CON_RENGLONES = '.lista, .preguntas, .plan, .semana, .lineas, .dimensiones, .mapa, .compara, .ficha, .posts, .indice, .traba, .bloque--trampa, tbody';
  function partir(el, entra) {
    var de = el.matches(CON_RENGLONES) ? el : el.querySelector(CON_RENGLONES);
    if (!de) return null;
    var paso = de.classList.contains('ficha') ? 2 : 1;
    var renglones = function (x) { return [].filter.call(x.children, function (h) { return h.tagName !== 'SMALL' && !(h.tagName === 'B' && x === de); }); };
    var todos = renglones(de), n = todos.length / paso;
    if (n < 2) return null;
    var resto = el.cloneNode(true), a = de === el ? resto : resto.querySelector(CON_RENGLONES);
    [].filter.call(a.children, function (h) { return h.tagName !== 'SMALL' && h.tagName !== 'B'; }).forEach(function (h) { a.removeChild(h); });
    var quedan = n, sacar = function () { quedan--; for (var i = paso - 1; i >= 0; i--) a.insertBefore(todos[quedan * paso + i], [].filter.call(a.children, function (h) { return h.tagName !== 'SMALL' && h.tagName !== 'B'; })[0] || null); };
    do { sacar(); } while (quedan > 1 && !entra());
    if (n - quedan === 1 && quedan > 2) sacar(); // que no pase uno solo
    if (/^OL$/.test(de.tagName)) a.style.counterReset = 'p ' + (quedan + (parseInt((de.style.counterReset || '').split(' ')[1], 10) || 0));
    return resto;
  }
  var ancho = 0, altoVentana = 0, observador, actual = '', volver = '';
  // Con deAPoco (al abrir), arma de a tramos cortos para que el celular no se trabe: la portada ya está a la vista mientras se
  // arma el resto. Al girar o cambiar el tamaño, y en el PDF, arma todo junto.
  var turno = 0, armado = false;
  function armar(deAPoco) {
    var este = ++turno;
    armado = false;
    ancho = window.innerWidth;
    altoVentana = window.innerHeight;
    // Si ya venía leyendo (giró el celular, o la letra cargó tarde), después de rearmar vuelve a la misma sección
    var leyendo = volver || (window.scrollY > 10 ? actual : '');
    volver = '';
    visor.innerHTML = '';
    // Una lámina vacía mide justo la pantalla: si una con contenido mide más, no entró
    var prueba = nueva({ id: 'x', fija: '' });
    var alto = prueba.parentNode.offsetHeight, base = parseFloat(getComputedStyle(prueba).getPropertyValue('--escala')) || 1;
    // En píxeles, para que la foto de cada historia mida igual en todos los navegadores
    document.documentElement.style.setProperty('--alto-px', alto + 'px');
    visor.innerHTML = '';
    var entra = function (cuerpo) {
      var lamina = cuerpo.parentNode;
      if (lamina.offsetHeight > alto + 1) return false;
      // En el PDF la página tiene alto fijo y no crece: ahí se mide el contenido
      if (!PDF) return true;
      var e = getComputedStyle(lamina);
      return cuerpo.getBoundingClientRect().height + parseFloat(e.paddingTop) + parseFloat(e.paddingBottom) <= alto + 1;
    };
    var escalar = function (cuerpo, k) { cuerpo.style.setProperty('--escala', (base * k).toFixed(3)); };
    // Achica un poco el contenido hasta que entre. Si ni con el mínimo entra, lo deja como estaba
    var achicar = function (cuerpo, min) {
      var antes = cuerpo.style.getPropertyValue('--escala');
      for (var k = 0.97; k >= min; k -= 0.03) { escalar(cuerpo, k); if (entra(cuerpo)) return true; }
      if (antes) cuerpo.style.setProperty('--escala', antes); else cuerpo.style.removeProperty('--escala');
      return false;
    };
    var poner = function (sec) {
      var cuerpo = nueva(sec);
      if (sec.fija) { if (!entra(cuerpo) && !achicar(cuerpo, 0.7)) escalar(cuerpo, 0.7); return; }
      var puestos = 0;
      sec.partes.forEach(function (html, i) {
        var t = document.createElement('template');
        t.innerHTML = html;
        var el = t.content.firstElementChild;
        cuerpo.appendChild(el);
        // Si lo que falta es una última frase corta, mejor achicar apenas que dejarla sola en otra lámina
        var frase = i === sec.partes.length - 1 && el.tagName === 'P' && el.offsetHeight < 110;
        if (!entra(cuerpo) && puestos > 0 && !(frase && achicar(cuerpo, 0.8))) {
          cuerpo.removeChild(el);
          // un título o una frase que abre ("Pero:") no queda sola al final: pasa a la lámina siguiente con lo que presenta
          var lleva = [], ant;
          while (puestos > 1 && (ant = cuerpo.lastElementChild) && abre(ant)) { cuerpo.removeChild(ant); lleva.unshift(ant); puestos--; }
          cuerpo = nueva(sec, true);
          puestos = 0;
          lleva.forEach(function (x) { cuerpo.appendChild(x); puestos++; });
          cuerpo.appendChild(el);
        }
        // Un solo bloque más alto que la pantalla (celulares chicos): se achica apenas, o se reparte en dos
        while (!entra(cuerpo) && !achicar(cuerpo, 0.9)) {
          var resto = partir(el, function () { return entra(cuerpo); });
          if (!resto) { if (!achicar(cuerpo, 0.7)) escalar(cuerpo, 0.7); break; }
          cuerpo = nueva(sec, true);
          puestos = 0;
          cuerpo.appendChild(el = resto);
        }
        puestos++;
      });
    };
    var i = 0;
    (function tramo() {
      if (este !== turno) return; // ya empezó otro armado
      var hasta = Date.now() + 12;
      while (i < S.length) {
        poner(S[i++]);
        if (i === 1 && window.NUBE) window.NUBE(visor.querySelector('.lamina--portada'));
        if (deAPoco && i < S.length && (i === 1 || Date.now() > hasta)) return setTimeout(tramo, 0);
      }
      terminar(leyendo, entra);
    })();
  }
  // Índice: salta a la sección. Si la tocan antes de que esté armada, salta apenas termina
  var pedida = '';
  function irA(id, modo) {
    var meta = document.getElementById(id);
    if (meta) meta.scrollIntoView({ behavior: modo, block: 'start' });
    return !!meta;
  }
  visor.addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-ir]');
    if (!a) return;
    ev.preventDefault();
    pedida = '';
    if (!armado || !irA(a.getAttribute('data-ir'), 'smooth')) pedida = a.getAttribute('data-ir');
  });
  function soloPortada() {
    nueva(S[0]);
    if (window.NUBE) window.NUBE(visor.querySelector('.lamina--portada'));
  }
  function terminar(leyendo, entra) {
    // Una frase o una medida sola en su lámina queda perdida: se trae de la anterior el bloque de arriba (con su título), si entra
    visor.querySelectorAll('.titulo--sigue').forEach(function (cab) {
      var aca = cab.parentNode, antes = aca.parentNode.previousElementSibling, de = antes && antes.firstChild;
      if (aca.children.length !== 2 || aca.lastElementChild.offsetHeight > 200 || !de) return;
      var mover = [], x = de.lastElementChild;
      if (x) { mover.push(x); while ((x = x.previousElementSibling) && abre(x)) mover.push(x); }
      if (de.children.length - mover.length < 2 || mover.some(function (m) { return m.tagName === 'HEADER'; })) return;
      mover.forEach(function (m) { aca.insertBefore(m, cab.nextSibling); });
      if (!entra(aca)) mover.reverse().forEach(function (m) { de.appendChild(m); });
    });
    var laminas = visor.querySelectorAll('.lamina');
    laminas.forEach(function (l, i) { l.querySelector('.pag').textContent = dos(i + 1) + ' / ' + dos(laminas.length); });
    // Lámina a la vista: contador y barra de avance
    if (observador) observador.disconnect();
    var marcar = function (l) {
      var i = [].indexOf.call(laminas, l);
      actual = l.getAttribute('data-sec');
      if (cuenta) cuenta.textContent = (i + 1) + ' / ' + laminas.length;
      if (avance) avance.style.width = ((i + 1) / laminas.length * 100) + '%';
      document.body.setAttribute('data-fondo', l.getAttribute('data-fondo'));
      document.body.classList.toggle('sin-agendar', i === 0 || l.getAttribute('data-sec') === 'cierre');
    };
    marcar(laminas[0]);
    if ('IntersectionObserver' in window) {
      observador = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) marcar(en.target); }); }, { rootMargin: '-50% 0px -50% 0px' });
      laminas.forEach(function (l) { observador.observe(l); });
    }
    var solo = q.get('solo');
    if (solo) {
      document.body.classList.add('solo');
      laminas.forEach(function (l) { l.hidden = true; });
      var una = visor.querySelector('[data-sec="' + solo + '"]');
      if (una) una.hidden = false;
    } else if (leyendo) {
      var vuelve = visor.querySelector('[data-sec="' + leyendo + '"]');
      if (vuelve) vuelve.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else if (location.hash.length > 1) {
      var ir = document.getElementById(location.hash.slice(1));
      if (ir) ir.scrollIntoView();
    }
    armado = true;
    if (pedida) { irA(pedida, 'instant'); pedida = ''; }
  }

  // Si la fuente ya cargó, una sola pasada; si no, se rearma cuando llega (cambia el largo de las líneas)
  var fuenteLista = !document.fonts || document.fonts.status === 'loaded';
  // La entrada se ve una sola vez, al abrir el plan arriba de todo
  if (!PDF && !q.get('solo') && !location.hash && window.scrollY < 10) {
    document.body.classList.add('entrada');
    setTimeout(function () { document.body.classList.remove('entrada'); }, 2600);
  }
  // Si la letra todavía no llegó, primero va sola la portada y el resto se arma una sola vez, cuando llega
  if (fuenteLista || PDF) armar(!PDF); else soloPortada();
  if (!fuenteLista) document.fonts.ready.then(function () { armar(!PDF); });
  // El celular cambia el alto al esconder la barra del navegador: ahí solo se rearma si cambia el ancho. En la compu, también con el alto
  var espera;
  window.addEventListener('resize', function () {
    if (window.innerWidth === ancho && (ancho < 900 || Math.abs(window.innerHeight - altoVentana) < 40)) return;
    if (!volver && window.scrollY > 10) volver = actual; // antes de que el cambio de tamaño mueva todo
    clearTimeout(espera);
    espera = setTimeout(function () { armar(); }, 150);
  });
})();
