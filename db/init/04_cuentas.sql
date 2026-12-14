-- ======================================
-- MAXORA - CUENTAS INICIALES
-- Las contraseñas se guardan cifradas (bcrypt), nunca en texto plano.
-- Cámbialas antes de presentar el proyecto si lo deseas.
-- ======================================

INSERT INTO privado.usuarios (nombre, correo, telefono, direccion, contrasena_hash, tipo) VALUES
    ('Administrador',  'admin@gmail.com',  '',           '',                                      crypt('admin1234', gen_salt('bf')), 'admin'),
    ('Pepito',         'pepito@gmail.com', '',           '',                                      crypt('2244',      gen_salt('bf')), 'cliente'),
    ('María López',    'maria@gmail.com',  '5512345678', 'Av. Reforma 120, Col. Juárez, CDMX',    crypt('maria123',  gen_salt('bf')), 'cliente'),
    ('Carlos Ramírez', 'carlos@gmail.com', '3312345678', 'Calle Hidalgo 45, Centro, Guadalajara', crypt('carlos123', gen_salt('bf')), 'cliente'),
    ('Ana Torres',     'ana@gmail.com',    '8112345678', 'Av. Constitución 800, Monterrey',       crypt('ana123',    gen_salt('bf')), 'cliente');


-- Datos de ejemplo: favoritos y carrito de María
INSERT INTO api.favoritos (usuario_id, producto_id)
SELECT u.id, p.id
FROM privado.usuarios u
CROSS JOIN (VALUES ('5'), ('24'), ('64')) AS p (id)
WHERE u.correo = 'maria@gmail.com';

INSERT INTO api.carrito_items (usuario_id, producto_id, cantidad)
SELECT u.id, c.producto_id, c.cantidad
FROM privado.usuarios u
CROSS JOIN (VALUES ('24', 1), ('34', 2)) AS c (producto_id, cantidad)
WHERE u.correo = 'maria@gmail.com';
