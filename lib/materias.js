/* ============================================================
   LAS MATERIAS · lo que comparten la pantalla `materia/` y los
   buscadores que llevan hasta ella.

   Una materia es SIEMPRE carrera + código de `carrera/plan*.js`, igual
   que en las tablas `catedras`, `programas` y `guia_materia`. El
   Profesorado va con la carrera 'ts' (su plan dice `carreraApp`).

   Carga después de `app.js`. No va al armazón.
   ============================================================ */
const PLANES_DE_MATERIAS = [
  ['plan.js', 'PLAN_TS'], ['plan-prof.js', 'PLAN_PROF'],
  ['plan-tgcr.js', 'PLAN_TGCR'], ['plan-fono.js', 'PLAN_FONO']
];

/* Los planes pesan unos 25 KB: el inicio y Estudiemos los piden recién
   cuando alguien busca. Si la pantalla ya los tiene, no se pide nada. */
let pedidoDePlanes = null;
function cargarPlanes(raiz){
  if (!pedidoDePlanes){
    pedidoDePlanes = Promise.all(PLANES_DE_MATERIAS.map(([archivo, nombre]) => {
      if (window[nombre]) return null;
      return new Promise((listo, error) => {
        const s = document.createElement('script');
        s.src = (raiz || '') + 'carrera/' + archivo;
        s.onload = listo;
        s.onerror = error;
        document.head.appendChild(s);
      });
    })).then(todasLasMaterias, e => { pedidoDePlanes = null; throw e; });
  }
  return pedidoDePlanes;
}

/* Todas, una vez cada una: la Licenciatura y el Profesorado comparten
   casi todo el plan, y lo que ya entró no se repite. */
function todasLasMaterias(){
  const lista = [], vistas = {};
  PLANES_DE_MATERIAS.forEach(([, nombre]) => {
    const plan = window[nombre];
    if (!plan) return;
    const carrera = plan.carreraApp || plan.id;
    plan.materias.forEach(m => {
      const llave = carrera + ':' + m.cod;
      if (vistas[llave]) return;
      vistas[llave] = true;
      lista.push({ carrera: carrera, cod: m.cod, nombre: m.nombre, anio: m.anio,
                   dictado: m.dictado, horas: m.horas, plan: plan,
                   profesorado: plan.id === 'prof' });
    });
  });
  return lista;
}

function urlMateria(raiz, carrera, cod){
  return (raiz || '') + 'materia/?c=' + encodeURIComponent(carrera) +
         '&m=' + encodeURIComponent(cod);
}

/* ---------- Emparejar por nombre ----------

   Los horarios sin código, los apuntes y los grupos de estudio nombran
   la materia como la dice la gente: «Intro a la filo», «Lingüística».
   Cada palabra escrita tiene que ser el comienzo de una del plan, en
   orden y empezando por la primera. Los números romanos tienen que ser
   los mismos: «Trabajo Social I» no es «Trabajo Social II». */
function palabrasDeMateria(nombre){
  return normalizar(nombre)
    .replace(/\bddhh\b/g, 'derechos humanos')
    .split(/[^a-z0-9]+/)
    .filter(p => p && !['de', 'del', 'la', 'las', 'el', 'los', 'y', 'e', 'a', 'al',
                        'en', 'seminario'].includes(p));
}

function materiaDeNombre(texto, lista){
  const esRomano = p => /^(i|ii|iii|iv|v)$/.test(p);
  const sinPlural = p => p.replace(/s$/, '');
  const escritas = palabrasDeMateria(texto);
  const propias = escritas.filter(p => !esRomano(p)).map(sinPlural);
  const numero = escritas.filter(esRomano).join(' ');
  if (!propias.length) return null;

  let mejor = null, sobran = Infinity;
  lista.forEach(m => {
    const delPlan = palabrasDeMateria(m.nombre);
    if (delPlan.filter(esRomano).join(' ') !== numero) return;
    const otras = delPlan.filter(p => !esRomano(p)).map(sinPlural);
    if (!otras.length || !otras[0].startsWith(propias[0])) return;
    let i = 0;
    for (const p of otras) if (i < propias.length && p.startsWith(propias[i])) i++;
    if (i < propias.length) return;
    /* Gana la que menos palabras de más tiene. */
    if (otras.length - propias.length < sobran){
      mejor = m;
      sobran = otras.length - propias.length;
    }
  });
  return mejor;
}

/* Para un buscador: las que contienen lo escrito, las de tu carrera
   primero. */
function buscarMaterias(lista, consulta, carrera){
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!palabras.length) return [];
  return lista
    .filter(m => {
      const donde = normalizar(m.nombre + ' ' + m.cod) + ' ';
      /* Con espacio al final de cada romano, «social i» no trae la II. */
      return palabras.every(p => /^(i|ii|iii|iv|v)$/.test(p)
        ? (' ' + donde).includes(' ' + p + ' ')
        : donde.includes(p));
    })
    .sort((a, b) => (b.carrera === carrera ? 1 : 0) - (a.carrera === carrera ? 1 : 0));
}
