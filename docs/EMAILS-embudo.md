# Emails del embudo (borrador, propuesta de copies)

Solo emails, el WhatsApp va aparte. Casual y corto, con comas en vez de puntos, sin guiones largos y con "PD:". Asuntos atrevidos.
Cada email busca una epifanía, no dar un tip: la persona se da cuenta de algo sola. Lo que la frena se nombra como una creencia suya.
Sin preguntas ni pedidos de respuesta: solo sube el nivel de conciencia.
Todas las horas son las de la persona.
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

### 1.1 · 5 minutos después del quiz

*Entrega y bienvenida*

**Asunto:** abrí esto antes de subir otro reel

Hola {{nombre}}, acá está tu plan,

[LINK_PLAN]

Me marcaste que hoy te frena esto, {{frena}}, así que leelo pensando en eso

No hagas todo, andá a "Qué tenés que trabajar", en tu etapa, y elegí una sola cosa para esta semana

Rama

### 1.2 · Al día siguiente, a la misma hora

*Epifanía: no te falta gente, te sobra la que no compra, ángulos 4, 5 y 6*

**Asunto:** la razón por la cual tus videos los miran otros entrenadores

{{nombre}}, abrí tu último reel y mirá quién le dio like, seguro hay un montón de entrenadores,

ninguno de esos te va a pagar

Pasa porque, sin darte cuenta, hacés contenido para que tus colegas no te critiquen, y terminás hablando como un colega

Tu cliente no entiende esas palabras, entiende lo que le pasa a él, que entrena hace un año y se ve igual

Cuando el video habla de eso capaz tenés menos likes, pero te está mirando el que sí compra

Rama

PD: por si perdiste el plan, [LINK_PLAN]

### 1.3 · Día 3, a las 10:00

*Epifanía: el cliente no puede medir cuánto sabés, con caso, ángulos 1, 2 y 3*

**Asunto:** el pibe de 20 te está ganando

{{nombre}}, vos estudiaste años, él hizo dos cursos, y el que tiene la agenda llena es él,

no sabe más que vos, pero tu cliente no puede medir cuánto sabe cada uno

Lo único que nota es quién entiende lo que le pasa

Él habla de un solo problema, vos hablás de todo, y al que habla de todo lo meten en la misma bolsa que al que promete bajar 5 kilos en un mes

Joaco encontró su nicho y duplicó sus clientes, mirá cómo lo cuenta

[LINK_CASOS]

Rama

PD: si a vos te cuesta decir en una frase a quién ayudás, a tu cliente le cuesta el doble entenderlo

### 1.4 · Día 5, a las 10:00

*Creencia: "en Latam nadie paga caro", ángulos 16 y 20*

**Asunto:** "acá nadie pagaría 500 dólares"

{{nombre}}, seguro lo dijiste más de una vez,

ahora pensá en el último que te dijo "está caro", y en el celular desde el que te lo escribió

Plata había, lo que no vio es qué le iba a cambiar a él

"Rutina y dieta por WhatsApp" se compara por precio, porque hay mil iguales, "volver a entrenar sin dolor de espalda" no tiene con qué compararse

El país es el mismo en los dos casos, lo que cambia es lo que el cliente entiende que está comprando

En la llamada miramos qué entiende la gente cuando lee tu oferta

[LINK_LLAMADA]

Rama

### 1.5 · Día 7, a las 10:00

*Epifanía: no tenés un negocio, tenés un trabajo sin jefe, ángulos 9 y 10*

**Asunto:** no tenés un negocio

{{nombre}}, si para ganar el doble tenés que trabajar el doble, y ya estás 10 o 12 horas por día, no tenés un negocio, tenés un trabajo sin jefe,

la hora se vende una sola vez, y el día que no vas, no cobrás

Ese otro coach que mirás de reojo no trabaja más que vos, dejó de vender horas y empezó a vender un resultado

En la llamada vemos por dónde salís vos

[LINK_LLAMADA]

Rama

PD: no hace falta que tengas todo ordenado, para eso es la llamada

### 1.6 · Día 10, a las 10:00

*Último empujón, ángulos 11 y 15*

**Asunto:** no te escribo más por la llamada

{{nombre}}, este es el último mail que te mando por la llamada,

un mes bueno y dos malos no se arreglan con más ganas, se arreglan cuando dejás de depender de que alguien te recomiende

Es fácil dejarlo para más adelante, pero más adelante suele ser el mismo mes malo con otra fecha

El plan te queda, y la llamada está acá para cuando la quieras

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

Es para la etapa en la que estás hoy, hacé solo el primer paso y bancalo dos semanas

Si te trabás, respondeme este mail

Rama

### 2.2 · Día 4, a las 10:00

