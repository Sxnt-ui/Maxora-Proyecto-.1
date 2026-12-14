
// ======================================
// ADMINISTRACION DE CUENTAS MAXORA
// ======================================

// ======================================
// VALIDAR ACCESO DEL ADMINISTRADOR
// ======================================

const tipoUsuario = localStorage.getItem("tipoUsuarioActivo");
const usuarioActivo = localStorage.getItem("usuarioActivo");

if (tipoUsuario !== "admin" || usuarioActivo !== "admin@gmail.com") {

    alert("No tienes permiso para acceder a esta sección.");

    window.location.replace("Login_maxora.html");

}


// ======================================
// ELEMENTOS DEL HTML
// ======================================

const listaClientes = document.getElementById("listaClientes");
const contadorClientes = document.getElementById("contadorClientes");
const sinClientes = document.getElementById("sinClientes");

const abrirFormulario = document.getElementById("abrirFormulario");
const cerrarFormulario = document.getElementById("cerrarFormulario");
const cancelarFormulario = document.getElementById("cancelarFormulario");

const fondoModal = document.getElementById("fondoModal");
const formularioCliente = document.getElementById("formularioCliente");

const nombreCliente = document.getElementById("nombreCliente");
const correoCliente = document.getElementById("correoCliente");
const telefonoCliente = document.getElementById("telefonoCliente");
const direccionCliente = document.getElementById("direccionCliente");
const contrasenaCliente = document.getElementById("contrasenaCliente");

const mensajeFormulario = document.getElementById("mensajeFormulario");

const modalEliminar = document.getElementById("modalEliminar");
const textoEliminar = document.getElementById("textoEliminar");
const cancelarEliminar = document.getElementById("cancelarEliminar");
const confirmarEliminar = document.getElementById("confirmarEliminar");

const notificacion = document.getElementById("notificacion");
const textoNotificacion = document.getElementById("textoNotificacion");


// ======================================
// OBTENER CUENTAS DE LA BASE DE DATOS
// ======================================

function obtenerCuentas() {

    return MaxoraAPI.clientesSync();

}


// ======================================
// MOSTRAR CLIENTES
// ======================================

function mostrarClientes() {

    const cuentas = obtenerCuentas();

    listaClientes.innerHTML = "";

    contadorClientes.textContent =
        cuentas.length + (cuentas.length === 1 ? " cliente" : " clientes");

    if (cuentas.length === 0) {

        sinClientes.hidden = false;

        return;

    }

    sinClientes.hidden = true;

    cuentas.forEach(function(cliente) {

        const fila = document.createElement("tr");

        const inicial = cliente.nombre.charAt(0).toUpperCase();

        fila.innerHTML = `
            <td>
                <div class="cliente-tabla">

                    <div class="avatar-cliente">
                        ${inicial}
                    </div>

                    <span class="nombre-cliente">
                        ${escaparHTML(cliente.nombre)}
                    </span>

                </div>
            </td>

            <td>${escaparHTML(cliente.correo)}</td>

            <td>${escaparHTML(cliente.telefono || "No registrado")}</td>

            <td>
                <span class="estado-cliente">
                    Activo
                </span>
            </td>

            <td>
                <button
                    type="button"
                    class="boton-eliminar-fila"
                    data-id="${escaparHTML(cliente.id)}">

                    Eliminar

                </button>
            </td>
        `;

        listaClientes.appendChild(fila);

    });

}


// ======================================
// PROTEGER EL CONTENIDO HTML
// ======================================

function escaparHTML(texto) {

    return String(texto).replace(/[&<>"']/g, function(caracter) {

        const equivalencias = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return equivalencias[caracter];

    });

}


// ======================================
// ABRIR FORMULARIO
// ======================================

function abrirModalCliente() {

    formularioCliente.reset();

    mensajeFormulario.textContent = "";

    fondoModal.hidden = false;

    nombreCliente.focus();

}

abrirFormulario.addEventListener("click", function() {

    abrirModalCliente();

});


// ======================================
// CERRAR FORMULARIO
// ======================================

function cerrarModalCliente() {

    fondoModal.hidden = true;

    formularioCliente.reset();

    mensajeFormulario.textContent = "";

}

cerrarFormulario.addEventListener("click", cerrarModalCliente);

cancelarFormulario.addEventListener("click", cerrarModalCliente);


// ======================================
// AGREGAR NUEVO CLIENTE
// ======================================

