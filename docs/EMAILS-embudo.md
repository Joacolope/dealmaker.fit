# Emails del embudo (borrador, propuesta de copies)

Solo emails, el WhatsApp va aparte. Con comas en vez de puntos y sin guiones largos.
Salen por Resend desde el sitio. Los recordatorios con día, hora y link de la llamada van en GoHighLevel, en `docs/EMAILS-recordatorios-ghl.md`.

**Cómo cambiar un copy:** se edita acá y se corre `node herramientas/armar-emails.js`, que arma lo que manda el sitio.
Cada email es el título con su número, la línea de asunto y el texto. Lo que está en cursiva es nota interna, no se manda.

Campos: `{{nombre}}` es el primer nombre. `[LINK_PLAN]`, `[LINK_LLAMADA]`, `[LINK_QUIZ]` y `[LINK_CASOS]` se convierten en un link
con su texto ("Abrir mi plan", "Elegir día y horario", "Terminar mi plan" y "Ver los casos").
`{{frena}}` es lo que marcó en el quiz que hoy lo frena, solo existe en la secuencia 1 (si falta, ese párrafo no sale).
Si la persona no dejó un nombre válido, el email sale sin nombre. El pie con el link de baja se agrega solo.

Los casos son los que ya están en la landing, con la misma frase. No hay cifras de ingresos.

## Dónde está cada ángulo

| Ángulo | Emails |
|---|---|
| 1. Te meten en la misma bolsa | 1.3, 5.5 |
| 2. Años de estudio y te vendés igual que cualquiera | 1.3, 5.5 |
| 3. El pibe de 20 que sabe menos y gana más | 1.3, 5.15 |
| 4. Contenido de problemas, no educativo | 1.2, 2.2, 5.10 |
| 5. Mostrar el físico no trae asesorados | 1.2, 5.8 |
| 6. Llega gente sin plata | 1.2, 5.10 |
| 7. Programas de $47 o $97 | 5.9 |
| 8. Planes escalera y combos | 5.4 |
| 9. Escalar sin trabajar 10 o 12 horas | 1.5, 5.7 |
| 10. Ver a otros construir lo que querés | 1.5, 2.4, 5.12 |
| 11. Vivir de tu pasión | 1.6, 2.4, 5.15 |
| 12. Entra un asesorado y se va otro | 5.12 |
| 13. Seguís con el trabajo fijo | 2.3, 5.7 |
| 14. Amás entrenar, odiás vender | 2.3, 5.14 |
| 15. Un mes bueno y dos malos | 1.6, 3.2, 5.12 |
| 16. Muchos clientes, cobrás barato | 1.4, 5.11 |
| 17. Se te van al segundo o tercer mes | 5.5 |
| 18. Quemaste plata en anuncios | 4.2, 5.9 |
| 19. Piedras a otros mentores | 4.2, 5.3 |
| 20. En Latam nadie paga caro | 1.4, 5.11 |

---

## Secuencia 1: pre-booking, amarillo y verde (6 emails en 10 días)

Terminó el quiz y todavía no agendó. Se corta si agenda o si empieza la aplicación.

### 1.1 · A los 5 minutos

*Entrega y bienvenida*

**Asunto:** tu plan, {{nombre}}

Hola {{nombre}}, acá tenés tu plan para conseguir asesorados online con tu contenido,

[LINK_PLAN]

En el quiz me marcaste que hoy te frena esto, {{frena}}, así que leelo con eso en la cabeza

Si te llevás una sola idea que sea esta, no necesitás hacer todo, necesitás hacer lo que toca en tu etapa, el que está arrancando y se pone a hacer lo del que ya factura fuerte se funde de cansancio

Andá directo a "Qué tenés que trabajar", en la parte de tu etapa, y elegí un solo punto para esta semana

Respondeme este mail con cuál elegiste, así sé por dónde venís

Rama

PD, mañana te mando un ejercicio de 10 minutos para saber por qué te miran y no te escriben

### 1.2 · A las 25 horas

*Valor y profundización, ángulos 4, 5 y 6*

**Asunto:** te miran, pero no te compran

{{nombre}}, en tu plan el contenido es el primer paso del recorrido, este es el ejercicio para aplicarlo hoy,