*Epifanía: le enseñás a no necesitarte, ángulo 4*

**Asunto:** le estás enseñando a no necesitarte

{{nombre}}, el que mira tu video explicando un ejercicio lo aprende, lo guarda y se va,

ya tiene lo que vino a buscar, no le hacés falta

Cuando a uno le duele algo no busca una clase, busca a alguien que entienda qué le pasa

"3 ejercicios para la espalda" le habla al que quiere entrenar solo, "por qué te sigue doliendo la espalda aunque entrenes" le habla al que necesita ayuda

El tema es el mismo, cambia quién se siente llamado

Rama

### 2.3 · Día 10, a las 10:00

*Creencia: "yo soy entrenador, no vendedor", ángulos 13 y 14*

**Asunto:** "yo soy entrenador, no vendedor"

{{nombre}}, cada vez que lograste que alguien haga una repetición más cuando ya no quería, vendiste,

lo hacés todos los días y nunca te dio vergüenza

La vergüenza aparece cuando hay plata en el medio, porque sentís que le estás sacando algo

Miralo al revés, el que se va sin que le ofrezcas nada se lleva el mismo problema con el que vino, y vos seguís en el trabajo fijo que querés largar

Ofrecer tu ayuda también es ayudar

Rama

### 2.4 · Día 20, a las 10:00

*Epifanía: no te falta información, ángulos 10 y 11*

**Asunto:** la verdad de por qué no arrancaste

{{nombre}}, hace casi tres semanas te mandé el plan, y si todavía no lo tocaste, eso te dice algo importante,

no te falta información, si fuera eso, con el plan alcanzaba, y con todos los cursos que hiciste también

Los que ves viviendo de lo que les gusta no esperaron a sentirse listos, arrancaron con lo que sabían

Sentirse listo viene después de empezar, igual que las ganas de entrenar

Rama

---

## Secuencia 3: dejó el contacto y no terminó el quiz (2 emails)

Se corta apenas lo termina.

### 3.1 · 1 hora después

**Asunto:** te fuiste justo antes de lo bueno

{{nombre}}, te faltan siete preguntas de un toque y te mando tu plan,

[LINK_QUIZ]

Rama

### 3.2 · Al día siguiente, a las 10:00

*Epifanía: eso no es un negocio, es suerte, ángulo 15*

**Asunto:** no sabés cuánto vas a ganar el mes que viene

{{nombre}}, y mientras no lo sepas, eso no es un negocio, es suerte,

un mes te recomiendan y zafás, al otro no y la sufrís

El plan te muestra cómo conseguir asesorados online sin esperar a que alguien hable de vos

Es gratis y es un minuto, [LINK_QUIZ]

Si no te interesa todo bien, no te escribo más por esto

Rama

---

## Secuencia 4: empezó a aplicar y no agendó (3 emails)

Se corta cuando agenda.

### 4.1 · 30 minutos después

**Asunto:** casi agendás

{{nombre}}, te faltó lo último, elegir día y horario,

es un minuto, [LINK_LLAMADA]

Rama

### 4.2 · Al día siguiente, a las 10:00

*Creencia: "todos venden humo", ángulos 18 y 19*

**Asunto:** "otro más que me quiere vender"

{{nombre}}, si pensaste eso te entiendo,

capaz ya le pagaste a uno que te dio una plantilla, o quemaste plata en anuncios y te llegaron curiosos

Lo más probable es que nadie haya mirado tu caso antes de cobrarte, te dieron lo mismo que a todos

Vos no le das la misma rutina a dos alumnos distintos, con tu negocio pasa igual

Acá empezamos al revés, primero miramos lo tuyo, y si no te puedo ayudar te lo digo

[LINK_LLAMADA]

Rama

### 4.3 · Día 3, a las 10:00

**Asunto:** última vez que te escribo por esto

{{nombre}}, si no es el momento, todo bien,

si te frenó una duda, respondeme y la vemos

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

{{nombre}}, ya tenés tu llamada, el día, la hora y el link te llegan en otro mail,

hablamos de tu caso, dónde estás, qué te frena y cómo salís de ahí

Hasta ese día te voy a mandar varios mails cortos, leelos, te van a servir aunque no trabajemos juntos

Ahora hacé una sola cosa, aceptá la invitación en tu calendario

Rama

PD: si no te llegó, fijate en spam o en promociones

### 5.2 · Día 1, 2 horas después

*Cómo prepararse, con epifanía: cuánto vale tu hora*

**Asunto:** sin estos 3 números no vengas

{{nombre}}, anotalos en el celular, a ojo está bien,

cuánto ganás por mes

cuántas horas por día trabajás

cuántos asesorados online tenés

Ahora dividí lo que ganás por las horas que trabajás en el mes, eso es lo que vale tu hora hoy

