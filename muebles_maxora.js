
// ======================================
// PRODUCTOS DE MUEBLES
// ======================================

// Productos de la base de datos (api_maxora.js).
// En la página de administración solo se dibujan los del catálogo;
// los creados por el administrador se muestran en su propia sección.
const productos = MaxoraAPI.productosSync({
    categoria: "Muebles",
    soloCatalogo: MaxoraAPI.esPaginaAdmin()
});


// ======================================
// CALCULAR PRECIO CON DESCUENTO
// ======================================

function obtenerPrecioFinal(producto) {

    if (producto.descuento) {

        return Number(
            (producto.precio * (1 - producto.descuento / 100)).toFixed(2)
        );

    }

    return producto.precio;

}


// ======================================
// FUNCIONES DE FAVORITOS
// ======================================

function obtenerFavoritos() {

    return JSON.parse(localStorage.getItem("favoritos")) || [];

}


function productoEsFavorito(id) {

    const favoritos = obtenerFavoritos();

    return favoritos.some(function(producto) {

        return producto.id === id;

    });

}


function actualizarBotonesFavoritos() {

    const botones = document.querySelectorAll(".boton-favorito");

    botones.forEach(function(boton) {

        const id = boton.getAttribute("data-id");

        if (productoEsFavorito(id)) {

            boton.classList.add("activo");

            boton.innerHTML = "♥";

            boton.setAttribute("aria-label", "Quitar de favoritos");

        } else {

            boton.classList.remove("activo");

            boton.innerHTML = "♡";

            boton.setAttribute("aria-label", "Agregar a favoritos");

        }

    });

}


function alternarFavorito(id) {

    let favoritos = obtenerFavoritos();

    const producto = productos.find(function(producto) {

        return producto.id === id;

    });

    if (!producto) {
        return;
    }

    const indice = favoritos.findIndex(function(favorito) {

        return favorito.id === id;

    });


    if (indice !== -1) {

        favoritos.splice(indice, 1);

        localStorage.setItem("favoritos", JSON.stringify(favoritos));

        actualizarBotonesFavoritos();

        mostrarNotificacion(producto.nombre, "eliminado");

    } else {

        favoritos.push({

            id: producto.id,

            nombre: producto.nombre,

            precio: obtenerPrecioFinal(producto),

            precioOriginal: producto.precio,

            descuento: producto.descuento || 0,

            imagen: producto.imagen,

            categoria: "Muebles"

        });

        localStorage.setItem("favoritos", JSON.stringify(favoritos));

        actualizarBotonesFavoritos();

        mostrarNotificacion(producto.nombre, "agregado");

    }

}


// ======================================
// MOSTRAR PRODUCTOS
// ======================================

const contenedorProductos = document.getElementById("contenedorProductos");

const cantidadProductos = document.getElementById("cantidadProductos");

cantidadProductos.textContent = productos.length + " productos disponibles";


productos.forEach(function(producto) {

    const esFavorito = productoEsFavorito(producto.id);

    const precioFinal = obtenerPrecioFinal(producto);


    // PRECIO DEL PRODUCTO

    const precioHTML = producto.descuento

        ? `
            <div style="
                display:flex;
                flex-direction:column;
                gap:4px;
            ">

                <span style="
                    color:#6B7280;
                    font-size:13px;
                    text-decoration:line-through;
                ">
                    $${producto.precio.toLocaleString("es-MX")} MXN
                </span>

                <p class="precio" style="color:#E63946; margin:0;">
                    $${precioFinal.toLocaleString("es-MX", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })} MXN
                </p>

            </div>
        `

        : `
            <p class="precio">
                $${producto.precio.toLocaleString("es-MX")} MXN
            </p>
        `;


    // ETIQUETA DE DESCUENTO

    const etiquetaDescuento = producto.descuento

        ? `
            <span style="
                position:absolute;
                top:12px;
                left:12px;
                background:#E63946;
                color:white;
                padding:7px 10px;
                border-radius:5px;
                font-size:12px;
                font-weight:bold;
                z-index:2;
            ">
                -${producto.descuento}%
            </span>
        `

        : "";


    // TARJETA DEL PRODUCTO

    contenedorProductos.innerHTML += `

        <article class="producto">

            <div class="imagen-producto" style="position:relative;">

                ${etiquetaDescuento}

                <img src="${producto.imagen}" alt="${producto.nombre}">

            </div>


            <div class="informacion-producto">

                <span class="categoria-producto">
                    Muebles
                </span>

                <h3>${producto.nombre}</h3>


                <div class="fila-precio-favorito">

                    ${precioHTML}

                    <button
                        class="boton-favorito ${esFavorito ? "activo" : ""}"
                        data-id="${producto.id}"
                        aria-label="${esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}">

                        ${esFavorito ? "♥" : "♡"}

                    </button>

                </div>


                <button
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
// CARRUSEL DE IMÁGENES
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

const iconoNotificacion = document.querySelector(".icono-notificacion");

const tituloNotificacion = document.querySelector(".contenido-notificacion strong");

const textoNotificacion = document.getElementById("textoNotificacion");

const cerrarNotificacion = document.getElementById("cerrarNotificacion");

let temporizadorNotificacion;


function mostrarNotificacion(nombre, tipo) {

    notificacion.classList.remove("eliminado");


    if (tipo === "eliminado") {

        iconoNotificacion.textContent = "✕";

        tituloNotificacion.textContent = "¡Eliminado de favoritos!";

        notificacion.classList.add("eliminado");

    } else if (tipo === "agregado") {

        iconoNotificacion.textContent = "✓";

        tituloNotificacion.textContent = "¡Agregado a favoritos!";

    } else {

        iconoNotificacion.textContent = "✓";

        tituloNotificacion.textContent = "¡Agregado al carrito!";

    }


    textoNotificacion.textContent = nombre;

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

    const boton = event.target.closest("button");

    if (!boton) {
        return;
    }


    // AGREGAR O QUITAR FAVORITOS

    if (boton.classList.contains("boton-favorito")) {

        const id = boton.getAttribute("data-id");

        alternarFavorito(id);

    }


    // AGREGAR PRODUCTOS AL CARRITO

    if (boton.classList.contains("agregar-carrito")) {

        const id = boton.getAttribute("data-id");

        const nombre = boton.getAttribute("data-nombre");

        const precio = Number(boton.getAttribute("data-precio"));

        const precioOriginal = Number(
            boton.getAttribute("data-precio-original")
        );

        const descuento = Number(
            boton.getAttribute("data-descuento")
        );

        const imagen = boton.getAttribute("data-imagen");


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

        mostrarNotificacion(nombre, "carrito");

    }

});