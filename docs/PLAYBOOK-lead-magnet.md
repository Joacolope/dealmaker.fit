# Playbook · Lead magnet de plan.dealmakerconsulting.com

Réplica del embudo de `plan.speaksellers.com` para **DealMaker FIT**. Misma arquitectura, mismas reglas de tracking y
el mismo sistema de diseño; cambia el contenido (Roadmap DealMaker FIT, 4 etapas, fuente: `ETAPAS.pdf`).

## Piezas

| Pieza | URL (subdominio) | Archivo |
|---|---|---|
| Landing con formulario (8 pasos) | `/` | `plan/index.html`, `plan/app.js`, `plan/plan.css` |
| Endpoint que califica | `POST /api/recurso` | `api/recurso.js`, `api/_meta-capi.js` |
| Confirmación 1 (no califica) | `/confirmacion-1?e=1&c=…` | `plan/confirmacion-1/index.html` |
| Confirmación 2 (califica) | `/confirmacion-2?e=N&c=…&v=…` | `plan/confirmacion-2/index.html` |
| Roadmap por etapa | `/roadmap/<slug>` y `/roadmap/<slug>.pdf` | `plan/roadmap/` |

Slugs: `tecnico` (Etapa 01), `crecimiento` (02), `emprendedor` (03), `empresario` (04).
`/roadmap?e=N&c=…` redirige al documento de la etapa N.

## Formulario y calificación

Desde el 2026-12-30 (borrador, sin publicar) es un quiz de 8 pasos: **primero el contacto** y después 7 preguntas de un toque.
Referencias: nicomaggi.vercel.app/guia y acquisition.com (datos primero, una pregunta por pantalla).
Solo una barra de progreso amarilla (sin "Paso X de 8" ni porcentaje) y flecha para volver; opciones con círculo de selección.

1. ¿A dónde te mandamos tu plan? Nombre · país + WhatsApp · Email · Instagram, todos obligatorios (el país se completa solo por IP
   o zona horaria). "Siguiente" valida y manda el **registro parcial** (ver abajo).
2. ¿Hoy a qué te dedicás? `online` / `entrenador` / `nutricionista` / `kinesiologo` / `dueno` (Dueño de gimnasio o estudio) /
   `estudiante` / `otro` (Trabajo en otra cosa). Estudiante y otro no califican. `empleado` y `osteopata` son opciones viejas
   que el servidor sigue aceptando (empleado no califica).
3. ¿Cómo trabajás hoy? → `modalidad`: `presencial` / `mixto` / `online` / `sin-clientes`.
4. ¿Cuántas horas por día trabajás en presencial? → `horas`: `no-presencial` / `menos-4` / `4-8` / `8-10` / `mas-10`.
5. ¿Cuánto generás por mes con tu profesión? (USD) `nada` / `menos-1000` / `1000-2000` / `2000-3000` / `3000-4000` / `4000-5000` / `mas-5000`.
   Etapa: nada o menos de 1.000 → 1 · 1.000 a 3.000 → 2 · 3.000 a 5.000 → 3 · más de 5.000 → 4.
   `ejerce` no se pregunta: el formulario lo manda como `no` si eligió "Todavía nada" y `si` en el resto.
6. ¿Cuántos asesorados online tenés hoy? → `asesorados`: `ninguno` / `1-5` / `6-15` / `16-30` / `mas-30`.
7. ¿Qué te frena hoy? → `bottleneck`: `consultas` / `no-compran` / `horas` / `pasar-online` / `precio` / `solo`.
   Arma el mensaje de WhatsApp de la confirmación 2 ("donde más ayuda necesito es en …"). Las opciones viejas siguen aceptadas.
8. ¿Publicás contenido en Instagram? → `contenido`: `casi-nunca` / `a-veces` / `semanal` / `diario`. Al tocar la opción se envía todo.

Cada respuesta viaja con su `_texto` (la frase de la opción). `modalidad`, `horas`, `asesorados` y `contenido` son opcionales
para el servidor (la página vieja no las manda) y quedan en la columna `datos` de Neon, sin columnas propias.

