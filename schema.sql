-- ==========================================================
-- 🌸 PROYECTO AZZUNA - BASE DE DATOS INTEGRADA
-- Incluye:
-- Seguridad, Inventario, Redes, Fotos, Vistas, Seguimiento,
-- Entradas/Salidas, Imagen original + generadas,
-- Planes de suscripción y Métricas
-- ==========================================================

DROP DATABASE IF EXISTS AZZUNA_DB;
CREATE DATABASE AZZUNA_DB;
USE AZZUNA_DB;

-- ==========================================================
-- 1️⃣ MÓDULO DE SEGURIDAD (Usuarios)
-- ==========================================================
CREATE TABLE USUARIOS (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'florista') DEFAULT 'florista',
    fk_plan INT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================
-- 2️⃣ PLANES DE SUSCRIPCIÓN (Acceso a funciones)
-- ==========================================================
CREATE TABLE PLANES (
    id_plan INT AUTO_INCREMENT PRIMARY KEY,
    nombre_plan VARCHAR(50) NOT NULL,
    descripcion TEXT,
    precio_mensual DECIMAL(10,2),
    limite_productos INT,
    limite_publicaciones INT
);

-- Relacionar usuarios con planes
ALTER TABLE USUARIOS ADD CONSTRAINT fk_plan_usuario
FOREIGN KEY (fk_plan) REFERENCES PLANES(id_plan);

-- ==========================================================
-- 3️⃣ INVENTARIO DE PRODUCTOS
-- ==========================================================
CREATE TABLE PRODUCTOS (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre_producto VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2),
    stock INT DEFAULT 0,
    fk_usuario INT NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (fk_usuario) REFERENCES USUARIOS(id_usuario)
);

-- ==========================================================
-- 4️⃣ MOVIMIENTOS DE INVENTARIO (Entradas / Salidas)
-- ==========================================================
CREATE TABLE MOVIMIENTOS (
    id_movimiento INT AUTO_INCREMENT PRIMARY KEY,
    tipo ENUM('entrada','salida') NOT NULL,
    cantidad INT NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    fk_producto INT NOT NULL,
    FOREIGN KEY (fk_producto) REFERENCES PRODUCTOS(id_producto)
);

-- ==========================================================
-- 5️⃣ PLATAFORMAS / REDES SOCIALES
-- ==========================================================
CREATE TABLE PLATAFORMAS (
    id_plataforma INT AUTO_INCREMENT PRIMARY KEY,
    nombre_plataforma VARCHAR(50) NOT NULL UNIQUE
);

-- ==========================================================
-- 6️⃣ IMÁGENES (Original + 4 generadas)
-- ==========================================================
CREATE TABLE IMAGENES (
    id_imagen INT AUTO_INCREMENT PRIMARY KEY,
    url_imagen VARCHAR(255) NOT NULL,
    tipo ENUM('original','generada') NOT NULL,
    fk_original INT NULL, -- Para relacionar generadas con su original
    fk_producto INT NOT NULL,
    FOREIGN KEY (fk_original) REFERENCES IMAGENES(id_imagen),
    FOREIGN KEY (fk_producto) REFERENCES PRODUCTOS(id_producto)
);

-- ==========================================================
-- 7️⃣ PUBLICACIONES (Seguimiento y vistas)
-- ==========================================================
CREATE TABLE PUBLICACIONES (
    id_publicacion INT AUTO_INCREMENT PRIMARY KEY,
    fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    url_post VARCHAR(255),
    vistas INT DEFAULT 0,
    seguimiento VARCHAR(100),
    fk_imagen INT NOT NULL,
    fk_plataforma INT NOT NULL,
    fk_usuario INT NOT NULL,
    FOREIGN KEY (fk_imagen) REFERENCES IMAGENES(id_imagen),
    FOREIGN KEY (fk_plataforma) REFERENCES PLATAFORMAS(id_plataforma),
    FOREIGN KEY (fk_usuario) REFERENCES USUARIOS(id_usuario)
);

-- ==========================================================
-- 8️⃣ MÉTRICAS (Actividad de usuarios y desempeño)
-- ==========================================================
CREATE TABLE METRICAS (
    id_metrica INT AUTO_INCREMENT PRIMARY KEY,
    fk_usuario INT NOT NULL,
    productos_publicados INT DEFAULT 0,
    total_vistas INT DEFAULT 0,
    publicaciones_realizadas INT DEFAULT 0,
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (fk_usuario) REFERENCES USUARIOS(id_usuario)
);
