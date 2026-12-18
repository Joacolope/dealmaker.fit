// Contenido del Roadmap DealMaker FIT (fuente: ETAPAS.pdf). Para cambiar texto se toca solo este archivo.
// Bloques: {p}, {lista:[]}, {lineas:[]}, {grande}, {cita}, {cadena:[]}, {preguntas:[]}, {medida} (cómo se mide), {guion:[]} (mensaje modelo)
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

window.ETAPAS = [
  {
    n: 1, slug: 'tecnico', nombre: 'Coach Técnico', rango: '$0 – $1k / mes', c: 'menos-1000',
    funnelNota: 'Alcanza con la versión más simple: contenido para un nicho, conversaciones por DM y llamadas hechas por vos. Sin Ads.',
    corto: 'Sabés ejercer tu profesión. Todavía no sabés convertirla en un negocio online.',
    cita: '“Sé hacer mi trabajo, pero todavía no sé convertirlo en negocio.”',
    comoSeVe: [
      { p: 'Esta persona puede estar recién recibida. O puede tener varios años de experiencia profesional.' },
      { p: 'La diferencia no está necesariamente en cuánto sabe sobre nutrición, entrenamiento, kinesiología, osteopatía o rendimiento. Está en cuánto desarrolló la parte empresarial.' },
      { p: 'Normalmente:' },
      { lista: ['tiene pocos clientes;', 'trabaja principalmente de forma presencial;', 'intercambia tiempo por dinero;', 'depende de consultas o sesiones individuales;', 'todavía no tiene un nicho realmente definido;', 'no tiene una oferta validada;', 'no sabe vender con consistencia;', 'no tiene un proceso comercial;', 'genera poco o ningún contenido;', 'sabe que debería desarrollar algo online, pero no sabe cómo empezar.'] },
      { p: 'Puede tener conocimientos excelentes. Pero comercialmente está empezando.' },
    ],
    problema: [
      { p: 'El problema no es:' }, { cita: '“Necesito escalar.”' },
      { p: 'Todavía no hay nada para escalar. El problema es:' },
      { grande: 'NECESITO VALIDAR.' },
      { p: 'Validar que existe un mercado dispuesto a pagar por una solución concreta.' },
    ],
    prioridad: 'NICHO + OFERTA + PRIMEROS CLIENTES',
    prioridadBloques: [
      { p: 'Antes de pensar en:' },
      { lista: ['automatizaciones;', 'setters;', 'closers;', 'Ads;', 'equipos;', 'funnels complejos;'] },
      { p: 'necesita responder preguntas mucho más básicas.' },
      { preguntas: ['¿A quién ayudo?', '¿Qué problema resuelvo?', '¿Qué vendo?', '¿Cómo lo entrego?', '¿Por qué alguien pagaría por esto?'] },
    ],
    partes: [
      { titulo: 'Nicho', bloques: [
        { p: 'Definí una persona concreta en una sola frase.' },
        { p: 'No:' }, { cita: '“Ayudo a personas a mejorar su salud.”' },
        { p: 'Sí:' }, { cita: '“Ayudo a corredores amateurs que quieren mejorar rendimiento y recuperación.”' },
        { p: 'Si no entra en una frase, todavía no está definido. No es encerrarte para siempre. Es tener claridad suficiente para aprender del mercado.' },
        { medida: 'Tu nicho escrito en una sola frase: a quién ayudás y qué resultado busca.' },
      ] },
      { titulo: 'Oferta', bloques: [
        { p: 'Transformá tus sesiones en un proceso de 8 a 12 semanas con un resultado claro.' },
        { p: 'Dejá de vender:' },
        { lista: ['sesiones;', 'consultas;', 'horas.'] },
        { p: 'Y empezá a vender:' },
        { grande: 'UN PROCESO.' },
        { lineas: ['Problema.', 'Resultado.', 'Duración.', 'Metodología.', 'Precio.'] },
        { medida: 'Tu oferta escrita con esos cinco puntos, corta como para explicarla en un DM.' },
      ] },
      { titulo: 'Contenido en Instagram', bloques: [
        { p: 'Instagram es tu canal principal. Publicá 4 o 5 piezas por semana, solo para ese nicho. Y subí historias todos los días.' },
        { p: 'Tres tipos de pieza:' },
        { lista: ['dolores: lo que le pasa hoy a tu cliente;', 'errores: lo que está haciendo mal;', '“esto es para vos si…”: para que se sienta identificado.'] },
        { lineas: ['No para hacerte viral.', 'No para ser influencer.', 'No para llegar a 100.000 seguidores.'] },
        { p: 'Para que la persona correcta se frene, se sienta identificada y te escriba.' },
        { p: 'Las historias son donde más te responden: mostrá tu trabajo y hacé preguntas.' },
        { medida: '4 o 5 piezas por semana e historias todos los días, todo para tu nicho.' },
      ] },
      { titulo: 'Conversaciones', bloques: [
        { p: 'Respondé todos los comentarios y DMs el mismo día. E iniciá conversaciones con la gente que interactúa: quien comentó, respondió una historia o guardó un post.' },
        { p: 'Cada conversación te enseña algo que ningún curso te da:' },
        { lista: ['qué quiere realmente;', 'qué problema tiene;', 'qué ya intentó;', 'qué objeciones aparecen.'] },
        { p: 'Cómo escribir esos DMs está más adelante, en “Estrategias de DM”.' },
        { medida: 'Comentarios y DMs sin responder al final del día: cero.' },
      ] },
      { titulo: 'Meta de etapa', bloques: [
        { p: 'Conseguir tus primeros 5 a 10 clientes pagos desde Instagram.' },
        { p: 'No es construir una empresa enorme. Es conseguir evidencia.' },
        { lineas: ['Personas reales.', 'Pagando dinero real.', 'Por una solución real.'] },
        { p: 'Esos primeros clientes te muestran por qué compran, dónde falla tu servicio y qué resultado valoran.' },
        { medida: 'Clientes pagos conseguidos desde Instagram: de 5 a 10.' },
      ] },
    ],
    trampas: [
      { titulo: 'Estudiar eternamente', bloques: [
        { lineas: ['Otro curso.', 'Otra certificación.', 'Otra mentoría.', 'Otro video.', 'Otra semana esperando sentirte listo.'] },
        { p: 'Mientras tanto:' },
        { lineas: ['cero conversaciones.', 'cero ventas.', 'cero feedback del mercado.'] },
      ], frase: 'La preparación sin implementación se convierte en procrastinación sofisticada.' },
      { titulo: 'Contenido genérico', bloques: [
        { p: 'Publicar para todo el mundo:' },
        { lineas: ['Tips sueltos.', 'Frases motivacionales.', 'Rutinas y recetas para cualquiera.'] },
        { p: 'Nadie se siente identificado. Entonces nadie te escribe.' },
      ], frase: 'Si le hablás a todos, no le vendés a nadie.' },
    ],
    extra: [
      { titulo: 'Lo que no necesitás', bloques: [{ p: 'Más teoría antes de moverte.' }] },
      { titulo: 'Lo que necesitás', bloques: [{ lineas: ['Más implementación.', 'Más conversaciones.', 'Más contenido.', 'Más ofertas.', 'Más clientes reales.', 'Más feedback.'] }] },
    ],
    senal: [
      { p: 'Sabés que estás saliendo de Coach Técnico cuando:' },
      { lista: ['definiste tu nicho en una frase;', 'tenés una oferta de 8 a 12 semanas;', 'publicás piezas e historias en Instagram todas las semanas para ese nicho;', 'ya vendiste online;', 'trabajaste con tus primeros 10 clientes;', 'dejaste de preguntarte si alguien pagaría.'] },
      { p: 'Porque ya pagaron.' },
    ],
    siguiente: [
      { p: 'Tu objetivo ahora es dejar de vender de manera aislada. Ya validaste. Ahora necesitás:' },
      { grande: 'REPETIBILIDAD.' },
    ],
    resumen: { problema: 'validación', prioridad: 'nicho + oferta + primeros clientes', trampa: 'estudiar eternamente y publicar contenido genérico', objetivo: 'tener primeras ventas online + primeros 10 clientes' },
    transicion: { de: 'Profesión', a: 'Oferta', p: 'De saber hacer algo a saber vender una solución.' },
    principio: ['Un Coach Técnico no necesita obsesionarse con contratar equipo.', 'Necesita clientes.'],
  },

  {
    n: 2, slug: 'crecimiento', nombre: 'Coach en Crecimiento', rango: '$1k – $3k / mes', c: '1000-3000',
    funnelNota: 'Es el eje del negocio: cada paso tiene que estar definido y medido. Todavía sin Ads.',
    corto: 'Ya validaste que alguien está dispuesto a pagarte online. Ahora necesitás convertir ventas aisladas en un sistema.',
    cita: '“Ya validé que puedo vender online, pero todavía no tengo previsibilidad.”',
    comoSeVe: [
      { p: 'Este profesional ya tiene algo funcionando. Tiene:' },
      { lista: ['nicho relativamente definido;', 'oferta;', 'primeros clientes;', 'experiencia;', 'ventas online;', 'cierta validación.'] },
      { p: 'Puede vender, por ejemplo:' },
      { lista: ['programas trimestrales;', 'acompañamientos;', 'coaching;', 'servicios digitales;', 'procesos de $200, $300, $500 o tickets similares.'] },
      { p: 'El problema es que todavía hay mucho desorden.' },
      { sub: 'Puede estar en dos escenarios' },
      { sub2: 'Escenario A · Ya vende online' },
      { p: 'Pero:' },
      { lista: ['factura inconsistentemente;', 'algunos meses vende y otros no;', 'no sabe exactamente por qué;', 'publica contenido genérico;', 'no conoce sus métricas;', 'no tiene un proceso comercial definido;', 'depende mucho de sí mismo;', 'su servicio puede ser mediocre;', 'consigue clientes, pero pierde muchos.'] },
      { sub2: 'Escenario B · Tiene un negocio presencial estancado' },
      { p: 'Puede tener:' },
      { lista: ['muchos clientes;', 'años de experiencia;', 'reputación;', 'buen conocimiento técnico.'] },
      { p: 'Pero llegó al techo del modelo. Más ingresos significan:' },
      { grande: 'MÁS HORAS.' },
      { lineas: ['Más pacientes.', 'Más sesiones.', 'Más tiempo dentro del consultorio o gimnasio.'] },
      { p: 'Sabe que necesita desarrollar la parte online. Pero todavía no sabe cómo convertir toda su experiencia en un sistema digital.' },
    ],
    problema: [
      { p: 'Ya no necesita responder:' }, { cita: '“¿Alguien pagaría por esto?”' },
      { p: 'Eso ya está validado. Ahora necesita responder:' },
      { grande: '“¿CÓMO HAGO PARA QUE ESTO OCURRA DE MANERA CONSISTENTE?”' },
    ],
    prioridad: 'CONVERTIR VENTAS AISLADAS EN SISTEMA.',
    prioridadBloques: [],
    partes: [
      { titulo: 'Mini Brand Funnel', bloques: [
        { p: 'Armá el recorrido completo en Instagram, de la primera pieza de contenido a la venta:' },
        { cadena: ['Contenido', 'Atención', 'Confianza', 'DM', 'Calificación', 'Llamada'] },
        { p: 'No es una marca gigantesca. Es una marca personal pequeña, específica y comercialmente útil.' },
        { p: 'No necesitás ser famoso. Necesitás crear:' },
        { grande: 'DEMANDA.' },
        { medida: 'Podés decir qué hacés hoy en cada uno de los seis pasos. El paso que no podés explicar es el que no existe.' },
      ] },
      { titulo: 'Contenido con intención comercial', bloques: [
        { p: 'El 70% de tu contenido, piezas e historias, tiene que abrir conversaciones.' },
        { p: 'El contenido deja de ser:' }, { cita: '“Hoy tengo que subir algo.”' },
        { p: 'Cada pieza trabaja algo que acerca a tu cliente a una decisión:' },
        { lista: ['problemas;', 'errores;', 'creencias;', 'objeciones;', 'casos;', 'resultados.'] },
        { p: 'Y le da un motivo para escribirte.' },
        { medida: 'De cada 10 piezas, 7 abren conversación: un comentario, una respuesta a historia o un DM.' },
      ] },
      { titulo: 'Generación de conversaciones', bloques: [
        { p: 'Dejá de esperar a que alguien te escriba. Poné una meta semanal de DMs iniciados y cumplila.' },
        { p: 'A quién escribirle primero:' },
        { lista: ['quien comentó;', 'quien respondió una historia;', 'quien guardó un post.'] },
        { p: 'Usá las historias todos los días para abrir DMs: preguntas, encuestas y cajas de preguntas.' },
        { p: 'Y respondé rápido, sobre todo en las primeras 2 horas.' },
        { medida: 'DMs iniciados por semana contra tu meta. Respuesta en menos de 2 horas.' },
      ] },
      { titulo: 'Setting', bloques: [
        { p: 'No todo el que responde necesita una llamada. Antes de agendar, hacé 4 o 5 preguntas simples de calificación.' },
        { p: 'Tenés que saber:' },
        { lista: ['si tiene un problema real;', 'si tiene fit con tu oferta;', 'si tiene intención de resolverlo ahora.'] },
        { p: 'Si en 3 o 4 mensajes no aparece un problema real con intención, cortá educadamente.' },
        { medida: 'Tus 4 o 5 preguntas escritas. Nadie llega a una llamada sin haberlas respondido.' },
      ] },
      { titulo: 'Ventas', bloques: [
        { p: 'Hacé vos todas las llamadas. Todavía no delegues el cierre.' },
        { p: 'Antes de pasárselo a otra persona tenés que saber:' },
        { lista: ['diagnosticar;', 'hacer preguntas;', 'comprender objeciones;', 'presentar tu solución;', 'hacer seguimiento;', 'cerrar.'] },
        { medida: 'Llamadas de venta hechas por vos: todas.' },
      ] },
      { titulo: 'Métricas básicas', bloques: [
        { p: 'Dejá de dirigir el negocio por sensaciones. Anotá todas las semanas:' },
        { cadena: ['Conversaciones', 'Llamadas', 'Show rate', 'Cierres', 'Ticket'] },
        { p: 'Con un registro simple alcanza.' },
        { medida: 'Los cinco números anotados todas las semanas.' },
      ] },
      { titulo: 'Servicio', bloques: [
        { p: 'Mejorá la experiencia para generar mejores resultados. Esos resultados alimentan tu contenido.' },
        { grande: 'TENER CLIENTES NO SIGNIFICA TENER UN BUEN NEGOCIO.' },
        { p: 'Un servicio genérico y con poco seguimiento destruye:' },
        { lista: ['resultados;', 'testimonios;', 'retención;', 'reputación.'] },
        { medida: 'Cada cliente que termina te deja un resultado medible y un testimonio para publicar.' },
      ] },
    ],
    trampas: [
      { titulo: 'Pensar que el problema es falta de alcance', bloques: [
        { p: 'Entonces busca:' },
        { lista: ['más seguidores;', 'viralidad;', 'videos con millones de views;', 'tendencias;', 'automatizaciones;', 'delegar.'] },
        { p: 'Pero todavía no tiene un sistema comercial claro.' },
      ], frase: 'Más alcance sobre un sistema desordenado genera más desorden.' },
      { titulo: 'Delegar demasiado pronto', bloques: [
        { lineas: ['“Necesito un setter.”', '“Necesito un closer.”', '“Necesito automatizar.”'] },
        { p: 'Pero él mismo todavía no domina:' },
        { lista: ['abrir conversaciones;', 'vender;', 'calificar;', 'medir.'] },
      ], frase: 'No podés controlar aquello que todavía no entendés.' },
    ],
    extra: [],
    senal: [
      { p: 'Sabés que dejaste de ser simplemente un Coach en Crecimiento cuando podés explicar:' },
      { lineas: ['de dónde vienen tus clientes;', 'cuántas conversaciones necesitás;', 'cómo las calificás;', 'cómo vendés;', 'cuánto convertís;', 'y qué variable necesitás mejorar.'] },
      { p: 'Dejás de decir:' }, { cita: '“Este mes vendí bastante.”' },
      { p: 'Y empezás a decir:' }, { cita: '“Mi sistema produjo X conversaciones, Y llamadas y Z ventas.”' },
    ],
    siguiente: [
      { p: 'Ahora necesitás convertir:' },
      { cadena: ['Sistema', 'Previsibilidad'] },
    ],
    resumen: { problema: 'inconsistencia', prioridad: 'convertir ventas aisladas en sistema', trampa: 'perseguir viralidad y querer delegar demasiado pronto', objetivo: 'tener un sistema que genera conversaciones y ventas de forma más predecible' },
    transicion: { de: 'Oferta', a: 'Sistema', p: 'De conseguir clientes ocasionales a poder generar demanda.' },
    principio: ['Un Coach en Crecimiento no necesita construir una empresa enorme.', 'Necesita previsibilidad.'],
  },

  {
    n: 3, slug: 'emprendedor', nombre: 'Coach Emprendedor', rango: '$3k – $5k / mes', c: '3000-5000',
    funnelNota: 'El funnel es el mismo. Lo medís de punta a punta y recién ahí le sumás Ads encima.',
    corto: 'Ya existe un negocio. Ahora necesitás previsibilidad, mejores números, retención y una operación más eficiente.',
    cita: '“Tengo un negocio online. Ahora necesito optimizarlo.”',
    comoSeVe: [
      { p: 'Acá ya existe un negocio. No solamente una profesión monetizada ocasionalmente. El Coach Emprendedor tiene:' },
      { lista: ['nicho validado;', 'oferta validada;', 'clientes;', 'adquisición;', 'ventas;', 'métricas;', 'Mini Brand Funnel;', 'experiencia comercial.'] },
      { p: 'Ya comprobó que puede conseguir clientes online.' },
      { sub: 'La presencialidad ya no es una necesidad' },
      { p: 'Puede seguir atendiendo presencialmente. Pero porque quiere. No porque el negocio dependa económicamente de eso. Idealmente, la dependencia de presencialidad es:' },
      { grande: 'PRÁCTICAMENTE INEXISTENTE.' },
      { p: 'Esto le da más libertad sobre:' },
      { lista: ['horarios;', 'ubicación;', 'capacidad;', 'cantidad de clientes;', 'forma de entregar el servicio.'] },
    ],
    problema: [
      { p: 'La pregunta ya no es:' }, { cita: '“¿Cómo consigo mi primer cliente?”' },
      { p: 'Ni siquiera:' }, { cita: '“¿Cómo consigo clientes?”' },
      { p: 'La pregunta empieza a ser:' },
      { grande: '“¿CÓMO HAGO ESTE NEGOCIO MÁS PREDECIBLE, RENTABLE Y EFICIENTE?”' },
    ],
    prioridad: 'PREVISIBILIDAD + RETENCIÓN + BACKEND + DELIVERY.',
    prioridadBloques: [],
    partes: [
      { titulo: 'Sistema comercial predecible', bloques: [
        { p: 'Sabé cuántas conversaciones de Instagram necesitás por mes para llegar a tu meta.' },
        { p: 'Se calcula hacia atrás:' },
        { cadena: ['Objetivo', 'Ventas', 'Llamadas', 'Conversaciones', 'Contenido'] },
        { lineas: ['Si necesitás 5 ventas, ¿cuántas llamadas?', 'Si necesitás 20 llamadas, ¿cuántas conversaciones calificadas?', 'Si necesitás 50 conversaciones, ¿cuánto contenido y cuántos DMs?'] },
        { p: 'El negocio se transforma en una ecuación.' },
        { medida: 'Un número: las conversaciones de Instagram que necesitás por mes.' },
      ] },
      { titulo: 'Retención + Backend', bloques: [
        { p: 'Creá continuidad para que el cliente no se vaya después del primer programa.' },
        { preguntas: ['¿Cuánto tiempo se queda un cliente?', '¿Por qué se va?', '¿Qué resultado busca después?'] },
        { p: 'La respuesta a la tercera es tu oferta de continuidad.' },
        { p: 'Una referencia para trabajar: unos 30 clientes activos por mes, siempre que puedas sostenerlos con calidad.' },
        { medida: 'Porcentaje de clientes que siguen con vos después del primer programa.' },
      ] },
      { titulo: 'Delivery', bloques: [
        { p: 'Documentá y estandarizá el proceso de entrega.' },
        { p: 'Más clientes con una mala entrega no es escala. Es un problema más grande.' },
        { p: 'Escribí paso a paso:' },
        { lista: ['onboarding;', 'seguimiento;', 'comunicación;', 'medición de resultados;', 'renovación.'] },
        { medida: 'El proceso de entrega escrito: otra persona podría seguirlo sin preguntarte.' },
      ] },
      { titulo: 'Ads', bloques: [
        { p: 'Empezá a testear Ads solo cuando el sistema orgánico ya convierte aceptablemente.' },
        { p: 'Los Ads no salvan un negocio que no vende. Se usan para:' },
        { grande: 'AMPLIFICAR ALGO QUE YA FUNCIONA.' },
        { cadena: ['Orgánico', 'Validación', 'Ads'] },
        { p: 'Van encima del mismo funnel de Instagram: más gente entra al contenido y a los DMs que ya convierten.' },
        { medida: 'Antes de poner un dólar: cuántas conversaciones orgánicas terminan en llamada y cuántas llamadas en venta.' },
      ] },
      { titulo: 'Delegación inicial', bloques: [
        { p: 'Primero delegá setting o soporte. No la venta.' },
        { p: 'Y solo cuando el proceso ya esté:' },
        { lineas: ['entendido;', 'documentado;', 'probado.'] },
        { medida: 'Una tarea delegada, con su proceso escrito y un número para controlarla.' },
      ] },
    ],
    trampas: [
      { titulo: 'Pensar que el único problema es “falta de clientes”', bloques: [
        { p: 'El profesional llega a $3k–$5k. Entonces piensa:' }, { cita: '“Necesito el doble de leads.”' },
        { p: 'Pero quizás el verdadero problema es:' },
        { lista: ['mala retención;', 'mala entrega;', 'ticket bajo;', 'poca continuidad;', 'mala capacidad operativa.'] },
      ], frase: 'Más adquisición no arregla un backend roto.' },
      { titulo: 'Crecer más rápido que la capacidad', bloques: [
        { lineas: ['20 clientes.', '30 clientes.', '40 clientes.'] },
        { p: 'Pero el servicio empieza a destruirse. El cliente siente menos acompañamiento. Los resultados bajan. La retención cae. La reputación empeora.' },
      ], frase: 'Escalar adquisición antes de escalar la entrega puede destruir aquello que te hizo crecer.' },
    ],
    extra: [],
    senal: [
      { p: 'Sabés que estás consolidando esta etapa cuando:' },
      { lista: ['generás $3k–$5k de manera relativamente predecible;', 'la presencialidad dejó de ser una dependencia;', 'Instagram te genera conversaciones todos los meses;', 'conocés tus principales métricas;', 'tenés proceso comercial;', 'mejoraste la retención;', 'existe backend;', 'el servicio mantiene calidad;', 'ya no necesitás estar todo el día en Instagram para vender.'] },
    ],
    siguiente: [
      { p: 'Ahora el problema cambia otra vez. Ya no se trata únicamente de construir un negocio. Se trata de construir:' },
      { grande: 'UNA EMPRESA.' },
    ],
    resumen: { problema: 'optimización', prioridad: 'previsibilidad + retención + backend + delivery', trampa: 'pensar que el único problema es “falta de clientes”', objetivo: 'negocio más predecible, con mejor retención y menos dependencia de estar todo el día en Instagram' },
    transicion: { de: 'Sistema', a: 'Negocio', p: 'De vender consistentemente a controlar adquisición, ventas, retención y operación.' },
    principio: ['Un Coach Emprendedor no necesita llenar su agenda indiscriminadamente.', 'Necesita optimizar.'],
  },

  {
    n: 4, slug: 'empresario', nombre: 'Coach Empresario', rango: '+$5k / mes', c: 'mas-5000',
    funnelNota: 'El funnel es el mismo. Lo opera un equipo y los Ads lo escalan.',
    corto: 'El negocio funciona. Ahora necesitás que pueda seguir creciendo sin que absolutamente todo dependa de vos.',
    cita: '“El negocio funciona. Ahora necesito que deje de depender completamente de mí.”',
    comoSeVe: [
      { p: 'El Coach Empresario ya tiene una máquina comercial validada. Tiene:' },
      { lista: ['oferta;', 'nicho;', 'posicionamiento;', 'adquisición;', 'ventas;', 'delivery;', 'backend;', 'métricas;', 'clientes;', 'cash flow.'] },
      { p: 'Ya no necesita comprobar que su modelo funciona. Ahora necesita conseguir que funcione:' },
      { grande: 'MEJOR.' },
      { p: 'Y con menos dependencia de su presencia directa.' },
      { sub: 'El cambio de identidad' },
      { p: 'En las primeras etapas la pregunta es:' }, { cita: '“¿Cómo puedo hacer esto?”' },
      { p: 'En esta etapa empieza a ser:' }, { cita: '“¿Quién debería hacer esto y cómo tiene que funcionar?”' },
      { p: 'Ese es el cambio:' },
      { cadena: ['Profesional', 'Operador', 'Dueño'] },
    ],
    problema: [
      { p: 'Puede estar facturando bien. Pero seguir siendo el cuello de botella.' },
      { lineas: ['Responde todos los mensajes.', 'Hace todas las ventas.', 'Atiende todos los clientes.', 'Corrige todos los problemas.', 'Supervisa absolutamente todo.'] },
      { p: 'Tiene un negocio. Pero el negocio todavía depende de su energía.' },
    ],
    prioridad: 'PROCESOS + CAPACIDAD + DELEGACIÓN + ESCALA.',
    prioridadBloques: [],
    partes: [
      { titulo: 'Procesos', bloques: [
        { p: 'Documentá las tareas clave: ventas, onboarding y entrega.' },
        { p: 'Dejá de depender de:' }, { cita: '“Yo sé cómo hacerlo.”' },
        { p: 'Lo que hoy está en tu cabeza tiene que quedar escrito para que otra persona lo ejecute.' },
        { medida: 'Tres procesos escritos: ventas, onboarding y entrega.' },
      ] },
      { titulo: 'Delegación', bloques: [
        { p: 'Sumá personas en setting, soporte o entrega.' },
        { p: 'Delegá una tarea cuando:' },
        { lista: ['ya funciona;', 'está documentada;', 'se puede medir;', 'otra persona puede hacerla con calidad.'] },
        { p: 'El equipo aparece para aumentar capacidad. No para esconder problemas.' },
        { medida: 'Tareas que ya no pasan por vos, cada una con un responsable y un número.' },
      ] },
      { titulo: 'Ads + Instagram', bloques: [
        { p: 'Escalá la adquisición manteniendo la calidad del sistema.' },
        { p: 'Los Ads amplían el mismo funnel de Instagram. Solo cuando ya existen:' },
        { lista: ['buena oferta;', 'conversión;', 'buena entrega;', 'retención;', 'backend.'] },
        { medida: 'Subís la inversión solo mientras se sostienen la tasa de cierre y la retención.' },
      ] },
      { titulo: 'Capacidad y rentabilidad', bloques: [
        { p: 'Sabé cuántos clientes más podés tomar sin que baje el resultado.' },
        { p: 'La pregunta:' }, { cita: '“¿Cuántos clientes puedo conseguir?”' },
        { p: 'pasa a ser:' }, { cita: '“¿Cuántos clientes puedo atender manteniendo el estándar?”' },
        { p: 'Y facturar más no es ganar más: mirá el margen, el costo de adquisición y el costo del equipo.' },
        { medida: 'Dos números: clientes activos máximos con el equipo actual y margen mensual.' },
      ] },
      { titulo: 'Backend / LTV', bloques: [
        { p: 'Aumentá el valor de cada cliente en el tiempo. Dejá de mirar solo la primera compra y mirá:' },
        { grande: 'EL VALOR COMPLETO DE LA RELACIÓN.' },
        { lineas: ['Qué compra después.', 'Cuánto tiempo se queda.', 'Qué siguiente nivel necesita.'] },
        { medida: 'LTV: cuánto te deja un cliente desde que entra hasta que se va.' },
      ] },
    ],
    trampas: [
      { titulo: 'Seguir operando como autoempleado', bloques: [
        { p: 'El negocio ya necesita estructura empresarial. Pero el fundador sigue actuando como en Etapa 2.' },
        { lineas: ['Quiere estar en todo.', 'Controlar todo.', 'Resolver todo.'] },
        { p: 'Entonces su tiempo vuelve a convertirse en el límite.' },
      ], frase: '' },
      { titulo: 'Confundir facturación con empresa', bloques: [
        { lineas: ['$7k.', '$10k.', '$15k.'] },
        { p: 'Pero si cada venta adicional multiplica el caos, todavía falta estructura.' },
      ], frase: 'Una empresa no es solamente un negocio que factura más. Es un sistema capaz de absorber crecimiento.' },
    ],
    extra: [],
    senal: [
      { p: 'El Coach Empresario empieza a consolidarse cuando:' },
      { lista: ['existe adquisición predecible;', 'el sistema comercial está medido;', 'la entrega tiene procesos;', 'la retención está controlada;', 'existen tareas delegadas;', 'existe equipo cuando es necesario;', 'el fundador dejó de ser indispensable en cada interacción;', 'el negocio mantiene calidad mientras crece.'] },
    ],
    siguiente: [],
    resumen: { problema: 'dependencia del fundador', prioridad: 'procesos + capacidad + delegación + escala', trampa: 'seguir comportándose como autoempleado', objetivo: 'que el negocio pueda crecer sin que absolutamente todo dependa de vos' },
    transicion: { de: 'Negocio', a: 'Empresa', p: 'De depender del fundador a construir procesos, equipo y capacidad.' },
    principio: ['Un Coach Empresario no necesita hacer más cosas personalmente.', 'Necesita construir estructura.'],
  },
];

