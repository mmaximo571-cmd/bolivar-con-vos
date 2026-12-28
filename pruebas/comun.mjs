/* Lo que comparten las dos pruebas: dónde está la app y cuáles son sus pantallas. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const AFUERA = new Set(['node_modules', 'pruebas', 'graphify-out', 'docs', 'supabase', 'sql']);

export function archivos(filtro, dir = RAIZ){
  return fs.readdirSync(dir, { withFileTypes:true }).flatMap(e => {
    if (e.name.startsWith('.') || (dir === RAIZ && AFUERA.has(e.name))) return [];
    const r = path.join(dir, e.name);
    return e.isDirectory() ? archivos(filtro, r) : filtro(r) ? [r] : [];
  });
}
export const relativa = f => path.relative(RAIZ, f).split(path.sep).join('/');
