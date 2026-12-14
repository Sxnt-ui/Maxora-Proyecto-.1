
// ======================================
// LOGIN MAXORA
// ADMINISTRADOR Y CLIENTES REGISTRADOS
// Las cuentas se validan en la base de datos (api_maxora.js)
// ======================================

// ELEMENTOS DEL HTML

const formulario = document.getElementById("loginForm");
const usuario = document.getElementById("usuario");
const contrasena = document.getElementById("contrasena");
const mostrar = document.getElementById("mostrar");
const mensaje = document.getElementById("mensaje");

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

formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const correoIngresado = usuario.value.trim().toLowerCase();
    const contrasenaIngresada = contrasena.value;

    mensaje.textContent = "Verificando...";
    mensaje.style.color = "#457B9D";

    try {

        const cuenta = await MaxoraAPI.iniciarSesion(
            correoIngresado,
            contrasenaIngresada
        );

        const esAdmin = cuenta.tipo === "admin";

        mensaje.textContent = esAdmin
            ? "¡Bienvenido, administrador! Redirigiendo..."
            : "¡Bienvenido a MAXORA! Redirigiendo...";

        mensaje.style.color = "green";

        setTimeout(function() {

            window.location.href = esAdmin
                ? "home_admin_maxora.html"
                : "Home_users_maxora.html";

        }, 1500);

    } catch (error) {

        // Correo o contraseña incorrectos, o la base de datos no responde
        mensaje.textContent = error.message;
        mensaje.style.color = "#E63946";

    }

});
