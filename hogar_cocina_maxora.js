
const productos = [
    {
        id: "151",
        nombre: "Juego de sábanas matrimonial",
        precio: 599,
        imagen: "IMAGENES/sabanas matrimonial.webp"
    },
    {
        id: "152",
        nombre: "Edredón matrimonial acolchado",
        precio: 899,
        imagen: "IMAGENES/endredon matrimonail.webp"
    },
    {
        id: "153",
        nombre: "Juego de toallas de baño",
        precio: 449,
        imagen: "IMAGENES/juego toallas.webp"
    },
    {
        id: "154",
        nombre: "Cortinas blackout para habitación",
        precio: 699,
        imagen: "IMAGENES/cortinas blackout.jpg"
    },
    {
        id: "155",
        nombre: "Tapete decorativo para sala",
        precio: 799,
        imagen: "IMAGENES/tapete decorativo.webp"
    },
    {
        id: "156",
        nombre: "Lámpara de mesa moderna",
        precio: 499,
        imagen: "IMAGENES/lampara mesa.webp"
    },
    {
        id: "157",
        nombre: "Lámpara de techo LED",
        precio: 899,
        imagen: "IMAGENES/lampara techo led.avif"
    },
    {
        id: "158",
        nombre: "Espejo decorativo de pared",
        precio: 649,
        imagen: "IMAGENES/espejo decorativo.webp"
    },
    {
        id: "159",
        nombre: "Set de cojines decorativos",
        precio: 399,
        imagen: "IMAGENES/cojines decorativos.webp"
    },
    {
        id: "160",
        nombre: "Organizador de clóset",
        precio: 299,
        imagen: "IMAGENES/organizador closet.webp"
    },
    {
        id: "161",
        nombre: "Juego de platos de cerámica",
        precio: 799,
        imagen: "IMAGENES/juego platos ceramica.webp"
    },
    {
        id: "162",
        nombre: "Juego de vasos de vidrio",
        precio: 249,
        imagen: "IMAGENES/juego vasos de vidrio.webp"
    },
    {
        id: "163",
        nombre: "Juego de cubiertos de acero inoxidable",
        precio: 499,
        imagen: "IMAGENES/juego cubiertos.webp"
    },
    {
        id: "164",
        nombre: "Batería de cocina de 10 piezas",
        precio: 1499,
        imagen: "IMAGENES/bateria cocina.jpg"
    },
    {
        id: "165",
        nombre: "Sartén antiadherente",
        precio: 399,
        imagen: "IMAGENES/sarten antiadherente.jpg"
    },
    {
        id: "166",
        nombre: "Olla de presión de 6 litros",
        precio: 999,
        imagen: "IMAGENES/olla presion.avif"
    },
    {
        id: "167",
        nombre: "Juego de recipientes herméticos",
        precio: 349,
        imagen: "IMAGENES/recipientes hermeticos.jpg"
    },
    {
        id: "168",
        nombre: "Tabla de cortar de bambú",
        precio: 199,
        imagen: "IMAGENES/tabla cortar bambu.webp"
    },
    {
        id: "169",
        nombre: "Cuchillos de cocina de 6 piezas",
        precio: 599,
        imagen: "IMAGENES/cuchillos cocina.jpg"
    },
    {
        id: "170",
        nombre: "Dispensador de agua para cocina",
        precio: 399,
        imagen: "IMAGENES/dispensador agua.webp"
    },
    {
        id: "171",
        nombre: "Escurridor de platos de acero",
        precio: 449,
        imagen: "IMAGENES/escurridor acero.jpg"
    },
    {
        id: "172",
        nombre: "Bote de basura con pedal",
        precio: 499,
        imagen: "IMAGENES/bote basura pedal.jpg"
    },
    {
        id: "173",
        nombre: "Set de organizadores para cocina",
        precio: 299,
        imagen: "IMAGENES/organizadores cocina.webp"
    },
    {
        id: "174",
        nombre: "Carrito organizador multiusos",
        precio: 699,
        imagen: "IMAGENES/carrito organizador.avif"
    },
    {
        id: "175",
        nombre: "Juego de utensilios de cocina",
        precio: 349,
        imagen: "IMAGENES/utencilios cocina.avif"
    }
];

// ======================================
// DESCUENTOS
// ======================================

