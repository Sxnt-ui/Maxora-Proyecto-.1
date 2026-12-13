
const productos = [

    {
        id: "2",
        nombre: "Samsung Refrigerador 14 pies",
        precio: 11499,
        imagen: "IMAGENES/Refrigerador 14 pies.avif",
        descuento: 15
    },
    {
        id: "29",
        nombre: "Lavadora automática Samsung 20 kg",
        precio: 8999,
        imagen: "IMAGENES/lavadora samsung 20kg.jpg",
        descuento: 10
    },
    {
        id: "30",
        nombre: "Secadora de ropa Whirlpool 22 kg",
        precio: 10999,
        imagen: "IMAGENES/secadora whirlpool.webp"
    },
    {
        id: "31",
        nombre: "Estufa Mabe de 6 quemadores",
        precio: 7499,
        imagen: "IMAGENES/estufa mabe.jpg",
        descuento: 18
    },
    {
        id: "32",
        nombre: "Horno de microondas Panasonic 1.2 pies",
        precio: 2499,
        imagen: "IMAGENES/microondas panasonic.jpg",
        descuento: 12
    },
    {
        id: "33",
        nombre: "Licuadora Oster de 3 velocidades",
        precio: 1199,
        imagen: "IMAGENES/licuadora oster.webp"
    },
    {
        id: "34",
        nombre: "Freidora de aire Ninja 5.2 litros",
        precio: 2899,
        imagen: "IMAGENES/freidora ninja.webp",
        descuento: 20
    },
    {
        id: "35",
        nombre: "Cafetera Nespresso Essenza Mini",
        precio: 2299,
        imagen: "IMAGENES/cafetera nespresso.webp"
    },
    {
        id: "36",
        nombre: "Aspiradora inalámbrica Dyson V8",
        precio: 6999,
        imagen: "IMAGENES/aspiradora dyson.avif",
        descuento: 15
    },
    {
        id: "37",
        nombre: "Ventilador de torre Honeywell",
        precio: 1799,
        imagen: "IMAGENES/ventilador honeywell.jpg"
    },
    {
        id: "38",
        nombre: "Aire acondicionado LG 1 tonelada",
        precio: 8999,
        imagen: "IMAGENES/aire acondicionado lg.webp",
        descuento: 10
    },
    {
        id: "39",
        nombre: "Congelador horizontal Mabe 7 pies",
        precio: 6999,
        imagen: "IMAGENES/congelador mabe.webp"
    },
    {
        id: "40",
        nombre: "Lavavajillas Whirlpool 14 servicios",
        precio: 11999,
        imagen: "IMAGENES/lavavjillas whirlpool.avif"
    },
    {
        id: "41",
        nombre: "Batidora KitchenAid Artisan",
        precio: 6499,
        imagen: "IMAGENES/batidora kitchenaid.webp",
        descuento: 25
    },
    {
        id: "42",
        nombre: "Tostador de pan Hamilton Beach",
        precio: 899,
        imagen: "IMAGENES/tostador hamilton beach.jpg"
    },
    {
        id: "43",
        nombre: "Plancha de vapor Philips",
        precio: 1299,
        imagen: "IMAGENES/plancha philips.jpg"
    },
    {
        id: "44",
        nombre: "Arrocera eléctrica Black+Decker",
        precio: 999,
        imagen: "IMAGENES/arrocera black decker.jpg"
    },
    {
        id: "45",
        nombre: "Parrilla eléctrica de inducción Teka",
        precio: 3299,
        imagen: "IMAGENES/parrilla teka.webp",
        descuento: 12
    },
    {
        id: "46",
        nombre: "Olla de presión eléctrica Instant Pot",
        precio: 2499,
        imagen: "IMAGENES/instant pot.jpg"
    },
    {
        id: "47",
        nombre: "Purificador de agua Whirlpool",
        precio: 2199,
        imagen: "IMAGENES/purificador whirlpool.webp"
    },
    {
        id: "48",
        nombre: "Calentador de agua eléctrico Bosch",
        precio: 3999,
        imagen: "IMAGENES/calentador bosch.webp"
    },
    {
        id: "49",
        nombre: "Máquina de hielo portátil",
        precio: 2799,
        imagen: "IMAGENES/maquina de hielo.webp",
        descuento: 18
    },
    {
        id: "50",
        nombre: "Deshumidificador Hisense",
        precio: 3499,
        imagen: "IMAGENES/deshumificador hisense.webp"
    },
    {
        id: "51",
        nombre: "Horno eléctrico Hamilton Beach",
        precio: 1899,
        imagen: "IMAGENES/horno electrico hamilton.webp"
    },
    {
        id: "52",
        nombre: "Exprimidor eléctrico de cítricos Oster",
        precio: 799,
        imagen: "IMAGENES/exprimidor oster.webp"
    }

];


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
