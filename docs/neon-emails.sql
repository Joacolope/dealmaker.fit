-- Emails del embudo (api/_emails.js). Se crea con: node herramientas/crear-tabla.js
-- Un contacto por fila: zona horaria, si se dio de baja y cuándo es su llamada
create table if not exists public.emails_contactos (
  email text primary key,
  zona text,
  cita_inicio timestamptz,
  baja timestamptz,
  actualizado timestamptz not null default now()
);

-- Una fila por email programado en Resend.
-- estado: reservado (por mandar a Resend) · programado · cancelado · error · cancelar-fallo (Resend no confirmó) · vencido (más de 60 días)
create table if not exists public.emails_programados (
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
);

-- El mismo correo no puede quedar programado dos veces para la misma persona, aunque lleguen dos avisos juntos
create unique index if not exists emails_programados_unico on public.emails_programados (email, correo)
  where estado in ('reservado', 'programado', 'cancelar-fallo');
create index if not exists emails_programados_email on public.emails_programados (email, enviar_en);
