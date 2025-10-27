const { pool } = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTRAR UN NUEVO USUARIO
exports.registerUsuario = async (req, res) => {
  try {
    const { nombre_usuario, email, password, rol = 'florista', fk_plan = 1 } = req.body;

    if (!nombre_usuario || !email || !password) {
      return res.status(400).json({ message: 'Nombre, email y contraseña son requeridos.' });
    }

    const [existingUser] = await pool.query('SELECT email FROM USUARIOS WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      return res.status(409).json({ message: 'El correo electrónico ya está registrado.' });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
      'INSERT INTO USUARIOS (nombre_usuario, email, password_hash, rol, fk_plan) VALUES (?, ?, ?, ?, ?)',
      [nombre_usuario, email, password_hash, rol, fk_plan]
    );

    const newUser = {
      id_usuario: result.insertId,
      nombre_usuario,
      email,
      rol,
      fk_plan
    };

    res.status(201).json({ message: 'Usuario registrado exitosamente', usuario: newUser });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor al registrar el usuario', error });
  }
};

// INICIAR SESIÓN (LOGIN)
exports.loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña son requeridos.' });
    }

    const [users] = await pool.query('SELECT * FROM USUARIOS WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const usuario = users[0];

    const isMatch = await bcrypt.compare(password, usuario.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const payload = {
      id: usuario.id_usuario,
      rol: usuario.rol
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '1d'
    });

    res.status(200).json({
      message: 'Inicio de sesión exitoso',
      token: token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nombre_usuario: usuario.nombre_usuario,
        email: usuario.email,
        rol: usuario.rol
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor al iniciar sesión', error });
  }
};

// OBTENER TODOS LOS USUARIOS
exports.getAllUsuarios = async (req, res) => {
    try {
      const [rows] = await pool.query('SELECT id_usuario, nombre_usuario, email, rol, fk_plan, fecha_registro FROM USUARIOS');
      res.status(200).json(rows);
    } catch (error) {
      res.status(500).json({ message: 'Error en el servidor', error });
    }
  };
