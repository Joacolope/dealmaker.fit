# Emails del embudo (borrador)

Solo emails, el WhatsApp va aparte. Están escritos con comas en vez de puntos y sin guiones largos.
Los recordatorios de la llamada (confirmación, 24 horas antes, 1 hora antes, 10 minutos antes y ausente) están aparte, en
`docs/EMAILS-recordatorios-ghl.md`, porque van en GHL. Los de este archivo no usan ningún dato de la cita, así que se pueden
mandar desde GHL o desde el sitio.

## Cómo usarlos

Cada secuencia arranca con un dato que el sitio ya le manda a GHL:

* **Secuencia 1, plan calificado (amarillo y verde del semáforo):** entra por el webhook de siempre (leads calificados del plan).
* **Secuencia 2, no califica (rojo del semáforo):** `tipo` = `plan-no-califica` o `aplicacion-no-califica`.
* **Secuencia 3, dejó el contacto y no terminó el quiz:** `tipo` = `plan-parcial`. Se corta si después llega como calificado o no calificado.
* **Secuencia 4, empezó a aplicar y no agendó:** `tipo` = `aplicacion-parcial` o `aplicacion-califica`. Se corta cuando agenda.
* **Secuencia 5, agendó la llamada:** arranca cuando agenda, son 18 emails en 72 horas. Se corta a la hora de la llamada.

Cuando alguien agenda, sale de las secuencias 1 y 4 y entra a la 5.

Para reemplazar antes de activar:

* `{{contact.first_name}}` es el nombre de la persona.
* `[LINK_PLAN]` es el plan de la persona, el sitio lo manda a GHL en el campo `roadmap_url`.
* `[LINK_LLAMADA]` hoy es `https://dealmakerconsulting.com/agenda`, cuando se publique la aplicación pasa a ser `https://dealmakerconsulting.com/aplicar`.
* `[LINK_QUIZ]` es `https://plan.dealmakerconsulting.com`.
* `[LINK_CASOS]` es `https://dealmakerconsulting.com/#casos`.
* La firma dice Rama, cambiala si firma otra persona.

Los casos que se nombran son los que ya están en la landing, con la misma frase, no se agregó ningún dato ni ninguna cifra.

---

## Secuencia 1: plan calificado (5 emails en 5 días)

Objetivo: que abra el plan, que lo use y que agende la llamada.

### 1.1 · Al instante

**Asunto:** tu plan, {{contact.first_name}}

Hola {{contact.first_name}}, acá tenés tu plan paso a paso para conseguir asesorados online con tu contenido,

[LINK_PLAN]

Te lo mando también por acá para que no se te pierda en el WhatsApp, guardalo

Un consejo, no lo leas entero de una, andá a la parte de tu etapa y hacé solo el primer paso esta semana, con eso ya estás adelante de la mayoría

Cualquier duda respondeme este mail, lo leo yo

Rama

### 1.2 · Día 1

**Asunto:** el error que veo todas las semanas

{{contact.first_name}}, te cuento el error que más veo en entrenadores y nutricionistas que publican seguido y no consiguen asesorados,

publican para otros colegas, no para su cliente

Técnica, estudios, términos que entiende un profe, y la persona que quiere bajar de peso o volver a entrenar sin dolor pasa de largo

Probá esto hoy, agarrá tu último contenido y preguntate, ¿esto se lo mandaría mi cliente ideal a un amigo?, si la respuesta es no, ya sabés qué cambiar

En tu plan está cómo armarlo, [LINK_PLAN]

Rama

### 1.3 · Día 2

**Asunto:** de la facultad a trabajar online

{{contact.first_name}}, quiero que veas el caso de Juan Cruz,

pasó de la facultad a trabajar online, y lo cuenta él mismo en un video corto

[LINK_CASOS]

Miralo pensando en una sola cosa, qué hizo distinto a lo que estás haciendo vos hoy

Rama

### 1.4 · Día 3

**Asunto:** "pero yo tengo pocos seguidores"

Me lo dicen casi todos, {{contact.first_name}},

y la respuesta es que el sistema no depende de cuántos seguidores tenés, depende de atraer a las personas correctas y abrir conversaciones con las que ya están interesadas en lo que ofrecés

Una cuenta chica y bien enfocada consigue clientes, una cuenta grande y sin foco junta likes

