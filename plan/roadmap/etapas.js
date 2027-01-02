// Contenido del Roadmap DealMaker FIT (fuente: ETAPAS.pdf). Para cambiar texto se toca solo este archivo.
// Bloques: {p}, {lista:[]}, {lineas:[]}, {grande}, {cita}, {cadena:[]}, {preguntas:[]}, {medida} (cómo se mide)
window.RECURSO_NOMBRE = 'Roadmap DealMaker FIT';
window.AGENDA = 'https://dealmakerconsulting.com/agenda';

// Valor del formulario -> texto legible
window.RANGO = {
  nada: '$0',
  'menos-1000': 'menos de $1k',
  '1000-2000': 'entre $1k y $2k',
  '2000-3000': 'entre $2k y $3k',
  '3000-4000': 'entre $3k y $4k',
  '4000-5000': 'entre $4k y $5k',
  '1000-3000': 'entre $1k y $3k',
  '3000-5000': 'entre $3k y $5k',
  'mas-5000': 'más de $5k',
};

// Perfiles de Instagram de clientes, tal como se ven en su cuenta. El link va sin el número de teléfono.
window.PERFILES = {
  juan: { foto: '/roadmap/ejemplos/perfil-juan-cruz.jpg', cuenta: 'juancruz_fitness', nombre: 'Juan Cruz Echegoyen | Experto en recomposición corporal', numeros: [['469', 'publicaciones'], ['48,9 mil', 'seguidores']],
    bio: ['📖 Lic. en Nutrición MN 13848 y Entrenador', '🏋️ Acompaño a mujeres profesionales +40 a recuperar fuerza, energía y...'], link: 'Link directo a WhatsApp' },
  ezequiel: { foto: '/roadmap/ejemplos/perfil-ezequiel.jpg', cuenta: 'lic.ezequielbruzzo', nombre: 'Ezequiel Bruzzo | Recomposición corporal para mujeres', numeros: [['125', 'publicaciones'], ['3.491', 'seguidores']],
    bio: ['Ayudo a mujeres sin tiempo a sentirse cómodas con la ropa mediante hábitos sostenibles.', 'Hablame 👇 comenzá acá 👇'], link: 'Link directo a WhatsApp' },
};
// El nicho tiene que coincidir con la persona que lo cuenta. Va en las etapas 1 y 2, después del paso de nicho.
window.NICHO_VOS = [
  { titulo: 'Tu nicho tiene que tener que ver con vos', bloques: [
    { p: 'Imaginate que tenés dos hijos chicos y querés volver a entrenar. Un entrenador te dice que sabe cómo organizarte. Otro te cuenta que anoche entrenó a las once, cuando por fin se durmió el más chico.' },
    { p: 'Al segundo le creés antes de que te explique nada, porque vive lo mismo que vos.' },
    { p: 'Tu cliente hace lo mismo cuando te mira. Tu personaje de marca, el que se ve en tus videos, tiene que coincidir con la persona a la que le hablás.' },
  ] },
  { titulo: 'Que tenga sentido con tu historia', bloques: [
    { compara: [
      ['Cuesta creerte', ['Querés ayudar a padres y no tenés hijos.', 'Querés trabajar con profesionales y nunca viviste ese ritmo.']],
      ['Te creen enseguida', ['Sos papá y entrenás con el rato que te queda.', 'Trabajaste años como profesional, con la agenda llena.', 'Casi toda la gente que entrenaste son mujeres, y les hablás a mujeres de más de 30.']],
    ] },
    { p: 'Hay dos lugares de donde sacarlo, lo que viviste vos y la gente con la que ya trabajaste. Si pasaron muchas mujeres por tus manos, ya sabés qué les pasa y cómo lo dicen, y eso se nota cuando hablás.' },
  ] },
  { titulo: 'Así lo hacen Juan Cruz y Ezequiel', bloques: [
    { p: 'Son clientes nuestros y los dos eligieron trabajar con mujeres. Se entiende en los primeros renglones.' },
    { perfil: 'juan' }, { perfil: 'ezequiel' },
  ] },
];
window.PERFIL_PARTES = [['Foto', 'Tu cara, con buena luz, para que te reconozcan del video.'], ['Nombre', 'Tu nombre y a qué te dedicás. Ese renglón también ayuda a que te encuentren cuando buscan.'],
  ['Bio', 'A quién ayudás y qué va a lograr. Si tenés un título, va acá.'], ['Link', 'Uno solo, directo a hablar con vos.'],
  ['Destacadas', 'Quién sos, cómo trabajás y resultados de tus clientes.'], ['Fijados', 'Tres publicaciones que le sirvan al que te ve por primera vez.']];
window.PERFIL_IDEA = 'Alguien ve un reel tuyo, le gusta y entra a tu perfil. Mira la foto, lee dos renglones y decide si se queda. Hasta ahí, todo lo que sabe de vos es eso.';
window.PERFIL_TRABA = { traba: [['Te ven, pero no te siguen', 'Leé tu perfil como si fueras tu cliente. Si no dice a quién ayudás, se fue sin saber que era para él.'], ['Querés poner todo lo que hacés', 'Dejá lo que le importa a esa persona. El resto se lo contás cuando te escriba.']] };
window.PERFIL_EJEMPLO = { titulo: 'Un perfil, renglón por renglón', bloques: [
  { perfil: 'ezequiel' },
  { ejemplo: 'Qué lee una mujer que entra', filas: [['“Recomposición corporal para mujeres”', 'Está al lado del nombre, así que ya sabe que es para ella.'], ['“Mujeres sin tiempo”', 'Corre todo el día, y siente que le están hablando.'],
    ['“Sentirse cómodas con la ropa”', 'Es lo que ella quiere, dicho como lo diría ella.'], ['El link', 'Abre WhatsApp, sin pasos en el medio.']] },
] };

