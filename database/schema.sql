-- =============================================
-- MONEYTRACK - Script de base de datos MySQL
-- =============================================

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS moneytrack_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE moneytrack_db;

-- =============================================
-- TABLA: usuarios
-- =============================================
CREATE TABLE IF NOT EXISTS usuarios (
    id             BIGINT       NOT NULL AUTO_INCREMENT,
    nombre         VARCHAR(100) NOT NULL,
    email          VARCHAR(150) NOT NULL UNIQUE,
    password       VARCHAR(255) NOT NULL,
    fecha_registro DATETIME     DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- TABLA: categorias
-- =============================================
CREATE TABLE IF NOT EXISTS categorias (
    id         BIGINT      NOT NULL AUTO_INCREMENT,
    nombre     VARCHAR(100) NOT NULL,
    tipo       ENUM('INGRESO','GASTO') NOT NULL,
    usuario_id BIGINT      NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_categoria_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- TABLA: movimientos
-- =============================================
CREATE TABLE IF NOT EXISTS movimientos (
    id           BIGINT         NOT NULL AUTO_INCREMENT,
    descripcion  VARCHAR(255),
    cantidad     DECIMAL(10,2)  NOT NULL,
    tipo         ENUM('INGRESO','GASTO') NOT NULL,
    fecha        DATE           NOT NULL,
    metodo_pago  ENUM('EFECTIVO','TARJETA','TRANSFERENCIA','OTRO'),
    categoria_id BIGINT,
    usuario_id   BIGINT         NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_movimiento_categoria FOREIGN KEY (categoria_id)
        REFERENCES categorias(id) ON DELETE SET NULL,
    CONSTRAINT fk_movimiento_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- TABLA: presupuestos
-- =============================================
CREATE TABLE IF NOT EXISTS presupuestos (
    id         BIGINT        NOT NULL AUTO_INCREMENT,
    mes        INT           NOT NULL CHECK (mes BETWEEN 1 AND 12),
    anio       INT           NOT NULL,
    limite     DECIMAL(10,2) NOT NULL,
    usuario_id BIGINT        NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uq_presupuesto_mes_anio_usuario UNIQUE (mes, anio, usuario_id),
    CONSTRAINT fk_presupuesto_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
