# Emails del embudo (borrador, propuesta de copies)

Solo emails, el WhatsApp va aparte. Con comas en vez de puntos y sin guiones largos.
Salen por Resend desde el sitio. Los recordatorios con día, hora y link de la llamada van en GoHighLevel, en `docs/EMAILS-recordatorios-ghl.md`.

**Cómo cambiar un copy:** se edita acá y se corre `node herramientas/armar-emails.js`, que arma lo que manda el sitio.
Cada email es el título con su número, la línea de asunto y el texto. Lo que está en cursiva es nota interna, no se manda.

Campos: `{{nombre}}` es el primer nombre. `[LINK_PLAN]`, `[LINK_LLAMADA]`, `[LINK_QUIZ]` y `[LINK_CASOS]` se convierten en un link
con su texto ("Abrir mi plan", "Elegir día y horario", "Terminar mi plan" y "Ver los casos").
Si la persona no dejó un nombre válido, el email sale sin nombre. El pie con el link de baja se agrega solo.

Los casos son los que ya están en la landing, con la misma frase. No hay cifras de ingresos.

## Dónde está cada ángulo

| Ángulo | Emails |
|---|---|
| 1. Te meten en la misma bolsa | 1.3, 5.3 |
| 2. Años de estudio y te vendés igual que cualquiera | 1.3, 5.3 |
| 3. El pibe de 20 que sabe menos y gana más | 1.3, 5.5 |
| 4. Contenido de problemas, no educativo | 1.2, 2.2, 5.7 |
| 5. Mostrar el físico no trae asesorados | 1.2, 5.8 |
| 6. Llega gente sin plata | 1.2, 5.9 |
| 7. Programas de $47 o $97 | 5.10 |
| 8. Planes escalera y combos | 5.11 |
| 9. Escalar sin trabajar 10 o 12 horas | 1.5, 5.16 |
| 10. Ver a otros construir lo que querés | 1.5, 2.4 |
| 11. Vivir de tu pasión | 2.4, 5.4 |
| 12. Entra un asesorado y se va otro | 5.13 |
| 13. Seguís con el trabajo fijo | 2.3, 5.16 |
| 14. Amás entrenar, odiás vender | 2.3, 5.17 |
| 15. Un mes bueno y dos malos | 3.2, 5.13 |
| 16. Muchos clientes, cobrás barato | 1.4, 5.15 |
| 17. Se te van al segundo o tercer mes | 5.14 |
| 18. Quemaste plata en anuncios | 4.2, 5.17 |
| 19. Piedras a otros mentores | 4.2, 5.6 |
| 20. En Latam nadie paga caro | 1.4, 5.15 |

---

## Secuencia 1: plan calificado, amarillo y verde (5 emails en 5 días)

Se corta si agenda o si empieza la aplicación.

### 1.1 · A los 30 minutos

**Asunto:** tu plan, {{nombre}}

Hola {{nombre}}, acá tenés tu plan paso a paso para conseguir asesorados online con tu contenido,

[LINK_PLAN]

Guardalo así no se te pierde

Un consejo, no lo leas entero de una, andá a la parte de tu etapa y hacé solo el primer paso esta semana, con eso ya estás adelante de la mayoría

Cualquier duda respondeme este mail

Rama

### 1.2 · Día 1, 10:00

*Ángulos 4, 5 y 6*

**Asunto:** te miran, pero no te compran

{{nombre}}, fijate qué subiste en las últimas dos semanas,

si es técnica, ejercicios y datos, te guardan el video y siguen de largo, si es tu físico, te felicitan otros entrenadores

Y cuando alguien escribe, pregunta el precio y desaparece, no es mala suerte, el contenido que enseña gratis atrae a gente que quiere gratis

El que paga no está buscando aprender a hacer una sentadilla, está buscando sacarse un problema de encima

Probá esto hoy, agarrá el problema que más te repiten tus alumnos, con sus palabras, y hacé un video solo de eso

En tu plan está cómo seguir, [LINK_PLAN]

Rama

### 1.3 · Día 2, 10:00

*Ángulos 1, 2 y 3*

**Asunto:** el pibe de 20 que sabe menos que vos

{{nombre}}, vos estudiaste años, pagaste certificaciones, tenés alumnos reales con resultados reales,

y para el que te mira en Instagram sos uno más, en la misma bolsa que el que promete bajar 5 kilos en un mes

Mientras tanto hay un pibe de 20 que sabe la mitad que vos y tiene la agenda llena, no porque sea mejor, porque sabe mostrar lo que hace

Duele, pero es buena noticia, lo difícil ya lo tenés, saber, lo que falta se aprende mucho más rápido

Mirá a otros que estaban en la misma, [LINK_CASOS]

Rama

### 1.4 · Día 3, 10:00

*Ángulos 16 y 20*

**Asunto:** "acá nadie paga eso"

{{nombre}}, es la frase que más caro le sale a un entrenador,

en Argentina nadie paga caro, en Latam no hay plata, mi gente no puede