window.ETAPAS = [
  {
    n: 1, slug: 'tecnico', nombre: 'Coach Técnico', rango: '$0 – $1k / mes', c: 'menos-1000',
    funnelNota: 'Con la versión más simple alcanza: contenido para un solo nicho, charlas por DM y llamadas que hacés vos. Los anuncios, más adelante.',
    corto: 'Sos bueno en lo tuyo, pero todavía no lo convertiste en un negocio online.',
    cita: '“Sé hacer mi trabajo, lo que no sé es venderlo online.”',
    comoSeVe: [
      { p: 'Capaz te recibiste hace poco, o capaz llevás diez años entrenando gente. En los dos casos pasa lo mismo: sabés mucho de tu profesión y muy poco de cómo venderla.' },
      { p: 'Seguro te reconocés en varias de estas:' },
      { lista: ['tenés pocos clientes y casi todos son presenciales', 'si no das la clase o la consulta, no cobrás', 'le hablás a todo el mundo porque todavía no elegiste un nicho', 'cuando te preguntan qué ofrecés, cada vez contestás algo distinto', 'algunas semanas vendés y otras no, sin saber por qué', 'publicás poco o nada', 'sabés que tenés que hacer algo online, pero no por dónde empezar'] },
      { p: 'Con lo que sabés ya podés ayudar a mucha gente. Te falta la parte del negocio, y eso se aprende.' },
    ],
    problema: [
      { p: 'A esta altura mucha gente te dice que tenés que escalar. Todavía no hay nada para escalar, primero te toca:' },
      { grande: 'VALIDAR.' },
      { p: 'O sea, comprobar que hay personas dispuestas a pagarte por resolverles un problema puntual.' },
    ],
    prioridad: 'NICHO + OFERTA + PRIMEROS CLIENTES',
    prioridadBloques: [
      { p: 'Olvidate por ahora de los anuncios, las automatizaciones, el equipo y los embudos complicados. Primero tenés que poder contestar esto sin dudar:' },
      { preguntas: ['¿A quién ayudo?', '¿Qué problema le resuelvo?', '¿Qué le vendo?', '¿Cómo lo trabajo con esa persona?', '¿Por qué me pagaría a mí?'] },
    ],
    partes: [
      { titulo: 'Nicho', bloques: [
        { p: 'Definí a una persona concreta en una sola frase.' },
        { p: 'Así no se entiende a quién ayudás:' }, { cita: '“Ayudo a personas a mejorar su salud.”' },
        { p: 'Así sí:' }, { cita: '“Ayudo a corredores amateurs que quieren correr mejor y recuperarse más rápido.”' },
        { p: 'Si no te entra en una frase, todavía le falta. Y quedate tranquilo que no te casás con ese nicho para siempre, lo elegís para empezar y lo vas ajustando con lo que te dice la gente.' },
        { medida: 'Tenés tu frase escrita: a quién ayudás y qué quiere lograr esa persona.' },
      ], laminas: window.NICHO_VOS },
      { titulo: 'Oferta', bloques: [
        { p: 'Convertí tus sesiones sueltas en un proceso de 8 a 12 semanas, con un resultado claro al final.' },
        { p: 'Cuando vendés clases o consultas, te comparan por precio con el de la otra cuadra. Cuando vendés un proceso, la persona entiende a dónde va a llegar con vos.' },
        { p: 'Para armarla, escribí estas cinco cosas:' },
        { preguntas: ['Qué problema resolvés.', 'Qué resultado se lleva.', 'Cuánto dura.', 'Cómo lo van a trabajar.', 'Cuánto sale.'] },
        { medida: 'Podés explicar tu oferta en un DM, con esos cinco puntos y sin mandar un testamento.' },
      ] },
      { titulo: 'Perfil de Instagram', bloques: [
        { p: 'Tu contenido trae gente al perfil, y el perfil decide si se queda. Arreglalo antes de publicar más, así no perdés a los que ya te costó traer.' },
        { dimensiones: window.PERFIL_PARTES, compacta: true },
        { medida: 'Le mostrás tu perfil a alguien que no te conoce, y en cinco segundos te dice a quién ayudás.' },
      ], laminas: [window.PERFIL_EJEMPLO] },
      { titulo: 'Contenido en Instagram', bloques: [
        { p: 'Publicá 4 o 5 piezas por semana, todas para ese nicho, y subí historias todos los días.' },
        { p: 'Con estos tres tipos de pieza te alcanza:' },
        { lista: ['dolores: lo que le pasa hoy a tu cliente', 'errores: lo que está haciendo mal sin darse cuenta', '“esto es para vos si…”: para que se reconozca'] },
        { p: 'No te hace falta ser viral ni llegar a 100.000 seguidores. Con que la persona indicada frene, piense “me está hablando a mí” y te escriba, el contenido ya hizo su trabajo.' },
        { p: 'En las historias es donde más te van a responder, así que mostrá cómo trabajás y hacé preguntas.' },
        { medida: '4 o 5 piezas por semana e historias todos los días, todo para tu nicho.' },
      ] },
      { titulo: 'Conversaciones', bloques: [
        { p: 'Contestá todos los comentarios y DMs el mismo día. Y escribile vos a la gente que interactúa: el que comentó, el que respondió una historia, el que te empezó a seguir.' },
        { p: 'Hablando con ellos te enterás de cosas que no están en ningún curso:' },
        { lista: ['qué quieren de verdad', 'qué les molesta todos los días', 'qué probaron antes y no les funcionó', 'qué los hace dudar antes de pagar'] },
        { p: 'Más adelante, en “Estrategias de DM”, tenés cómo escribir esos mensajes.' },
        { medida: 'Al final del día no te queda ningún comentario ni DM sin contestar.' },
      ] },
      { titulo: 'Meta de etapa', bloques: [
        { p: 'Conseguir tus primeros 5 a 10 clientes pagos desde Instagram.' },
        { p: 'Parece poco, pero te cambia todo: es gente que no te conocía y te pagó por lo que sabés hacer.' },
        { p: 'Además, esos primeros clientes te muestran por qué te compran, qué parte de tu servicio hay que mejorar y qué resultado valoran más.' },
        { medida: 'Clientes que te pagaron y llegaron desde Instagram: de 5 a 10.' },
      ] },
    ],
    trampas: [
      { titulo: 'Estudiar eternamente', bloques: [
        { p: 'Otro curso, otra certificación, otra semana esperando sentirte listo. Mientras tanto no hablaste con nadie, no vendiste nada y seguís sin saber qué quiere tu cliente.' },
      ], frase: 'Estudiar se siente como avanzar, pero nadie te paga por el curso que hiciste.' },
      { titulo: 'Contenido genérico', bloques: [
        { p: 'Tips sueltos, frases motivacionales, rutinas y recetas para cualquiera. La gente lo mira, sigue de largo y nadie te escribe, porque nadie sintió que le hablabas a él.' },
      ], frase: 'Si le hablás a todos, no le vendés a nadie.' },
    ],
    extra: [
      { titulo: 'Lo que te falta es moverte', bloques: [
        { p: 'Con la teoría que tenés ya podés empezar. Ahora te toca juntar:' },
        { lineas: ['Más charlas con gente de tu nicho.', 'Más contenido publicado.', 'Más ofertas hechas.', 'Más clientes reales.', 'Más respuestas de gente que pagó, o que no quiso pagar.'] },
      ] },
    ],
    senal: [
      { p: 'Estás saliendo de Coach Técnico cuando:' },
      { lista: ['decís tu nicho en una frase', 'tu perfil deja claro a quién ayudás', 'tenés una oferta de 8 a 12 semanas', 'publicás piezas e historias todas las semanas para ese nicho', 'ya vendiste online', 'trabajaste con tus primeros 10 clientes'] },
      { p: 'Y ya no te preguntás si alguien pagaría por esto, porque ya te pagaron.' },
    ],
    siguiente: [
      { p: 'Cuando tengas tus primeras ventas online y tus primeros 10 clientes, lo que sigue es lograr que eso se repita todos los meses:' },
      { grande: 'QUE NO DEPENDA DE LA SUERTE.' },
    ],
    resumen: { problema: 'validación, comprobar que te pagan por esto', prioridad: 'nicho + oferta + primeros clientes', trampa: 'estudiar eternamente y publicar contenido genérico', objetivo: 'tener tus primeras ventas online y tus primeros 10 clientes' },
    transicion: { de: 'Profesión', a: 'Oferta', p: 'Pasás de saber hacer algo a saber venderlo.' },
    principio: ['Todavía no te hace falta un equipo.', 'Necesitás clientes.'],
  },

  {
    n: 2, slug: 'crecimiento', nombre: 'Coach online', rango: '$1k – $3k / mes', c: '1000-3000',
    funnelNota: 'Acá está tu trabajo principal. Cada paso tiene que estar claro y con un número al lado. Los anuncios, todavía no.',
    corto: 'Ya te pagaron online. Ahora falta que pase todos los meses y no de vez en cuando.',
    cita: '“Ya vendí online, pero nunca sé cuánto voy a vender el mes que viene.”',
    comoSeVe: [
      { p: 'Acá ya hay algo que funciona. Tenés un nicho más o menos claro, una oferta, clientes y algunas ventas online.' },
      { p: 'Capaz vendés un programa de tres meses, un acompañamiento o un proceso de $200, $300 o $500. Lo que pasa es que está todo bastante desordenado.' },
      { sub: 'Suele verse de dos maneras' },
      { sub2: 'Ya vendés online, pero a los saltos' },
      { lista: ['un mes vendés bien y al otro casi nada, sin saber por qué', 'publicás lo que se te ocurre ese día', 'no llevás números', 'no tenés pasos claros para vender', 'todo depende de que estés vos', 'entran clientes, pero se te van rápido'] },
      { sub2: 'Te va bien en presencial, pero llegaste al techo' },
      { p: 'Tenés clientes, años de experiencia y un nombre en tu zona. El tema es que para ganar más, la única salida que te queda es:' },
      { grande: 'TRABAJAR MÁS HORAS.' },
      { p: 'Otro turno, otra clase, otra hora adentro del gimnasio o del consultorio. Sabés que tenés que pasar al online, pero no cómo llevar ahí todo lo que ya sabés.' },
    ],
    problema: [
      { p: 'Ya sabés que hay gente que te paga, eso quedó contestado. Lo que te falta resolver es:' },
      { grande: '¿CÓMO HAGO PARA QUE PASE TODOS LOS MESES?' },
    ],
    prioridad: 'CONVERTIR VENTAS AISLADAS EN SISTEMA',
    prioridadBloques: [
      { p: 'Un sistema son pasos que repetís cada semana, y que te dejan saber de dónde va a salir el próximo cliente.' },
    ],
    partes: [
      { titulo: 'Nicho y perfil', bloques: [
        { p: 'Ya vendiste online, así que tenés algo mejor que una idea de nicho, tenés clientes. Mirá a los que mejor les fue y fijate qué tienen en común, entre ellos y con vos.' },
        { p: 'Con eso ajustás tu frase, a quién ayudás y qué va a lograr, y la ponés en tu perfil. Es lo primero que lee el que llega desde un reel.' },
        { medida: 'Los que te escriben esta semana se parecen a tus mejores clientes.' },
      ], laminas: window.NICHO_VOS.concat([
        { titulo: 'Qué tiene que tener tu perfil', bloques: [
          { idea: [window.PERFIL_IDEA] },
          { p: 'Tu contenido trae gente al perfil, y el perfil decide si se queda. Por eso conviene arreglarlo antes de publicar más.' },
          { dimensiones: window.PERFIL_PARTES, compacta: true }, window.PERFIL_TRABA,
          { medida: 'Le mostrás tu perfil a alguien que no te conoce, y en cinco segundos te dice a quién ayudás.' },
        ] }, window.PERFIL_EJEMPLO]) },
      { titulo: 'Mini Brand Funnel', bloques: [
        { p: 'Es el camino que hace una persona en tu Instagram, desde que ve tu primer video hasta que te compra:' },
        { cadena: ['Contenido', 'Atención', 'Confianza', 'DM', 'Calificación', 'Llamada'] },
        { p: 'Se llama “mini” porque con una marca personal chica alcanza, siempre que le hable a la gente correcta.' },
        { p: 'Agarrá los seis pasos y escribí qué estás haciendo hoy en cada uno. Donde no sepas qué poner, ahí se te están yendo los clientes.' },
        { medida: 'Podés contar qué hacés en cada uno de los seis pasos.' },
      ] },
      { titulo: 'Contenido con intención comercial', bloques: [
        { p: 'De todo lo que publicás, entre piezas e historias, el 70% tiene que servir para abrir conversaciones.' },
        { p: 'Se termina eso de:' }, { cita: '“Uh, hoy tengo que subir algo.”' },
        { p: 'Antes de grabar, elegí de qué vas a hablar:' },
        { lista: ['un problema que tu cliente tiene hoy', 'un error que comete sin darse cuenta', 'algo que cree y lo está frenando', 'una duda que tiene antes de pagar', 'un caso o un resultado de un cliente tuyo'] },
        { p: 'Y cerrá dándole un motivo para escribirte.' },
        { medida: 'De cada 10 piezas, 7 te traen un comentario, una respuesta a una historia o un DM.' },
      ] },
      { titulo: 'Generación de conversaciones', bloques: [
        { p: 'Si esperás a que te escriban, vendés cuando el otro tiene ganas. Poné una cantidad de DMs para iniciar por semana y cumplila.' },
        { p: 'Empezá por los que ya te dieron una señal:' },
        { lista: ['el que comentó', 'el que respondió una historia', 'el que te empezó a seguir'] },
        { p: 'Usá las historias todos los días para abrir charlas, con preguntas, encuestas y cajitas.' },
        { p: 'Y contestá rápido, sobre todo en las primeras 2 horas, que es cuando la persona todavía está pensando en eso.' },
        { medida: 'Cuántos DMs iniciaste esta semana contra los que te habías propuesto, y que contestás en menos de 2 horas.' },
      ] },
      { titulo: 'Setting', bloques: [
        { p: 'El setting es la charla por DM antes de la llamada. Sirve para no regalarle una hora a alguien que no iba a comprar.' },
        { p: 'Antes de agendar, hacé 4 o 5 preguntas simples. Con eso tenés que saber:' },
        { lista: ['si tiene un problema real', 'si lo podés ayudar con lo que ofrecés', 'si lo quiere resolver ahora o algún día'] },
        { p: 'Si en 3 o 4 mensajes no aparece nada de eso, cortá con buena onda y seguí con otro.' },
        { medida: 'Tenés tus 4 o 5 preguntas escritas y nadie llega a la llamada sin contestarlas.' },
      ] },
      { titulo: 'Ventas', bloques: [
        { p: 'Hacé vos todas las llamadas. Todavía no le pases el cierre a nadie.' },
        { p: 'En esas llamadas aprendés cosas que después le vas a tener que enseñar a otro:' },
        { lista: ['encontrar cuál es el problema de verdad', 'preguntar y dejar hablar', 'entender por qué duda', 'mostrarle cómo lo vas a ayudar', 'hacerle seguimiento al que dijo “lo pienso”', 'cerrar'] },
        { medida: 'Llamadas de venta que hiciste vos: todas.' },
      ] },
      { titulo: 'Métricas básicas', bloques: [
        { p: 'Cuando decís “este mes estuvo flojo”, no sabés qué arreglar. Con cinco números por semana, sí:' },
        { cadena: ['Conversaciones', 'Llamadas', 'Show rate', 'Cierres', 'Ticket'] },
        { p: 'El show rate es cuántos de los que agendaron aparecieron en la llamada. El ticket es cuánto te paga en promedio cada cliente.' },
        { p: 'Anotalos en una planilla o en un cuaderno, da igual, pero todas las semanas.' },
        { medida: 'Los cinco números anotados, semana por semana.' },
      ] },
      { titulo: 'Servicio', bloques: [
        { p: 'Mejorá la experiencia de los clientes que ya tenés. Si les va mejor, tenés mejores casos para mostrar, y esos casos te traen más clientes.' },
        { p: 'Al revés también pasa: mandás una rutina copiada, no le escribís en dos semanas, el cliente se va callado y te quedás sin resultado, sin testimonio y sin renovación.' },
        { medida: 'Cada cliente que termina te deja un resultado que se puede mostrar y un testimonio.' },
      ] },
    ],
    trampas: [
      { titulo: 'Perseguir viralidad', bloques: [
        { p: 'Pensás que te falta alcance, entonces buscás más seguidores, la tendencia del momento, el video del millón de vistas. Y cuando un video por fin explota, no sabés qué hacer con toda esa gente.' },
      ], frase: 'Si con 100 personas no vendés, con 10.000 vas a tener más mensajes y el mismo problema.' },
      { titulo: 'Querer delegar demasiado pronto', bloques: [
        { cita: '“Necesito un setter.” “Necesito un closer.”' },
        { p: 'El setter es quien charla por DM y el closer es quien vende en la llamada. Si todavía no sabés hacerlo vos, tampoco vas a saber si el otro lo está haciendo mal.' },
      ], frase: 'Primero aprendelo, después pasáselo a otro.' },
    ],
    extra: [],
    senal: [
      { p: 'Estás saliendo de esta etapa cuando podés contar, sin buscarlo:' },
      { lista: ['de dónde vienen tus clientes', 'cuántas conversaciones te hacen falta', 'cómo filtrás antes de agendar', 'cuántos de los que hablan con vos te compran', 'qué número tenés que mejorar este mes'] },
      { p: 'Antes decías “este mes vendí bastante”. Ahora decís:' }, { cita: '“Este mes tuve tantas conversaciones, tantas llamadas y tantas ventas.”' },
    ],
    siguiente: [
      { p: 'Cuando tu sistema te trae conversaciones y ventas de forma más pareja, pasás a la etapa que sigue:' },
      { cadena: ['Sistema', 'Previsibilidad'] },
    ],
    resumen: { problema: 'inconsistencia, un mes vendés y al otro no', prioridad: 'convertir ventas aisladas en sistema', trampa: 'perseguir viralidad y querer delegar demasiado pronto', objetivo: 'tener un sistema que te traiga conversaciones y ventas de forma más predecible' },
    transicion: { de: 'Oferta', a: 'Sistema', p: 'Pasás de vender de vez en cuando a saber de dónde sale el próximo cliente.' },
    principio: ['Todavía no te hace falta una empresa grande.', 'Necesitás vender todos los meses.'],
  },

  {
    n: 3, slug: 'emprendedor', nombre: 'Experto', rango: '$3k – $5k / mes', c: '3000-5000',
    funnelNota: 'El camino es el mismo. Lo medís de punta a punta, y recién cuando funciona le sumás anuncios.',
    corto: 'Ya tenés un negocio. Ahora te toca ordenarlo para que sea más estable y los clientes se queden más tiempo.',
    cita: '“Tengo un negocio online, ahora quiero que funcione mejor.”',
    comoSeVe: [
      { p: 'Acá ya vivís de esto. Tenés un nicho y una oferta que funcionan, clientes, ventas y números para mirar. Ya comprobaste que podés conseguir clientes online.' },
      { sub: 'El presencial pasa a ser una elección' },
      { p: 'Si seguís dando clases o atendiendo, es porque te gusta. Tu negocio se sostiene aunque mañana dejes de hacerlo.' },
      { p: 'Con eso ganás libertad para elegir:' },
      { lista: ['tus horarios', 'desde dónde trabajás', 'cuántos clientes tomás', 'cómo das tu servicio'] },
    ],
    problema: [
      { p: 'Conseguir clientes ya sabés. Ahora la pregunta es otra:' },
      { grande: '¿CÓMO HAGO PARA QUE ESTO SEA MÁS ESTABLE Y ME DEJE MÁS?' },
      { p: 'El problema de esta etapa es la optimización, mejorar lo que ya funciona en vez de empezar algo nuevo.' },
    ],
    prioridad: 'PREVISIBILIDAD + RETENCIÓN + BACKEND + DELIVERY',
    prioridadBloques: [
      { p: 'En criollo:' },
      { lista: ['previsibilidad: saber cuánto vas a vender', 'retención: que el cliente se quede', 'backend: lo que le ofrecés después del primer programa', 'delivery: cómo das el servicio'] },
    ],
    partes: [
      { titulo: 'Sistema comercial predecible', bloques: [
        { p: 'Tenés que saber cuántas conversaciones de Instagram necesitás por mes para llegar a tu meta.' },
        { p: 'Se calcula de atrás para adelante:' },
        { cadena: ['Objetivo', 'Ventas', 'Llamadas', 'Conversaciones', 'Contenido'] },
        { preguntas: ['Si querés 5 ventas, ¿cuántas llamadas te hacen falta?', 'Para tener esas llamadas, ¿cuántas conversaciones con gente calificada?', 'Para tener esas conversaciones, ¿cuánto contenido y cuántos DMs?'] },
        { p: 'Cuando tenés la cuenta hecha, un mes flojo deja de ser un misterio, porque ves en qué paso se cortó.' },
        { medida: 'Un solo número: cuántas conversaciones de Instagram necesitás por mes.' },
      ] },
      { titulo: 'Retención + Backend', bloques: [
        { p: 'Armá algo para ofrecerle al cliente cuando termina el primer programa, así no se va justo cuando mejor le está yendo.' },
        { p: 'Mirá a tus últimos clientes y contestá:' },
        { preguntas: ['¿Cuánto tiempo se quedan?', '¿Por qué se van?', '¿Qué quieren lograr después?'] },
        { p: 'Lo que contestes en la tercera es lo próximo que les tenés que ofrecer.' },
        { p: 'Como referencia, apuntá a unos 30 clientes activos por mes, siempre que los puedas atender bien.' },
        { medida: 'De cada 10 clientes que terminan el primer programa, cuántos siguen con vos.' },
      ] },
      { titulo: 'Delivery', bloques: [
        { p: 'El delivery es todo lo que pasa desde que el cliente te paga. Escribilo paso a paso, para que todos reciban lo mismo:' },
        { lista: ['cómo lo recibís', 'cada cuánto lo seguís', 'por dónde hablan', 'cómo medís si avanza', 'cuándo y cómo le ofrecés renovar'] },
        { p: 'Si sumás clientes con un servicio desordenado, sumás quejas.' },
        { medida: 'Está todo escrito, y otra persona podría seguirlo sin preguntarte.' },
      ] },
      { titulo: 'Ads', bloques: [
        { p: 'Empezá a probar anuncios recién cuando lo orgánico ya te convierte bien.' },
        { p: 'Un anuncio trae más gente al mismo lugar. Si ese lugar vende, vendés más. Si no vende, perdés plata más rápido.' },
        { cadena: ['Orgánico', 'Validación', 'Ads'] },
        { p: 'Van arriba del mismo camino que ya tenés: más gente entra a tu contenido y a tus DMs.' },
        { medida: 'Antes de poner un dólar, sabés cuántas conversaciones terminan en llamada y cuántas llamadas en venta.' },
      ] },
      { titulo: 'Delegación inicial', bloques: [
        { p: 'Lo primero que soltás es el setting (las charlas por DM) o el soporte a los clientes. La venta seguí haciéndola vos.' },
        { p: 'Antes de pasarle algo a otro, fijate que:' },
        { lista: ['lo sepas hacer vos', 'esté escrito', 'ya haya funcionado varias veces'] },
        { medida: 'Una tarea que ya no hacés vos, con sus pasos escritos y un número para ver si va bien.' },
      ] },
    ],
    trampas: [
      { titulo: 'Pensar que el único problema es “falta de clientes”', bloques: [
        { p: 'Llegás a $3k o $5k y pensás que necesitás el doble de consultas. Pero muchas veces la plata se te va por otro lado:' },
        { lista: ['los clientes se van rápido', 'el servicio está desordenado', 'cobrás poco', 'no tenés nada para ofrecerles después'] },
      ], frase: 'Es como llenar un balde pinchado, primero tapá el agujero.' },
      { titulo: 'Crecer más rápido de lo que podés atender', bloques: [
        { p: 'Pasás de 20 a 40 clientes y empezás a contestar tarde. El cliente se siente solo, le va peor, no renueva y se lo cuenta a otros.' },
      ], frase: 'Antes de traer más gente, asegurate de poder atenderla igual de bien.' },
    ],
    extra: [],
    senal: [
      { p: 'Estás cerrando esta etapa cuando:' },
      { lista: ['generás entre $3k y $5k de forma bastante pareja', 'el presencial ya no te hace falta para vivir', 'Instagram te trae conversaciones todos los meses', 'conocés tus números', 'los clientes se quedan más tiempo', 'tenés algo para ofrecerles cuando terminan', 'el servicio sigue siendo bueno aunque sumes gente', 'podés vender sin estar todo el día en Instagram'] },
    ],
    siguiente: [
      { p: 'Con un negocio más estable, clientes que se quedan y menos horas metido en Instagram, lo que sigue es que funcione también cuando vos no estás:' },
      { grande: 'UNA EMPRESA.' },
    ],
    resumen: { problema: 'optimización, mejorar lo que ya funciona', prioridad: 'previsibilidad + retención + backend + delivery', trampa: 'pensar que el único problema es “falta de clientes”', objetivo: 'un negocio más predecible, con clientes que se quedan y sin depender de estar todo el día en Instagram' },
    transicion: { de: 'Sistema', a: 'Negocio', p: 'Pasás de vender seguido a manejar las ventas, los clientes y el servicio con números.' },
    principio: ['No te hace falta llenar la agenda con cualquiera.', 'Necesitás mejorar lo que ya tenés.'],
  },

  {
    n: 4, slug: 'empresario', nombre: 'Marca fitness', rango: '+$5k / mes', c: 'mas-5000',
    funnelNota: 'El camino es el mismo, pero ahora lo maneja un equipo y los anuncios lo hacen crecer.',
    corto: 'El negocio anda bien. Ahora falta que pueda crecer sin que todo pase por vos.',
    cita: '“El negocio funciona, pero si me voy una semana se frena todo.”',
    comoSeVe: [
      { p: 'Tenés una oferta que se vende, clientes que llegan seguido, un servicio que funciona y plata entrando todos los meses. Ya no tenés que demostrarle nada a nadie.' },
      { p: 'Lo que buscás ahora es que el negocio funcione mejor y te necesite menos.' },
      { sub: 'Lo que cambia es tu lugar' },
      { p: 'Hasta acá, cuando aparecía algo pensabas:' }, { cita: '“¿Cómo hago esto?”' },
      { p: 'Ahora te conviene pensar:' }, { cita: '“¿Quién tendría que hacer esto, y cómo le explico?”' },
      { cadena: ['Profesional', 'Operador', 'Dueño'] },
    ],
    problema: [
      { p: 'Podés estar facturando bien y que igual todo pase por vos:' },
      { lineas: ['Contestás todos los mensajes.', 'Hacés todas las ventas.', 'Atendés a todos los clientes.', 'Arreglás todos los problemas.'] },
      { p: 'El día que te enfermás, el negocio se enferma con vos.' },
    ],
    prioridad: 'PROCESOS + CAPACIDAD + DELEGACIÓN + ESCALA',
    prioridadBloques: [
      { p: 'O sea, escribir cómo se hacen las cosas, saber a cuánta gente podés atender bien, pasarle tareas a otros y recién ahí crecer.' },
    ],
    partes: [
      { titulo: 'Procesos', bloques: [
        { p: 'Escribí cómo se hacen las tres cosas más importantes: vender, recibir a un cliente nuevo y darle el servicio.' },
        { p: 'Hoy seguramente está todo en tu cabeza:' }, { cita: '“Dejá, yo sé cómo se hace.”' },
        { p: 'Mientras siga ahí, nadie te puede ayudar. Cuando está escrito, otra persona lo puede hacer.' },
        { medida: 'Tres procesos escritos: ventas, bienvenida y servicio.' },
      ] },
      { titulo: 'Delegación', bloques: [
        { p: 'Sumá gente para los DMs, para el soporte o para el servicio.' },
        { p: 'Una tarea está lista para pasársela a otro cuando:' },
        { lista: ['ya funciona', 'está escrita', 'la podés medir', 'otra persona la puede hacer igual de bien'] },
        { p: 'Si algo no funciona con vos, tampoco va a funcionar con un empleado. Arreglalo primero y después pasalo.' },
        { medida: 'Las tareas que ya no pasan por vos, cada una con un responsable y un número.' },
      ] },
      { titulo: 'Ads + Instagram', bloques: [
        { p: 'Ahora sí, poné más plata en anuncios, cuidando que el servicio no baje.' },
        { p: 'Traen más gente al mismo camino de Instagram. Antes de subir la inversión, fijate que tengas:' },
        { lista: ['una buena oferta', 'llamadas que terminan en venta', 'un servicio que da resultados', 'clientes que se quedan', 'algo para ofrecerles después'] },
        { medida: 'Subís la inversión solo mientras seguís cerrando igual y los clientes se siguen quedando.' },
      ] },
      { titulo: 'Capacidad y rentabilidad', bloques: [
        { p: 'Tenés que saber cuántos clientes más podés tomar sin que les empiece a ir peor.' },
        { p: 'También mirá cuánto te queda. Podés facturar el doble y ganar lo mismo, si se te va en anuncios y en equipo.' },
        { p: 'Anotá todos los meses cuánto entra, cuánto te sale traer un cliente y cuánto te cuesta el equipo.' },
        { medida: 'Dos números: cuántos clientes podés atender bien con el equipo de hoy, y cuánto te queda limpio por mes.' },
      ] },
      { titulo: 'Backend / LTV', bloques: [
        { p: 'El LTV es toda la plata que te deja un cliente desde que entra hasta que se va. Subirlo suele ser más fácil que salir a buscar clientes nuevos.' },
        { p: 'Mirá tres cosas:' },
        { lista: ['qué te compra después', 'cuánto tiempo se queda', 'qué necesita para seguir avanzando'] },
        { medida: 'Tu LTV: cuánto te deja en promedio cada cliente.' },
      ] },
    ],
    trampas: [
      { titulo: 'Seguir trabajando como autoempleado', bloques: [
        { p: 'El negocio creció, pero vos seguís igual que cuando tenías diez clientes. Querés estar en todo, controlar todo y resolver todo, y otra vez el límite son tus horas.' },
      ], frase: 'Saliste del gimnasio para no depender de tus horas, no te armes otro igual pero online.' },
      { titulo: 'Creer que facturar más ya es tener una empresa', bloques: [
        { p: 'Podés facturar $7k, $10k o $15k, pero si cada venta nueva te suma un problema nuevo, todavía te falta orden.' },
      ], frase: 'Te das cuenta de que es una empresa cuando entran diez clientes más y nadie corre.' },
    ],
    extra: [],
    senal: [
      { p: 'Vas bien en esta etapa cuando:' },
      { lista: ['sabés cuántos clientes van a entrar', 'las ventas se miden', 'el servicio tiene sus pasos escritos', 'los clientes se quedan', 'hay tareas que ya no hacés vos', 'tenés equipo donde hace falta', 'no tenés que estar en cada charla', 'crecés y el servicio sigue siendo bueno'] },
    ],
    siguiente: [],
    resumen: { problema: 'todo depende de vos', prioridad: 'procesos + capacidad + delegación + escala', trampa: 'seguir trabajando como autoempleado', objetivo: 'que el negocio pueda crecer sin que todo dependa de vos' },
    transicion: { de: 'Negocio', a: 'Empresa', p: 'Pasás de hacerlo todo vos a tener procesos y un equipo que lo sostiene.' },
    principio: ['No te hace falta hacer más cosas vos.', 'Necesitás armar una estructura.'],
  },
];

