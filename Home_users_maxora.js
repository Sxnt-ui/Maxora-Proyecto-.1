// ======================================
// BANNER PROMOCIONAL
// ======================================

const imagenes = [
    "IMAGENES/banner para tu hogar.jpg",
    "IMAGENES/banner tecnologia.jpg",
    "IMAGENES/banner motocicleta.jpg"
];

const titulos = [
    "Renueva tu hogar con MAXORA",
    "La tecnología que necesitas",
    "Encuentra las mejores opciones en motocicletas"
];

const descripciones = [
    "Electrodomésticos, muebles, tecnología y mucho más.",
    "Descubre nuestros productos tecnológicos y novedades.",
    "Aprovecha nuestras promociones y ofertas especiales."
];

const banner = document.querySelector(".banner");
const tituloBanner = document.getElementById("tituloBanner");
const textoBanner = document.getElementById("textoBanner");
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");
const puntos = document.querySelectorAll(".punto");

let posicion = 0;

function cambiarBanner() {

    if (!banner || !tituloBanner || !textoBanner) return;

    banner.style.backgroundImage = "url('" + imagenes[posicion] + "')";

    tituloBanner.textContent = titulos[posicion];
    textoBanner.textContent = descripciones[posicion];

    puntos.forEach(function(punto) {
        punto.classList.remove("activo");
    });

    if (puntos[posicion]) {
        puntos[posicion].classList.add("activo");
    }

}

function avanzar() {

    posicion++;

    if (posicion >= imagenes.length) {
        posicion = 0;
    }

    cambiarBanner();

}

function retroceder() {

    posicion--;

    if (posicion < 0) {
        posicion = imagenes.length - 1;
    }

    cambiarBanner();

}

if (siguiente) {
    siguiente.addEventListener("click", avanzar);
}

if (anterior) {
    anterior.addEventListener("click", retroceder);
}

puntos.forEach(function(punto) {

    punto.addEventListener("click", function() {

        posicion = Number(punto.dataset.indice);

        cambiarBanner();

    });

});

if (banner) {

    setInterval(avanzar, 5000);

    cambiarBanner();

}


// ======================================
// NOTIFICACIONES
// ======================================

const notificacion = document.getElementById("notificacion");
const tituloNotificacion = document.getElementById("tituloNotificacion");
const textoNotificacion = document.getElementById("textoNotificacion");
const cerrarNotificacion = document.getElementById("cerrarNotificacion");

let temporizadorNotificacion;

function mostrarNotificacion(titulo, texto) {

    if (!notificacion) return;

    tituloNotificacion.textContent = titulo;
    textoNotificacion.textContent = texto;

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


// ======================================
// PRECIOS PROMOCIONALES EN HOME
// ======================================

function formatoPrecioHome(precio) {

    return Number(precio).toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });

}

function aplicarPromocionesHome() {

    document.querySelectorAll("[data-precio-producto]").forEach(function(elemento) {

        const id = elemento.dataset.precioProducto;

        const boton = document.querySelector(
            '.agregar-carrito[data-id="' + id + '"]'
        );

        if (!boton || typeof window.obtenerPromocion !== "function") {
            return;
        }

        const promo = window.obtenerPromocion(id);

        if (!promo) return;

        const nombreHome = boton.dataset.nombre;
        const precioHome = Number(boton.dataset.precio);

        // Verificar que el producto coincida con la promoción

        if (
            promo.nombre !== nombreHome ||
            promo.precio !== precioHome
        ) {
            return;
        }

        const precioFinal = window.obtenerPrecioPromocional(promo);

        elemento.textContent = formatoPrecioHome(precioFinal);

        elemento.classList.add("precio-promocional-home");

        const tarjeta = elemento.closest(".producto");

        if (tarjeta) {

            const etiqueta = tarjeta.querySelector(
                '[data-etiqueta-oferta="' + id + '"]'
            );

            if (etiqueta) {

                etiqueta.textContent =
                    "-" + promo.descuento + "% de descuento";

                etiqueta.hidden = false;

            }

            // Evitar duplicar el precio anterior

            if (!tarjeta.querySelector(".precio-anterior-home")) {

                const precioAnterior = document.createElement("p");

                precioAnterior.className = "precio-anterior-home";

                precioAnterior.textContent =
                    formatoPrecioHome(promo.precio);

                elemento.insertAdjacentElement(
                    "beforebegin",
                    precioAnterior
                );

            }

        }

    });

}