Suele dar menos de lo que uno piensa, y explica por qué sumar horas no te cambia el mes

Traelos a la llamada, arrancamos por ahí

Rama

### 5.3 · Día 1, 4 horas después

*Creencia: "las mentorías no sirven", ángulo 19*

**Asunto:** te vendieron humo

{{nombre}}, pagaste, te dieron 80 horas de clases, un grupo con 300 personas y un "metele que se puede", y quedaste igual,

entonces pensás "las mentorías no sirven"

Es lo mismo que te dice un alumno cuando te cuenta que a él el gimnasio no le funciona

Y vos ya sabés lo que pasó, hacía una rutina copiada de internet y no lo miraba nadie

El gimnasio no falló, faltó alguien que mirara su caso, con lo tuyo pasó igual

Rama

PD: antes de pagarle a cualquiera, a mí también, preguntá quién va a mirar lo tuyo

### 5.4 · Día 1, 6 horas después

*Epifanía: si elige el cliente, vos no sos el experto, con caso, ángulo 8*

**Asunto:** tu lista de planes te hace ver barato

{{nombre}}, imaginate que vas al médico con dolor de rodilla, te ofrece básico, premium o full, y te pide que elijas vos,

no volvés más

Eso le hacés a tu cliente cuando le mandás la lista de planes

Te escribió porque no sabe qué necesita, y le devolvés la decisión, entonces elige por lo único que entiende, el precio

Nahue estructuró su servicio y pudo cobrar más, mirá cómo lo cuenta

[LINK_CASOS]

Rama

### 5.5 · Día 1, 8 horas después

*Creencia: "me falta saber más", y cómo trabajamos, ángulos 1, 2 y 17*

**Asunto:** otro curso no te va a salvar

{{nombre}}, contá los cursos que hiciste en los últimos años, y al lado de cada uno poné cuántos clientes te trajo,

estudiar se siente como avanzar, y es más cómodo que mostrarte y decir tu precio

Por eso podés saber cada vez más y seguir vendiéndote igual que cualquiera

No te falta saber, te falta saber demostrarlo en contenido, y que el que entra no se te vaya al segundo mes

Eso lo trabajamos con chats 1 a 1, llamadas 1 a 1 y clases cortas para ver y aplicar

Rama

### 5.6 · Día 1, 10 horas después

*Expectativas realistas*

**Asunto:** no te voy a prometer plata

{{nombre}}, cuando un colega promete "10 kilos en un mes", vos ya sabés que es humo,

conmigo usá el mismo filtro, si alguna vez te prometo un número, desconfiá

En la llamada vas a ver cuál es tu problema principal y qué va primero, trabajemos juntos o no

Vos poné la verdad, aunque los números no te gusten, igual que le pedís a un alumno el primer día

Rama

### 5.7 · Día 2, a las 9:00

*Creencia: "no tengo tiempo", ángulos 9 y 13*

**Asunto:** no tenés tiempo, ese es el problema

{{nombre}}, "cuando afloje un poco arranco con lo online",

no afloja nunca, y no es casualidad

Cada hora que le vendés al gimnasio, o al trabajo fijo, es una hora menos para salir de ahí

Vos creés que no arrancás porque no tenés tiempo, y es al revés, no tenés tiempo porque no arrancaste

No hace falta largar todo, se empieza soltando la hora que menos te deja

Rama

### 5.8 · Día 2, a las 11:00

*Epifanía: tu físico le muestra lo lejos que está, ángulo 5*

**Asunto:** tu foto en cuero no vende

{{nombre}}, vos la subís para que vean que sabés,

tu cliente la mira y ve otra cosa, lo lejos que está él

Y el que se siente lejos no escribe, se va

Capaz lo que más orgullo te da mostrar es lo que lo está espantando

Joaco primero encontró su nicho y después duplicó sus clientes, en ese orden

[LINK_CASOS]

Rama

### 5.9 · Día 2, a las 13:00

*Epifanía: tres formas de no vender, ángulos 7 y 18*

**Asunto:** no lances ese programa de $47

{{nombre}}, seguro pensaste en alguna de estas tres,

lanzar algo de $47 o $97 "porque es más fácil"

poner plata en anuncios para que lleguen solos

hacer una certificación más

Parecen tres ideas distintas, pero las tres te salvan de lo mismo, hablar con una persona y decirle cuánto sale

Y esa charla es la que más te enseña, ahí escuchás por qué te compran y por qué no

Si hoy tenés ganas de hacer alguna, frená, lo vemos en la llamada

Rama

### 5.10 · Día 2, a las 15:00

*Epifanía: a los que no pagan los llamás vos, ángulos 4 y 6*

**Asunto:** a los que no tienen plata los trajiste vos

