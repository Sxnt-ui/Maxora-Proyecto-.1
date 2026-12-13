
// ======================================
// PRODUCTOS DE ELECTRONICA
// ======================================

const productos = [

    {
        id: "1",
        nombre: "Samsung Smart TV 50 pulgadas 4K UHD",
        precio: 6999,
        imagen: "IMAGENES/Television 4k.avif",
        descuento: 15
    },

    {
        id: "5",
        nombre: "LG OLED evo C4 Smart TV 55 pulgadas 4K",
        precio: 21999,
        imagen: "IMAGENES/lg oled c4.avif",
        descuento: 20
    },

    {
        id: "6",
        nombre: "Sony BRAVIA 3 Smart TV 65 pulgadas 4K",
        precio: 14999,
        imagen: "IMAGENES/sony bravia 3.avif"
    },

    {
        id: "7",
        nombre: "TCL QLED C655 Smart TV 55 pulgadas",
        precio: 8999,
        imagen: "IMAGENES/tcl qled c655.jpg",
        descuento: 10
    },

    {
        id: "8",
        nombre: "Hisense U7N Mini LED Smart TV 65 pulgadas",
        precio: 17999,
        imagen: "IMAGENES/hisense u7n.webp"
    },

    {
        id: "9",
        nombre: "Samsung The Frame Smart TV 55 pulgadas",
        precio: 19999,
        imagen: "IMAGENES/samsung the frame.jpg",
        descuento: 18
    },

    {
        id: "10",
        nombre: "LG QNED Smart TV 75 pulgadas 4K",
        precio: 24999,
        imagen: "IMAGENES/lg qned.avif"
    },

    {
        id: "11",
        nombre: "Sony BRAVIA XR A80L OLED 65 pulgadas",
        precio: 32999,
        imagen: "IMAGENES/sony a80l oled.avif"
    },

    {
        id: "12",
        nombre: "TCL QLED Smart TV 98 pulgadas 4K",
        precio: 59999,
        imagen: "IMAGENES/tcl qled 85.jpg",
        descuento: 12
    },

    {
        id: "13",
        nombre: "Samsung Neo QLED 85 pulgadas 4K",
        precio: 44999,
        imagen: "IMAGENES/samsung neo qled 8.jpg"
    },

    {
        id: "14",
        nombre: "Samsung Barra de sonido HW-Q990D",
        precio: 16999,
        imagen: "IMAGENES/samsung hw}.avif",
        descuento: 10
    },

    {
        id: "15",
        nombre: "LG Barra de sonido S95TR Dolby Atmos",
        precio: 14999,
        imagen: "IMAGENES/lg s95tr.webp"
    },

    {
        id: "16",
        nombre: "Sony Barra de sonido HT-S2000",
        precio: 7999,
        imagen: "IMAGENES/sony ht s2000.avif"
    },

    {
        id: "17",
        nombre: "JBL Bar 500 Sistema de sonido envolvente",
        precio: 9999,
        imagen: "IMAGENES/jbl bar 500.png",
        descuento: 25
    },

    {
        id: "18",
        nombre: "Yamaha Barra de sonido YAS-209",
        precio: 6999,
        imagen: "IMAGENES/yamaha yas 209.avif"
    },

    {
        id: "19",
        nombre: "Bose Smart Ultra Soundbar",
        precio: 17999,
        imagen: "IMAGENES/bose smart ultra.jpg"
    },

    {
        id: "20",
        nombre: "Denon Receptor AV AVR-X1800H",
        precio: 16999,
        imagen: "IMAGENES/denon avr.avif",
        descuento: 15
    },

    {
        id: "21",
        nombre: "Sony Sistema de sonido MHC-V73D",
        precio: 11999,
        imagen: "IMAGENES/sony mhc.avif"
    },

    {
        id: "22",
        nombre: "Panasonic Minicomponente SC-AKX710",
        precio: 6999,
        imagen: "IMAGENES/panasonic akx710.jpg"
    },

    {
        id: "23",
        nombre: "Audio-Technica Tornamesa AT-LP60X",
        precio: 3999,
        imagen: "IMAGENES/audio technica lp60px.jpg"
    },

    {
        id: "24",
        nombre: "PlayStation 5 Slim",
        precio: 9999,
        imagen: "IMAGENES/PlayStation 5 Slim.webp",
        descuento: 20
    },

    {
        id: "25",
        nombre: "Xbox Series X 1TB",
        precio: 11999,
        imagen: "IMAGENES/xbox series x.avif"
    },

    {
        id: "26",
        nombre: "Xbox Series S 512GB",
        precio: 6999,
        imagen: "IMAGENES/xbox series s.avif"
    },

    {
        id: "27",
        nombre: "Nintendo Switch OLED",
        precio: 6999,
        imagen: "IMAGENES/nintendo switch oled.avif",
        descuento: 12
    },

    {
        id: "28",
        nombre: "Nintendo Switch 2",
        precio: 10999,
        imagen: "IMAGENES/nintendo switch 2.jpg"
    }

];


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
