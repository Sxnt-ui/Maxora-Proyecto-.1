// ======================================
// PERFIL DEL USUARIO - MAXORA
// Los datos se guardan en la base de datos (api_maxora.js)
// ======================================

if (!MaxoraAPI.haySesion()) {
    window.location.replace("Login_maxora.html");
}

const formularioPerfil = document.getElementById("formularioPerfil");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const direccion = document.getElementById("direccion");

const nombrePerfil = document.getElementById("nombrePerfil");
const correoPerfil = document.getElementById("correoPerfil");
const avatar = document.querySelector(".avatar");
const mensaje = document.getElementById("mensaje");

const cerrarSesion = document.getElementById("cerrarSesion");

// CARGAR DATOS DEL USUARIO (guardados al iniciar sesión)

let nombreGuardado = localStorage.getItem("nombrePerfil") || "";
let correoGuardado = localStorage.getItem("correoPerfil") || "";
let telefonoGuardado = localStorage.getItem("telefonoPerfil") || "";
let direccionGuardada = localStorage.getItem("direccionPerfil") || "";

nombre.value = nombreGuardado;
correo.value = correoGuardado;
telefono.value = telefonoGuardado;
direccion.value = direccionGuardada;

// El correo identifica la cuenta, no se puede cambiar
correo.readOnly = true;
correo.title = "El correo de la cuenta no se puede cambiar";

nombrePerfil.textContent = nombreGuardado;
correoPerfil.textContent = correoGuardado;
avatar.textContent = nombreGuardado.charAt(0).toUpperCase();

// GUARDAR CAMBIOS

formularioPerfil.addEventListener("submit", async function(event) {

    event.preventDefault();

    let nuevoNombre = nombre.value.trim();
    let nuevoTelefono = telefono.value.trim();
    let nuevaDireccion = direccion.value.trim();

    if (nuevoNombre === "") {

        mensaje.textContent = "Completa los campos obligatorios.";
        mensaje.style.color = "#E63946";
        return;

    }

    try {

        const usuario = await MaxoraAPI.actualizarPerfil({
            nombre: nuevoNombre,
            telefono: nuevoTelefono,
            direccion: nuevaDireccion
        });

        nombrePerfil.textContent = usuario.nombre;
        avatar.textContent = usuario.nombre.charAt(0).toUpperCase();

        mensaje.textContent = "¡Tus datos se guardaron correctamente!";
        mensaje.style.color = "green";

    } catch (error) {

        mensaje.textContent = error.message;
        mensaje.style.color = "#E63946";

    }

});

// CERRAR SESIÓN

cerrarSesion.addEventListener("click", function() {

    MaxoraAPI.cerrarSesion();

    window.location.href = "Login_maxora.html";

});