Y con esa idea cobrás barato, te llenás de clientes para llegar a fin de mes, y terminás con la agenda explotada y la misma plata

La gente paga caro todos los días por cosas que le importan, lo que no paga es algo que le suena igual a lo que ofrece todo el mundo

No es el país, es que tu oferta todavía no muestra por qué vale más

Si querés que miremos la tuya, elegí un horario, [LINK_LLAMADA]

Rama

### 1.5 · Día 5, 10:00

*Ángulos 9 y 10*

**Asunto:** ¿cuántas horas más te entran en el día?

{{nombre}}, si hoy trabajás 10 o 12 horas, la cuenta es simple, para ganar más tenés que sumar horas, y ya no te quedan

Y mientras tanto ves a otros coaches construir el negocio que vos decís que querés, hace un año, hace dos

No tienen más talento ni más horas, tienen un sistema, una oferta clara, contenido que trae a la persona correcta y una forma de vender

Eso es lo que miramos en la llamada, dónde estás, qué te frena y qué haría yo en tu lugar

Elegí tu horario, [LINK_LLAMADA]

Rama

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

## Secuencia 5: agendó la llamada (18 emails en 72 horas)

El primero al instante, uno cada 2 horas ese día y 6 por día los siguientes (8:00, 10:30, 13:00, 15:30, 18:00 y 20:30, hora de la persona).
Ninguno sale de noche ni en la última hora antes de la llamada. Si la llamada es antes y no entran todos, el último siempre es el 5.18.

### 5.1 · Al instante

**Asunto:** qué va a pasar en tu llamada

{{nombre}}, ya tenés tu llamada agendada, el día, la hora y el link te llegan en otro mail,

acá te cuento qué va a pasar, miramos dónde estás hoy, qué te está frenando para conseguir asesorados online y qué haría yo en tu lugar

Hasta la llamada te voy a mandar varios mails cortos, cada uno con una idea, leelos, vas a llegar con mucho más claro qué pedir

Rama

### 5.2

**Asunto:** traé estos 3 números

{{nombre}}, para que la llamada rinda, traé tres números,

cuántos asesorados online tenés hoy, cuánto le cobrás por mes a cada uno, y cuántas horas por día trabajás en presencial

Un estimado alcanza, con eso vemos en minutos dónde está el problema

Rama

### 5.3

*Ángulos 1 y 2*

**Asunto:** te metieron en la misma bolsa

{{nombre}}, estudiaste años, gastaste en certificaciones, seguís formándote,

y el que entra a tu perfil ve lo mismo que en otros cien, "entrenador, asesorías online, escribime"

Para esa persona sos igual al que hizo un curso de fin de semana, y si todos parecen iguales, elige al más barato

No te falta otro curso, te falta que se note la diferencia, a quién ayudás, con qué problema y por qué vos

Es lo primero que vamos a mirar

Rama

### 5.4

*Ángulo 11*

**Asunto:** de la facultad a trabajar online

{{nombre}}, elegiste esto porque te gusta, no para vivir cansado,

mirá el caso de Juan Cruz, pasó de la facultad a trabajar online, lo cuenta él en un video corto

[LINK_CASOS]

Anotate qué parte se parece a tu situación, así arrancamos desde ahí

Rama

### 5.5

*Ángulo 3*

**Asunto:** sabe menos y gana más

{{nombre}}, seguro tenés uno en la cabeza,

20 años, dos de experiencia, dice cosas que vos corregirías en el primer minuto, y le va mejor que a vos

Podés enojarte o podés mirar qué hace, habla de un solo problema, lo dice simple, lo repite todas las semanas y pide que le escriban

Eso no es talento, se aprende, lo que vos sabés de verdad lleva años, imaginate las dos cosas juntas

Rama

### 5.6

*Ángulo 19*

**Asunto:** lo que no vas a encontrar acá

{{nombre}}, hay mentores que te venden 80 horas de clases, un grupo con 300 personas y un "metele que se puede",

y a los dos meses estás igual, con más apuntes

Nosotros trabajamos distinto,

chats 1 a 1, para resolver tus dudas conmigo y con mi equipo,

llamadas 1 a 1, donde revisamos tu oferta, tu contenido y tus ventas,

y clases cortas con procesos claros, para que salgas y los apliques

Rama

### 5.7

*Ángulo 4*

**Asunto:** tu contenido enseña demasiado

{{nombre}}, el contenido educativo te hace quedar bien, el que habla de problemas te trae clientes,

"cómo hacer bien un peso muerto" le sirve al que ya entrena solo

"entrenás hace un año y seguís igual" le habla al que necesita a alguien como vos

Antes de la llamada mirá tus últimos 9 posteos y contá cuántos hablan de un problema de tu cliente, ese número dice mucho

Rama

### 5.8

*Ángulo 5*

**Asunto:** la foto en cuero no trae asesorados

{{nombre}}, mostrar el físico junta likes, casi todos de gente que entrena igual que vos,

tu cliente la ve y piensa "yo nunca voy a llegar a eso", y sigue de largo