const descuentos = {
    "151": 20,
    "153": 10,
    "155": 15,
    "157": 18,
    "161": 12,
    "164": 25,
    "166": 15,
    "169": 10,
    "172": 20,
    "174": 12
};

const CATEGORIA = "Hogar y cocina";

function obtenerDescuento(producto) {
    return descuentos[producto.id] || 0;
}

function obtenerPrecioFinal(producto) {
    const descuento = obtenerDescuento(producto);

    return Number(
        (producto.precio * (1 - descuento / 100)).toFixed(2)
    );
}

function formatoPrecio(precio) {
    return "$" + Number(precio).toLocaleString("es-MX", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " MXN";
}

// ======================================
// OBTENER FAVORITOS
// ======================================

function obtenerFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
}

// ======================================
// COMPROBAR SI ES FAVORITO
// ======================================

function productoEsFavorito(id) {
    const favoritos = obtenerFavoritos();

    return favoritos.some(function(producto) {
        return producto.id === id;
    });
}

// ======================================
// MOSTRAR PRODUCTOS
// ======================================

const contenedorProductos = document.getElementById("productos");
const cantidadProductos = document.getElementById("cantidadProductos");

if (cantidadProductos) {
    cantidadProductos.textContent = productos.length + " productos disponibles";
}

productos.forEach(function(producto) {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("producto");

    const descuento = obtenerDescuento(producto);
    const precioFinal = obtenerPrecioFinal(producto);
    const esFavorito = productoEsFavorito(producto.id);

    tarjeta.style.position = "relative";

    tarjeta.innerHTML = `
        ${descuento > 0 ? `
            <span style="
                position: absolute;
                top: 13px;
                left: 13px;
                z-index: 2;
                background: #E63946;
                color: white;
                padding: 7px 11px;
                border-radius: 6px;
                font-size: 13px;
                font-weight: bold;
            ">-${descuento}%</span>
        ` : ""}

        <img src="${producto.imagen}" alt="${producto.nombre}">

        <div class="informacion-producto">

            <span class="categoria-producto">
                ${CATEGORIA.toUpperCase()}
            </span>

            <h3>${producto.nombre}</h3>

            <div class="fila-precio-favorito">

                <div>
                    ${descuento > 0 ? `
                        <span style="
                            display: block;
                            color: #888;
                            text-decoration: line-through;
                            font-size: 13px;
                            margin-bottom: 3px;
                        ">
                            ${formatoPrecio(producto.precio)}
                        </span>

                        <p class="precio" style="
                            color: #E63946;
                            font-weight: bold;
                            margin: 0;
                        ">
                            ${formatoPrecio(precioFinal)}
                        </p>
                    ` : `
                        <p class="precio">
                            ${formatoPrecio(producto.precio)}
                        </p>
                    `}
                </div>

                <button
                    type="button"
                    class="boton-favorito ${esFavorito ? "activo" : ""}"
                    data-id="${producto.id}"
                    aria-label="${esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}"
                    onclick="alternarFavorito('${producto.id}')">
                    ${esFavorito ? "♥" : "♡"}
                </button>

            </div>

            <button
                class="boton-carrito"
                onclick="agregarCarrito('${producto.id}')">
                🛒 Agregar al carrito
            </button>

        </div>
    `;

    contenedorProductos.appendChild(tarjeta);
});

// ======================================
// ACTUALIZAR BOTONES DE FAVORITOS
// ======================================

function actualizarBotonesFavoritos() {
    const botones = document.querySelectorAll(".boton-favorito");

    botones.forEach(function(boton) {
        const id = boton.getAttribute("data-id");
        const favorito = productoEsFavorito(id);

        boton.classList.toggle("activo", favorito);
        boton.innerHTML = favorito ? "♥" : "♡";

        boton.setAttribute(
            "aria-label",
            favorito ? "Quitar de favoritos" : "Agregar a favoritos"
        );
    });
}

// ======================================
// ALTERNAR FAVORITOS
// ======================================

function alternarFavorito(id) {
    let favoritos = obtenerFavoritos();

    const producto = productos.find(function(producto) {
        return producto.id === id;
    });

    if (!producto) return;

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
            descuento: obtenerDescuento(producto),
            imagen: producto.imagen,
            categoria: CATEGORIA
        });

        localStorage.setItem("favoritos", JSON.stringify(favoritos));

        actualizarBotonesFavoritos();

        mostrarNotificacion(producto.nombre, "agregado");
    }
}

