// La parte práctica del plan: ejemplos, cuentas, mensajes para copiar y qué hacer si se traba. Para cambiar texto se toca solo este archivo.
// Los ejemplos son modelos para mostrar cómo se hace, no casos reales. Las cuentas salen siempre de 100.000 pesos por mes x 6 meses = 600.000.
// Bloques propios: {ejemplo: rótulo, filas:[[qué, texto]]}, {compara:[[rótulo, [líneas]], [rótulo, [líneas]]]}, {tabla:{cab:[], filas:[[]]}},
// {agenda:[[cuándo, qué]]}, {traba:[[si pasa esto, hacé esto]]}. Los demás, en etapas.js.

// ===== Cuello de botella: una función por freno. r = respuestas (cuello.js), n = etapa. Devuelve las láminas que siguen al diagnóstico =====
// { como:{titulo,pasos,cierre} (si cuello.js no lo trae), cuenta:{titulo,bloques}, ejemplo:{titulo,bloques}, semana:{titulo,p,dias}, mide:{anota,si} }
window.PRACTICA_FRENO = {
  consultas: function (r) {
    var nutri = r.profesion === 'nutricionista', seguido = r.contenido === 'semanal' || r.contenido === 'diario';
    return {
      como: { titulo: 'Cómo hacer que te escriban',
        pasos: ['Elegí a una sola persona a la que hablarle, con su problema y lo que quiere lograr.', 'Anotá diez frases que esa persona te dijo, tal cual. Las tenés en tus DMs.',
          'Cada frase es una pieza: la frase, por qué le pasa y qué puede hacer.', 'Cerrá ofreciendo algo a cambio de una palabra, ' + (nutri ? 'un menú o una lista de compras.' : 'una rutina o una guía.'),
          'Al que te manda la palabra preguntale por su caso, y ahí arranca la charla.'],
        cierre: 'Con diez frases tenés piezas para dos semanas, y ya no te sentás a grabar sin saber qué decir.' },
      cuenta: { titulo: 'Cuántas charlas te hacen falta', bloques: [
        { p: 'Se calcula de atrás para adelante. Un ejemplo, con un programa de 600.000 pesos:' },
        { tabla: { filas: [['Querés sumar por mes', '2 clientes, 1.200.000 pesos'], ['Si te compra 1 de cada 4 llamadas', '8 llamadas'], ['Si agenda 1 de cada 5 charlas', '40 charlas en el mes'], ['Por semana', '10 charlas'], ['De lunes a viernes', '2 charlas por día']] } },
        { p: 'Dos charlas por día ya es algo que podés buscar. Los números son para mostrarte la cuenta, cuando tengas los tuyos los cambiás.' }] },
      ejemplo: { titulo: 'La misma pieza, antes y después', bloques: [
        { compara: nutri
          ? [['Le sirve a cualquiera', ['“5 beneficios de la avena.”']], ['Le habla a alguien', ['“Si llegás a las siete de la tarde y te comés todo lo que hay en la heladera, fijate qué almorzaste.”', '“Comentá TARDE y te mando tres almuerzos para probar esta semana.”']]]
          : [['Le sirve a cualquiera', ['“3 ejercicios para glúteos.”']], ['Le habla a alguien', ['“Si entrenás hace seis meses y te ves igual, fijate cuánto peso usabas cuando arrancaste y cuánto usás hoy.”', '“Comentá PESO y te mando cómo lo anoto con mis alumnos.”']]] },
        { p: 'Lo que sabés es lo mismo en las dos. En la segunda la persona se reconoce, y además tiene un motivo para escribirte.' },
        { sub: 'Y cuando te comenta la palabra' },
        { guion: [nutri ? '“¡Hola Sofi! Ahí te van los tres almuerzos.' : '“¡Hola Sofi! Ahí te va la planilla.', 'Contame, ¿hace mucho que te pasa?”'] }] },
      semana: { titulo: 'Tu primera semana', dias: seguido
        ? [['Día 1', 'Mirá tus últimas 20 piezas y marcá las que te trajeron un DM.'], ['Día 2', 'Anotá diez frases que te dicen tus clientes, con sus palabras.'], ['Día 3', 'Agarrá una pieza vieja que anduvo bien y volvé a grabarla arrancando con una de esas frases.'], ['Día 4', 'Subí una secuencia de historias que termine pidiendo una palabra.'], ['Día 5', 'Escribile a cada uno que comentó o respondió.']]
        : [['Día 1', 'Escribí a quién le hablás, en una frase.'], ['Día 2', 'Anotá diez frases que te dicen tus clientes, con sus palabras.'], ['Día 3', 'Grabá cuatro piezas seguidas, una por frase. Así la semana que viene ya está hecha.'], ['Día 4', 'Subí la primera, y una secuencia de historias que termine pidiendo una palabra.'], ['Día 5', 'Escribile a cada uno que comentó o respondió.']] },
      mide: { anota: 'Cuántas charlas nuevas empezaste esta semana.', si: [
        ['Te ven pocos', 'Cambiá los primeros tres segundos, y probá el mismo tema contado de otra forma.'],
        ['Te ven, pero nadie comenta', 'La pieza está hablándole a cualquiera. Volvé a las frases de tus clientes.'],
        ['Comentan, pero la charla se muere', 'Terminá cada mensaje tuyo con una pregunta fácil de contestar.']] },
    };
  },
  'no-compran': function (r) {
    var nutri = r.profesion === 'nutricionista';
    return {
      como: { titulo: 'Cómo llegar al precio con la venta casi hecha',
        pasos: ['Antes del número, preguntale qué quiere lograr y desde cuándo lo viene intentando.', 'Preguntale qué probó y por qué cree que no le funcionó.', 'Repetile con tus palabras lo que entendiste, y esperá a que te diga que sí.',
          'Contale cómo lo trabajarían, en dos o tres pasos.', 'Recién ahí va el precio, o la invitación a la llamada.'],
        cierre: 'Son las mismas charlas que ya tenés, en otro orden.' },
      cuenta: { titulo: 'La plata que ya está en tus charlas', bloques: [
        { p: 'Un ejemplo, con un programa de 600.000 pesos y las mismas 40 charlas por mes:' },
        { tabla: { cab: ['', 'Hoy', 'Con una venta más'], filas: [['Charlas', '40', '40'], ['Clientes', '1', '2'], ['Entra', '600.000', '1.200.000']] } },
        { p: 'Con una sola persona más que te diga que sí, entra el doble. Y no publicaste ni una pieza extra.' }] },
      ejemplo: { titulo: 'La misma charla, antes y después', bloques: [
        { compara: [['Se corta', ['“Hola, ¿cuánto sale?”', '“¡Hola! 100.000 por mes 💪”', 'Visto.']],
          ['Sigue', ['“Hola, ¿cuánto sale?”', '“¡Hola Meli! Ya te paso. Contame antes qué querés lograr, así te digo si te puedo ayudar.”', nutri ? '“Dejar de arrancar la dieta todos los lunes.”' : '“Ponerme en forma, hace un año que arranco y dejo.”', nutri ? '“Te entiendo. ¿Y qué es lo que hace que la dejes?”' : '“Te entiendo. ¿Y qué es lo que hace que dejes?”']]] },
        { sub: 'Si te dice “lo pienso y te aviso”' },
        { guion: ['“Dale, pensalo tranquila.', '¿Qué es lo que más te hace dudar, el tiempo, la plata o si te va a funcionar?”'] },
        { p: 'Con esa respuesta ya sabés de qué hablar. Y poné un día para volver a escribirle, porque es raro que vuelva por su cuenta.' }] },
      semana: { titulo: 'Tu primera semana', dias: [['Día 1', 'Abrí tus últimas 10 charlas que se cortaron y anotá cuál fue tu último mensaje.'], ['Día 2', 'Escribí tus cuatro preguntas y guardalas como respuesta rápida en Instagram.'], ['Día 3', 'Retomá cinco de esas charlas preguntando si lo pudo resolver.'], ['Día 4', 'Subí una historia con la duda que más te repiten, contestada por vos.'], ['Día 5', 'Contá cuántas charlas siguieron después del precio.']] },
      mide: { anota: 'De cada 10 personas a las que les decís el precio, cuántas te siguen hablando.', si: [
        ['Se cortan antes del precio', 'Capaz estás contestando tarde, o mandás mensajes muy largos. Una pregunta por mensaje alcanza.'],
        ['Se cortan en el precio', 'Todavía no entendió qué le vas a resolver. Quedate un rato más en lo que quiere lograr.'],
        ['Llegan a la llamada y no compran', 'Anotá la frase con la que te dicen que no. Si se repite tres veces, hacé una historia contestándola.']] },
    };
  },
  horas: function (r) {
    var salud = r.profesion === 'nutricionista' || r.profesion === 'kinesiologo', turno = salud ? 'Otra consulta' : 'Otro turno';
    return {
      cuenta: { titulo: 'Un turno más contra un programa más', bloques: [
        { p: 'Mirá qué pasa cuando sumás un cliente de cada forma:' },
        { tabla: { cab: ['', turno, 'Un programa'], filas: [['Cuándo cobrás', 'Cada vez que vas', 'Al empezar'], ['Qué te ocupa', 'Un horario fijo', 'El plan y el seguimiento, cuando vos quieras'], ['Si te vas una semana', 'No lo cobrás', 'Ya está cobrado'], ['Cuánto entra', 'Lo que vale esa hora', '600.000 pesos']] } },
        { p: 'Con tres programas vendidos son 1.800.000 pesos, y tu agenda tiene los mismos turnos que antes.' }] },
      ejemplo: { titulo: 'Cómo ofrecérselo a alguien que ya te conoce', bloques: [
        { compara: [['No se entiende qué es', ['“Che, ahora también hago planes online, si te interesa avisame.”']],
          ['Se entiende y dan ganas', ['“Hola Caro, arranco con un programa online de 12 semanas, con plan y seguimiento por WhatsApp.', 'Pensé en vos porque me habías contado que con los horarios no llegabas nunca.', '¿Querés que te cuente cómo sería?”']]] },
        { p: 'La segunda nombra algo que esa persona te contó. Por eso va de a una, escrita para cada uno.' }] },
      semana: { titulo: 'Tu primera semana', p: 'Está pensada para hacerla entre turno y turno, media hora por día.', dias: [['Día 1', 'Hacé una lista de 20 personas que ya te conocen: ' + (salud ? 'pacientes de ahora, de antes' : 'alumnos de ahora, de antes') + ' y gente que alguna vez te preguntó.'], ['Día 2', 'Escribí tu programa en cinco renglones: problema, resultado, cuánto dura, cómo se trabaja y cuánto sale.'], ['Día 3', 'Mandale el mensaje a las primeras cinco, una por una.'], ['Día 4', 'Subí una historia contando qué estás armando y para quién, y pedí una palabra.'], ['Día 5', 'Mandale a otras cinco, y anotá qué te contestó cada una.']] },
      mide: { anota: 'Cuánto de lo que entró este mes no dependió de un turno.', si: [
        ['No te contestan el mensaje', 'Está muy general. Nombrá algo que esa persona te haya contado.'],
        ['Les interesa, pero no arrancan', 'Decile qué día empiezan y qué va a pasar la primera semana.'],
        ['Ya entraron dos o tres', 'Elegí el turno que menos te deja, y cuando se libere no lo vuelvas a llenar.']] },
    };
  },
  'pasar-online': function (r) {
    var nutri = r.profesion === 'nutricionista', tiene = r.asesorados && r.asesorados !== 'ninguno';
    return {
      como: tiene ? { titulo: 'Cómo hacer que entren todos los meses',
        pasos: ['Preguntale a cada asesorado que tenés cómo te conoció y por qué te eligió.', 'Fijate qué se repite: el mismo problema, el mismo lugar, la misma frase.', 'Hacé contenido con eso, para que llegue más gente parecida.', 'Poné dos días fijos por semana para escribirle a los que comentaron o respondieron.', 'Anotá de dónde vino cada charla nueva.'],
        cierre: 'Con un mes anotado ya ves de dónde te llegan, y sabés qué te conviene repetir.' }
        : { titulo: 'Cómo vender tu primer proceso online',
          pasos: ['Elegí un problema que ya sabés resolver.', 'Armá un proceso de 8 a 12 semanas para resolverlo, con plan y seguimiento.', 'Usá lo que ya tenés: una planilla o un PDF para el plan, y WhatsApp para el seguimiento.', 'Ofrecéselo a gente que ya te conoce, antes de salir a buscar gente nueva.', 'Con lo que te digan los primeros, lo vas ajustando.'],
          cierre: 'La web, la app y el logo los sumás después, con plata que ya te pagaron.' },
      cuenta: { titulo: 'Cuánto suma cada asesorado online', bloques: [
        { p: 'Un ejemplo, cobrando 100.000 pesos por mes y con gente que se queda 6 meses:' },
        { tabla: { cab: ['Asesorados', 'Por mes', 'En 6 meses'], filas: [['1', '100.000', '600.000'], ['5', '500.000', '3.000.000'], ['10', '1.000.000', '6.000.000']] } },
        { p: 'Poné al lado lo que te deja hoy el presencial. Ahí ves con cuántos asesorados ya podrías empezar a soltar horas.' }] },
      ejemplo: { titulo: 'Cómo contar lo que hacés', bloques: [
        { compara: [['No se entiende para quién es', ['“Hago planes online personalizados, cualquier cosa escribime.”']],
          ['Se entiende en diez segundos', nutri
            ? ['“Trabajo con personas que comen bien toda la semana y se desordenan el finde.', 'Son 12 semanas, con un plan armado sobre lo que ya comés, y seguimiento por WhatsApp.', 'Arrancamos con una charla para ver tu caso.”']
            : ['“Trabajo con mujeres de más de 35 que entrenan hace meses y se ven igual.', 'Son 12 semanas, con la rutina en el celular y seguimiento por WhatsApp.', 'Arrancamos con una charla para ver tu caso.”']]] },
        { p: 'Dice para quién es, cuánto dura, cómo se trabaja y cuál es el primer paso. Con eso ya te pueden contestar que sí.' }] },
      semana: { titulo: 'Tu primera semana', dias: tiene
        ? [['Día 1', 'Preguntale a tus asesorados cómo te conocieron y por qué te eligieron.'], ['Día 2', 'Anotá lo que se repite, y elegí a qué tipo de persona le vas a hablar.'], ['Día 3', 'Grabá dos piezas con las frases que te dijeron.'], ['Día 4', 'Pedile permiso a uno para contar su caso, y subilo en historias.'], ['Día 5', 'Escribile a los que respondieron, y anotá de dónde vino cada uno.']]
        : [['Día 1', 'Escribí tu programa en cinco renglones: problema, resultado, cuánto dura, cómo se trabaja y cuánto sale.'], ['Día 2', 'Hacé una lista de 20 personas que te conocen y podrían necesitarlo.'], ['Día 3', 'Mandale a cinco un mensaje escrito para cada una.'], ['Día 4', 'Subí una historia contando qué estás armando y para quién, y pedí una palabra.'], ['Día 5', 'Hablá con los que contestaron, y mandale a otras cinco.']] },
      mide: tiene ? { anota: 'Cuántos asesorados nuevos entraron este mes, y de dónde vino cada uno.', si: [
        ['Todos vienen recomendados', 'Está bueno, pero no lo manejás vos. Sumá una secuencia de historias por día.'],
        ['Entran, pero se van rápido', 'Preguntá a los que se fueron. Muchas veces falta seguimiento en el primer mes.'],
        ['Un mes entran y al otro no', 'Fijate qué hiciste distinto las semanas antes. Casi siempre ese mes publicaste o escribiste menos.']] }
        : { anota: 'A cuántas personas le ofreciste tu programa esta semana.', si: [
          ['No se lo ofreciste a nadie', 'Arrancá por una sola persona, la que más confianza te tiene.'],
          ['Te dicen “qué bueno” y nada más', 'Preguntale si quiere que le cuentes cómo sería en su caso. Con el elogio solo no avanzás.'],
          ['Te preguntan algo que no sabés contestar', 'Anotalo y contestale al otro día. Esa pregunta mejora tu programa.']] },
    };
  },
  precio: function () {
    return {
      cuenta: { titulo: 'El mismo cliente, cobrado de dos formas', bloques: [
        { tabla: { cab: ['', 'Mes a mes', 'Programa de 6 meses'], filas: [['Entra al empezar', '100.000', '600.000'], ['Para juntar 600.000 este mes', '6 clientes nuevos', '1 cliente nuevo'], ['Cuándo decide si sigue', 'Todos los meses', 'Al terminar'], ['En 6 meses', '600.000, si se queda', '600.000']] } },
        { p: 'El trabajo que hacés es el mismo. Cambia cuándo entra la plata, y que el cliente se compromete desde el primer día.' }] },
      ejemplo: { titulo: 'Cómo decir el precio', bloques: [
        { compara: [['Mes a mes', ['“Son 100.000 por mes, incluye el plan y el seguimiento.”']],
          ['Como programa', ['“Son 6 meses. El primero ordenamos tu base, del segundo al quinto vamos subiendo, y el último lo usamos para que puedas seguir sin mí.', 'El programa completo sale 600.000 pesos.”']]] },
        { p: 'Después de decir el número, quedate callado. El primero que habla tendría que ser el otro.' },
        { sub: 'Para avisarle al que ya te paga por mes' },
        { guion: ['“Hola Caro, desde el mes que viene paso a trabajar con programas de 6 meses.', 'Te lo cuento primero a vos, que ya venís trabajando conmigo.', '¿Te muestro cómo quedaría el tuyo?”'] }] },
      semana: { titulo: 'Tu primera semana', dias: [['Día 1', 'Sacá la cuenta: cuántos meses se queda en promedio un cliente, por lo que cobrás por mes.'], ['Día 2', 'Dividí esos meses en tres partes y escribí qué se logra en cada una.'], ['Día 3', 'Practicá decir el precio en voz alta, grabado en un audio, hasta que te salga sin pedir perdón.'], ['Día 4', 'Ofrecéselo al próximo que te pregunte. A los que ya tenés, todavía no les toques nada.'], ['Día 5', 'Anotá qué te contestó, palabra por palabra.']] },
      mide: { anota: 'Cuánta plata entra, en promedio, el día que arranca un cliente nuevo.', si: [
        ['Te dicen que es mucha plata junta', 'Dividilo en dos o tres pagos. El compromiso sigue siendo por el programa completo.'],
        ['Te preguntan por qué no es por mes', 'Contales qué se logra en cada parte, y por qué en un mes no alcanza.'],
        ['Nadie puede pagarlo', 'Mirá a quién le está hablando tu contenido. Si atraés a los que buscan lo más barato, el precio siempre va a ser tema.']] },
    };
  },
  solo: function (r, n) {
    return {
      cuenta: { titulo: 'Qué podés soltar y qué todavía no', bloques: [
        { p: 'Así suele quedar la lista de alguien que hace todo solo:' },
        { tabla: { cab: ['Lo que hacés', '¿Lo puede hacer otro?'], filas: [['Contestar los primeros mensajes', 'Sí, con tus preguntas escritas'], ['Recordar pagos y turnos', 'Sí, hasta una herramienta'], ['Mirar cómo viene cada cliente', 'Sí, con una lista de qué mirar'], ['Armar los planes', 'En parte, sobre tus plantillas'], ['Vender en la llamada', n >= 4 ? 'Sí, pero es lo último que se suelta' : 'Todavía no, seguí vos']] } },
        { p: 'Hacé la tuya y poné al lado cuántas horas por semana te lleva cada cosa. Lo que más horas te come y ya tiene un “sí”, es lo primero que soltás.' }] },
      ejemplo: { titulo: 'Cómo se ve una tarea bien escrita', bloques: [
        { compara: [['En tu cabeza', ['“Fijate cómo viene Martín y escribile algo.”']],
          ['Escrita', ['Todos los lunes, antes de las 12:', '1. Abrí la planilla de Martín.', '2. Fijate cuántos días cumplió.', '3. Si fueron menos de tres, mandale el mensaje A.', '4. Si fueron tres o más, mandale el B.', '5. Si dice que le duele algo, avisame.']]] },
        { p: 'Con la segunda lo puede hacer alguien que empezó ayer. Y vos te enterás solo cuando hace falta.' }] },
      semana: { titulo: 'Tu primera semana', dias: [['Día 1', 'Anotá en el celular cada cosa que hacés y cuánto te lleva. Seguí anotando toda la semana.'], ['Día 2', 'Guardá como respuesta rápida los cinco mensajes que más repetís.'], ['Día 3', 'Elegí una sola tarea y grabá la pantalla mientras la hacés.'], ['Día 4', 'Pasá ese video a pasos escritos.'], ['Día 5', 'Dáselo a alguien para que lo siga, y anotá dónde te preguntó algo. Ahí falta un paso.']] },
      mide: { anota: 'Cuántas horas por semana te llevan cosas que podría hacer otro.', si: [
        ['No llegás a escribir nada', 'Mandate un audio mientras hacés la tarea, y después lo pasás a texto.'],
        ['Lo escribiste, pero igual te preguntan', 'Cada pregunta es un paso que faltaba. Agregalo y en dos semanas ya no preguntan.'],
        ['Soltaste algo y bajó la calidad', 'Revisá vos uno de cada cinco, y corregí lo que está escrito.']] },
    };
  },
};

