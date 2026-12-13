// Validación de acceso al panel de administración MAXORA
if (localStorage.getItem("tipoUsuarioActivo") !== "admin" || localStorage.getItem("usuarioActivo") !== "admin@gmail.com") {
    alert("Acceso restringido. Inicia sesión como administrador.");
    window.location.replace("Login_maxora.html");
}


// ======================================
// ACCESO AL INICIO DE ADMINISTRADOR MAXORA
// ======================================

// Esta página solo debe abrirse con una sesión de administrador.

const tipoUsuario = localStorage.getItem("tipoUsuarioActivo");
const usuarioActivo = localStorage.getItem("usuarioActivo");

if (tipoUsuario !== "admin" || usuarioActivo !== "admin@gmail.com") {

    alert("Acceso restringido. Inicia sesión como administrador.");

    window.location.replace("Login_maxora.html");

}