// El funnel de Instagram: va una vez por documento, en la etapa de hoy, antes de "Qué trabajar".
// La nota de abajo cambia por etapa (funnelNota).
window.FUNNEL = {
  p: 'Todo este roadmap gira alrededor de un solo recorrido adentro de Instagram: el Mini Brand Funnel. No cambia de una etapa a la otra. Se profesionaliza.',
  pasos: [
    ['Contenido', 'Piezas e historias. Atrae a la persona correcta.'],
    ['Atención correcta', 'Se detiene porque se siente identificada.'],
    ['Confianza', 'Deja de verte como “otro coach más”.'],
    ['Conversación (DM)', 'Sale del scroll y te escribe, o le escribís vos.'],
    ['Calificación (setting)', 'Filtrás quién vale la pena.'],
    ['Llamada / venta', 'Cierre.'],
  ],
};

// Estrategias de DM: van en la etapa de hoy cuando es la 1 o la 2, después de "Qué trabajar".
window.DM = [
  { titulo: 'Los 4 tipos de DM', bloques: [
    { p: 'En Instagram la venta pasa por el DM. Hay cuatro tipos de conversación y no rinden igual:' },
    { dimensiones: [
      ['Reactivo', 'Ellos te escriben. Calificá rápido.'],
      ['Proactivo caliente', 'Gente que comentó, respondió historias o guardó. Es el que mejor tasa de respuesta tiene.'],
      ['Proactivo frío', 'Gente que no interactuó. Es el más difícil.'],
      ['Seguimiento', 'Reactivar conversaciones que se enfriaron.'],
    ] },
  ] },
  { titulo: 'Cómo se arma cada DM', bloques: [
    { sub2: 'Reactivo · te escriben' },
    { preguntas: ['Agradecimiento corto + empatía.', 'Pregunta de contexto.', 'Pregunta de calificación.', 'Decidir: seguir, cortar o agendar.'] },
    { sub2: 'Proactivo · escribís vos (recomendado)' },
    { guion: ['“Hola [nombre], vi que [comentaste / respondiste / guardaste] sobre [tema].', 'Justo estos días estoy hablando con gente que está en una situación parecida.', '¿Te está pasando algo de eso ahora o fue más de curiosidad?”'] },
  ] },
  { titulo: 'Reglas de oro de los DMs', bloques: [
    { preguntas: ['No des información gratuita larga en el DM.', 'Calificá antes de ofrecer la llamada.', 'Si en 3 o 4 mensajes no hay problema real + intención, cortá educadamente.', 'Respondé rápido, sobre todo las primeras 2 horas.', 'Llevá un registro simple: conversaciones → llamadas → cierres.'] },
  ] },
];

