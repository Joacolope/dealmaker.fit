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

**Registro parcial:** al pasar el paso 1, el contacto se manda a `/api/recurso` con `parcial: true`. Queda en Vercel Blob
(carpeta `roadmap-parciales/`) y, si está cargada `GHL_WEBHOOK_PARCIALES_URL`, va a ese webhook de GHL (para escribirle al que
abandonó). No va a Meta ni a la tabla de Neon, y no pasa por `GHL_WEBHOOK_URL`: el workflow de calificados no se entera.

A `GHL_WEBHOOK_URL` llegan **solo los leads que califican**, recién al terminar el paso 8.

`califica = facturacion` de 1.000 USD o más `&& profesion` no es `empleado`, `estudiante` ni `otro`. Las demás preguntas no
califican ni descalifican.
`prioridad` (para el setter; va a GHL, a la base y al Lead de Meta como dato): `alta` = califica, ya tiene asesorados online y
publica todas las semanas o todos los días · `media` = el resto de los que califican · `baja` = no califica.
No califica → confirmación 1 con el botón a su roadmap. Solo el que califica → confirmación 2 (WhatsApp)
y Lead por CAPI. La etapa (qué documento recibe) sale siempre de la facturación.

## Diferencias con el original

- **Datos:** en vez de Supabase, todo registro queda en Neon y cada lead **calificado** además va al **Inbound Webhook de GoHighLevel** (`GHL_WEBHOOK_URL`), que manda la notificación.
  Como no hay base propia, el "repetido" lo resuelve GHL (contacto por email) y Meta (mismo `event_id` por email).
  Lleva: contacto, respuestas (`ejerce`, `profesion`, `modalidad`, `horas`, `facturacion`, `asesorados`, `bottleneck`, `contenido`,
  cada una con su `_texto`), `prioridad`, etapa,
  `utm_source/medium/campaign/content/term/id`, `fbclid`, `fbc`, `fbp`, `ip`, `user_agent`, `event_id`, `pagina` y `prueba`.
- **Mail:** no se manda. El no calificado tiene el botón directo a su roadmap en la confirmación 1.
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

- Texto del roadmap: solo `plan/roadmap/etapas.js`. Después, regenerar los PDFs:
  `npx serve -l 4190 plan` y `bash herramientas/armar-roadmap-pdf.sh`.
- Vista previa del hero: tarjetas dibujadas con HTML/CSS en `plan/index.html` (`.previa`, `.hoja`), sin imágenes. `plan/previa-portada.webp` queda solo para `og:image`.
- Prueba social: testimonios en video desde `/assets/casos.js` (misma lista que la landing principal) y portadas de casos en `plan/casos/*.webp` (720 × 900).
- Vista local igual a producción: `node herramientas/servir-plan.js` (puerto 4191; sirve `/plan` en la raíz y `/assets`).
- Número de WhatsApp, mensaje y desafío: `plan/confirmacion-2/index.html`.
