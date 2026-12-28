/* Lo que se puede revisar sin abrir un navegador:
     1. que todo el JavaScript se pueda leer (archivos y <script> de las pantallas);
     2. que todo lo que nombran las pantallas y el armazón de sw.js exista;
     3. que dos guiones de una misma pantalla no declaren el mismo nombre
        arriba de todo: la segunda función pisa a la primera sin avisar. */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { RAIZ, archivos, relativa } from './comun.mjs';

const fallas = [];
const arboles = new Map();
function leer(nombre, codigo, modulo){
  try { return acorn.parse(codigo, { ecmaVersion:'latest', sourceType: modulo ? 'module' : 'script' }); }
  catch(e){ fallas.push(`${nombre}: ${e.message}`); return null; }
}
for (const f of archivos(f => /\.(js|mjs)$/.test(f))){
  const codigo = fs.readFileSync(f, 'utf8');
  arboles.set(relativa(f), leer(relativa(f), codigo, /\.mjs$/.test(f) || /^\s*(import|export)\s/m.test(codigo)));
}

function declarados(arbol){
  return (arbol?.body || []).flatMap(s =>
    s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration' ? [s.id.name] :
    s.type === 'VariableDeclaration' ? s.declarations.filter(d => d.id.name).map(d => d.id.name) : []);
}

/* Las direcciones que son de este sitio, sin lo que se arma en el momento. */
function destino(desde, url){
  if (!url || /^([a-z]+:|\/\/|#)|\$\{|['+]|^\/_vercel\//i.test(url)) return null;
  const limpia = url.split(/[?#]/)[0];
  if (!limpia) return null;
  let r = limpia.startsWith('/') ? path.join(RAIZ, limpia) : path.join(desde, limpia);
  if (fs.existsSync(r) && fs.statSync(r).isDirectory()) r = path.join(r, 'index.html');
  return r;
}

const paginas = archivos(f => f.endsWith('.html'));
for (const pagina of paginas){
  const nombre = relativa(pagina), dir = path.dirname(pagina);
  const html = fs.readFileSync(pagina, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const sinGuiones = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, '$1</script>');
  for (const m of sinGuiones.matchAll(/\s(?:src|href)\s*=\s*"([^"]*)"/g)){
    const r = destino(dir, m[1]);
    if (r && !fs.existsSync(r)) fallas.push(`${nombre}: nombra «${m[1]}» y no existe`);
  }
  const vistos = new Map();
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
    const src = m[1].match(/\ssrc="([^"]+)"/)?.[1];
    let arbol, origen;
    if (src){
      const r = destino(dir, src);
      if (!r || !fs.existsSync(r)) continue;
      origen = relativa(r); arbol = arboles.get(origen);
    } else {
      if (/type="(?!text\/javascript|module)/.test(m[1])) continue;
      const modulo = /type="module"/.test(m[1]);
      origen = `${nombre} (inline)`; arbol = leer(origen, m[2], modulo);
      if (modulo) continue;
    }
    for (const n of declarados(arbol)){
      if (vistos.has(n) && vistos.get(n) !== origen)
        fallas.push(`${nombre}: «${n}» está declarado en ${vistos.get(n)} y en ${origen}`);
      vistos.set(n, origen);
    }
  }
}

const sw = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
const lista = sw.match(/const DEL_ARMAZON = \[([\s\S]*?)\n\];/)?.[1].replace(/\/\*[\s\S]*?\*\//g, '');
if (!lista) fallas.push('sw.js: no se encontró DEL_ARMAZON');
for (const m of (lista || '').matchAll(/'([^']+)'/g)){
  const r = destino(RAIZ, m[1]);
  if (r && !fs.existsSync(r)) fallas.push(`sw.js: el armazón nombra «${m[1]}» y no existe`);
}

if (fallas.length){ console.error(fallas.join('\n') + `\n\n${fallas.length} fallas.`); process.exit(1); }
console.log(`Bien: ${arboles.size} guiones y ${paginas.length} páginas.`);
