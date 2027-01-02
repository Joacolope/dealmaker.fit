# Emails del embudo (borrador, propuesta de copies)

Solo emails, el WhatsApp va aparte. Casual y corto, con comas en vez de puntos, sin guiones largos y con "PD:". Asuntos atrevidos.
Cada email busca una epifanía, no dar un tip: la persona se da cuenta de algo sola. Lo que la frena se nombra como una creencia suya.
Sin preguntas: solo sube el nivel de conciencia.
El primer email de cada secuencia pide que respondan con una sola palabra, eso ayuda a que los que siguen no caigan en Promociones. Los demás no piden respuesta.
Tiene que sonar a Rama hablando: escenas concretas, sin frases del tipo "no es esto, es lo otro" ni cierres de póster.
Todas las horas son las de la persona.
Salen por Resend desde el sitio. Los recordatorios con día, hora y link de la llamada van en GoHighLevel, en `docs/EMAILS-recordatorios-ghl.md`.

**Cómo cambiar un copy:** se edita acá y se corre `node herramientas/armar-emails.js`, que arma lo que manda el sitio.
Cada email es el título con su número, la línea de asunto y el texto. Lo que está en cursiva es nota interna, no se manda.

Campos: `{{nombre}}` es el primer nombre. `[LINK_PLAN]`, `[LINK_LLAMADA]`, `[LINK_QUIZ]`, `[LINK_CASOS]` y `[LINK_INSTAGRAM]` se convierten en un link
con su texto ("Abrir mi plan", "Elegir día y horario", "Terminar mi plan", "Ver los casos" y "mi Instagram").
`{{frena}}` es lo que marcó en el quiz que hoy lo frena, solo existe en la secuencia 1 (si falta, ese párrafo no sale).
Si la persona no dejó un nombre válido, el email sale sin nombre. El pie con el link de baja se agrega solo.

Los casos son los de la landing más lo que contó el equipo de cada uno. No hay cifras de ingresos.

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
| 11. Vivir de tu pasión | 1.7, 2.4, 5.15 |
| 12. Entra un asesorado y se va otro | 5.12 |
| 13. Seguís con el trabajo fijo | 2.3, 5.7 |
| 14. Amás entrenar, odiás vender | 2.3, 5.14 |
| 15. Un mes bueno y dos malos | 1.7, 3.2, 5.12 |
| 16. Muchos clientes, cobrás barato | 1.4, 5.11 |
| 17. Se te van al segundo o tercer mes | 5.5 |
| 18. Quemaste plata en anuncios | 4.2, 5.9 |
| 19. Piedras a otros mentores | 4.2, 5.3 |
| 20. En Latam nadie paga caro | 1.4, 5.11 |
| 21. No depender de los anuncios | 1.6 |

---

## Secuencia 1: pre-booking, amarillo y verde (7 emails en 11 días)

Terminó el quiz y todavía no agendó. Se corta si agenda o si empieza la aplicación.

### 1.1 · 5 minutos después del quiz

*Entrega y bienvenida*

**Asunto:** abrí esto antes de subir otro reel

Hola {{nombre}}, acá está tu plan personalizado:

[LINK_PLAN]

Me marcaste que hoy te frena esto, {{frena}}, así que leelo pensando en eso

No te pongas a hacer todo junto que te vas a marear, andá a "Qué tenés que trabajar", en tu etapa, agarrá una sola cosa y dale esta semana

Respondeme este mail con un "listo" cuando lo abras, así los que te mando después no se te van a promociones

Rama

### 1.2 · Al día siguiente, a la misma hora

*Epifanía: le hablás a tus colegas y no al que paga, ángulos 4, 5 y 6*

**Asunto:** la razón por la cual tus videos los miran otros entrenadores

{{nombre}}, abrí tu último reel y fijate quién le dio like, te apuesto a que un montón son entrenadores,

son unos genios, pero no te van a pagar nunca

Pasa porque grabás pensando en que no te critique un colega, y terminás explicando el ángulo de la rodilla

Tu cliente de ángulos no entiende nada, hace un año que va al gimnasio y se ve igual, eso es lo que le da bronca

