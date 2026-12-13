/* ==========================================
   MAXORA - DATOS INDEPENDIENTES POR CUENTA
   Se carga antes de los demás JavaScript.
   Aísla favoritos y carrito por usuario.
========================================== */

(function () {
    "use strict";

    const almacenamiento = window.localStorage;
    const prototipo = Storage.prototype;

    // Conservar los métodos originales para evitar recursión.
    const obtenerOriginal = prototipo.getItem;
    const guardarOriginal = prototipo.setItem;
    const eliminarOriginal = prototipo.removeItem;

    function obtenerEspacio() {
        const tipo = obtenerOriginal.call(almacenamiento, "tipoUsuarioActivo");
        const correo = obtenerOriginal.call(almacenamiento, "usuarioActivo");

        if (tipo === "cliente" && correo) {
            const id = obtenerOriginal.call(almacenamiento, "idUsuarioActivo");
            const identificador = id || correo.trim().toLowerCase();
            return "cliente:" + encodeURIComponent(identificador);
        }

        if (tipo === "admin" && correo) {
            return "administrador";
        }

        return "invitado";
    }

    function esDatoPersonalizado(clave) {
        return clave === "favoritos" || clave === "carrito";
    }

    function clavePersonalizada(clave) {
        return "maxora:" + obtenerEspacio() + ":" + clave;
    }

    function migrarDatosAntiguos(clave, destino) {
        const tipo = obtenerOriginal.call(almacenamiento, "tipoUsuarioActivo");
        const correo = obtenerOriginal.call(almacenamiento, "usuarioActivo");

        // Solo migrar datos anteriores a una cuenta de cliente real.
        if (tipo !== "cliente" || !correo) {
            return;
        }

        const marca = "maxora:migracion:" + clave;
        const yaMigrado = obtenerOriginal.call(almacenamiento, marca);

        if (yaMigrado === "1") {
            return;
        }

        const actual = obtenerOriginal.call(almacenamiento, destino);
        const anterior = obtenerOriginal.call(almacenamiento, clave);

        if (actual === null && anterior !== null) {
            guardarOriginal.call(almacenamiento, destino, anterior);
            eliminarOriginal.call(almacenamiento, clave);
        }

        guardarOriginal.call(almacenamiento, marca, "1");
    }

    prototipo.getItem = function (clave) {
        if (this !== almacenamiento || !esDatoPersonalizado(String(clave))) {
            return obtenerOriginal.call(this, clave);
        }

        const destino = clavePersonalizada(String(clave));
        migrarDatosAntiguos(String(clave), destino);

        return obtenerOriginal.call(almacenamiento, destino);
    };

    prototipo.setItem = function (clave, valor) {
        if (this !== almacenamiento || !esDatoPersonalizado(String(clave))) {
            return guardarOriginal.call(this, clave, valor);
        }

        return guardarOriginal.call(
            almacenamiento,
            clavePersonalizada(String(clave)),
            valor
        );
    };

    prototipo.removeItem = function (clave) {
        if (this !== almacenamiento || !esDatoPersonalizado(String(clave))) {
            return eliminarOriginal.call(this, clave);
        }

        return eliminarOriginal.call(almacenamiento, clavePersonalizada(String(clave)));
    };

})();
