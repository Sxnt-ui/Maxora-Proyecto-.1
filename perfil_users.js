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

// CARGAR DATOS DEL USUARIO

let nombreGuardado = localStorage.getItem("nombrePerfil") || "Pepito";
let correoGuardado = localStorage.getItem("correoPerfil") || "pepito@gmail.com";
let telefonoGuardado = localStorage.getItem("telefonoPerfil") || "";
let direccionGuardada = localStorage.getItem("direccionPerfil") || "";

nombre.value = nombreGuardado;
correo.value = correoGuardado;
telefono.value = telefonoGuardado;
direccion.value = direccionGuardada;

nombrePerfil.textContent = nombreGuardado;
correoPerfil.textContent = correoGuardado;
avatar.textContent = nombreGuardado.charAt(0).toUpperCase();

// GUARDAR CAMBIOS

formularioPerfil.addEventListener("submit", function(event) {

    event.preventDefault();

    let nuevoNombre = nombre.value.trim();
    let nuevoCorreo = correo.value.trim();
    let nuevoTelefono = telefono.value.trim();
    let nuevaDireccion = direccion.value.trim();

    if (nuevoNombre === "" || nuevoCorreo === "") {

        mensaje.textContent = "Completa los campos obligatorios.";
        mensaje.style.color = "#E63946";

    } else {

        localStorage.setItem("nombrePerfil", nuevoNombre);
        localStorage.setItem("correoPerfil", nuevoCorreo);
        localStorage.setItem("telefonoPerfil", nuevoTelefono);
        localStorage.setItem("direccionPerfil", nuevaDireccion);

        nombrePerfil.textContent = nuevoNombre;
        correoPerfil.textContent = nuevoCorreo;
        avatar.textContent = nuevoNombre.charAt(0).toUpperCase();

        mensaje.textContent = "¡Tus datos se guardaron correctamente!";
        mensaje.style.color = "green";

    }

});

// CERRAR SESIÓN

cerrarSesion.addEventListener("click", function() {

    localStorage.removeItem("usuarioActivo");
    localStorage.removeItem("nombreUsuarioActivo");

    window.location.href = "Login_maxora.html";

});