// Introducción del roadmap (va en "Dónde estás")
window.ACLARACION = [
  { p: 'La facturación sirve para ubicar aproximadamente cada etapa. Pero no es lo único que importa. Dos profesionales pueden facturar $3.000 por mes y tener negocios completamente diferentes.' },
  { p: 'Por eso DealMaker FIT analiza cada etapa desde tres dimensiones:' },
  { dimensiones: [['Negocio', 'Qué estructura construiste.'], ['Adquisición y ventas', 'Cómo conseguís y convertís clientes.'], ['Operación', 'Cómo entregás, retenés y hacés crecer el negocio.']] },
];

// Destino: cómo se ve el final del camino (solo en las etapas que no son la última)
window.DESTINO = {
  titulo: 'Un negocio online real',
  p: 'DealMaker FIT no busca simplemente enseñarte a ganar dinero por internet. El objetivo es construir un profesional capaz de transformar aquello para lo que se formó en un negocio online real. Un negocio donde pueda:',
  pildoras: ['generar demanda', 'vender', 'medir', 'entregar', 'retener', 'optimizar', 'delegar', 'crecer'],
  sin: ['Sin abandonar su profesión.', 'Sin necesitar convertirse en influencer.', 'Sin depender solamente de referidos.', 'Sin tener que trabajar presencialmente doce horas por día.', 'Y sin delegar las partes fundamentales del negocio antes de entenderlas.'],
};

