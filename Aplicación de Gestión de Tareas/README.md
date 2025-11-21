# Aplicación de Gestión de Tareas
Nombre de la aplicacion: taskControl

Prueba técnica realizada para la empresa **LUDYCOM** (Barranquilla, Colombia).

Es una aplicación para crear, editar, filtrar y eliminar tareas, usando solo **HTML, CSS y JavaScript con módulos**. Toda la información se maneja en un **estado global**, sin frameworks.

---

## Tecnologías utilizadas
- **HTML5** – Estructura principal  
- **CSS3** – Estilos, paleta moderna y diseño responsivo  
- **JavaScript (ES Modules)** – Estado global y renderizado dinámico  
- Arquitectura modular: `state.js` + `app.js`

---

## Estructura del proyecto
index.html  
css/  
 └── style.css  
js/  
 ├── app.js  
 └── state.js  
README.md  

---

## Funcionalidades
- Crear tareas  
- Editar tareas  
- Cambiar estado  
- Ver detalle  
- Eliminar  
- Filtrar por estado  
- Mensajes de validación  
- Diseño responsivo  

---

## Cómo funciona
### Estado global
El proyecto usa un objeto que guarda:
- Lista de tareas  
- Filtro activo  
- Tarea seleccionada  

Cada cambio en el estado vuelve a renderizar la interfaz.

### Componentes de render
La interfaz está dividida en funciones:
- Formulario  
- Barra de filtros  
- Lista de tareas  
- Detalle de tarea  
- Render general  

Cada una actualiza solo su sección.

---

## Diseño
- Paleta profesional (azules + colores por estado)  
- Tarjetas limpias  
- Botones consistentes  
- Responsivo

---

## Cómo ejecutarlo
1. Descarga el proyecto  
2. Abre `index.html`  
3. No necesita servidor  
4. Funciona en cualquier navegador moderno  

---

## Notas del desarrollador
Para esta prueba me enfoqué en organizar el código de forma clara.  
Inicialmente solo manejaba lo básico de JavaScript (funciones, eventos y DOM),  
pero investigué documentación oficial y foros para aprender:

- Módulos ES (import / export)  
- Manejo de estado global  
- Renderizado por componentes  
- Organización modular real  

Esto me permitió crear una estructura más profesional, aun siendo aprendiz.  
Mi meta fue demostrar que tengo la capacidad de aprender rápido, investigar 
y aplicar buenas prácticas, incluso cuando es algo nuevo para mí.

---

## Estado final del proyecto
- CRUD completo  
- Filtros dinámicos  
- Vista de detalle  
- UI moderna y responsiva  
- Código modular y mantenible  