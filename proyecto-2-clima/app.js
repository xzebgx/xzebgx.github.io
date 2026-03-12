// Seleccionamos los elementos del HTML
const btnUbicacion = document.getElementById('btn-ubicacion');
const resultadoClima = document.getElementById('resultado-clima');
const mensajeError = document.getElementById('mensaje-error');
const temperatura = document.getElementById('temperatura');
const viento = document.getElementById('viento');

// Evento: Cuando el usuario hace clic en el botón
btnUbicacion.addEventListener('click', () => {
    // Verificamos si el navegador soporta geolocalización
    if (navigator.geolocation) {
        btnUbicacion.textContent = "Buscando...";
        navigator.geolocation.getCurrentPosition(obtenerClima, mostrarError);
    } else {
        mostrarError("Tu navegador no soporta geolocalización.");
    }
});

// Función que se ejecuta si obtenemos las coordenadas con éxito
async function obtenerClima(posicion) {
    const lat = posicion.coords.latitude;
    const lon = posicion.coords.longitude;

    // URL de la API gratuita Open-Meteo
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    try {
        // Hacemos la petición a la API
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        // Extraemos los datos que necesitamos
        const tempActual = datos.current_weather.temperature;
        const velViento = datos.current_weather.windspeed;

        // Actualizamos el HTML con los datos reales
        temperatura.textContent = `${tempActual}°C`;
        viento.textContent = `${velViento} km/h`;
        document.getElementById('descripcion').textContent = "Condiciones Actuales";

        // Ocultamos el botón y mostramos el resultado
        btnUbicacion.classList.add('oculto');
        resultadoClima.classList.remove('oculto');
        mensajeError.classList.add('oculto');

    } catch (error) {
        mostrarError("Error al conectar con el servidor del clima.");
    }
}

// Función para manejar errores
function mostrarError(error) {
    btnUbicacion.textContent = "Intentar de nuevo";
    mensajeError.classList.remove('oculto');
    if (typeof error === 'string') {
        mensajeError.textContent = error;
    } else {
        mensajeError.textContent = "Debes permitir el acceso a tu ubicación.";
    }
}