abrí tus últimos 9 posteos y ponele a cada uno una letra, E si enseña algo, F si muestra tu físico, P si habla de un problema de tu cliente

Si te da casi todo E y F, ahí está la respuesta, el que enseña junta guardados, el que muestra el físico junta felicitaciones de otros entrenadores, y el que escribe pregunta el precio y desaparece

Un ejemplo, "cómo hacer bien una sentadilla" lo guarda el que ya entrena solo, "entrenás hace un año y tu cuerpo sigue igual" lo siente el que necesita a alguien como vos

Mismo conocimiento tuyo, otra persona del otro lado

Hacé la cuenta y respondeme con tu número, ¿cuántas P te dieron?

Rama

PD, el plan por si lo perdiste, [LINK_PLAN]

### 1.3 · Día 3, 10:00

*Caso, ángulos 1, 2 y 3*

**Asunto:** el pibe de 20 que sabe menos que vos

{{nombre}}, vos estudiaste años, pagaste certificaciones, tenés alumnos con resultados,

y en Instagram te ven en la misma bolsa que al que promete bajar 5 kilos en un mes, mientras un pibe de 20 que sabe la mitad tiene la agenda llena

No te gana por saber, te gana porque se entiende a quién ayuda

Joaco es el ejemplo, encontró su nicho y duplicó sus clientes, lo cuenta él en un video corto

Fijate si hoy, en una frase, podés decir a quién ayudás y con qué, si te cuesta, probablemente a tu cliente también le cueste entenderlo

[LINK_CASOS]

Rama

PD, si querés que armemos esa frase juntos, respondeme "frase" y te cuento cómo es la llamada

### 1.4 · Día 5, 10:00

*Objeción principal, ángulos 16 y 20*

**Asunto:** "acá nadie paga eso"

{{nombre}}, es la frase que más caro le sale a un entrenador,

en Argentina nadie paga caro, en Latam no hay plata, mi gente no puede

Y con esa idea cobrás barato, te llenás de clientes para llegar a fin de mes, y terminás con la agenda explotada y la misma plata

Ahora comparalo, "rutina y dieta por WhatsApp" contra "12 semanas para volver a entrenar sin dolor de espalda, con seguimiento y un plan que se ajusta a vos"

Es el mismo entrenador y el mismo cliente, lo primero se compara por precio, lo segundo no tiene con qué compararse

En la llamada miramos cómo está armada tu oferta y qué le falta para que se entienda lo que vale

[LINK_LLAMADA]

Rama

PD, si pensás "pero mi caso es distinto", justamente para eso es 1 a 1

### 1.5 · Día 7, 10:00

*Urgencia suave, ángulos 9 y 10*

**Asunto:** una semana después

{{nombre}}, hace una semana me pediste el plan, en estos días vimos tres cosas,

que el contenido que enseña no es el que vende, que si no se entiende a quién ayudás te comparan por precio, y que el problema no es el país, es la oferta

Ahora la parte incómoda, si seguís con 10 o 12 horas por día en presencial, el tiempo para armar esto no va a aparecer solo, y el otro coach, ese que ves construir el negocio que vos decís que querés, sigue avanzando

Las llamadas son 1 a 1, por eso hay pocos horarios por semana y se van ocupando

Elegí el tuyo ahora que lo tenés fresco

[LINK_LLAMADA]

Rama

PD, no hace falta que tengas todo ordenado para venir, para eso es la llamada

### 1.6 · Día 10, 10:00

*Último empujón, ángulos 11 y 15*

**Asunto:** ¿seguís interesado?

{{nombre}}, te lo pregunto directo,

¿seguís queriendo conseguir asesorados online, o lo dejamos para más adelante?

Las dos respuestas están bien, elegiste esto porque te apasiona, y vivir de eso con un mes bueno y dos malos cansa a cualquiera

Respondeme "sí" y te digo cuál sería tu primer paso, o "más adelante" y no te escribo más por la llamada

Rama

PD, si ya lo tenés decidido, elegí horario directo, [LINK_LLAMADA]

---

## Secuencia 2: no califica, rojo (4 emails en 3 semanas)

Entrega el plan y sube el nivel de conciencia, sin empujar la llamada.