Por eso lo primero que trabajamos es el posicionamiento, a quién ayudás, qué problema resolvés y cómo lo decís

Si querés que lo veamos con tu cuenta adelante, agendá una llamada, [LINK_LLAMADA]

Rama

### 1.5 · Día 5

**Asunto:** ¿lo vemos juntos?

{{contact.first_name}}, ya tenés el plan, ahora hay dos caminos,

lo aplicás por tu cuenta, que se puede, o lo armamos juntos y te ahorrás meses de prueba y error

En la llamada miramos dónde estás hoy, qué te está frenando y qué haría yo en tu lugar, salís con claridad aunque después no sigamos trabajando

Elegí día y horario acá, [LINK_LLAMADA]

Rama

---

## Secuencia 2: no califica (4 emails en 3 semanas)

Objetivo: entregar el plan y mantener el contacto sin empujar la llamada.

### 2.1 · Al instante

**Asunto:** tu plan, {{contact.first_name}}

Hola {{contact.first_name}}, acá tenés tu plan paso a paso,

[LINK_PLAN]

Está pensado para la etapa en la que estás hoy, no hace falta que hagas todo, empezá por el primer paso y sostenelo dos semanas

Si mientras lo aplicás te trabás con algo, respondeme este mail y te doy una mano

Rama

### 2.2 · Día 4

**Asunto:** lo primero antes de publicar más

{{contact.first_name}}, antes de publicar más, definí esto en una frase,

a quién ayudás y con qué problema

"Ayudo a mujeres de más de 40 a volver a entrenar sin dolor" vende, "soy entrenador personal" no dice nada

Escribila, ponela en tu bio y hacé que tus próximos contenidos hablen solo de eso, vas a notar la diferencia en quién te empieza a escribir

Rama

### 2.3 · Día 10

**Asunto:** un contenido que abre conversaciones

{{contact.first_name}}, una idea simple para esta semana,

respondé en un video corto la pregunta que más te hacen tus alumnos o pacientes, tal cual te la hacen, con sus palabras

No hace falta editar ni tener luces, lo que importa es que la persona sienta que le estás hablando a ella

Al final pedile que te escriba si le pasa lo mismo, así de simple se abre una conversación

Rama

### 2.4 · Día 20

**Asunto:** ¿cómo venís?

{{contact.first_name}}, pasaron unas semanas desde que te mandé el plan,

contame cómo venís, qué probaste y dónde te trabaste, respondeme este mail con dos líneas y te digo por dónde seguiría yo

Y si tu situación cambió y ya estás trabajando con clientes, avisame, que ahí hay más para hacer

Rama

---

## Secuencia 3: dejó el contacto y no terminó el quiz (2 emails)

### 3.1 · A la hora

**Asunto:** te faltó un paso

{{contact.first_name}}, empezaste a pedir tu plan y quedó por la mitad,

son siete preguntas de un toque, menos de un minuto, y con eso te mando el plan de tu etapa

Terminalo acá, [LINK_QUIZ]

Rama

### 3.2 · Al día siguiente

**Asunto:** tu plan sigue esperando

{{contact.first_name}}, te lo recuerdo una sola vez más,

el plan es gratis y te muestra paso a paso cómo conseguir asesorados online con tu contenido, según dónde estás hoy

[LINK_QUIZ]

Si no te interesa no pasa nada, no te vuelvo a escribir por esto

Rama

---

## Secuencia 4: empezó a aplicar y no agendó (3 emails)

### 4.1 · A los 30 minutos

**Asunto:** te quedó pendiente elegir el horario

{{contact.first_name}}, vi que empezaste a pedir tu llamada y no llegaste a elegir día y horario,

te lleva un minuto, [LINK_LLAMADA]

Los horarios se van ocupando durante la semana, si ves uno que te sirve, tomalo

Rama

### 4.2 · Al día siguiente

**Asunto:** qué vemos en la llamada

{{contact.first_name}}, por si te quedó la duda de para qué sirve la llamada,

miramos tu situación de hoy, cuántos asesorados tenés, cómo los conseguís y cuánto tiempo te lleva, y te digo qué haría yo en tu lugar para conseguir más sin sumar horas

No es una charla genérica, es sobre tu caso

Elegí tu horario, [LINK_LLAMADA]

Rama

