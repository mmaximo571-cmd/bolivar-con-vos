# Graph Report - video-shotcraft-usage-15d5f0  (2026-12-27)

## Corpus Check
- 108 files · ~428,866 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1333 nodes · 2114 edges · 134 communities (85 shown, 35 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 78 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e4b41b14`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- La carrera se elige una vez (bolivar-carrera-v2)
- Pantalla Mi año (carrera)
- tabla-anotados.sql
- Pantalla Info útil (trámites y FAQ)
- app.js
- avisanos.js
- pintarFinal (preparación de final)
- leer-programa.js
- Mi perfil (mi/index.html)
- manifest.json
- carreraActual
- arsenal.js
- portada.js
- htmlNovedades
- Las propuestas
- pintarNav
- ficha.js
- pantallaMiCuenta
- tabla-avisanos.sql
- tabla-registro.sql
- fecha-al-calendario.js
- riesgo.js
- PROMPT-FONOTECA.md
- Component
- LEEME · La Bolívar con vos
- Mails de las cátedras · material en crudo
- CASOS (audiogramas clínicos con diagnóstico escrito)
- tabla-cursada.sql
- El molde para armar una ficha de estudio
- vistaAvisanos (contactos y consultas)
- fondo-red.js
- Sección Instagram (posteos_ig)
- vistaAgenda (publicaciones)
- vistaRegistro (resumen de uso)
- El Trayecto Optativo: qué tiene que decir la pantalla
- tabla-organizador.sql
- pintar() (cuenta de las 120 horas por área)
- Pantalla Estudiemos (landing de herramientas)
- tabla-respaldos.sql
- tabla-riesgo.sql
- pintarAccesos
- pintarKit
- Chat y botón «Avisanos»
- public.pagina_quienes
- public.programas
- voy.js
- leer-analitico.js
- El molde para pedirle diseño a una IA
- tabla-guia.sql
- abrirFicha / cerrarFicha (detalle de trámite)
- Bitácora · La Bolívar con vos
- tabla-quienes.sql
- esc
- capas.js
- tabla-consejo.sql
- Cómo sumar algo al Arsenal
- capas-base.js
- Las capas de base del mapa de riesgo
- convertir.ps1
- unir.ps1
- Prompt para abrir una sesión de código (17/9 en adelante)
- persistir (guardado local de trayectoria)
- crearCliente
- movimiento.js
- localStorage bolivar-carrera-resumen
- lib/feriazo.js
- Detalle de publicación (?id=)
- avisos/index.ts
- tabla-avisos.sql
- tarjeta-avance.js
- tabla-feriazo.sql
- session-start.sh
- pomodoro.js
- huella.js
- tabla-buzon.sql
- tabla-catedras.sql
- tabla-materiales.sql
- tabla-posteos-ig.sql
- HISTORIAL-SW.md
- Estética serigrafía
- pintarAvisos
- Glosario (texto en el HTML, tres puertas)
- Versión del service worker (sw.js vNN)
- El buscador mira toda la app
- parciales.js
- visor.js
- tabla-seguridad.sql
- tabla-publicaciones.sql
- public.campana_leidas
- vistaProgramas (programas de materias)
- Evaluación de la app y plan hacia 2027
- public.publicaciones
- congreso.js
- tabla-congreso.sql
- sesionActual
- leer-aviso.js
- compartido.js
- Curaduría y lluvia de ideas sin Claude
- tabla-mi-ano.sql
- revisar-ficha.mjs
- arreglo-rls-rendimiento.sql
- arreglo-seguridad-11-10.sql
- mis-parciales/mis-parciales.js
- lib/mis-parciales.js
- montar
- Hacer una ficha de Estudiemos
- elegirCarrera
- Pantalla El Consejo Directivo
- empezarRecorrido
- tabla-ingresantes.sql
- anotar
- Prompts para las sesiones hacia las elecciones (24/9 al 6/11)
- cuandoEnBandeja
- ref_jsr_supabase
- cartografias.js
- public.publicaciones
- tabla-cartografias.sql
- leer.js
- referencias.js
- buscar (buscador de trámites, FAQ y cátedras)

## God Nodes (most connected - your core abstractions)
1. `pintarNav()` - 20 edges
2. `Pantalla Mi año (carrera)` - 19 edges
3. `Pantalla Inicio` - 17 edges
4. `abrir()` - 15 edges
5. `pintar()` - 14 edges
6. `elegir()` - 13 edges
7. `arrancar()` - 12 edges
8. `actualizar()` - 12 edges
9. `enviarCola()` - 12 edges
10. `cargarVista()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Pantalla Fonoteca (práctica de audiogramas)` --calls--> `pintarNav()`  [EXTRACTED]
  estudiemos/fonoteca/index.html → app.js
- `Pantalla Estudiemos (landing de herramientas)` --calls--> `pintarNav()`  [EXTRACTED]
  estudiemos/index.html → app.js
- `Pantalla Glosario universitario` --calls--> `pintarNav()`  [EXTRACTED]
  glosario/index.html → app.js
- `Pantalla Info útil (trámites y FAQ)` --calls--> `pintarNav()`  [EXTRACTED]
  tramites/index.html → app.js
- `vistaTramites (editor de trámites)` --calls--> `mostrarError()`  [EXTRACTED]
  panel/index.html → app.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Herramientas de Estudiemos** — estudiemos_index, estudiemos_fichas_index, estudiemos_fonoteca_index, anatomo_index [EXTRACTED 1.00]
- **Lectura con memoria local y paciencia** — app_memoriade, app_conpaciencia, app_guardarenmemoria, quienes_index, consejo_index, anatomo_index, catedras_index, tramites_index, estudiemos_index [EXTRACTED 1.00]
- **Flujo de respaldo de la trayectoria con código** — carrera_index_persistir, carrera_index_subirrespaldo, carrera_index_pintarrespaldo, carrera_index_pedircodigo, rpc_respaldos [EXTRACTED 1.00]
- **Decisiones tomadas por el navegador de Instagram** — bitacora_navegador_instagram, bitacora_movimiento_js, bitacora_explicarerror, bitacora_service_worker_version, bitacora_lanzamiento_21_septiembre [INFERRED 0.85]
- **Preparación de final (Estudiemos)** — carrera_index_pintarfinal, carrera_index_vistanueva, carrera_index_vistapreparacion, carrera_index_pomodoro, tabla_preparaciones, tabla_programas [INFERRED 0.85]
- **Pantallas que muestran publicaciones de la agenda** — tabla_publicaciones, index_proximodelaagenda, index_calendario_mes, agenda_index_traer, agenda_index_detalle_publicacion, carrera_index_vistanueva [INFERRED 0.85]
- **El Panel edita el contenido que leen las pantallas públicas** — panel_index, tramites_index, quienes_index, consejo_index, anatomo_index, catedras_index, estudiemos_index [INFERRED 0.95]

## Communities (134 total, 35 thin omitted)

### Community 0 - "La carrera se elige una vez (bolivar-carrera-v2)"
Cohesion: 0.14
Nodes (14): Versión 2.0 de AI Studio (React + Tailwind), La carrera se elige una vez (bolivar-carrera-v2), Congelamiento de código (16-17/9), El embudo del 21 (hitos y origen de Instagram), Lanzamiento 21 de septiembre (Día del Estudiante), El plan de estudios se imprime, no se publica en PDF, anotar(): registro de visitas, búsquedas y errores, Riel deslizable de herramientas de Estudiemos (+6 more)

### Community 1 - "Pantalla Mi año (carrera)"
Cohesion: 0.21
Nodes (12): Pantalla Agenda (Fechas y novedades), Tema claro/oscuro (localStorage bolivar-tema), Pantalla Mi año (carrera), Vista plan (Mi año), estilos.css, icono(), iconoDeCategoria(), Pantalla Inicio (+4 more)

### Community 2 - "tabla-anotados.sql"
Cohesion: 0.29
Nodes (8): public.anotable(), public.anotados, public.anotados_contacto, public.anotados_totales, public.anotados_totales_calc(), public.anotarme(), public.avisos_suscripciones, public.publicaciones

### Community 3 - "Pantalla Info útil (trámites y FAQ)"
Cohesion: 0.18
Nodes (13): anotarBusqueda(), normalizar(), parametro(), Pantalla Cátedras, vistaCatedras, vistaCategorias, vistaFaq (editor de preguntas frecuentes), vistaTramites (editor de trámites) (+5 more)

### Community 4 - "app.js"
Cohesion: 0.06
Nodes (37): apagarAvisos(), aplicarTema(), avisarMostrandoGuardado(), avisarNoSePudoActualizar(), AVISOS_POR_DEFECTO, cajaDelAviso(), CARRERAS_APP, clavePublicaEnBytes() (+29 more)

### Community 5 - "avisanos.js"
Cohesion: 0.21
Nodes (21): abrir(), buscar(), cerrar(), comoSeEscribe(), contactosDe(), decir(), enlaceDe(), fichaHTML() (+13 more)

### Community 6 - "pintarFinal (preparación de final)"
Cohesion: 0.18
Nodes (11): guardarPrep, pintarFinal (preparación de final), pintarMapa, Pomodoro de estudio, verPestana (pestañas plan/mapa/todo/final), Vista preparar final (Estudiemos), Vista mapa de correlativas, vistaNueva (nueva preparación) (+3 more)

### Community 7 - "leer-programa.js"
Cohesion: 0.24
Nodes (15): agruparReferencias(), buscarAnio(), buscarCodigo(), desdeTexto(), despegar(), digitos(), esRuido(), inicioDeReferencia() (+7 more)

### Community 8 - "Mi perfil (mi/index.html)"
Cohesion: 0.16
Nodes (15): explicarError() / errores en castellano, movimiento.js (entrarAlLlegar, encenderAlBajar), Webview de Instagram como navegador real, abrirHoja (ficha de materia), cargarCatedras, Bienvenida «La salida siempre es colectiva», mostrarBienvenida (una vez por día de estudio), pintarCuadro (animación de apertura) (+7 more)

### Community 9 - "manifest.json"
Cohesion: 0.09
Nodes (21): background_color, description, display, icons, id, lang, name, orientation (+13 more)

### Community 10 - "carreraActual"
Cohesion: 0.33
Nodes (6): carreraActual(), carreraElegidaApp(), esParaMiCarrera(), leerCarreraGuardada(), carreraDeLaPersona, esDeOtraCarrera (filtra materiales por plan)

### Community 11 - "arsenal.js"
Cohesion: 0.18
Nodes (23): alFiltrar(), alMarcar(), armar(), arrancar(), avisar(), errorDeJSON(), esDeAfuera(), esNuevo() (+15 more)

### Community 12 - "portada.js"
Cohesion: 0.18
Nodes (20): buscar(), carrera(), carreraDeMateria(), deQuien(), duracion(), estado(), hace(), icono_() (+12 more)

### Community 13 - "htmlNovedades"
Cohesion: 0.18
Nodes (15): abrir(), armarBandeja(), arrancar(), avisoLeido(), cuentaParaLaCampana(), guardarLeidas(), htmlNovedades(), itemDeBandeja() (+7 more)

### Community 14 - "Las propuestas"
Cohesion: 0.17
Nodes (11): 1. Carga fácil de paros y grupos de estudio, 2. Anotarse a un grupo de estudio, 3. Calendario y avisos: que se revisen todos los días, 4. Época de parciales en Estudiemos, 5. Cartografía social del Gran La Plata, Cómo se anota, Descartadas, Las propuestas (+3 more)

### Community 15 - "pintarNav"
Cohesion: 0.16
Nodes (20): alarmaDeMesa(), hoyISO(), idDeLaAlertaVisible(), marcarModoIngreso(), marcarTitulos(), menosMovimiento(), modoIngreso(), modoIngresoVigente() (+12 more)

### Community 16 - "ficha.js"
Cohesion: 0.38
Nodes (10): aDom(), createElement(), dibujar(), esRico(), estiloTexto(), leer(), pasar(), rellenar() (+2 more)

### Community 17 - "pantallaMiCuenta"
Cohesion: 0.29
Nodes (3): pantallaMiCuenta(), pintarAfuera(), refrescar()

### Community 18 - "tabla-avisanos.sql"
Cohesion: 0.40
Nodes (5): public.freno_consultas, freno_consultas, public.consultas, public.contactos, public.freno_consultas()

### Community 19 - "tabla-registro.sql"
Cohesion: 0.40
Nodes (4): public.freno_sucesos, freno_sucesos, public.freno_sucesos(), public.sucesos

### Community 20 - "fecha-al-calendario.js"
Cohesion: 0.19
Nodes (21): archivoICS(), bajarICS(), detalleDelEvento(), doblarRenglon(), escaparICS(), eventoICS(), horaNumeros(), htmlAgendarlo() (+13 more)

### Community 21 - "riesgo.js"
Cohesion: 0.07
Nodes (44): abrir(), aFila(), armarCapaBase(), armarMapa(), base(), bloquearDetras(), cambiarEstadoBase(), cargarBase() (+36 more)

### Community 22 - "PROMPT-FONOTECA.md"
Cohesion: 0.12
Nodes (16): Dónde vive, El navegador de Instagram, El orden, y por qué cada solapa tiene que poder salir sola, El volumen, si hay tonos, La Fonoteca: el simulador de práctica audiológica, La regla que va antes que todas, Lo que no se negocia, en todas las solapas, Nada copiado (+8 more)

### Community 23 - "Component"
Cohesion: 0.13
Nodes (15): crearMarcas(), avisar(), escribir(), leer(), poner(), tiene(), vacio(), get() (+7 more)

### Community 24 - "LEEME · La Bolívar con vos"
Cohesion: 0.67
Nodes (3): LEEME · La Bolívar con vos, Agrupación Simón Bolívar (Conducción del CEFTS, FTS-UNLP), Secciones de la app (Inicio, Info útil, Mi año, Estudiemos, Fechas, Perfil, ¿Quiénes somos?)

### Community 25 - "Mails de las cátedras · material en crudo"
Cohesion: 0.12
Nodes (15): 1er año, 1er año, 2do año, 2do año, 3er año, 3er año, 4to año, 4to año (+7 more)

### Community 26 - "CASOS (audiogramas clínicos con diagnóstico escrito)"
Cohesion: 0.50
Nodes (4): CASOS (audiogramas clínicos con diagnóstico escrito), devolucion / revision (corrección de respuestas), svgAudiograma, tipoCalculado (PTP, GAP y tipo de hipoacusia)

### Community 28 - "tabla-cursada.sql"
Cohesion: 0.48
Nodes (6): public.cursada, public.falta, public.preferencias, public.presente, auth, auth.users

### Community 29 - "El molde para armar una ficha de estudio"
Cohesion: 0.29
Nodes (6): Después de bajar el `.dc.html`, El molde para armar una ficha de estudio, Lo que no hay que pedirle a ninguno de los dos, Paso 1 · Para pegar en NotebookLM, Paso 2 · Para pegar en Claude Design, Qué hacer con lo que salga

### Community 30 - "vistaAvisanos (contactos y consultas)"
Cohesion: 0.67
Nodes (3): vistaAvisanos (contactos y consultas), Tabla Supabase consultas, Tabla Supabase contactos

### Community 31 - "fondo-red.js"
Cohesion: 0.19
Nodes (14): apagar(), armarTodo(), arrancar(), bucle(), Capa(), deLienzo(), esDeNoche(), marcarMedicion() (+6 more)

### Community 35 - "El Trayecto Optativo: qué tiene que decir la pantalla"
Cohesion: 0.29
Nodes (6): Cómo tiene que verse (lo que no se negocia), Dónde va a entrar, para que salga del tamaño correcto, El Trayecto Optativo: qué tiene que decir la pantalla, Las seis preguntas que la pantalla tiene que contestar, Lo que sabemos, y es poco, Por qué existe esta pantalla

### Community 36 - "tabla-organizador.sql"
Cohesion: 0.50
Nodes (3): public.preparaciones, public.programas, auth.users

### Community 38 - "Pantalla Estudiemos (landing de herramientas)"
Cohesion: 0.11
Nodes (21): Pantalla Anatomofisiología (guía de materia), bloqueModelo / sinFechas, conPaciencia(), guardarEnMemoria(), memoriaDe(), Pantalla Fichas de estudio, Pantalla Fonoteca (práctica de audiogramas), Pantalla Estudiemos (landing de herramientas) (+13 more)

### Community 46 - "voy.js"
Cohesion: 0.25
Nodes (9): CATEGORIAS_CON_VOY, dejarContacto(), guardarVoy(), leerVoy(), limpiarVoy(), marcarVoy(), marcaVoy(), timbreDelTelefono() (+1 more)

### Community 47 - "leer-analitico.js"
Cohesion: 0.31
Nodes (10): carreraDelTexto(), emparejar(), filas(), iso(), leerAnalitico(), normal(), numeros(), parecido() (+2 more)

### Community 48 - "El molde para pedirle diseño a una IA"
Cohesion: 0.40
Nodes (4): Después de pegar lo que salga, El molde para pedirle diseño a una IA, Lo que NO hay que pedirle, Para copiar y pegar antes de cada pedido

### Community 50 - "tabla-guia.sql"
Cohesion: 0.50
Nodes (3): al_tocar_guia, public.guia_materia, public.tocar_quienes

### Community 53 - "tabla-quienes.sql"
Cohesion: 0.40
Nodes (3): al_tocar_quienes, public.pagina_quienes, public.tocar_quienes

### Community 54 - "esc"
Cohesion: 0.15
Nodes (13): anotarQueSeVio(), errorEnCastellano(), esc(), escMulti(), esiOS(), explicarError(), htmlEnlacesNav(), htmlPie() (+5 more)

### Community 55 - "capas.js"
Cohesion: 0.67
Nodes (3): capaRiesgo(), CAPAS_RIESGO, nombreCategoriaRiesgo()

### Community 56 - "tabla-consejo.sql"
Cohesion: 0.50
Nodes (3): al_tocar_consejo, public.pagina_consejo, public.tocar_quienes

### Community 57 - "Cómo sumar algo al Arsenal"
Cohesion: 0.22
Nodes (8): 1. Copiá un bloque, 2. Los campos, 3. El porqué, 4. Los links: solo legales, 5. Las tres cosas que rompen el archivo, 6. Antes de subirlo, probalo, 7. Después de subirlo, Cómo sumar algo al Arsenal

### Community 58 - "capas-base.js"
Cohesion: 0.22
Nodes (5): CAMPOS_DESCRIPCION, CAMPOS_NOMBRE, CAPAS_BASE, sinTildes(), tipoDePunto()

### Community 59 - "Las capas de base del mapa de riesgo"
Cohesion: 0.33
Nodes (5): De dónde salieron los que están (17/9/2026), Las capas de base del mapa de riesgo, Los cinco archivos, Los scripts, en `herramientas/`, Tres reglas antes de dejar un archivo acá

### Community 60 - "convertir.ps1"
Cohesion: 0.28
Nodes (4): Anillo(), Num(), Props(), Txt()

### Community 61 - "unir.ps1"
Cohesion: 0.73
Nodes (5): Area(), Dentro(), Simplificar(), X(), Y()

### Community 64 - "persistir (guardado local de trayectoria)"
Cohesion: 0.25
Nodes (8): marcar (cambiar estado de materia), pedirCodigo (recuperar respaldo), persistir (guardado local de trayectoria), pintarRespaldo, Respaldo con código, subirRespaldo, Mi año guardado en el teléfono (local-first), RPC crear_respaldo / guardar_respaldo / traer_respaldo

### Community 65 - "crearCliente"
Cohesion: 0.60
Nodes (4): crearCliente(), consulta(), guardia(), pedir()

### Community 66 - "movimiento.js"
Cohesion: 0.60
Nodes (3): claveDeEntrada(), entrarAlLlegar(), revisar()

### Community 67 - "localStorage bolivar-carrera-resumen"
Cohesion: 0.50
Nodes (4): localStorage bolivar-carrera-resumen, pintarProgreso, pintarTodo, pintarMiCursada

### Community 68 - "lib/feriazo.js"
Cohesion: 0.09
Nodes (22): montarFeriazoCarga(), avisar(), htmlPendiente(), pintarFormulario(), pintarLista(), traer(), achicarFotoFeriazo(), altoFeriazo() (+14 more)

### Community 69 - "Detalle de publicación (?id=)"
Cohesion: 0.24
Nodes (10): Detalle de publicación (?id=), dibujar (agenda agrupada por mes), montarCal (calendario), pintarBajarTodo, refrescarAlVolver, traer (publicaciones), Calendario del mes (Inicio), pintarFilaCarrera (+2 more)

### Community 70 - "avisos/index.ts"
Cohesion: 0.08
Nodes (21): ref_jsr_supabase_supabase_js_2, ref_npm_web_push_3_6_7, atender(), Aviso, avisosDeEventos(), avisosDeFinales(), avisosDelBuzon(), avisosDeMesas() (+13 more)

### Community 71 - "tabla-avisos.sql"
Cohesion: 0.20
Nodes (6): public.marcar_cuando_se_aviso, public.avisos_enviados, public.avisos_pases, public.avisos_suscripciones, publicaciones_avisar_at, auth.users

### Community 73 - "tarjeta-avance.js"
Cohesion: 0.52
Nodes (6): aBlob(), compartir(), dibujar(), esperarLaFuente(), tamanoQueEntra(), tramaDePuntos()

### Community 74 - "tabla-feriazo.sql"
Cohesion: 0.18
Nodes (10): public.tocar_feriazo, public.tope_feriazo, public.tope_feriazo_productos, al_sumar_feriazo, al_sumar_feriazo_producto, al_tocar_feriazo, public.feriazo, public.feriazo_productos (+2 more)

### Community 76 - "pomodoro.js"
Cohesion: 0.24
Nodes (19): abrir(), arrancar(), cambiarPreset(), despertar(), despertarAudio(), guardar(), hoyEs(), latir() (+11 more)

### Community 77 - "huella.js"
Cohesion: 0.83
Nodes (3): anotar(), escribir(), leer()

### Community 78 - "tabla-buzon.sql"
Cohesion: 0.14
Nodes (13): public.buzon_al_moderar, public.perfiles, buzon_al_moderar, public.buzon_categorias, public.buzon_pedidos, public.buzon_totales, public.buzon_totales_calc(), public.es_comunicacion() (+5 more)

### Community 91 - "parciales.js"
Cohesion: 0.48
Nodes (6): atajos(), carrera(), contarGrupos(), guardar(), leer(), pintar()

### Community 95 - "visor.js"
Cohesion: 0.15
Nodes (35): acercar(), atar(), bajar(), cajaVisible(), cargarVista(), colorCss(), compilar(), correr() (+27 more)

### Community 99 - "tabla-publicaciones.sql"
Cohesion: 0.33
Nodes (3): public.marcas_de_publicacion, public.publicaciones, publicaciones_marcas

### Community 101 - "vistaProgramas (programas de materias)"
Cohesion: 0.33
Nodes (6): PLANES (PLAN_TS, PLAN_TGCR, PLAN_FONO), leerPrograma (lib/leer-programa.js), textoDelPdf, vistaProgramas (programas de materias), vistaProgramasPDF (carga masiva desde PDF), Tabla/bucket Supabase programas

### Community 102 - "Evaluación de la app y plan hacia 2027"
Cohesion: 0.08
Nodes (24): 1. Lo que dice el registro, 2. Qué anda, 3. Qué no anda, 4. Lo urgente: esta semana (9 al 15/11), 5. Objetivo 1: que la app le sirva a quien entra en 2027, 6. Objetivo 2: el salto de escala, 7. Cronograma de acá a febrero, 8. Lo que necesita a Máximo (+16 more)

### Community 104 - "congreso.js"
Cohesion: 0.17
Nodes (28): abrirHoja(), abrirLoQuePideElEnlace(), ahoraEnLaPlata(), botonYoutube(), cargarMuro(), cerrarHoja(), diaLindo(), estadoDe() (+20 more)

### Community 105 - "tabla-congreso.sql"
Cohesion: 0.29
Nodes (9): public.tocar_congreso_mesa, al_tocar_congreso_mesa, public.congreso_apoyar(), public.congreso_intervenciones, public.congreso_intervenir(), public.congreso_mesas, public.congreso_muro(), public.congreso_votos (+1 more)

### Community 106 - "sesionActual"
Cohesion: 0.33
Nodes (6): esDelEquipo(), sesionActual(), Pantalla Panel (administración del equipo), panel() arranque y control de sesión, Tabla Supabase guardados, botonGuardar (guardados del usuario)

### Community 107 - "leer-aviso.js"
Cohesion: 0.29
Nodes (16): aISO(), bajarGritos(), buscarFecha(), buscarHora(), buscarLugar(), conAnio(), fechaValida(), leerAviso() (+8 more)

### Community 109 - "Curaduría y lluvia de ideas sin Claude"
Cohesion: 0.22
Nodes (8): 1. El cargador: lo que va antes de todo pedido, 2. Molde de curaduría, 3. Molde de lluvia de ideas, 4. Cómo vuelve a Claude en quince líneas, 5. Lo que Gemini hace mal acá, siempre, 6. Con qué más se puede seguir cuando no hay tokens, 7. Lo que no se delega, ni acá ni en ningún lado, Curaduría y lluvia de ideas sin Claude

### Community 111 - "revisar-ficha.mjs"
Cohesion: 0.07
Nodes (23): aqui, dirModelos, manifiesto, partes, requerir, salida, trozos, vistas (+15 more)

### Community 113 - "arreglo-seguridad-11-10.sql"
Cohesion: 0.25
Nodes (6): public.consultas, public.sucesos, perfiles_cuidar_rol, public.freno_consultas(), public.freno_sucesos(), public.cuidar_rol

### Community 114 - "mis-parciales/mis-parciales.js"
Cohesion: 0.14
Nodes (24): abrirFormParcial(), abrirFormPregunta(), aEvento(), avisar(), carrera(), cerrarPractica(), compartir(), cursando() (+16 more)

### Community 115 - "lib/mis-parciales.js"
Cohesion: 0.29
Nodes (11): claveMateria(), cuantoFaltaParcial(), DIAS_PARCIAL, diasHastaParcial(), escParcial(), esFechaParcial(), fechaParcialLarga(), leerMisParciales() (+3 more)

### Community 116 - "montar"
Cohesion: 0.33
Nodes (8): aplicar(), guardar(), montar(), abrir(), cerrar(), pintarTira(), prenderMarcador(), pedirLetra()

### Community 117 - "Hacer una ficha de Estudiemos"
Cohesion: 0.22
Nodes (8): 1. De dónde viene el contenido, 2. El nombre, 3. Camino A · Ficha de texto (a y b), 4. Camino C · Ficha con diseño propio (Claude Design), 5. Registrar, 6. Probar, 7. Cerrar, Hacer una ficha de Estudiemos

### Community 119 - "Pantalla El Consejo Directivo"
Cohesion: 0.27
Nodes (9): armarPosteos() (embed IG diferido), Conquistas con posteo (CONQUISTAS, v70), htmlConquistas() (línea por año), Pantalla El Consejo Directivo, Solapa «Los logros» del panel (logros de pagina_consejo), vistaConsejo (editor Consejo Directivo), Tabla Supabase pagina_consejo, DEL_ARMAZON (+1 more)

### Community 120 - "empezarRecorrido"
Cohesion: 0.36
Nodes (10): empezarRecorrido(), ir(), pintar(), teclas(), terminar(), ubicar(), __recorridoBuscar(), RECORRIDOS (+2 more)

### Community 122 - "anotar"
Cohesion: 0.22
Nodes (10): anotar(), anotarCarreraApp(), anotarError(), anotarHito(), avisarQueNoArranca(), contarVisita(), deDondeVino(), esPrueba() (+2 more)

### Community 124 - "Prompts para las sesiones hacia las elecciones (24/9 al 6/11)"
Cohesion: 0.22
Nodes (8): Bloque común (va siempre), Búsqueda: permanencia y estudio, Fuera del código (para el chat común, no para una sesión de código), Los 15 días (20/10 al 3/11): sin código, Prompts para las sesiones hacia las elecciones (24/9 al 6/11), Semana 1 (28/9 al 4/10): el buzón y la bandeja, Semana 2 (5/10 al 11/10): llegar a más, Semana 3 (12/10 al 18/10): cerrar y probar

### Community 125 - "cuandoEnBandeja"
Cohesion: 0.32
Nodes (8): avisoDeBandeja(), categoriaDePublicacion(), cuandoEnBandeja(), fechaLinda(), isoVecino(), partesFecha(), rangoLindo(), traerNovedades()

### Community 127 - "cartografias.js"
Cohesion: 0.06
Nodes (82): abrir(), abrirFicha(), abrirFoto(), actualizar(), alBorrarseEnVivo(), alCambiarEnVivo(), alTocarMapa(), aplicarBase() (+74 more)

### Community 129 - "tabla-cartografias.sql"
Cohesion: 0.13
Nodes (6): public.cartografia_elementos, public.cartografia_miembros, public.cartografia_referencias, public.cartografias, auth, auth.users

### Community 130 - "leer.js"
Cohesion: 0.44
Nodes (8): campos(), esc(), leer(), linea(), maquinas(), noEsta(), pintar(), preguntas()

### Community 133 - "buscar (buscador de trámites, FAQ y cátedras)"
Cohesion: 0.67
Nodes (3): buscar (buscador de trámites, FAQ y cátedras), pedirCatedras, Tabla Supabase tramites

## Knowledge Gaps
- **249 isolated node(s):** `session-start.sh script`, `aqui`, `raiz`, `texto`, `f` (+244 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 455 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pantalla Fonoteca (práctica de audiogramas)` connect `Pantalla Estudiemos (landing de herramientas)` to `pintarNav`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Why does `Fonoteca oculta en Estudiemos (oculta:true, v71)` connect `Pantalla Estudiemos (landing de herramientas)` to `portada.js`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Why does `estado()` connect `portada.js` to `Component`, `cartografias.js`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `abrir()` (e.g. with `geometriaUsable()` and `estado()`) actually correct?**
  _`abrir()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `session-start.sh script`, `aqui`, `raiz` to the rest of the system?**
  _249 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `La carrera se elige una vez (bolivar-carrera-v2)` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.057624113475177305 - nodes in this community are weakly interconnected._