// El funnel de Instagram: va una vez por documento, en la etapa de hoy, antes de "Qué trabajar".
// La nota de abajo cambia por etapa (funnelNota).
window.FUNNEL = {
  p: 'Es el camino que hace una persona en tu Instagram, desde que te ve hasta que te compra. En las cuatro etapas es el mismo, cambia qué tan aceitado lo tenés.',
  pasos: [
    ['Contenido', 'Tus piezas e historias, para que te encuentre la persona correcta.'],
    ['Atención correcta', 'Frena porque siente que le hablás a ella.'],
    ['Confianza', 'Deja de verte como “otro coach más”.'],
    ['Conversación (DM)', 'Te escribe, o le escribís vos.'],
    ['Calificación (setting)', 'Con unas preguntas ves si la podés ayudar.'],
    ['Llamada / venta', 'Hablan y cerrás.'],
  ],
};

// Cómo viene creciendo el nicho en Latinoamérica. Cada número lleva su fuente: si se cambia un dato, se cambia la fuente.
window.MERCADO = [
  { kicker: 'Latinoamérica', dato: '735 millones', titulo: 'de dólares movieron las apps de fitness en Latinoamérica en 2025.',
    p: 'Para 2033 se estima que van a ser unos 1.900 millones. Es gente que ya paga por entrenar desde el celular.',
    barras: [['2025', 735, '735 millones'], ['2033, estimado', 1900, '1.900 millones']],
    fuente: 'Fuente: estimación de Grand View Research.' },
];
window.MERCADO_CIERRE = { titulo: 'La gente ya entrena y ya paga',
  p: ['Cada año hay más personas entrenando, y más personas acostumbradas a pagar por hacerlo desde el celular.',
    'Para que te elijan a vos primero te tienen que conocer, y eso pasa por tu contenido. De eso se trata este plan.'] };

