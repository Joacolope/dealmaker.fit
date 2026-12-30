# Emails del embudo (borrador, propuesta de copies)

Solo emails, el WhatsApp va aparte. Casual y corto, con comas en vez de puntos, sin guiones largos y con "PD:". Asuntos atrevidos.
Cada email busca una epifanía, no dar un tip: la persona se da cuenta de algo sola. Lo que la frena se nombra como una creencia suya.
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

¿Cuál elegiste?, respondeme y te leo

Rama

PD: mañana te escribo por algo que pasa en tus reels y seguro no viste

### 1.2 · Al día siguiente, a la misma hora

*Epifanía: no te falta gente, te sobra la que no compra, ángulos 4, 5 y 6*

**Asunto:** tus videos los miran otros entrenadores

{{nombre}}, abrí tu último reel y mirá quién le dio like,

¿cuántos son entrenadores?

¿Y cuántos de esos te van a pagar?

Vos creés que te falta gente, y capaz te sobra, pero de la que no compra

Sin darte cuenta hacés contenido para que tus colegas no te critiquen, y tu cliente pasa de largo

¿Cuántos likes eran de colegas?, respondeme con el número

Rama

PD: por si perdiste el plan, [LINK_PLAN]

### 1.3 · Día 3, a las 10:00

*Epifanía: el cliente no puede medir cuánto sabés, con caso, ángulos 1, 2 y 3*

**Asunto:** el pibe de 20 te está ganando

{{nombre}}, vos estudiaste años, él hizo dos cursos, y el que tiene la agenda llena es él,

¿sabe más?, no, y ahí está la trampa

Tu cliente no puede medir cuánto sabés, solo nota si entendés lo que le pasa

Por eso te mete en la misma bolsa que al que promete bajar 5 kilos en un mes

Joaco encontró su nicho y duplicó sus clientes, mirá cómo lo cuenta

[LINK_CASOS]

Rama

PD: ¿podés decir en una frase a quién ayudás?, si te trabás vos, imaginate tu cliente

### 1.4 · Día 5, a las 10:00

*Creencia: "en Latam nadie paga caro", ángulos 16 y 20*

**Asunto:** "acá nadie paga eso"

{{nombre}}, ¿cuántas veces lo dijiste?

Ahora pensá en el último que te dijo "está caro", y en el celular desde el que te lo escribió

Plata había, lo que no vio es qué le iba a cambiar a él

Si vendés "rutina y dieta por WhatsApp" te compara por precio, si vendés "volver a entrenar sin dolor de espalda", ¿con qué te compara?

No es el país, es lo que entendió

En la llamada miramos qué entiende la gente cuando lee tu oferta

[LINK_LLAMADA]

Rama

### 1.5 · Día 7, a las 10:00

*Epifanía: no tenés un negocio, tenés un trabajo sin jefe, ángulos 9 y 10*

**Asunto:** no tenés un negocio

{{nombre}}, si mañana quisieras ganar el doble, ¿qué tendrías que hacer?

Si la respuesta es "trabajar el doble", y ya estás 10 o 12 horas por día, no tenés un negocio, tenés un trabajo sin jefe

Ese otro coach que mirás de reojo no trabaja más horas que vos, dejó de vender horas

Hablemos y vemos por dónde salís vos

[LINK_LLAMADA]

Rama

PD: no hace falta que tengas todo ordenado, para eso es la llamada

### 1.6 · Día 10, a las 10:00

*Último empujón, ángulos 11 y 15*

**Asunto:** ¿me estás ignorando?

{{nombre}}, todo bien si es así, pero decime,

¿seguís queriendo vivir de esto, sin un mes bueno y dos malos, o lo dejamos para más adelante?

Respondeme "sí" y te digo tu primer paso, o "más adelante" y no te jodo más con la llamada

Rama

PD: si ya lo tenés decidido, [LINK_LLAMADA]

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

{{nombre}}, subís un video explicando un ejercicio, ¿y qué hace el que lo mira?

Lo aprende, lo guarda y se va

Cuando a vos te duele algo no buscás una clase, buscás a alguien que entienda qué te pasa

Tu cliente es igual, y en tus videos encuentra al profesor, no al que lo entiende

