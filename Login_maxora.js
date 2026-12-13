
// ======================================
// LOGIN MAXORA
// ADMINISTRADOR Y CLIENTES REGISTRADOS
// ======================================

// ELEMENTOS DEL HTML

const formulario = document.getElementById("loginForm");
const usuario = document.getElementById("usuario");
const contrasena = document.getElementById("contrasena");
const mostrar = document.getElementById("mostrar");
const mensaje = document.getElementById("mensaje");

// ======================================
// DATOS DEL ADMINISTRADOR
// ======================================

const usuarioAdmin = "admin@gmail.com";
const contrasenaAdmin = "admin1234";

// ======================================
// MOSTRAR Y OCULTAR CONTRASEÑA
// ======================================

if (mostrar) {

    mostrar.addEventListener("click", function() {

        if (contrasena.type === "password") {

            contrasena.type = "text";
            mostrar.textContent = "Ocultar";

        } else {

            contrasena.type = "password";
            mostrar.textContent = "Mostrar";

        }

    });

}

// ======================================
// INICIAR SESION
// ======================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const correoIngresado = usuario.value.trim().toLowerCase();
    const contrasenaIngresada = contrasena.value;

    mensaje.textContent = "";
    mensaje.style.color = "#E63946";

    // ==================================
    // VALIDAR ADMINISTRADOR
    // ==================================

    if (
        correoIngresado === usuarioAdmin &&
        contrasenaIngresada === contrasenaAdmin
    ) {

        localStorage.setItem("usuarioActivo", usuarioAdmin);
        localStorage.setItem("nombreUsuarioActivo", "Administrador");
        localStorage.setItem("tipoUsuarioActivo", "admin");

        mensaje.textContent =
            "¡Bienvenido, administrador! Redirigiendo...";

        mensaje.style.color = "green";

        setTimeout(function() {

            window.location.href = "home_admin_maxora.html";

        }, 1500);

        return;

    }

    // ==================================
    // VALIDAR CLIENTES REGISTRADOS
    // ==================================

    const cuentas = JSON.parse(
        localStorage.getItem("cuentasMAXORA")
    ) || [];

    const clienteEncontrado = cuentas.find(function(cliente) {

        return (
            cliente.correo.toLowerCase() === correoIngresado &&
            cliente.contrasena === contrasenaIngresada &&
            cliente.tipo === "cliente"
        );

    });

    if (clienteEncontrado) {

        // GUARDAR SESION DEL CLIENTE

        localStorage.setItem(
            "usuarioActivo",
            clienteEncontrado.correo
        );

        localStorage.setItem(
            "nombreUsuarioActivo",
            clienteEncontrado.nombre
        );

        localStorage.setItem(
            "tipoUsuarioActivo",
            "cliente"
        );

        // GUARDAR IDENTIFICADOR DE LA CUENTA

        localStorage.setItem(
            "idUsuarioActivo",
            clienteEncontrado.id
        );

        // GUARDAR DATOS DEL PERFIL

        localStorage.setItem(
            "nombrePerfil",
            clienteEncontrado.nombre
        );

        localStorage.setItem(
            "correoPerfil",
            clienteEncontrado.correo
        );

        localStorage.setItem(
            "telefonoPerfil",
            clienteEncontrado.telefono || ""
        );

        localStorage.setItem(
            "direccionPerfil",
            clienteEncontrado.direccion || ""
        );

        mensaje.textContent =
            "¡Bienvenido a MAXORA! Redirigiendo...";

        mensaje.style.color = "green";

        setTimeout(function() {

            window.location.href = "Home_users_maxora.html";

        }, 1500);

        return;

    }

    // ==================================
    // CREDENCIALES INCORRECTAS
    // ==================================

    mensaje.textContent =
        "Correo o contraseña incorrectos.";

});