// Qué canal usar y para qué. "cuando": qué le toca a cada etapa, de la 1 a la 4 (hoy = prioridad, si = usarlo, comp = complemento, no = todavía no).
window.CANALES = [
  { canal: 'Reels de Instagram', para: 'Que te descubran y te escriban por DM.', prioridad: 'En todas las etapas, sobre todo en la 1 y la 2.', nota: 'Hoy es lo que más gente nueva trae.', cuando: ['hoy', 'hoy', 'si', 'si'] },
  { canal: 'Historias y DMs', para: 'Convertir: pasar de la confianza a la llamada.', prioridad: 'En todas las etapas.', nota: 'Acá es donde se cierran los clientes.', cuando: ['hoy', 'hoy', 'hoy', 'hoy'] },
  { canal: 'Carruseles', para: 'Confianza, guardados y explicar algo a fondo.', prioridad: 'En todas las etapas.', nota: 'Es lo que más responden los que ya te siguen.', cuando: ['si', 'si', 'si', 'si'] },
  { canal: 'Anuncios en Meta e Instagram', para: 'Escalar lo que ya te funciona sin pagar.', prioridad: 'Desde la etapa 3.', nota: 'Solo cuando tu contenido ya te trae clientes.', cuando: ['no', 'no', 'hoy', 'hoy'] },
  { canal: 'YouTube, videos largos y Shorts', para: 'Autoridad, que te encuentren cuando buscan, y confianza profunda.', prioridad: 'Fuerte en las etapas 3 y 4, antes como complemento.', nota: 'Es más lento, pero lo que subís sigue sumando con el tiempo.', cuando: ['no', 'comp', 'hoy', 'hoy'] },
];
window.CANALES_ROTULO = { hoy: 'Tu prioridad hoy', si: 'Usalo', comp: 'Complemento', no: 'Todavía no' };