Mirá tu último posteo y preguntate, ¿esto le habla a él o le da una clase?

Rama

### 2.3 · Día 10, a las 10:00

*Creencia: "yo soy entrenador, no vendedor", ángulos 13 y 14*

**Asunto:** "yo soy entrenador, no vendedor"

{{nombre}}, ¿cuántas veces lograste que alguien haga una repetición más cuando ya no quería?

Eso es vender, y lo hacés todos los días

La vergüenza te aparece solo cuando hay plata en el medio, porque sentís que le estás sacando algo

¿Y si es al revés?, el que se va sin que le ofrezcas nada sigue con el mismo problema, y vos con el trabajo fijo que querés largar

Pensá en alguien que podrías haber ayudado y no le dijiste nada, ¿quién fue?

Rama

### 2.4 · Día 20, a las 10:00

*Epifanía: no te falta información, ángulos 10 y 11*

**Asunto:** decime la verdad, ¿hiciste algo?

{{nombre}}, hace casi tres semanas te mandé el plan,

si no lo tocaste, ya sabés algo importante, no te falta información

Si fuera eso, con el plan alcanzaba, y con todos los cursos que hiciste también

Los que ves viviendo de lo que les gusta no saben más, un día dejaron de mirar y arrancaron

¿Qué es lo que te está frenando de verdad?, contame en una línea y te leo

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

**Asunto:** ¿cuánto vas a ganar el mes que viene?

{{nombre}}, si no tenés idea, eso no es un negocio, es suerte,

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

Ahora fijate en algo, ¿alguno miró tu caso antes de cobrarte?

Capaz no fallaste vos, ni falla todo el rubro, te dieron lo mismo que a todos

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

¿Te lo esperabas?

Traelos a la llamada, arrancamos por ahí

Rama

### 5.3 · Día 1, 4 horas después

*Creencia: "las mentorías no sirven", ángulo 19*

**Asunto:** ¿te vendieron humo?

{{nombre}}, pagaste, te dieron 80 horas de clases, un grupo con 300 personas y un "metele que se puede", y quedaste igual,

entonces pensás "las mentorías no sirven"

Ahora, si un alumno te dice "a mí el gimnasio no me funciona", ¿qué le preguntás?

Qué rutina hacía, y quién lo miraba

Una copiada de internet, y nadie

Bueno, es lo mismo

Rama

PD: antes de pagarle a cualquiera, a mí también, preguntá quién va a mirar lo tuyo

### 5.4 · Día 1, 6 horas después

*Epifanía: si elige el cliente, vos no sos el experto, con caso, ángulo 8*

**Asunto:** tu lista de planes te hace ver barato

{{nombre}}, vas al médico con dolor de rodilla y te dice "tengo básico, premium y full, ¿cuál querés?"

¿Volvés?

Eso le hacés a tu cliente cuando le mandás la lista de planes

Le estás pidiendo que decida él, cuando te escribió porque no sabe

Nahue estructuró su servicio y pudo cobrar más, mirá cómo lo cuenta

[LINK_CASOS]

Rama

### 5.5 · Día 1, 8 horas después

*Creencia: "me falta saber más", y cómo trabajamos, ángulos 1, 2 y 17*

**Asunto:** otro curso no te va a salvar

{{nombre}}, contá los cursos que hiciste en los últimos años,

¿cuántos clientes te trajo cada uno?

Estudiar se siente como avanzar, y es más cómodo que mostrarte y decir tu precio

A vos no te falta saber, falta que se note, y que el que entra no se te vaya al segundo mes

Eso lo trabajamos con chats 1 a 1, llamadas 1 a 1 y clases cortas para ver y aplicar

Rama

### 5.6 · Día 1, 10 horas después

*Expectativas realistas*

**Asunto:** no te voy a prometer plata

{{nombre}}, si un colega promete "10 kilos en un mes", ¿qué pensás de él?

Bueno, conmigo hacé lo mismo, si alguna vez te prometo un número, desconfiá

En la llamada vas a ver cuál es tu problema principal y qué va primero, trabajemos juntos o no

Vos poné la verdad, aunque los números no te gusten, igual que le pedís a un alumno el primer día

Rama

### 5.7 · Día 2, a las 9:00

