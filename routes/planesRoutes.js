const express = require('express');
const router = express.Router();
const planesController = require('../controllers/planesController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Plan:
 *       type: object
 *       properties:
 *         id_plan:
 *           type: integer
 *           description: ID autogenerado del plan.
 *         nombre_plan:
 *           type: string
 *           description: Nombre del plan (ej. Básico, Premium).
 *         descripcion:
 *           type: string
 *           description: Descripción de lo que incluye el plan.
 *         precio_mensual:
 *           type: number
 *           format: float
 *           description: Costo mensual del plan.
 *         limite_productos:
 *           type: integer
 *           description: Número máximo de productos permitidos.
 *         limite_publicaciones:
 *           type: integer
 *           description: Número máximo de publicaciones permitidas.
 *       example:
 *         id_plan: 1
 *         nombre_plan: "Básico"
 *         descripcion: "Plan gratuito con límite de 10 productos y 5 publicaciones"
 *         precio_mensual: 0.00
 *         limite_productos: 10
 *         limite_publicaciones: 5
 */

/**
 * @swagger
 * tags:
 *   name: Planes
 *   description: API para gestionar los planes de suscripción
 */

/**
 * @swagger
 * /api/planes:
 *   get:
 *     summary: Retorna la lista de todos los planes de suscripción
 *     tags: [Planes]
 *     responses:
 *       200:
 *         description: La lista de planes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Plan'
 */
router.get('/', planesController.getAllPlanes);

/**
 * @swagger
 * /api/planes/{id}:
 *   get:
 *     summary: Obtiene un plan por su ID
 *     tags: [Planes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del plan
 *     responses:
 *       200:
 *         description: Información del plan encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Plan'
 *       404:
 *         description: El plan no fue encontrado
 */
router.get('/:id', planesController.getPlanById);

module.exports = router;
