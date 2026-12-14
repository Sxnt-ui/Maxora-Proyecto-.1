-- ======================================
-- MAXORA - STOCK DE PRODUCTOS Y COMPRA
-- Se puede ejecutar en una base nueva (Docker lo hace solo)
-- o en una que ya está funcionando.
-- ======================================

ALTER TABLE api.productos
    ADD COLUMN IF NOT EXISTS stock int NOT NULL DEFAULT 0 CHECK (stock >= 0);

-- Productos actuales: entre 1 y 5 piezas cada uno
UPDATE api.productos
SET stock = 1 + (abs(hashtext(id)) % 5);


-- ======================================
-- FINALIZAR COMPRA (cliente o administrador con sesión)
-- POST /rpc/comprar
-- Revisa que haya piezas suficientes, descuenta el stock
-- y vacía el carrito del usuario. Si algo falla no cambia nada.
-- ======================================

CREATE OR REPLACE FUNCTION api.comprar()
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    v_usuario int := privado.usuario_actual();
    v_faltante record;
    v_piezas int;
BEGIN
    IF v_usuario IS NULL THEN
        RAISE EXCEPTION 'Inicia sesión para finalizar tu compra.' USING ERRCODE = 'P0001';
    END IF;

    -- Bloquear los productos del carrito mientras se compra
    PERFORM 1
    FROM api.productos p
    JOIN api.carrito_items c ON c.producto_id = p.id
    WHERE c.usuario_id = v_usuario
    ORDER BY p.id
    FOR UPDATE OF p;

    SELECT coalesce(sum(cantidad), 0) INTO v_piezas
    FROM api.carrito_items
    WHERE usuario_id = v_usuario;

    IF v_piezas = 0 THEN
        RAISE EXCEPTION 'Tu carrito está vacío.' USING ERRCODE = 'P0001';
    END IF;

    SELECT p.nombre, p.stock INTO v_faltante
    FROM api.carrito_items c
    JOIN api.productos p ON p.id = c.producto_id
    WHERE c.usuario_id = v_usuario
      AND c.cantidad > p.stock
    LIMIT 1;

    IF FOUND THEN
        IF v_faltante.stock = 0 THEN
            RAISE EXCEPTION 'El producto "%" está agotado. Quítalo del carrito para continuar.',
                v_faltante.nombre USING ERRCODE = 'P0001';
        END IF;
        RAISE EXCEPTION 'Solo hay % pieza(s) disponibles de "%". Ajusta la cantidad en tu carrito.',
            v_faltante.stock, v_faltante.nombre USING ERRCODE = 'P0001';
    END IF;

    UPDATE api.productos p
    SET stock = p.stock - c.cantidad
    FROM api.carrito_items c
    WHERE c.producto_id = p.id
      AND c.usuario_id = v_usuario;

    DELETE FROM api.carrito_items
    WHERE usuario_id = v_usuario;

    RETURN json_build_object('piezas', v_piezas);
END
$$;

REVOKE EXECUTE ON FUNCTION api.comprar() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION api.comprar() TO cliente_web, admin_web;

-- Avisar a la API (PostgREST) que hay columnas y funciones nuevas
NOTIFY pgrst, 'reload schema';