aplicarPromocionesHome();


// ======================================
// FUNCIONES DEL CARRITO
// ======================================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const botonesCarrito = document.querySelectorAll(
    ".agregar-carrito"
);

botonesCarrito.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const id = boton.dataset.id;
        const nombre = boton.dataset.nombre;
        const precioOriginal = Number(boton.dataset.precio);
        const imagen = boton.dataset.imagen;

        let precioFinal = precioOriginal;
        let descuento = 0;
        let coincidePromocion = false;

        if (typeof window.obtenerPromocion === "function") {

            const promo = window.obtenerPromocion(id);

            if (
                promo &&
                promo.nombre === nombre &&
                promo.precio === precioOriginal
            ) {

                precioFinal = window.obtenerPrecioPromocional(promo);

                descuento = promo.descuento;

                coincidePromocion = true;

            }

        }

        const productoExistente = carrito.find(function(producto) {

            return String(producto.id) === String(id);

        });

        if (productoExistente) {

            productoExistente.cantidad++;

            productoExistente.precio = precioFinal;

            if (coincidePromocion) {

                productoExistente.precioOriginal = precioOriginal;

                productoExistente.descuento = descuento;

            }

        } else {

            const nuevoProducto = {

                id: id,
                nombre: nombre,
                precio: precioFinal,
                imagen: imagen,
                cantidad: 1

            };

            if (coincidePromocion) {

                nuevoProducto.precioOriginal = precioOriginal;

                nuevoProducto.descuento = descuento;

            }

            carrito.push(nuevoProducto);

        }

        localStorage.setItem(
            "carrito",
            JSON.stringify(carrito)
        );

        mostrarNotificacion(
            "¡Agregado al carrito!",
            nombre
        );

    });

});


// ======================================
// BUSCADOR GENERAL DE MAXORA
// ======================================

const campoBusqueda = document.getElementById("busqueda");

const botonBusqueda = document.getElementById("botonBuscar");

const encabezadoBusqueda = document.querySelector(".encabezado");

let contenedorResultados = null;

