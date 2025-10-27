const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

const protect = async (req, res, next) => {
  let token;

  // 1. Verificar si el token existe y tiene el formato 'Bearer <token>'
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 2. Obtener el token del encabezado
      token = req.headers.authorization.split(' ')[1];

      // 3. Verificar y decodificar el token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Obtener el usuario de la BD (sin la contraseña) y adjuntarlo al objeto 'req'
      // Esto hace que los datos del usuario estén disponibles en todas las rutas protegidas
      const [rows] = await pool.query('SELECT id_usuario, nombre_usuario, email, rol FROM USUARIOS WHERE id_usuario = ?', [decoded.id]);
      
      if (rows.length === 0) {
        return res.status(401).json({ message: 'No autorizado, usuario no encontrado.' });
      }
      req.user = rows[0];

      next(); // Continuar a la siguiente función (el controlador)
    } catch (error) {
      return res.status(401).json({ message: 'No autorizado, token inválido.' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'No autorizado, no se proporcionó un token.' });
  }
};

module.exports = { protect };