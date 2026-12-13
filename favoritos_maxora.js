// ======================================
// RECUPERAR FAVORITOS
// ======================================

let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];


// ======================================
// ELEMENTOS DE LA PÁGINA
// ======================================

const contenedorFavoritos = document.getElementById("contenedorFavoritos");

const cantidadFavoritos = document.getElementById("cantidadFavoritos");

const favoritosVacios = document.getElementById("favoritosVacios");


// ======================================
// NOTIFICACIONES
// ======================================

const notificacion = document.getElementById("notificacion");

const tituloNotificacion = document.getElementById("tituloNotificacion");

const textoNotificacion = document.getElementById("textoNotificacion");

const cerrarNotificacion = document.getElementById("cerrarNotificacion");

let temporizadorNotificacion;


function mostrarNotificacion(titulo, texto) {

    tituloNotificacion.textContent = titulo;

    textoNotificacion.textContent = texto;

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
// FORMATO DE PRECIOS
// ======================================

function formatoPrecio(precio) {

    return "$" + precio.toLocaleString("es-MX") + " MXN";

}


// ======================================
// GUARDAR FAVORITOS
// ======================================

function guardarFavoritos() {

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

}


// ======================================
// MOSTRAR FAVORITOS
// ======================================

function mostrarFavoritos() {

    contenedorFavoritos.innerHTML = "";

    cantidadFavoritos.textContent =
        favoritos.length + (favoritos.length === 1 ? " producto" : " productos");


    // MOSTRAR MENSAJE SI NO HAY FAVORITOS

    if (favoritos.length === 0) {

        favoritosVacios.style.display = "block";

        contenedorFavoritos.style.display = "none";

        return;

    }


    favoritosVacios.style.display = "none";

    contenedorFavoritos.style.display = "grid";


    // RECORRER LOS FAVORITOS

    favoritos.forEach(function(producto) {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("producto");

        tarjeta.innerHTML = `

            <button
                type="button"
                class="boton-favorito"
                data-accion="quitar"
                data-id="${producto.id}"
                title="Quitar de favoritos">

                ♥
            </button>

            <div class="imagen-producto">

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}">

            </div>

            <div class="informacion-producto">

                <span class="categoria-producto">
                    ${producto.categoria || "MAXORA"}
                </span>

                <h3>${producto.nombre}</h3>

                <p class="precio">
                    ${formatoPrecio(producto.precio)}
                </p>

                <button
                    type="button"
                    class="agregar-carrito"
                    data-accion="agregar-carrito"
                    data-id="${producto.id}">

                    Agregar al carrito

                </button>

            </div>

        `;

        contenedorFavoritos.appendChild(tarjeta);

    });

}


// ======================================
// QUITAR PRODUCTOS DE FAVORITOS
// ======================================

contenedorFavoritos.addEventListener("click", function(event) {

    const boton = event.target.closest("button[data-accion]");

    if (!boton) {
        return;
    }

    const id = boton.dataset.id;

    const accion = boton.dataset.accion;


    // QUITAR DE FAVORITOS

    if (accion === "quitar") {

        const producto = favoritos.find(function(item) {

            return item.id === id;

        });

        favoritos = favoritos.filter(function(item) {

            return item.id !== id;

        });

        guardarFavoritos();

        mostrarFavoritos();

        if (producto) {

            mostrarNotificacion(
                "Producto eliminado",
                producto.nombre + " se quitó de tus favoritos."
            );

        }

    }


    // ======================================
    // AGREGAR AL CARRITO
    // ======================================

    if (accion === "agregar-carrito") {

        const producto = favoritos.find(function(item) {

            return item.id === id;

        });

        if (!producto) {
            return;
        }


        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


        const productoExistente = carrito.find(function(item) {

            return item.id === id;

        });


        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            carrito.push({

                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                imagen: producto.imagen,
                cantidad: 1

            });

        }


        localStorage.setItem("carrito", JSON.stringify(carrito));


        mostrarNotificacion(
            "¡Agregado al carrito!",
            producto.nombre
        );

    }

});


// ======================================
// MOSTRAR FAVORITOS AL ABRIR LA PÁGINA
// ======================================

mostrarFavoritos();