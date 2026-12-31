/* La app sin internet: sirve el repositorio desde una dirección inventada
   y contesta por Supabase con datos de mentira. Así las pruebas no
   dependen de la base ni la tocan. */
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ } from './comun.mjs';

export const SITIO = 'http://app.prueba';
const TIPOS = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.mjs':'text/javascript',
  '.css':'text/css', '.json':'application/json', '.png':'image/png', '.webp':'image/webp',
  '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.woff2':'font/woff2', '.geojson':'application/json' };

const USUARIO = { id:'00000000-0000-0000-0000-000000000001', email:'equipo@app.prueba',
  aud:'authenticated', role:'authenticated', app_metadata:{}, user_metadata:{}, created_at:'2026-01-01T00:00:00Z' };

export const TABLAS = {
  perfiles: [{ id:USUARIO.id, rol:'equipo', nombre:'Equipo', carrera:'ts', materias:[] }],
  categorias: [{ id:1, nombre:'Inscripciones', emoji:'📝', orden:1, slug:'inscripciones' }],
  tramites: [{ id:1, titulo:'Certificado de alumno regular', resumen:'Se pide por SIU.', categoria_id:1,
    palabras_clave:'certificado', publicado:true, orden:1, pasos:[], requisitos:[] }],
  faq: [{ id:1, pregunta:'¿Cuándo son las mesas?', respuesta:'Hay nueve al año.', categoria_id:1, publicado:true, orden:1 }],
  publicaciones: [
    { id:1, tipo:'fecha', titulo:'Mesa de finales', cuerpo:'Llevá el DNI.', fecha_desde:'2027-02-22', fecha_hasta:'2027-02-26', publicado:true, creado_at:'2026-12-20T12:00:00Z' },
    { id:2, tipo:'novedad', titulo:'Curso introductorio', cuerpo:'Del 16/2 al 5/3.', publicado:true, creado_at:'2026-12-22T12:00:00Z' }],
  consejos_materia: [{ id:1, carrera:'fono', materia_cod:'814', texto:'Empezá los esquemas desde la primera semana y repasalos con los modelos 3D.', cursada_anio:2026, estado:'pendiente', creado_at:'2026-12-20T12:00:00Z' }],
  posteos_ig: [{ id:1, permalink:'https://www.instagram.com/p/abc/', epigrafe:'Hola', imagen:'x.jpg', imagenes:[], publicado_at:'2026-12-20T12:00:00Z' }],
  congreso_mesas: [{ id:1, titulo:'Mesa de salud', fecha:'2027-01-15', hora:'10:00', lugar:'Aula 1', publicada:true, eje:'salud', expositores:[] }],
};

export async function preparar(contexto){
  await contexto.route('**/*', async ruta => {
    const url = new URL(ruta.request().url());
    if (url.origin === SITIO){
      let f = path.join(RAIZ, decodeURIComponent(url.pathname));
      if (f.endsWith(path.sep) || (fs.existsSync(f) && fs.statSync(f).isDirectory())) f = path.join(f, 'index.html');
      if (!fs.existsSync(f)) return ruta.fulfill({ status:404, body:'' });
      return ruta.fulfill({ status:200, body:fs.readFileSync(f), contentType:TIPOS[path.extname(f)] || 'application/octet-stream' });
    }
    if (url.hostname.endsWith('.supabase.co')){
      const json = (cuerpo, status = 200) => ruta.fulfill({ status, contentType:'application/json',
        headers:{ 'access-control-allow-origin':'*', 'access-control-allow-headers':'*', 'access-control-allow-methods':'*',
          'access-control-expose-headers':'content-range', 'content-range':'0-0/0' }, body:JSON.stringify(cuerpo) });
      if (ruta.request().method() === 'OPTIONS') return json({});
      if (url.pathname.startsWith('/auth/v1/user')) return json(USUARIO);
      if (url.pathname.startsWith('/rest/v1/rpc/')) return json([]);
      const tabla = url.pathname.match(/^\/rest\/v1\/([^/]+)/)?.[1];
      if (!tabla) return json({});
      const filas = TABLAS[tabla] || [];
      const uno = (ruta.request().headers().accept || '').includes('vnd.pgrst.object');
      return json(uno ? (filas[0] || null) : filas);
    }
    return ruta.abort();
  });
}

/* Con sesión del equipo: la librería de Supabase la lee del teléfono. */
export async function entrarComoEquipo(contexto){
  await contexto.addInitScript(usuario => {
    localStorage.setItem('sb-kcgewgelfgyndbszfdep-auth-token', JSON.stringify({ access_token:'de-mentira',
      refresh_token:'de-mentira', token_type:'bearer', expires_in:3600, expires_at:4102444800, user:usuario }));
  }, USUARIO);
}
