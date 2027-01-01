# Recordatorios de la llamada (van en GoHighLevel)

Estos van sí o sí en GHL, porque dependen de la hora de la cita y GHL es el que sabe si la persona agendó, reprogramó o canceló.
Se arman en un workflow con disparador "cita agendada" en el calendario de la llamada, y cada uno espera hasta su momento.
Son solo emails, con comas en vez de puntos y sin guiones largos.

Campos de GHL que usan, revisá que se llamen así en tu cuenta: `{{contact.first_name}}`, `{{appointment.only_start_date}}`,
`{{appointment.only_start_time}}`, `{{appointment.meeting_location}}` y `{{appointment.reschedule_link}}`.

La firma dice Rama, cambiala si firma otra persona.

El R1 pide que respondan "voy". Las respuestas tienen que llegar a una casilla que alguien lea, revisalo en GHL.
El 5.1 sale casi al mismo tiempo desde otra dirección y pide "confirmo": la respuesta ayuda a la dirección que la recibe, por eso están en los dos.

---

## R1 · Al agendar

**Asunto:** tu llamada quedó agendada

{{contact.first_name}}, listo, tu llamada quedó agendada para el {{appointment.only_start_date}} a las {{appointment.only_start_time}},

el link para conectarte es este, {{appointment.meeting_location}}

Respondeme este mail con un "voy", así sé que venís y los que siguen no se te van a promociones

Agendala ahora en tu calendario así no se te pasa, y estate atento al WhatsApp, te vamos a escribir para confirmar

Si necesitás cambiar el horario, lo hacés acá, {{appointment.reschedule_link}}

Rama

## R2 · 24 horas antes

**Asunto:** mañana es tu llamada

{{contact.first_name}}, te recuerdo que mañana a las {{appointment.only_start_time}} tenemos tu llamada,

link para conectarte, {{appointment.meeting_location}}

Traé tres números, cuánto ganás por mes, cuántas horas por día trabajás y cuántos asesorados online tenés, a ojo está bien

Si no vas a poder, reprogramá acá así le dejás el lugar a otro, {{appointment.reschedule_link}}

Rama

## R3 · 1 hora antes

**Asunto:** en una hora nos vemos

{{contact.first_name}}, en una hora arranca tu llamada, a las {{appointment.only_start_time}},

link, {{appointment.meeting_location}}

Buscá un lugar tranquilo, con buena conexión, y si podés conectate desde la compu

Rama

## R4 · 10 minutos antes

**Asunto:** arrancamos en 10 minutos

{{contact.first_name}}, arrancamos en 10 minutos,

entrá por acá, {{appointment.meeting_location}}

Te espero

Rama

## R5 · No se presentó (15 minutos después, solo si la cita queda como ausente)

**Asunto:** no te vi en la llamada

{{contact.first_name}}, te esperé en la llamada y no llegaste a conectarte,

seguro surgió algo, no pasa nada

Si todavía querés que veamos tu caso, elegí otro horario acá, {{appointment.reschedule_link}}

Rama
