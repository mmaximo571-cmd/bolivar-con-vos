/* Abre cada pantalla en un navegador, con la base de mentira, y falla si
   alguna tira un error. En el inicio y en el panel mira además que se
   haya dibujado lo de cada guion. */
import { chromium } from 'playwright';
import { archivos, relativa } from './comun.mjs';
import { SITIO, preparar, entrarComoEquipo } from './base-de-mentira.mjs';

const fallas = [];
const navegador = await chromium.launch();

async function abrir(camino, { equipo = false } = {}){
  const contexto = await navegador.newContext({ viewport:{ width:390, height:844 }, serviceWorkers:'block', reducedMotion:'reduce' });
  await preparar(contexto);
  if (equipo) await entrarComoEquipo(contexto);
  const pagina = await contexto.newPage();
  pagina.on('pageerror', e => fallas.push(`${camino}: ${e.message}`));
  await pagina.goto(SITIO + '/' + camino);
  await pagina.waitForLoadState('networkidle');
  return { contexto, pagina };
}

const pantallas = archivos(f => f.endsWith('index.html')).map(f => relativa(f).replace(/index\.html$/, ''));
for (const p of pantallas){ const { contexto } = await abrir(p); await contexto.close(); }

/* EL INICIO: que la app aparezca y que cada parte haya escrito lo suyo. */
{
  const { contexto, pagina } = await abrir('?directo');
  await pagina.locator('#app').waitFor({ state:'visible' });
  for (const id of ['cabecera', 'pie', 'mi-cursada', 'kit', 'novedades', 'fila-carrera']){
    const vacio = await pagina.evaluate(i => !document.getElementById(i)?.innerHTML.trim(), id);
    if (vacio) fallas.push(`inicio: #${id} quedó vacío`);
  }
  await pagina.fill('#busqueda', 'certificado');
  if (!await pagina.locator('#resultados a').count()) fallas.push('inicio: el buscador no encontró el trámite de prueba');
  await contexto.close();
}

/* EL PANEL: cada sección del índice tiene que abrir. */
{
  const { contexto, pagina } = await abrir('panel/', { equipo:true });
  const secciones = await pagina.locator('.indice-item').evaluateAll(l => l.map(b => b.dataset.p));
  if (!secciones.length) fallas.push('panel: no apareció el índice');
  for (const s of secciones){
    await pagina.evaluate(p => document.querySelector(`.indice-item[data-p="${p}"]`).click(), s);
    await pagina.waitForFunction(() => !document.getElementById('zona').hasAttribute('aria-busy'), null, { timeout:8000 })
      .catch(() => fallas.push(`panel/${s}: se quedó cargando`));
    const texto = await pagina.locator('#zona').innerText();
    if (texto.includes('no se pudo abrir')) fallas.push(`panel/${s}: ${texto.replace(/\s+/g, ' ')}`);
  }
  console.log(`Panel: ${secciones.length} secciones.`);
  await contexto.close();
}

await navegador.close();
if (fallas.length){ console.error(fallas.join('\n') + `\n\n${fallas.length} fallas.`); process.exit(1); }
console.log(`Bien: ${pantallas.length} pantallas sin errores.`);
