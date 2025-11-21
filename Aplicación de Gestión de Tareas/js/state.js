// Estado global de la app
export const estadoGlobal = {
    tareas: [],               // Lista de tareas
    filtroActual: "todas",    // Filtro seleccionado
    tareaSeleccionada: null   // ID de la tarea seleccionada
};

// Sistema de actualización
let funcionParaActualizar = null;

export function registrarActualizacion(funcion) {
    funcionParaActualizar = funcion;
}

function avisarCambio() {
    if (funcionParaActualizar) {
        funcionParaActualizar();
    }
}

// ACCIÓN: Agregar tarea
export function agregarTarea(datosNuevaTarea) {

    if (!datosNuevaTarea.titulo.trim()) {
        return { ok: false, mensaje: "El título es obligatorio" };
    }

    if (!datosNuevaTarea.fecha) {
        return { ok: false, mensaje: "La fecha es obligatoria" };
    }

    const nuevaTarea = {
        id: Date.now(),
        titulo: datosNuevaTarea.titulo.trim(),
        fecha: datosNuevaTarea.fecha,
        estado: datosNuevaTarea.estado || "pendiente"
    };

    estadoGlobal.tareas.push(nuevaTarea);
    avisarCambio();

    return { ok: true, mensaje: "Tarea creada correctamente" };
}

// ACCIÓN: Actualizar tarea
export function actualizarTarea(id, nuevosDatos) {

    if (!nuevosDatos.titulo.trim()) {
        return { ok: false, mensaje: "El título es obligatorio" };
    }

    if (!nuevosDatos.fecha) {
        return { ok: false, mensaje: "La fecha es obligatoria" };
    }

    const tarea = estadoGlobal.tareas.find(t => t.id === id);

    if (!tarea) {
        return { ok: false, mensaje: "La tarea no existe" };
    }

    tarea.titulo = nuevosDatos.titulo.trim();
    tarea.fecha = nuevosDatos.fecha;
    tarea.estado = nuevosDatos.estado;

    avisarCambio();
    return { ok: true, mensaje: "Tarea actualizada correctamente" };
}

// ACCIÓN: Eliminar tarea
export function eliminarTarea(id) {

    const existe = estadoGlobal.tareas.some(t => t.id === id);

    if (!existe) {
        return { ok: false, mensaje: "No se encontró la tarea a eliminar" };
    }

    estadoGlobal.tareas = estadoGlobal.tareas.filter(t => t.id !== id);

    if (estadoGlobal.tareaSeleccionada === id) {
        estadoGlobal.tareaSeleccionada = null;
    }

    avisarCambio();
    return { ok: true, mensaje: "Tarea eliminada correctamente" };
}

// ACCIÓN: Cambiar estado de una tarea
export function cambiarEstadoTarea(id, nuevoEstado) {

    const estadosValidos = ["pendiente", "progreso", "completada"];

    if (!estadosValidos.includes(nuevoEstado)) {
        return { ok: false, mensaje: "Estado no válido" };
    }

    const tarea = estadoGlobal.tareas.find(t => t.id === id);

    if (!tarea) {
        return { ok: false, mensaje: "La tarea no existe" };
    }

    tarea.estado = nuevoEstado;

    avisarCambio();
    return { ok: true, mensaje: "Estado actualizado" };
}

// ACCIÓN: Cambiar filtro
export function cambiarFiltro(nuevoFiltro) {

    const filtros = ["todas", "pendiente", "progreso", "completada"];

    if (!filtros.includes(nuevoFiltro)) {
        return { ok: false, mensaje: "Filtro no válido" };
    }

    estadoGlobal.filtroActual = nuevoFiltro;
    avisarCambio();

    return { ok: true, mensaje: "Filtro actualizado" };
}

// ACCIÓN: Seleccionar tarea
export function seleccionarTarea(id) {

    const existe = estadoGlobal.tareas.some(t => t.id === id);

    if (!existe) {
        return { ok: false, mensaje: "La tarea seleccionada no existe" };
    }

    estadoGlobal.tareaSeleccionada = id;
    avisarCambio();

    return { ok: true, mensaje: "Tarea seleccionada" };
}

// ACCIÓN: Limpiar selección
export function limpiarSeleccion() {
    estadoGlobal.tareaSeleccionada = null;
    avisarCambio();
    return { ok: true, mensaje: "Selección cancelada" };
}