// El embudo de contenido (TOFU, MOFU, BOFU): va en el capítulo "Tu contenido", en todas las etapas.
// ejemplos: { f: formato, t: texto del ejemplo, img: '/roadmap/ejemplos/archivo.jpg', url: link a la publicación, ir: id de otra lámina del plan }. Con img se muestra la captura en vez del texto.
// Son publicaciones reales de clientes. Falta el texto o la captura de cada una.
window.EMBUDO = {
  clientes: 'Todos los ejemplos son de clientes nuestros.',
  intro: 'Un embudo es ancho arriba y angosto abajo. Arriba entra mucha gente que recién te conoce, y abajo llegan los pocos que están listos para pagarte. A cada parte le toca un contenido distinto.',
  siglas: 'TOFU, MOFU y BOFU son las siglas en inglés de arriba, medio y abajo del embudo (top, middle y bottom of funnel).',
  niveles: [
    { sigla: 'TOFU', lugar: 'Arriba del embudo', meta: 'Que te conozcan', quien: 'Gente que todavía no sabe que existís.', donde: 'Reels',
      que: ['Un tema que le interesa a mucha gente, contado para tu nicho. Si le sirve a cualquiera, te trae seguidores que nunca te van a comprar.',
        'Mirá qué videos ya funcionaron en tu nicho, tomá la idea y contala con lo que vos sabés.',
        'Cerrá regalando algo a cambio de un comentario, una rutina o una guía.'],
      medida: 'Cuánta gente que no te seguía vio el reel, y cuántos comentaron.',
      ejemplos: [{ f: 'Reel', t: 'Ejemplo 1', url: 'https://www.instagram.com/juancruz_fitness/reel/DbJkDpeB8cu/' },
        { f: 'Reel', t: 'Ejemplo 2', url: 'https://www.instagram.com/juancruz_fitness/reel/Dec4ppJPQTk/' },
        { f: 'Reel', t: 'Ejemplo 3', url: 'https://www.instagram.com/juancruz_fitness/reel/DZbH4jfODBW/' }] },
    { sigla: 'MOFU', lugar: 'Medio del embudo', meta: 'Que confíen en vos', quien: 'Gente que ya te sigue y te está mirando.', donde: 'Reels, publicaciones, historias y YouTube',
      que: ['Las frases que más te repiten por DM, en las llamadas y tus propios clientes. Agarrá una y mostrá por qué los está frenando.',
        'Cómo trabajás, paso a paso.',
        'Casos y resultados de tus asesorados.'],
      medida: 'Cuántos te responden las historias, y cuántos DMs te llegan de gente que ya te seguía.',
      ejemplos: [{ f: 'Reel', t: 'Ejemplo 1', url: 'https://www.instagram.com/juancruz_fitness/reel/DV4AZMIDjaQ/' },
        { f: 'Reel', t: 'Ejemplo 2', url: 'https://www.instagram.com/rex_coach/reel/DeIkH9XROWL/' },
        { f: 'Publicación', t: 'Ejemplo 3', url: 'https://www.instagram.com/p/DVHaHkukq8e/' },
        { f: 'Publicación', t: 'Ejemplo 4', url: 'https://www.instagram.com/p/Ddm6GVwgcak/' },
        { f: 'Historias', t: '3 secuencias completas', corto: 'Ver las 11', ir: 'historias-todas' }] },
    { sigla: 'BOFU', lugar: 'Abajo del embudo', meta: 'Que te escriban', quien: 'Gente que ya confía y está decidiendo.', donde: 'Historias, DM y algún reel',
      que: ['Un regalo a cambio de una palabra. La persona responde y ya tenés la charla abierta.',
        'Resultados de asesorados, con la captura.',
        'Una o dos veces por mes, una invitación directa a trabajar con vos.'],
      medida: 'Cuántos te responden, y cuántas de esas charlas terminan en llamada.',
      ejemplos: [{ f: 'Reel', t: 'Ejemplo 1', url: 'https://www.instagram.com/rex_coach/reel/DVuQcd-kbSj/' },
        { f: 'Publicación', t: 'Ejemplo 2', url: 'https://www.instagram.com/p/DaI_K6tRzOU/' },
        { f: 'Historias', t: 'Qué piden al final de cada secuencia', corto: 'Qué piden al final', ir: 'secuencia-1-5' }] },
  ],
  // Secuencias reales de historias de clientes, en orden. Las capturas están en /roadmap/ejemplos
  todas: { titulo: 'Once historias, tres secuencias', p: 'Son de clientes nuestros. Están de a una y en el orden en que se subieron, para que veas qué le va pasando al que las mira.' },
  // fotos: [archivo en /roadmap/ejemplos, qué es, qué le pasa al que la mira]. Cada una ocupa una lámina entera.
  secuencias: [
    {
      titulo: 'De la pregunta al pedido, en cinco historias',
      p: 'Cada una prepara la que sigue, y el pedido recién llega en la última.',
      mira: 'Mirá la quinta e imaginala sola, sin las otras cuatro. Sería un aviso más.',
      fotos: [
        ['historia-1', 'Pregunta', 'Contestar es tocar un botón. Pero al elegir “lo postergué”, ya lo admitió.'],
        ['historia-2', 'Problema', 'Ve que le pasa a la mayoría, y deja de pensar que es la única.'],
        ['historia-3', 'Prueba', 'Son mujeres que estaban como ella. Por primera vez se imagina ahí.'],
        ['historia-4', 'Invitación', 'Recién ahora le hablan de empezar. Si era la primera historia, la pasaba.'],
        ['historia-5', 'Pedido', 'Mandar una palabra no la compromete a nada, por eso la manda. Y con eso ya se abrió la charla.'],
      ],
    },
    {
      titulo: 'Arrancar por la frase que más escuchás',
      p: 'Tres historias para padres y madres que dicen que no tienen tiempo.',
      mira: 'Fijate que nadie le discute que no tiene tiempo. Le muestran a alguien igual que él, y cambia de idea solo.',
      fotos: [
        ['padres-1', 'La frase', 'La lee con su propia voz, porque la dijo esta semana.'],
        ['padres-2', 'La prueba', 'Otros padres entrenan menos de tres horas y progresan. Ya no puede decir que es por el tiempo.'],
        ['padres-3', 'El recurso', 'No hace falta convencerlo de nada, quiere ver cómo lo hacen.'],
      ],
    },
    {
      titulo: 'Dar ganas antes de mostrar el recurso',
      p: 'Primero intriga, después contexto, y al final la guía.',
      mira: 'Con la guía en la primera historia, hubiera sido un PDF más. Las ganas las pone el orden.',
      fotos: [
        ['rutina-1', 'Intriga', 'No entiende de qué está hablando, y por eso toca para ver la que sigue.'],
        ['rutina-2', 'Contexto', 'Otras ya lo están haciendo, y siente que se está perdiendo algo.'],
        ['rutina-3', 'El recurso', 'La pide porque venía con ganas desde la primera.'],
      ],
    },
  ],
  reels: {
    p: 'El reel tiene dos trabajos: traerte gente nueva y hacer que confíe. La venta pasa después, en las historias y en el DM, porque el que te conoció hace un minuto todavía no está para agendar.',
    pasos: ['Gancho: los primeros 3 segundos deciden si se queda.', 'Lo que prometiste en el gancho, sin vueltas.', 'Un regalo a cambio de un comentario: “comentá RUTINA y te la mando”.'],
    nota: 'Los carruseles sirven de complemento, por ejemplo para repetir una idea que ya te funcionó en un reel.',
    medida: 'Cada reel termina con un regalo, y anotás cuántos comentarios trajo.',
  },
  historias: {
    p: 'En las historias es donde te responden, y del que responde sale la charla por DM. Una semana completa se ve así:',
    semana: [['Lun', 'Un regalo a cambio de una palabra', 'BOFU'], ['Mar', 'Preguntas y respuestas', 'MOFU'], ['Mié', 'Invitación a trabajar con vos', 'BOFU'], ['Jue', 'Cómo trabajás, con resultados', 'MOFU'],
      ['Vie', 'Un regalo que resuelve un dolor puntual', 'BOFU'], ['Sáb', 'Video a cámara, sin edición, de 2 a 5 minutos', 'MOFU'], ['Dom', 'Resultados y tu vida real', 'MOFU']],
    reglas: ['Una secuencia por día, de 3 a 5 historias.', 'La primera es la que más importa.', 'Más texto que video.'],
    medida: 'Historias subidas al menos 6 días por semana, y cuántas respuestas trajeron.',
  },
  mezcla: {
    p: 'Cuánto publicar de cada parte depende de lo que te está pasando hoy:',
    casos: [['Recién arrancás, o te ve poca gente', 'De cada 10 reels, 8 para que te conozcan (TOFU) y 2 para que confíen (MOFU).'],
      ['Te ven y te comentan, pero nadie agenda', 'Al revés: de cada 10 reels, 8 para que confíen (MOFU) y 2 para que te conozcan (TOFU).'],
      ['Publicás cosas muy técnicas y te ven 500 personas', 'Subí los reels de arriba (TOFU), con temas más amplios de tu nicho.']],
    nota: 'La parte de abajo (BOFU) va siempre en las historias.',
  },
  youtube: {
    p: 'En YouTube la gente te busca. Es muy bueno para ganar autoridad y para que te encuentren a largo plazo: un video largo te sigue trayendo personas meses después de subirlo, y el que te miró 15 minutos llega a la charla confiando en vos. Por eso sirve arriba y en el medio del embudo.',
    ideal: ['Tutoriales más profundos.', 'Casos completos de asesorados.', 'Tu filosofía y tu método.'],
    que: ['Tu rutina, explicada ejercicio por ejercicio.', 'Un entrenamiento completo, de principio a fin.', 'Cómo armás el plan de un asesorado.', 'Las dudas que más te repiten por DM.'],
    nota: 'De cada video largo salen varios reels y Shorts: cortás las mejores partes y las subís.',
    medida: 'Un video largo cada una o dos semanas, y cuántos de los que te escriben te conocieron por YouTube.',
  },
  anuncios: {
    pasos: ['No empieces con anuncios.', 'Primero armá un sistema orgánico que convierta.', 'Después usá como anuncios los reels y carruseles que mejor te funcionaron.',
      'Los anuncios más naturales, estilo UGC, rinden mejor que los muy producidos.'],
  },
};