### 2.1 · A los 30 minutos

**Asunto:** tu plan, {{nombre}}

Hola {{nombre}}, acá tenés tu plan paso a paso,

[LINK_PLAN]

Está pensado para la etapa en la que estás hoy, no hace falta que hagas todo, empezá por el primer paso y sostenelo dos semanas

Si te trabás con algo, respondeme este mail

Rama

### 2.2 · Día 4, 10:00

*Ángulo 4*

**Asunto:** dejá de enseñar gratis

{{nombre}}, el error más común del que arranca es subir contenido para que otros entrenadores digan "qué bien explica",

tu cliente no quiere una clase, quiere sentir que alguien entiende lo que le pasa

En vez de "3 ejercicios para la espalda", probá "por qué te sigue doliendo la espalda aunque entrenes"

Mismo tema, otra persona del otro lado, la primera la mira un colega, la segunda la mira alguien que necesita ayuda

Hacé uno esta semana y fijate quién te escribe

Rama

### 2.3 · Día 10, 10:00

*Ángulos 13 y 14*

**Asunto:** amás entrenar gente, odiás vender

{{nombre}}, le pasa a casi todos,

te encanta el momento en que a un alumno le sale algo que no podía, y te incomoda el momento de decirle cuánto sale

Entonces no lo ofrecés, o lo ofrecés pidiendo perdón, y el trabajo fijo sigue ahí porque el coaching no alcanza para largarlo

Vender no es convencer a nadie, es preguntar bien, escuchar, y decir "con esto te puedo ayudar, se trabaja así y sale tanto"

Practicalo esta semana con una sola persona, aunque te diga que no

Rama

### 2.4 · Día 20, 10:00

*Ángulos 10 y 11*

**Asunto:** ¿cómo venís?

{{nombre}}, pasaron unas semanas desde que te mandé el plan,

vivir de lo que te gusta no es una frase de taza, hay gente que empezó donde estás vos y hoy lo hace, y la diferencia casi nunca es el talento, es que un día dejaron de mirar cómo lo hacían otros

Contame qué probaste y dónde te trabaste, dos líneas alcanzan, y te digo por dónde seguiría yo

Rama

---

## Secuencia 3: dejó el contacto y no terminó el quiz (2 emails)

Se corta apenas lo termina.

### 3.1 · A la hora

**Asunto:** te faltó un paso

{{nombre}}, empezaste a pedir tu plan y quedó por la mitad,

son siete preguntas de un toque, y con eso te mando el plan de tu etapa

[LINK_QUIZ]

Rama

### 3.2 · Día 1, 10:00

*Ángulo 15*

**Asunto:** un mes bueno, dos malos

{{nombre}}, si nunca sabés cuánto vas a ganar el mes que viene, el plan es para vos,

te muestra paso a paso cómo conseguir asesorados online con tu contenido, para no depender de que justo este mes te recomienden

Es gratis y te falta un minuto, [LINK_QUIZ]

Si no te interesa todo bien, no te vuelvo a escribir por esto

Rama

---

## Secuencia 4: empezó a aplicar y no agendó (3 emails)

Se corta cuando agenda.

### 4.1 · A los 30 minutos

**Asunto:** te quedó pendiente elegir el horario

{{nombre}}, empezaste a pedir tu llamada y no llegaste a elegir día y horario,

te lleva un minuto, [LINK_LLAMADA]

Rama

### 4.2 · Día 1, 10:00

*Ángulos 18 y 19*

**Asunto:** entiendo si desconfiás

{{nombre}}, capaz ya le pagaste a alguien que te vendió una plantilla y un grupo de Telegram,

o quemaste plata en anuncios y lo único que llegó fueron curiosos

Es lógico que lo pienses dos veces

Por eso la llamada es sobre tu caso, miramos cuántos asesorados tenés, cómo los conseguís y qué te está frenando, y te digo qué haría yo, si no te podemos ayudar te lo digo también

[LINK_LLAMADA]

Rama

### 4.3 · Día 3, 10:00

**Asunto:** ¿lo dejamos acá?

{{nombre}}, última vez que te escribo por la llamada,

si ahora no es el momento, todo bien

Si lo que te frenó fue una duda, respondeme este mail