### 4.3 · Día 3

**Asunto:** ¿lo dejamos acá?

{{contact.first_name}}, última vez que te escribo por la llamada,

si ahora no es el momento, todo bien, quedate con el plan y seguí por tu cuenta

Si lo que te frenó fue una duda, respondeme este mail y te la contesto yo

Y si querés agendar, es acá, [LINK_LLAMADA]

Rama

---

## Secuencia 5: agendó la llamada (18 emails en 72 horas)

Objetivo: que llegue a la llamada, que llegue sabiendo cómo trabajamos y con las dudas más comunes ya resueltas.

Son 6 por día, si la llamada es antes de las 72 horas, GHL corta la secuencia a la hora de la cita.

Horarios sugeridos, día 1: al instante y cada 2 horas después. Días 2 y 3: 8:00, 10:30, 13:00, 15:30, 18:00 y 20:30.

### Día 1

#### 5.1 · Al instante

**Asunto:** qué va a pasar en tu llamada

{{contact.first_name}}, ya tenés tu llamada agendada, la confirmación con el día, la hora y el link te llega en otro mail,

acá te cuento qué va a pasar, miramos dónde estás hoy, qué te está frenando para conseguir asesorados online y qué haría yo en tu lugar

En estos días te voy a mandar varios mails cortos, cada uno con una idea, leelos, vas a llegar a la llamada con mucho más claro qué pedir

Rama

#### 5.2 · +2 horas

**Asunto:** traé estos 3 números

{{contact.first_name}}, para que la llamada rinda, traé tres números,

cuántos asesorados online tenés hoy, cuánto le cobrás por mes a cada uno, y cuántas horas por día trabajás en presencial

No hace falta que sean exactos, un estimado alcanza, con eso vemos en minutos dónde está el cuello de botella

Rama

#### 5.3 · +4 horas

**Asunto:** el problema no es lo que sabés

{{contact.first_name}}, la mayoría de los profesionales que llegan a la llamada saben muchísimo,

años de formación, cursos, experiencia con alumnos, y aun así siguen cambiando tiempo por plata

El problema no es el conocimiento, es no tener un sistema para convertirlo en negocio, una oferta clara, contenido que atrae a la persona correcta y un proceso para cerrar

Eso es lo que miramos en tu caso

Rama

#### 5.4 · +6 horas

**Asunto:** mirá este caso antes de la llamada

{{contact.first_name}}, te dejo el caso de Juan Cruz, pasó de la facultad a trabajar online,

lo cuenta él en un video corto, [LINK_CASOS]

Miralo antes de la llamada, y anotate qué parte se parece a tu situación, así arrancamos desde ahí

Rama

#### 5.5 · +8 horas

**Asunto:** "tengo pocos seguidores"

{{contact.first_name}}, si estás pensando que con tu cuenta no alcanza, leé esto,

el sistema no depende de cuántos seguidores tenés, depende de atraer a las personas correctas y generar conversaciones con las que ya están interesadas

Con una cuenta chica y bien enfocada se puede empezar a conseguir clientes, por eso trabajamos primero tu posicionamiento y tu mensaje

En la llamada lo vemos con tu cuenta adelante

Rama

#### 5.6 · +10 horas

**Asunto:** así trabajamos

{{contact.first_name}}, para que sepas cómo es trabajar con nosotros, son tres cosas,

chats 1 a 1, resolvés tus dudas de forma personalizada, conmigo y con mi equipo,

llamadas 1 a 1, revisamos tu oferta, tu contenido y tus ventas, y salís sabiendo qué hacer,

y contenido práctico, clases grabadas con procesos claros, para que salgas y los apliques

Nada de cursos para mirar y olvidar, es acompañamiento

Rama

### Día 2

#### 5.7 · 8:00

**Asunto:** primero, a quién le hablás

{{contact.first_name}}, el primer paso del sistema es el posicionamiento,

definir a quién ayudás, qué problema resolvés y cómo comunicar tu valor

Parece obvio y casi nadie lo tiene, el que le habla a todos compite por precio, el que le habla a uno solo cobra lo que vale

Pensá hoy en tu mejor asesorado, el que más resultados tuvo, ese es el punto de partida

Rama

#### 5.8 · 10:30

**Asunto:** encontró su nicho y duplicó sus clientes

