# dealmaker.fit

Embudo de dealmakerconsulting.com como sitio estático en Vercel (réplica de las páginas de GoHighLevel).

Estilo: paleta DealMaker sobre fondo blanco (texto `#0A0A0A`, acento amarillo `#FFEE07`) y tipografía estilo Apple (SF Pro, con Inter como respaldo). Variables en `assets/base.css`. Logo y favicon: `assets/logo-dm.svg`.

| Paso | Ruta | Archivo |
|---|---|---|
| Presentación | `/` (y `/presentacion`) | `index.html` |
| Agenda | `/agenda` (`/booking-page` redirige) | `agenda.html` |
| Gracias | `/gracias` | `gracias.html` |
| Página de nutrición | `/nutrigr-704299` | `nutrigr-704299.html` |
| No califica | `/nc` | `nc.html` |
| Privacidad y términos | `/privacidad`, `/terminos` | `privacidad.html`, `terminos.html` |

## Flujo

1. **Presentación**: hero + VSL, debajo el botón "Agendar llamada" (la promesa aparece en la barra fija al scrollear), casos de éxito, preguntas frecuentes y al final el calendario de GHL (`#agenda`). Todos los botones bajan al calendario.
2. **Agenda**: calendario de GHL `pRFjQaIoSsOr8Kms5skX` (link de respaldo: https://api.leadconnectorhq.com/widget/booking/pRFjQaIoSsOr8Kms5skX).
   La redirección después de agendar se configura en GHL (Calendario → Confirmación → redirect a `/gracias`).
3. **Gracias**: aviso de que les hablamos por WhatsApp (sin botones), videos antes de la llamada, propuesta de valor, preguntas y casos de éxito. Usa el mismo diseño que la Presentación (`assets/landing.css` + `assets/gracias.css`).
4. **Nutrición**: información previa a la llamada en texto (propuesta de valor, preguntas) + aviso de WhatsApp, mismo diseño que Gracias.

## Videos

El único video es el VSL de la Presentación (Wistia `oe3asyv4rr`). Los testimonios están en `assets/casos.js`.

## Tracking

Google Tag Manager `GTM-NQ8RKDRH` en las páginas del dominio principal (GA4), cargado desde `assets/aviso.js`. El píxel de Meta no va por GTM: ver "Pixel" más abajo.

## Deploy

Vercel, proyecto conectado a este repo. Cada push a `main` despliega.

## Promesas y Meta

El título, la barra fija y la imagen para compartir (`assets/compartir.jpg`) no llevan cifras de ingresos ni plazos.
Meta pide que toda promesa de ganancias tenga al lado, visible y sin enlaces, la aclaración de que no está garantizada
(https://www.facebook.com/business/help/2347037582714798), y puede rechazar el anuncio si no está. Por eso los casos de
éxito llevan esa aclaración debajo del título.

La página del plan sigue la misma regla: mismo título que la landing, casos sin cifras (`plan/casos/*-foto.webp`, recortes de las
portadas que tenían las cifras escritas) y `plan/compartir.jpg`. Los montos quedan solo en la pregunta 2 del formulario y en los roadmaps.

## Cookies y permiso para medir

`assets/aviso.js` muestra el aviso y decide si se mide, en los dos dominios. El píxel (`api/medicion.js`) y Google Tag Manager
(atributo `data-gtm`) esperan su respuesta.

- **Europa** (por la zona horaria): no se carga nada hasta que la persona acepta.
- **Resto:** se mide y se avisa; si rechaza, se corta y se borran las cookies de medición.
- La respuesta queda en la cookie `dm_cookies` (180 días, compartida entre los dominios). Un botón con `data-cookies` reabre el aviso.
- El formulario manda ese estado a `/api/recurso`: con `no` o `pendiente`, el Lead no va a Meta (`envio_capi` = `sin permiso de cookies`).

Textos legales: `privacidad.html` y `terminos.html` (los dos dominios enlazan a los del principal). Página de error: `404.html`.

## Pixel

Un solo píxel de Meta para los dos dominios. El ID no está escrito en ninguna página: sale de la variable de entorno
`META_PIXEL_ID` (ver `.env.example`).

- **Navegador:** cada página incluye `<script async src="/api/medicion"></script>`. `api/medicion.js` carga el píxel con ese ID.
- **Servidor (API de conversiones):** `api/_meta-capi.js`, con el token en `META_CAPI_ACCESS_TOKEN` (solo en Vercel, nunca en el repo).
- **Deduplicación:** cada evento sale por los dos lados con el mismo `event_id` y Meta se queda con uno.

| Evento | Dónde | Navegador | Servidor |
|---|---|---|---|
| PageView | todas las páginas de los dos dominios | `api/medicion.js` | `POST /api/evento` |
| Schedule | `/gracias` (a donde redirige GHL después de agendar), una vez por pestaña | `api/medicion.js` (`data-evento="Schedule"`) | `POST /api/evento` |
| Lead | formulario del roadmap, solo si califica | página siguiente (`/confirmacion-2`) | `POST /api/recurso` |

El servidor manda `client_ip_address`, `client_user_agent`, `fbp` y `fbc` (cookies `_fbp` / `_fbc`) y, en el Lead,
`em`, `ph`, `fn`, `ln`, `country` y `external_id` hasheados en SHA-256.

Probar: abrir cualquier página con `?test_event_code=TEST12345` (el código de "Probar eventos" del Administrador de eventos).
Los eventos del servidor de esa pestaña caen en "Probar eventos". El Lead de prueba se manda con un email `@resend.dev`.

GTM no tiene que cargar ningún píxel de Meta: si el contenedor tiene etiquetas de Meta (antes cargaba el píxel
`1083063284052786`), se duplican eventos. Se sacan desde Google Tag Manager, no desde este repo.

## Casos de éxito

La lista de testimonios está en `assets/casos.js` (una sola lista para la Presentación y Gracias).
Cada caso tiene nombre, resultado (opcional) y video: Loom (`loom`, `thumb`, `ratio` alto/ancho) o Drive (`drive`).
Al tocar un caso el video se abre en una ventana respetando si es vertical u horizontal.

## Subdominio plan.dealmakerconsulting.com (lead magnet)

Carpeta `plan/`, servida por `middleware.js` según el dominio (en el dominio principal, `/plan` redirige al subdominio).

- `/` → `plan/index.html`: registro (nombre, email, WhatsApp).
- `/gracias` → `plan/gracias.html`: descarga del PDF.
- `/plan.pdf` → `plan/plan.pdf`: el lead magnet (subir el archivo con ese nombre).

Los datos del formulario se mandan al webhook configurado en `WEBHOOK_URL` dentro de `assets/plan.js`
(campos: nombre, email, telefono, origen y UTMs, como form-urlencoded).