**Registro parcial:** al pasar el paso 1, el contacto se manda a `/api/recurso` con `parcial: true` y queda en Vercel Blob
(carpeta `roadmap-parciales/`). No va a Meta ni a la tabla de Neon.

**Dos webhooks de GHL** (`api/_ghl.js`):
- `GHL_WEBHOOK_URL`: solo los leads del plan que califican, recién al terminar el paso 8 (el de siempre, no cambia).
- `GHL_WEBHOOK_CONTACTOS_URL` (opcional): todos los demás contactos, para las secuencias de email y WhatsApp. Cada envío lleva
  `tipo`: `plan-parcial` (dejó el contacto y no terminó), `plan-no-califica`, `aplicacion-parcial`, `aplicacion-califica` o
  `aplicacion-no-califica`. Si la variable no está cargada no se manda nada y todo sigue funcionando.

`califica = facturacion` de 1.000 USD o más `&& profesion` no es `empleado`, `estudiante` ni `otro`. Las demás preguntas no
califican ni descalifican.
`prioridad` (para el setter; va a GHL, a la base y al Lead de Meta como dato): `alta` = califica, ya tiene asesorados online y
publica todas las semanas o todos los días · `media` = el resto de los que califican · `baja` = no califica.
**Semáforo** (`semaforo`, lo decide el servidor; va a GHL, a la base y al Lead de Meta como dato): a dónde va cada persona al terminar.
- `rojo` = no califica → confirmación 2: pide el plan por WhatsApp y se le manda. Queda en el seguimiento por email. Sin Lead a Meta.
- `amarillo` = califica con prioridad media → confirmación 2: pide el plan por WhatsApp y el setter busca agendarle la llamada. Lead por CAPI.
- `verde` = califica con prioridad alta → va directo a la landing (`dealmakerconsulting.com/?de=plan&e=…&c=…&v=…&b=…`): ve el video
  y el calendario, que abre con sus datos cargados. Arriba del hero y debajo del calendario tiene el link para pedir solo el plan
  por WhatsApp (sin ningún texto que diga que calificó). Lead por CAPI y por el píxel antes de salir del quiz.
El mensaje de WhatsApp sale de `assets/mensaje-wa.js` (lo comparten la confirmación 2 y la landing).
La confirmación 1 (botón directo al roadmap) ya no la usa el formulario; queda para los links viejos.
La etapa (qué documento recibe) sale siempre de la facturación.

## Aplicación a la llamada (`/aplicar`, borrador sin publicar)

Módulo aparte del plan: `aplicar.html`, `assets/aplicar.js`, `assets/aplicar.css` y `api/aplicacion.js`. Cada módulo funciona
aunque el otro se apague. Todavía ningún botón del sitio lleva a `/aplicar`; cuando se publique, los "Agendar llamada" de la
landing pasan a apuntar ahí (hoy van directo al calendario de `#agenda`).

Pasos (visita fría: 9; viniendo del plan en el mismo navegador: 6, porque no repite contacto, profesión ni ingresos):
contacto → `profesion` → `facturacion` → `objetivo` (texto, hasta 300 caracteres) → `probado` (varias: `contenido` / `anuncios` /
`recomendaciones` / `curso` / `nada`) → `precio` (`no-cobro` / `menos-50` / `50-100` / `100-200` / `mas-200`) → `urgencia`
(`este-mes` / `1-3-meses` / `mas-adelante` / `mirando`) → `inversion` (`si` / `financiar` / `no`) → `decision` (`solo` / `acompanado`).

Lo que ya se sabe viaja en la cookie `dm_lead` (30 días, dominio `dealmakerconsulting.com`): contacto, profesión e ingresos.
La escriben el quiz del plan y esta página. "Cambiar mis datos" la borra y vuelve a pedir todo.

