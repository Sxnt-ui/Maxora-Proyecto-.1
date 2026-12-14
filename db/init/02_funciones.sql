-- ======================================
-- MAXORA - FUNCIONES DE LA API
-- Se llaman desde JavaScript con:
--   fetch("http://localhost:3000/rpc/<funcion>", { method: "POST", ... })
-- ======================================


-- ======================================
-- TOKEN DE SESIÓN (JWT firmado con app.jwt_secret)
-- ======================================

CREATE FUNCTION privado.base64_url(datos bytea)
RETURNS text
LANGUAGE sql
IMMUTABLE
AS $$
    SELECT translate(rtrim(replace(encode(datos, 'base64'), E'\n', ''), '='), '+/', '-_')
$$;

CREATE FUNCTION privado.firmar_jwt(contenido json)
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public, pg_temp
AS $$
    WITH partes AS (
        SELECT privado.base64_url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))
               || '.' ||
               privado.base64_url(convert_to(contenido::text, 'UTF8')) AS cuerpo
    )
    SELECT cuerpo || '.' ||
           privado.base64_url(hmac(cuerpo, current_setting('app.jwt_secret'), 'sha256'))
    FROM partes
$$;

CREATE FUNCTION privado.datos_publicos(u privado.usuarios)
RETURNS json
LANGUAGE sql
STABLE
AS $$
    SELECT json_build_object(
        'id', u.id,
        'nombre', u.nombre,
        'correo', u.correo,
        'telefono', u.telefono,
        'direccion', u.direccion,
        'tipo', u.tipo
    )
$$;


-- ======================================
-- INICIAR SESIÓN (todos)
-- Body: { "correo": "...", "contrasena": "..." }
-- Respuesta: { "token": "...", "usuario": { id, nombre, correo, ... } }
-- ======================================

CREATE FUNCTION api.login(correo text, contrasena text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    u privado.usuarios;
BEGIN
    SELECT * INTO u
    FROM privado.usuarios
    WHERE lower(usuarios.correo) = lower(trim(login.correo));

    IF NOT FOUND OR u.contrasena_hash <> crypt(login.contrasena, u.contrasena_hash) THEN
        RAISE EXCEPTION 'Correo o contraseña incorrectos.' USING ERRCODE = '28P01';
    END IF;

    RETURN json_build_object(
        'token', privado.firmar_jwt(json_build_object(
            'role', CASE u.tipo WHEN 'admin' THEN 'admin_web' ELSE 'cliente_web' END,
            'usuario_id', u.id,
            'exp', extract(epoch FROM now() + interval '8 hours')::bigint
        )),
        'usuario', privado.datos_publicos(u)
    );
END
$$;


-- ======================================
-- PERFIL (cliente y administrador con sesión)
-- ======================================

CREATE FUNCTION api.mi_perfil()
RETURNS json
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
    SELECT privado.datos_publicos(u)
    FROM privado.usuarios u
    WHERE u.id = privado.usuario_actual()
$$;

-- Body: { "nombre": "...", "telefono": "...", "direccion": "..." }
CREATE FUNCTION api.actualizar_perfil(nombre text, telefono text DEFAULT '', direccion text DEFAULT '')
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    u privado.usuarios;
BEGIN
    UPDATE privado.usuarios
    SET nombre    = trim(actualizar_perfil.nombre),
        telefono  = coalesce(trim(actualizar_perfil.telefono), ''),
        direccion = coalesce(trim(actualizar_perfil.direccion), '')
    WHERE id = privado.usuario_actual()
    RETURNING * INTO u;

    RETURN privado.datos_publicos(u);
END
$$;

-- Body: { "actual": "...", "nueva": "..." }
CREATE FUNCTION api.cambiar_contrasena(actual text, nueva text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
    IF length(coalesce(nueva, '')) < 4 THEN
        RAISE EXCEPTION 'La contraseña debe tener al menos 4 caracteres.' USING ERRCODE = '22023';
    END IF;

    UPDATE privado.usuarios
    SET contrasena_hash = crypt(nueva, gen_salt('bf'))
    WHERE id = privado.usuario_actual()
      AND contrasena_hash = crypt(actual, contrasena_hash);

    IF NOT FOUND THEN
        RAISE EXCEPTION 'La contraseña actual no es correcta.' USING ERRCODE = '28P01';
    END IF;
END
$$;


-- ======================================
-- ADMINISTRACIÓN DE CLIENTES (solo administrador)
-- GET  /clientes
-- POST /rpc/crear_cliente
-- POST /rpc/eliminar_cliente
-- ======================================

CREATE VIEW api.clientes AS
    SELECT id, nombre, correo, telefono, direccion, creado_en
    FROM privado.usuarios
    WHERE tipo = 'cliente'
    ORDER BY id;

-- Body: { "nombre", "correo", "contrasena", "telefono", "direccion" }
CREATE FUNCTION api.crear_cliente(
    nombre text,
    correo text,
    contrasena text,
    telefono text DEFAULT '',
    direccion text DEFAULT ''
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    u privado.usuarios;
BEGIN
    IF length(coalesce(contrasena, '')) < 4 THEN
        RAISE EXCEPTION 'La contraseña debe tener al menos 4 caracteres.' USING ERRCODE = '22023';
    END IF;

    IF EXISTS (SELECT 1 FROM privado.usuarios x WHERE lower(x.correo) = lower(trim(crear_cliente.correo))) THEN
        RAISE EXCEPTION 'Ya existe una cuenta registrada con ese correo.' USING ERRCODE = '23505';
    END IF;

    INSERT INTO privado.usuarios (nombre, correo, telefono, direccion, contrasena_hash, tipo)
    VALUES (
        trim(crear_cliente.nombre),
        lower(trim(crear_cliente.correo)),
        coalesce(trim(crear_cliente.telefono), ''),
        coalesce(trim(crear_cliente.direccion), ''),
        crypt(crear_cliente.contrasena, gen_salt('bf')),
        'cliente'
    )
    RETURNING * INTO u;

    RETURN privado.datos_publicos(u);
END
$$;

-- Body: { "id": 5 }
CREATE FUNCTION api.eliminar_cliente(id int)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
    DELETE FROM privado.usuarios u
    WHERE u.id = eliminar_cliente.id
      AND u.tipo = 'cliente';

    IF NOT FOUND THEN
        RAISE EXCEPTION 'El cliente no existe.' USING ERRCODE = 'P0002';
    END IF;
END
$$;


-- ======================================
-- PERMISOS DE LAS FUNCIONES
-- ======================================

GRANT EXECUTE ON FUNCTION api.login(text, text) TO web_anon;

GRANT EXECUTE ON FUNCTION api.mi_perfil() TO cliente_web, admin_web;
GRANT EXECUTE ON FUNCTION api.actualizar_perfil(text, text, text) TO cliente_web, admin_web;
GRANT EXECUTE ON FUNCTION api.cambiar_contrasena(text, text) TO cliente_web, admin_web;

GRANT SELECT ON api.clientes TO admin_web;
GRANT EXECUTE ON FUNCTION api.crear_cliente(text, text, text, text, text) TO admin_web;
GRANT EXECUTE ON FUNCTION api.eliminar_cliente(int) TO admin_web;