Contá eso, capaz tenés menos likes, pero te empieza a mirar el que paga

Rama

PD: por si perdiste el plan, [LINK_PLAN]

### 1.3 · Día 3, a las 10:00

*Epifanía: el cliente no puede ver cuánto sabés, con caso, ángulos 1, 2 y 3*

**Asunto:** el pibe de 20 te está ganando

{{nombre}}, da bronca, vos estudiaste años, el pibe hizo dos cursos y tiene la agenda llena,

sabe menos que vos, pero eso el cliente no lo puede ver, nadie te pide el título por Instagram

El pibe habla siempre del mismo problema, entonces el que lo tiene piensa "este me entiende" y le escribe

Vos un día hablás de fuerza, otro de nutrición, otro de movilidad, y quedás en la misma bolsa que el que promete bajar 5 kilos en un mes

Juan Cruz se dedicó a la gente de más de 35, y duplicó sus clientes en el primer mes, mirá cómo lo cuenta

[LINK_CASOS]

Rama

PD: probá explicarle a un amigo en una frase a quién ayudás, si te trabás ahí, tu cliente también se pierde

### 1.4 · Día 5, a las 10:00

*Creencia: "en Latam nadie paga caro", ángulos 16 y 20*

**Asunto:** "acá nadie pagaría 500 dólares"

{{nombre}}, seguro lo dijiste más de una vez,

y capaz el último que te dijo "está caro" te lo escribió desde un celular que sale más que eso

Plata tenía, la puso en algo que entendía

Si le decís "rutina y dieta por WhatsApp" te compara con otros veinte que venden lo mismo y elige al más barato, yo haría igual

Si le decís "volver a entrenar sin que te duela la espalda", y justo le duele la espalda, ya no está mirando a los otros veinte

Un cliente nuestro tenía 20 años y trabajaba con profesionales, una vida que él nunca había vivido

Hoy ayuda a gordiflacos a ganar músculo y confianza, él también era uno, y con eso sí le funcionó

En la llamada vemos cómo se lee tu oferta desde afuera

[LINK_LLAMADA]

Rama

### 1.5 · Día 7, a las 10:00

*Epifanía: tenés un trabajo sin jefe, ángulos 9 y 10*

**Asunto:** no tenés un negocio

{{nombre}}, suena feo, pero hacé la cuenta,

para ganar el doble tendrías que laburar el doble, y ya estás 10 o 12 horas por día en el gimnasio, no entra

Te enfermás una semana y esa semana no cobrás, te vas de vacaciones y tampoco

Eso es un trabajo, nada más que el jefe sos vos, y encima te explotás

El coach ese que mirás de reojo capaz labura menos que vos, pero dejó de cobrar por hora

Si querés lo vemos con tus números

[LINK_LLAMADA]

Rama

PD: vení así como estás, no hace falta que tengas todo ordenado

### 1.6 · Día 9, a las 10:00

*Epifanía: si apagás los anuncios se apaga el negocio, ángulo 21*

**Asunto:** apagá los anuncios y no te escribe nadie

{{nombre}}, seguro conocés a alguno así, pone plata en anuncios y le escriben, la deja de poner y se queda sin mensajes,

y un martes le bloquean la cuenta y ese mes no entra ningún asesorado

Kiara agendaba un montón de llamadas con anuncios y no vendía nada, la gente le llegaba muy fría

Pasó a hacer contenido, dejó los anuncios solo para sumar seguidores, y los que empezaron a escribirle ya venían mucho más convencidos

Un reel que subiste hace meses todavía te puede traer un mensaje, un anuncio apagado ya no trae nada

Primero que te escriban por lo que contás, y cuando eso funcione, ahí sí ponele plata para que lo vea más gente

En la llamada vemos cómo armarlo con lo que ya tenés

[LINK_LLAMADA]

Rama

### 1.7 · Día 11, a las 10:00

*Último empujón, ángulos 11 y 15*

**Asunto:** no te escribo más por la llamada

{{nombre}}, este es el último mail que te mando por la llamada, no quiero ser pesado,

si venís con un mes bueno y dos malos, ponerle más ganas no lo va a cambiar, porque seguís esperando que alguien te recomiende