`califica` = profesión que no sea `estudiante` ni `otro` `&&` ingresos de 1.000 USD o más `&&` `inversion` distinta de `no`
`&&` `urgencia` distinta de `mirando`. `prioridad`: `alta` = quiere empezar este mes y puede invertir sin financiar · `media` = el
resto de los que califican · `baja` = no califica.
- Califica → se muestra el calendario de GHL con nombre, email y WhatsApp precargados (`first_name`, `last_name`, `email`, `phone`)
  y sale `SubmitApplication` a Meta por CAPI y por el píxel con el mismo `event_id`. `Schedule` sigue saliendo en `/gracias`.
- No califica → pantalla con el botón al plan gratis. No ve el calendario ni va a Meta; queda para el seguimiento por email.

Todo queda en Vercel Blob (`aplicaciones/` y `aplicaciones-parciales/`) y va al webhook de contactos de GHL si está cargado.
No usa la tabla de Neon (el reintento diario de Meta es solo para el Lead del plan).

## Emails por Resend (borrador, apagado)

`api/_emails.js` programa en Resend la secuencia entera cuando pasa algo y cancela lo pendiente cuando la persona avanza, agenda o
se da de baja. Los textos se editan en `docs/EMAILS-embudo.md` y se pasan al sitio con `node herramientas/armar-emails.js`.

| Pasa esto | Secuencia | Corta |
|---|---|---|
| Deja el contacto en el quiz | 3 | |
| Termina el quiz en amarillo o verde | 1 | la 3 |
| Termina el quiz en rojo, o no califica en la aplicación | 2 | la 3 o la 4 |
| Empieza la aplicación | 4 | la 1, la 2 y la 3 |
| Agenda la llamada (aviso de GHL a `/api/cita`) | 5 | todas las otras |
| Cancela la llamada | | la 5 |
| Se da de baja (`/api/baja`) | | todo, para siempre |

El email con el plan (1.1 o 2.1) sale una sola vez y no se corta aunque agende. Cada persona está en una sola secuencia a la vez.
Los horarios son los de la persona y ninguno sale entre las 22 y las 8 (salvo el 5.1, que sale al agendar).
Queda registro en Neon: `emails_contactos` y `emails_programados` (`api/_emails-tablas.js`).

**Para encenderlo, en orden:**
1. Crear la cuenta de Resend y verificar un subdominio de envío (por ejemplo `mail.dealmakerconsulting.com`) con los registros DNS que da Resend.
2. Las tablas de Neon se crean solas con el primer email (o a mano, con `node herramientas/crear-tabla.js`).
3. Cargar en Vercel, Production: `RESEND_API_KEY`, `EMAILS_REMITENTE`, `EMAILS_SECRETO`, `EMAILS_CITA_CLAVE` y, si hace falta, `EMAILS_RESPONDER_A`.
4. Publicar, con `EMAILS_SOLO_A` = tu email y `EMAILS_ACTIVOS` = `si`. Hacer el quiz y agendar una prueba.
5. Conectar GoHighLevel (abajo) y borrar `EMAILS_SOLO_A` para que reciban todos. Cada cambio de variable necesita un deploy nuevo.

**Conectar GoHighLevel:** tres workflows sobre el calendario de la llamada (cita agendada, reprogramada y cancelada), cada uno con la
acción Webhook, POST a `https://dealmakerconsulting.com/api/cita`, y en Custom Data `clave` = el valor de `EMAILS_CITA_CLAVE` y
`evento` = `agendada`, `reprogramada` o `cancelada`. GHL agrega solo el email y la hora de la cita (`calendar.startTime` y
`calendar.selectedTimezone`). Eso hay que confirmarlo con una cita de prueba: si la hora no llega así, `/api/cita` responde 422 y
no manda la secuencia 5. En ese caso se agregan `inicio` y `zona` en Custom Data.

Si las secuencias salen por acá, no hay que armarlas también en GHL: llegarían dobles.

## Diferencias con el original

