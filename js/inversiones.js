document.addEventListener('DOMContentLoaded', () => {
    const formInversion = document.getElementById('formInversion');
    const tablaInversionesBody = document.querySelector('#tablaInversiones tbody');

    let inversiones = []; // Array para almacenar las inversiones

    // Cargar inversiones del localStorage al iniciar
    if (localStorage.getItem('inversiones')) {
        inversiones = JSON.parse(localStorage.getItem('inversiones'));
        renderizarInversiones();
    }

    formInversion.addEventListener('submit', (e) => {
        e.preventDefault(); // Evitar que la página se recargue

        const nombre = document.getElementById('nombreInversion').value;
        const tipo = document.getElementById('tipoInversion').value;
        const monto = parseFloat(document.getElementById('montoInvertido').value);
        const fecha = document.getElementById('fechaInversion').value;
        const comentarios = document.getElementById('comentariosInversion').value;

        const nuevaInversion = {
            id: Date.now(), // Un ID único para cada inversión
            nombre,
            tipo,
            monto,
            fecha,
            comentarios
        };

        inversiones.push(nuevaInversion);
        guardarInversiones();
        renderizarInversiones();
        formInversion.reset(); // Limpiar el formulario
    });

    function guardarInversiones() {
        localStorage.setItem('inversiones', JSON.stringify(inversiones));
    }

    function renderizarInversiones() {
        tablaInversionesBody.innerHTML = ''; // Limpiar la tabla antes de renderizar
        inversiones.forEach(inv => {
            const row = tablaInversionesBody.insertRow();
            row.insertCell().textContent = inv.nombre;
            row.insertCell().textContent = inv.tipo;
            row.insertCell().textContent = inv.monto.toFixed(2); // Formato con 2 decimales
            row.insertCell().textContent = inv.fecha;
            row.insertCell().textContent = inv.comentarios;

            // Opcional: Añadir un botón para eliminar inversión
            const cellAcciones = row.insertCell();
            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = 'Eliminar';
            btnEliminar.classList.add('btn-eliminar'); // Para darle estilos en CSS si quieres
            btnEliminar.addEventListener('click', () => {
                eliminarInversion(inv.id);
            });
            cellAcciones.appendChild(btnEliminar);
        });
    }

    function eliminarInversion(id) {
        inversiones = inversiones.filter(inv => inv.id !== id);
        guardarInversiones();
        renderizarInversiones();
    }
});