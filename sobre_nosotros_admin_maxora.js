// Página informativa exclusiva de administración MAXORA
if (localStorage.getItem("tipoUsuarioActivo") !== "admin" || localStorage.getItem("usuarioActivo") !== "admin@gmail.com") {
    alert("Acceso restringido. Inicia sesión como administrador.");
    window.location.replace("Login_maxora.html");
}

// ======================================
// ACTUALIZAR AÑO DEL FOOTER
// ======================================

const anio = document.getElementById("anio");

const fechaActual = new Date();

anio.textContent = fechaActual.getFullYear();