Y lo de "arranco más adelante" ya sabés cómo termina, es la dieta del lunes de tus alumnos

El plan te queda, usalo, y si en algún momento querés charlarlo, es acá

[LINK_LLAMADA]

Rama

---

## Secuencia 2: no califica, rojo (4 emails en 3 semanas)

Entrega el plan y sube el nivel de conciencia, sin empujar la llamada.

### 2.1 · 30 minutos después del quiz

*Entrega*

**Asunto:** no dejes este plan juntando polvo

Hola {{nombre}}, acá está tu plan,

[LINK_PLAN]

Está armado para donde estás hoy, hacé el primer paso nada más y bancalo dos semanas antes de pasar al otro

Respondeme este mail con un "listo" así sé que te llegó, y si te trabás escribime por acá

Rama

### 2.2 · Día 4, a las 10:00

*Epifanía: le enseñás a no necesitarte, ángulo 4*

**Asunto:** le estás enseñando a no necesitarte

{{nombre}}, subís un video explicando bien la sentadilla, el que lo ve aprende, lo guarda y se va a hacerla solo,

buenísimo para él, pero a vos no te necesita más

El que te puede pagar está en otra, le duele la espalda hace meses, ya probó de todo y no sabe qué tiene

Si le ponés "3 ejercicios para la espalda" ni frena, ya vio cien, si le ponés "por qué te sigue doliendo la espalda aunque entrenes" se queda a escuchar

Rama

### 2.3 · Día 10, a las 10:00

*Creencia: "yo soy entrenador, no vendedor", ángulos 13 y 14*

**Asunto:** "yo soy entrenador, no vendedor"

{{nombre}}, vivís convenciendo gente de hacer una repetición más cuando ya no da más,

eso es vender, y nunca te dio vergüenza

Te agarra cuando hay que hablar de plata, ahí te achicás, bajás el precio o directamente no decís nada

Y esa persona se va con el mismo problema con el que vino, y vos al otro día volvés al trabajo fijo que querés largar

Acordate de eso la próxima vez que te dé cosa ofrecer lo tuyo

Rama

### 2.4 · Día 20, a las 10:00

*Epifanía: no te falta información, ángulos 10 y 11*

**Asunto:** la verdad de por qué no arrancaste

{{nombre}}, hace casi tres semanas te mandé el plan, si no lo abriste más todo bien, pasa un montón,

pero fijate que información ya tenés, el plan, los cursos, los videos guardados, y seguís en el mismo lugar

Los que ves que viven de esto también arrancaron sin sentirse listos, con videos que hoy les dan vergüenza

Es como el alumno que espera tener ganas para ir a entrenar, las ganas le vienen cuando ya está ahí

Si querés seguir viendo cómo lo hacen otros, lo cuento acá, [LINK_INSTAGRAM]

Rama

---

## Secuencia 3: dejó el contacto y no terminó el quiz (2 emails)

Se corta apenas lo termina.

### 3.1 · 1 hora después

**Asunto:** te fuiste justo antes de lo bueno

{{nombre}}, te quedaron siete preguntas, son de un toque, y te mando tu plan,

[LINK_QUIZ]

Y respondeme este mail con un "dale", así el plan no se te va a promociones

Rama

### 3.2 · Al día siguiente, a las 10:00

*Epifanía: vivís de que te recomienden, ángulo 15*

**Asunto:** no sabés cuánto vas a ganar el mes que viene

{{nombre}}, y así es imposible organizarse,

un mes te recomiendan y zafás, al otro no te escribe nadie

El plan te muestra cómo conseguir asesorados online sin estar esperando que alguien hable de vos

Es gratis y lleva un minuto, [LINK_QUIZ]

Si no te interesa todo bien, no te escribo más por esto

Rama

---

## Secuencia 4: empezó a aplicar y no agendó (3 emails)

Se corta cuando agenda.

### 4.1 · 30 minutos después

**Asunto:** casi agendás

{{nombre}}, te quedó sin elegir el día y la hora,

es un minuto, [LINK_LLAMADA]

Cuando lo elijas respondeme este mail con un "voy", así lo que te mando después no se te va a promociones

