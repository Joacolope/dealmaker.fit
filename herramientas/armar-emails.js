// Arma api/_emails-textos.js a partir de docs/EMAILS-embudo.md, que es donde se editan los copies.
// Uso: node herramientas/armar-emails.js   (con --revisar no escribe: solo dice si el archivo está al día)
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const destino = path.join(raiz, 'api/_emails-textos.js');

const correos = {}, errores = [];
const partes = fs.readFileSync(path.join(raiz, 'docs/EMAILS-embudo.md'), 'utf8').split(/^#{2,4} /m);
for (const p of partes) {
  const m = /^(\d\.\d+)\b/.exec(p);
  if (!m) continue;
  const bloques = p.split('\n').slice(1).join('\n').split(/\n\s*\n/).map(s => s.trim().replace(/\n/g, ' ')).filter(s => s && s !== '---' && !/^\*[^*].*\*$/.test(s));
  const a = bloques.findIndex(s => s.startsWith('**Asunto:**'));
  if (a < 0) { errores.push(m[1] + ': falta el asunto'); continue; }
  if (correos[m[1]]) errores.push(m[1] + ': está dos veces');
  correos[m[1]] = { asunto: bloques[a].replace('**Asunto:**', '').trim(), cuerpo: bloques.slice(a + 1) };
}
for (const [id, c] of Object.entries(correos)) {
  const todo = c.asunto + '\n' + c.cuerpo.join('\n');
  if (!c.asunto || c.cuerpo.length < 2) errores.push(id + ': vacío');
  if (/[–—]/.test(todo)) errores.push(id + ': tiene un guion largo');
  (todo.match(/\{\{[^}]*\}\}|\[[A-Z_]+\]/g) || []).forEach(x => {
    if (!['{{nombre}}', '{{frena}}', '[LINK_PLAN]', '[LINK_LLAMADA]', '[LINK_QUIZ]', '[LINK_CASOS]', '[LINK_INSTAGRAM]'].includes(x)) errores.push(id + ': no existe el campo ' + x);
  });
}
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }

const salida = '// Generado por herramientas/armar-emails.js desde docs/EMAILS-embudo.md. No editar acá.\nmodule.exports = ' + JSON.stringify(correos, null, 2) + ';\n';
if (process.argv.includes('--revisar')) {
  const igual = fs.existsSync(destino) && fs.readFileSync(destino, 'utf8') === salida;
  console.log(igual ? 'Al día' : 'Falta correr node herramientas/armar-emails.js');
  process.exit(igual ? 0 : 1);
}
fs.writeFileSync(destino, salida);
console.log(Object.keys(correos).length + ' emails armados');
