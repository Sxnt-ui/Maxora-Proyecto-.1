
// ======================================
// PRODUCTOS DE ELECTRONICA
// ======================================

// Productos de la base de datos (api_maxora.js).
// En la página de administración solo se dibujan los del catálogo;
// los creados por el administrador se muestran en su propia sección.
const productos = MaxoraAPI.productosSync({
    categoria: "Electrónica",
    soloCatalogo: MaxoraAPI.esPaginaAdmin()
});


// ======================================
// RECUPERAR FAVORITOS
// ======================================

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

function guardarFavoritos() {

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

}


// ======================================
// CALCULAR PRECIO PROMOCIONAL
// ======================================

function obtenerPrecioFinal(producto) {

    if (producto.descuento) {

        return Number((
            producto.precio -
            (producto.precio * producto.descuento / 100)
        ).toFixed(2));

    }

    return producto.precio;

}


// ======================================
// MOSTRAR PRODUCTOS
// ======================================

const contenedorProductos = document.getElementById("contenedorProductos");

const cantidadProductos = document.getElementById("cantidadProductos");

cantidadProductos.textContent = productos.length + " productos disponibles";


productos.forEach(function(producto) {

    const tieneDescuento = producto.descuento !== undefined;

    const precioFinal = obtenerPrecioFinal(producto);

    const estaEnFavoritos = favoritos.some(function(favorito) {

        return favorito.id === producto.id;

    });

    contenedorProductos.innerHTML += `

        <article class="producto">

            <div class="imagen-producto">

                <img src="${producto.imagen}" alt="${producto.nombre}">

                ${
                    tieneDescuento
                    ? `<span class="etiqueta-descuento">-${producto.descuento}%</span>`
                    : ""
                }

            </div>

            <div class="informacion-producto">

                <span class="categoria-producto">Electrónica</span>

                <h3>${producto.nombre}</h3>

                ${
                    tieneDescuento
                    ? `<p class="precio-anterior">
                        $${producto.precio.toLocaleString("es-MX", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })} MXN
                    </p>`
                    : ""
                }

                <div class="fila-precio-favorito">

                    <p class="precio">
                        $${precioFinal.toLocaleString("es-MX", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })} MXN
                    </p>

                    <button
                        type="button"
                        class="boton-favorito ${estaEnFavoritos ? "activo" : ""}"
                        data-accion="favorito"
                        data-id="${producto.id}"
                        title="${estaEnFavoritos ? "Quitar de favoritos" : "Agregar a favoritos"}">

                        ${estaEnFavoritos ? "♥" : "♡"}

                    </button>

                </div>

                <button
                    type="button"
                    class="agregar-carrito"
                    data-id="${producto.id}"
                    data-nombre="${producto.nombre}"
                    data-precio="${precioFinal}"
                    data-precio-original="${producto.precio}"
                    data-descuento="${producto.descuento || 0}"
                    data-imagen="${producto.imagen}">

                    🛒 Agregar al carrito

                </button>

            </div>

        </article>

    `;

});


// ======================================
// CARRUSEL DE IMAGENES
// ======================================

const diapositivas = document.querySelectorAll(".diapositiva");

const puntos = document.querySelectorAll(".punto");

const botonAnterior = document.getElementById("anterior");

const botonSiguiente = document.getElementById("siguiente");

let indiceActual = 0;

let temporizadorCarrusel;


function mostrarDiapositiva(indice) {

    diapositivas.forEach(function(diapositiva) {

        diapositiva.classList.remove("activa");

    });

    puntos.forEach(function(punto) {

        punto.classList.remove("activo");

    });

    diapositivas[indice].classList.add("activa");

    puntos[indice].classList.add("activo");

    indiceActual = indice;

}


function siguienteDiapositiva() {

    let nuevoIndice = indiceActual + 1;

    if (nuevoIndice >= diapositivas.length) {

        nuevoIndice = 0;

    }

    mostrarDiapositiva(nuevoIndice);

}


function anteriorDiapositiva() {

    let nuevoIndice = indiceActual - 1;

    if (nuevoIndice < 0) {

        nuevoIndice = diapositivas.length - 1;

    }

    mostrarDiapositiva(nuevoIndice);

}


function iniciarCarrusel() {

    clearInterval(temporizadorCarrusel);

    temporizadorCarrusel = setInterval(function() {

        siguienteDiapositiva();

    }, 5000);

}


