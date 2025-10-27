const { pool } = require('../config/db');

// Obtener todos los planes de suscripción
exports.getAllPlanes = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PLANES ORDER BY precio_mensual');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor al obtener los planes', error });
  }
};

// Obtener un plan por su ID
exports.getPlanById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM PLANES WHERE id_plan = ?', [id]);
    if (rows.length <= 0) {
      return res.status(404).json({ message: 'Plan no encontrado' });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor al obtener el plan', error });
  }
};
