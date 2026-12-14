/* ==========================================
   MAXORA - CONEXIÓN CON LA BASE DE DATOS
   Se carga ANTES que los demás JavaScript de cada página.

   - Habla con PostgREST (http://localhost:3000), que a su vez usa PostgreSQL.
   - Guarda la sesión (token) en localStorage.
   - "favoritos" y "carrito" se siguen leyendo con localStorage.getItem/setItem
     en las páginas, pero si hay sesión iniciada se leen y guardan en la base
     de datos automáticamente.
========================================== */

(function () {
    "use strict";

    const API_URL = "http://localhost:3000";

    const CLAVE_TOKEN = "maxoraToken";

    const CLAVES_SESION = [
        CLAVE_TOKEN,
        "usuarioActivo",
        "nombreUsuarioActivo",
        "tipoUsuarioActivo",
        "idUsuarioActivo",
        "nombrePerfil",
        "correoPerfil",
        "telefonoPerfil",
        "direccionPerfil"
    ];

    // Imagen para productos creados sin foto
    const IMAGEN_SIN_FOTO =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
            '<rect width="400" height="300" fill="#1d3557"/>' +
            '<text x="200" y="150" fill="#ffffff" font-family="Arial" font-size="36" ' +
            'font-weight="bold" text-anchor="middle">MAXORA</text>' +
            '<text x="200" y="190" fill="#a8dadc" font-family="Arial" font-size="18" ' +
            'text-anchor="middle">PRODUCTO NUEVO</text></svg>'
        );

    const almacenamiento = window.localStorage;
    const prototipo = Storage.prototype;
    const obtenerOriginal = prototipo.getItem;
    const guardarOriginal = prototipo.setItem;
    const eliminarOriginal = prototipo.removeItem;


    // ======================================
    // SESIÓN
    // ======================================

    function obtenerToken() {
        return obtenerOriginal.call(almacenamiento, CLAVE_TOKEN);
    }

    function haySesion() {
        return Boolean(obtenerToken());
    }

    function guardarSesion(token, usuario) {
        const datos = {
            maxoraToken: token,
            usuarioActivo: usuario.correo,
            nombreUsuarioActivo: usuario.nombre,
            tipoUsuarioActivo: usuario.tipo,
            idUsuarioActivo: String(usuario.id),
            nombrePerfil: usuario.nombre,
            correoPerfil: usuario.correo,
            telefonoPerfil: usuario.telefono || "",
            direccionPerfil: usuario.direccion || ""
        };

        Object.keys(datos).forEach(function (clave) {
            guardarOriginal.call(almacenamiento, clave, datos[clave]);
        });
    }

    function cerrarSesion() {
        CLAVES_SESION.forEach(function (clave) {
            eliminarOriginal.call(almacenamiento, clave);
        });
        cache.favoritos = null;
        cache.carrito = null;
    }

    function sesionExpirada() {
        cerrarSesion();
        alert("Tu sesión expiró. Inicia sesión de nuevo.");
        window.location.href = "Login_maxora.html";
    }


    // ======================================
    // PETICIONES A LA API
    // ======================================

    function crearEncabezados(extra) {
        const encabezados = Object.assign(
            { "Content-Type": "application/json", "Accept": "application/json" },
            extra || {}
        );
        const token = obtenerToken();
        if (token) {
            encabezados.Authorization = "Bearer " + token;
        }
        return encabezados;
    }

    function crearError(estado, texto) {
        let mensaje = "Error " + estado + " al comunicarse con la base de datos.";
        try {
            const datos = JSON.parse(texto);
            if (datos && datos.message) {
                mensaje = datos.message;
            }
        } catch (e) { /* respuesta sin JSON */ }

        const error = new Error(mensaje);
        error.estado = estado;
        return error;
    }

    function errorConexion() {
        const error = new Error(
            "No se pudo conectar con la base de datos de MAXORA (" + API_URL + "). " +
            "Verifica que Docker esté encendido."
        );
        error.estado = 0;
        return error;
    }

    function revisarSesion(estado) {
        if (estado === 401 && haySesion()) {
            sesionExpirada();
        }
    }

    // Petición que espera la respuesta (la página se detiene un momento).
    // Se usa para cargar datos antes de que la página los dibuje.
    function pedirSync(metodo, ruta, cuerpo, extra) {
        const xhr = new XMLHttpRequest();
        xhr.open(metodo, API_URL + ruta, false);

        const encabezados = crearEncabezados(extra);
        Object.keys(encabezados).forEach(function (nombre) {
            xhr.setRequestHeader(nombre, encabezados[nombre]);
        });

        try {
            xhr.send(cuerpo === undefined ? null : JSON.stringify(cuerpo));
        } catch (e) {
            throw errorConexion();
        }

        if (xhr.status === 0) {
            throw errorConexion();
        }

        if (xhr.status >= 400) {
            revisarSesion(xhr.status);
            throw crearError(xhr.status, xhr.responseText);
        }

        return xhr.responseText ? JSON.parse(xhr.responseText) : null;
    }

    // Petición normal (no detiene la página).
    async function pedir(metodo, ruta, cuerpo, extra) {
        let respuesta;

        try {
            respuesta = await fetch(API_URL + ruta, {
                method: metodo,
                headers: crearEncabezados(extra),
                body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
                keepalive: true
            });
        } catch (e) {
            throw errorConexion();
        }

        const texto = await respuesta.text();

        if (!respuesta.ok) {
            revisarSesion(respuesta.status);
            throw crearError(respuesta.status, texto);
        }

        return texto ? JSON.parse(texto) : null;
    }


    // ======================================
    // AVISO CUANDO LA BASE DE DATOS NO RESPONDE
    // ======================================

    function mostrarErrorConexion(error) {
        console.error("MAXORA:", error);

        const pintar = function () {
            if (document.getElementById("avisoConexionMaxora")) {
                return;
            }
            const aviso = document.createElement("div");
            aviso.id = "avisoConexionMaxora";
            aviso.textContent = error.message;
            aviso.style.cssText =
                "position:fixed;top:0;left:0;right:0;z-index:99999;padding:12px 16px;" +
                "background:#E63946;color:#fff;font:600 14px Arial,sans-serif;text-align:center;";
            document.body.appendChild(aviso);
        };

        if (document.body) {
            pintar();
        } else {
            document.addEventListener("DOMContentLoaded", pintar);
        }
    }


    // ======================================
    // PRODUCTOS
    // ======================================

    // Stock de cada producto cargado en la página: id -> { stock, nombre }
    const stockPorId = new Map();

    function aProducto(fila) {
        const producto = {
            id: String(fila.id),
            nombre: fila.nombre,
            precio: Number(fila.precio),
            imagen: fila.imagen || IMAGEN_SIN_FOTO,
            categoria: fila.categoria,
            origen: fila.origen
        };

        // Las páginas usan "descuento" solo cuando existe
        if (fila.descuento > 0) {
            producto.descuento = fila.descuento;
        }

        if (fila.precio_promocional !== null && fila.precio_promocional !== undefined) {
            producto.precioPromocional = Number(fila.precio_promocional);
        }

        if (fila.stock !== null && fila.stock !== undefined) {
            producto.stock = Number(fila.stock);
            stockPorId.set(producto.id, { stock: producto.stock, nombre: producto.nombre });
        }

        return producto;
    }

    function precioFinal(producto) {
        if (producto.precioPromocional) {
            return producto.precioPromocional;
        }
        if (producto.descuento) {
            return Number((producto.precio * (1 - producto.descuento / 100)).toFixed(2));
        }
        return producto.precio;
    }

    function esPaginaAdmin() {
        return /_admin_/i.test(window.location.pathname);
    }

    // filtros: { categoria, soloCatalogo, soloAdmin, conDescuento }
    function productosSync(filtros) {
        filtros = filtros || {};

        const partes = ["order=orden"];

        if (filtros.categoria) {
            partes.push("categoria=eq." + encodeURIComponent(filtros.categoria));
        }
        if (filtros.soloCatalogo) {
            partes.push("origen=eq.catalogo");
        }
        if (filtros.soloAdmin) {
            partes.push("origen=eq.admin");
        }
        if (filtros.conDescuento) {
            partes.push("descuento=gt.0");
        }

        try {
            return pedirSync("GET", "/productos?" + partes.join("&")).map(aProducto);
        } catch (error) {
            mostrarErrorConexion(error);
            return [];
        }
    }

    // datos: { nombre, precio, precioPromocional, descuento, categoria }
    function crearProductoSync(datos) {
        const filas = pedirSync(
            "POST",
            "/productos",
            {
                nombre: datos.nombre,
                precio: datos.precio,
                precio_promocional: datos.precioPromocional || null,
                descuento: datos.descuento || 0,
                imagen: datos.imagen || "",
                stock: Math.max(0, Math.floor(Number(datos.stock) || 0)),
                categoria: datos.categoria,
                origen: "admin"
            },
            { Prefer: "return=representation" }
        );
        return aProducto(filas[0]);
    }

    function eliminarProductoSync(id) {
        pedirSync("DELETE", "/productos?id=eq." + encodeURIComponent(id));
    }


    // ======================================
    // FAVORITOS Y CARRITO EN LA BASE DE DATOS
    // Las páginas siguen usando localStorage.getItem("favoritos")
    // y localStorage.setItem("carrito", ...). Aquí se redirigen a la API.
    // ======================================

    const cache = { favoritos: null, carrito: null };

    // Cola para que las peticiones se envíen en orden
    let cola = Promise.resolve();

    function encolar(tarea) {
        cola = cola.then(tarea).catch(function (error) {
            mostrarErrorConexion(error);
        });
        return cola;
    }

    function aElementoLista(producto) {
        return {
            id: producto.id,
            nombre: producto.nombre,
            precio: precioFinal(producto),
            precioOriginal: producto.precio,
            descuento: producto.descuento || 0,
            imagen: producto.imagen,
            categoria: producto.categoria
        };
    }

    function cargarLista(clave) {
        if (cache[clave] !== null) {
            return cache[clave];
        }

        try {
            if (clave === "favoritos") {
                cache.favoritos = pedirSync(
                    "GET",
                    "/favoritos?select=producto_id,productos(*)&order=agregado_en"
                )
                    .filter(function (fila) { return fila.productos; })
                    .map(function (fila) { return aElementoLista(aProducto(fila.productos)); });
            } else {
                cache.carrito = pedirSync(
                    "GET",
                    "/carrito_items?select=cantidad,productos(*)&order=agregado_en"
                )
                    .filter(function (fila) { return fila.productos; })
                    .map(function (fila) {
                        const elemento = aElementoLista(aProducto(fila.productos));
                        elemento.cantidad = fila.cantidad;
                        return elemento;
                    });
            }
        } catch (error) {
            mostrarErrorConexion(error);
            cache[clave] = [];
        }

        return cache[clave];
    }

    function cantidadDe(elemento) {
        return Math.max(1, Math.floor(Number(elemento && elemento.cantidad) || 1));
    }

    function sincronizarLista(clave, nuevaLista) {
        const anterior = cargarLista(clave);
        const lista = Array.isArray(nuevaLista) ? nuevaLista : [];
        cache[clave] = lista;

        const tabla = clave === "favoritos" ? "favoritos" : "carrito_items";
        const mapaAnterior = new Map(anterior.map(function (x) { return [String(x.id), x]; }));
        const mapaNuevo = new Map(lista.map(function (x) { return [String(x.id), x]; }));

        // Quitados
        mapaAnterior.forEach(function (elemento, id) {
            if (!mapaNuevo.has(id)) {
                encolar(function () {
                    return pedir("DELETE", "/" + tabla + "?producto_id=eq." + encodeURIComponent(id));
                });
            }
        });

        // Agregados o con otra cantidad
        mapaNuevo.forEach(function (elemento, id) {
            const previo = mapaAnterior.get(id);

            if (!previo) {
                const cuerpo = clave === "favoritos"
                    ? { producto_id: id }
                    : { producto_id: id, cantidad: cantidadDe(elemento) };

                encolar(function () {
                    return pedir("POST", "/" + tabla, cuerpo, {
                        Prefer: "resolution=merge-duplicates"
                    });
                });
            } else if (clave === "carrito" && cantidadDe(previo) !== cantidadDe(elemento)) {
                encolar(function () {
                    return pedir(
                        "PATCH",
                        "/carrito_items?producto_id=eq." + encodeURIComponent(id),
                        { cantidad: cantidadDe(elemento) }
                    );
                });
            }
        });
    }

    function esListaPersonal(clave) {
        return clave === "favoritos" || clave === "carrito";
    }

    prototipo.getItem = function (clave) {
        if (this !== almacenamiento || !esListaPersonal(String(clave)) || !haySesion()) {
            return obtenerOriginal.call(this, clave);
        }
        return JSON.stringify(cargarLista(String(clave)));
    };

    prototipo.setItem = function (clave, valor) {
        if (this !== almacenamiento || !esListaPersonal(String(clave)) || !haySesion()) {
            return guardarOriginal.call(this, clave, valor);
        }

        let lista = [];
        try {
            lista = JSON.parse(valor) || [];
        } catch (e) {
            lista = [];
        }
        sincronizarLista(String(clave), lista);
    };

    prototipo.removeItem = function (clave) {
        if (this !== almacenamiento || !esListaPersonal(String(clave)) || !haySesion()) {
            return eliminarOriginal.call(this, clave);
        }
        sincronizarLista(String(clave), []);
    };


    // ======================================
    // LOGIN Y PERFIL
    // ======================================

    async function iniciarSesion(correo, contrasena) {
        cerrarSesion();

        try {
            const respuesta = await pedir("POST", "/rpc/login", {
                correo: correo,
                contrasena: contrasena
            });
            guardarSesion(respuesta.token, respuesta.usuario);
            return respuesta.usuario;
        } catch (error) {
            if (error.estado === 403 || error.estado === 401) {
                error.message = "Correo o contraseña incorrectos.";
            }
            throw error;
        }
    }

    async function actualizarPerfil(datos) {
        const usuario = await pedir("POST", "/rpc/actualizar_perfil", {
            nombre: datos.nombre,
            telefono: datos.telefono || "",
            direccion: datos.direccion || ""
        });
        guardarSesion(obtenerToken(), usuario);
        return usuario;
    }


    // ======================================
    // CLIENTES (solo administrador)
    // ======================================

    function aCliente(fila) {
        return {
            id: String(fila.id),
            nombre: fila.nombre,
            correo: fila.correo,
            telefono: fila.telefono || "",
            direccion: fila.direccion || "",
            tipo: "cliente"
        };
    }

    function clientesSync() {
        try {
            return pedirSync("GET", "/clientes").map(aCliente);
        } catch (error) {
            mostrarErrorConexion(error);
            return [];
        }
    }

    function crearClienteSync(datos) {
        return aCliente(pedirSync("POST", "/rpc/crear_cliente", {
            nombre: datos.nombre,
            correo: datos.correo,
            contrasena: datos.contrasena,
            telefono: datos.telefono || "",
            direccion: datos.direccion || ""
        }));
    }

    function eliminarClienteSync(id) {
        pedirSync("POST", "/rpc/eliminar_cliente", { id: Number(id) });
    }


    // ======================================
    // COMPRA
    // Espera a que el carrito termine de guardarse y luego
    // descuenta el stock en la base de datos.
    // ======================================

    async function comprar() {
        if (!haySesion()) {
            throw new Error("Inicia sesión para finalizar tu compra.");
        }

        await cola;

        const resultado = await pedir("POST", "/rpc/comprar", {});

        // El servidor ya vació el carrito
        cache.carrito = [];

        return resultado;
    }


    // ======================================
    // STOCK EN LA VISTA DEL COMPRADOR
    // - Muestra "Disponibles: N" junto a cada botón de agregar al carrito.
    // - No deja agregar más piezas de las que hay.
    // ======================================

    const SELECTOR_AGREGAR = [
        ".agregar-carrito",
        "[data-accion=\"carrito\"]",
        "[data-carrito]",
        ".boton-agregar-busqueda",
        ".boton-carrito[data-id]"
    ].join(",");

    function idDeBoton(boton) {
        return String(boton.dataset.id || boton.dataset.carrito || "");
    }

    function cantidadEnCarrito(id) {
        let lista = [];
        try {
            lista = JSON.parse(window.localStorage.getItem("carrito")) || [];
        } catch (e) {
            lista = [];
        }
        const elemento = lista.find(function (x) { return String(x.id) === id; });
        return elemento ? (Number(elemento.cantidad) || 0) : 0;
    }

    function textoStock(stock) {
        if (stock <= 0) return "Agotado";
        if (stock === 1) return "¡Última pieza!";
        if (stock <= 2) return "¡Últimas " + stock + " piezas!";
        return "Disponibles: " + stock;
    }

    function pintarStock() {
        document.querySelectorAll(SELECTOR_AGREGAR).forEach(function (boton) {
            const datos = stockPorId.get(idDeBoton(boton));
            if (!datos) return;

            let etiqueta = boton.previousElementSibling;
            if (!etiqueta || !etiqueta.classList.contains("stock-maxora")) {
                etiqueta = document.createElement("p");
                etiqueta.className = "stock-maxora";
                boton.before(etiqueta);
            }

            const texto = textoStock(datos.stock);
            if (etiqueta.textContent !== texto) {
                etiqueta.textContent = texto;
            }
            etiqueta.classList.toggle("stock-bajo", datos.stock > 0 && datos.stock <= 2);
            etiqueta.classList.toggle("stock-agotado", datos.stock <= 0);

            if (datos.stock <= 0 && !boton.disabled) {
                boton.disabled = true;
                boton.title = "Producto agotado";
            }
        });
    }

    let toastTemporizador;

    function avisoStock(texto) {
        let toast = document.getElementById("toastStockMaxora");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "toastStockMaxora";
            document.body.appendChild(toast);
        }
        toast.textContent = texto;
        toast.classList.add("mostrar");
        clearTimeout(toastTemporizador);
        toastTemporizador = setTimeout(function () {
            toast.classList.remove("mostrar");
        }, 3200);
    }

    // Se revisa ANTES que el código de cada página (fase de captura)
    document.addEventListener("click", function (event) {
        const boton = event.target.closest(SELECTOR_AGREGAR + ",[data-accion=\"sumar\"]");
        if (!boton) return;

        const id = idDeBoton(boton);
        const datos = stockPorId.get(id);
        if (!datos) return;

        if (datos.stock <= 0) {
            event.preventDefault();
            event.stopImmediatePropagation();
            avisoStock("\"" + datos.nombre + "\" está agotado.");
            return;
        }

        if (cantidadEnCarrito(id) >= datos.stock) {
            event.preventDefault();
            event.stopImmediatePropagation();
            avisoStock(
                "Solo hay " + datos.stock + " pieza(s) de \"" + datos.nombre +
                "\" y ya están en tu carrito."
            );
        }
    }, true);

    function iniciarStock() {
        const estilos = document.createElement("style");
        estilos.textContent =
            ".stock-maxora{margin:6px 0 4px;font:600 13px Arial,sans-serif;color:#2a9d8f;}" +
            ".stock-maxora.stock-bajo{color:#e76f51;}" +
            ".stock-maxora.stock-agotado{color:#E63946;}" +
            "#toastStockMaxora{position:fixed;left:50%;bottom:24px;transform:translate(-50%,150%);" +
            "z-index:99999;max-width:90%;padding:12px 18px;border-radius:10px;background:#1d3557;" +
            "color:#fff;font:600 14px Arial,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);" +
            "opacity:0;transition:all .3s;}" +
            "#toastStockMaxora.mostrar{transform:translate(-50%,0);opacity:1;}";
        document.head.appendChild(estilos);

        pintarStock();

        // Volver a pintar cuando la página dibuje productos nuevos
        let pendiente = false;
        new MutationObserver(function () {
            if (pendiente) return;
            pendiente = true;
            requestAnimationFrame(function () {
                pendiente = false;
                pintarStock();
            });
        }).observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarStock);
    } else {
        iniciarStock();
    }


    // ======================================
    // FUNCIONES DISPONIBLES PARA LAS PÁGINAS
    // ======================================

    window.MaxoraAPI = {
        url: API_URL,
        haySesion: haySesion,
        iniciarSesion: iniciarSesion,
        cerrarSesion: cerrarSesion,
        actualizarPerfil: actualizarPerfil,
        esPaginaAdmin: esPaginaAdmin,
        productosSync: productosSync,
        crearProductoSync: crearProductoSync,
        eliminarProductoSync: eliminarProductoSync,
        clientesSync: clientesSync,
        crearClienteSync: crearClienteSync,
        eliminarClienteSync: eliminarClienteSync,
        comprar: comprar,
        pedir: pedir
    };

})();