// Estrategias de DM: van en la etapa de hoy cuando es la 1 o la 2, después de "Qué trabajar".
window.DM = [
  { titulo: 'Los 4 tipos de DM', bloques: [
    { p: 'En Instagram se vende por DM. Hay cuatro tipos de charla, y algunas rinden mucho más que otras:' },
    { dimensiones: [
      ['Reactivo', 'Te escriben ellos. Hacé tus preguntas rápido, que el interés se enfría.'],
      ['Proactivo caliente', 'Le escribís a alguien que comentó, respondió una historia o te empezó a seguir. Es el que más te contestan.'],
      ['Proactivo frío', 'Le escribís a alguien que nunca interactuó. Es el más difícil.'],
      ['Seguimiento', 'Retomás una charla que quedó colgada.'],
    ] },
  ] },
  { titulo: 'Cómo se arma cada DM', bloques: [
    { sub2: 'Cuando te escriben a vos' },
    { preguntas: ['Agradecé corto y mostrale que lo entendés.', 'Preguntale por su situación.', 'Preguntale algo para saber si lo podés ayudar.', 'Decidí: seguís, cortás o agendás.'] },
    { sub2: 'Cuando escribís vos (recomendado)' },
    { preguntas: ['Nombrá lo que hizo, así ve que le estás escribiendo a él y no a cien más.', 'Contale que estás hablando con gente que está en una parecida. Deja de sentirse el único.', 'Preguntale si le está pasando ahora o si fue curiosidad. Como puede decir que no sin quedar mal, contesta.'] },
  ] },
  { titulo: 'Reglas de oro de los DMs', bloques: [
    { preguntas: ['No des la clase gratis por DM.', 'Hacé tus preguntas antes de ofrecer la llamada.', 'Si en 3 o 4 mensajes no hay un problema real y ganas de resolverlo, cortá con buena onda.', 'Contestá rápido, sobre todo en las primeras 2 horas.', 'Anotá tres números: conversaciones, llamadas y cierres.'] },
  ] },
];

