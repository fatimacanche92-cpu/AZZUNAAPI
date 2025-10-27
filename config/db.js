const mysql = require('mysql2/promise');
require('dotenv').config();

// Crear un "pool" de conexiones para reutilizarlas y mejorar el rendimiento
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Función para probar la conexión
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conexión exitosa a la base de datos AZZUNA_DB');
    connection.release(); // Devuelve la conexión al pool
  } catch (error) {
    console.error('❌ Error al conectar con la base de datos:', error.message);
    // Si la base de datos no existe, el error es útil
    if (error.code === 'ER_BAD_DB_ERROR') {
        console.error('Asegúrate de que la base de datos \'AZZUNA_DB\' exista.');
    }
    // Si las credenciales son incorrectas
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
        console.error('Credenciales de la base de datos incorrectas. Revisa el archivo .env');
    }
  }
}

// Exportamos el pool y la función de prueba
module.exports = {
  pool,
  testConnection
};
