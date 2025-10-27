const { pool } = require('../config/db');

// Obtener todas las plataformas de redes sociales
exports.getAllPlataformas = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PLATAFORMAS ORDER BY nombre_plataforma');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor al obtener las plataformas', error });
  }
};
