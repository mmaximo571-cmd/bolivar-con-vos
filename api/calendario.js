/* ============================================================
   LA BOLIVAR CON VOS · EL CALENDARIO QUE SE ACTUALIZA SOLO

   /api/calendario          todas las fechas
   /api/calendario?carrera=fono   las comunes y las de esa carrera

   El teléfono se suscribe UNA vez a esta dirección y después vuelve a
   pedirla solo: una mesa que se carga o se mueve en el panel le
   aparece sin tocar nada. Es lo que el archivo de «bajar las fechas»
   (lib/fecha-al-calendario.js) no puede hacer: ese es una foto.

   Es el único código del sitio que corre en el servidor, porque un
   calendario no ejecuta JavaScript: necesita que le den el archivo
   armado. Vercel publica solo lo que hay en `api/`.

   Lee lo mismo que ve cualquiera en «Fechas», con la clave pública.
   ============================================================ */

/* config.js está escrito para el navegador y le escribe a `window`. Se
   usa igual para que la dirección y la clave vivan en un solo lugar. */
globalThis.window = globalThis.window || {};
require('../config.js');
const { url: BASE, anonKey: CLAVE } = globalThis.window.BOLIVAR_CONFIG;

const SITIO = 'https://labolivarconvos.ar';
const LUGAR = 'Facultad de Trabajo Social, UNLP · 9 y 63, La Plata';
const CARRERAS = ['ts', 'fono', 'tgcr'];
/* Lo que ya pasó se sigue mandando un tiempo: lo que sale del archivo,
   el calendario lo borra del teléfono. */
const DIAS_PARA_ATRAS = 90;
/* Igual que la grilla de «Fechas» (RANGO_MAXIMO): un período más largo
   que esto se anota el día que empieza y el día que termina. Una banda
   de tres meses en el teléfono tapa todo lo demás. */
const RANGO_MAXIMO = 10;

const masDias = (iso, n) => {
  const f = new Date(iso + 'T00:00:00Z');
  f.setUTCDate(f.getUTCDate() + n);
  return f.toISOString().slice(0, 10);
};
const numeros = iso => iso.replace(/-/g, '');
const marcaUTC = fecha => fecha.toISOString().replace(/[-:]|\.\d{3}/g, '');

const escapar = t => String(t ?? '')
  .replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,')
  .replace(/\r\n|\r|\n/g, '\\n');

/* Renglones de hasta 75 BYTES (cada acento pesa dos). */
function doblar(renglon){
  let hechos = '', actual = '', bytes = 0;
  for (const letra of renglon){
    const cuanto = Buffer.byteLength(letra);
    if (bytes + cuanto > 73){ hechos += actual + '\r\n '; actual = ''; bytes = 1; }
    actual += letra; bytes += cuanto;
  }
  return hechos + actual;
}

/* «14:30», «18 hs». La hora la escribe el equipo a mano: si no empieza
   con un número, el evento va por el día entero. */
function leerHora(texto){
  const m = /^(\d{1,2})(?:[:.](\d{2}))?/.exec(String(texto || '').trim());
  if (!m || +m[1] > 23 || +(m[2] || 0) > 59) return null;
  return { h: +m[1], m: +(m[2] || 0) };
}

/* Un evento. `cuando` es { dia, hasta } (días enteros) o { dia, hora }. */
function evento(p, sufijo, titulo, cuando){
  const enlace = p.enlace || `${SITIO}/agenda/?id=${encodeURIComponent(p.id)}`;
  const detalle = [
    p.suspendido ? 'Se suspendió.' : '',
    p.hora ? 'Hora: ' + p.hora : '',
    String(p.cuerpo || '').trim().slice(0, 400),
    'Más en ' + enlace
  ].filter(Boolean).join('\n\n');
  const nombre = (p.suspendido ? 'SUSPENDIDO: ' : '') + titulo;

  let puntas;
  if (cuando.hora){
    /* Se pasa a UTC (Argentina es UTC-3 todo el año), así no hace
       falta describir el huso adentro del archivo. */
    const [a, me, d] = cuando.dia.split('-').map(Number);
    const arranca = new Date(Date.UTC(a, me - 1, d, cuando.hora.h + 3, cuando.hora.m));
    puntas = ['DTSTART:' + marcaUTC(arranca),
              'DTEND:' + marcaUTC(new Date(arranca.getTime() + 2 * 3600000))];
  } else {
    /* El final de un día entero es exclusivo: se manda el día siguiente. */
    puntas = ['DTSTART;VALUE=DATE:' + numeros(cuando.dia),
              'DTEND;VALUE=DATE:' + numeros(masDias(cuando.hasta || cuando.dia, 1))];
  }

  /* El UID no lleva la fecha: si la fecha se mueve, el calendario tiene
     que mover el mismo evento y no sumar otro. */
  return [
    'BEGIN:VEVENT',
    `UID:${p.uid || 'publicacion-' + p.id}${sufijo}@bolivar-con-vos`,
    'DTSTAMP:' + marcaUTC(new Date(p.cambiado_at || p.creado_at || Date.now())),
    'SUMMARY:' + escapar(nombre),
    'DESCRIPTION:' + escapar(detalle),
    'LOCATION:' + escapar(p.lugar || LUGAR),
    'URL:' + enlace,
    ...puntas,
    'TRANSP:TRANSPARENT',
    ...(p.suspendido ? [] : [
      'BEGIN:VALARM',
      'TRIGGER:-P2D',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + escapar('En dos días: ' + titulo),
      'END:VALARM'
    ]),
    'END:VEVENT'
  ];
}

