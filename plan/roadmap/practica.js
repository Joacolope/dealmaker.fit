// Lo que hace entender el plan: una idea para ver distinto cada problema, ejemplos, cuentas y qué hacer si se traba. Para cambiar texto se toca solo este archivo.
// Regla: nada para copiar y pegar (ni guiones, ni plantillas con corchetes). Cada ejemplo explica por qué funciona.
// Los ejemplos son modelos para mostrar cómo se hace, no casos reales. Las cuentas salen siempre de 100.000 pesos por mes x 6 meses = 600.000.
// Bloques propios: {idea:[párrafos]}, {ejemplo: rótulo, filas:[[qué, texto]]}, {compara:[[rótulo, [líneas]], [rótulo, [líneas]]]}, {tabla:{cab:[], filas:[[]]}},
// {agenda:[[cuándo, qué]]}, {traba:[[si pasa esto, hacé esto]]}. Los demás, en etapas.js.

// ===== Cuello de botella: una función por freno. r = respuestas (cuello.js), n = etapa. Devuelve las láminas que siguen al diagnóstico =====
// { idea:{titulo,p}, como:{titulo,pasos,cierre} (si cuello.js no lo trae), cuenta:{titulo,bloques}, ejemplo:{titulo,bloques}, semana:{titulo,p,dias}, mide:{anota,si} }
window.PRACTICA_FRENO = {
  consultas: function (r) {
    var nutri = r.profesion === 'nutricionista', seguido = r.contenido === 'semanal' || r.contenido === 'diario';
    return {
      idea: { titulo: 'Pensá en la última persona a la que le escribiste', p: ['Esta semana viste cientos de videos y no le escribiste a casi nadie. Si a alguno le escribiste, fue porque contó algo que te estaba pasando a vos.',
        'A tu cliente le pasa igual. Puede mirarte durante meses, darte me gusta y guardarte, y escribirte recién el día que contás lo que le pasó a él esa mañana.',
        'El que no te escribe capaz ya te conoce y le caés bien. Todavía no sintió que le hablabas a él.'] },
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
        { p: 'Lo que sabés es lo mismo en las dos. La primera la lee y piensa “qué bueno”. La segunda la lee y piensa en lo que hizo ayer.' },
        { p: 'El que se acordó de algo suyo es el que escribe. Por eso lo que más te conviene contar es lo que tus clientes te cuentan a vos.' }] },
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
      idea: { titulo: 'El número es lo único que tiene para comparar', p: ['Si vas a comprar un auto y lo único que te dicen es cuánto sale, lo único que podés hacer es buscar otro más barato.',
        'El que te escribe está en la misma. Pregunta el precio porque es lo único que sabe preguntar, todavía no sabe en qué se diferencia uno de otro.',
        'Cuando primero hablan de lo que le pasa, al escuchar el número lo compara con otra cosa: con seguir un año más igual.'] },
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
        { p: 'En la primera, ella preguntó y vos contestaste. Ya no queda nada de qué hablar.' },
        { p: 'En la segunda se pone a contar lo suyo, y mientras lo cuenta se acuerda de por qué te escribió.' }] },
      semana: { titulo: 'Tu primera semana', dias: [['Día 1', 'Abrí tus últimas 10 charlas que se cortaron y anotá cuál fue tu último mensaje.'], ['Día 2', 'Fijate en cuántas de esas charlas supiste qué le pasaba a la persona antes de decirle el precio.'], ['Día 3', 'Retomá cinco de esas charlas preguntando si lo pudo resolver.'], ['Día 4', 'Subí una historia con la duda que más te repiten, contestada por vos.'], ['Día 5', 'Contá cuántas charlas siguieron después del precio.']] },
      mide: { anota: 'De cada 10 personas a las que les decís el precio, cuántas te siguen hablando.', si: [
        ['Se cortan antes del precio', 'Capaz estás contestando tarde, o mandás mensajes muy largos. Una pregunta por mensaje alcanza.'],
        ['Se cortan en el precio', 'Todavía no entendió qué le vas a resolver. Quedate un rato más en lo que quiere lograr.'],
        ['Llegan a la llamada y no compran', 'Anotá la frase con la que te dicen que no. Si se repite tres veces, hacé una historia contestándola.']] },
    };
  },
  horas: function (r) {
    var salud = r.profesion === 'nutricionista' || r.profesion === 'kinesiologo', turno = salud ? 'Otra consulta' : 'Otro turno';
    return {
      idea: { titulo: 'Acordate del mes que más ganaste', p: ['Casi seguro fue también el mes que terminaste más cansado. Mientras cobrás por hora, las dos cosas suben juntas.',
        'Ahora mirá lo que compra tu cliente. Él quiere llegar a un lugar, que no le duela más la espalda, o verse distinto en las fotos del verano.',
        'Si llegó, le da lo mismo si te llevó diez horas o cuarenta. El único que está contando las horas sos vos.'] },
      cuenta: { titulo: 'Un turno más contra un programa más', bloques: [
        { p: 'Mirá qué pasa cuando sumás un cliente de cada forma:' },
        { tabla: { cab: ['', turno, 'Un programa'], filas: [['Cuándo cobrás', 'Cada vez que vas', 'Al empezar'], ['Qué te ocupa', 'Un horario fijo', 'El plan y el seguimiento, cuando vos quieras'], ['Si te vas una semana', 'No lo cobrás', 'Ya está cobrado'], ['Cuánto entra', 'Lo que vale esa hora', '600.000 pesos']] } },
        { p: 'Con tres programas vendidos son 1.800.000 pesos, y tu agenda tiene los mismos turnos que antes.' }] },
      ejemplo: { titulo: 'Qué siente el que recibe tu mensaje', bloques: [
        { compara: [['No se entiende qué es', ['“Che, ahora también hago planes online, si te interesa avisame.”']],
          ['Se entiende y dan ganas', ['“Hola Caro, arranco con un programa online de 12 semanas, con plan y seguimiento por WhatsApp.', 'Pensé en vos porque me habías contado que con los horarios no llegabas nunca.', '¿Querés que te cuente cómo sería?”']]] },
        { p: 'Con el primero siente que se lo mandaste a todos, y no contesta porque nadie se va a dar cuenta.' },
        { p: 'Con el segundo ve que te acordaste de algo que te contó hace meses. Eso mismo es lo que va a comprar, alguien que esté atento a lo que le pasa.' }] },
      semana: { titulo: 'Tu primera semana', p: 'Está pensada para hacerla entre turno y turno, media hora por día.', dias: [['Día 1', 'Hacé una lista de 20 personas que ya te conocen: ' + (salud ? 'pacientes de ahora, de antes' : 'alumnos de ahora, de antes') + ' y gente que alguna vez te preguntó.'], ['Día 2', 'Escribí tu programa en cinco renglones: problema, resultado, cuánto dura, cómo se trabaja y cuánto sale.'], ['Día 3', 'Escribile a las primeras cinco, y antes de cada una acordate de qué te había contado.'], ['Día 4', 'Subí una historia contando qué estás armando y para quién, y pedí una palabra.'], ['Día 5', 'Escribile a otras cinco, y anotá qué te contestó cada una.']] },
      mide: { anota: 'Cuánto de lo que entró este mes no dependió de un turno.', si: [
        ['No te contestan el mensaje', 'Está muy general. Nombrá algo que esa persona te haya contado.'],
        ['Les interesa, pero no arrancan', 'Decile qué día empiezan y qué va a pasar la primera semana.'],
        ['Ya entraron dos o tres', 'Elegí el turno que menos te deja, y cuando se libere no lo vuelvas a llenar.']] },
    };
  },
  'pasar-online': function (r) {
    var nutri = r.profesion === 'nutricionista', tiene = r.asesorados && r.asesorados !== 'ninguno';
    return {
      idea: tiene ? { titulo: 'Lo más difícil ya te pasó una vez', p: ['Alguien a quien no ves en persona te paga todos los meses. Hay gente con años de profesión que todavía cree que eso no es posible.',
        'Y te eligió por algo. Te vio en algún lado, leyó algo tuyo o alguien le contó, y un día se decidió a escribirte.',
        'Ese recorrido existe aunque no lo hayas armado a propósito. Cuando descubrís cuál fue, lo podés repetir.'] }
        : { titulo: 'Ya trabajás online y capaz no te diste cuenta', p: [r.modalidad === 'sin-clientes'
          ? 'Acordate del amigo o del familiar que te pidió ayuda por WhatsApp. Le armaste ' + (nutri ? 'un plan' : 'una rutina') + ', le contestaste las dudas y le preguntaste cómo iba.'
          : 'Pensá en todo lo que hacés cuando no lo tenés enfrente. Mandás ' + (nutri ? 'un plan' : 'una rutina') + ', contestás una duda por WhatsApp, ' + (nutri ? 'te pasan la foto de un plato' : 'te pasan un video') + ' y lo corregís.',
          'Eso ya es acompañar a alguien a distancia, solo que lo estás regalando.',
          'Un programa online es eso mismo, ordenado, con un principio, un final y un precio.'] },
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
      ejemplo: { titulo: 'Qué entiende el que te lee', bloques: [
        { compara: [['No se entiende para quién es', ['“Hago planes online personalizados, cualquier cosa escribime.”']],
          ['Se entiende en diez segundos', nutri
            ? ['“Trabajo con personas que comen bien toda la semana y se desordenan el finde.', 'Son 12 semanas, con un plan armado sobre lo que ya comés, y seguimiento por WhatsApp.', 'Arrancamos con una charla para ver tu caso.”']
            : ['“Trabajo con mujeres de más de 35 que entrenan hace meses y se ven igual.', 'Son 12 semanas, con la rutina en el celular y seguimiento por WhatsApp.', 'Arrancamos con una charla para ver tu caso.”']]] },
        { p: 'El primero le deja todo el trabajo al otro: tiene que adivinar si es para él, cuánto dura y qué va a pasar. Ante la duda, sigue de largo.' },
        { p: 'Con el segundo, la persona que está en esa sabe en diez segundos que es para ella.' }] },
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
      idea: { titulo: 'Tu cliente ya te paga 600.000', p: ['Si se queda seis meses pagando 100.000, al final te dio 600.000 pesos. Ya estás vendiendo un programa de ese precio, solo que en seis ventas distintas.',
        'Y cada vez que le toca pagar, se vuelve a preguntar si sigue. El mes que se desmotivó, que es cuando más te necesita, es justo el mes que más fácil le queda irse.',
        'Cuando arranca sabiendo que son seis meses, un mes malo ya estaba previsto. Sigue, y le termina yendo mejor.'] },
      cuenta: { titulo: 'El mismo cliente, cobrado de dos formas', bloques: [
        { tabla: { cab: ['', 'Mes a mes', 'Programa de 6 meses'], filas: [['Entra al empezar', '100.000', '600.000'], ['Para juntar 600.000 este mes', '6 clientes nuevos', '1 cliente nuevo'], ['Cuándo decide si sigue', 'Todos los meses', 'Al terminar'], ['En 6 meses', '600.000, si se queda', '600.000']] } },
        { p: 'El trabajo que hacés es el mismo. Cambia cuándo entra la plata, y que el cliente se compromete desde el primer día.' }] },
      ejemplo: { titulo: 'Qué escucha cuando decís el precio', bloques: [
        { compara: [['Mes a mes', ['“Son 100.000 por mes, incluye el plan y el seguimiento.”']],
          ['Como programa', ['“Son 6 meses. El primero ordenamos tu base, del segundo al quinto vamos subiendo, y el último lo usamos para que puedas seguir sin mí.', 'El programa completo sale 600.000 pesos.”']]] },
        { p: 'En el primero escucha una cuota, y la pone al lado de la del gimnasio.' },
        { p: 'En el segundo escucha un recorrido, y se ve a sí mismo en el último mes. El número llega cuando ya sabe qué está pagando.' }] },
      semana: { titulo: 'Tu primera semana', dias: [['Día 1', 'Sacá la cuenta: cuántos meses se queda en promedio un cliente, por lo que cobrás por mes.'], ['Día 2', 'Dividí esos meses en tres partes y escribí qué se logra en cada una.'], ['Día 3', 'Practicá decir el precio en voz alta, grabado en un audio, hasta que te salga sin pedir perdón.'], ['Día 4', 'Ofrecéselo al próximo que te pregunte. A los que ya tenés, todavía no les toques nada.'], ['Día 5', 'Anotá qué te contestó, palabra por palabra.']] },
      mide: { anota: 'Cuánta plata entra, en promedio, el día que arranca un cliente nuevo.', si: [
        ['Te dicen que es mucha plata junta', 'Dividilo en dos o tres pagos. El compromiso sigue siendo por el programa completo.'],
        ['Te preguntan por qué no es por mes', 'Contales qué se logra en cada parte, y por qué en un mes no alcanza.'],
        ['Nadie puede pagarlo', 'Mirá a quién le está hablando tu contenido. Si atraés a los que buscan lo más barato, el precio siempre va a ser tema.']] },
    };
  },
  solo: function (r, n) {
    return {
      idea: { titulo: 'Fijate qué pasa cada vez que te preguntan algo', p: ['Alguien que te da una mano te pregunta cómo se hace una cosa. Le contestás en diez segundos y seguís con lo tuyo.',
        'Mañana te lo pregunta de nuevo, y pasado también. Parece que le falta iniciativa, pero la respuesta está guardada en un solo lugar, y es tu cabeza.',
        'El día que la escribís, esa pregunta no vuelve más. Lo que te ata al negocio son cien respuestas chiquitas como esa.'] },
      cuenta: { titulo: 'Qué podés soltar y qué todavía no', bloques: [
        { p: 'Así suele quedar la lista de alguien que hace todo solo:' },
        { tabla: { cab: ['Lo que hacés', '¿Lo puede hacer otro?'], filas: [['Contestar los primeros mensajes', 'Sí, con tus preguntas escritas'], ['Recordar pagos y turnos', 'Sí, hasta una herramienta'], ['Mirar cómo viene cada cliente', 'Sí, con una lista de qué mirar'], ['Armar los planes', 'En parte, sobre tus plantillas'], ['Vender en la llamada', n >= 4 ? 'Sí, pero es lo último que se suelta' : 'Todavía no, seguí vos']] } },
        { p: 'Hacé la tuya y poné al lado cuántas horas por semana te lleva cada cosa. Lo que más horas te come y ya tiene un “sí”, es lo primero que soltás.' }] },
      ejemplo: { titulo: 'Cómo se ve una tarea bien escrita', bloques: [
        { compara: [['En tu cabeza', ['“Fijate cómo viene Martín y escribile algo.”']],
          ['Escrita', ['Todos los lunes, antes de las 12:', '1. Abrí la planilla de Martín.', '2. Fijate cuántos días cumplió.', '3. Si fueron menos de tres, mandale el mensaje A.', '4. Si fueron tres o más, mandale el B.', '5. Si dice que le duele algo, avisame.']]] },
        { p: 'La primera solo la entendés vos, porque sabés qué mirar y cuándo preocuparte. Eso que das por obvio es lo que al otro le falta.' }] },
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
      { ejemplo: 'Dos ejemplos', filas: [['Entrenador', '“Ayudo a mujeres de más de 35 que entrenan hace meses y se ven igual a ganar fuerza y notar el cambio.”'], ['Nutricionista', '“Ayudo a personas que trabajan en oficina y cenan cualquier cosa a ordenarse sin pesar la comida.”']] },
      { traba: [['No sabés cuál elegir', 'Mirá a la gente que ya ayudaste, y elegí al que mejor le fue y más te gustó ayudar.'], ['Te da miedo dejar gente afuera', 'Los demás te van a escribir igual, y los podés tomar. El nicho es para que tu contenido le hable a alguien.']] },
    ],
    [ // Oferta
      { ejemplo: 'Una oferta escrita', filas: [['Problema', 'Entrena hace meses y se ve igual.'], ['Resultado', 'Ganar fuerza y notarlo en la ropa.'], ['Cuánto dura', '12 semanas.'], ['Cómo se trabaja', 'La rutina en el celular, y una revisión por semana por WhatsApp.'], ['Cuánto sale', 'Si hoy cobrás 100.000 por mes, tres meses son 300.000 pesos.']] },
      { traba: [['No sabés qué precio poner', 'Arrancá por la cuenta: lo que cobrás por mes, por los meses que dura.'], ['Sentís que das poco', 'Anotá todo lo que hacés por un cliente en una semana. Seguro hay cosas que nunca le contaste.']] },
    ],
    [ // Perfil de Instagram
      window.PERFIL_TRABA,
    ],
    [ // Contenido
      { sub: 'Una semana de ejemplo' },
      { agenda: [['Lun', 'Dolor: “Entrenás hace seis meses y te ves igual.”'], ['Mar', 'Error: “Si cambiás la rutina cada semana, nunca sabés si funcionó.”'], ['Mié', 'Situación: “Son las nueve de la noche y todavía no entrenaste.”'], ['Jue', 'Situación: “Tenés 40 minutos y dos mancuernas.”'], ['Vie', 'Dolor: “Arrancás el lunes y el jueves ya dejaste.”'], ['Sáb', 'Error: “Hacés una hora de cinta y te salteás las pesas.”'], ['Dom', 'Dolor: “Te duele la espalda cada vez que levantás algo del piso.”']] },
      { traba: [['Siete te parece mucho', 'Empezá con tres y sostenelos. Lo que más suma es no cortar.'], ['Te da vergüenza grabarte', 'Empezá con carruseles, o con tu voz arriba de un video entrenando. Después pasás a hablarle a la cámara.'], ['No se te ocurre nada', 'Abrí tus DMs y copiá la última pregunta que te hicieron. Ahí tenés la pieza.']] },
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
    [ // Nicho y perfil
      { traba: [['Tus clientes son todos distintos', 'Elegí a los tres que te gustaría tener repetidos. Casi siempre algo comparten, la edad, el trabajo o lo que les pasaba.'], ['Te da miedo cambiar el perfil', 'Los que ya te siguen se quedan. Lo nuevo lo lee el que llega hoy.']] },
    ],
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
      { ejemplo: 'Qué te está diciendo cada uno', filas: [['El que comentó', 'Que eso le pasa, o le pasó hace poco.'], ['El que votó una encuesta', 'Que hoy está pensando en ese tema.'], ['El que pidió la guía', 'Que lo quiere resolver, y que ya probó solo.']] },
      { p: 'Si tu mensaje arranca por ahí, por lo que esa persona hizo, lo siente como una charla. Si arranca por tu programa, lo siente como un aviso.' },
      { traba: [['Te propusiste 50 y mandaste 5', 'Bajá a un número que puedas cumplir todos los días, y subilo cuando te salga solo.'], ['No tenés a quién escribirle', 'Subí una encuesta hoy en historias. Todos los que voten ya son gente para escribirle mañana.']] },
    ],
    [ // Setting
      { ejemplo: 'Qué pasa con cada pregunta', filas: [['Qué quiere lograr', 'Te lo dice con sus palabras, y son las que después vas a usar vos.'], ['Desde cuándo lo intenta', 'Cuando cuenta los años en voz alta, se da cuenta del tiempo que pasó.'], ['Qué probó', 'Entendés por qué desconfía.'], ['Qué lo frenó', 'Ahí suele aparecer el problema de verdad.'], ['Si lo quiere resolver ahora', 'Se contesta a sí mismo.']] },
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
      { p: 'El testimonio pedíselo el día que te cuenta algo que logró. Ese día te lo dice con ganas, un mes después te contesta por compromiso.' },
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
      { p: 'Hablalo dos semanas antes de que termine, cuando está viendo el cambio. Si esperás al último día, ya se despidió en su cabeza.' },
      { traba: [['Se van sin avisar', 'Preguntales a mitad del programa cómo se sienten. Cuando avisan, ya lo decidieron hace rato.'], ['No sabés qué ofrecerles', 'Preguntale a los últimos cinco que terminaron qué les gustaría lograr ahora.']] },
    ],
    [ // Delivery
      { ejemplo: 'El servicio, en una hoja', filas: [['Cuando paga', 'Mensaje de bienvenida y formulario, en el mismo día.'], ['Primeras 48 horas', 'Recibe su plan y un video corto de cómo usarlo.'], ['Todos los lunes', 'Revisión por WhatsApp: qué pudo cumplir, qué le costó y qué cambian.'], ['Cada 30 días', 'Comparan con el mes anterior.'], ['Semana 10 de 12', 'Hablan de qué sigue.']] },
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

// ===== La idea que abre cada paso de "Qué trabajar", en el mismo orden =====
window.PRACTICA_IDEA = {
  tecnico: [
    'Te duele la rodilla cuando corrés y ves dos carteles. Uno dice “kinesiología” y el otro “dolor de rodilla en corredores”. Capaz los dos saben lo mismo, pero ya elegiste a cuál entrar.',
    'Nadie se despierta con ganas de comprar doce clases. Quiere volver a ponerse esa ropa, o levantar a su hijo sin que le duela la espalda. Las clases son el camino, y el que paga está pensando en la llegada.',
    window.PERFIL_IDEA,
    'Tu cliente ya sabe que tendría que entrenar y comer mejor. Lo que no entiende es por qué arranca y deja. El día que se lo explicás, siente que lo conocés.',
    'El que te comenta levantó la mano, entre cientos que pasaron de largo. Si le contestás con un emoji, la baja y sigue con su día.',
    'Antes del primer cliente adivinás qué quiere la gente. Después de diez ya lo escuchaste diez veces, y casi siempre es algo que no se te había ocurrido.',
  ],
  crecimiento: [
    'Si cada mes te escribe gente distinta, con problemas distintos, tu contenido les está hablando a varios a la vez, y cada uno escucha solo un pedacito.',
    'Cuando un mes no vendés, casi siempre se cortó semanas antes, cuando dejaste de publicar o de contestar. Lo que pasa es que recién ahora lo notás.',
    'Poner me gusta no le cuesta nada. Para escribirte tiene que admitir que algo le pasa, y eso lo hace cuando siente que ya lo entendiste.',
    'En el gimnasio, si alguien te mira dos veces mientras hace un ejercicio, te acercás y le hablás. En Instagram esa persona votó tu encuesta, y la dejaste ahí parada.',
    'Si un médico te receta algo sin preguntarte nada, salís dudando. Si te hace cinco preguntas, sentís que ya te empezó a ayudar. Con tus preguntas pasa lo mismo.',
    'A tu cliente lo convence lo que dice él. Cuando cuenta en voz alta hace cuánto está igual, se escucha, y ahí decide. Por eso el que menos habla en la llamada suele vender más.',
    'Cuando un asesorado te dice “como bien y no bajo”, le pedís que anote lo que come. Cuando vos decís “este mes estuvo flojo”, te creés sin anotar nada.',
    'El día que un cliente te avisa que se va, ya se había ido. Fue tres semanas antes, cuando dejó de cumplir, le dio vergüenza contártelo y nadie le preguntó.',
  ],
  emprendedor: [
    'A un asesorado no le prometés diez kilos menos, le armás la semana que lo lleva hasta ahí. Con las ventas es igual: lo que manejás son las charlas de cada semana, y el mes sale de esa cuenta.',
    'El que termina ya te conoce, confía en vos y acaba de ver que funciona. Es a quien más fácil le podés vender, y muchas veces es el único al que no le ofrecés nada.',
    'Tu cliente no tiene cómo saber si tu plan está bien hecho. Lo que sí nota es si le contestaste, si te acordaste de lo que te contó y si sabe qué le toca mañana.',
    'Un anuncio es como poner un cartel en la ruta. Si los que entran al local se van sin comprar, con el cartel vas a ver irse a más gente, y encima lo estás pagando.',
    'Cuando decís “nadie lo hace como yo”, acordate de si alguna vez le mostraste a alguien cómo lo hacés. Casi siempre eso es lo que falta.',
  ],
  empresario: [
    'A un asesorado nunca le dirías “entrená bien” y nada más, le das la rutina escrita. A tu equipo capaz le venís diciendo “hacelo bien”.',
    'Si alguien lo hace un poco peor que vos, sentís que perdés. Pero acordate de cómo lo venís haciendo vos: apurado, entre dos llamadas y a las once de la noche.',
    'Subir la inversión es como subirle el peso a alguien en la sentadilla. Si la técnica está bien, progresa. Si está mal, se lastima más rápido.',
    'Imaginate dos entrenadores que facturan 6.000.000 de pesos. A uno le quedan tres y al otro le queda uno. Desde afuera se ven iguales, y el segundo trabaja el doble para llegar a lo mismo.',
    'Para sumar un cliente nuevo, un desconocido tiene que empezar a confiar en vos. El que ya entrena con vos esa parte la pasó hace rato.',
  ],
};

// ===== Reels: qué le pasa por la cabeza al que los mira (las historias están en EMBUDO.secuencias, etapas.js) =====
window.PRACTICA_REELS = [
  { kicker: 'TOFU · Un reel por dentro', titulo: 'Qué piensa el que recién te ve', color: 'azul', filas: [['Frena', '“Entrenás hace seis meses y te ves igual.” Es lo que pensó ayer frente al espejo.'], ['Se queda', 'Le preguntás cuánto peso usaba cuando arrancó y cuánto usa hoy. Hace la cuenta en su cabeza, y es el mismo.'], ['Entiende', 'Venía pensando que le faltaban ganas, y era que su cuerpo ya se había acostumbrado.'], ['Te escribe', 'En treinta segundos le explicaste algo que en seis meses no le había dicho nadie.']],
    p: 'Nunca le dijiste que sos bueno. Llegó solo a esa conclusión, y por eso se la cree.' },
  { kicker: 'MOFU · Un reel por dentro', titulo: 'Qué piensa el que ya te sigue', color: 'amarillo', filas: [['Frena', '“No tengo tiempo para entrenar.” Se lo dijo a alguien esta misma semana.'], ['Se queda', 'Contás que a tus alumnos les preguntás cuántos días pueden de verdad, y que armás el plan con eso.'], ['Entiende', 'Venía esperando a tener cinco días libres, y podía arrancar con los dos que ya tiene.'], ['Te escribe', 'Vio cómo pensás, y ya se imaginó cómo sería trabajar con vos.']],
    p: 'Le mostraste cómo trabajás sin hablar de tu programa.' },
];

// ===== Cómo hacer buen contenido: las láminas que van adentro de "Tu contenido" (roadmap.js las ubica por grupo) =====
// n = etapa, nutri = true si es nutricionista. Cada lámina: { id, k: rótulo, t: título, b: bloques, c: color }
window.CONTENIDO = function (n, nutri) {
  // Un video completo, parte por parte. En las etapas 1 y 2 va con los reels; desde la 3, con los anuncios. Los números y los casos los pone cada uno
  var rotulo = n >= 3 ? 'Anuncios · Un video por dentro' : 'Reels · Un video por dentro', VIDEO = [
    { id: 'video-1', k: rotulo, t: 'Un video entero, parte por parte', c: 'amarillo', b: [
      { ejemplo: 'Primera mitad, que se quede', filas: [
        ['1. Lo frena', nutri ? '“Si no tenés tiempo para cocinar, tenés una ventaja sobre casi todos los que hacen dieta.” Esperaba un reto y le dicen que tiene una ventaja. Necesita saber cuál.' : '“Si no tenés tiempo para ir al gimnasio, tenés una ventaja sobre casi todos los que van todos los días.” Esperaba un reto y le dicen que tiene una ventaja. Necesita saber cuál.'],
        ['2. Lo nombra', nutri ? '“¿Trabajás en una oficina y querés un cambio como este, sin vivir a ensalada?” Ve la foto de alguien como él, y piensa “soy yo”.' : '“¿Trabajás en una oficina y querés un cambio como este, sin vivir en el gimnasio?” Ve la foto de alguien como él, y piensa “soy yo”.'],
        ['3. Le cambia la idea', nutri ? '“No hace falta cocinar todos los días, con una hora el domingo bien pensada alcanza.” Venía sintiéndose culpable por no llegar, y afloja.' : '“No hacen falta dos horas, con 45 minutos tres veces por semana, bien armados, alcanza.” Venía sintiéndose culpable por no llegar, y afloja.'],
        ['4. Por qué vos', 'Contás hace cuánto trabajás en esto y a cuántos como él ayudaste. Ya quería creerte, y ahora tiene con qué.'],
        ['5. Primer pedido', '“Si hasta acá te sirvió, seguime.” Le cuesta poco, y ya se llevó algo.']] }] },
    { id: 'video-2', k: rotulo, t: 'La segunda mitad, que te escriba', c: 'amarillo', b: [
      { ejemplo: 'Qué le pasa al que siguió mirando', filas: [
        ['6. Más pruebas', 'Capturas de otros clientes con su mismo trabajo. Uno solo podía ser suerte.'],
        ['7. Qué es', nutri ? 'Le contás que hay un plan con pasos, sin dietas mágicas. Ya probó una de internet, y quiere ver qué tiene esto de distinto.' : 'Le contás que hay un plan con pasos, sin rutinas de internet. Ya probó una, y quiere ver qué tiene esto de distinto.'],
        ['8. Una persona', 'Un cliente con nombre, cómo estaba y qué puede hacer hoy. Se pone en su lugar.'],
        ['9. Le saca el miedo', '“Y no tenés que pesar la comida.” Estaba esperando la parte difícil, y no vino.'],
        ['10. Segundo pedido', '“Comentá PDF y te mando lo que les doy a mis clientes cuando arrancan.” Quiere lo mismo que usaron los que acaba de ver.']] },
      { p: 'Los casos y los números, tuyos y de verdad. Con uno bien contado ya podés empezar.' }] }];
  var C = {
    // --- Reels: de la idea al video ---
    reels: [
      { id: 'victoria', k: 'Reels · Qué resolver', t: 'Un problema chico por video', c: 'amarillo', b: [
        { idea: ['Imaginate que alguien te frena en el pasillo y te pide que le expliques, en un minuto y medio, cómo bajar veinte kilos. Le vas a decir que coma menos, que sume proteína y que sea constante. Todo cierto, y ya lo escuchó mil veces.',
          'Ahora te pregunta qué hacer con las ganas de algo dulce después de almorzar. Eso sí se lo resolvés ahí parado, y mañana se acuerda de vos.'] },
        { compara: nutri
          ? [['Demasiado grande', ['“Cómo bajar 20 kilos.”', '“5 claves para comer sano.”']], ['Se resuelve en un video', ['“Qué cenar cuando llegás a las diez y no querés cocinar.”', '“Qué pedir en un cumpleaños para no arrancar de cero el lunes.”']]]
          : [['Demasiado grande', ['“Cómo cambiar tu cuerpo.”', '“5 claves para entrenar mejor.”']], ['Se resuelve en un video', ['“Qué hacer el día que tenés solo 20 minutos.”', '“Qué hacer si la máquina que te toca está ocupada.”']]] },
        { p: 'Si le resolviste algo chico hoy mismo, te cree que podés con lo grande.' },
        { medida: 'Podés decir en una frase qué va a poder hacer hoy el que mire tu video.' }] },
      { id: 'mirar', k: 'Reels · De dónde salen las ideas', t: 'A quién mira tu cliente cuando no te mira a vos', c: 'azul', b: [
        { p: 'Nadie sabe de antemano si un video va a funcionar. Lo que sí podés hacer es arrancar por temas que a tu cliente ya lo frenaron. Para eso hay que mirar otras cuentas, y son de dos tipos:' },
        { dimensiones: [['Los que venden lo mismo que vos', nutri ? 'Otros nutricionistas. Muchos tienen clientes, y sus videos no los ve casi nadie.' : 'Otros entrenadores. Muchos tienen clientes, y sus videos no los ve casi nadie.'],
          ['Los que se ganan la atención de tu cliente', 'Capaz venden otra cosa, o no venden nada, pero tu cliente los mira todas las noches.']] },
        { p: nutri ? 'Si trabajás con gente de oficina, seguro miran cuentas de viandas, de organización y de recetas rápidas. De ahí salen mejores ideas que de otro nutricionista que habla para sus colegas.'
          : 'Si trabajás con madres que no tienen tiempo, seguro miran cuentas de crianza, de organización y de humor sobre la casa. De ahí salen mejores ideas que de otro entrenador que habla para sus colegas.' },
        { p: 'Si encontrás a alguien que es las dos cosas, vende lo mismo y lo miran mucho, empezá por esa cuenta.' }] },
      { id: 'buscar', k: 'Reels · De dónde salen las ideas', t: 'Dónde encontrar esas cuentas', c: 'azul', b: [
        { dimensiones: [['Las que ya conocés', 'Anotá las que te aparecen siempre, y preguntale a tus clientes a quién siguen.'],
          ['El buscador de Instagram', nutri ? 'Desde el celular, escribí lo que buscaría tu cliente, como “cenas rápidas” o “hinchazón”.' : 'Desde el celular, escribí lo que buscaría tu cliente, como “rutina en casa” o “dolor de espalda”.'],
          ['Los casos de otros mentores', 'En sus destacadas y en sus páginas muestran a sus clientes. Ahí hay gente de tu mismo rubro que está publicando bien.'],
          ['Una cuenta aparte', 'Creá una solo para mirar tu nicho. Seguí de 10 a 15 cuentas y no mires otra cosa ahí, así Instagram te trae ideas todos los días.']], compacta: true },
        { traba: [['Estuviste dos horas y no encontraste nada', 'Es normal, la primera vez lleva tiempo. Si en diez minutos ya tenés la lista, seguramente te conformaste con ideas del montón.']] },
        { medida: 'Una lista de 10 a 15 cuentas, con sus mejores videos anotados.' }] },
      { id: 'triple', k: 'Reels · De dónde salen las ideas', t: 'Cómo saber si la idea es buena', c: 'azul', b: [
        { p: 'Que a vos te guste un video no dice nada. Buscá los que hicieron por lo menos tres veces más vistas de las que esa cuenta hace siempre. Mirá estas dos:' },
        { tabla: { cab: ['', 'Cuenta grande', 'Cuenta chica'], filas: [['Seguidores', '200.000', '3.000'], ['Lo que hace siempre', '100.000 vistas', '1.000 vistas'], ['Este video', '120.000 vistas', '30.000 vistas'], ['Cuánto más', 'Casi lo mismo', '30 veces más']] } },
        { p: 'El de la grande tiene más vistas, pero a esa persona ya la iban a mirar igual. En la chica nadie la conocía, así que lo que frenó a la gente fue la idea. Esa es la que te sirve.' },
        { p: 'Mirá también cuentas en inglés. Las ideas en español ya las vieron muchos, las otras todavía no llegaron.' },
        { p: 'Y buscá siempre adentro de tu nicho. Un viral de otro tema te trae seguidores que nunca te van a comprar.' }] },
      { id: 'tuya', k: 'Reels · De dónde salen las ideas', t: 'Cómo hacer tuya una idea que ya funcionó', c: 'azul', b: [
        { p: 'Copiar el video palabra por palabra se nota, y te trae gente que lo quería a él. Quedate con el tema, y contalo de una de estas dos formas:' },
        { ejemplo: 'El tema que funcionó: ' + (nutri ? '“Qué desayunar para no tener hambre”' : '“El mejor ejercicio para glúteos”'), filas: nutri
          ? [['Mejorarla', '“Qué desayunar si a las siete no te entra nada.” Es el mismo tema, para alguien que nadie tuvo en cuenta.'], ['Ir en contra', '“A algunos pacientes les digo que no desayunen tan temprano.” El que lo leyó al revés toda la vida se queda a ver por qué.']]
          : [['Mejorarla', '“Cómo trabajar glúteos si en tu gimnasio siempre está ocupado el banco.” Es el mismo tema, para alguien que nadie tuvo en cuenta.'], ['Ir en contra', '“A algunas alumnas les saco el hip thrust.” La que lo hace tres veces por semana se queda a ver por qué.']] },
        { p: 'Si vas en contra, que sea algo que de verdad pensás.' }] },
      { id: 'repetir', k: 'Reels · De dónde salen las ideas', t: 'Cuánto repetir y cuánto probar', c: 'azul', b: [
        { idea: [nutri ? 'A un paciente no le cambiás todo el plan cada semana. Dejás lo que le funciona y cada tanto probás algo nuevo. Con tus videos es igual.'
          : 'A un alumno no le cambiás la rutina entera todas las semanas. Dejás lo que le funciona y cada tanto probás algo nuevo. Con tus videos es igual.'] },
        { p: 'De cada 10 ideas que grabás:' },
        { dimensiones: [['Siete que ya funcionaron', n === 1 ? 'Como recién arrancás, salen de otras cuentas de tu nicho.' : 'Tuyas, o de otras cuentas de tu nicho. Un tema que te anduvo bien se puede volver a contar de otra forma.'], ['Dos que funcionaron en otro rubro', 'Las traés al tuyo. Sirven los títulos de YouTube y los asuntos de los mails que abriste.'], ['Una totalmente nueva', 'La que tenés ganas de probar. Si no anda, perdiste una de diez.']] }] },
      { id: 'gancho', k: 'Reels · El gancho', t: 'Casi todo se decide en la primera frase', c: 'rojo', b: [
        { idea: ['Acordate de cómo mirás vos Instagram a la noche. El pulgar pasa solo, y un video tiene un segundo para que lo frenes. Nunca llegaste a saber si los demás eran buenos.'] },
        { p: 'Con los tuyos pasa lo mismo. Si tenés una hora para preparar un video, usá 50 minutos en la primera frase y 10 en el resto.' },
        { preguntas: ['Elegí un solo tema.', 'Escribí entre 5 y 10 primeras frases distintas.', 'Quedate con la mejor.', 'Volvé a escribirla hasta que no le sobre nada.', 'Recién ahí escribí el resto.'] },
        { p: 'Antes de grabar, fijate que interese, que suene nueva y que desafíe un poco lo que la persona cree.' },
        { medida: 'Por cada reel que grabás, entre 5 y 10 primeras frases escritas.' }] },
      { id: 'ganchos', k: 'Reels · El gancho', t: 'Seis formas de que frenen, y por qué frenan', c: 'rojo', b: [
        { ejemplo: 'Qué le pasa al que lo escucha', filas: nutri
          ? [['Curiosidad', '“Hay una comida que le saco a casi todos mis pacientes el primer día.” Quiere saber si es la que comió hoy.'],
            ['Error', '“Comí ensalada dos años y estaba haciendo todo mal.” Le da miedo estar en la misma.'],
            ['Ir en contra', '“Dejá de cortar las harinas de noche.” Lo viene haciendo hace meses, necesita saber por qué.'],
            ['Un culpable', '“La balanza es lo que te hace abandonar.” Siente alivio, creía que el problema era él.'],
            ['Un cambio', '“Dejó de picotear a la noche, y lo que cambió fue el almuerzo.” Se pone a pensar en qué almorzó.'],
            ['Una promesa', '“Con diez minutos el domingo te alcanza para toda la semana.” Le parece posible, por eso se queda.']]
          : [['Curiosidad', '“Hay un ejercicio que le saco a casi todos mis alumnos nuevos.” Quiere saber si es el que hizo hoy.'],
            ['Error', '“Entrené dos años copiando la rutina de otro.” Le da miedo estar en la misma.'],
            ['Ir en contra', '“Dejá de hacer abdominales para bajar la panza.” Los hace todos los días, necesita saber por qué.'],
            ['Un culpable', '“La balanza es lo que te hace abandonar.” Siente alivio, creía que el problema era él.'],
            ['Un cambio', '“Dejó de faltar, y lo único que le cambié fue el horario.” Se pone a pensar en el suyo.'],
            ['Una promesa', '“Con dos mancuernas y 40 minutos te alcanza.” Le parece posible, por eso se queda.']] },
        { p: 'Todas dejan algo abierto, y la persona se queda para cerrarlo. Cuando contás un cambio o un error, que haya pasado de verdad.' }] },
      { id: 'ganchos-no', k: 'Reels · El gancho', t: 'Por qué siguen de largo', c: 'rojo', b: [
        { traba: [['Arrancás llamándolo', '“Si sos un profesional ocupado que quiere bajar de peso…” suena a aviso, y los avisos se pasan. Contá lo que le pasa y se reconoce solo.'],
          ['Hablás de algo enorme', (nutri ? '“La mejor forma de comer sano”' : '“La mejor forma de entrenar”') + ' le sirve a todos, y nadie siente que es para él.'],
          ['Tardás en llegar', 'Tenés menos de tres segundos. El saludo y tu nombre pueden ir después.'],
          ['Prometés demasiado', 'Si no te lo cree, se va, y encima se queda con que vendés humo.']], rotulo: '' },
        { p: 'Usá también las palabras que usa tu cliente. ' + (nutri ? 'El que pesa la comida sabe qué es “llegar a la proteína”,' : 'El que entrena hace rato sabe qué es “estancarse en banca”,') + ' se queda porque hablás como él, y el que no entiende sigue de largo, que está bien.' },
        { p: 'Todo esto vale igual para la primera historia del día.' }] },
      { id: 'armar', k: 'Reels · El video', t: 'Tres formas de armarlo', c: 'amarillo', b: [
        { p: 'Lo que sigue depende de lo que prometiste en la primera frase:' },
        { dimensiones: [['Paso a paso', 'La frase, tres o cuatro pasos, y el pedido. Va cuando prometiste enseñar a hacer algo.'],
          ['Problema y solución', 'La frase, qué le está pasando, cómo se resuelve, y el pedido. Va cuando abriste con algo que le molesta.'],
          ['Lo que hacen todos', 'La frase, lo que hace la mayoría, por qué no alcanza, la otra forma, y el pedido. Va cuando fuiste en contra de algo.']] },
        { p: 'Hablá como le hablás a un ' + (nutri ? 'paciente' : 'alumno') + ' que recién empieza. Si un chico de diez años no lo entendería, decilo más fácil.' }] },
      { id: 'pedido', k: 'Reels · El pedido', t: 'Qué hace que alguien comente', c: 'rojo', b: [
        { compara: nutri
          ? [['Lo lee y sigue', ['“Comentá GUÍA y te mando mi guía de nutrición.”']], ['Lo lee y comenta', ['“Comentá CENA y te mando tres cenas de 15 minutos para cuando llegás sin ganas de cocinar.”']]]
          : [['Lo lee y sigue', ['“Comentá GUÍA y te mando mi guía de entrenamiento.”']], ['Lo lee y comenta', ['“Comentá CASA y te mando la rutina de 20 minutos que usan mis alumnos cuando no llegan al gimnasio.”']]] },
        { p: 'Con el primero se imagina un PDF largo que no va a abrir. Con el segundo ya se ve usándolo esta noche. Antes de comentar, sin darse cuenta, se contesta cuatro cosas:' },
        { preguntas: ['¿Qué me llevo?', '¿Me va a servir a mí?', '¿Cuánto tardo?', '¿Cuánto me cuesta hacerlo?'] },
        { p: 'Un regalo chico que se usa hoy le gana a uno enorme que queda para después. Y tiene que ser la continuación del video, ' + (nutri ? 'si hablaste de cenas, regalá cenas.' : 'si hablaste de la espalda, regalá algo para la espalda.') }] },
      { id: 'pedido-donde', k: 'Reels · El pedido', t: 'Decirlo en el video o escribirlo abajo', c: 'rojo', b: [
        { compara: [['Lo decís', ['Cuando le estás hablando a la cámara.', 'Queda natural, como cerrar una charla.']], ['Lo escribís en la descripción', ['Cuando es una charla con otro, o querés que lo miren hasta el final.', 'Apenas pedís algo, mucha gente se va.']]] },
        { p: 'Si lo escribís, que sea lo primero de la descripción. Antes de tocar “más” se lee un solo renglón, y ahí tienen que estar la palabra y lo que se lleva.' },
        { p: 'La palabra, corta y fácil de escribir. El que está acostado con el celular en una mano no va a tipear una frase.' },
        { p: n === 1 ? 'En tu etapa, pedí algo en 8 de cada 10 videos o más. Tenés miedo de cansar a tu audiencia, y la mayoría todavía no te vio nunca.' : 'La mayoría de tus reels puede terminar así. El pedido de venta dejalo para las historias.' },
        { medida: 'Cuántos comentarios con la palabra te trajo cada reel.' }] },
      { id: 'formato', k: 'Reels · El formato', t: 'Cómo grabarlo', c: 'amarillo', b: [
        { p: 'El mejor formato cambia según el nicho y el momento. Arrancá por el que más se repite en los videos de tu lista:' },
        { dimensiones: [['Hablando a cámara', 'Para explicar algo y que te conozcan la cara.'], ['Selfie, sin editar', 'Para contar algo como se lo contarías a un amigo.'], ['Pantalla dividida', nutri ? 'Vos arriba, y abajo el plato o la etiqueta que estás explicando.' : 'Vos arriba, y abajo el ejercicio que estás corrigiendo.'], ['Con una pizarra', 'Para mostrar cómo se relacionan dos o tres cosas.'], ['Charla con otra persona', 'De costado, sin mirar a cámara. El pedido va escrito abajo.']], compacta: true },
        { p: 'Los carruseles son más fáciles, pero ahí no te ven la cara ni te escuchan. Usalos para repetir un tema que ya te funcionó en un reel.' }] },
      { id: 'tanda', k: 'Reels · Hacerlo todas las semanas', t: 'Grabá todo junto', c: 'amarillo', b: [
        { idea: [nutri ? 'Sabés lo que pasa con el que decide qué comer cuando ya tiene hambre. Con el que decide qué grabar a las nueve de la noche pasa lo mismo.' : 'Sabés lo que pasa con el que va al gimnasio sin saber qué le toca. Da vueltas, hace dos cosas y se va. Con el que se sienta a grabar sin nada escrito pasa lo mismo.'] },
        { agenda: n === 1
          ? [['Día 1', 'Elegí 7 temas de tu lista.'], ['Día 2', 'Escribí los 7, empezando por la primera frase.'], ['Día 3', 'Grabá los 7 de una sentada.'], ['Día 4', 'Editalos y dejalos programados, uno por día.'], ['Día 7', 'Mirá cuáles anduvieron, y de ahí salen los próximos.']]
          : [['Día 1', 'Elegí de 3 a 7 temas de tu lista.'], ['Día 2', 'Escribilos, empezando por la primera frase.'], ['Día 3', 'Grabá todos de una sentada.'], ['Día 4', 'Editalos y dejalos programados.'], ['Día 7', 'Mirá cuáles anduvieron, y de ahí salen los próximos.']] },
        { medida: 'El lunes ya está programado lo que sale en la semana.' }] },
    ],
    // --- Solo en la etapa 1: qué cambia cuando todavía te ve poca gente ---
    arranque: n === 1 ? [
      { id: 'arranque', k: 'Si arrancás de cero', t: 'Primero que te vean', c: 'azul', b: [
        { idea: ['Con 200 seguidores, la mejor historia del mundo la ven 40 personas, y la mitad son familia. Un reel, en cambio, se lo muestran a gente que no te conoce.'] },
        { p: 'Por eso en esta etapa el esfuerzo grande va en los reels. Las historias subilas igual, para charlar con los que van llegando.' },
        { lista: ['Apuntá a 7 reels por semana. Con cada uno vas viendo qué le interesa a tu gente, y cuantos más hacés antes te enterás.', 'Que cada uno deje algo que se pueda usar. El que se lleva algo te empieza a ver como alguien que sabe, aunque no te conozca.', 'Tu historia contala más adelante. Hoy el que te ve pregunta qué le sirve a él.'] },
        { medida: 'Reels publicados esta semana, y cuál trajo más gente nueva.' }] }] : [],
    // --- Historias: cuánto es normal y cómo levantarlas ---
    historias: [
      { id: 'vistas', k: 'Historias · Tus vistas', t: '¿Son pocas las vistas que tenés?', c: 'azul', b: [
        { p: 'Dividí las vistas de tu primera historia del día por tus seguidores. Como referencia, esto es lo normal:' },
        { tabla: { cab: ['Seguidores', 'Te ven'], filas: [['Hasta 1.000', 'de 15 a 50 de cada 100'], ['Hasta 10.000', 'de 10 a 40 de cada 100'], ['Hasta 50.000', 'de 7 a 30 de cada 100'], ['Hasta 150.000', 'de 5 a 20 de cada 100'], ['Más de 150.000', 'de 3 a 10 de cada 100']] } },
        { p: 'Por ejemplo, con 3.000 seguidores lo normal es que te vean entre 300 y 1.200 personas. Cuantos más seguidores, más baja la cuenta, le pasa a todos.' },
        { p: n === 1 ? 'Si tenés pocos seguidores, no te preocupes por esto todavía, lo que te falta es gente nueva y eso lo traen los reels.' : 'Si estás por debajo, antes de vender hay que lograr que te vuelvan a mirar. Es lo que sigue.' }] },
    ].concat(n === 1 ? [] : [
      { id: 'revivir', k: 'Historias · Tus vistas', t: 'Cómo hacer que te vuelvan a mirar', c: 'azul', b: [
        { idea: ['Pensá en ese conocido que solo te escribe cuando necesita algo. Ves su nombre en la pantalla y ya no abrís. Si tus historias venden todos los días, te están haciendo lo mismo a vos.'] },
        { p: 'Durante dos semanas:' },
        { lista: ['No vendas nada.', 'Regalá un recurso tres veces por semana, a cambio de una palabra.', 'Subí historias 6 días, en una secuencia de 3 a 5.', 'Más texto que video, y corto.', 'Esperá a que se vayan las de ayer antes de subir las de hoy, o archivalas. Así la primera que ven es la mejor.'] },
        { p: 'Cada respuesta le muestra a Instagram que le interesás a esa persona. Por eso va primero el recurso, y la venta vuelve después.' },
        { medida: 'Vistas de la primera historia de cada día, anotadas durante las dos semanas.' }] }], [
      { id: 'regalo', k: 'Historias · Tus vistas', t: 'Tres maneras de regalar algo y que te lo pidan', c: 'rojo', b: [
        { ejemplo: 'Por qué funcionan', filas: [['Mostrar que hay mucho adentro', 'Una captura de la carpeta llena, con los nombres a la vista. Ve siete cosas que le sirven, y le parece raro que sea gratis.'],
          ['Mostrar la reacción de otro', nutri ? 'Le mandaste el recurso a un paciente y subís lo que te contestó. No lo estás recomendando vos.' : 'Le mandaste el recurso a un alumno y subís lo que te contestó. No lo estás recomendando vos.'],
          ['Mostrar solo una parte', 'Se ve algo, pero no todo. Para saber qué es, tiene que pedirlo.']] },
        { p: 'Las tres se arman en tres historias. La primera despierta curiosidad, la segunda muestra que existe, y la tercera dice qué palabra mandar.' },
        { p: 'Si decís que es por 24 horas, sacalo a las 24 horas. Y si mostrás un mensaje, que sea real y con permiso. Te creen una sola vez.' }] }]),
    // --- Desde la etapa 3: el contenido sale de las ventas ---
    angulos: n >= 3 ? [
      { id: 'angulos', k: 'Ideas que ya tenés', t: 'Tus próximos reels ya te los dijeron tus clientes', c: 'amarillo', b: [
        { idea: ['Cuando grabás lo que se te ocurre, adivinás. Y mientras tanto tenés veinte llamadas donde la gente te contó, con sus palabras, qué le pasa y por qué te iba a pagar.'] },
        { dimensiones: [['Tus charlas por DM', 'Releé las últimas 50 que terminaron en llamada. Anotá cómo cuentan lo que les pasa, tal cual lo escriben.'],
          ['Tus llamadas de venta', 'Transcribí unas 20, hayan comprado o no, y buscá qué frases se repiten.'],
          ['Los que recién entran', 'Preguntales qué los hizo decidirse, por qué con vos, y qué sería lo único que tendría que pasar para que haya valido la pena.']] },
        { p: 'Lo que se repite en tres personas distintas es tu próximo reel, y la primera frase ya está escrita con sus palabras.' },
        { medida: 'Una lista de temas que te dijeron clientes, con la frase textual al lado de cada uno.' }] }] : [],
    // --- Desde la etapa 3: anuncios para sumar seguidores ---
    anuncios: n >= 3 ? [
      { id: 'anuncios-listo', k: 'Anuncios · Antes de poner plata', t: 'Cómo saber si ya estás listo', c: 'azul', b: [
        { p: 'Un anuncio lleva gente a tu perfil, y lo primero que hace esa persona es mirar qué hay. Fijate que tengas:' },
        { lista: ['Un perfil que deja claro a quién ayudás.', 'Entre 30 y 60 videos publicados. Si todavía no te salen los gratis, los pagos te van a salir caros.', 'Una oferta que ya le vendiste a gente que no te conocía.', 'Publicaciones fijadas que terminen pidiendo una palabra, y destacadas con resultados.'] },
        { medida: 'Las cuatro cosas de la lista, antes del primer anuncio.' }] },
      { id: 'anuncios-seguidores', k: 'Anuncios · Por dónde empezar', t: 'Anuncios para que te siga la gente correcta', c: 'azul', b: [
        { p: 'El primer anuncio no tiene que vender. Le mostrás un buen video a alguien parecido a tu cliente, te sigue, y el resto lo hace tu contenido.' },
        { dimensiones: [['Un dato que no sabía', 'Abrís con algo que hace mal, le explicás por qué, le mostrás qué hacer, y ofrecés la guía completa.'],
          ['Lo que todos creen', 'Vas contra la costumbre, mostrás un resultado real, y das tantos pasos útiles que le conviene pedirte el resumen.'],
          ['Alguien como él', 'Nombrás su situación, mostrás a un cliente que estaba igual, y lo invitás a seguirte.']] },
        { p: 'Acá sí conviene nombrar a quién le hablás. En un reel común eso te frena, en un anuncio te ahorra plata, porque el que no es tu cliente sigue de largo.' }] },
      { id: 'anuncios-armar', k: 'Anuncios · Por dónde empezar', t: 'La primera campaña, sin complicarla', c: 'azul', b: [
        { preguntas: ['Subí el video primero a tu cuenta, y usá esa misma publicación en el anuncio.', 'Elegí los que te trajeron buenos clientes, aunque tengan menos vistas.', 'Hacé una campaña de tráfico solo en Instagram, con un conjunto de anuncios por video.', 'Arrancá con unos 5 dólares por día en cada uno.', 'Dejá afuera a los que ya te siguen.', 'Esperá tres días antes de apagar algo.'] },
        { p: 'Cuando uno funcione, hacé variaciones. La misma primera frase con otro desarrollo, o el mismo desarrollo con otra primera frase. Así sabés qué parte era la buena.' },
        { traba: [['Te siguen, pero no te escriben', 'Mirá qué video los trajo. Capaz le gusta a mucha gente que nunca te va a comprar.']] },
        { medida: 'Cuánto te sale cada seguidor nuevo, y cuántos de ellos te escriben en el mes.' }] }] : [],
  };
  // El video por dentro va después de "Tres formas de armarlo" o de "Anuncios para que te siga la gente correcta"
  var donde = n >= 3 ? C.anuncios : C.reels, tras = donde.map(function (x) { return x.id; }).indexOf(n >= 3 ? 'anuncios-seguidores' : 'armar');
  [].splice.apply(donde, [tras + 1, 0].concat(VIDEO));
  return C;
};