Y si querés agendar, es acá, [LINK_LLAMADA]

Rama

---

## Secuencia 5: Hammer Them, agendó la llamada (18 emails en 72 horas)

El 5.1 sale al agendar, después uno cada 2 horas ese día (hasta 6) y 6 por día los siguientes, a las 9, 11, 13, 15, 17 y 19, hora de la persona.
Ninguno sale de noche ni en la última hora antes de la llamada. Si agenda tarde, los que no entraron ese día pasan al siguiente.
Si la llamada es antes y no entran todos, el último siempre es el 5.18.

### 5.1 · Día 1, al instante

*Confirmación y qué esperar*

**Asunto:** listo, tu llamada está agendada

{{nombre}}, ya tenés tu llamada, el día, la hora y el link te llegan en otro mail,

va a ser una charla sobre tu caso, no una clase, vemos dónde estás hoy, qué te está frenando y cuál sería el camino para vivir de tus asesorados online

De acá a la llamada te voy a mandar varios mails cortos, cada uno responde una duda que tienen casi todos los que agendan

Hacé una sola cosa ahora, buscá el mail con el link y aceptá la invitación en tu calendario

Rama

PD, si no lo ves, fijate en spam o en promociones, y pasalo a tu bandeja principal

### 5.2 · Día 1

*Cómo prepararse*

**Asunto:** traé estos 3 números

{{nombre}}, la diferencia entre una llamada buena y una charla linda son tres números,

cuántos asesorados online tenés hoy, cuánto le cobrás por mes a cada uno, y cuántas horas por día trabajás en presencial

Con eso vemos en minutos dónde está el problema, porque no es lo mismo tener 3 asesorados y necesitar que te conozcan, que tener 20 y cobrar poco

En la llamada vamos en este orden, tu situación, qué querés lograr, qué te frena, y si te podemos ayudar, cómo sería

Anotalos ahora en el celular, un estimado alcanza

Rama

### 5.3 · Día 1

*Objeción 1, "ya le pagué a alguien y no me sirvió", ángulo 19*

**Asunto:** ya le pagué a un mentor y no pasó nada

{{nombre}}, si te pasó, tiene sentido que vengas con desconfianza,

hay mentores que te venden 80 horas de clases, un grupo con 300 personas y un "metele que se puede", y a los dos meses estás igual, con más apuntes

Casi nunca falla la información, falla que nadie mira tu caso, tu perfil, tu oferta, el chat en el que el cliente te dejó en visto

Por eso acá se trabaja 1 a 1, y por eso la llamada es para ver si tiene sentido, no para convencerte

Pensá qué fue lo que faltó la vez anterior y contámelo en la llamada, es lo primero que quiero escuchar

Rama

PD, si nunca le pagaste a nadie, mejor, preguntá igual quién va a mirar tu caso, eso vale para cualquiera que te quiera vender

### 5.4 · Día 1

*Caso, ángulo 8*

**Asunto:** básico, premium y full

{{nombre}}, si tu oferta es una lista de planes, uno con rutina, otro con rutina y dieta, otro con todo, le estás pidiendo al cliente que se arme el tratamiento,

y cuando no entiende la diferencia elige el más barato

Un médico no te ofrece tres combos, te dice qué necesitás

Nahue lo cambió, estructuró su servicio y pudo cobrar más

Mirá su video y fijate si tu oferta hoy es un programa o un menú

[LINK_CASOS]

Rama

### 5.5 · Día 1

*El método, ángulos 1, 2 y 17*

**Asunto:** cómo trabajamos

{{nombre}}, estudiaste años y te vendés igual que cualquier coach de Instagram, eso no se arregla con otro curso,

se arregla con cuatro cosas en orden, una oferta que se entienda, contenido que atraiga a la persona correcta, una forma de vender que no te incomode, y un servicio que haga que se queden, porque si se van al segundo mes estás siempre empezando de cero

Se hace así, chats 1 a 1 para tus dudas, llamadas 1 a 1 donde revisamos lo tuyo, y clases cortas con procesos claros, para salir y aplicar

Antes de la llamada pensá cuál de las cuatro es la más floja hoy, vamos a empezar por ahí

Rama

