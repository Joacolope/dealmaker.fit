// Tablas de los emails en Neon. Las crea solo api/_emails.js la primera vez que hacen falta; también herramientas/crear-tabla.js.
//   emails_contactos     un contacto por fila: zona horaria, si se dio de baja y cuándo es su llamada
//   emails_programados   una fila por email programado en Resend. estado: reservado (por mandar a Resend) · programado · cancelado ·
//                        error · cancelar-fallo (Resend no confirmó) · vencido (más de 60 días)
//   emails_programados_unico   el mismo correo no queda programado dos veces para la misma persona, aunque lleguen dos avisos juntos
module.exports = [
  `create table if not exists public.emails_contactos (
  email text primary key,
  zona text,
  cita_inicio timestamptz,
  baja timestamptz,
  actualizado timestamptz not null default now()
)`,
  `create table if not exists public.emails_programados (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  email text not null,
  secuencia text not null,
  correo text not null,
  entrega boolean not null default false,
  enviar_en timestamptz not null,
  estado text not null default 'reservado',
  resend_id text,
  detalle text
)`,
  `create unique index if not exists emails_programados_unico on public.emails_programados (email, correo)
  where estado in ('reservado', 'programado', 'cancelar-fallo')`,
  `create index if not exists emails_programados_email on public.emails_programados (email, enviar_en)`,
];
