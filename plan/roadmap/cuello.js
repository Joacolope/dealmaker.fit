// Cuello de botella del plan: sale de las respuestas del cuestionario, con reglas fijas (sin IA). Para cambiar texto se toca solo este archivo.
// Las respuestas llegan en el link como ?d=<6 dígitos>, uno por pregunta, en el orden de CODIGO. Lo arma api/recurso.js con estas
// mismas listas: si se agrega una opción va AL FINAL, así los links ya enviados siguen andando. "-" = sin respuesta.
// Sin ?d (link viejo, PDF) el plan sale igual que siempre, sin esta hoja.
(function () {
  var CODIGO = [
    ['profesion', ['online', 'entrenador', 'nutricionista', 'kinesiologo', 'dueno', 'estudiante', 'otro', 'empleado']],
    ['freno', ['consultas', 'no-compran', 'horas', 'pasar-online', 'precio', 'solo']],
    ['modalidad', ['presencial', 'mixto', 'online', 'sin-clientes']],
    ['horas', ['no-presencial', 'menos-4', '4-8', '8-10', 'mas-10']],
    ['asesorados', ['ninguno', '1-5', '6-15', '16-30', 'mas-30']],
    ['contenido', ['casi-nunca', 'a-veces', 'semanal', 'diario']],
  ];
  // "Lo que nos contaste": cada respuesta en pocas palabras
  var DICHO = {
    profesion: { online: 'Entrenador online', entrenador: 'Entrenador', nutricionista: 'Nutricionista', kinesiologo: 'Kinesiólogo', dueno: 'Dueño de gimnasio o estudio', estudiante: 'Estudiante' },
    horas: { 'no-presencial': 'Sin presencial', 'menos-4': 'Menos de 4 h de presencial por día', '4-8': '4 a 8 h de presencial por día', '8-10': '8 a 10 h de presencial por día', 'mas-10': 'Más de 10 h de presencial por día' },
    asesorados: { ninguno: 'Sin asesorados online', '1-5': '1 a 5 asesorados online', '6-15': '6 a 15 asesorados online', '16-30': '16 a 30 asesorados online', 'mas-30': 'Más de 30 asesorados online' },
    contenido: { 'casi-nunca': 'Casi nunca publicás', 'a-veces': 'Publicás a veces', semanal: 'Publicás todas las semanas', diario: 'Publicás todos los días' },
    freno: { consultas: 'No te llegan consultas', 'no-compran': 'Te escriben pero no te compran', horas: 'Trabajás por hora', 'pasar-online': 'No sabés cómo pasar al online', precio: 'Cobrás muy barato', solo: 'Vendés bien, pero todo depende de vos' },
  };

  // Diagnóstico de cada freno: titulo, p (qué está pasando) y siSigue. r = respuestas, n = etapa (1 a 4)
  var DIAGNOSTICO = {
    consultas: function (r, n) {
      var siSigue = 'Mientras siga así, tus clientes nuevos dependen de que alguien se acuerde de recomendarte.';
      if (r.contenido === 'semanal' || r.contenido === 'diario') return {
        titulo: 'Publicás, pero nadie siente que le hablás a él.',
        p: ['Sos constante, que es lo que más le cuesta a la mayoría. Si igual no te llegan consultas, lo más probable es que tu contenido le sirva a cualquiera.',
          'Y lo que le sirve a cualquiera se guarda, se lleva un me gusta y se olvida. La gente escribe cuando ve algo y piensa “esto me pasa a mí”.'],
        siSigue: 'Mientras siga así, publicar más te va a cansar más, sin traerte más consultas.' };
      if (r.contenido === 'a-veces') return {
        titulo: 'Aparecés y desaparecés, y la gente se olvida de vos.',
        p: ['Publicar a veces y sin plan suele ser así: una semana subís tres cosas, después te come el trabajo y no aparecés por quince días.',
          'La gente casi nunca compra la primera vez que te ve. Te mira un tiempo, y el día que se decide le escribe al que tiene más presente.'],
        siSigue: siSigue };
      return {
        titulo: n >= 3 ? 'Fuera de los que ya te conocen, nadie sabe lo que hacés.' : 'Sos bueno en lo tuyo, pero nadie se entera.',
        p: ['No te llegan consultas y casi no publicás. Las dos cosas van juntas.',
          'La persona que necesita lo que vos hacés está en Instagram ahora mismo, mirando a otro que capaz sabe menos que vos, pero aparece todos los días.'],
        siSigue: siSigue };
    },
    'no-compran': function () {
      return {
        titulo: 'Te escriben con ganas y se van apenas escuchan el precio.',
        p: ['Que te escriban ya lo lograste. La charla se corta después, y casi siempre en el mismo lugar: te preguntan cuánto sale, contestás el número y no aparecen más.',
          'En ese momento la persona todavía no entendió qué le vas a resolver, entonces te compara con la cuota de un gimnasio. Así, cualquier precio le parece caro.'],
        siSigue: 'Mientras siga así, publicar más te va a traer más charlas que se cortan en el mismo lugar.' };
    },
    horas: function (r) {
      var unidad = r.profesion === 'nutricionista' || r.profesion === 'kinesiologo' ? 'consultas' : 'clases';
      var muchas = r.horas === '8-10' || r.horas === 'mas-10';
      return {
        titulo: muchas ? 'Vendés horas, y ya no te quedan más para vender.' : 'Tu ingreso tiene un techo, y es tu agenda.',
        p: [muchas
          ? 'Trabajás ' + (r.horas === 'mas-10' ? 'más de 10' : 'de 8 a 10') + ' horas por día en presencial. Para ganar más tendrías que sumar otra, y no hay de dónde sacarla.'
          : 'Cada cliente que sumás te pide más horas, y la semana que te tomás libre es una semana que no cobrás.',
          'Un ejemplo: un asesorado online te paga 100.000 pesos por mes. Si se queda en promedio 6 meses, vale 600.000 pesos, y no te ocupa un turno fijo en la agenda.',
          'Para ganar eso con ' + unidad + ' tendrías que sumar horas que no tenés. Con un programa online de 600.000 pesos, cada cliente nuevo suma plata sin sumar turnos.'],
        siSigue: 'Si lo dejás así, dentro de un año vas a estar ganando parecido y más cansado.',
        como: { titulo: 'Cómo pasar de vender horas a vender un proceso',
          pasos: ['Elegí un resultado que ya lográs con tus clientes de hoy.', 'Armá un proceso online para llegar a ese resultado, con su plan y su seguimiento.',
            'Ponele precio al proceso completo.', 'Ofrecéselo primero a quien ya te conoce, y usá contenido e historias para que lleguen personas nuevas.'],
          cierre: 'Cada asesorado online que sumás es plata que no depende de tu agenda. Cuando eso cubre lo que te deja un turno, ese turno lo podés soltar.' } };
    },
    'pasar-online': function (r) {
      var siSigue = 'Si lo dejás así, el online va a quedar para “cuando tenga tiempo”, y ese día no llega.';
      if (r.asesorados && r.asesorados !== 'ninguno') return {
        titulo: r.horas === 'no-presencial' || r.modalidad === 'online' ? 'Ya estás online, falta que te alcance para vivir de eso.' : 'Ya te pagan online, pero seguís atado al presencial.',
        p: ['La duda más grande ya la resolviste: te pagan sin verte en persona.',
          'Lo que falta es que entren de forma pareja. Si cada uno te llegó por un lado distinto, no tenés manera de saber cuándo llega el próximo.'],
        siSigue: siSigue };
      return {
        titulo: 'Estás esperando tener todo listo para arrancar online.',
        p: [r.modalidad === 'sin-clientes' ? 'Lo que estudiaste sirve igual a través de una pantalla, no hace falta que pases antes por años de gimnasio.' : 'Ya ayudás a gente en persona, y lo que sabés sirve igual a través de una pantalla.',
          'Lo que suele frenar acá es pensar que primero van la web, la app, el logo y los miles de seguidores. Para arrancar te alcanza con una persona que te pague por un proceso online.'],
        siSigue: siSigue };
    },
    precio: function () {
      return {
        titulo: 'Cobrás barato porque vendés mes a mes.',
        p: ['Un ejemplo: cobrás 100.000 pesos por mes. Si un asesorado se queda en promedio 6 meses, ese asesorado vale 600.000 pesos.',
          'Entonces podés armar un programa que valga directamente 600.000 pesos o más. Ni siquiera aumentaste el precio, solo cambiaste la forma de empaquetar tu asesoría.',
          'Tu cliente se compromete más, y a vos te entra más plata junta por cada cliente nuevo. Con eso podés invertir más en marketing y crecer.'],
        siSigue: 'Mientras sigas cobrando mes a mes, para ganar más vas a necesitar cada vez más clientes.',
        como: { titulo: 'Cómo pasar de cobrar por mes a cobrar por programa',
          pasos: ['Mirá cuántos meses se queda en promedio un asesorado.', 'Multiplicá lo que cobrás por mes por esos meses. Eso es lo que hoy vale cada cliente.',
            'Armá un programa de esa duración, con un resultado claro al final.', 'Ponele ese precio o más, y vendelo como programa completo.'],
          cierre: 'La clave es atraer a las personas que pueden pagar eso y están dispuestas a hacerlo. Eso se logra con contenido, historias y YouTube, y es lo que vas a ver en este plan.' } };
    },
    solo: function (r, n) {
      return {
        titulo: 'Todo pasa por vos, y por eso no crece.',
        p: ['Publicás, contestás, vendés, armás los planes y hacés el seguimiento. El día tiene las horas que tiene.',
          'Un ejemplo: cobrás 100.000 pesos por mes y un asesorado se queda en promedio 6 meses, o sea que vale 600.000 pesos. Vendido como programa, esa plata te entra junta por cada cliente nuevo, y te da margen para pagar ayuda.',
          n >= 3 ? 'Con lo que facturás ya podés empezar a soltar cosas. Lo que suele frenar es que está todo en tu cabeza, entonces explicarlo lleva más tiempo que hacerlo vos.'
            : 'Dan ganas de contratar a alguien ya mismo. Pero si hoy cada cosa la hacés distinta según el día, esa persona te va a preguntar todo igual, y encima le vas a pagar.'],
        siSigue: 'Si lo dejás así, el negocio va a crecer hasta donde te alcance el día.',
        como: { titulo: 'Cómo hacer que no dependa todo de vos',
          pasos: ['Anotá durante una semana en qué se te van las horas.', 'Marcá lo que hacés igual con cada cliente.',
            'Escribí eso paso a paso, o grabalo una vez en video.', 'Pasale primero lo más repetido a otra persona o a una herramienta.'],
          cierre: 'Recién con eso escrito tiene sentido sumar a alguien. Vos te quedás con lo que solo vos podés hacer.' } };
    },
  };

  // Por dónde empezar: [número de "Qué trabajar" en etapas.js (desde 0), por qué]. Una fila por etapa, de la 1 a la 4.
  var EMPEZAR = {
    consultas: [[3, 'Ahí tenés cuántas piezas subir por semana y de qué hablar en cada una.'], [2, 'Ahí ves qué publicar para que la gente te escriba.'],
      [0, 'Ahí calculás cuántas conversaciones te hacen falta por mes.'], [2, 'Ahí ves qué revisar antes de traer más gente.']],
    'no-compran': [[1, 'Cuando la persona entiende a dónde va a llegar con vos, el precio deja de ser lo primero que mira.'], [4, 'Con 4 o 5 preguntas antes de hablar de precio, la charla cambia.'],
      [0, 'Ahí ves en qué paso se te está cortando la venta.'], [0, 'Con la venta escrita paso a paso, ves dónde se corta y lo podés corregir.']],
    horas: [[1, 'Es el paso que te saca de cobrar por hora.'], [1, 'Es el camino para que entren asesorados online sin tener que vender otra hora tuya.'],
      [2, 'Con el servicio escrito, atender a uno más te lleva mucho menos tiempo.'], [1, 'Cada tarea que soltás te devuelve horas todas las semanas.']],
    'pasar-online': [[1, 'Primero armás qué vas a vender online, después buscás a quién.'], [1, 'Son los seis pasos para que los asesorados online lleguen todos los meses.'],
      [0, 'Ahí calculás cuánto te falta para que el online te alcance.'], [0, 'Lo que hacés en persona tiene que quedar escrito para poder llevarlo al online.']],
    precio: [[1, 'Con los cinco puntos de tu oferta escritos, el precio es mucho más fácil de subir y de defender.'], [5, 'En las llamadas te enterás de cuánto vale para el otro lo que vos hacés.'],
      [1, 'Si el cliente se queda más tiempo, ganás más sin salir a buscar otro.'], [4, 'Ahí ves cuánto te deja cada cliente y qué le podés ofrecer después.']],
    solo: [[1, 'Con una sola oferta dejás de armar todo de cero para cada cliente.'], [6, 'Antes de sumar a alguien, con cinco números ves qué parte hay que arreglar.'],
      [4, 'Ahí está qué soltar primero y qué te conviene seguir haciendo vos.'], [1, 'Ahí está cómo saber si una tarea ya se la podés pasar a otro.']],
  };
  // El que ya publica seguido en la etapa 1 empieza por el nicho: le falta a quién hablarle, no cuánto publicar
  var EMPEZAR_NICHO = [0, 'Constancia ya tenés. Ahora elegí a una sola persona a la que hablarle, y todo lo que publiques va a rendir más.'];

  // Cómo se suele notar en la semana: tres señales por freno. Son las típicas, no datos de la persona.
  var SENALES = {
    consultas: function () { return ['Pasan días sin que nadie te pregunte por tu servicio.', 'Los clientes nuevos te llegan por un conocido, casi nunca por Instagram.', 'Subís algo y no sabés si sirvió.']; },
    'no-compran': function () { return ['Te preguntan el precio en el primer mensaje.', 'Contestás el número y te clavan el visto.', 'Te dicen “lo pienso y te aviso”, y no avisan.']; },
    horas: function (r) { return ['Tu día está armado por turnos, de la mañana a la noche.', 'Si te enfermás o te vas de viaje, esa semana no cobrás.',
      'Para ganar más, lo único que se te ocurre es sumar otra ' + (r.profesion === 'nutricionista' || r.profesion === 'kinesiologo' ? 'consulta' : 'clase') + '.']; },
    'pasar-online': function (r) {
      return r.asesorados && r.asesorados !== 'ninguno'
        ? ['Cada asesorado online te llegó por un lado distinto.', 'Hay meses que entran dos y meses que no entra ninguno.', 'No sabés cuántos van a entrar el mes que viene.']
        : ['Tenés la idea hace meses y siempre queda para después.', 'No sabés qué venderías online ni a cuánto.', 'Sentís que primero necesitás más seguidores.'];
    },
    precio: function () { return ['Cada mes el cliente decide si sigue o no.', 'Para ganar más necesitás sumar clientes todo el tiempo.', 'Te da miedo subir el precio porque pensás que se te van.']; },
    solo: function () { return ['Contestás mensajes de clientes a cualquier hora.', 'Si parás una semana, se para todo.', 'Las ideas para crecer quedan siempre para cuando tengas tiempo.']; },
  };
  // Qué cambia cuando se resuelve
  var RESUELTO = {
    consultas: 'Cuando esto se destraba, te escriben personas que no te conocían, y ya no dependés de que alguien te recomiende.',
    'no-compran': 'Cuando esto se destraba, de las mismas charlas que ya tenés salen más clientes, sin necesitar más seguidores.',
    horas: 'Cuando esto se destraba, sumar un cliente ya no te cuesta una hora más de tu día.',
    'pasar-online': 'Cuando esto se destraba, una parte de lo que ganás cada mes llega de gente que nunca te vio en persona.',
    precio: 'Cuando esto se destraba, cada cliente nuevo te deja más plata desde el primer día, y la podés usar para crecer.',
    solo: 'Cuando esto se destraba, podés sumar clientes sin que tu día se alargue.',
  };

  // ?d -> { datos: [frases], titulo, p: [], senales: [], siSigue, resuelto, parte, porque } o null si no hay respuestas válidas
  window.CUELLO = function (d, n) {
    if (!/^[0-9-]{6}$/.test(d || '')) return null;
    var r = {};
    CODIGO.forEach(function (x, i) { var v = x[1][parseInt(d.charAt(i), 10)]; if (v) r[x[0]] = v; });
    if (!r.freno) return null;
    var x = DIAGNOSTICO[r.freno](r, n), e = EMPEZAR[r.freno][n - 1];
    if (r.freno === 'consultas' && n === 1 && (r.contenido === 'semanal' || r.contenido === 'diario')) e = EMPEZAR_NICHO;
    x.datos = ['profesion', 'horas', 'asesorados', 'contenido', 'freno'].map(function (k) { return DICHO[k][r[k]]; }).filter(Boolean);
    x.senales = SENALES[r.freno](r, n); x.resuelto = RESUELTO[r.freno];
    // Cuál de los tres casos de "Cuánto de cada uno" (EMBUDO.mezcla en etapas.js) es el suyo; -1 si no se puede saber
    var seguido = r.contenido === 'semanal' || r.contenido === 'diario';
    x.mezcla = r.freno === 'no-compran' ? 1 : seguido && r.freno === 'consultas' ? 2 : r.contenido && !seguido ? 0 : -1;
    x.parte = e[0]; x.porque = e[1];
    x.freno = r.freno; x.r = r; // con esto practica.js elige su parte práctica
    return x;
  };
})();
