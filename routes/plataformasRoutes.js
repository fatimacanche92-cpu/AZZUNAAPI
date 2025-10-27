const express = require('express');
const router = express.Router();
const plataformasController = require('../controllers/plataformasController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Plataforma:
 *       type: object
 *       properties:
 *         id_plataforma:
 *           type: integer
 *           description: ID autogenerado de la plataforma.
 *         nombre_plataforma:
 *           type: string
 *           description: Nombre de la red social (ej. Instagram, Facebook).
 *       example:
 *         id_plataforma: 1
 *         nombre_plataforma: "Instagram"
 */

/**
 * @swagger
 * tags:
 *   name: Plataformas
 *   description: API para gestionar las plataformas de redes sociales
 */

/**
 * @swagger
 * /api/plataformas:
 *   get:
 *     summary: Retorna la lista de todas las plataformas disponibles
 *     tags: [Plataformas]
 *     responses:
 *       200:
 *         description: La lista de plataformas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Plataforma'
 */
router.get('/', plataformasController.getAllPlataformas);

module.exports = router;
