-- =============================================
-- MONEYTRACK - Datos de prueba
-- IMPORTANTE: Ejecutar DESPUÉS de schema.sql
-- La contraseña de ambos usuarios es: "123456"
-- =============================================

USE moneytrack_db;

-- Usuario de prueba
-- Contraseña original: 123456
-- Hash BCrypt generado con Spring Security
INSERT INTO usuarios (nombre, email, password) VALUES
('Joel Mendoza', 'joel@moneytrack.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh9i'),
('María García', 'maria@moneytrack.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh9i');

-- Categorías para el usuario 1 (Joel)
INSERT INTO categorias (nombre, tipo, usuario_id) VALUES
('Salario',       'INGRESO', 1),
('Freelance',     'INGRESO', 1),
('Alquiler',      'GASTO',   1),
('Alimentación',  'GASTO',   1),
('Transporte',    'GASTO',   1),
('Ocio',          'GASTO',   1),
('Salud',         'GASTO',   1),
('Ropa',          'GASTO',   1);

-- Movimientos del usuario 1 - Mayo 2026
INSERT INTO movimientos (descripcion, cantidad, tipo, fecha, metodo_pago, categoria_id, usuario_id) VALUES
('Nómina mayo',         2200.00, 'INGRESO', '2026-05-01', 'TRANSFERENCIA', 1, 1),
('Proyecto web cliente', 500.00, 'INGRESO', '2026-05-03', 'TRANSFERENCIA', 2, 1),
('Alquiler piso',        750.00, 'GASTO',   '2026-05-02', 'TRANSFERENCIA', 3, 1),
('Supermercado Mercadona',120.50, 'GASTO',  '2026-05-04', 'TARJETA',       4, 1),
('Gasolina',              55.00, 'GASTO',   '2026-05-06', 'TARJETA',       5, 1),
('Cine + cena',           45.00, 'GASTO',   '2026-05-08', 'EFECTIVO',      6, 1),
('Farmacia',              18.90, 'GASTO',   '2026-05-09', 'EFECTIVO',      7, 1),
('Supermercado DIA',      65.30, 'GASTO',   '2026-05-12', 'TARJETA',       4, 1),
('Camisetas',             39.99, 'GASTO',   '2026-05-14', 'TARJETA',       8, 1),
('Bus mensual',           40.00, 'GASTO',   '2026-05-15', 'TARJETA',       5, 1);

-- Movimientos del usuario 1 - Abril 2026
INSERT INTO movimientos (descripcion, cantidad, tipo, fecha, metodo_pago, categoria_id, usuario_id) VALUES
('Nómina abril',        2200.00, 'INGRESO', '2026-04-01', 'TRANSFERENCIA', 1, 1),
('Alquiler piso',        750.00, 'GASTO',   '2026-04-02', 'TRANSFERENCIA', 3, 1),
('Supermercado',         180.00, 'GASTO',   '2026-04-05', 'TARJETA',       4, 1),
('Transporte mes',        40.00, 'GASTO',   '2026-04-01', 'TARJETA',       5, 1),
('Médico privado',        60.00, 'GASTO',   '2026-04-10', 'EFECTIVO',      7, 1),
('Salida con amigos',     80.00, 'GASTO',   '2026-04-20', 'EFECTIVO',      6, 1);

-- Presupuesto para mayo 2026
INSERT INTO presupuestos (mes, anio, limite, usuario_id) VALUES
(5,  2026, 1200.00, 1),
(4,  2026, 1100.00, 1),
(3,  2026, 1000.00, 1);
