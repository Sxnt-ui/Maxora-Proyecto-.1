
// ======================================
// RECUPERAR CARRITO
// ======================================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


// ======================================
// ELEMENTOS DEL HTML
// ======================================

const listaCarrito = document.getElementById("listaCarrito");

const cantidadProductos = document.getElementById("cantidadProductos");

const cantidadResumen = document.getElementById("cantidadResumen");

const subtotal = document.getElementById("subtotal");

const total = document.getElementById("total");

const finalizar = document.getElementById("finalizar");

const seccionCompra = document.getElementById("seccionCompra");

const formularioCompra = document.getElementById("formularioCompra");

const regresar = document.getElementById("regresar");

const confirmacion = document.getElementById("confirmacion");

const datosTarjeta = document.getElementById("datosTarjeta");

const metodoPago = document.getElementById("pago");

const numeroTarjeta = document.getElementById("numeroTarjeta");

const vencimiento = document.getElementById("vencimiento");

const cvv = document.getElementById("cvv");

const imprimirTicket = document.getElementById("imprimirTicket");


// ======================================
// FORMATO DE PRECIOS
// ======================================

function formatoPrecio(precio) {

    return precio.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });

}


// ======================================
// EVITAR INSERTAR TEXTO COMO HTML
// ======================================

function escaparHTML(texto) {

    return String(texto).replace(/[&<>"']/g, function(caracter) {

        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return caracteres[caracter];

    });

}


// ======================================
// GUARDAR CARRITO
// ======================================

function guardarCarrito() {

    localStorage.setItem("carrito", JSON.stringify(carrito));

}


// ======================================
// MOSTRAR PRODUCTOS
// ======================================

function mostrarCarrito() {

    listaCarrito.innerHTML = "";

    let suma = 0;

    let cantidad = 0;

    if (carrito.length === 0) {

        listaCarrito.innerHTML = `

            <div class="carrito-vacio">

                <h3>Tu carrito está vacío</h3>

                <p>
                    ¡Descubre nuestros productos
                    y encuentra lo que necesitas!
                </p>

                <a href="Home_users_maxora.html">
                    Explorar productos
                </a>

            </div>

        `;

        finalizar.disabled = true;

        subtotal.textContent = formatoPrecio(0);

        total.textContent = formatoPrecio(0);

        cantidadProductos.textContent = "0 productos";

        cantidadResumen.textContent = "0";

        return;

    }

    finalizar.disabled = false;


    // RECORRER PRODUCTOS

    carrito.forEach(function(producto) {

        suma += producto.precio * producto.cantidad;

        cantidad += producto.cantidad;

        listaCarrito.innerHTML += `

            <div class="producto-carrito">

                <img src="${escaparHTML(producto.imagen)}"
                     alt="${escaparHTML(producto.nombre)}">

                <div class="info-producto">

                    <h3>${escaparHTML(producto.nombre)}</h3>

                    <p>
                        Precio:
                        ${formatoPrecio(producto.precio)}
                    </p>

                    <div class="cantidad">

                        <button
                            type="button"
                            data-accion="restar"
                            data-id="${escaparHTML(producto.id)}">
                            −
                        </button>

                        <span>${producto.cantidad}</span>

                        <button
                            type="button"
                            data-accion="sumar"
                            data-id="${escaparHTML(producto.id)}">
                            +
                        </button>

                    </div>

                    <button
                        type="button"
                        class="eliminar"
                        data-accion="eliminar"
                        data-id="${escaparHTML(producto.id)}">

                        Eliminar producto

                    </button>

                </div>

                <div class="precio-producto">

                    ${formatoPrecio(producto.precio * producto.cantidad)}

                </div>

            </div>

        `;

    });


    // ACTUALIZAR RESUMEN

    subtotal.textContent = formatoPrecio(suma);

    total.textContent = formatoPrecio(suma);

    cantidadProductos.textContent = cantidad + " productos";

    cantidadResumen.textContent = cantidad;

}