Lo que lo hace escribir es verse a sí mismo, no verte a vos

Joaco encontró su nicho y duplicó sus clientes, empezó por ahí, por tener claro a quién le hablaba, [LINK_CASOS]

Rama

### 5.9

*Ángulo 6*

**Asunto:** "me encanta, pero no tengo plata"

{{nombre}}, si te lo dicen seguido, el problema no es el precio, es a quién estás atrayendo,

el que llega por un tip gratis viene a buscar otro tip gratis

El que llega porque describiste justo lo que le pasa viene a buscar una solución, y pregunta cómo se trabaja antes de preguntar cuánto sale

Cambia el contenido, cambia el que te escribe

Rama

### 5.10

*Ángulo 7*

**Asunto:** vender a $47 no es más fácil

{{nombre}}, parece más fácil, es barato, alguien lo va a comprar,

pero para vivir de un programa de $47 o de $97 necesitás venderle a muchísima gente todos los meses, y eso pide una audiencia enorme o mucha plata en anuncios

Con pocos asesorados bien atendidos y bien cobrados necesitás muchas menos conversaciones, y encima les das mejores resultados

En la llamada hacemos esa cuenta con tus números

Rama

### 5.11

*Ángulo 8*

**Asunto:** básico, premium y full

{{nombre}}, si tu oferta es una lista de planes, uno solo con rutina, otro con rutina y dieta, otro con todo, le estás pidiendo al cliente que se arme el tratamiento,

y cuando no entiende la diferencia, elige el más barato

Un médico no te ofrece tres combos, te dice qué necesitás

Un programa es eso, un problema, un camino y un precio

Nahue estructuró su servicio y pudo cobrar más, miralo acá, [LINK_CASOS]

Rama

### 5.12

**Asunto:** una pregunta antes de la llamada

{{nombre}}, respondeme este mail con una sola cosa,

¿cuál es la duda más grande que tenés hoy sobre conseguir asesorados online?

Así arrancamos la llamada por ahí

Rama

### 5.13

*Ángulos 12 y 15*

**Asunto:** entra uno, se va otro

{{nombre}}, hace años que facturás más o menos lo mismo,

entra un asesorado y se va otro, un mes bueno y dos malos, y nunca sabés con cuánto contás

No es que trabajes poco, es que cada cliente nuevo depende de la suerte, de una recomendación, de un reel que justo pegó

Cuando hay un sistema sabés qué hacer cada semana para que entren, y eso te saca un peso de encima antes de mover el número

Rama

### 5.14

*Ángulo 17*

**Asunto:** se te van al segundo mes

{{nombre}}, si conseguís clientes pero no renuevan, no te falta marketing,

se van cuando dejan de ver avance, o cuando sienten que pagan por un PDF que ya tienen

El que sabe en qué etapa está, qué logró y qué viene después no se va, porque irse es dejarlo por la mitad

Traé este dato a la llamada, cuántos meses se queda en promedio un asesorado tuyo

Rama

### 5.15

*Ángulos 16 y 20*

**Asunto:** ¿en Latam nadie paga caro?

{{nombre}}, el mismo que te dice que está caro cambió el celular el mes pasado,

plata hay para lo que importa, y sentirse bien importa, lo que no convence es una oferta que suena a "rutina y dieta por WhatsApp"

Si tenés muchos clientes y no te rinde, no necesitás más clientes, necesitás cobrar lo que vale lo que hacés, y poder explicarlo sin ponerte nervioso

Eso también lo vemos

Rama

### 5.16

*Ángulos 9 y 13*

**Asunto:** ¿y si te enfermás una semana?

{{nombre}}, 10 o 12 horas por día en la sala, y la semana que no vas, no cobrás,

capaz seguís con un trabajo fijo porque el coaching no te da para largarlo, y le ponés al online las horas que te sobran, que son las peores

No se trata de dejar todo mañana, se trata de que una parte de tus ingresos deje de depender de que estés parado ahí

Pensá cuántas de esas horas te gustaría recuperar, y para qué

Rama

### 5.17

*Ángulos 14 y 18*

**Asunto:** no te gusta vender, mejor

{{nombre}}, si amás entrenar gente y odiás vender, seguramente probaste el atajo,

pusiste plata en anuncios para que los clientes lleguen solos, y se te llenó el WhatsApp de curiosos

El anuncio trae gente, no conversa por vos, si la oferta no está clara y no sabés llevar la charla, solo pagás para que te digan que no más rápido

Lo bueno es que vender bien se parece mucho a lo que ya hacés con un alumno nuevo, preguntar, escuchar y decirle qué necesita

Rama

### 5.18 · Siempre el último

**Asunto:** para que la llamada salga bien

{{nombre}}, se viene tu llamada, tres cosas para que salga bien,

conectate desde un lugar tranquilo, entrá dos minutos antes, y tené a mano los tres números que te pedí

El día, la hora y el link los tenés en el mail de confirmación, y si no vas a poder, reprogramá desde ahí así le dejás el lugar a otro

Nos vemos

Rama