// ======================================
// AGREGAR PRODUCTOS AL CARRITO
// ======================================

function agregarCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const productoSeleccionado = productos.find(function(producto) {
        return producto.id === id;
    });

    if (!productoSeleccionado) return;

    const descuento = obtenerDescuento(productoSeleccionado);
    const precioFinal = obtenerPrecioFinal(productoSeleccionado);

    const productoExistente = carrito.find(function(producto) {
        return producto.id === id;
    });

    if (productoExistente) {
        productoExistente.cantidad++;
        productoExistente.precio = precioFinal;
        productoExistente.precioOriginal = productoSeleccionado.precio;
        productoExistente.descuento = descuento;

    } else {
        carrito.push({
            id: productoSeleccionado.id,
            nombre: productoSeleccionado.nombre,
            precio: precioFinal,
            precioOriginal: productoSeleccionado.precio,
            descuento: descuento,
            imagen: productoSeleccionado.imagen,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarNotificacion(productoSeleccionado.nombre, "carrito");
}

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
    if (!notificacion) return;

    notificacion.classList.remove("eliminado");

    if (tipo === "eliminado") {
        if (iconoNotificacion) iconoNotificacion.textContent = "✕";
        if (tituloNotificacion) {
            tituloNotificacion.textContent = "¡Eliminado de favoritos!";
        }

        notificacion.classList.add("eliminado");

    } else if (tipo === "agregado") {
        if (iconoNotificacion) iconoNotificacion.textContent = "✓";
        if (tituloNotificacion) {
            tituloNotificacion.textContent = "¡Agregado a favoritos!";
        }

    } else {
        if (iconoNotificacion) iconoNotificacion.textContent = "✓";
        if (tituloNotificacion) {
            tituloNotificacion.textContent = "¡Agregado al carrito!";
        }
    }

    if (textoNotificacion) {
        textoNotificacion.textContent = nombre;
    }

    notificacion.classList.add("mostrar");

    clearTimeout(temporizadorNotificacion);

    temporizadorNotificacion = setTimeout(function() {
        notificacion.classList.remove("mostrar");
    }, 3000);
}

// ======================================
// CERRAR NOTIFICACIÓN
// ======================================

if (cerrarNotificacion) {
    cerrarNotificacion.addEventListener("click", function() {
        if (notificacion) {
            notificacion.classList.remove("mostrar");
        }

        clearTimeout(temporizadorNotificacion);
    });
}

// ======================================
// CARRUSEL
// ======================================

const diapositivas = document.querySelectorAll(".diapositiva");
const puntos = document.querySelectorAll(".punto");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

let indiceActual = 0;

function mostrarDiapositiva(indice) {
    if (!diapositivas.length || !puntos.length) return;

    diapositivas.forEach(function(diapositiva) {
        diapositiva.classList.remove("activa");
    });

    puntos.forEach(function(punto) {
        punto.classList.remove("activo");
    });

    if (diapositivas[indice] && puntos[indice]) {
        diapositivas[indice].classList.add("activa");
        puntos[indice].classList.add("activo");
    }
}

function siguienteDiapositiva() {
    if (!diapositivas.length) return;

    indiceActual++;

    if (indiceActual >= diapositivas.length) {
        indiceActual = 0;
    }

    mostrarDiapositiva(indiceActual);
}

function anteriorDiapositiva() {
    if (!diapositivas.length) return;

    indiceActual--;

    if (indiceActual < 0) {
        indiceActual = diapositivas.length - 1;
    }

    mostrarDiapositiva(indiceActual);
}

if (botonSiguiente) {
    botonSiguiente.addEventListener("click", siguienteDiapositiva);
}

if (botonAnterior) {
    botonAnterior.addEventListener("click", anteriorDiapositiva);
}

puntos.forEach(function(punto, indice) {
    punto.addEventListener("click", function() {
        indiceActual = indice;
        mostrarDiapositiva(indiceActual);
    });
});

if (diapositivas.length > 1) {
    setInterval(siguienteDiapositiva, 5000);
}