// ===== Qué trabajar: lo que se suma a cada paso de etapas.js, en el mismo orden. Va antes de "Cómo se mide" =====
window.PRACTICA = {
  tecnico: [
    [ // Nicho
      { sub: 'Armalo con esta frase' }, { cita: '“Ayudo a [quién] que [qué le pasa] a [qué quiere lograr].”' },
      { ejemplo: 'Dos ejemplos', filas: [['Entrenador', '“Ayudo a mujeres de más de 35 que entrenan hace meses y se ven igual a ganar fuerza y notar el cambio.”'], ['Nutricionista', '“Ayudo a personas que trabajan en oficina y cenan cualquier cosa a ordenarse sin pesar la comida.”']] },
      { traba: [['No sabés cuál elegir', 'Mirá a la gente que ya ayudaste, y elegí al que mejor le fue y más te gustó ayudar.'], ['Te da miedo dejar gente afuera', 'Los demás te van a escribir igual, y los podés tomar. El nicho es para que tu contenido le hable a alguien.']] },
    ],
    [ // Oferta
      { ejemplo: 'Una oferta escrita', filas: [['Problema', 'Entrena hace meses y se ve igual.'], ['Resultado', 'Ganar fuerza y notarlo en la ropa.'], ['Cuánto dura', '12 semanas.'], ['Cómo se trabaja', 'La rutina en el celular, y una revisión por semana por WhatsApp.'], ['Cuánto sale', 'Si hoy cobrás 100.000 por mes, tres meses son 300.000 pesos.']] },
      { traba: [['No sabés qué precio poner', 'Arrancá por la cuenta: lo que cobrás por mes, por los meses que dura.'], ['Sentís que das poco', 'Anotá todo lo que hacés por un cliente en una semana. Seguro hay cosas que nunca le contaste.']] },
    ],
    [ // Contenido
      { sub: 'Una semana de ejemplo' },
      { agenda: [['Lun', 'Dolor: “Entrenás hace seis meses y te ves igual.”'], ['Mar', 'Error: “Si cambiás la rutina cada semana, nunca sabés si funcionó.”'], ['Jue', 'Para vos si: “Tenés 40 minutos y dos mancuernas.”'], ['Vie', 'Dolor: “Arrancás el lunes y el jueves ya dejaste.”'], ['Sáb', 'Error: “Hacés una hora de cinta y te salteás las pesas.”']] },
      { traba: [['Te da vergüenza grabarte', 'Empezá con carruseles, o con tu voz arriba de un video entrenando. Después pasás a hablarle a la cámara.'], ['No se te ocurre nada', 'Abrí tus DMs y copiá la última pregunta que te hicieron. Ahí tenés la pieza.']] },
    ],
    [ // Conversaciones
      { sub: 'Alguien te comenta “qué buen video”' },
      { compara: [['La charla termina ahí', ['“¡Gracias! 💪”']], ['La charla empieza', ['“¡Gracias, Sofi! ¿A vos también te pasa, o ya lo resolviste?”']]] },
      { traba: [['Te da cosa escribir primero', 'Escribile solo al que ya comentó o respondió. Esa persona te habló antes que vos a ella.'], ['Contestan una vez y desaparecen', 'Mandá mensajes cortos, y terminá siempre con una pregunta fácil.']] },
    ],
    [ // Meta de etapa
      { p: 'Por cada cliente que entra, anotá estas cuatro cosas:' },
      { ejemplo: 'Cómo se ve anotado', filas: [['Cómo llegó', 'Respondió una historia.'], ['Qué le pasaba', 'Entrenaba sola y no avanzaba.'], ['Qué la hacía dudar', 'Si iba a poder con sus horarios.'], ['Qué la convenció', 'Que cada entrenamiento dura 40 minutos.']] },
      { p: 'Con diez de estas anotadas, tu próximo mes de contenido ya está escrito.' },
      { traba: [['Todavía no tenés ninguno', 'Ofrecéselo primero a gente que ya te conoce. Con uno que pague ya tenés a quién preguntarle.'], ['Te piden que sea gratis', 'Podés hacer un precio de lanzamiento, pero que paguen. El que no paga suele dejar a las dos semanas.']] },
    ],
  ],
  crecimiento: [
    [ // Mini Brand Funnel
      { ejemplo: 'El recorrido de una persona', filas: [['Contenido', 'Ve tu reel sobre entrenar con poco tiempo.'], ['Atención', 'Piensa “esto me pasa a mí” y te sigue.'], ['Confianza', 'En tus historias ve cómo trabajás con alguien parecido.'], ['DM', 'Responde “RUTINA” en una historia.'], ['Calificación', 'Le preguntás qué busca y desde cuándo.'], ['Llamada', 'Hablan 30 minutos y le mostrás el programa.']] },
      { traba: [['No sabés en qué paso se te van', 'Contá cuántas personas llegan a cada uno esta semana. Empezá por donde más se cae el número.'], ['Tenés huecos en varios pasos', 'Arreglá primero el que está más cerca de la venta. Ahí recuperás clientes más rápido.']] },
    ],
    [ // Contenido con intención comercial
      { sub: 'El mismo tema, con y sin intención' },
      { compara: [['Informa', ['“Beneficios de entrenar fuerza.”']], ['Abre una charla', ['“Si entrenás fuerza y a los tres meses te estancaste, fijate si anotás los pesos.”', '“Comentá FUERZA y te mando la planilla que uso con mis alumnos.”']]] },
      { traba: [['Tenés me gusta, pero ningún DM', 'Te falta pedir algo al final. Una palabra, y a cambio un recurso.'], ['Se te acaban los temas', 'Repetí el que mejor anduvo hace dos meses, con otra frase al principio. Casi nadie se acuerda.']] },
    ],
    [ // Generación de conversaciones
      { ejemplo: 'Mensajes para copiar', filas: [['Al que comentó', '“Hola Nico, vi tu comentario en el video de la espalda. ¿Te molesta cuando entrenás o durante el día?”'], ['Al que votó una encuesta', '“¡Vi que votaste que te cuesta arrancar! ¿Hace mucho que estás en esa?”'], ['Al que pidió la guía', '“¿Pudiste ver la guía? ¿Qué parte te sirvió más?”']] },
      { traba: [['Te propusiste 50 y mandaste 5', 'Bajá a un número que puedas cumplir todos los días, y subilo cuando te salga solo.'], ['No tenés a quién escribirle', 'Subí una encuesta hoy en historias. Todos los que voten ya son gente para escribirle mañana.']] },
    ],
    [ // Setting
      { sub: 'Las cinco preguntas' },
      { preguntas: ['¿Qué te gustaría lograr?', '¿Desde cuándo lo venís intentando?', '¿Qué probaste hasta ahora?', '¿Qué fue lo que te frenó?', '¿Lo querés resolver ahora, o lo estás viendo para más adelante?'] },
      { sub: 'Y si lo podés ayudar' },
      { guion: ['“Por lo que me contás te puedo ayudar.', '¿Te parece si hablamos 30 minutos y te muestro cómo lo haría en tu caso?”'] },
      { traba: [['Parece un interrogatorio', 'Antes de cada pregunta, comentá algo de lo que te acaba de decir.'], ['Te piden el precio antes', 'Decile que ya se lo pasás, y que te cuente primero qué busca para no mandarle cualquier cosa.']] },
    ],
    [ // Ventas
      { sub: 'Una llamada de 30 minutos' },
      { agenda: [['5 min', 'Preguntale por qué agendó justo ahora.'], ['10 min', 'Qué quiere lograr, qué probó, y qué pasa si sigue igual.'], ['5 min', 'Repetile lo que entendiste y esperá el sí.'], ['5 min', 'Mostrale tu proceso en tres pasos.'], ['5 min', 'Decí el precio y quedate callado.']] },
      { traba: [['Te dice “lo pienso”', 'Preguntale qué es lo que quiere pensar, y dejen día y hora para volver a hablar.'], ['Te dice “es caro”', 'Preguntale comparado con qué. Casi siempre lo está comparando con una cuota de gimnasio.'], ['Hablás vos todo el tiempo', 'Grabá la llamada y escuchala. En la primera mitad tendría que hablar más el otro.']] },
    ],
    [ // Métricas básicas
      { sub: 'Una semana de ejemplo' },
      { tabla: { filas: [['Conversaciones', '20'], ['Llamadas agendadas', '4'], ['Aparecieron', '2'], ['Compraron', '1'], ['Ticket', '600.000 pesos']] } },
      { p: 'Acá se ve dónde está el agujero: agendaron cuatro y aparecieron dos. Antes de buscar más gente, conviene arreglar eso.' },
      { sub: 'Qué te está diciendo cada número' },
      { traba: [['Muchas charlas y pocas llamadas', 'Revisá tus preguntas, o si estás invitando a la llamada.'], ['Agendan y no aparecen', 'Mandá un mensaje el día antes y otro una hora antes.'], ['Aparecen y no compran', 'Revisá la llamada, o a quién estás agendando.']], rotulo: '' },
    ],
    [ // Servicio
      { sub: 'El primer mes de un cliente' },
      { agenda: [['Día 1', 'Bienvenida, y le contás qué va a pasar esta semana.'], ['Día 3', 'Le preguntás si pudo arrancar y qué le costó.'], ['Lunes', 'Mirás cómo le fue y ajustás una sola cosa.'], ['Día 30', 'Comparan con el día 1: fotos, pesos o cómo duerme.']] },
      { sub: 'Para pedirle el testimonio' },
      { guion: ['“Estás muy distinta a cuando arrancamos.', '¿Me contás en un audio cómo estabas antes y qué cambió?”'] },
      { traba: [['Un cliente dejó de contestar', 'Mandale un audio corto preguntando qué se le complicó, sin nombrar el plan.'], ['No llegás a seguir a todos', 'Elegí un día fijo para revisar a todos juntos, y guardá tus mensajes más comunes.']] },
    ],
  ],
  emprendedor: [
    [ // Sistema comercial predecible
      { sub: 'La cuenta hecha, con 5 ventas' },
      { tabla: { filas: [['5 programas de 600.000', '3.000.000 de pesos'], ['Si cierra 1 de cada 4 llamadas', '20 llamadas'], ['Si agenda 1 de cada 5 charlas', '100 conversaciones'], ['Por semana', '25 conversaciones'], ['De lunes a viernes', '5 por día']] } },
      { p: 'Cambiá el 4 y el 5 por tus números del último mes. Si cerraras 1 de cada 3, para las mismas 5 ventas te alcanzaría con 15 llamadas.' },
      { traba: [['No llegás a las conversaciones', 'Sumá un pedido de palabra más por semana en historias, y escribile a todos los que votan.'], ['Llegás, pero no salen ventas', 'Buscar más gente no lo arregla. Escuchá tus últimas cinco llamadas.']] },
    ],
    [ // Retención + Backend
      { ejemplo: 'Un cliente que termina', filas: [['Qué logró', 'Entrena tres veces por semana y volvió a usar ropa que no le entraba.'], ['Qué quiere ahora', 'Mantenerlo, sin tener que pensar tanto.'], ['Qué le ofrecés', 'Seis meses más, con un plan nuevo por mes y una revisión cada quince días.']] },
      { sub: 'Mandáselo dos semanas antes de que termine' },
      { guion: ['“Nos quedan dos semanas, y mirá todo lo que cambiaste.', '¿Qué te gustaría lograr de acá a seis meses?”'] },
      { traba: [['Se van sin avisar', 'Preguntales a mitad del programa cómo se sienten. Cuando avisan, ya lo decidieron hace rato.'], ['No sabés qué ofrecerles', 'Preguntale a los últimos cinco que terminaron qué les gustaría lograr ahora.']] },
    ],
    [ // Delivery
      { ejemplo: 'El servicio, en una hoja', filas: [['Cuando paga', 'Mensaje de bienvenida y formulario, en el mismo día.'], ['Primeras 48 horas', 'Recibe su plan y un video corto de cómo usarlo.'], ['Todos los lunes', 'Revisión por WhatsApp, con las mismas tres preguntas.'], ['Cada 30 días', 'Comparan con el mes anterior.'], ['Semana 10 de 12', 'Hablan de qué sigue.']] },
      { sub: 'Las tres preguntas de los lunes' },
      { preguntas: ['¿Cuántos días pudiste cumplir?', '¿Qué fue lo que más te costó?', '¿Qué cambiamos para esta semana?'] },
      { traba: [['Cada cliente es distinto', 'El plan cambia, los pasos son los mismos. Escribí los pasos.'], ['Te escriben a cualquier hora', 'Avisales en la bienvenida en qué horario contestás, y cumplilo.']] },
    ],
    [ // Ads
      { sub: 'La cuenta antes de poner plata' },
      { tabla: { filas: [['100 conversaciones', '20 llamadas'], ['20 llamadas', '5 ventas'], ['5 ventas de 600.000', '3.000.000 de pesos'], ['Cada conversación te deja', '30.000 pesos']] } },
      { p: 'En este ejemplo, si el anuncio te trae una conversación por bastante menos que 30.000 pesos, hay margen. A eso restale lo que te cuesta atender a esos clientes.' },
      { traba: [['No sabés qué anuncio hacer', 'Usá el reel que más DMs te trajo este mes, tal cual está.'], ['Llegan charlas, pero son curiosos', 'Nombrá en el anuncio para quién es y para quién no.']] },
    ],
    [ // Delegación inicial
      { ejemplo: 'Pasarle los DMs a alguien', filas: [['Qué hace', 'Contesta los primeros mensajes y hace tus cinco preguntas.'], ['Qué no hace', 'No pasa precios ni promete resultados.'], ['Cuándo te avisa', 'Cuando la persona tiene un problema claro y lo quiere resolver ahora.'], ['Su número', 'Llamadas agendadas por semana, y cuántas aparecieron.']] },
      { traba: [['Sentís que nadie lo hace como vos', 'Mostrale diez charlas tuyas que terminaron en venta. Aprende más de eso que de una explicación.'], ['Agenda a cualquiera', 'Revisá con qué respuestas lo dejó pasar, y escribí cuáles alcanzan y cuáles no.']] },
    ],
  ],
  empresario: [
    [ // Procesos
      { ejemplo: 'Bienvenida de un cliente nuevo', filas: [['1. El mismo día', 'Mandar el mensaje de bienvenida y el formulario.'], ['2. Con el formulario', 'Cargar sus datos en la planilla y avisarle al que arma el plan.'], ['3. A las 48 horas', 'Enviar el plan con el video de cómo usarlo.'], ['4. Al tercer día', 'Preguntar si pudo arrancar.'], ['Si algo falla', 'Si no completó el formulario en dos días, llamarlo.']] },
      { traba: [['No tenés tiempo de escribirlo', 'Grabá la pantalla o un audio mientras lo hacés, y que otra persona lo pase a texto.'], ['Lo escribiste y nadie lo usa', 'Dejalo donde se trabaja, arriba de la planilla o fijado en el chat, y que tenga menos de una hoja.']] },
    ],
    [ // Delegación
      { sub: 'Cómo pasar una tarea en un mes' },
      { agenda: [['Sem. 1', 'Mira cómo lo hacés vos.'], ['Sem. 2', 'Lo hacen juntos.'], ['Sem. 3', 'Lo hace solo, y vos revisás todo.'], ['Sem. 4', 'Lo hace solo, y vos mirás el número.']] },
      { traba: [['Lo hace peor que vos', 'Buscá qué paso no estaba escrito, agregalo y probá otra semana.'], ['Te sigue preguntando todo', 'Pedile que cada pregunta venga con lo que haría él. A las dos semanas pregunta la mitad.'], ['Terminás haciéndolo vos', 'Poné una fecha desde la que no lo tocás más, y avisale al equipo.']] },
    ],
    [ // Ads + Instagram
      { sub: 'Cuándo subir y cuándo frenar' },
      { tabla: { cab: ['Lo que ves', 'Qué hacés'], filas: [['Cerrás igual y los clientes se quedan', 'Subís de a poco'], ['Hay más charlas, pero cerrás menos', 'Frenás y mirás a quién le llega'], ['Cerrás bien, pero contestás tarde', 'Frenás hasta sumar a alguien'], ['Entran más y renuevan menos', 'Frenás y arreglás el servicio']] } },
      { traba: [['El anuncio que andaba dejó de andar', 'Cambiá los primeros tres segundos y dejá el resto igual.'], ['No sabés qué probar', 'Cada mes, pasá a anuncio los dos reels que más DMs te trajeron.']] },
    ],
    [ // Capacidad y rentabilidad
      { sub: 'Un mes de ejemplo' },
      { tabla: { filas: [['10 programas de 600.000', '6.000.000'], ['Anuncios', '− 1.200.000'], ['Equipo', '− 1.500.000'], ['Herramientas', '− 300.000'], ['Te queda', '3.000.000 de pesos']] } },
      { p: 'En este mes, traer a cada cliente costó 120.000 pesos de anuncios. Si al mes siguiente cuesta 200.000, lo ves enseguida y sabés qué revisar.' },
      { traba: [['No sabés cuántos podés atender', 'Mirá con cuántos clientes empezaste a contestar tarde. Tu número está un poco antes de ese.'], ['Facturás más y te queda lo mismo', 'Revisá primero anuncios y equipo, que es donde más se va.']] },
    ],
    [ // Backend / LTV
      { sub: 'Lo que cambia con una renovación' },
      { tabla: { cab: ['', 'Se va', 'Sigue 6 meses más'], filas: [['Primer programa', '600.000', '600.000'], ['Segundo programa', '0', '600.000'], ['Te deja', '600.000', '1.200.000']] } },
      { p: 'Si sigue uno de cada dos, tu LTV promedio es de 900.000 pesos. Es la mitad más, con la misma cantidad de clientes nuevos.' },
      { traba: [['No tenés un segundo programa', 'Preguntale a los que terminaron qué les gustaría lograr ahora. Armalo con lo que más se repita.'], ['Lo ofrecés y no lo toman', 'Ofrecelo antes de que termine, cuando están viendo el resultado, y mostrales qué sigue.']] },
    ],
  ],
};

