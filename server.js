const express = require('express');
require('dotenv').config();
const { testConnection } = require('./config/db');

// Swagger
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./swaggerConfig');

// Importar rutas
const productoRoutes = require('./routes/productoRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const planesRoutes = require('./routes/planesRoutes');
const plataformasRoutes = require('./routes/plataformasRoutes');

// Inicializar la aplicación Express
const app = express();

// Middleware para parsear JSON en el cuerpo de las peticiones
app.use(express.json());

// Probar la conexión a la base de datos al iniciar
testConnection();

// Ruta principal de la API
app.get('/api', (req, res) => {
  res.json({ message: '🎉 ¡Bienvenido a la API de AZZUNA! 🌸' });
});

// Servir la documentación de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Usar las rutas de la API
app.use('/api/productos', productoRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/planes', planesRoutes);
app.use('/api/plataformas', plataformasRoutes);

// Iniciar el servidor
const PORT = process.env.API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
  console.log(`📘 Documentación de la API disponible en http://localhost:${PORT}/api-docs`);
});
