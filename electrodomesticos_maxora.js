
// Productos de la base de datos (api_maxora.js).
// En la página de administración solo se dibujan los del catálogo;
// los creados por el administrador se muestran en su propia sección.
const productos = MaxoraAPI.productosSync({
    categoria: "Electrodomésticos",
    soloCatalogo: MaxoraAPI.esPaginaAdmin()
});


// CALCULAR PRECIO CON DESCUENTO

function obtenerPrecioFinal(producto) {

    if (producto.descuento) {
        return Number(
            (producto.precio * (1 - producto.descuento / 100)).toFixed(2)
        );
    }

    return producto.precio;
}


// MOSTRAR PRODUCTOS

const contenedorProductos = document.getElementById("contenedorProductos");
const cantidadProductos = document.getElementById("cantidadProductos");

cantidadProductos.textContent = productos.length + " productos disponibles";

productos.forEach(function(producto) {

    const precioFinal = obtenerPrecioFinal(producto);

    const precioHTML = producto.descuento
        ? `
            <div style="display:flex; flex-direction:column; gap:4px; margin-bottom:15px;">
                <span style="font-size:13px; color:#6B7280; text-decoration:line-through;">
                    $${producto.precio.toLocaleString("es-MX")} MXN
                </span>
                <span class="precio" style="color:#E63946; margin:0;">
                    $${precioFinal.toLocaleString("es-MX", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })} MXN
                </span>
            </div>
        `
        : `
            <p class="precio">
                $${producto.precio.toLocaleString("es-MX")} MXN
            </p>
        `;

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

                <span class="categoria-producto">
                    Electrodomésticos
                </span>

                <h3>${producto.nombre}</h3>

                ${precioHTML}

                <div style="
                    display:flex;
                    gap:8px;
                    align-items:center;
                    margin-top:auto;
                ">

                    <button
                        class="agregar-carrito"
                        data-id="${producto.id}"
                        data-nombre="${producto.nombre}"
                        data-precio="${precioFinal}"
                        data-precio-original="${producto.precio}"
                        data-descuento="${producto.descuento || 0}"
                        data-imagen="${producto.imagen}"
                        style="flex:1;">

                        🛒 Agregar al carrito

                    </button>

                    <button
                        class="boton-favorito"
                        data-id="${producto.id}"
                        title="Agregar a favoritos"
                        style="
                            width:42px;
                            height:42px;
                            flex-shrink:0;
                            border:1px solid #E5E7EB;
                            border-radius:6px;
                            background:white;
                            color:#E63946;
                            font-size:21px;
                            cursor:pointer;
                        ">

                        ♡

                    </button>

                </div>

            </div>

        </article>
    `;

});


// CARRUSEL DE IMÁGENES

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


// NOTIFICACIONES

const notificacion = document.getElementById("notificacion");
const textoNotificacion = document.getElementById("textoNotificacion");
const cerrarNotificacion = document.getElementById("cerrarNotificacion");

let temporizadorNotificacion;

function mostrarNotificacion(nombre) {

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


// AGREGAR PRODUCTOS AL CARRITO Y FAVORITOS

contenedorProductos.addEventListener("click", function(event) {

    const botonCarrito = event.target.closest(".agregar-carrito");
    const botonFavorito = event.target.closest(".boton-favorito");


    // AGREGAR AL CARRITO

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

        mostrarNotificacion(nombre + " se agregó al carrito.");

    }


    // AGREGAR A FAVORITOS

    if (botonFavorito) {

        const id = botonFavorito.getAttribute("data-id");

        const producto = productos.find(function(item) {
            return item.id === id;
        });

        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

        const productoExistente = favoritos.find(function(item) {
            return item.id === id;
        });

        if (productoExistente) {

            favoritos = favoritos.filter(function(item) {
                return item.id !== id;
            });

            botonFavorito.textContent = "♡";
            botonFavorito.style.background = "white";
            botonFavorito.style.color = "#E63946";

            mostrarNotificacion("Producto eliminado de favoritos.");

        } else {

            favoritos.push({
                id: producto.id,
                nombre: producto.nombre,
                precio: obtenerPrecioFinal(producto),
                precioOriginal: producto.precio,
                descuento: producto.descuento || 0,
                imagen: producto.imagen,
                categoria: "Electrodomésticos"
            });

            botonFavorito.textContent = "♥";
            botonFavorito.style.background = "#FEE2E2";
            botonFavorito.style.color = "#E63946";

            mostrarNotificacion("Producto agregado a favoritos.");

        }

        localStorage.setItem("favoritos", JSON.stringify(favoritos));

    }

});


// ACTUALIZAR CORAZONES SI YA ESTÁN EN FAVORITOS

const favoritosGuardados = JSON.parse(localStorage.getItem("favoritos")) || [];

document.querySelectorAll(".boton-favorito").forEach(function(boton) {

    const id = boton.getAttribute("data-id");

    const estaGuardado = favoritosGuardados.some(function(producto) {
        return producto.id === id;
    });

    if (estaGuardado) {

        boton.textContent = "♥";
        boton.style.background = "#FEE2E2";
        boton.style.color = "#E63946";

    }

});
