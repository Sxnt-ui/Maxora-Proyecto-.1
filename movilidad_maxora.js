
// ======================================
// PRODUCTOS DE MOVILIDAD
// ======================================

const productos = [

    {
        id: "3",
        nombre: "Motocicleta Italika FT150 Negra",
        precio: 16500,
        imagen: "IMAGENES/Mortalika ft150.webp",
        descuento: 10
    },
    {
        id: "53",
        nombre: "Motocicleta Italika DM200",
        precio: 28999,
        imagen: "IMAGENES/italika dm200.avif"
    },
    {
        id: "54",
        nombre: "Motocicleta Italika Vort-X 300",
        precio: 49999,
        imagen: "IMAGENES/italika vort x300.jpg",
        descuento: 15
    },
    {
        id: "55",
        nombre: "Motocicleta Honda Cargo 150",
        precio: 37999,
        imagen: "IMAGENES/honda cargo.png"
    },
    {
        id: "56",
        nombre: "Motocicleta Yamaha FZ-S FI",
        precio: 59999,
        imagen: "IMAGENES/yamaha fz.jpg",
        descuento: 12
    },
    {
        id: "57",
        nombre: "Motocicleta Suzuki Gixxer 150",
        precio: 54999,
        imagen: "IMAGENES/suzuki gixxer 150.png"
    },
    {
        id: "58",
        nombre: "Motocicleta Bajaj Pulsar NS200",
        precio: 58999,
        imagen: "IMAGENES/bajaj pulsar ns200.png",
        descuento: 18
    },
    {
        id: "59",
        nombre: "Motocicleta Vento Rocketman 250",
        precio: 35999,
        imagen: "IMAGENES/vento rocketman.jpg"
    },
    {
        id: "60",
        nombre: "Motocicleta Italika WS150 Sport",
        precio: 21999,
        imagen: "IMAGENES/italika ws150.webp",
        descuento: 10
    },
    {
        id: "61",
        nombre: "Motocicleta Honda CB190R",
        precio: 57999,
        imagen: "IMAGENES/honda cb190r.jpg",
        descuento: 20
    },
    {
        id: "62",
        nombre: "Bicicleta de montaña rodada 29",
        precio: 6999,
        imagen: "IMAGENES/bicicleta montaña rodada 29.jpg",
        descuento: 15
    },
    {
        id: "63",
        nombre: "Bicicleta urbana rodada 26",
        precio: 3499,
        imagen: "IMAGENES/bicicleta urbana rodada 26.jpg"
    },
    {
        id: "64",
        nombre: "Bicicleta eléctrica plegable",
        precio: 14999,
        imagen: "IMAGENES/bicicleta electrica pegable.webp",
        descuento: 12
    },
    {
        id: "65",
        nombre: "Bicicleta de montaña Mercurio",
        precio: 5299,
        imagen: "IMAGENES/bicicleta mercurio.webp"
    },
    {
        id: "66",
        nombre: "Scooter eléctrico Xiaomi",
        precio: 11999,
        imagen: "IMAGENES/scooter xiaomi.webp",
        descuento: 20
    },
    {
        id: "67",
        nombre: "Scooter eléctrico plegable",
        precio: 8999,
        imagen: "IMAGENES/scooter pegable.jpg"
    },
    {
        id: "68",
        nombre: "Motocicleta eléctrica urbana",
        precio: 18999,
        imagen: "IMAGENES/electrica urbana.webp"
    },
    {
        id: "69",
        nombre: "Casco LS2 Rapid II",
        precio: 2890,
        imagen: "IMAGENES/ls2.webp",
        descuento: 10
    },
    {
        id: "70",
        nombre: "AGV-Casco pista Gp rR s",
        precio: 19244,
        imagen: "IMAGENES/agv.webp"
    },
    {
        id: "71",
        nombre: "Guantes para motociclista",
        precio: 599,
        imagen: "IMAGENES/guantes motociclista.webp"
    },
    {
        id: "72",
        nombre: "Chamarra protectora para motociclista",
        precio: 2499,
        imagen: "IMAGENES/chamarra motociclista.webp",
        descuento: 25
    },
    {
        id: "73",
        nombre: "Portaequipaje para motocicleta",
        precio: 899,
        imagen: "IMAGENES/portaequipaje moto.jpg"
    },
    {
        id: "74",
        nombre: "Candado de seguridad para bicicleta",
        precio: 399,
        imagen: "IMAGENES/candado bicicleta.avif"
    },
    {
        id: "75",
        nombre: "Asiento ergonómico para bicicleta",
        precio: 499,
        imagen: "IMAGENES/asiento bicicleta.jpg"
    },
    {
        id: "76",
        nombre: "Kit de luces LED para bicicleta",
        precio: 299,
        imagen: "IMAGENES/luces bicicleta.webp"
    }

];


// ======================================
// FUNCIONES DE PRECIOS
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
            categoria: "Movilidad"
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

    let precioHTML;

    if (producto.descuento) {

        precioHTML = `
            <div class="precios-producto" style="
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
        `;

    } else {

        precioHTML = `
            <p class="precio">
                $${producto.precio.toLocaleString("es-MX")} MXN
            </p>
        `;

    }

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

    contenedorProductos.innerHTML += `
        <article class="producto">

            <div class="imagen-producto" style="position:relative;">

                ${etiquetaDescuento}

                <img src="${producto.imagen}" alt="${producto.nombre}">

            </div>

            <div class="informacion-producto">

                <span class="categoria-producto">Movilidad</span>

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
