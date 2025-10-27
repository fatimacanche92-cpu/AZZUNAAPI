const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const { protect } = require('../middleware/authMiddleware');

/**
 * @swagger
 * components:
 *   schemas:
 *     Producto:
 *       type: object
 *       required:
 *         - nombre_producto
 *         - fk_usuario
 *       properties:
 *         id_producto:
 *           type: integer
 *           description: ID autogenerado del producto.
 *         nombre_producto:
 *           type: string
 *           description: Nombre del producto.
 *         descripcion:
 *           type: string
 *           description: Descripción detallada del producto.
 *         precio:
 *           type: number
 *           format: float
 *           description: Precio del producto.
 *         stock:
 *           type: integer
 *           description: Cantidad disponible en inventario.
 *         fk_usuario:
 *           type: integer
 *           description: ID del usuario propietario del producto.
 *         fecha_creacion:
 *           type: string
 *           format: date-time
 *           description: Fecha de creación del producto.
 *       example:
 *         id_producto: 1
 *         nombre_producto: "Ramo de Rosas Rojas"
 *         descripcion: "Espectacular ramo con 12 rosas rojas frescas."
 *         precio: 350.50
 *         stock: 15
 *         fk_usuario: 1
 *         fecha_creacion: "2025-10-27T10:00:00.000Z"
 */

/**
 * @swagger
 * tags:
 *   name: Productos
 *   description: API para la gestión de productos del inventario
 */

/**
 * @swagger
 * /api/productos:
 *   get:
 *     summary: Retorna la lista de todos los productos
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: La lista de productos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Producto'
 */
router.get('/', protect, productoController.getAllProductos);

/**
 * @swagger
 * /api/productos/{id}:
 *   get:
 *     summary: Obtiene un producto por su ID
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del producto
 *     responses:
 *       200:
 *         description: La descripción del producto por ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Producto'
 *       404:
 *         description: El producto no fue encontrado
 */
router.get('/:id', protect, productoController.getProductoById);

/**
 * @swagger
 * /api/productos:
 *   post:
 *     summary: Crea un nuevo producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Producto'
 *           example:
 *             nombre_producto: "Orquídea Blanca"
 *             descripcion: "Elegante orquídea en maceta de cerámica."
 *             precio: 750.00
 *             stock: 10
 *             fk_usuario: 1
 *     responses:
 *       201:
 *         description: Producto creado exitosamente.
 *       400:
 *         description: Datos de entrada inválidos.
 */
router.post('/', protect, productoController.createProducto);

/**
 * @swagger
 * /api/productos/{id}:
 *   put:
 *     summary: Actualiza un producto existente
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del producto a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Producto'
 *           example:
 *             nombre_producto: "Orquídea Phalaenopsis Blanca"
 *             descripcion: "Elegante orquídea Phalaenopsis en maceta de cerámica blanca."
 *             precio: 800.00
 *             stock: 8
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *       404:
 *         description: Producto no encontrado.
 */
router.put('/:id', protect, productoController.updateProducto);

/**
 * @swagger
 * /api/productos/{id}:
 *   delete:
 *     summary: Elimina un producto por su ID
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del producto a eliminar
 *     responses:
 *       200:
 *         description: Producto eliminado correctamente.
 *       400:
 *         description: No se puede eliminar el producto porque está referenciado.
 *       404:
 *         description: Producto no encontrado.
 */
router.delete('/:id', protect, productoController.deleteProducto);

module.exports = router;