Rama

### 4.2 · Al día siguiente, a las 10:00

*Creencia: "todos venden humo", ángulos 18 y 19*

**Asunto:** "otro más que me quiere vender"

{{nombre}}, si pensaste eso te entiendo,

capaz ya le pagaste a uno que te mandó una plantilla y desapareció, o pusiste plata en anuncios y te escribieron curiosos

Seguramente nadie miró tu caso antes de cobrarte, y vos sabés que a dos alumnos no les podés dar la misma rutina

Acá primero miramos lo tuyo, y si no te puedo ayudar te lo digo y listo

[LINK_LLAMADA]

Rama

### 4.3 · Día 3, a las 10:00

**Asunto:** última vez que te escribo por esto

{{nombre}}, si no es el momento todo bien, en serio,

si fue por una duda, respondeme y la vemos

Y si querés la llamada, es acá, [LINK_LLAMADA]

Rama

---

## Secuencia 5: Hammer Them, agendó la llamada (18 emails en 72 horas)

El 5.1 sale al agendar y los otros cada 2 horas. Las horas de acá abajo son exactas si agenda entre las 8:00 y las 12:00.
Si agenda más tarde, los que no entran ese día pasan al otro día, siempre a las 9:00, 11:00, 13:00, 15:00, 17:00 y 19:00, hora de la persona.
Ninguno sale de noche ni en la última hora antes de la llamada. Si no entran todos, el último siempre es el 5.18.

### 5.1 · Día 1, apenas agenda

*Confirmación y qué esperar*

**Asunto:** no agendes y desaparezcas

{{nombre}}, ya tenés tu llamada, en otro mail te llegan el día, la hora y el link,

vamos a hablar de lo tuyo, dónde estás hoy y qué te está trabando

Respondeme este mail con un "confirmo", así sé que venís y los que siguen no se te van a promociones

Hasta ese día te voy a escribir bastante, son mails cortos, leelos aunque sea en el baño, te sirven igual si después no trabajamos juntos

Y aceptá la invitación en tu calendario, así no se te pasa

Rama

PD: si no te llegó, fijate en spam o en promociones

### 5.2 · Día 1, 2 horas después

*Cómo prepararse, con epifanía: cuánto vale tu hora*

**Asunto:** sin estos 3 números no vengas

{{nombre}}, anotalos en el celular, a ojo está bien,

cuánto ganás por mes

cuántas horas por día trabajás

cuántos asesorados online tenés

Ahora dividí lo que ganás por todas las horas que metiste en el mes, a eso te están pagando la hora

Puede que el número te caiga mal, mejor que te caiga mal ahora y no dentro de dos años

Traelos a la llamada, arrancamos por ahí

Rama

### 5.3 · Día 1, 4 horas después

*Creencia: "las mentorías no sirven", ángulo 19*

**Asunto:** te vendieron humo

{{nombre}}, pagaste, te dieron 80 horas de clases, te metieron en un grupo con 300 personas, "metele que se puede", y a los dos meses estabas igual,

es lógico que pienses que las mentorías no sirven

Ahora, cuando viene uno y te dice "a mí el gimnasio no me funciona", vos ya sabés, se bajó una rutina de internet y no lo corrigió nadie

Bueno, con vos hicieron eso, te dieron la rutina de internet

Rama

PD: antes de pagarle a alguien, a mí también, preguntá quién va a mirar lo tuyo

### 5.4 · Día 1, 6 horas después

*Epifanía: le pedís al cliente que elija él, con caso, ángulo 8*

**Asunto:** tu lista de planes te hace ver barato

{{nombre}}, te duele la rodilla, vas al médico, y en vez de revisarte te pasa una lista, básico, premium y full, elegí,

te vas y no volvés más

Tu cliente siente algo parecido cuando te pregunta cómo trabajás y le mandás el PDF con los tres planes

Te escribió porque no sabe qué necesita, entonces mira el precio y agarra el más barato

Nahue antes vendía autos y hoy vive de su pasión

Estructuró su servicio y pudo cobrar más, mirá cómo lo cuenta

[LINK_CASOS]

Rama