{{contact.first_name}}, eso fue lo que le pasó a Joaco cuando dejó de hablarle a todo el mundo,

encontró su nicho y duplicó sus clientes, lo cuenta en video, [LINK_CASOS]

Es el mismo punto del mail de esta mañana, primero a quién, después todo lo demás

Rama

#### 5.9 · 13:00

**Asunto:** no hace falta bailar

{{contact.first_name}}, otra duda que aparece siempre, ¿tengo que volverme influencer?,

no

Tu contenido se apoya en lo que ya sabés como profesional, mostrar tu criterio, responder las dudas reales de tus clientes ideales y explicar cómo trabajás

No hace falta seguir tendencias ni mostrarte de una forma que te incomode, la idea es que te vean como el profesional que sos

Rama

#### 5.10 · 15:30

**Asunto:** contenido que abre conversaciones

{{contact.first_name}}, el segundo paso es el sistema de atracción,

una estructura para generar conversaciones con personas interesadas, sin depender solo de tus seguidores

La diferencia entre un contenido que junta likes y uno que trae consultas es chica, el segundo le habla a un problema puntual y le dice a la persona qué hacer después

En la llamada te muestro cómo se vería con tu contenido

Rama

#### 5.11 · 18:00

**Asunto:** estructuró su servicio y pudo cobrar más

{{contact.first_name}}, el caso de Nahue es para vos si sentís que cobrás poco,

estructuró su servicio y pudo cobrar más, no trabajó más horas, ordenó lo que ya hacía

Miralo acá, [LINK_CASOS]

Rama

#### 5.12 · 20:30

**Asunto:** una pregunta antes de la llamada

{{contact.first_name}}, respondeme este mail con una sola cosa,

¿cuál es la duda más grande que tenés hoy sobre conseguir asesorados online?

La leo antes de la llamada y arrancamos por ahí, así no perdemos tiempo

Rama

### Día 3

#### 5.13 · 8:00

**Asunto:** crecer sin sumar horas

{{contact.first_name}}, el tercer paso es el criterio de negocio,

ordenar procesos y métricas para que crezcas sin depender únicamente de tus horas

Si cada asesorado nuevo te suma una hora más de trabajo, tu techo ya está puesto, la idea es que el sistema crezca y tu agenda no

Rama

#### 5.14 · 10:30

**Asunto:** ¿cuánto tiempo me va a llevar?

{{contact.first_name}}, depende de tu punto de partida y de lo que quieras lograr, y eso lo vemos juntos en la llamada,

lo que sí te puedo decir es que el objetivo es armar algo que puedas sostener junto con tu trabajo actual, ordenado en procesos simples

No te vamos a pedir que dejes el presencial de un día para el otro

Rama

#### 5.15 · 13:00

**Asunto:** creció en vistas y en ventas

{{contact.first_name}}, el caso de Cris,

creció en vistas y ventas, y lanzó su mentoría, las dos cosas juntas, porque el contenido estaba pensado para vender y no solo para que lo vean

[LINK_CASOS]

Rama

#### 5.16 · 15:30

**Asunto:** 10 o 12 horas por día

{{contact.first_name}}, si trabajás 10 o 12 horas por día en presencial, ya sabés que por ahí no se crece más,

no quedan horas para sumar, y el día que no vas, no cobrás

El online no es para reemplazar todo mañana, es para que una parte de tus ingresos deje de depender de estar parado en la sala

Traé a la llamada cuántas de esas horas te gustaría recuperar

Rama

#### 5.17 · 18:00

**Asunto:** ¿y si arranco de cero en el online?

{{contact.first_name}}, si ya ejercés como profesional, sirve,

partimos de tu experiencia para definir a quién ayudás, qué problema resolvés y cómo ofrecerlo online

No necesitás tener clientes online ni una marca armada, eso es justamente lo que construimos, y tampoco tenés que hacerlo todo solo

Rama

#### 5.18 · 20:30

**Asunto:** para que la llamada salga bien

{{contact.first_name}}, falta poco para tu llamada, tres cosas para que salga bien,

conectate desde un lugar tranquilo, entrá dos minutos antes, y tené a mano los tres números que te pedí

El día, la hora y el link los tenés en el mail de confirmación, y si no vas a poder, reprogramá desde ahí así le dejás el lugar a otro

Nos vemos

Rama
