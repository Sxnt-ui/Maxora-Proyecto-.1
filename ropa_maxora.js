
const productos = [
    { id: "126", nombre: "Playera básica para hombre", precio: 249, imagen: "IMAGENES/playera basica hombre.avif" },
    { id: "127", nombre: "Playera estampada para mujer", precio: 299, imagen: "IMAGENES/playera mujer estampada.avif" },
    { id: "128", nombre: "Camisa casual para hombre", precio: 499, imagen: "IMAGENES/camisa casual hombre.webp" },
    { id: "129", nombre: "Blusa elegante para mujer", precio: 399, imagen: "IMAGENES/blusa elegante mujer.webp" },
    { id: "130", nombre: "Pantalón de mezclilla para hombre", precio: 699, imagen: "IMAGENES/jeans hombre.avif" },
    { id: "131", nombre: "Jeans skinny para mujer", precio: 649, imagen: "IMAGENES/jeans mujer.avif" },
    { id: "132", nombre: "Sudadera con capucha unisex", precio: 599, imagen: "IMAGENES/sudadera capucha.webp" },
    { id: "133", nombre: "Chamarra de mezclilla para hombre", precio: 899, imagen: "IMAGENES/chamarra mezclilla hombre.jpg" },
    { id: "134", nombre: "Chamarra acolchada para mujer", precio: 1099, imagen: "IMAGENES/chamarra mujer.jpg" },
    { id: "135", nombre: "Vestido casual para mujer", precio: 699, imagen: "IMAGENES/vestido casual.webp" },
    { id: "136", nombre: "Vestido elegante de noche", precio: 1199, imagen: "IMAGENES/vestido elegante.webp" },
    { id: "137", nombre: "Short deportivo para hombre", precio: 349, imagen: "IMAGENES/short deportivo hombre.webp" },
    { id: "138", nombre: "Leggings deportivos para mujer", precio: 399, imagen: "IMAGENES/leggins mujer.webp" },
    { id: "139", nombre: "Playera deportiva hombre - Gymshark", precio: 799, imagen: "IMAGENES/gymshark man.webp" },
    { id: "140", nombre: "Conjunto deportivo para mujer - Gymshark", precio: 749, imagen: "IMAGENES/conjunto deportivo mujer.webp" },
    { id: "141", nombre: "Pijama de algodón para hombre", precio: 499, imagen: "IMAGENES/pijama hombre.webp" },
    { id: "142", nombre: "Pijama de algodón para mujer", precio: 499, imagen: "IMAGENES/pijama mujer.webp" },
    { id: "143", nombre: "Ropa interior para hombre", precio: 299, imagen: "IMAGENES/ropa interior hombre.webp" },
    { id: "144", nombre: "Paquete de ropa interior para mujer", precio: 349, imagen: "IMAGENES/ropa interior mujer.webp" },
    { id: "145", nombre: "Chaleco casual para hombre", precio: 599, imagen: "IMAGENES/chaleco hombre.webp" },
    { id: "146", nombre: "Falda casual para mujer", precio: 449, imagen: "IMAGENES/falda mujer.webp" },
    { id: "147", nombre: "Suéter tejido para mujer", precio: 649, imagen: "IMAGENES/sueter mujer.webp" },
    { id: "148", nombre: "Abrigo largo para mujer", precio: 1399, imagen: "IMAGENES/abrigo mujer.webp" },
    { id: "149", nombre: "Pantalón cargo para hombre", precio: 749, imagen: "IMAGENES/pantalon cargo hombre.webp" },
    { id: "150", nombre: "Overol de mezclilla para mujer", precio: 899, imagen: "IMAGENES/overol mujer.webp" }
];

const descuentos = {
    "126": 10,
    "128": 15,
    "131": 20,
    "133": 12,
    "136": 25,
    "139": 18,
    "142": 10,
    "145": 15,
    "148": 20,
    "150": 12
};

const CATEGORIA = "Ropa";

function obtenerDescuento(producto) {
    return descuentos[producto.id] || 0;
}

function obtenerPrecioFinal(producto) {
    const descuento = obtenerDescuento(producto);
    return Number((producto.precio * (1 - descuento / 100)).toFixed(2));
}

function formatoPrecio(precio) {
    return "$" + Number(precio).toLocaleString("es-MX", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " MXN";
}

function obtenerFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
}

function productoEsFavorito(id) {
    return obtenerFavoritos().some(function(producto) {
        return producto.id === id;
    });
}

