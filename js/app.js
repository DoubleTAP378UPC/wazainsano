/* ==========================================================================
   MiAvance · Lógica de rendimiento académico (JavaScript puro)
   - Sin dependencias externas ni frameworks.
   - Usa localStorage para pasar el curso seleccionado entre pantallas.
   - Calcula fechas locales sin usar toISOString().
   ========================================================================== */

(function () {
  "use strict";

  const CLAVE_CURSO_SELECCIONADO = "miavance_curso_seleccionado";
  const CLAVE_PERIODO_ACTIVO = "miavance_periodo_activo";
  const NOTA_MINIMA_APROBATORIA = 11.0;

  /* ------------------------------------------------------------------------
     Datos académicos realistas de pregrado por periodo
     ------------------------------------------------------------------------ */
  const CURSOS_POR_PERIODO = {
    "2026-2": [
      {
        id: "bd2",
        periodo: "2026-2",
        nombre: "Base de Datos II",
        creditos: 4,
        docente: "Mg. Carlos Mendoza",
        correoDocente: "cmendoza@universidad.edu.pe",
        avance: 60,
        notaActual: 9.8,
        estado: "riesgo",
        recomendacion: "Refuerza índices y planes de ejecución antes del Examen Final y solicita una asesoría de laboratorio con el docente.",
        evaluaciones: [
          { nombre: "Práctica Calificada 1", peso: 20, fecha: "18/09/2026", nota: 9.0 },
          { nombre: "Examen Parcial", peso: 30, fecha: "16/10/2026", nota: 10.0 },
          { nombre: "Práctica Calificada 2", peso: 10, fecha: "13/11/2026", nota: 11.0 },
          { nombre: "Examen Final", peso: 40, fecha: "14/12/2026", nota: null }
        ]
      },
      {
        id: "est-prob",
        periodo: "2026-2",
        nombre: "Estadística y Probabilidades",
        creditos: 4,
        docente: "Dra. Elena Paredes",
        correoDocente: "eparedes@universidad.edu.pe",
        avance: 65,
        notaActual: 10.2,
        estado: "riesgo",
        recomendacion: "Practica pruebas de hipótesis e intervalos de confianza con los talleres resueltos del aula virtual.",
        evaluaciones: [
          { nombre: "Práctica Calificada 1", peso: 20, fecha: "21/09/2026", nota: 11.0 },
          { nombre: "Examen Parcial", peso: 30, fecha: "19/10/2026", nota: 9.5 },
          { nombre: "Taller Aplicado", peso: 15, fecha: "18/11/2026", nota: 10.5 },
          { nombre: "Examen Final", peso: 35, fecha: "16/12/2026", nota: null }
        ]
      },
      {
        id: "ing-soft",
        periodo: "2026-2",
        nombre: "Ingeniería de Software I",
        creditos: 4,
        docente: "Ing. Javier Torres",
        correoDocente: "jtorres@universidad.edu.pe",
        avance: 70,
        notaActual: 15.4,
        estado: "aldia",
        recomendacion: "Mantén el ritmo en la entrega final de arquitectura y pruebas automatizadas para asegurar tu promedio.",
        evaluaciones: [
          { nombre: "Sprint 1 y Requisitos", peso: 20, fecha: "23/09/2026", nota: 15.0 },
          { nombre: "Examen Parcial", peso: 25, fecha: "20/10/2026", nota: 14.5 },
          { nombre: "Sprint 2 y Prototipo", peso: 25, fecha: "20/11/2026", nota: 16.5 },
          { nombre: "Sustentación Final", peso: 30, fecha: "17/12/2026", nota: null }
        ]
      },
      {
        id: "redes1",
        periodo: "2026-2",
        nombre: "Redes y Comunicaciones",
        creditos: 4,
        docente: "Mg. Sofía Rivas",
        correoDocente: "srivas@universidad.edu.pe",
        avance: 60,
        notaActual: 14.1,
        estado: "aldia",
        recomendacion: "Revisa las prácticas de enrutamiento dinámico para consolidar tu calificación en el final.",
        evaluaciones: [
          { nombre: "Laboratorio Calificado 1", peso: 20, fecha: "25/09/2026", nota: 14.0 },
          { nombre: "Examen Parcial", peso: 30, fecha: "22/10/2026", nota: 13.5 },
          { nombre: "Laboratorio Calificado 2", peso: 10, fecha: "24/11/2026", nota: 16.0 },
          { nombre: "Examen Final", peso: 40, fecha: "18/12/2026", nota: null }
        ]
      },
      {
        id: "etica",
        periodo: "2026-2",
        nombre: "Ética y Ciudadanía Digital",
        creditos: 4,
        docente: "Lic. Mariana Salgado",
        correoDocente: "msalgado@universidad.edu.pe",
        avance: 75,
        notaActual: 17.2,
        estado: "aldia",
        recomendacion: "Tu avance es sobresaliente; solo queda presentar el ensayo reflexivo de cierre.",
        evaluaciones: [
          { nombre: "Control de Lectura 1", peso: 25, fecha: "24/09/2026", nota: 17.0 },
          { nombre: "Ensayo Parcial", peso: 25, fecha: "21/10/2026", nota: 17.5 },
          { nombre: "Debate Grupal", peso: 25, fecha: "19/11/2026", nota: 17.0 },
          { nombre: "Trabajo Final", peso: 25, fecha: "15/12/2026", nota: null }
        ]
      }
    ],
    "2026-1": [
      {
        id: "bd1-261",
        periodo: "2026-1",
        nombre: "Base de Datos I",
        creditos: 4,
        docente: "Mg. Carlos Mendoza",
        correoDocente: "cmendoza@universidad.edu.pe",
        avance: 100,
        notaActual: 14.8,
        estado: "aldia",
        recomendacion: "Curso aprobado satisfactoriamente en el periodo 2026-1.",
        evaluaciones: [
          { nombre: "Práctica Calificada 1", peso: 20, fecha: "15/04/2026", nota: 14.0 },
          { nombre: "Examen Parcial", peso: 30, fecha: "20/05/2026", nota: 14.5 },
          { nombre: "Práctica Calificada 2", peso: 15, fecha: "17/06/2026", nota: 16.0 },
          { nombre: "Examen Final", peso: 35, fecha: "10/07/2026", nota: 15.0 }
        ]
      },
      {
        id: "algoritmos-261",
        periodo: "2026-1",
        nombre: "Algoritmos y Estructuras de Datos",
        creditos: 4,
        docente: "Ing. Rodrigo Salazar",
        correoDocente: "rsalazar@universidad.edu.pe",
        avance: 100,
        notaActual: 15.6,
        estado: "aldia",
        recomendacion: "Curso aprobado satisfactoriamente en el periodo 2026-1.",
        evaluaciones: [
          { nombre: "Práctica Calificada 1", peso: 25, fecha: "18/04/2026", nota: 15.0 },
          { nombre: "Examen Parcial", peso: 30, fecha: "22/05/2026", nota: 15.5 },
          { nombre: "Proyecto de Estructuras", peso: 15, fecha: "24/06/2026", nota: 17.0 },
          { nombre: "Examen Final", peso: 30, fecha: "12/07/2026", nota: 15.5 }
        ]
      },
      {
        id: "calculo2-261",
        periodo: "2026-1",
        nombre: "Cálculo Integral",
        creditos: 4,
        docente: "Dr. Luis Morales",
        correoDocente: "lmorales@universidad.edu.pe",
        avance: 100,
        notaActual: 12.4,
        estado: "aldia",
        recomendacion: "Curso aprobado en el periodo 2026-1.",
        evaluaciones: [
          { nombre: "Práctica Calificada 1", peso: 20, fecha: "16/04/2026", nota: 11.5 },
          { nombre: "Examen Parcial", peso: 30, fecha: "21/05/2026", nota: 12.0 },
          { nombre: "Práctica Calificada 2", peso: 20, fecha: "19/06/2026", nota: 13.0 },
          { nombre: "Examen Final", peso: 30, fecha: "11/07/2026", nota: 13.0 }
        ]
      }
    ],
    "2025-2": [
      {
        id: "poo-252",
        periodo: "2025-2",
        nombre: "Programación Orientada a Objetos",
        creditos: 4,
        docente: "Ing. Javier Torres",
        correoDocente: "jtorres@universidad.edu.pe",
        avance: 100,
        notaActual: 16.2,
        estado: "aldia",
        recomendacion: "Curso aprobado satisfactoriamente en el periodo 2025-2.",
        evaluaciones: [
          { nombre: "Práctica Calificada 1", peso: 25, fecha: "19/09/2025", nota: 16.0 },
          { nombre: "Examen Parcial", peso: 25, fecha: "24/10/2025", nota: 15.5 },
          { nombre: "Proyecto Final", peso: 25, fecha: "28/11/2025", nota: 17.0 },
          { nombre: "Examen Final", peso: 25, fecha: "15/12/2025", nota: 16.3 }
        ]
      },
      {
        id: "matematica-252",
        periodo: "2025-2",
        nombre: "Matemática Discreta",
        creditos: 4,
        docente: "Dra. Elena Paredes",
        correoDocente: "eparedes@universidad.edu.pe",
        avance: 100,
        notaActual: 13.9,
        estado: "aldia",
        recomendacion: "Curso aprobado en el periodo 2025-2.",
        evaluaciones: [
          { nombre: "Práctica Calificada 1", peso: 20, fecha: "22/09/2025", nota: 13.0 },
          { nombre: "Examen Parcial", peso: 30, fecha: "27/10/2025", nota: 14.0 },
          { nombre: "Práctica Calificada 2", peso: 20, fecha: "26/11/2025", nota: 14.5 },
          { nombre: "Examen Final", peso: 30, fecha: "16/12/2025", nota: 14.0 }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------------
     Utilidades de fecha local (sin toISOString) y almacenamiento
     ------------------------------------------------------------------------ */
  function obtenerFechaHoraLocal() {
    const ahora = new Date();
    const dia = String(ahora.getDate()).padStart(2, "0");
    const mes = String(ahora.getMonth() + 1).padStart(2, "0");
    const anio = ahora.getFullYear();
    const horas = String(ahora.getHours()).padStart(2, "0");
    const minutos = String(ahora.getMinutes()).padStart(2, "0");
    return `${dia}/${mes}/${anio} a las ${horas}:${minutos}`;
  }

  function guardarCursoSeleccionado(cursoId, periodo) {
    try {
      localStorage.setItem(CLAVE_CURSO_SELECCIONADO, JSON.stringify({ id: cursoId, periodo: periodo }));
    } catch (error) {
      // Continuar sin bloquear si localStorage está restringido
    }
  }

  function obtenerCursoSeleccionado() {
    try {
      const guardado = localStorage.getItem(CLAVE_CURSO_SELECCIONADO);
      if (guardado) {
        const datos = JSON.parse(guardado);
        const lista = CURSOS_POR_PERIODO[datos.periodo] || [];
        const encontrado = lista.find((c) => c.id === datos.id);
        if (encontrado) return encontrado;
      }
    } catch (error) {
      // Fallback al primer curso en riesgo
    }
    return CURSOS_POR_PERIODO["2026-2"][0];
  }

  function renderizarInsigniaEstado(estado) {
    if (estado === "riesgo") {
      return '<span class="insignia insignia--riesgo"><span aria-hidden="true">✕</span> En riesgo</span>';
    }
    return '<span class="insignia insignia--aldia"><span aria-hidden="true">✓</span> Al día</span>';
  }

  /* ------------------------------------------------------------------------
     Navegación móvil accesible (menú ☰)
     ------------------------------------------------------------------------ */
  function inicializarMenuMovil() {
    const botonMenu = document.getElementById("boton-menu");
    const menu = document.getElementById("menu-principal");
    if (!botonMenu || !menu) return;

    botonMenu.addEventListener("click", function () {
      const abierto = botonMenu.getAttribute("aria-expanded") === "true";
      botonMenu.setAttribute("aria-expanded", String(!abierto));
      botonMenu.setAttribute("aria-label", abierto ? "Abrir menú de navegación" : "Cerrar menú de navegación");
      menu.classList.toggle("abierta", !abierto);
    });
  }

  /* ------------------------------------------------------------------------
     PANTALLA 1: INICIO (index.html)
     ------------------------------------------------------------------------ */
  function inicializarInicio() {
    const cursosActuales = CURSOS_POR_PERIODO["2026-2"];
    const cursosEnRiesgo = cursosActuales.filter((curso) => curso.estado === "riesgo");

    // Actualizar indicadores dinámicamente
    const sumaNotas = cursosActuales.reduce((acc, c) => acc + c.notaActual, 0);
    const promedioGeneral = (sumaNotas / cursosActuales.length).toFixed(1);

    const elPromedio = document.getElementById("ind-promedio");
    const elCursos = document.getElementById("ind-cursos");
    const elAlertas = document.getElementById("ind-alertas");

    if (elPromedio) elPromedio.textContent = promedioGeneral;
    if (elCursos) elCursos.textContent = String(cursosActuales.length);
    if (elAlertas) elAlertas.textContent = String(cursosEnRiesgo.length);

    // Renderizar lista de cursos en riesgo
    const listaRiesgo = document.getElementById("lista-cursos-riesgo");
    if (listaRiesgo) {
      listaRiesgo.innerHTML = cursosEnRiesgo
        .map(
          (curso) => `
          <li class="item-riesgo">
            <div class="item-riesgo__fila">
              <a href="detalle.html" class="item-riesgo__enlace" data-curso-id="${curso.id}" data-periodo="${curso.periodo}">
                ${curso.nombre}
              </a>
              ${renderizarInsigniaEstado(curso.estado)}
            </div>
            <p class="item-riesgo__meta">Nota actual: <strong>${curso.notaActual.toFixed(1)}</strong> · Avance evaluado: ${curso.avance}%</p>
          </li>
        `
        )
        .join("");

      listaRiesgo.addEventListener("click", function (evento) {
        const enlace = evento.target.closest("a[data-curso-id]");
        if (!enlace) return;
        guardarCursoSeleccionado(enlace.dataset.cursoId, enlace.dataset.periodo);
      });
    }

    // Botón actualizar datos (H1)
    const btnActualizar = document.getElementById("btn-actualizar");
    const textoActualizacion = document.getElementById("texto-actualizacion");
    if (btnActualizar && textoActualizacion) {
      btnActualizar.addEventListener("click", function () {
        textoActualizacion.textContent = "Actualizado recién (" + obtenerFechaHoraLocal() + ")";
      });
    }

    // Acceso rápido: Calendario de evaluaciones
    const btnCalendario = document.getElementById("btn-abrir-calendario");
    const panelCalendario = document.getElementById("panel-calendario");
    const listaFechas = document.getElementById("lista-fechas-calendario");

    if (listaFechas) {
      const proximas = cursosActuales.map((curso) => {
        const pendiente = curso.evaluaciones.find((ev) => ev.nota === null);
        return pendiente
          ? `<li><strong>${pendiente.fecha}</strong> · ${curso.nombre} (${pendiente.nombre} - ${pendiente.peso}%)</li>`
          : "";
      });
      listaFechas.innerHTML = proximas.join("");
    }

    if (btnCalendario && panelCalendario) {
      btnCalendario.addEventListener("click", function () {
        const expandido = btnCalendario.getAttribute("aria-expanded") === "true";
        btnCalendario.setAttribute("aria-expanded", String(!expandido));
        panelCalendario.hidden = expandido;
      });
    }
  }

  /* ------------------------------------------------------------------------
     PANTALLA 2: MIS CURSOS (cursos.html)
     ------------------------------------------------------------------------ */
  function inicializarCursos() {
    let periodoActual = localStorage.getItem(CLAVE_PERIODO_ACTIVO) || "2026-2";
    if (!CURSOS_POR_PERIODO[periodoActual]) {
      periodoActual = "2026-2";
    }

    const pestanas = document.querySelectorAll(".pestana");
    const inputBuscar = document.getElementById("input-buscar-curso");
    const btnLimpiar = document.getElementById("btn-limpiar-busqueda");
    const btnRestablecer = document.getElementById("btn-restablecer-cursos");
    const cuerpoTabla = document.getElementById("cuerpo-tabla-cursos");
    const contenedorTabla = document.getElementById("contenedor-tabla-cursos");
    const estadoVacio = document.getElementById("estado-vacio-cursos");

    function actualizarEstadoPestanas() {
      pestanas.forEach((pestana) => {
        const activa = pestana.dataset.periodo === periodoActual;
        pestana.setAttribute("aria-selected", String(activa));
      });
    }

    function renderizarTablaCursos() {
      const termino = (inputBuscar ? inputBuscar.value : "").trim().toLowerCase();
      if (btnLimpiar) {
        btnLimpiar.hidden = termino.length === 0;
      }

      const cursos = CURSOS_POR_PERIODO[periodoActual] || [];
      const filtrados = cursos.filter((curso) =>
        curso.nombre.toLowerCase().includes(termino)
      );

      if (filtrados.length === 0) {
        if (contenedorTabla) contenedorTabla.hidden = true;
        if (estadoVacio) estadoVacio.hidden = false;
        return;
      }

      if (contenedorTabla) contenedorTabla.hidden = false;
      if (estadoVacio) estadoVacio.hidden = true;

      cuerpoTabla.innerHTML = filtrados
        .map(
          (curso) => `
          <tr class="tabla-fila-interactiva" data-curso-id="${curso.id}" data-periodo="${curso.periodo}">
            <td>
              <a href="detalle.html" class="enlace-curso-tabla" data-curso-id="${curso.id}" data-periodo="${curso.periodo}">
                ${curso.nombre}
              </a>
            </td>
            <td>
              <div class="progreso-contenedor">
                <div class="barra-progreso" role="progressbar" aria-valuenow="${curso.avance}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance de ${curso.nombre}: ${curso.avance}%">
                  <div class="barra-progreso__relleno" style="width: ${curso.avance}%"></div>
                </div>
                <span class="progreso-texto">${curso.avance}%</span>
              </div>
            </td>
            <td><strong>${curso.notaActual.toFixed(1)}</strong> / 20</td>
            <td>${renderizarInsigniaEstado(curso.estado)}</td>
          </tr>
        `
        )
        .join("");
    }

    pestanas.forEach((pestana) => {
      pestana.addEventListener("click", function () {
        periodoActual = pestana.dataset.periodo;
        localStorage.setItem(CLAVE_PERIODO_ACTIVO, periodoActual);
        actualizarEstadoPestanas();
        renderizarTablaCursos();
      });
    });

    if (inputBuscar) {
      inputBuscar.addEventListener("input", renderizarTablaCursos);
    }

    function limpiarFiltro() {
      if (inputBuscar) {
        inputBuscar.value = "";
        inputBuscar.focus();
      }
      renderizarTablaCursos();
    }

    if (btnLimpiar) btnLimpiar.addEventListener("click", limpiarFiltro);
    if (btnRestablecer) btnRestablecer.addEventListener("click", limpiarFiltro);

    if (cuerpoTabla) {
      cuerpoTabla.addEventListener("click", function (evento) {
        const fila = evento.target.closest("[data-curso-id]");
        if (!fila) return;
        guardarCursoSeleccionado(fila.dataset.cursoId, fila.dataset.periodo);
        window.location.href = "detalle.html";
      });
    }

    actualizarEstadoPestanas();
    renderizarTablaCursos();
  }

  /* ------------------------------------------------------------------------
     PANTALLA 3: DETALLE DEL CURSO (detalle.html)
     ------------------------------------------------------------------------ */
  function calcularNotaNecesaria(evaluaciones) {
    let puntosAcumulados = 0;
    let pesoPendiente = 0;

    evaluaciones.forEach((ev) => {
      if (ev.nota !== null) {
        puntosAcumulados += ev.nota * (ev.peso / 100);
      } else {
        pesoPendiente += ev.peso / 100;
      }
    });

    if (pesoPendiente <= 0) {
      return { pendiente: false, notaRequerida: 0, puntosAcumulados: puntosAcumulados };
    }

    const requerida = (NOTA_MINIMA_APROBATORIA - puntosAcumulados) / pesoPendiente;
    return {
      pendiente: true,
      notaRequerida: Math.max(0, requerida),
      puntosAcumulados: puntosAcumulados
    };
  }

  function inicializarDetalle() {
    const curso = obtenerCursoSeleccionado();

    const elPeriodo = document.getElementById("detalle-periodo");
    const elTitulo = document.getElementById("titulo-detalle-curso");
    const elDocenteInfo = document.getElementById("detalle-docente-info");
    const elInsignia = document.getElementById("detalle-insignia-estado");
    const elPromedioAcum = document.getElementById("detalle-promedio-acumulado");
    const elTituloNota = document.getElementById("titulo-nota-necesaria");
    const elTextoNota = document.getElementById("texto-nota-necesaria");
    const elRecomendacion = document.getElementById("texto-recomendacion");
    const btnDocente = document.getElementById("btn-escribir-docente");
    const textoBtnDocente = document.getElementById("texto-boton-docente");
    const cuerpoEval = document.getElementById("cuerpo-tabla-evaluaciones");

    if (elPeriodo) elPeriodo.textContent = "Periodo " + curso.periodo;
    if (elTitulo) elTitulo.textContent = curso.nombre;
    if (elDocenteInfo) elDocenteInfo.textContent = `Docente: ${curso.docente} · ${curso.creditos} créditos`;
    if (elInsignia) elInsignia.innerHTML = renderizarInsigniaEstado(curso.estado);
    if (elPromedioAcum) elPromedioAcum.textContent = `Promedio actual: ${curso.notaActual.toFixed(1)} / 20`;
    if (elRecomendacion) elRecomendacion.textContent = curso.recomendacion;

    // Cálculo automático de la nota necesaria para aprobar
    const calculo = calcularNotaNecesaria(curso.evaluaciones);
    if (elTituloNota && elTextoNota) {
      if (!calculo.pendiente) {
        elTituloNota.textContent = `Curso finalizado con nota ${curso.notaActual.toFixed(1)}`;
        elTextoNota.textContent = "Todas las evaluaciones de este periodo ya cuentan con calificación registrada.";
      } else if (calculo.notaRequerida > 20) {
        elTituloNota.textContent = `Nota necesaria en el Examen Final: ${calculo.notaRequerida.toFixed(1)} (supera el máximo de 20)`;
        elTextoNota.textContent = "Con el peso restante no es matemáticamente posible llegar a 11.0. Contacta a tu docente o tutor académico para revisar opciones.";
      } else {
        elTituloNota.textContent = `Nota necesaria en el Examen Final: ${calculo.notaRequerida.toFixed(1)}`;
        elTextoNota.textContent = `Necesitas obtener al menos ${calculo.notaRequerida.toFixed(1)} sobre 20 en la evaluación pendiente para aprobar el curso con 11.0.`;
      }
    }

    // Tabla de evaluaciones
    if (cuerpoEval) {
      cuerpoEval.innerHTML = curso.evaluaciones
        .map((ev) => {
          const tieneNota = ev.nota !== null;
          const textoNota = tieneNota ? `<strong>${ev.nota.toFixed(1)}</strong> / 20` : "Pendiente";
          let badge = '<span class="insignia insignia--pendiente"><span aria-hidden="true">⏳</span> Pendiente</span>';
          if (tieneNota) {
            badge =
              ev.nota >= NOTA_MINIMA_APROBATORIA
                ? '<span class="insignia insignia--aldia"><span aria-hidden="true">✓</span> Aprobada</span>'
                : '<span class="insignia insignia--riesgo"><span aria-hidden="true">✕</span> Baja</span>';
          }

          return `
            <tr>
              <td><strong>${ev.nombre}</strong></td>
              <td>${ev.peso}%</td>
              <td>${ev.fecha}</td>
              <td>${textoNota}</td>
              <td>${badge}</td>
            </tr>
          `;
        })
        .join("");
    }

    // Enlace directo al correo del docente
    if (btnDocente && textoBtnDocente) {
      const asunto = encodeURIComponent(`Consulta académica - ${curso.nombre} (${curso.periodo})`);
      btnDocente.href = `mailto:${curso.correoDocente}?subject=${asunto}`;
      textoBtnDocente.textContent = `Escribir al docente (${curso.correoDocente})`;
    }
  }

  /* ------------------------------------------------------------------------
     Inicialización según la pantalla activa
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    inicializarMenuMovil();

    const pagina = document.body.dataset.pagina;
    if (pagina === "inicio") inicializarInicio();
    if (pagina === "cursos") inicializarCursos();
    if (pagina === "detalle") inicializarDetalle();
  });
})();