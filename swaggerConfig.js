const swaggerJsdoc = require('swagger-jsdoc');

const sqlSchema = `
-- ==========================================================
-- 🌸 PROYECTO AZZUNA - BASE DE DATOS INTEGRADA
-- ==========================================================

-- 1️⃣ MÓDULO DE SEGURIDAD (Usuarios)
CREATE TABLE USUARIOS (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'florista') DEFAULT 'florista',
    fk_plan INT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2️⃣ PLANES DE SUSCRIPCIÓN
CREATE TABLE PLANES (
    id_plan INT AUTO_INCREMENT PRIMARY KEY,
    nombre_plan VARCHAR(50) NOT NULL,
    descripcion TEXT,
    precio_mensual DECIMAL(10,2),
    limite_productos INT,
    limite_publicaciones INT
);

ALTER TABLE USUARIOS ADD CONSTRAINT fk_plan_usuario
FOREIGN KEY (fk_plan) REFERENCES PLANES(id_plan);

-- 3️⃣ INVENTARIO DE PRODUCTOS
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

-- 4️⃣ MOVIMIENTOS DE INVENTARIO
CREATE TABLE MOVIMIENTOS (
    id_movimiento INT AUTO_INCREMENT PRIMARY KEY,
    tipo ENUM('entrada','salida') NOT NULL,
    cantidad INT NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    fk_producto INT NOT NULL,
    FOREIGN KEY (fk_producto) REFERENCES PRODUCTOS(id_producto)
);

-- 5️⃣ PLATAFORMAS / REDES SOCIALES
CREATE TABLE PLATAFORMAS (
    id_plataforma INT AUTO_INCREMENT PRIMARY KEY,
    nombre_plataforma VARCHAR(50) NOT NULL UNIQUE
);

-- 6️⃣ IMÁGENES
CREATE TABLE IMAGENES (
    id_imagen INT AUTO_INCREMENT PRIMARY KEY,
    url_imagen VARCHAR(255) NOT NULL,
    tipo ENUM('original','generada') NOT NULL,
    fk_original INT NULL,
    fk_producto INT NOT NULL,
    FOREIGN KEY (fk_original) REFERENCES IMAGENES(id_imagen),
    FOREIGN KEY (fk_producto) REFERENCES PRODUCTOS(id_producto)
);

-- 7️⃣ PUBLICACIONES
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

-- 8️⃣ MÉTRICAS
CREATE TABLE METRICAS (
    id_metrica INT AUTO_INCREMENT PRIMARY KEY,
    fk_usuario INT NOT NULL,
    productos_publicados INT DEFAULT 0,
    total_vistas INT DEFAULT 0,
    publicaciones_realizadas INT DEFAULT 0,
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (fk_usuario) REFERENCES USUARIOS(id_usuario)
);
`;

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Azzuna API',
      version: '1.0.0',
      description: `API para la gestión de floristerías - Proyecto Azzuna. Incluye seguridad, inventario, publicaciones y más.
### Esquema de la Base de Datos (AZZUNA_DB)
\
\
sql
${sqlSchema}
\
\
`,
      contact: {
        name: 'Fatima Delgado',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de Desarrollo'
      },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: "Para acceder a las rutas protegidas, debes iniciar sesión para obtener un token y añadirlo a las cabeceras de tus peticiones en el formato: 'Bearer {token}'."
            }
        }
    },
  },
  apis: ['./routes/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = specs;