{{nombre}}, "me encanta lo que hacés, pero ahora no puedo",

el que te escribe eso casi siempre llegó por un video donde enseñabas algo gratis

Y el que viene por algo gratis busca más gratis, no te toca mala gente, la estás llamando

El que paga llega cuando un video cuenta su problema mejor de lo que él lo podría explicar

Cambiás lo que decís y cambia quién te escribe

Rama

### 5.11 · Día 2, a las 17:00

*Creencia: "si subo el precio se me van todos", ángulos 16 y 20*

**Asunto:** ojalá se te vaya la mitad

{{nombre}}, "si subo el precio se me van todos, acá nadie paga caro",

hacé la cuenta, si cobrás el doble y se te va la mitad, ganás lo mismo trabajando la mitad

O sea que lo que más miedo te da te deja igual de plata y con la tarde libre

Entonces el miedo no es a perder clientes, es a que te digan que no

Y un "no" a tu precio no es un "no" a vos, muchas veces es que no entendió qué le iba a cambiar

Rama

### 5.12 · Día 2, a las 19:00

*Creencia: "es una mala racha", ángulos 10, 12 y 15*

**Asunto:** no es una mala racha

{{nombre}}, entra un asesorado y se va otro, un mes bueno y dos malos, y te decís "ya va a repuntar",

capaz el año pasado te dijiste lo mismo

Cuando algo pasa siempre deja de ser una racha, es cómo está armado

Y lo que ves en otros coaches tampoco es suerte, armaron algo que funciona también en el mes malo

Ellos saben de dónde va a venir el próximo cliente, vos lo estás esperando

Rama

### 5.13 · Día 3, a las 9:00

*Resumen*

**Asunto:** si leés un solo mail, que sea este

{{nombre}}, lo que te quise decir en estos días, resumido:

no siempre te falta vender más, sino retener a la gente más tiempo

no te falta saber, te falta saber demostrarlo en contenido

no te falta tiempo, se lo vendés todo al gimnasio

no es el país, es lo que entienden de tu oferta

La que más te molestó leer es la más tuya, arrancamos por ahí

Rama

### 5.14 · Día 3, a las 11:00

*Creencia: "los entrenadores no están hechos para vender", ángulo 14*

**Asunto:** los entrenadores no están hechos para vender

{{nombre}}, eso te dijeron, o te lo dijiste vos después del último visto,

ahora acordate de la primera clase con un alumno nuevo

Le preguntaste qué le dolía, qué quería, qué había probado, y le dijiste qué necesitaba

Y te hizo caso

Eso era una venta, lo que odiás no es vender, es mandar un precio y rogar que contesten

Rama

### 5.15 · Día 3, a las 13:00

*Creencia: "mi caso es distinto", con casos, ángulos 3 y 11*

**Asunto:** "sí, pero mi caso es distinto"

{{nombre}}, lo vas a pensar cuando veas estos videos, así que te lo digo antes,

Juan Cruz pasó de la facultad a trabajar online

Cris creció en vistas y ventas, y lanzó su mentoría

Martín ordenó sus objetivos y empezó a vender más

Tres casos distintos entre sí, y ninguno es el tuyo, capaz ser distinto no era el problema

Mirá uno y fijate qué parte sí se parece

[LINK_CASOS]

Rama

### 5.16 · Día 3, a las 15:00

*Creencia: "todavía no estoy para esto"*

**Asunto:** ni se te ocurra echarte atrás

{{nombre}}, "mejor lo dejo para cuando tenga más clientes",

es como el que se quiere poner en forma antes de ir al gimnasio

A ese lo conocés, te lo dijo mil veces y nunca volvió

Vos ya sabés que el momento ideal no llega, se lo explicás a tus alumnos todo el tiempo

Esta vez el alumno sos vos

Rama

### 5.17 · Día 3, a las 17:00

*Epifanía: tu martes*

**Asunto:** tu martes me lo dice todo

{{nombre}}, pensá en un martes tuyo, la hora a la que arrancás, las horas que pasás entrenando gente, la hora a la que volvés,

ahora pensá en el martes que te gustaría tener dentro de un año

Si no cambia nada, dentro de un año te toca el mismo martes que hoy, ese es el costo de esperar, y no se ve porque nadie te lo cobra

De eso vamos a hablar, no de algoritmos

Rama

PD: si lo decidís con tu pareja o con un socio, contale hoy

### 5.18 · Día 3, a las 19:00, siempre el último

*Final, corto y directo*

**Asunto:** no me dejes esperando

{{nombre}}, se viene tu llamada,

buscá un lugar tranquilo, tené tus tres números y entrá dos minutos antes

El link está en el mail de confirmación, y si no podés, reprogramá desde ahí

Nos vemos

Rama