- **Datos:** en vez de Supabase, todo registro queda en Neon y cada lead **calificado** además va al **Inbound Webhook de GoHighLevel** (`GHL_WEBHOOK_URL`), que manda la notificación.
  Como no hay base propia, el "repetido" lo resuelve GHL (contacto por email) y Meta (mismo `event_id` por email).
  Lleva: contacto, respuestas (`ejerce`, `profesion`, `modalidad`, `horas`, `facturacion`, `asesorados`, `bottleneck`, `contenido`,
  cada una con su `_texto`), `prioridad`, etapa,
  `utm_source/medium/campaign/content/term/id`, `fbclid`, `fbc`, `fbp`, `ip`, `user_agent`, `event_id`, `pagina` y `prueba`.
- **Mail:** apagado hasta encender Resend (ver "Emails por Resend").
- **Práctica constante (roleplay):** el roadmap de DealMaker no la define, así que las etapas no tienen esa hoja.
  Cada etapa cierra con su trampa, su señal de avance y lo que hace falta para pasar a la siguiente.
- **Acento:** amarillo `#FFEE07`. Sobre blanco no se lee como texto, así que se usa como marcador/subrayado; en las
  hojas oscuras, los títulos van con el degradado amarillo.
- **GTM:** el subdominio no carga GTM; solo el píxel de Meta (`/api/medicion`, ID en `META_PIXEL_ID`): PageView en todas las páginas y Lead en `/confirmacion-2`, los dos con el mismo `event_id` que manda el servidor.

## Variables de entorno (Vercel, Sensitive)

`GHL_WEBHOOK_URL` · `META_PIXEL_ID` · `META_CAPI_ACCESS_TOKEN` · `META_TEST_EVENT_CODE` (opcional).

Base propia: cada registro (califique o no) va a **Neon** (Vercel Marketplace, recurso `dealmaker-leads`, tabla
`roadmap_registros`, `docs/neon-roadmap.sql`) y de respaldo a Vercel Blob privado (`dealmaker-leads`). Ver `api/_leads.js`.
Exportar a CSV: `node herramientas/exportar-leads.js leads.csv [--calificados]` (lee `DATABASE_URL` de `.env.local`).
El Lead a Meta sale de `/api/recurso` por CAPI (no del workflow de GHL), en paralelo con GHL y aunque GHL falle.
Si Meta no responde, se reintenta en el momento (2 intentos) y, si igual falla, el cron diario `/api/reintentar-meta`
(12:00 UTC, `CRON_SECRET`) lo vuelve a mandar desde Neon con el mismo `event_id`, hasta 7 días.
Para reenviar calificados que no llegaron (máx. 7 días): exportar el CSV de GHL y correr
`node herramientas/reenviar-leads-meta.js leads.csv --probar` (después sin `--probar`, con `META_PIXEL_ID` y `META_CAPI_ACCESS_TOKEN` en el entorno).

## Pruebas

Siempre con emails `@resend.dev` y `utm_source=prueba-tecnica`. Un lead de prueba que califica solo manda Lead a Meta
si viene `test_event_code` (cae en "Probar eventos").
En la vista previa de Vercel, `/?plan=1` hace que ese navegador vea el subdominio; `/?plan=0` lo apaga.

## Mantenimiento

- Texto del roadmap: `plan/roadmap/etapas.js`, `cuello.js` (diagnóstico) y `practica.js` (ideas, ejemplos y cuentas, nada para copiar y pegar). Después, regenerar los PDFs:
  `npx serve -l 4190 plan` y `bash herramientas/armar-roadmap-pdf.sh`.
- Vista previa del hero: tarjetas dibujadas con HTML/CSS en `plan/index.html` (`.previa`, `.hoja`), sin imágenes. `plan/previa-portada.webp` queda solo para `og:image`.
- Prueba social: testimonios en video desde `/assets/casos.js` (misma lista que la landing principal) y portadas de casos en `plan/casos/*.webp` (720 × 900).
- Vista local igual a producción: `node herramientas/servir-plan.js` (puerto 4191; sirve `/plan` en la raíz y `/assets`).
- Número de WhatsApp, mensaje y desafío: `plan/confirmacion-2/index.html`.
