// Acceso exclusivo de administración MAXORA
if (localStorage.getItem("tipoUsuarioActivo") !== "admin" || localStorage.getItem("usuarioActivo") !== "admin@gmail.com") {
    alert("Acceso restringido. Inicia sesión como administrador.");
    window.location.replace("Login_maxora.html");
}

/* ======================================
   PROMOCIONES MAXORA
   80 productos: 10 por cada categoría
====================================== */

const promociones = [
    {
        "id": "1",
        "nombre": "Samsung Smart TV 50 pulgadas 4K UHD",
        "precio": 6999.0,
        "imagen": "IMAGENES/Television 4k.avif",
        "categoria": "Electrónica",
        "descuento": 15
    },
    {
        "id": "5",
        "nombre": "LG OLED evo C4 Smart TV 55 pulgadas 4K",
        "precio": 21999.0,
        "imagen": "IMAGENES/lg oled c4.avif",
        "categoria": "Electrónica",
        "descuento": 20
    },
    {
        "id": "7",
        "nombre": "TCL QLED C655 Smart TV 55 pulgadas",
        "precio": 8999.0,
        "imagen": "IMAGENES/tcl qled c655.jpg",
        "categoria": "Electrónica",
        "descuento": 10
    },
    {
        "id": "9",
        "nombre": "Samsung The Frame Smart TV 55 pulgadas",
        "precio": 19999.0,
        "imagen": "IMAGENES/samsung the frame.jpg",
        "categoria": "Electrónica",
        "descuento": 18
    },
    {
        "id": "12",
        "nombre": "TCL QLED Smart TV 98 pulgadas 4K",
        "precio": 59999.0,
        "imagen": "IMAGENES/tcl qled 85.jpg",
        "categoria": "Electrónica",
        "descuento": 12
    },
    {
        "id": "14",
        "nombre": "Samsung Barra de sonido HW-Q990D",
        "precio": 16999.0,
        "imagen": "IMAGENES/samsung hw}.avif",
        "categoria": "Electrónica",
        "descuento": 10
    },
    {
        "id": "17",
        "nombre": "JBL Bar 500 Sistema de sonido envolvente",
        "precio": 9999.0,
        "imagen": "IMAGENES/jbl bar 500.png",
        "categoria": "Electrónica",
        "descuento": 25
    },
    {
        "id": "20",
        "nombre": "Denon Receptor AV AVR-X1800H",
        "precio": 16999.0,
        "imagen": "IMAGENES/denon avr.avif",
        "categoria": "Electrónica",
        "descuento": 15
    },
    {
        "id": "24",
        "nombre": "PlayStation 5 Slim",
        "precio": 9999.0,
        "imagen": "IMAGENES/PlayStation 5 Slim.webp",
        "categoria": "Electrónica",
        "descuento": 20
    },
    {
        "id": "27",
        "nombre": "Nintendo Switch OLED",
        "precio": 6999.0,
        "imagen": "IMAGENES/nintendo switch oled.avif",
        "categoria": "Electrónica",
        "descuento": 12
    },
    {
        "id": "2",
        "nombre": "Samsung Refrigerador 14 pies",
        "precio": 11499.0,
        "imagen": "IMAGENES/Refrigerador 14 pies.avif",
        "categoria": "Electrodomésticos",
        "descuento": 15
    },
    {
        "id": "29",
        "nombre": "Lavadora automática Samsung 20 kg",
        "precio": 8999.0,
        "imagen": "IMAGENES/lavadora samsung 20kg.jpg",
        "categoria": "Electrodomésticos",
        "descuento": 10
    },
    {
        "id": "31",
        "nombre": "Estufa Mabe de 6 quemadores",
        "precio": 7499.0,
        "imagen": "IMAGENES/estufa mabe.jpg",
        "categoria": "Electrodomésticos",
        "descuento": 18
    },
    {
        "id": "32",
        "nombre": "Horno de microondas Panasonic 1.2 pies",
        "precio": 2499.0,
        "imagen": "IMAGENES/microondas panasonic.jpg",
        "categoria": "Electrodomésticos",
        "descuento": 12
    },
    {
        "id": "34",
        "nombre": "Freidora de aire Ninja 5.2 litros",
        "precio": 2899.0,
        "imagen": "IMAGENES/freidora ninja.webp",
        "categoria": "Electrodomésticos",
        "descuento": 20
    },
    {
        "id": "36",
        "nombre": "Aspiradora inalámbrica Dyson V8",
        "precio": 6999.0,
        "imagen": "IMAGENES/aspiradora dyson.avif",
        "categoria": "Electrodomésticos",
        "descuento": 15
    },
    {
        "id": "38",
        "nombre": "Aire acondicionado LG 1 tonelada",
        "precio": 8999.0,
        "imagen": "IMAGENES/aire acondicionado lg.webp",
        "categoria": "Electrodomésticos",
        "descuento": 10
    },
    {
        "id": "41",
        "nombre": "Batidora KitchenAid Artisan",
        "precio": 6499.0,
        "imagen": "IMAGENES/batidora kitchenaid.webp",
        "categoria": "Electrodomésticos",
        "descuento": 25
    },
    {
        "id": "45",
        "nombre": "Parrilla eléctrica de inducción Teka",
        "precio": 3299.0,
        "imagen": "IMAGENES/parrilla teka.webp",
        "categoria": "Electrodomésticos",
        "descuento": 12
    },
    {
        "id": "49",
        "nombre": "Máquina de hielo portátil",
        "precio": 2799.0,
        "imagen": "IMAGENES/maquina de hielo.webp",
        "categoria": "Electrodomésticos",
        "descuento": 18
    },
    {
        "id": "3",
        "nombre": "Motocicleta Italika FT150 Negra",
        "precio": 16500.0,
        "imagen": "IMAGENES/Mortalika ft150.webp",
        "categoria": "Movilidad",
        "descuento": 10
    },
    {
        "id": "54",
        "nombre": "Motocicleta Italika Vort-X 300",
        "precio": 49999.0,
        "imagen": "IMAGENES/italika vort x300.jpg",
        "categoria": "Movilidad",
        "descuento": 15
    },
    {
        "id": "56",
        "nombre": "Motocicleta Yamaha FZ-S FI",
        "precio": 59999.0,
        "imagen": "IMAGENES/yamaha fz.jpg",
        "categoria": "Movilidad",
        "descuento": 12
    },
    {
        "id": "58",
        "nombre": "Motocicleta Bajaj Pulsar NS200",
        "precio": 58999.0,
        "imagen": "IMAGENES/bajaj pulsar ns200.png",
        "categoria": "Movilidad",
        "descuento": 18
    },
    {
        "id": "61",
        "nombre": "Motocicleta Honda CB190R",
        "precio": 57999.0,
        "imagen": "IMAGENES/honda cb190r.jpg",
        "categoria": "Movilidad",
        "descuento": 20
    },
    {
        "id": "62",
        "nombre": "Bicicleta de montaña rodada 29",
        "precio": 6999.0,
        "imagen": "IMAGENES/bicicleta montaña rodada 29.jpg",
        "categoria": "Movilidad",
        "descuento": 15
    },
    {
        "id": "64",
        "nombre": "Bicicleta eléctrica plegable",
        "precio": 14999.0,
        "imagen": "IMAGENES/bicicleta electrica pegable.webp",
        "categoria": "Movilidad",
        "descuento": 12
    },
    {
        "id": "66",
        "nombre": "Scooter eléctrico Xiaomi",
        "precio": 11999.0,
        "imagen": "IMAGENES/scooter xiaomi.webp",
        "categoria": "Movilidad",
        "descuento": 20
    },
    {
        "id": "69",
        "nombre": "Casco LS2 Rapid II",
        "precio": 2890.0,
        "imagen": "IMAGENES/ls2.webp",
        "categoria": "Movilidad",
        "descuento": 10
    },
    {
        "id": "72",
        "nombre": "Chamarra protectora para motociclista",
        "precio": 2499.0,
        "imagen": "IMAGENES/chamarra motociclista.webp",
        "categoria": "Movilidad",
        "descuento": 25
    },
    {
        "id": "4",
        "nombre": "Sala esquinera de 3 piezas",
        "precio": 20499.0,
        "imagen": "IMAGENES/Sala esquinera 3 piezas.webp",
        "categoria": "Muebles",
        "descuento": 15
    },
    {
        "id": "77",
        "nombre": "Sofá moderno de 3 plazas",
        "precio": 8999.0,
        "imagen": "IMAGENES/sofa moderno 3 plazas.webp",
        "categoria": "Muebles",
        "descuento": 10
    },
    {
        "id": "79",
        "nombre": "Comedor de madera para 6 personas",
        "precio": 11999.0,
        "imagen": "IMAGENES/comedor madera 6 personas.jpg",
        "categoria": "Muebles",
        "descuento": 20
    },
    {
        "id": "81",
        "nombre": "Mesa de centro para sala",
        "precio": 2199.0,
        "imagen": "IMAGENES/mesa de centro.jpg",
        "categoria": "Muebles",
        "descuento": 12
    },
    {
        "id": "84",
        "nombre": "Centro de entretenimiento moderno",
        "precio": 4999.0,
        "imagen": "IMAGENES/centro entretenimiento.webp",
        "categoria": "Muebles",
        "descuento": 18
    },
    {
        "id": "86",
        "nombre": "Cama king size moderna",
        "precio": 31456.0,
        "imagen": "IMAGENES/cama king size.webp",
        "categoria": "Muebles",
        "descuento": 25
    },
    {
        "id": "88",
        "nombre": "Clóset de madera de 4 puertas",
        "precio": 7999.0,
        "imagen": "IMAGENES/closet 4 puertas.jpg",
        "categoria": "Muebles",
        "descuento": 15
    },
    {
        "id": "91",
        "nombre": "Escritorio de oficina moderno",
        "precio": 2799.0,
        "imagen": "IMAGENES/escritorio moderno.webp",
        "categoria": "Muebles",
        "descuento": 10
    },
    {
        "id": "94",
        "nombre": "Zapatera de madera con puertas",
        "precio": 2199.0,
        "imagen": "IMAGENES/zapatera moderna.webp",
        "categoria": "Muebles",
        "descuento": 12
    },
    {
        "id": "98",
        "nombre": "Tocador con espejo y cajones",
        "precio": 3999.0,
        "imagen": "IMAGENES/tocador con espejo y cajones.avif",
        "categoria": "Muebles",
        "descuento": 20
    },
    {
        "id": "101",
        "nombre": "Tablet Samsung Galaxy Tab A9",
        "precio": 3499.0,
        "imagen": "IMAGENES/tablet samsung a9.jpg",
        "categoria": "Tecnología",
        "descuento": 15
    },
    {
        "id": "102",
        "nombre": "iPad Apple 10.9 pulgadas",
        "precio": 8999.0,
        "imagen": "IMAGENES/ipad apple.webp",
        "categoria": "Tecnología",
        "descuento": 20
    },
    {
        "id": "104",
        "nombre": "Amazon Echo Dot 5.ª generación",
        "precio": 999.0,
        "imagen": "IMAGENES/echo dot 5.webp",
        "categoria": "Tecnología",
        "descuento": 10
    },
    {
        "id": "106",
        "nombre": "Apple Watch SE",
        "precio": 4999.0,
        "imagen": "IMAGENES/apple watch se.avif",
        "categoria": "Tecnología",
        "descuento": 18
    },
    {
        "id": "109",
        "nombre": "Audífonos Sony WH-1000XM5",
        "precio": 5999.0,
        "imagen": "IMAGENES/sony audifonos.avif",
        "categoria": "Tecnología",
        "descuento": 25
    },
    {
        "id": "112",
        "nombre": "Cámara digital Canon EOS R50",
        "precio": 16999.0,
        "imagen": "IMAGENES/canon eos r50.avif",
        "categoria": "Tecnología",
        "descuento": 12
    },
    {
        "id": "114",
        "nombre": "Dron DJI Mini 4K",
        "precio": 9169.0,
        "imagen": "IMAGENES/dji mini 4k.webp",
        "categoria": "Tecnología",
        "descuento": 20
    },
    {
        "id": "116",
        "nombre": "Monitor Samsung 27 pulgadas",
        "precio": 3999.0,
        "imagen": "IMAGENES/monitor samsunf 24.png",
        "categoria": "Tecnología",
        "descuento": 10
    },
    {
        "id": "120",
        "nombre": "SSD Kingston 1TB",
        "precio": 1799.0,
        "imagen": "IMAGENES/ssd kingston 1tb.webp",
        "categoria": "Tecnología",
        "descuento": 15
    },
    {
        "id": "122",
        "nombre": "Impresora multifuncional Epson EcoTank",
        "precio": 4499.0,
        "imagen": "IMAGENES/epson ecotank.webp",
        "categoria": "Tecnología",
        "descuento": 18
    },
    {
        "id": "126",
        "nombre": "Playera básica para hombre",
        "precio": 249.0,
        "imagen": "IMAGENES/playera basica hombre.avif",
        "categoria": "Ropa",
        "descuento": 10
    },
    {
        "id": "128",
        "nombre": "Camisa casual para hombre",
        "precio": 499.0,
        "imagen": "IMAGENES/camisa casual hombre.webp",
        "categoria": "Ropa",
        "descuento": 15
    },
    {
        "id": "131",
        "nombre": "Jeans skinny para mujer",
        "precio": 649.0,
        "imagen": "IMAGENES/jeans mujer.avif",
        "categoria": "Ropa",
        "descuento": 20
    },
    {
        "id": "133",
        "nombre": "Chamarra de mezclilla para hombre",
        "precio": 899.0,
        "imagen": "IMAGENES/chamarra mezclilla hombre.jpg",
        "categoria": "Ropa",
        "descuento": 12
    },
    {
        "id": "136",
        "nombre": "Vestido elegante de noche",
        "precio": 1199.0,
        "imagen": "IMAGENES/vestido elegante.webp",
        "categoria": "Ropa",
        "descuento": 25
    },
    {
        "id": "139",
        "nombre": "Playera deportiva hombre - Gymshark",
        "precio": 799.0,
        "imagen": "IMAGENES/gymshark man.webp",
        "categoria": "Ropa",
        "descuento": 18
    },
    {
        "id": "142",
        "nombre": "Pijama de algodón para mujer",
        "precio": 499.0,
        "imagen": "IMAGENES/pijama mujer.webp",
        "categoria": "Ropa",
        "descuento": 10
    },
    {
        "id": "145",
        "nombre": "Chaleco casual para hombre",
        "precio": 599.0,
        "imagen": "IMAGENES/chaleco hombre.webp",
        "categoria": "Ropa",
        "descuento": 15
    },
    {
        "id": "148",
        "nombre": "Abrigo largo para mujer",
        "precio": 1399.0,
        "imagen": "IMAGENES/abrigo mujer.webp",
        "categoria": "Ropa",
        "descuento": 20
    },
    {
        "id": "150",
        "nombre": "Overol de mezclilla para mujer",
        "precio": 899.0,
        "imagen": "IMAGENES/overol mujer.webp",
        "categoria": "Ropa",
        "descuento": 12
    },
    {
        "id": "151",
        "nombre": "Juego de sábanas matrimonial",
        "precio": 599.0,
        "imagen": "IMAGENES/sabanas matrimonial.webp",
        "categoria": "Hogar y cocina",
        "descuento": 20
    },
    {
        "id": "153",
        "nombre": "Juego de toallas de baño",
        "precio": 449.0,
        "imagen": "IMAGENES/juego toallas.webp",
        "categoria": "Hogar y cocina",
        "descuento": 10
    },
    {
        "id": "155",
        "nombre": "Tapete decorativo para sala",
        "precio": 799.0,
        "imagen": "IMAGENES/tapete decorativo.webp",
        "categoria": "Hogar y cocina",
        "descuento": 15
    },
    {
        "id": "157",
        "nombre": "Lámpara de techo LED",
        "precio": 899.0,
        "imagen": "IMAGENES/lampara techo led.avif",
        "categoria": "Hogar y cocina",
        "descuento": 18
    },
    {
        "id": "161",
        "nombre": "Juego de platos de cerámica",
        "precio": 799.0,
        "imagen": "IMAGENES/juego platos ceramica.webp",
        "categoria": "Hogar y cocina",
        "descuento": 12
    },
    {
        "id": "164",
        "nombre": "Batería de cocina de 10 piezas",
        "precio": 1499.0,
        "imagen": "IMAGENES/bateria cocina.jpg",
        "categoria": "Hogar y cocina",
        "descuento": 25
    },
    {
        "id": "166",
        "nombre": "Olla de presión de 6 litros",
        "precio": 999.0,
        "imagen": "IMAGENES/olla presion.avif",
        "categoria": "Hogar y cocina",
        "descuento": 15
    },
    {
        "id": "169",
        "nombre": "Cuchillos de cocina de 6 piezas",
        "precio": 599.0,
        "imagen": "IMAGENES/cuchillos cocina.jpg",
        "categoria": "Hogar y cocina",
        "descuento": 10
    },
    {
        "id": "172",
        "nombre": "Bote de basura con pedal",
        "precio": 499.0,
        "imagen": "IMAGENES/bote basura pedal.jpg",
        "categoria": "Hogar y cocina",
        "descuento": 20
    },
    {
        "id": "174",
        "nombre": "Carrito organizador multiusos",
        "precio": 699.0,
        "imagen": "IMAGENES/carrito organizador.avif",
        "categoria": "Hogar y cocina",
        "descuento": 12
    },
    {
        "id": "176",
        "nombre": "Balón de fútbol profesional",
        "precio": 699.0,
        "imagen": "IMAGENES/balon futbol profesional.jpg",
        "categoria": "Deportes",
        "descuento": 15
    },
    {
        "id": "177",
        "nombre": "Balón de básquetbol Spalding",
        "precio": 599.0,
        "imagen": "IMAGENES/balon basquetbol.jpg",
        "categoria": "Deportes",
        "descuento": 10
    },
    {
        "id": "180",
        "nombre": "Tenis deportivos para correr",
        "precio": 1299.0,
        "imagen": "IMAGENES/tenis para correr.webp",
        "categoria": "Deportes",
        "descuento": 20
    },
    {
        "id": "182",
        "nombre": "Mancuernas de 5 kg",
        "precio": 699.0,
        "imagen": "IMAGENES/mancuernas 5kg.webp",
        "categoria": "Deportes",
        "descuento": 12
    },
    {
        "id": "184",
        "nombre": "Barra para ejercicios de puerta",
        "precio": 599.0,
        "imagen": "IMAGENES/barra ejercicios.avif",
        "categoria": "Deportes",
        "descuento": 18
    },
    {
        "id": "187",
        "nombre": "Caminadora eléctrica plegable",
        "precio": 8999.0,
        "imagen": "IMAGENES/caminadora electrica.avif",
        "categoria": "Deportes",
        "descuento": 25
    },
    {
        "id": "190",
        "nombre": "Discos de peso para gimnasio",
        "precio": 899.0,
        "imagen": "IMAGENES/discos pesas.jpg",
        "categoria": "Deportes",
        "descuento": 15
    },
    {
        "id": "193",
        "nombre": "Botella deportiva de acero inoxidable",
        "precio": 299.0,
        "imagen": "IMAGENES/botella deportiva.avif",
        "categoria": "Deportes",
        "descuento": 10
    },
    {
        "id": "196",
        "nombre": "Raqueta de tenis",
        "precio": 1199.0,
        "imagen": "IMAGENES/raqueta tenis.avif",
        "categoria": "Deportes",
        "descuento": 20
    },
    {
        "id": "200",
        "nombre": "Saco de boxeo con guantes",
        "precio": 1499.0,
        "imagen": "IMAGENES/saco boxeo.webp",
        "categoria": "Deportes",
        "descuento": 12
    }
];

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