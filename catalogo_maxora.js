// ======================================
// CATALOGO GENERAL DE MAXORA
// Productos de las 8 categorias (base de datos)
// ======================================

// Todos los productos, tomados de la base de datos (api_maxora.js)
window.catalogoMaxora = MaxoraAPI.productosSync();

// ======================================
// FUNCION PARA BUSCAR UN PRODUCTO POR ID
// ======================================

window.obtenerProductoMaxora = function(id) {
    return window.catalogoMaxora.find(function(producto) {
        return String(producto.id) === String(id);
    }) || null;
};

// ======================================
// FUNCION PARA OBTENER TODOS LOS PRODUCTOS
// ======================================

window.obtenerCatalogoMaxora = function() {
    return window.catalogoMaxora;
};