function eventosDe(p){
  const desde = String(p.fecha_desde).slice(0, 10);
  const hasta = String(p.fecha_hasta || p.fecha_desde).slice(0, 10);
  const titulo = p.titulo || 'Fecha de la facu';
  const dias = Math.round((Date.parse(hasta) - Date.parse(desde)) / 86400000) + 1;

  if (dias > RANGO_MAXIMO) return [
    ...evento(p, '-empieza', 'Empieza: ' + titulo, { dia: desde }),
    ...evento(p, '-termina', 'Termina: ' + titulo, { dia: hasta })
  ];
  const hora = dias === 1 ? leerHora(p.hora) : null;
  return evento(p, '', titulo, hora ? { dia: desde, hora } : { dia: desde, hasta });
}

function armarCalendario(filas){
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//La Bolivar con vos//FTS UNLP//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:' + escapar('Fechas de la FTS · La Bolívar'),
    'X-WR-TIMEZONE:America/Argentina/Buenos_Aires',
    'REFRESH-INTERVAL;VALUE=DURATION:PT6H',
    'X-PUBLISHED-TTL:PT6H',
    ...filas.filter(p => p.fecha_desde).flatMap(eventosDe),
    'END:VCALENDAR'
  ].map(doblar).join('\r\n') + '\r\n';
}

async function pedir(consulta){
  const r = await fetch(`${BASE}/rest/v1/${consulta}`, {
    headers: { apikey: CLAVE }, signal: AbortSignal.timeout(8000)
  });
  if (!r.ok) throw new Error(`${r.status} al pedir ${consulta.split('?')[0]}`);
  return r.json();
}

async function traer(carrera, hoy){
  const corte = masDias(hoy, -DIAS_PARA_ATRAS);
  const [publicaciones, mesas] = await Promise.all([
    pedir('publicaciones?select=*&publicado=eq.true&fecha_desde=not.is.null' +
          `&or=(fecha_desde.gte.${corte},fecha_hasta.gte.${corte})&order=fecha_desde`),
    pedir('congreso_mesas?select=id,titulo,fecha,hora,lugar&publicada=eq.true' +
          `&fecha=gte.${corte}&order=fecha`)
  ]);
  return publicaciones
    .filter(p => !carrera || !p.carreras || !p.carreras.length || p.carreras.includes(carrera))
    .concat(mesas.map(m => ({
      id: 'congreso-' + m.id, uid: 'congreso-' + m.id, titulo: m.titulo,
      fecha_desde: m.fecha, hora: m.hora ? String(m.hora).slice(0, 5) : '',
      lugar: m.lugar, enlace: `${SITIO}/congreso/?mesa=${encodeURIComponent(m.id)}`
    })));
}

module.exports = async function calendario(pedido, respuesta){
  const q = new URL(pedido.url, SITIO).searchParams.get('carrera');
  const carrera = CARRERAS.includes(q) ? q : null;
  const hoy = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date());

  let texto;
  try { texto = armarCalendario(await traer(carrera, hoy)); }
  catch(e){
    /* NUNCA un calendario vacío cuando algo falla: el teléfono lo
       tomaría como que no hay fechas y borraría las que tiene. Con un
       error, se queda con las de la vez anterior. */
    console.error(e);
    respuesta.statusCode = 503;
    respuesta.setHeader('Cache-Control', 'no-store');
    respuesta.end('No se pudieron leer las fechas.');
    return;
  }

  respuesta.statusCode = 200;
  respuesta.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  respuesta.setHeader('Content-Disposition', 'inline; filename="fechas-fts.ics"');
  /* Una hora guardado en Vercel: cien teléfonos no son cien consultas. */
  respuesta.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  respuesta.end(texto);
};