### 5.5 · Día 1, 8 horas después

*Creencia: "me falta saber más", y cómo trabajamos, ángulos 1, 2 y 17*

**Asunto:** otro curso no te va a salvar

{{nombre}}, hacé la lista de los cursos que pagaste en los últimos años, y al lado poné cuántos clientes te trajo cada uno,

duele un poco

Anotarse en otro es cómodo, estás sentado, aprendés y nadie te dice que no, grabarte y decir tu precio ya es otra cosa

No te falta saber, te falta saber demostrarlo en contenido, y que el que entra no se te vaya al segundo mes

En eso trabajamos, con chats 1 a 1, llamadas 1 a 1 y clases cortas para ver y aplicar

Rama

### 5.6 · Día 1, 10 horas después

*Expectativas realistas*

**Asunto:** no te voy a prometer plata

{{nombre}}, vos ves a uno que promete "10 kilos en un mes" y ya sabés que es humo,

hacé lo mismo conmigo, si en la llamada te prometo un número, cortame

Lo que sí te llevás es cuál es el problema más grande que tenés hoy y por dónde empezar, trabajemos juntos o no

Eso sí, contame la verdad aunque te dé vergüenza, no seas como el alumno que te jura que come bien

Rama

### 5.7 · Día 2, a las 9:00

*Creencia: "no tengo tiempo", ángulos 9 y 13*

**Asunto:** no tenés tiempo, ese es el problema

{{nombre}}, "cuando afloje un poco arranco con lo online",

capaz lo venís diciendo hace un año, y no aflojó

Tampoco va a aflojar, porque cada hora que se te libera la llenás con otro alumno en el gimnasio, o te la come el trabajo fijo

No te digo que largues todo mañana, empezá por esa hora que te pagan poco y encima te queda lejos, esa la podés soltar

Rama

### 5.8 · Día 2, a las 11:00

*Epifanía: tu físico le muestra lo lejos que está, ángulo 5*

**Asunto:** tu foto en cuero no vende

{{nombre}}, la foto sale bárbara y te la likean todos los que entrenan,

pero el que te tendría que contratar la ve tirado en el sillón, después de laburar todo el día, y piensa "yo nunca voy a llegar a eso"

Ni se le ocurre escribirte, sigue de largo

A ese hablale de cómo está hoy, o mostrale a alguien que arrancó como él

Juan Cruz primero eligió hablarle a la gente de más de 35, y en un mes duplicó sus clientes

[LINK_CASOS]

Rama

### 5.9 · Día 2, a las 13:00

*Epifanía: tres formas de no vender, ángulos 7 y 18*

**Asunto:** no lances ese programa de $47

{{nombre}}, seguro se te cruzó alguna de estas,

lanzar algo de $47 o $97 "porque es más fácil"

poner plata en anuncios para que lleguen solos

hacer una certificación más

La primera la hice yo, y no funcionó

Con las tres te ahorrás sentarte a hablar con alguien y decirle cuánto sale

Te entiendo, es incómodo, pero en esas charlas te enterás de por qué te compran y por qué no

Si estabas por hacer alguna, aguantá hasta la llamada

Rama

### 5.10 · Día 2, a las 15:00

*Epifanía: a los que no pagan los llamás vos, ángulos 4 y 6*

**Asunto:** a los que no tienen plata los trajiste vos

{{nombre}}, "me encanta lo que hacés, pero ahora no puedo",

fijate de dónde salió esa persona, casi siempre es de un video donde regalabas algo, la rutina, los 5 tips, el PDF

Vino por lo gratis y se lo llevó, no te hizo nada malo

El que paga no anda buscando tips, anda mal con algo hace rato, y te escribe cuando te escucha contar justo eso que le pasa

Rama

### 5.11 · Día 2, a las 17:00

*Creencia: "si subo el precio se me van todos", ángulos 16 y 20*

**Asunto:** ojalá se te vaya la mitad

{{nombre}}, "si subo el precio se me van todos, acá nadie paga caro",

vamos a un caso bien malo, cobrás el doble y se te va la mitad, ganás la misma plata con la mitad de los alumnos

O sea, el desastre que te imaginás es cobrar lo mismo y tener la tarde libre