// ======================================
// MOSTRAR PRODUCTOS
// ======================================

const contenedorProductos = document.getElementById("productos");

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

            <span class="categoria-producto">${CATEGORIA.toUpperCase()}</span>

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
                        ">${formatoPrecio(producto.precio)}</span>

                        <p class="precio" style="
                            color: #E63946;
                            font-weight: bold;
                            margin: 0;
                        ">${formatoPrecio(precioFinal)}</p>
                    ` : `
                        <p class="precio">${formatoPrecio(producto.precio)}</p>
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

            <button class="boton-carrito" onclick="agregarCarrito('${producto.id}')">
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
    document.querySelectorAll(".boton-favorito").forEach(function(boton) {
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

    const producto = productos.find(function(p) {
        return p.id === id;
    });

    if (!producto) return;

    const indice = favoritos.findIndex(function(p) {
        return p.id === id;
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

    const producto = productos.find(function(p) {
        return p.id === id;
    });

    if (!producto) return;

    const descuento = obtenerDescuento(producto);
    const precioFinal = obtenerPrecioFinal(producto);

    const existente = carrito.find(function(p) {
        return p.id === id;
    });

    if (existente) {
        existente.cantidad++;
        existente.precio = precioFinal;
        existente.precioOriginal = producto.precio;
        existente.descuento = descuento;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: precioFinal,
            precioOriginal: producto.precio,
            descuento: descuento,
            imagen: producto.imagen,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarNotificacion(producto.nombre, "carrito");
}

// ======================================
// NOTIFICACIONES
// ======================================

const notificacion = document.getElementById("notificacion");
const iconoNotificacion = document.getElementById("iconoNotificacion");
const tituloNotificacion = document.getElementById("tituloNotificacion");
const textoNotificacion = document.getElementById("textoNotificacion");
const cerrarNotificacion = document.getElementById("cerrarNotificacion");

let temporizadorNotificacion;

function mostrarNotificacion(nombre, tipo) {
    if (!notificacion) return;

    notificacion.classList.remove("eliminado");

    if (tipo === "eliminado") {
        if (iconoNotificacion) iconoNotificacion.textContent = "✕";
        if (tituloNotificacion) tituloNotificacion.textContent = "¡Eliminado de favoritos!";
        notificacion.classList.add("eliminado");
    } else if (tipo === "agregado") {
        if (iconoNotificacion) iconoNotificacion.textContent = "✓";
        if (tituloNotificacion) tituloNotificacion.textContent = "¡Agregado a favoritos!";
    } else {
        if (iconoNotificacion) iconoNotificacion.textContent = "✓";
        if (tituloNotificacion) tituloNotificacion.textContent = "¡Agregado al carrito!";
    }

    if (textoNotificacion) textoNotificacion.textContent = nombre;

    notificacion.classList.add("mostrar");
    clearTimeout(temporizadorNotificacion);

    temporizadorNotificacion = setTimeout(function() {
        notificacion.classList.remove("mostrar");
    }, 3000);
}

if (cerrarNotificacion) {
    cerrarNotificacion.addEventListener("click", function() {
        if (notificacion) notificacion.classList.remove("mostrar");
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

    diapositivas.forEach(function(d) {
        d.classList.remove("activa");
    });

    puntos.forEach(function(p) {
        p.classList.remove("activo");
    });

    if (diapositivas[indice] && puntos[indice]) {
        diapositivas[indice].classList.add("activa");
        puntos[indice].classList.add("activo");
    }
}

function siguienteDiapositiva() {
    if (!diapositivas.length) return;
    indiceActual = (indiceActual + 1) % diapositivas.length;
    mostrarDiapositiva(indiceActual);
}

function anteriorDiapositiva() {
    if (!diapositivas.length) return;
    indiceActual = (indiceActual - 1 + diapositivas.length) % diapositivas.length;
    mostrarDiapositiva(indiceActual);
}

if (botonSiguiente) botonSiguiente.addEventListener("click", siguienteDiapositiva);
if (botonAnterior) botonAnterior.addEventListener("click", anteriorDiapositiva);

puntos.forEach(function(punto, indice) {
    punto.addEventListener("click", function() {
        indiceActual = indice;
        mostrarDiapositiva(indiceActual);
    });
});

if (diapositivas.length > 1) {
    setInterval(siguienteDiapositiva, 5000);
}
