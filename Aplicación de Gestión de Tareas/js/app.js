// Importar las funciones de state.js
import {
    registrarActualizacion,
    agregarTarea,
    actualizarTarea,
    eliminarTarea,
    cambiarEstadoTarea,
    cambiarFiltro,
    seleccionarTarea,
    limpiarSeleccion,
    estadoGlobal
} from "./state.js";

// Referencias de html 
const contenedorMensajes = document.querySelector(".mensajes");
const contenedorFormulario = document.querySelector(".formulario");
const contenedorFiltros = document.querySelector(".filtro");
const contenedorLista = document.querySelector(".listaTareas");
const contenedorDetalle = document.querySelector(".detalleTarea");

// Mensajes temporales
function mostrarMensaje(texto, tipo = "exito") {
    contenedorMensajes.innerHTML = `<p class="${tipo}">${texto}</p>`;
    setTimeout(() => contenedorMensajes.innerHTML = "", 2000);
}

// Renderizar el formulario
function renderizarFormulario() {

    const idSeleccionado = estadoGlobal.tareaSeleccionada;

    let titulo = "";
    let fecha = "";
    let estado = "pendiente";

    if (idSeleccionado !== null) {
        const tarea = estadoGlobal.tareas.find(t => t.id === idSeleccionado);
        titulo = tarea.titulo;
        fecha = tarea.fecha;
        estado = tarea.estado;
    }

    contenedorFormulario.innerHTML = `
    
        <form id="formTarea">
            <h3>${idSeleccionado ? "Editar tarea" : "Crear tarea"}</h3>

            <label>Título
            <input id="tituloInput" type="text" value="${titulo}"></label>
            
            <label>Fecha
            <input id="fechaInput" type="date" value="${fecha}"></label>

            <label>Estado
            <select id="estadoInput">
                <option value="pendiente" ${estado === "pendiente" ? "selected" : ""}>Pendiente</option>
                <option value="progreso" ${estado === "progreso" ? "selected" : ""}>En progreso</option>
                <option value="completada" ${estado === "completada" ? "selected" : ""}>Completada</option>
            </select></label>

            <button>${idSeleccionado ? "Guardar cambios" : "Crear tarea"}</button>

            ${idSeleccionado ? `<button id="cancelarEdicion" type="button">Cancelar</button>` : ""}
        </form>
    `;

    const form = document.getElementById("formTarea");
    const tituloInput = document.getElementById("tituloInput");
    const fechaInput = document.getElementById("fechaInput");
    const estadoInput = document.getElementById("estadoInput");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const datos = {
            titulo: tituloInput.value,
            fecha: fechaInput.value,
            estado: estadoInput.value
        };

        if (idSeleccionado === null) {
            const r = agregarTarea(datos);
            mostrarMensaje(r.mensaje, r.ok ? "exito" : "error");
            return;
        }

        const r = actualizarTarea(idSeleccionado, datos);
        mostrarMensaje(r.mensaje, r.ok ? "exito" : "error");
    });

    const cancelarBtn = document.getElementById("cancelarEdicion");
    if (cancelarBtn) {
        cancelarBtn.addEventListener("click", () => {
            limpiarSeleccion();
            mostrarMensaje("Modo edición cancelado");
        });
    }
}

// Renderizar los filtros
function renderizarFiltro() {

    const filtro = estadoGlobal.filtroActual;

    contenedorFiltros.innerHTML = `
        <button class="btnFiltro" data-estado="todas" ${filtro === "todas" ? "disabled" : ""}>Todas</button>
        <button class="btnFiltro" data-estado="pendiente" ${filtro === "pendiente" ? "disabled" : ""}>Pendientes</button>
        <button class="btnFiltro" data-estado="progreso" ${filtro === "progreso" ? "disabled" : ""}>En progreso</button>
        <button class="btnFiltro" data-estado="completada" ${filtro === "completada" ? "disabled" : ""}>Completadas</button>
    `;

    document.querySelectorAll(".btnFiltro").forEach(btn => {
        btn.addEventListener("click", function() {
            cambiarFiltro(this.dataset.estado);
        });
    });

}

// Renderizar la lista de tareas agregadas
function renderizarListaTareas() {

    const tareas = estadoGlobal.tareas;
    const filtro = estadoGlobal.filtroActual;

    const visibles = filtro === "todas" ? tareas : tareas.filter(t => t.estado === filtro);

    if (visibles.length === 0) {
        contenedorLista.innerHTML = "<p>No hay tareas</p>";
        return;
    }

    let html = "";

    visibles.forEach(t => {
        html += `
            <div class="itemTarea ${t.estado}">
                <h4>${t.titulo}</h4>
                <p>Estado: <strong>${t.estado}</strong></p>
                <p>Fecha: ${t.fecha}</p>

                <div class="acciones">
                    <button class="btnVer" data-id="${t.id}">Ver detalle</button>
                    <button class="btnCambiarEstado" data-id="${t.id}">Cambiar estado</button>
                </div>
            </div>
        `;
    });

    contenedorLista.innerHTML = html;

    document.querySelectorAll(".btnVer").forEach(btn => {
        btn.addEventListener("click", () => {
            seleccionarTarea(Number(btn.dataset.id));
        });
    });

    document.querySelectorAll(".btnCambiarEstado").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = Number(btn.dataset.id);

            const nuevo = prompt("Nuevo estado (pendiente, progreso, completada):");

            if (!nuevo) return;

            const r = cambiarEstadoTarea(id, nuevo.trim());
            mostrarMensaje(r.mensaje, r.ok ? "exito" : "error");
        });
    });
}

// Renderizar los detalles para ver la tarea seleccionada
function renderizarDetalle() {

    const id = estadoGlobal.tareaSeleccionada;

    if (id === null) {
        contenedorDetalle.innerHTML = "";
        return;
    }

    const tarea = estadoGlobal.tareas.find(t => t.id === id);

    contenedorDetalle.innerHTML = `
        <div class="detalle">
            <h3>Detalle de la tarea</h3>

            <p><strong>Título:</strong> ${tarea.titulo}</p>
            <p><strong>Estado:</strong> ${tarea.estado}</p>
            <p><strong>Fecha:</strong> ${tarea.fecha}</p>

            <div class="btns">
                <button id="cerrarDetalle">Cerrar</button>
                <button id="editarDetalle">Editar</button>
                <button id="eliminarDetalle">Eliminar</button>
            </div>
        </div>
    `;

    document.getElementById("cerrarDetalle").addEventListener("click", () => {
        limpiarSeleccion();
    });

    document.getElementById("editarDetalle").addEventListener("click", () => {
        mostrarMensaje("Modo edición activado", "exito");
        contenedorDetalle.innerHTML = ""; // solo ocultamos el detalle
        renderizarFormulario(); // volvemos a mostrar el formulario en modo edición
    });


    document.getElementById("eliminarDetalle").addEventListener("click", () => {
        const r = eliminarTarea(id);
        mostrarMensaje(r.mensaje, r.ok ? "exito" : "error");
    });
}

// Funcion para renderizar la app
function renderizarApp() {
    contenedorFormulario.innerHTML = "";
    contenedorFiltros.innerHTML = "";
    contenedorLista.innerHTML = "";
    contenedorDetalle.innerHTML = "";
    contenedorMensajes.innerHTML = "";

    // No mostrar formulario si estás viendo detalle
    if (estadoGlobal.tareaSeleccionada === null) {
        renderizarFormulario();
    }

    renderizarFiltro();
    renderizarListaTareas();
    renderizarDetalle();
}

registrarActualizacion(renderizarApp);
renderizarApp();