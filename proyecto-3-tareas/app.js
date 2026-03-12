// 1. Seleccionamos los elementos de HTML
const inputTarea = document.getElementById('nueva-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const listaTareas = document.getElementById('lista-tareas');

// 2. Intentamos recuperar las tareas guardadas en el navegador, si no hay, creamos un arreglo vacío
let tareas = JSON.parse(localStorage.getItem('tareasGuardadas')) || [];

// 3. Función para dibujar las tareas en la pantalla
function renderizarTareas() {
    // Limpiamos la lista visualmente antes de volver a dibujarla
    listaTareas.innerHTML = '';

    // Recorremos cada tarea y la agregamos al HTML
    tareas.forEach((tarea, indice) => {
        const li = document.createElement('li');
        
        // Si la tarea está completada, le agregamos la clase CSS correspondiente
        if (tarea.completada) {
            li.classList.add('completada');
        }

        // Creamos el interior de cada tarea (el texto y el botón de borrar)
        li.innerHTML = `
            <span onclick="completarTarea(${indice})">${tarea.texto}</span>
            <button class="btn-eliminar" onclick="eliminarTarea(${indice})">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        listaTareas.appendChild(li);
    });
}

// 4. Función para agregar una nueva tarea
function agregarTarea() {
    const textoTarea = inputTarea.value.trim(); // .trim() quita los espacios en blanco al inicio y final

    if (textoTarea !== '') {
        // Agregamos la tarea al arreglo
        tareas.push({ texto: textoTarea, completada: false });
        
        // Guardamos y actualizamos la pantalla
        actualizarLocalStorage();
        
        // Vaciamos el cuadro de texto
        inputTarea.value = '';
    }
}

// 5. Función para borrar una tarea
function eliminarTarea(indice) {
    tareas.splice(indice, 1); // Quita 1 elemento en la posición "indice"
    actualizarLocalStorage();
}

// 6. Función para marcar/desmarcar como completada
function completarTarea(indice) {
    tareas[indice].completada = !tareas[indice].completada; // Invierte el estado (de true a false, o viceversa)
    actualizarLocalStorage();
}

// 7. Función maestra para guardar en la memoria y actualizar la pantalla
function actualizarLocalStorage() {
    localStorage.setItem('tareasGuardadas', JSON.stringify(tareas));
    renderizarTareas();
}

// 8. Eventos: Escuchamos el clic en el botón o la tecla "Enter"
btnAgregar.addEventListener('click', agregarTarea);

inputTarea.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});

// 9. Al abrir la página, dibujamos las tareas que ya estaban guardadas
renderizarTareas();