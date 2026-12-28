/* El inicio · el orden en que se arma la pantalla. Va último: usa lo de los demás. */

(async function inicio(){

  /* ============================================================
     LAS TRES ETAPAS DE LA APERTURA

     1. La animación: se ve una vez por visita. Si volvés desde
        Trámites, no la ves de nuevo (por eso sessionStorage).
     2. La bienvenida: solo la primerísima vez, nunca más
        (por eso localStorage).
     3. La app.

     Mientras tanto los datos ya se están pidiendo, así que cuando
     la animación termina la pantalla suele estar lista.
     ============================================================ */
  /* ============================================================
     UN ENLACE DE RECUPERAR CONTRASEÑA QUE CAYÓ ACÁ

     Los enlaces del correo vuelven a «Perfil», que es donde está la
     pantalla para elegir la contraseña nueva. Pero si la dirección de
     vuelta no está permitida en Supabase, el enlace cae en la portada
     —y acá no hay dónde cambiarla: la persona queda adentro sin poder
     hacer lo que vino a hacer. Ya pasó.

     Si llega uno, lo mandamos a Perfil con la marca intacta. Antes de
     dibujar nada, para que ni se vea la portada. */
  if (/type=recovery/.test(location.hash) || /type=recovery|[?&]code=/.test(location.search)){
    location.replace('mi/' + location.search + location.hash);
  }

  /* La cabecera y el pie se arman ANTES que nada: pintarNav necesita
     que la cabecera ya exista para colgarle las secciones debajo. */
  document.getElementById('cabecera').innerHTML = htmlCabecera();
  document.getElementById('pie').innerHTML = htmlPie();

  /* La letra de la frase se pide YA, mientras corre la apertura. El
     navegador no baja una fuente hasta que algo visible la usa, y la
     portada está escondida: llegaba tarde, la frase cambiaba de alto a
     la vista y el logo pegaba un salto. */
  if (tocaPortada){
    try { document.fonts.load('900 40px Archivo').catch(() => {}); } catch(e){}
  }

  apertura();


  if (memoria){
    categorias = memoria.datos.categorias || [];
    tramites   = memoria.datos.tramites   || [];
    preguntas  = memoria.datos.preguntas  || [];
    /* Están declaradas más abajo, pero una función declarada se puede
       llamar antes: por eso acá ya se pueden pintar. */
    pintarKit();
    pintarAccesos();
    avisarMostrandoGuardado(memoria.cuando);
  }

  try {
    /* Las placas de Instagram viajan en el mismo Promise.all que el
       resto: van a la misma lista que las novedades escritas, así que
       si se pidieran aparte el río tendría que esperarlas después de
       estar dibujado, y saltaría. Yendo acá no cuestan ni una décima:
       las cinco consultas salen juntas. */
    const [rCat, rTra, rFaq, rPub, rIg, rCongreso] = await conPaciencia(Promise.all([
      db.from('categorias').select('*').order('orden'),
      db.from('tramites').select('id,titulo,resumen,categoria_id,palabras_clave')
        .eq('publicado', true).order('orden'),
      db.from('faq').select('id,pregunta,respuesta,categoria_id')
        .eq('publicado', true).order('orden'),
      db.from('publicaciones').select('*').eq('publicado', true)
        .order('creado_at', { ascending:false }),
      /* Todos los que haya cargados, hasta un techo sensato: la fila
         los muestra a todos y se carga solo la portada de cada uno. */
      db.from('posteos_ig').select('id,permalink,epigrafe,imagen,imagenes,publicado_at')
        .order('publicado_at', { ascending:false }).limit(30),
      /* Las mesas del congreso, para el calendario (10/10/2026). */
      db.from('congreso_mesas').select('id,titulo,fecha,hora,lugar')
        .eq('publicada', true).order('fecha', { ascending:true })
        .order('hora', { ascending:true })
    ]));
    for (const r of [rCat, rTra, rFaq, rPub]) if (r.error) throw r.error;
    categorias = rCat.data; tramites = rTra.data;
    preguntas = rFaq.data;
    /* Lo que es de otra carrera no sale (17/11/2026). El `typeof` es
       por el teléfono que todavía tiene el app.js de antes de v108. */
    publicaciones = typeof esParaMiCarrera === 'function'
      ? (rPub.data || []).filter(esParaMiCarrera) : rPub.data;
    /* `rIg` queda AFUERA del control de errores de arriba a propósito:
       si la tabla no está o falla, el inicio pierde las placas y no se
       entera de nada más. Una novedad escrita que no llega es un error;
       una placa que no llega, no. */
    placas = (!rIg.error && rIg.data) ? rIg.data.filter(p => p.imagen) : [];
    /* Igual que las placas: si las mesas no llegan, el calendario sale
       sin el congreso y nada más. */
    mesasCongreso = (!rCongreso.error && rCongreso.data) ? rCongreso.data : [];
    huboRed = true;
    guardarEnMemoria('inicio', {
      categorias: categorias, tramites: tramites, preguntas: preguntas });
    sacarAvisoGuardado();
  } catch (e) {
    /* SIN RED. Si hay algo guardado, la pantalla se queda como está y
       el aviso pasa a decir la verdad entera, en vez de borrar todo
       para mostrar un error. En el wifi de la facultad esa es la
       diferencia entre tener la app y no tenerla.

       No se corta acá: más abajo están el carrusel, «mi cursada» y el
       buscador, que no dependen de la base y tienen que aparecer igual.
       Lo que no se dibuja es lo que lleva fecha, y de eso se ocupa
       `huboRed` en cada uno de los tres. */
    if (!memoria){
      mostrarError(document.getElementById('zona-normal'), e, 'cargar la información');
      return;
    }
    avisarNoSePudoActualizar(memoria.cuando);
  }

  pintarProximo();
  engancharMiCursada();
  pintarMiCursada();
  pintarKit();
  engancharModoIngreso();
  pedirRecomendados();
  document.addEventListener('bolivar:carrera', pintarRecomendados);
  pintarCarrusel();
  pintarCalendario();
  pintarAccesos();
  pintarFilaCarrera();
  engancharFilaCarrera();
  engancharCambioDeCarrera();
  pintarNovedades();
  pintarInstagram();
  engancharEntradaAlBajar();
  engancharAnotarBusqueda();
  entrada.addEventListener('input', buscar);

})();
