// Acceso exclusivo de administración MAXORA
if (localStorage.getItem("tipoUsuarioActivo") !== "admin" || localStorage.getItem("usuarioActivo") !== "admin@gmail.com") {
    alert("Acceso restringido. Inicia sesión como administrador.");
    window.location.replace("Login_maxora.html");
}

/* ======================================
   PROMOCIONES MAXORA
   Productos con descuento de la base de datos
====================================== */

// Productos con descuento, tomados de la base de datos (api_maxora.js)
const promociones = MaxoraAPI.productosSync({ conDescuento: true });

/* FUNCIONES COMPARTIDAS CON HOME */

window.obtenerPromocion = function(id) {
    return promociones.find(function(producto) {
        return producto.id === String(id);
    }) || null;
};

window.obtenerPrecioPromocional = function(producto) {
    const promocion = window.obtenerPromocion(producto.id);
    if (!promocion) return producto.precio;

    return Number(
        (promocion.precio * (1 - promocion.descuento / 100)).toFixed(2)
    );
};

window.tienePromocion = function(id) {
    return window.obtenerPromocion(id) !== null;
};

/* ELEMENTOS */

const contenedorPromociones = document.getElementById("contenedorPromociones");
const cantidadPromociones = document.getElementById("cantidadPromociones");
const filtroCategoria = document.getElementById("filtroCategoria");
const notificacion = document.getElementById("notificacion");
const textoNotificacion = document.getElementById("textoNotificacion");
const cerrarNotificacion = document.getElementById("cerrarNotificacion");

let temporizadorNotificacion;

function formatoPrecio(precio) {
    return Number(precio).toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });
}

function obtenerFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
}

function guardarFavoritos(favoritos) {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

/* MOSTRAR PROMOCIONES */

function mostrarPromociones() {
    if (!contenedorPromociones) return;

    const categoriaSeleccionada = filtroCategoria
        ? filtroCategoria.value
        : "todas";

    const productosFiltrados = promociones.filter(function(producto) {
        return categoriaSeleccionada === "todas" ||
            producto.categoria === categoriaSeleccionada;
    });

    if (cantidadPromociones) {
        cantidadPromociones.textContent =
            productosFiltrados.length + " promociones";
    }

    if (productosFiltrados.length === 0) {
        contenedorPromociones.innerHTML = `
            <div class="sin-promociones">
                <h3>No hay promociones disponibles</h3>
                <p>Por el momento no tenemos ofertas en esta categoría.</p>
            </div>
        `;
        return;
    }

    const favoritos = obtenerFavoritos();

    contenedorPromociones.innerHTML = productosFiltrados.map(function(producto) {
        const precioFinal = window.obtenerPrecioPromocional(producto);
        const estaEnFavoritos = favoritos.some(function(favorito) {
            return String(favorito.id) === producto.id;
        });

        return `
            <article class="producto">
                <span class="etiqueta-descuento">-${producto.descuento}%</span>

                <div class="imagen-producto">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                </div>

                <div class="informacion-producto">
                    <span class="categoria-producto">${producto.categoria}</span>
                    <h3>${producto.nombre}</h3>

                    <div class="fila-precio-favorito">
                        <div class="precios-producto">
                            <p class="precio-anterior">${formatoPrecio(producto.precio)}</p>
                            <p class="precio-actual">${formatoPrecio(precioFinal)}</p>
                        </div>

                        <button
                            type="button"
                            class="boton-favorito ${estaEnFavoritos ? "activo" : ""}"
                            data-accion="favorito"
                            data-id="${producto.id}"
                            title="${estaEnFavoritos ? "Quitar de favoritos" : "Agregar a favoritos"}"
                            aria-label="${estaEnFavoritos ? "Quitar de favoritos" : "Agregar a favoritos"}">
                            ${estaEnFavoritos ? "♥" : "♡"}
                        </button>
                    </div>

                    <button
                        type="button"
                        class="agregar-carrito"
                        data-accion="carrito"
                        data-id="${producto.id}">
                        🛒 Agregar al carrito
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

/* NOTIFICACIONES */

function mostrarNotificacion(mensaje) {
    if (!notificacion || !textoNotificacion) return;

    textoNotificacion.textContent = mensaje;
    notificacion.classList.add("mostrar");

    clearTimeout(temporizadorNotificacion);
    temporizadorNotificacion = setTimeout(function() {
        notificacion.classList.remove("mostrar");
    }, 3000);
}

if (cerrarNotificacion) {
    cerrarNotificacion.addEventListener("click", function() {
        notificacion.classList.remove("mostrar");
        clearTimeout(temporizadorNotificacion);
    });
}

/* CLICS: FAVORITOS Y CARRITO */

if (contenedorPromociones) {
    contenedorPromociones.addEventListener("click", function(event) {
        const botonFavorito = event.target.closest('[data-accion="favorito"]');
        const botonCarrito = event.target.closest('[data-accion="carrito"]');

        if (botonFavorito) {
            const id = botonFavorito.dataset.id;
            const producto = promociones.find(function(item) {
                return item.id === id;
            });
            if (!producto) return;

            let favoritos = obtenerFavoritos();
            const indice = favoritos.findIndex(function(item) {
                return String(item.id) === id;
            });

            if (indice === -1) {
                favoritos.push({
                    id: producto.id,
                    nombre: producto.nombre,
                    precio: window.obtenerPrecioPromocional(producto),
                    precioOriginal: producto.precio,
                    descuento: producto.descuento,
                    imagen: producto.imagen,
                    categoria: producto.categoria
                });
                mostrarNotificacion("Agregado a favoritos: " + producto.nombre);
            } else {
                favoritos.splice(indice, 1);
                mostrarNotificacion("Eliminado de favoritos: " + producto.nombre);
            }

            guardarFavoritos(favoritos);
            mostrarPromociones();
            return;
        }

        if (botonCarrito) {
            const id = botonCarrito.dataset.id;
            const producto = promociones.find(function(item) {
                return item.id === id;
            });
            if (!producto) return;

            const precioFinal = window.obtenerPrecioPromocional(producto);
            let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

            const existente = carrito.find(function(item) {
                return String(item.id) === id;
            });

            if (existente) {
                existente.cantidad = (Number(existente.cantidad) || 0) + 1;
                existente.precio = precioFinal;
                existente.precioOriginal = producto.precio;
                existente.descuento = producto.descuento;
                existente.imagen = producto.imagen;
                existente.nombre = producto.nombre;
            } else {
                carrito.push({
                    id: producto.id,
                    nombre: producto.nombre,
                    precio: precioFinal,
                    precioOriginal: producto.precio,
                    descuento: producto.descuento,
                    imagen: producto.imagen,
                    cantidad: 1
                });
            }

            localStorage.setItem("carrito", JSON.stringify(carrito));
            mostrarNotificacion("Agregado al carrito: " + producto.nombre);
        }
    });
}

if (filtroCategoria) {
    filtroCategoria.addEventListener("change", mostrarPromociones);
}

/* INICIO */

mostrarPromociones();