// Aquí puedes añadir funcionalidad JavaScript general si la necesitas más adelante.

console.log("¡Gestor Finanzas Personales iniciado!");

// Ejemplo de una función simple (puedes expandirla)
function mostrarMensajeInicio() {
    // alert("Has cargado la página principal."); // Descomentar si quieres un alert al inicio
}

// Llama a la función cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', mostrarMensajeInicio);

document.getElementById('shareUrl').addEventListener('click', async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: document.title,
                text: '¡Mira esta página de Finanzas Personales!',
                url: window.location.href
            });
        } catch (error) {
            alert('No se pudo compartir la página.');
        }
    } else {
        alert('La función de compartir no está soportada en este navegador.');
    }
});// ...existing code...
document.getElementById('resMontoPrestamo').innerText = montoPrestamo.toFixed(2);
document.getElementById('resTasaInteresAnual').innerText = (tasaInteresAnual * 100).toFixed(1);
document.getElementById('resPlazoAnos').innerText = plazoAnos;
document.getElementById('pagoMensual').innerText = `US$${pagoMensual.toFixed(2)}`;
document.getElementById('interesTotal').innerText = `US$${interesTotal.toFixed(2)}`;
// ...existing code...// ...existing code...
document.getElementById('resEdadActual').innerText = edadActual;
document.getElementById('resEdadJubilacion').innerText = edadJubilacion;
document.getElementById('resAhorroActual').innerText = ahorroActual.toFixed(2);
document.getElementById('resAportacionMensual').innerText = aportacionMensual.toFixed(2);
document.getElementById('resTasaRetornoAnual').innerText = (tasaRetornoAnual * 100).toFixed(1);
document.getElementById('ahorroTotalJubilacion').innerText = `US$${valorFuturo.toFixed(2)}`;
// ...existing code...// ...existing code...
document.getElementById('montoFinal').innerText = `US$${montoFinal.toFixed(2)}`;
// ...existing code...