Más de 200 clientes nuestros ya subieron el precio, y hoy en promedio cobran 500 dólares por su programa

Lo que cuesta de verdad es decir el número en voz alta y que te digan que no, eso incomoda a cualquiera

Después de varias veces ya no te tiembla la voz

Rama

### 5.12 · Día 2, a las 19:00

*Creencia: "es una mala racha", ángulos 10, 12 y 15*

**Asunto:** no es una mala racha

{{nombre}}, entra un asesorado y se va otro, un mes zafás y los dos siguientes la remás, y te decís "ya va a repuntar",

capaz el año pasado también lo decías

Una mala racha dura un mes o dos, lo tuyo ya es la forma en que trabajás, dependés de que alguien te recomiende y no sabés cuándo va a pasar

Ese coach que ves siempre lleno también tiene semanas flojas, pero sabe qué hacer para que le escriban

Rama

### 5.13 · Día 3, a las 9:00

*Resumen*

**Asunto:** si leés un solo mail, que sea este

{{nombre}}, lo que te quise decir en estos días, resumido:

no siempre te falta vender más, sino retener a la gente más tiempo

no te falta saber, te falta saber demostrarlo en contenido

el tiempo lo tenés, se lo estás vendiendo todo al gimnasio

en Latam pagan, cuando entienden qué les estás vendiendo

Seguro una te molestó más que las otras, anotala y arrancamos por ahí

Rama

### 5.14 · Día 3, a las 11:00

*Creencia: "los entrenadores no están hechos para vender", ángulo 14*

**Asunto:** los entrenadores no están hechos para vender

{{nombre}}, te lo dijeron, o te lo dijiste vos cuando pasaste el precio y te clavaron el visto,

acordate de la primera clase con un alumno nuevo, le preguntaste qué le dolía, qué había probado, y después le dijiste "mirá, vos necesitás esto"

Y te hizo caso

Ahí ya le vendiste, lo que te sale mal es mandar el precio solo, por WhatsApp, y quedarte mirando si lo leyó

Rama

### 5.15 · Día 3, a las 13:00

*Creencia: "mi caso es distinto", con casos, ángulos 3 y 11*

**Asunto:** "sí, pero mi caso es distinto"

{{nombre}}, lo vas a pensar apenas veas estos videos, así que te aviso antes,

Juan Cruz pasó de la facultad a trabajar online

Cris creció en vistas y ventas, y lanzó su mentoría

Martín ordenó sus objetivos y empezó a vender más

La mayoría arrancó de cero

Ellos tres no se parecen en nada, y capaz ninguno se parece a vos, igual mirá uno, alguna parte te va a sonar

[LINK_CASOS]

Rama

### 5.16 · Día 3, a las 15:00

*Creencia: "todavía no estoy para esto"*

**Asunto:** ni se te ocurra echarte atrás

{{nombre}}, "mejor lo dejo para cuando tenga más clientes",

es el que te dice que primero baja unos kilos y después se anota en el gimnasio

Ya sabés cómo sigue, ni baja los kilos ni se anota

Si te agarró la duda es normal, vení igual, y si veo que no es para vos te lo digo de una

Rama

### 5.17 · Día 3, a las 17:00

*Epifanía: tu martes*

**Asunto:** tu martes me lo dice todo

{{nombre}}, acordate del martes pasado, a qué hora sonó la alarma, cuántas horas estuviste parado entrenando gente, a qué hora cenaste,

ahora pensá en el martes que te gustaría tener dentro de un año

Si seguís igual va a ser el mismo martes, con un año más de cansancio encima

De eso quiero que hablemos, el algoritmo lo dejamos para otro día

Rama

PD: si lo decidís con tu pareja o con un socio, contale hoy

### 5.18 · Día 3, a las 19:00, siempre el último

*Final, corto y directo*

**Asunto:** no me dejes esperando

{{nombre}}, se viene tu llamada,

buscate un lugar tranquilo, tené a mano los tres números y entrá un par de minutos antes

El link está en el mail de confirmación, si se te complicó reprogramá desde ahí, pero no me dejes colgado

Nos vemos

Rama