### 5.6 · Día 1

*Expectativas realistas*

**Asunto:** lo que no va a pasar en la llamada

{{nombre}}, para que vengas tranquilo, esto no va a pasar,

no te voy a prometer un número, no te voy a decir que es fácil, y no te voy a presionar para que decidas algo que no te cierra

Lo que sí, vas a salir sabiendo cuál es el problema principal de tu negocio hoy y qué paso toca primero, trabajemos juntos o no

Si no te podemos ayudar te lo digo ahí mismo

A cambio te pido una sola cosa, hablame de cómo están las cosas de verdad, con los números que tengas, aunque no te gusten

Rama

### 5.7 · Día 2

*Objeción 2, "no tengo tiempo", ángulos 9 y 13*

**Asunto:** no tengo tiempo para esto

{{nombre}}, 10 o 12 horas por día en la sala, o un trabajo fijo que no podés largar porque el coaching todavía no te da,

claro que no tenés tiempo, y ese es el problema a resolver, no la excusa

Hacé la cuenta, cada hora nueva en presencial te paga una vez, un sistema para conseguir asesorados online te lleva horas ahora y te sirve todos los meses

No se trata de dejar todo mañana, se trata de sacar las primeras 3 o 4 horas por semana y usarlas en lo que mueve la aguja

Mirá tu semana y marcá esas horas, en la llamada vemos en qué usarlas

Rama

PD, si te enfermás una semana, ¿cuánto dejás de cobrar?, esa respuesta también traela

### 5.8 · Día 2

*Testimonio, ángulo 5*

**Asunto:** Joaco duplicó sus clientes así

{{nombre}}, Joaco encontró su nicho y duplicó sus clientes,

fijate el orden, primero el nicho, después los clientes

La mayoría hace lo contrario, sube una foto en cuero para que se note que sabe, junta likes de gente que entrena igual, y el cliente la ve y piensa "yo nunca voy a llegar a eso"

El que te va a pagar no se quiere ver a vos, se quiere ver a sí mismo

Mirá el video de Joaco y pensá quién sería tu persona

[LINK_CASOS]

Rama

### 5.9 · Día 2

*Errores antes de la llamada, ángulos 7 y 18*

**Asunto:** no hagas esto antes de la llamada

{{nombre}}, tres errores que se repiten cuando alguien se entusiasma y quiere arrancar ya,

lanzar un programa de $47 o $97 porque parece más fácil, para vivir de eso necesitás venderle a muchísima gente todos los meses

poner plata en anuncios sin una oferta clara, se te llena el WhatsApp de curiosos

y pagar otra certificación, saber más no arregla que no se entienda lo que vendés

Si estabas por hacer alguna de las tres, frená hasta que hablemos, y traela anotada

Rama

### 5.10 · Día 2

*Valor denso, ángulos 4 y 6*

**Asunto:** guardate esta estructura

{{nombre}}, esta la podés usar hoy, sirve para un reel, una historia o un carrusel,

primero lo que le pasa, con sus palabras, "entrenás hace un año y seguís igual"

después por qué le pasa, algo que no sea culpa suya, "nadie te ajustó el plan desde el primer mes"

después el cambio, qué haría distinto alguien que sabe, sin dar la rutina completa

y al final una sola invitación, "si te pasa esto escribime PLAN"

El que llega por un tip gratis busca otro tip gratis, el que llega porque describiste lo que le pasa pregunta cómo se trabaja, y recién después cuánto sale

Escribí uno con tu cliente en la cabeza y traelo a la llamada, lo miramos juntos

Rama

### 5.11 · Día 2

*Objeción 3, "si cobro más se me van", ángulos 16 y 20*

**Asunto:** ¿y si subo el precio y se van todos?

{{nombre}}, tenés muchos clientes, no te rinde, e igual te da miedo cobrar más, porque en Latam nadie paga caro,

hacé esta cuenta con tus números, si cobrás el doble y se te va la mitad, ganás lo mismo con la mitad del trabajo

No digo que mañana dupliques el precio, digo que el miedo casi nunca se compara con la cuenta

Lo que hace que alguien pague más no es el país, es entender qué le vas a resolver, en cuánto tiempo y cómo