// ===== Reels e historias: modelos para copiar =====
window.PRACTICA_REELS = [
  { kicker: 'TOFU · Un reel escrito entero', titulo: 'Para que te conozcan', color: 'azul', filas: [['0 a 3 segundos', '“Entrenás hace seis meses y te ves igual.”'], ['El medio', '“Fijate esto: ¿cuánto peso usabas en la sentadilla cuando arrancaste, y cuánto usás hoy? Si es el mismo, tu cuerpo ya se acostumbró.”'], ['Qué hacer', '“Anotá cada entrenamiento, y cuando te salga cómodo subí un poco.”'], ['El cierre', '“Comentá PESO y te mando la planilla.”']],
    p: 'Le sirve a mucha gente que entrena, y solo te escribe el que se reconoció.' },
  { kicker: 'MOFU · Un reel escrito entero', titulo: 'Para que confíen', color: 'amarillo', filas: [['0 a 3 segundos', '“No tengo tiempo para entrenar, me lo dicen todas las semanas.”'], ['El medio', '“Yo les pregunto cuántos días pueden de verdad, no cuántos les gustaría. Casi siempre son dos o tres.”'], ['Cómo lo trabajás', '“Con eso armo el plan, sobre la semana que tienen y no al revés.”'], ['El cierre', '“Comentá SEMANA y te muestro cómo acomodarlo en la tuya.”']],
    p: 'Arranca con una frase que escuchás siempre, y de paso muestra cómo trabajás.' },
];
// Uno por secuencia de EMBUDO.secuencias, en el mismo orden
window.PRACTICA_HISTORIAS = [
  { titulo: 'Copiá esta secuencia', filas: [['1. Pregunta', '“¿Cómo te fue este mes con [lo que quiere tu cliente]?” y tres respuestas para tocar.'], ['2. Problema', '“La mayoría lo deja porque [lo que siempre pasa].”'], ['3. Prueba', '“A mis asesorados les pasaba lo mismo”, con sus resultados.'], ['4. Invitación', '“Si querés lo mismo para vos, mirá la que sigue.”'], ['5. Pedido', '“Armé [tu recurso]. Respondé [PALABRA] y te lo mando.”']], p: 'Al que votó en la primera también le podés escribir, aunque no haya respondido la última.' },
  { titulo: 'Copiá esta secuencia', filas: [['1. La frase', '“[La excusa que más escuchás]”, entre comillas, arriba de un video tuyo.'], ['2. La prueba', '“Los [tu cliente] que entreno hacen [lo que hacen], porque [cómo lo resolvés].”'], ['3. El recurso', '“Por eso armé esto. Respondeme [PALABRA] y te lo envío.”']], p: 'Otras frases para arrancar: “como bien y no bajo”, “arranco y dejo”, “ya estoy grande para esto”.' },
  { titulo: 'Copiá esta secuencia', filas: [['1. Intriga', 'Una foto tuya y una frase corta, sin explicar nada.'], ['2. Contexto', '“Hace unos días arrancamos con [lo nuevo], y mis [clientes] ya lo están haciendo.”'], ['3. El recurso', '“Por 24 horas lo comparto. Respondé [PALABRA] y es tuyo.”']], p: 'Si decís 24 horas, que sean 24 horas. La próxima vez te van a creer.' },
];
