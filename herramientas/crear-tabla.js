// Crea (o deja como están) las tablas en Neon: roadmap_registros (docs/neon-roadmap.sql) y las de emails (docs/neon-emails.sql)
// Uso: node herramientas/crear-tabla.js   (lee DATABASE_URL del entorno o de .env.local)
const fs = require('fs');
const path = require('path');
const { neon } = require('@neondatabase/serverless');

const raiz = path.join(__dirname, '..');
let url = process.env.DATABASE_URL;
if (!url && fs.existsSync(path.join(raiz, '.env.local'))) {
  const m = fs.readFileSync(path.join(raiz, '.env.local'), 'utf8').match(/^DATABASE_URL="?([^"\r\n]+)"?/m);
  if (m) url = m[1];
}
if (!url) { console.error('Falta DATABASE_URL'); process.exit(1); }

const sql = neon(url);
const sentencias = ['docs/neon-roadmap.sql', 'docs/neon-emails.sql']
  .map(f => fs.readFileSync(path.join(raiz, f), 'utf8')).join('\n')
  .replace(/--.*$/gm, '').split(';').map(s => s.trim()).filter(Boolean);

(async () => {
  for (const s of sentencias) await sql.query(s);
  const columnas = await sql.query("select count(*)::int as n from information_schema.columns where table_name = 'roadmap_registros'");
  console.log('Tabla roadmap_registros lista con', columnas[0].n, 'columnas');
  console.log('Tablas de emails listas: emails_contactos y emails_programados');
})().catch(e => { console.error(e.message); process.exit(1); });
