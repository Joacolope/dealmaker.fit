// Mensaje de WhatsApp para pedir el plan, ya escrito con lo que respondió la persona en el quiz.
// Lo usan la confirmación del plan (rojo y amarillo del semáforo) y la landing (verde que prefiere recibir solo el plan).
// window.dmWhatsApp({ v: profesión, c: rango de ingresos, b: qué lo frena }) -> { mensaje, url }. Ningún dato es personal.
(function () {
  // Número de WhatsApp (formato wa.me: código de país + número, sin + ni espacios)
  var WHATSAPP = '5492235910559';   // +54 9 2235 91-0559
  // Rango declarado (c) -> "hoy genero … USD al mes"
  var RANGO = {
    'menos-1000': 'menos de 1.000', '1000-2000': 'entre 1.000 y 2.000', '2000-3000': 'entre 2.000 y 3.000',
    '3000-4000': 'entre 3.000 y 4.000', '4000-5000': 'entre 4.000 y 5.000', 'mas-5000': 'más de 5.000',
    '1000-3000': 'entre 1.000 y 3.000', '3000-5000': 'entre 3.000 y 5.000'
  };
  // Qué lo frena (b) -> "donde más ayuda necesito es en …"
  var AYUDA = {
    consultas: 'que me lleguen consultas',
    'no-compran': 'convertir en clientes a los que me escriben',
    horas: 'dejar de cambiar horas por plata',
    'pasar-online': 'pasar del presencial al online',
    precio: 'saber cuánto cobrar y cómo venderlo',
    solo: 'dejar de hacer todo solo',
    // Opciones anteriores del formulario
    captar: 'conseguir clientes por redes sociales',
    estables: 'tener ingresos más estables',
    presencial: 'dejar de depender de lo presencial y generar nuevas fuentes de ingresos',
    organico: 'mejorar mi contenido orgánico',
    publicidad: 'optimizar mis campañas de publicidad',
    equipo: 'armar equipo y saber delegar',
    clientes: 'conseguir más clientes',
    contenido: 'saber qué contenido subir para atraer clientes',
    convertir: 'convertir en clientes a mis seguidores',
    precios: 'cobrar más por lo que hago',
    tiempo: 'que no todo dependa de mí',
    diferenciacion: 'diferenciarme en mi mercado',
    leads: 'conseguir más leads',
    calificados: 'conseguir leads más calificados',
    conversion: 'convertir mejor a los leads que ya genero',
    escalar: 'escalar sin depender de mí'
  };
  var PROFESION = {
    online: 'entrenador online', entrenador: 'entrenador personal', nutricionista: 'nutricionista', kinesiologo: 'kinesiólogo',
    dueno: 'dueño de gimnasio', osteopata: 'osteópata'
  };

  // "Hola! Quiero recibir mi plan para conseguir asesorados online con mi contenido. Soy {profesión}, hoy genero {rango} USD al mes
  //  y donde más ayuda necesito es en {ayuda}." Si falta un dato, esa parte no va.
  window.dmWhatsApp = function (d) {
    d = d || {};
    var profesion = PROFESION[d.v], rango = RANGO[d.c], ayuda = AYUDA[d.b];
    var partes = [];
    if (profesion) partes.push('Soy ' + profesion);
    if (rango) partes.push((partes.length ? 'hoy genero ' : 'Hoy genero ') + rango + ' USD al mes');
    else if (d.c === 'nada') partes.push((partes.length ? 'todavía' : 'Todavía') + ' no genero ingresos con esto');
    var frase = partes.join(', ');
    if (ayuda) frase += (frase ? ' y donde' : 'Donde') + ' más ayuda necesito es en ' + ayuda;
    var mensaje = 'Hola! Quiero recibir mi plan para conseguir asesorados online con mi contenido.' + (frase ? ' ' + frase + '.' : '');
    return { mensaje: mensaje, url: /^[0-9]{8,15}$/.test(WHATSAPP) ? 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensaje) : '' };
  };
})();
