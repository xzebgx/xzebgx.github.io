// --- EFECTO DE MÁQUINA DE ESCRIBIR ---
const elementoTexto = document.querySelector('.texto-animado');
const palabras = ['Desarrollador Web Front-end.', 'creador de interfaces web.', 'apasionado por la tecnología.'];
let indicePalabra = 0;
let indiceLetra = 0;
let borrando = false;

function escribirTexto() {
    const palabraActual = palabras[indicePalabra];
    
    if (borrando) {
        elementoTexto.textContent = palabraActual.substring(0, indiceLetra - 1);
        indiceLetra--;
    } else {
        elementoTexto.textContent = palabraActual.substring(0, indiceLetra + 1);
        indiceLetra++;
    }

    let velocidad = borrando ? 50 : 100;

    if (!borrando && indiceLetra === palabraActual.length) {
        velocidad = 2000; // Pausa al terminar de escribir
        borrando = true;
    } else if (borrando && indiceLetra === 0) {
        borrando = false;
        indicePalabra = (indicePalabra + 1) % palabras.length;
        velocidad = 500; // Pausa antes de empezar la nueva palabra
    }

    setTimeout(escribirTexto, velocidad);
}

// Iniciar el efecto
if (elementoTexto) {
    escribirTexto();
}