*Creencia: "no tengo tiempo", ángulos 9 y 13*

**Asunto:** no tenés tiempo, ese es el problema

{{nombre}}, ¿hace cuánto decís "cuando afloje un poco arranco con lo online"?

No afloja nunca, y no es casualidad

Cada hora que le vendés al gimnasio, o al trabajo fijo, es una hora menos para salir de ahí

No es que no tengas tiempo para esto, es que no tenés tiempo por no haber hecho esto

Pensá en qué hora de tu semana te dolería menos soltar, y anotala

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

{{nombre}}, ¿pensaste en alguna de estas?

lanzar algo de $47 o $97 "porque es más fácil"

poner plata en anuncios para que lleguen solos

hacer una certificación más

Parecen tres ideas distintas, pero las tres te salvan de lo mismo, hablar con una persona y decirle cuánto sale

Si hoy tenés ganas de hacer alguna, ya sabés de qué te estás escapando, traelo a la llamada

Rama

### 5.10 · Día 2, a las 15:00

*Epifanía: a los que no pagan los llamás vos, ángulos 4 y 6*

**Asunto:** a los que no tienen plata los trajiste vos

{{nombre}}, "me encanta lo que hacés, pero ahora no puedo", ¿te suena?

Pensá de qué video vino esa persona

Seguro era uno donde enseñabas algo gratis

El que llega por algo gratis viene a buscar más gratis, no te toca mala gente, la estás llamando

¿Y qué tendría que decir un video tuyo para que te escriba el que sí quiere pagar?

Pensalo, lo vemos en la llamada

Rama

### 5.11 · Día 2, a las 17:00

*Creencia: "si subo el precio se me van todos", ángulos 16 y 20*

**Asunto:** ¿y si se te va la mitad?

{{nombre}}, "si subo el precio se me van todos, acá nadie paga caro",

hacé la cuenta, si cobrás el doble y se te va la mitad, ganás lo mismo trabajando la mitad

O sea que lo que más miedo te da te deja igual de plata y con la tarde libre

Entonces no le tenés miedo a perder clientes, le tenés miedo a que te digan que no

Es otro problema, y ese se arregla

Rama

### 5.12 · Día 2, a las 19:00

*Creencia: "es una mala racha", ángulos 10, 12 y 15*

**Asunto:** no es una mala racha

{{nombre}}, entra un asesorado y se va otro, un mes bueno y dos malos, y te decís "ya va a repuntar",

¿el año pasado no decías lo mismo?

Si pasa siempre no es una racha, es cómo está armado

Y lo que ves en otros coaches tampoco es suerte, armaron algo que funciona también en el mes malo

¿Qué querés que sea distinto en 6 meses?, escribilo, es lo primero que te voy a preguntar

Rama

### 5.13 · Día 3, a las 9:00

*Resumen*

**Asunto:** si leés uno solo, que sea este

{{nombre}}, lo que te quise decir en estos días,

no te falta gente, te sobra la que no compra

no te falta saber, falta que se note

no te falta tiempo, se lo vendés todo al gimnasio

no es el país, es lo que entienden de tu oferta

¿Con cuál te enojaste un poco?, es por esa, arrancamos ahí

Rama

### 5.14 · Día 3, a las 11:00

*Creencia: "los entrenadores no están hechos para vender", ángulo 14*

**Asunto:** los entrenadores no están hechos para vender

{{nombre}}, eso te dijeron, ¿no?, o te lo dijiste vos después del último visto,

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

**Asunto:** ¿te estás por echar atrás?

{{nombre}}, "mejor lo dejo para cuando tenga más clientes",

es como el que se quiere poner en forma antes de ir al gimnasio

¿Cuántas veces lo escuchaste?, ¿y cuántos de esos volvieron?

Si algo te da vueltas, respondeme con una línea y lo vemos

Rama

### 5.17 · Día 3, a las 17:00

*Epifanía: tu martes*

**Asunto:** ¿cómo es tu martes?

{{nombre}}, pensá en un martes tuyo, a qué hora arrancás, cuántas horas entrenás gente, a qué hora volvés,

ahora pensá en el martes que te gustaría tener dentro de un año

Si seguís haciendo lo mismo, ¿cuál de los dos te toca?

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
