/* El inicio · los recomendados. */

/* ---------- Leé, mirá, escuchá: tres recomendados ----------
   La lista es la de Estudiemos (`estudiemos/arsenal/datos.json`, 17
   KB). No se pide al abrir: se pide recién cuando la tarjeta está
   por verse, así quien entra a mirar la mesa de hoy no la paga.

   Se eligen tres, uno de cada cosa —para leer, para ver, para
   escuchar— mientras haya de cada una, y cambian cada día: si fueran
   siempre los mismos tres, a la segunda semana la tarjeta deja de
   verse. Con carrera elegida salen los de su disciplina, y si son
   menos de tres, de toda la lista. */
let recomendados = null;
const GRUPOS_LME = [['libro','articulo','revista','ensayo'], ['pelicula','corto'], ['disco']];

function elegirRecomendados(d){
  const todos = (d.materiales || []).filter(m => m && m.oculto !== true && m.id && m.titulo);
  const elegida = carreraElegida();
  const deSuCarrera = !elegida ? todos : todos.filter(m => (m.disciplinas || []).some(id =>
    (d.disciplinas || []).some(x => x.id === id && (x.carreras || []).indexOf(elegida.id) !== -1)));
  const base = deSuCarrera.length >= 3 ? deSuCarrera : todos;
  const dia = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const grupos = GRUPOS_LME.map(tipos => base.filter(m => tipos.indexOf(m.tipo) !== -1)
    .sort((a, b) => a.id < b.id ? -1 : 1)).filter(g => g.length);
  const sueltos = base.filter(m => !GRUPOS_LME.some(t => t.indexOf(m.tipo) !== -1));
  if (sueltos.length) grupos.push(sueltos);
  const elegidos = [];
  for (let vuelta = 0; elegidos.length < 3 && vuelta < base.length; vuelta++){
    grupos.forEach(g => {
      const m = g[(dia + vuelta) % g.length];
      if (elegidos.length < 3 && elegidos.indexOf(m) === -1) elegidos.push(m);
    });
  }
  return elegidos;
}

function pintarRecomendados(){
  const riel = document.getElementById('lme-riel');
  if (!recomendados) return;
  const tipos = recomendados.tipos || {};
  const elegidos = elegirRecomendados(recomendados);
  riel.hidden = !elegidos.length;
  riel.innerHTML = elegidos.map(m => {
    const t = tipos[m.tipo] || {};
    const tinta = ['amarillo','negro','papel'].indexOf(t.portada) !== -1 ? t.portada : 'papel';
    return `<a class="lme-tapa ${tinta}" href="estudiemos/arsenal/#m-${esc(m.id)}">
          <span class="lme-tipo">${esc(t.nombre || m.tipo || '')}</span>
          <span class="lme-tapa-titulo">${esc(m.titulo)}</span>
        </a>`;
  }).join('');
}

function pedirRecomendados(){
  const tarjeta = document.querySelector('.lme');
  const riel = document.getElementById('lme-riel');
  let pedido = false;
  const pedir = () => {
    if (pedido) return;
    pedido = true;
    riel.hidden = false;
    riel.innerHTML = '<div class="esqueleto lme-esq"></div>'.repeat(3);
    fetch('estudiemos/arsenal/datos.json')
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => { recomendados = d; pintarRecomendados(); })
      /* Sin la lista queda la puerta sola, que igual lleva. */
      .catch(() => { riel.hidden = true; riel.innerHTML = ''; });
  };
  if (!('IntersectionObserver' in window)) return pedir();
  const ojo = new IntersectionObserver(e => {
    if (e.some(x => x.isIntersecting)){ ojo.disconnect(); pedir(); }
  }, { rootMargin:'400px 0px' });
  ojo.observe(tarjeta);
}