// Introducción del roadmap (va en "Dónde estás")
window.ACLARACION = [
  { p: 'Lo que facturás sirve para ubicarte, pero no cuenta todo. Dos entrenadores pueden ganar $3.000 por mes, y uno llega con 15 asesorados online mientras el otro da clases de siete de la mañana a nueve de la noche.' },
  { p: 'Por eso en cada etapa miramos tres cosas:' },
  { dimensiones: [['Negocio', 'Qué tenés armado hoy.'], ['Adquisición y ventas', 'Cómo te llegan los clientes y cómo les vendés.'], ['Operación', 'Cómo los atendés y cuánto se quedan.']] },
];

// Destino: cómo se ve el final del camino (solo en las etapas que no son la última)
window.DESTINO = {
  titulo: 'Un negocio online real',
  p: 'Queremos que vivas de lo que estudiaste, con un negocio online que puedas manejar vos. Uno donde sepas:',
  pildoras: ['generar demanda', 'vender', 'medir', 'entregar', 'retener', 'optimizar', 'delegar', 'crecer'],
  sin: ['Sin dejar tu profesión.', 'Sin hacerte influencer.', 'Sin depender solo de que te recomienden.', 'Sin estar doce horas por día en el presencial.', 'Y sin pasarle a otro lo que todavía no entendés.'],
};