// Por qué se estancan (va en el resumen)
window.ESTANCAN = {
  lineas: ['Publicidad antes de validar.', 'Delegación antes de dominar.', 'Automatización antes de tener procesos.', 'Escala antes de tener retención.', 'Equipo antes de tener números.'],
  frase: 'La velocidad no viene de saltarte los fundamentos. Viene de dominar rápidamente lo que corresponde a tu etapa.',
};

// La propuesta (va en la última etapa)
window.VEHICULO = {
  p: 'DealMaker FIT está diseñado para ayudar a profesionales de la salud deportiva a crear o escalar un negocio online alrededor de su profesión. Trabajando sobre:',
  pildoras: ['Fundaciones', 'Mini Brand Funnel', 'Adquisición', 'Ventas', 'Métricas', 'Backend', 'Retención', 'Procesos', 'Delegación'],
  promesa: 'Ayudamos a profesionales de la salud deportiva a crear o escalar un negocio online que gire alrededor de su profesión, con el objetivo de generar $5k al mes y construir las bases para seguir escalando.',
};

// Cierre: siguiente paso
window.CIERRE = {
  titulo: 'Identificar tu etapa no cambia el negocio.',
  p: 'Leer este roadmap puede ayudarte a identificar tu etapa. Pero lo que cambia el negocio es saber:',
  lineas: ['cuál es hoy tu cuello de botella;', 'qué deberías dejar de hacer;', 'qué deberías empezar a hacer;', 'y en qué orden.'],
  pasos: ['Primero identificamos tu etapa.', 'Después diagnosticamos tu principal problema.', 'Y finalmente construimos el plan para llegar a la siguiente.'],
};