Traé tu precio de hoy a la llamada y vemos qué tendría que cambiar para que suba

Rama

### 5.12 · Día 2

*Por qué ahora, ángulos 10, 12 y 15*

**Asunto:** ¿hace cuánto que estás igual?

{{nombre}}, pensalo un segundo, ¿hace cuánto que facturás más o menos lo mismo?

entra un asesorado y se va otro, un mes bueno y dos malos, y mientras tanto ves a otros coaches construir el negocio que vos decís que querés

No es que trabajes poco, es que cada cliente nuevo depende de la suerte, de una recomendación, de un reel que justo pegó

Agendaste por algo, si esta llamada no cambia nada, dentro de un año la pregunta es la misma

Escribí en una línea qué querés que sea distinto en 6 meses, va a ser lo primero que te pregunte

Rama

### 5.13 · Día 3

*Resumen*

**Asunto:** si leíste uno solo, que sea este

{{nombre}}, te resumo lo importante de estos días,

tu contenido tiene que hablar del problema de tu cliente, no de lo que vos sabés

tu oferta tiene que ser un programa con un resultado, no una lista de planes

tu precio depende de que se entienda lo que resolvés, no del país

y nada de eso se sostiene si seguís metiendo horas en presencial para llegar a fin de mes

¿Cuál de las cuatro te hizo más ruido?, anotala, arrancamos por esa

Rama

### 5.14 · Día 3

*Última objeción, "no sirvo para vender", ángulo 14*

**Asunto:** amo entrenar gente, odio vender

{{nombre}}, si te pasa, tenés más a favor de lo que creés,

lo que odiás no es vender, es sentirte un pesado, y se siente así cuando mandás el precio y rezás

Pensá en la primera clase con un alumno nuevo, le preguntás qué le duele, qué quiere lograr, qué probó antes, y le decís qué necesita

Eso ya es vender bien, solo que en el gimnasio lo hacés gratis y sin darte cuenta

En la llamada fijate cómo te pregunto yo, vas a ver que no hay magia, y después lo podés usar con los tuyos

Rama

### 5.15 · Día 3

*Prueba social, ángulos 3 y 11*

**Asunto:** también arrancaron con dudas

{{nombre}}, no me creas a mí, miralos a ellos,

Juan Cruz pasó de la facultad a trabajar online

Cris creció en vistas y ventas, y lanzó su mentoría

Martín ordenó sus objetivos y empezó a vender más

Son casos distintos, cada uno con su punto de partida, y no hace falta ser el pibe de 20 que la rompe en Instagram para vivir de lo que te apasiona

Elegí el que más se parezca a vos y mirá ese, con uno alcanza

[LINK_CASOS]

Rama

### 5.16 · Día 3

*Dudas de último momento*

**Asunto:** ¿te quedó alguna duda?

{{nombre}}, es normal que a esta altura aparezca el "¿y si no es para mí?", "¿y si todavía no estoy listo?",

no hace falta estar listo, la llamada existe para averiguar si tiene sentido, y si no lo tiene te lo digo

Lo único que no sirve es quedarte con la duda y no venir

Respondeme este mail con lo que te esté dando vueltas, una línea alcanza, y llego a la llamada con la respuesta

Rama

### 5.17 · Día 3

*Preparación mental*

**Asunto:** pensá en esto antes de entrar

{{nombre}}, antes de la llamada tomate cinco minutos sin el celular,

imaginá un martes cualquiera dentro de un año, a qué hora te levantás, cuántas horas entrenás gente, cuántos asesorados online tenés, qué hacés con la tarde

Ahora mirá tu martes de hoy

La distancia entre los dos es de lo que vamos a hablar, no de reels ni de algoritmos

Escribí las dos versiones en un papel y tenelo a mano

Rama

PD, si decidís con tu pareja o con un socio, contale hoy, así pueden pensarlo juntos

### 5.18 · Siempre el último

*Final, corto y directo*

**Asunto:** nos vemos en la llamada

{{nombre}}, se viene tu llamada,

lugar tranquilo, buena conexión, los tres números a mano, y entrá dos minutos antes

El link está en el mail de confirmación, y si no vas a poder, reprogramá desde ahí así le dejás el lugar a otro

Te espero

Rama
