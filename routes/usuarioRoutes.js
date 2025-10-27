const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         id_usuario:
 *           type: integer
 *           description: ID autogenerado del usuario.
 *         nombre_usuario:
 *           type: string
 *           description: Nombre del usuario o de la tienda.
 *         email:
 *           type: string
 *           format: email
 *           description: Correo electrónico único del usuario.
 *         rol:
 *           type: string
 *           enum: [admin, florista]
 *           description: Rol del usuario dentro del sistema.
 *         fk_plan:
 *           type: integer
 *           description: ID del plan de suscripción del usuario.
 *         fecha_registro:
 *           type: string
 *           format: date-time
 *           description: Fecha de registro del usuario.
 *       example:
 *         id_usuario: 1
 *         nombre_usuario: "FlorArte"
 *         email: "florarte@example.com"
 *         rol: "florista"
 *         fk_plan: 1
 *         fecha_registro: "2025-10-27T10:00:00.000Z"
 */

/**
 * @swagger
 * tags:
 *   name: Usuarios
 *   description: API para la autenticación y gestión de usuarios
 */

/**
 * @swagger
 * /api/usuarios/register:
 *   post:
 *     summary: Registra un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre_usuario
 *               - email
 *               - password
 *             properties:
 *               nombre_usuario:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *             example:
 *               nombre_usuario: "Florería La Rosa"
 *               email: "larosa@example.com"
 *               password: "passwordSegura123"
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente.
 *       400:
 *         description: Datos de entrada inválidos.
 *       409:
 *         description: El correo electrónico ya está registrado.
 */
router.post('/register', usuarioController.registerUsuario);

/**
 * @swagger
 * /api/usuarios/login:
 *   post:
 *     summary: Inicia sesión y retorna un token de autenticación
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *             example:
 *               email: "larosa@example.com"
 *               password: "passwordSegura123"
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso. Retorna el token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   description: Token JWT para autenticación.
 *       401:
 *         description: Credenciales inválidas.
 */
router.post('/login', usuarioController.loginUsuario);

/**
 * @swagger
 * /api/usuarios:
 *   get:
 *     summary: Retorna la lista de todos los usuarios (Ruta Protegida de ejemplo)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Usuario'
 *       401:
 *         description: No autorizado (token no provisto o inválido).
 */
router.get('/', usuarioController.getAllUsuarios);

module.exports = router;