if (
    campoBusqueda &&
    botonBusqueda &&
    encabezadoBusqueda
) {

    // HABILITAR BUSCADOR

    campoBusqueda.disabled = false;
    botonBusqueda.disabled = false;

    // CREAR CONTENEDOR DE RESULTADOS

    contenedorResultados = document.createElement("section");

    contenedorResultados.id = "resultadosBusqueda";

    contenedorResultados.className = "resultados-busqueda";

    contenedorResultados.hidden = true;

    encabezadoBusqueda.insertAdjacentElement(
        "afterend",
        contenedorResultados
    );


    // NORMALIZAR TEXTO

    function normalizarBusqueda(texto) {

        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    }


    // FORMATO DE PRECIOS

    function precioBusqueda(precio) {

        return Number(precio).toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN"
        });

    }


    // CALCULAR PRECIO CON DESCUENTO

    function precioFinalBusqueda(producto) {

        if (producto.descuento) {

            return Number(
                (
                    producto.precio *
                    (1 - producto.descuento / 100)
                ).toFixed(2)
            );

        }

        return Number(producto.precio);

    }


    // EJECUTAR BUSQUEDA

    function ejecutarBusqueda() {

        const termino = normalizarBusqueda(
            campoBusqueda.value
        );

        // Si el campo está vacío, ocultar resultados

        if (!termino) {

            contenedorResultados.hidden = true;

            contenedorResultados.innerHTML = "";

            return;

        }


        // Verificar que exista el catálogo

        if (!Array.isArray(window.catalogoMaxora)) {

            contenedorResultados.hidden = false;

            contenedorResultados.innerHTML = `
                <p class="mensaje-busqueda">
                    No se pudo cargar el catálogo.
                    Verifica catalogo_maxora.js.
                </p>
            `;

            console.error(
                "No se encontró window.catalogoMaxora."
            );

            return;

        }


        // FILTRAR PRODUCTOS

        const encontrados = window.catalogoMaxora.filter(
            function(producto) {

                const nombre = normalizarBusqueda(
                    producto.nombre
                );

                const categoria = normalizarBusqueda(
                    producto.categoria
                );

                const id = normalizarBusqueda(
                    producto.id
                );

                return (
                    nombre.includes(termino) ||
                    categoria.includes(termino) ||
                    id.includes(termino)
                );

            }
        );


        contenedorResultados.hidden = false;


        // CUANDO NO HAY RESULTADOS

        if (encontrados.length === 0) {

            contenedorResultados.innerHTML = `
                <div class="sin-resultados">

                    <h3>No encontramos productos</h3>

                    <p>
                        Intenta con otro nombre o categoría.
                    </p>

                </div>
            `;

            return;

        }


        // MOSTRAR RESULTADOS

        contenedorResultados.innerHTML = `

            <div class="encabezado-resultados">

                <h3>Resultados de búsqueda</h3>

                <span>
                    ${encontrados.length} productos encontrados
                </span>

            </div>

            <div class="lista-resultados">

                ${encontrados.map(function(producto) {

                    const final = precioFinalBusqueda(producto);

                    const oferta = producto.descuento
                        ? `

                            <span class="descuento-resultado">
                                -${producto.descuento}% de descuento
                            </span>

                            <p class="precio-anterior-resultado">
                                ${precioBusqueda(producto.precio)}
                            </p>

                        `
                        : "";

                    return `

                        <article class="resultado-producto">

                            <img
                                src="${producto.imagen}"
                                alt="${producto.nombre}"
                                onerror="this.style.display='none'"
                            >

                            <div class="datos-resultado">

                                <span class="categoria-resultado">
                                    ${producto.categoria}
                                </span>

                                <h4>
                                    ${producto.nombre}
                                </h4>

                                ${oferta}

                                <strong>
                                    ${precioBusqueda(final)}
                                </strong>

                            </div>

                            <button
                                type="button"
                                class="boton-agregar-busqueda"
                                data-id="${producto.id}">

                                Agregar al carrito

                            </button>

                        </article>

                    `;

                }).join("")}

            </div>

        `;

    }


    // BUSCAR MIENTRAS SE ESCRIBE

    campoBusqueda.addEventListener(
        "input",
        ejecutarBusqueda
    );


    // BUSCAR CON EL BOTON

    botonBusqueda.addEventListener(
        "click",
        ejecutarBusqueda
    );


    // BUSCAR CON ENTER Y CERRAR CON ESCAPE

    campoBusqueda.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                event.preventDefault();

                ejecutarBusqueda();

            }

            if (event.key === "Escape") {

                contenedorResultados.hidden = true;

            }

        }
    );


    // ======================================
    // AGREGAR RESULTADOS AL CARRITO
    // ======================================

    contenedorResultados.addEventListener(
        "click",
        function(event) {

            const boton = event.target.closest(
                ".boton-agregar-busqueda"
            );

            if (!boton) return;


            const producto = window.catalogoMaxora.find(
                function(item) {

                    return String(item.id) ===
                        String(boton.dataset.id);

                }
            );

            if (!producto) return;


            let carritoBusqueda =
                JSON.parse(localStorage.getItem("carrito")) || [];


            const precioFinal =
                precioFinalBusqueda(producto);


            const existente = carritoBusqueda.find(
                function(item) {

                    return String(item.id) ===
                        String(producto.id);

                }
            );


            if (existente) {

                existente.cantidad =
                    (Number(existente.cantidad) || 0) + 1;

                existente.precio = precioFinal;

                existente.nombre = producto.nombre;

                existente.imagen = producto.imagen;

            } else {

                const nuevo = {

                    id: String(producto.id),
                    nombre: producto.nombre,
                    precio: precioFinal,
                    imagen: producto.imagen,
                    cantidad: 1

                };

                if (producto.descuento) {

                    nuevo.precioOriginal = producto.precio;

                    nuevo.descuento = producto.descuento;

                }

                carritoBusqueda.push(nuevo);

            }


            localStorage.setItem(
                "carrito",
                JSON.stringify(carritoBusqueda)
            );


            mostrarNotificacion(
                "¡Agregado al carrito!",
                producto.nombre
            );


            boton.textContent = "¡Agregado!";

            boton.disabled = true;


            setTimeout(function() {

                boton.textContent = "Agregar al carrito";

                boton.disabled = false;

            }, 1300);

        }
    );


    // ======================================
    // CERRAR RESULTADOS AL HACER CLIC FUERA
    // ======================================

    document.addEventListener(
        "click",
        function(event) {

            if (
                !encabezadoBusqueda.contains(event.target) &&
                !contenedorResultados.contains(event.target)
            ) {

                contenedorResultados.hidden = true;

            }

        }
    );

}