formularioCliente.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = nombreCliente.value.trim();
    const correo = correoCliente.value.trim().toLowerCase();
    const telefono = telefonoCliente.value.trim();
    const direccion = direccionCliente.value.trim();
    const contrasena = contrasenaCliente.value;

    if (!nombre || !correo || !contrasena) {

        mensajeFormulario.textContent =
            "Completa todos los campos obligatorios.";

        mensajeFormulario.style.color = "#E63946";

        return;

    }

    const cuentas = obtenerCuentas();

    // COMPROBAR SI EL CORREO YA EXISTE

    const correoExistente = cuentas.some(function(cuenta) {

        return cuenta.correo.toLowerCase() === correo;

    });

    if (correo === "admin@gmail.com") {

        mensajeFormulario.textContent =
            "Este correo está reservado para el administrador.";

        mensajeFormulario.style.color = "#E63946";

        return;

    }

    if (correoExistente) {

        mensajeFormulario.textContent =
            "Ya existe una cuenta registrada con ese correo.";

        mensajeFormulario.style.color = "#E63946";

        return;

    }

    // CREAR NUEVO CLIENTE EN LA BASE DE DATOS

    try {

        MaxoraAPI.crearClienteSync({
            nombre: nombre,
            correo: correo,
            telefono: telefono,
            direccion: direccion,
            contrasena: contrasena
        });

    } catch (error) {

        mensajeFormulario.textContent = error.message;

        mensajeFormulario.style.color = "#E63946";

        return;

    }

    mostrarClientes();

    cerrarModalCliente();

    mostrarNotificacion(
        "¡Cliente agregado exitosamente!"
    );

});


// ======================================
// ABRIR CONFIRMACION DE ELIMINACION
// ======================================

let idClienteEliminar = null;

listaClientes.addEventListener("click", function(event) {

    const boton = event.target.closest(".boton-eliminar-fila");

    if (!boton) {
        return;
    }

    idClienteEliminar = boton.dataset.id;

    const cuentas = obtenerCuentas();

    const cliente = cuentas.find(function(cuenta) {

        return cuenta.id === idClienteEliminar;

    });

    if (!cliente) {
        return;
    }

    textoEliminar.textContent =
        "¿Estás seguro de que deseas eliminar la cuenta de " +
        cliente.nombre + "?";

    modalEliminar.hidden = false;

});


// ======================================
// CANCELAR ELIMINACION
// ======================================

cancelarEliminar.addEventListener("click", function() {

    modalEliminar.hidden = true;

    idClienteEliminar = null;

});


// ======================================
// CONFIRMAR ELIMINACION
// ======================================

confirmarEliminar.addEventListener("click", function() {

    if (!idClienteEliminar) {
        return;
    }

    try {

        MaxoraAPI.eliminarClienteSync(idClienteEliminar);

    } catch (error) {

        modalEliminar.hidden = true;

        idClienteEliminar = null;

        mostrarNotificacion(error.message);

        return;

    }

    mostrarClientes();

    modalEliminar.hidden = true;

    idClienteEliminar = null;

    mostrarNotificacion(
        "La cuenta del cliente fue eliminada."
    );

});


// ======================================
// NOTIFICACIONES
// ======================================

let temporizadorNotificacion;

function mostrarNotificacion(mensaje) {

    textoNotificacion.textContent = mensaje;

    notificacion.classList.add("mostrar");

    clearTimeout(temporizadorNotificacion);

    temporizadorNotificacion = setTimeout(function() {

        notificacion.classList.remove("mostrar");

    }, 3000);

}


// ======================================
// CERRAR MODALES AL HACER CLIC AFUERA
// ======================================

fondoModal.addEventListener("click", function(event) {

    if (event.target === fondoModal) {

        cerrarModalCliente();

    }

});

modalEliminar.addEventListener("click", function(event) {

    if (event.target === modalEliminar) {

        modalEliminar.hidden = true;

        idClienteEliminar = null;

    }

});



// ======================================
// CERRAR SESIÓN DEL ADMINISTRADOR
// ======================================

const cerrarSesionAdmin = document.getElementById("cerrarSesionAdmin");

cerrarSesionAdmin.addEventListener("click", function() {

    // Eliminar los datos de la sesión (favoritos y carrito quedan en la base de datos).
    MaxoraAPI.cerrarSesion();

    // Regresar al inicio de sesión.
    window.location.href = "Login_maxora.html";

});



// ======================================
// INICIAR LISTADO
// ======================================

mostrarClientes();
