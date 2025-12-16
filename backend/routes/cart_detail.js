/**
 * @swagger
 * tags:
 *   name: Carrito Detalle
 *   description: Endpoints para manejar los productos dentro del carrito
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CarritoDetalle:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         id_carrito:
 *           type: integer
 *           example: 3
 *         id_producto:
 *           type: integer
 *           example: 12
 *         cantidad:
 *           type: integer
 *           example: 4
 */

/**
 * @swagger
 * /api/cart-details:
 *   post:
 *     summary: Agregar un producto al carrito
 *     tags: [Carrito Detalle]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id_carrito
 *               - id_producto
 *               - cantidad
 *             properties:
 *               id_carrito:
 *                 type: integer
 *                 example: 1
 *               id_producto:
 *                 type: integer
 *                 example: 5
 *               cantidad:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       201:
 *         description: Producto agregado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CarritoDetalle'
 *       400:
 *         description: Datos incompletos o cantidad inválida
 *       404:
 *         description: Carrito o producto no encontrado
 */

/**
 * @swagger
 * /api/cart-details/{id_detalle}:
 *   put:
 *     summary: Actualizar la cantidad de un producto en el carrito
 *     tags: [Carrito Detalle]
 *     parameters:
 *       - in: path
 *         name: id_detalle
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del detalle del carrito
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cantidad
 *             properties:
 *               cantidad:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Cantidad actualizada correctamente
 *       400:
 *         description: Cantidad inválida o carrito inactivo
 *       404:
 *         description: Detalle no encontrado
 */

/**
 * @swagger
 * /api/cart-details/{id_detalle}:
 *   delete:
 *     summary: Eliminar un producto del carrito
 *     tags: [Carrito Detalle]
 *     parameters:
 *       - in: path
 *         name: id_detalle
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del detalle del carrito
 *     responses:
 *       200:
 *         description: Producto eliminado del carrito
 *       400:
 *         description: Carrito inactivo
 *       404:
 *         description: Detalle no encontrado
 */

/**
 * @swagger
 * /api/cart-details/carrito/{id_carrito}:
 *   get:
 *     summary: Obtener los productos dentro de un carrito
 *     tags: [Carrito Detalle]
 *     parameters:
 *       - in: path
 *         name: id_carrito
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del carrito
 *     responses:
 *       200:
 *         description: Lista de productos del carrito
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CarritoDetalle'
 *       400:
 *         description: Carrito inactivo
 *       404:
 *         description: Carrito no encontrado
 */

const express = require("express");
const router = express.Router();
const {
  addToCarrito,
  updateCantidad,
  removeFromCarrito,
  getDetallesByCarrito,
} = require("../controllers/Carrito_detalle");

router.post("/", addToCarrito); 
router.patch("/detalle/:id_detalle", updateCantidad);
router.delete("/detalle/:id_detalle", removeFromCarrito);
router.get("/carrito/:id_carrito", getDetallesByCarrito);

module.exports = router;
