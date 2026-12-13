
// ======================================
// BUSCADOR GENERAL MAXORA
// Busca productos en todo el catalogo
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    const buscador = document.getElementById("busqueda");
    const botonBuscar = document.getElementById("botonBuscar");
    const encabezado = document.querySelector(".encabezado");

    if (!buscador || !botonBuscar || !encabezado) {
        console.error("No se encontraron los elementos del buscador.");
        return;
    }

    // Habilitar buscador
    buscador.disabled = false;
    botonBuscar.disabled = false;

    // Crear contenedor de resultados
    const resultados = document.createElement("div");
    resultados.id = "resultadosBusqueda";
    resultados.className = "resultados-busqueda";
    resultados.hidden = true;

    encabezado.insertAdjacentElement("afterend", resultados);

    // Normalizar texto para ignorar acentos y mayusculas
    function normalizarTexto(texto) {
        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    // Formato de precios
    function formatoPrecio(precio) {
        return Number(precio).toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN"
        });
    }

    // Calcular precio con descuento
    function obtenerPrecioFinal(producto) {
        if (producto.descuento) {
            return Number(
                (producto.precio * (1 - producto.descuento / 100)).toFixed(2)
            );
        }

        return producto.precio;
    }

    // Mostrar resultados
    function buscarProductos() {

        const texto = normalizarTexto(buscador.value);

        if (texto.length === 0) {
            resultados.hidden = true;
            resultados.innerHTML = "";
            return;
        }

        if (!Array.isArray(window.catalogoMaxora)) {
            resultados.hidden = false;
            resultados.innerHTML = `
                <p class="mensaje-busqueda">
                    No se pudo cargar el catálogo de productos.
                </p>
            `;
            console.error("No existe window.catalogoMaxora.");
            return;
        }

        const coincidencias = window.catalogoMaxora.filter(function(producto) {

            const nombre = normalizarTexto(producto.nombre);
            const categoria = normalizarTexto(producto.categoria);
            const id = normalizarTexto(producto.id);

            return nombre.includes(texto) ||
                   categoria.includes(texto) ||
                   id.includes(texto);

        });

        resultados.hidden = false;

        if (coincidencias.length === 0) {
            resultados.innerHTML = `
                <div class="sin-resultados">
                    <h3>No encontramos productos</h3>
                    <p>Intenta con otro nombre o categoría.</p>
                </div>
            `;
            return;
        }

        resultados.innerHTML = `
            <div class="encabezado-resultados">
                <h3>Resultados de búsqueda</h3>
                <span>${coincidencias.length} productos encontrados</span>
            </div>

            <div class="lista-resultados">
                ${coincidencias.map(function(producto) {

                    const precioFinal = obtenerPrecioFinal(producto);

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

                                <h4>${producto.nombre}</h4>

                                ${
                                    producto.descuento
                                    ? `
                                        <span class="descuento-resultado">
                                            ${producto.descuento}% de descuento
                                        </span>
                                        <p class="precio-anterior">
                                            ${formatoPrecio(producto.precio)}
                                        </p>
                                    `
                                    : ""
                                }

                                <strong>
                                    ${formatoPrecio(precioFinal)}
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

    // Buscar al escribir
    buscador.addEventListener("input", buscarProductos);

    // Buscar al presionar el boton
    botonBuscar.addEventListener("click", buscarProductos);

    // Buscar al presionar Enter
    buscador.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            buscarProductos();
        }

        if (event.key === "Escape") {
            resultados.hidden = true;
        }
    });

    // Agregar productos al carrito
    resultados.addEventListener("click", function(event) {

        const boton = event.target.closest(".boton-agregar-busqueda");

        if (!boton) return;

        const id = boton.dataset.id;

        const producto = window.catalogoMaxora.find(function(item) {
            return String(item.id) === String(id);
        });

        if (!producto) return;

        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        const precioFinal = obtenerPrecioFinal(producto);

        const existente = carrito.find(function(item) {
            return String(item.id) === String(id);
        });

        if (existente) {

            existente.cantidad = (Number(existente.cantidad) || 0) + 1;
            existente.precio = precioFinal;

        } else {

            const nuevoProducto = {
                id: producto.id,
                nombre: producto.nombre,
                precio: precioFinal,
                imagen: producto.imagen,
                cantidad: 1
            };

            if (producto.descuento) {
                nuevoProducto.precioOriginal = producto.precio;
                nuevoProducto.descuento = producto.descuento;
            }

            carrito.push(nuevoProducto);
        }

        localStorage.setItem("carrito", JSON.stringify(carrito));

        boton.textContent = "¡Agregado!";
        boton.disabled = true;

        setTimeout(function() {
            boton.textContent = "Agregar al carrito";
            boton.disabled = false;
        }, 1500);

    });

    // Cerrar resultados al hacer clic fuera
    document.addEventListener("click", function(event) {

        if (
            !encabezado.contains(event.target) &&
            !resultados.contains(event.target)
        ) {
            resultados.hidden = true;
        }

    });

});
