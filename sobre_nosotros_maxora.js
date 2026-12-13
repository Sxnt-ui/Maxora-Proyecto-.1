
// ======================================
// ACTUALIZAR AÑO DEL FOOTER
// ======================================

const anio = document.getElementById("anio");

const fechaActual = new Date();

anio.textContent = fechaActual.getFullYear();