botonSiguiente.addEventListener("click", function() {

    siguienteDiapositiva();

    iniciarCarrusel();

});


botonAnterior.addEventListener("click", function() {

    anteriorDiapositiva();

    iniciarCarrusel();

});


puntos.forEach(function(punto) {

    punto.addEventListener("click", function() {

        const indice = Number(punto.getAttribute("data-indice"));

        mostrarDiapositiva(indice);

        iniciarCarrusel();

    });

});


iniciarCarrusel();


// ======================================
// NOTIFICACIONES
// ======================================

const notificacion = document.getElementById("notificacion");

const tituloNotificacion = document.getElementById("tituloNotificacion");

const textoNotificacion = document.getElementById("textoNotificacion");

const cerrarNotificacion = document.getElementById("cerrarNotificacion");

let temporizadorNotificacion;


function mostrarNotificacion(mensaje, titulo) {

    tituloNotificacion.textContent = titulo;

    textoNotificacion.textContent = mensaje;

    notificacion.classList.add("mostrar");

    clearTimeout(temporizadorNotificacion);

    temporizadorNotificacion = setTimeout(function() {

        notificacion.classList.remove("mostrar");

    }, 3000);

}


cerrarNotificacion.addEventListener("click", function() {

    notificacion.classList.remove("mostrar");

    clearTimeout(temporizadorNotificacion);

});


// ======================================
// FAVORITOS Y CARRITO
// ======================================

contenedorProductos.addEventListener("click", function(event) {

    // AGREGAR O QUITAR DE FAVORITOS

    const botonFavorito = event.target.closest(".boton-favorito");

    if (botonFavorito) {

        const idFavorito = botonFavorito.getAttribute("data-id");

        const productoFavorito = productos.find(function(producto) {

            return producto.id === idFavorito;

        });

        const indiceFavorito = favoritos.findIndex(function(producto) {

            return producto.id === idFavorito;

        });

        if (indiceFavorito === -1) {

            favoritos.push({

                id: productoFavorito.id,

                nombre: productoFavorito.nombre,

                precio: obtenerPrecioFinal(productoFavorito),

                precioOriginal: productoFavorito.precio,

                descuento: productoFavorito.descuento || 0,

                imagen: productoFavorito.imagen,

                categoria: "Electrónica"

            });

            botonFavorito.textContent = "♥";

            botonFavorito.classList.add("activo");

            botonFavorito.title = "Quitar de favoritos";

            mostrarNotificacion(
                "Se agregó a favoritos: " + productoFavorito.nombre,
                "¡Agregado a favoritos!"
            );

        } else {

            favoritos.splice(indiceFavorito, 1);

            botonFavorito.textContent = "♡";

            botonFavorito.classList.remove("activo");

            botonFavorito.title = "Agregar a favoritos";

            mostrarNotificacion(
                "Se eliminó de favoritos: " + productoFavorito.nombre,
                "Favorito eliminado"
            );

        }

        guardarFavoritos();

        return;

    }


    // AGREGAR AL CARRITO

    const botonCarrito = event.target.closest(".agregar-carrito");

    if (botonCarrito) {

        const id = botonCarrito.getAttribute("data-id");

        const nombre = botonCarrito.getAttribute("data-nombre");

        const precio = Number(botonCarrito.getAttribute("data-precio"));

        const precioOriginal = Number(
            botonCarrito.getAttribute("data-precio-original")
        );

        const descuento = Number(
            botonCarrito.getAttribute("data-descuento")
        );

        const imagen = botonCarrito.getAttribute("data-imagen");

        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        const productoExistente = carrito.find(function(producto) {

            return producto.id === id;

        });

        if (productoExistente) {

            productoExistente.cantidad++;

            productoExistente.precio = precio;

            productoExistente.precioOriginal = precioOriginal;

            productoExistente.descuento = descuento;

        } else {

            carrito.push({

                id: id,

                nombre: nombre,

                precio: precio,

                precioOriginal: precioOriginal,

                descuento: descuento,

                imagen: imagen,

                cantidad: 1

            });

        }

        localStorage.setItem("carrito", JSON.stringify(carrito));

        mostrarNotificacion(
            nombre + " se agregó correctamente al carrito.",
            "¡Producto agregado!"
        );

    }

});