// Por qué se estancan (va en el resumen)
window.ESTANCAN = {
  lineas: ['Anuncios antes de tener una oferta que se vende.', 'Equipo antes de saber hacer el trabajo.', 'Automatizaciones antes de tener pasos claros.', 'Más clientes antes de que se queden los que ya tienen.', 'Contratar antes de conocer sus números.'],
  frase: 'Vas más rápido cuando resolvés bien lo que te toca en esta etapa.',
};

// La propuesta (va en la última etapa)
window.VEHICULO = {
  p: 'En DealMaker FIT ayudamos a entrenadores y nutricionistas a crear o hacer crecer un negocio online con su profesión. Trabajamos sobre:',
  pildoras: ['Fundaciones', 'Mini Brand Funnel', 'Adquisición', 'Ventas', 'Métricas', 'Backend', 'Retención', 'Procesos', 'Delegación'],
  promesa: 'Ayudamos a entrenadores y nutricionistas a crear o escalar un negocio online que gire alrededor de su profesión, con el objetivo de generar $5k al mes y construir las bases para seguir escalando.',
};

// Cierre: siguiente paso
// La idea que abre el plan y vuelve antes de agendar
window.PARADIGMA = {
  inicio: {
    titulo: 'Esto es mejor que cualquier mentoría promedio del mercado, y es gratis',
    p: ['La información está en todos lados, así que acá la tenés completa y ordenada para tu etapa. Aprovechala.',
      'Lo que cambia es cómo se aplica. Cada caso es un mundo, y llevarlo al tuyo con alguien al lado te hace crecer más rápido y te ahorra la curva de aprendizaje.'],
  },
  final: {
    titulo: 'La información ya la tenés',
    p: ['Es mejor que cualquier mentoría promedio del mercado, y te la llevás gratis.',
      'Ahora falta aplicarla a tu caso, con tus horarios, tu precio y la gente que ya te sigue. Cada caso es un mundo.'],
    solo: ['Por tu cuenta', 'Se puede, vas probando hasta encontrar qué te funciona a vos.'],
    con: ['Con nosotros', 'Lo aplicamos a tu caso, vas más rápido y te ahorrás la curva de aprendizaje.'],
  },
};

window.CIERRE = {
  titulo: 'Ya sabés en qué etapa estás. Ahora hay que moverse.',
  p: 'Este plan te muestra el camino. Lo que falta es mirar tu caso y ver:',
  lineas: ['Qué es lo que más te está frenando hoy.', 'Qué tenés que dejar de hacer.', 'Qué tenés que empezar a hacer.', 'Y en qué orden.'],
  pasos: ['Primero vemos en qué etapa estás.', 'Después buscamos qué te está frenando.', 'Y armamos los pasos para llegar a la que sigue.'],
};
