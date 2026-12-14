// ======================================
// ADMINISTRACIÓN DE CATEGORÍA - MAXORA
// ======================================

(function () {
    const tipo = localStorage.getItem("tipoUsuarioActivo");
    const correo = localStorage.getItem("usuarioActivo");
    if (tipo !== "admin" || correo !== "admin@gmail.com") {
        alert("Acceso restringido. Inicia sesión como administrador.");
        window.location.replace("Login_maxora.html");
        return;
    }

    const categoria = 'Electrodomésticos';
    const formulario = document.getElementById("formularioProductoAdmin");
    const panel = document.getElementById("formularioProductoContenedor");
    const abrir = document.getElementById("abrirFormularioProducto");
    const cerrar = document.getElementById("cerrarFormularioProducto");
    const cancelar = document.getElementById("cancelarProductoAdmin");
    const selectPromo = document.getElementById("adminTienePromocion");
    const campoPromo = document.getElementById("campoPrecioPromo");
    const precioPromo = document.getElementById("adminPrecioPromocional");
    const mensaje = document.getElementById("mensajeProductoAdmin");
    const contenedor = document.getElementById("productosAdminAgregados");
    const notificacion = document.getElementById("notificacion");
    const icono = notificacion.querySelector(".icono-notificacion");
    const titulo = document.getElementById("tituloNotificacion");
    const texto = document.getElementById("textoNotificacion");
    const cerrarNotificacion = document.getElementById("cerrarNotificacion");
    let temporizador;

    // Productos creados por el administrador, guardados en la base de datos
    let productosAdmin = null;
    function leer() { if (!productosAdmin) productosAdmin = MaxoraAPI.productosSync({ categoria, soloAdmin: true }); return productosAdmin.slice(); }
    function recargar() { productosAdmin = null; }
    function precio(valor) { return Number(valor).toLocaleString("es-MX", {minimumFractionDigits:2, maximumFractionDigits:2}); }
    function escapar(valor) { return String(valor).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c])); }

    function avisar(encabezado, detalle, tipoAviso) {
        notificacion.classList.remove("eliminado");
        icono.textContent = tipoAviso === "eliminado" ? "×" : "✓";
        if (tipoAviso === "eliminado") notificacion.classList.add("eliminado");
        titulo.textContent = encabezado;
        texto.textContent = detalle;
        notificacion.classList.add("mostrar");
        clearTimeout(temporizador);
        temporizador = setTimeout(() => notificacion.classList.remove("mostrar"), 3600);
    }
    cerrarNotificacion.addEventListener("click", () => { notificacion.classList.remove("mostrar"); clearTimeout(temporizador); });

    function ocultarFormulario() { panel.hidden = true; formulario.reset(); campoPromo.hidden = true; precioPromo.required = false; mensaje.textContent = ""; }
    abrir.addEventListener("click", () => { panel.hidden = false; document.getElementById("adminNombreProducto").focus(); });
    cerrar.addEventListener("click", ocultarFormulario);
    cancelar.addEventListener("click", ocultarFormulario);
    selectPromo.addEventListener("change", () => { const activa = selectPromo.value === "si"; campoPromo.hidden = !activa; precioPromo.required = activa; if (!activa) precioPromo.value = ""; });

    function obtenerFavoritos() { return JSON.parse(localStorage.getItem("favoritos")) || []; }
    function guardarFavoritos(lista) { localStorage.setItem("favoritos", JSON.stringify(lista)); }

    function renderizar() {
        const lista = leer().filter(p => p.categoria === categoria);
        contenedor.innerHTML = "";
        if (!lista.length) return;
        const subtitulo = document.createElement("h3");
        subtitulo.textContent = "Productos agregados por administración";
        contenedor.appendChild(subtitulo);
        const rejilla = document.createElement("div");
        rejilla.className = "productos";
        lista.forEach(p => {
            if (typeof productos !== "undefined" && !productos.some(x => String(x.id) === String(p.id))) productos.push(p);
            const final = Number(p.precioPromocional || p.precio);
            const descuento = p.precioPromocional ? Math.round((1-final/Number(p.precio))*100) : 0;
            const fav = obtenerFavoritos().some(x => String(x.id) === String(p.id));
            const tarjeta = document.createElement("article");
            tarjeta.className = "producto producto-admin-nuevo";
            tarjeta.innerHTML = `<div class="imagen-producto"><div class="tarjeta-sin-imagen"><strong>MAXORA</strong><span>PRODUCTO NUEVO</span></div>${descuento ? `<span class="etiqueta-descuento">-${descuento}%</span>` : ""}</div><div class="informacion-producto"><span class="categoria-producto">${escapar(categoria)}</span><h3>${escapar(p.nombre)}</h3>${descuento ? `<p class="precio-anterior">$${precio(p.precio)} MXN</p>` : ""}<div class="fila-precio-favorito"><p class="precio">$${precio(final)} MXN</p><button type="button" class="boton-favorito ${fav ? "activo" : ""}" data-favorito="${escapar(p.id)}" title="${fav ? "Quitar de favoritos" : "Agregar a favoritos"}">${fav ? "♥" : "♡"}</button></div><button type="button" class="agregar-carrito" data-carrito="${escapar(p.id)}">🛒 Agregar al carrito</button><button type="button" class="quitar-producto-admin" data-eliminar="${escapar(p.id)}">Eliminar producto</button></div>`;
            rejilla.appendChild(tarjeta);
        });
        contenedor.appendChild(rejilla);
    }

    formulario.addEventListener("submit", event => {
        event.preventDefault();
        const nombre = document.getElementById("adminNombreProducto").value.trim();
        const regular = Number(document.getElementById("adminPrecioProducto").value);
        const stock = Number(document.getElementById("adminStockProducto").value);
        const tienePromo = selectPromo.value === "si";
        const promo = Number(precioPromo.value);
        if (!nombre || !Number.isFinite(regular) || regular <= 0) { mensaje.textContent = "Verifica el nombre y el precio regular."; return; }
        if (!Number.isInteger(stock) || stock < 0) { mensaje.textContent = "El stock debe ser un número entero de 0 o más."; return; }
        if (tienePromo && (!Number.isFinite(promo) || promo <= 0 || promo >= regular)) { mensaje.textContent = "El precio promocional debe ser menor al precio regular."; return; }
        let nuevo;
        try {
            nuevo = MaxoraAPI.crearProductoSync({nombre, precio:regular, precioPromocional:tienePromo?promo:null, descuento:tienePromo?Math.round((1-promo/regular)*100):0, stock, categoria});
        } catch (error) { mensaje.textContent = error.message; return; }
        recargar();
        if (typeof productos !== "undefined" && !productos.some(p => String(p.id) === String(nuevo.id))) productos.push(nuevo);
        ocultarFormulario(); renderizar();
        avisar("¡Producto agregado!", `${nombre} ya forma parte de ${categoria}.`, "agregado");
    });

    contenedor.addEventListener("click", event => {
        const favBtn = event.target.closest("[data-favorito]");
        if (favBtn) {
            const id = favBtn.dataset.favorito; const p = leer().find(x => String(x.id) === String(id)); if (!p) return;
            const favs = obtenerFavoritos(); const index = favs.findIndex(x => String(x.id) === String(id));
            if (index < 0) { favs.push({id:p.id,nombre:p.nombre,precio:Number(p.precioPromocional||p.precio),imagen:"",categoria}); avisar("¡Agregado a favoritos!",p.nombre,"agregado"); }
            else { favs.splice(index,1); avisar("¡Eliminado de favoritos!",p.nombre,"eliminado"); }
            guardarFavoritos(favs); renderizar(); return;
        }
        const carritoBtn = event.target.closest("[data-carrito]");
        if (carritoBtn) {
            const id = carritoBtn.dataset.carrito; const p = leer().find(x => String(x.id) === String(id)); if (!p) return;
            const lista = JSON.parse(localStorage.getItem("carrito")) || []; const item = lista.find(x => String(x.id) === String(id)); const final = Number(p.precioPromocional||p.precio);
            if (item) { item.cantidad = (Number(item.cantidad)||0)+1; item.precio=final; } else lista.push({id:p.id,nombre:p.nombre,precio:final,imagen:"",cantidad:1,categoria});
            localStorage.setItem("carrito",JSON.stringify(lista)); avisar("¡Agregado al carrito!",p.nombre,"agregado"); return;
        }
        const eliminar = event.target.closest("[data-eliminar]");
        if (eliminar) {
            const id = eliminar.dataset.eliminar; const p = leer().find(x => String(x.id) === String(id)); if (!p) return;
            try { MaxoraAPI.eliminarProductoSync(id); } catch (error) { avisar("No se pudo eliminar", error.message, "eliminado"); return; }
            recargar(); guardarFavoritos(obtenerFavoritos().filter(x => String(x.id) !== String(id)));
            if (typeof productos !== "undefined") { const i=productos.findIndex(x=>String(x.id)===String(id)); if(i>=0) productos.splice(i,1); }
            renderizar(); avisar("¡Producto eliminado!",`${p.nombre} se eliminó de ${categoria}.`,"eliminado");
        }
    });

    renderizar();
})();
