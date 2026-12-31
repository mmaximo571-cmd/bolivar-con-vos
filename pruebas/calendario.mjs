/* El calendario al que se suscriben los teléfonos (api/calendario.js),
   con una base de mentira: que salga bien armado y que, si la base
   falla, NO salga un calendario vacío (el teléfono borraría todo). */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const calendario = createRequire(import.meta.url)('../api/calendario.js');
const hoy = new Date().toISOString().slice(0, 10);
const publicaciones = [
  { id:1, titulo:'Mesa, turno; 1', fecha_desde:hoy, hora:'18 hs' },
  { id:2, titulo:'Seminarios', fecha_desde:'2027-08-01', fecha_hasta:'2027-11-20' },
  { id:3, titulo:'Solo Fono', fecha_desde:'2027-11-01', fecha_hasta:'2027-11-02', carreras:['fono'] },
  { id:4, titulo:'Asamblea', fecha_desde:'2027-05-05', suspendido:true }
];
let falla = false;
globalThis.fetch = async u => ({ ok: !falla, status: falla ? 500 : 200,
  json: async () => String(u).includes('congreso') ? [] : publicaciones });

async function pedir(ruta){
  const r = { cabeceras:{}, setHeader(k, v){ this.cabeceras[k] = v; }, end(t){ this.texto = t; } };
  await calendario({ url: ruta }, r);
  return r;
}

const todo = await pedir('/api/calendario');
assert.equal(todo.statusCode, 200);
assert.match(todo.cabeceras['Content-Type'], /text\/calendar/);
const texto = todo.texto.replace(/\r\n /g, '');
assert.ok(todo.texto.split('\r\n').every(l => Buffer.byteLength(l) <= 75));
assert.equal(texto.match(/BEGIN:VEVENT/g).length, 5);
assert.match(texto, /SUMMARY:Mesa\\, turno\\; 1/);
assert.ok(texto.includes(`DTSTART:${hoy.replace(/-/g, '')}T210000Z`));
assert.match(texto, /SUMMARY:Empieza: Seminarios/);
assert.match(texto, /UID:publicacion-2-termina@/);
assert.match(texto, /DTEND;VALUE=DATE:20271103/);
assert.match(texto, /SUMMARY:SUSPENDIDO: Asamblea/);

const ts = await pedir('/api/calendario?carrera=ts');
assert.ok(!ts.texto.includes('Solo Fono'));

falla = true;
console.error = () => {};
const mal = await pedir('/api/calendario');
assert.equal(mal.statusCode, 503);
assert.ok(!mal.texto.includes('BEGIN:VCALENDAR'));

console.log('Bien: el calendario para suscribirse.');