// ======================================
// MODIFICAR CANTIDADES
// ======================================

listaCarrito.addEventListener("click", function(event) {

    const boton = event.target.closest("button[data-accion]");

    if (!boton) {
        return;
    }

    const id = boton.dataset.id;

    const accion = boton.dataset.accion;

    const producto = carrito.find(function(item) {
        return item.id === id;
    });

    if (!producto) {
        return;
    }

    if (accion === "sumar") {
        producto.cantidad++;
    }

    if (accion === "restar") {

        producto.cantidad--;

        if (producto.cantidad <= 0) {

            carrito = carrito.filter(function(item) {
                return item.id !== id;
            });

        }

    }

    if (accion === "eliminar") {

        carrito = carrito.filter(function(item) {
            return item.id !== id;
        });

    }

    guardarCarrito();

    mostrarCarrito();

});


// ======================================
// MOSTRAR FORMULARIO DE COMPRA
// ======================================

finalizar.addEventListener("click", function() {

    if (carrito.length === 0) {
        return;
    }

    seccionCompra.style.display = "block";

    seccionCompra.scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// MOSTRAR U OCULTAR DATOS DE TARJETA
// ======================================

function actualizarMetodoPago() {

    if (metodoPago.value === "Tarjeta de débito" ||
        metodoPago.value === "Tarjeta de crédito") {

        datosTarjeta.style.display = "block";

        numeroTarjeta.required = true;
        vencimiento.required = true;
        cvv.required = true;
        document.getElementById("titular").required = true;

    } else {

        datosTarjeta.style.display = "none";

        numeroTarjeta.required = false;
        vencimiento.required = false;
        cvv.required = false;
        document.getElementById("titular").required = false;

    }

}

metodoPago.addEventListener("change", actualizarMetodoPago);


// ======================================
// FORMATO VISUAL DE TARJETA
// ======================================

numeroTarjeta.addEventListener("input", function() {

    let numeros = numeroTarjeta.value.replace(/\D/g, "");

    numeros = numeros.substring(0, 16);

    numeroTarjeta.value = numeros.replace(/(.{4})/g, "$1 ").trim();

});


vencimiento.addEventListener("input", function() {

    let numeros = vencimiento.value.replace(/\D/g, "");

    numeros = numeros.substring(0, 4);

    if (numeros.length > 2) {

        numeros = numeros.substring(0, 2) + "/" + numeros.substring(2);

    }

    vencimiento.value = numeros;

});


cvv.addEventListener("input", function() {

    cvv.value = cvv.value.replace(/\D/g, "").substring(0, 4);

});


// ======================================
// REGRESAR AL CARRITO
// ======================================

regresar.addEventListener("click", function() {

    seccionCompra.style.display = "none";

    document.querySelector(".contenido-carrito").scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// GENERAR TICKET
// ======================================

function generarTicket(pedido, datosComprador, productosComprados, totalCompra) {

    const fecha = new Date();

    const fechaTexto = fecha.toLocaleString("es-MX", {
        dateStyle: "long",
        timeStyle: "short"
    });

    document.getElementById("ticketPedido").textContent = pedido;

    document.getElementById("ticketFecha").textContent = fechaTexto;

    document.getElementById("ticketNombre").textContent = datosComprador.nombre;

    document.getElementById("ticketCorreo").textContent = datosComprador.correo;

    document.getElementById("ticketTelefono").textContent = datosComprador.telefono;


    // MOSTRAR PRODUCTOS COMPRADOS

    const ticketProductos = document.getElementById("ticketProductos");

    ticketProductos.innerHTML = "";

    productosComprados.forEach(function(producto) {

        const fila = document.createElement("div");

        fila.classList.add("ticket-producto");

        const nombre = document.createElement("span");

        nombre.textContent = producto.nombre + " x " + producto.cantidad;

        const precio = document.createElement("strong");

        precio.textContent = formatoPrecio(producto.precio * producto.cantidad);

        fila.appendChild(nombre);

        fila.appendChild(precio);

        ticketProductos.appendChild(fila);

    });


    // TOTAL

    document.getElementById("ticketTotal").textContent = formatoPrecio(totalCompra);


    // DIRECCIÓN

    const direccionCompleta =
        datosComprador.direccion + ", " +
        datosComprador.colonia + ", " +
        datosComprador.ciudad + ", " +
        datosComprador.estado + ", C.P. " +
        datosComprador.codigoPostal;

    document.getElementById("ticketDireccion").textContent = direccionCompleta;


    if (datosComprador.referencias !== "") {

        document.getElementById("ticketReferencias").textContent =
            "Referencias: " + datosComprador.referencias;

    } else {

        document.getElementById("ticketReferencias").textContent = "";

    }


    // MÉTODO DE PAGO

    document.getElementById("ticketMetodo").textContent = datosComprador.pago;

}


// ======================================
// CONFIRMAR PEDIDO
// ======================================

formularioCompra.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (carrito.length === 0) {
        return;
    }


    // DESCONTAR STOCK EN LA BASE DE DATOS

    if (!MaxoraAPI.haySesion()) {

        alert("Inicia sesión para finalizar tu compra.");

        window.location.href = "Login_maxora.html";

        return;

    }

    const botonConfirmar = formularioCompra.querySelector('[type="submit"]');

    if (botonConfirmar) {
        botonConfirmar.disabled = true;
    }

    try {

        await MaxoraAPI.comprar();

    } catch (error) {

        alert(error.message);

        return;

    } finally {

        if (botonConfirmar) {
            botonConfirmar.disabled = false;
        }

    }


    // OBTENER DATOS DEL COMPRADOR

    const datosComprador = {

        nombre: document.getElementById("nombre").value.trim(),

        correo: document.getElementById("correo").value.trim(),

        telefono: document.getElementById("telefono").value.trim(),

        direccion: document.getElementById("direccion").value.trim(),

        colonia: document.getElementById("colonia").value.trim(),

        ciudad: document.getElementById("ciudad").value.trim(),

        estado: document.getElementById("estado").value.trim(),

        codigoPostal: document.getElementById("codigoPostal").value.trim(),

        referencias: document.getElementById("referencias").value.trim(),

        pago: metodoPago.value

    };


    // COPIAR PRODUCTOS Y CALCULAR TOTAL

    const productosComprados = carrito.map(function(producto) {

        return {
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: producto.cantidad,
            imagen: producto.imagen
        };

    });

    let totalCompra = 0;

    productosComprados.forEach(function(producto) {

        totalCompra += producto.precio * producto.cantidad;

    });


    // GENERAR NÚMERO DE PEDIDO

    const pedido = "MAX-" + Date.now();


    // CREAR TICKET

    generarTicket(
        pedido,
        datosComprador,
        productosComprados,
        totalCompra
    );


    // OCULTAR CARRITO Y FORMULARIO

    document.querySelector(".contenido-carrito").style.display = "none";

    document.querySelector(".encabezado-pagina").style.display = "none";

    seccionCompra.style.display = "none";


    // MOSTRAR CONFIRMACIÓN

    confirmacion.style.display = "block";


    // VACIAR CARRITO

    carrito = [];

    guardarCarrito();


    // LIMPIAR FORMULARIO

    formularioCompra.reset();

    actualizarMetodoPago();


    // SUBIR AL INICIO DE LA PÁGINA

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================
// IMPRIMIR TICKET
// ======================================

imprimirTicket.addEventListener("click", function() {

    window.print();

});


// ======================================
// MOSTRAR CARRITO AL ABRIR LA PÁGINA
// ======================================

mostrarCarrito();

actualizarMetodoPago();