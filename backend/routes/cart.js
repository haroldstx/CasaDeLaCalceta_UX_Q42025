/**
 * @swagger
 * components:
 *   schemas:
 *     Carrito:
 *       type: object
 *       required:
 *         - id
 *         - id_usuario
 *         - estado
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado del carrito
 *         id_usuario:
 *           type: integer
 *           description: Usuario dueño del carrito
 *         estado:
 *           type: string
 *           enum: [activo, inactivo]
 *           description: Estado del carrito
 */
/**
 * @swagger
 * tags:
 *   - name: Carrito
 *     description: Gestión del carrito de compras
 */
/**
 * @swagger
 * /carrito/usuario/{id_usuario}:
 *   get:
 *     summary: Obtener el carrito de un usuario por ID
 *     tags: [Carrito]
 *     parameters:
 *       - in: path
 *         name: id_usuario
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Carrito encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Carrito'
 *       404:
 *         description: Usuario o carrito no encontrado
 *       500:
 *         description: Error interno del servidor
 */
/**
 * @swagger
 * /carrito:
 *   post:
 *     summary: Crear un carrito para un usuario
 *     tags: [Carrito]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_usuario:
 *                 type: integer
 *             required:
 *               - id_usuario
 *     responses:
 *       201:
 *         description: Carrito creado exitosamente
 *       400:
 *         description: Datos faltantes o carrito ya existente
 *       500:
 *         description: Error interno del servidor
 */
/**
 * @swagger
 * /carrito/{id_carrito}/vaciar:
 *   delete:
 *     summary: Vaciar un carrito eliminando todos los productos
 *     tags: [Carrito]
 *     parameters:
 *       - in: path
 *         name: id_carrito
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Carrito vaciado
 *       404:
 *         description: Carrito no encontrado
 *       500:
 *         description: Error interno del servidor
 */
/**
 * @swagger
 * /carrito/{id_carrito}/desactivar:
 *   patch:
 *     summary: Desactivar un carrito
 *     tags: [Carrito]
 *     parameters:
 *       - in: path
 *         name: id_carrito
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Carrito desactivado
 *       404:
 *         description: Carrito no encontrado
 *       500:
 *         description: Error interno del servidor
 */

const express = require("express");
const router = express.Router();
const {
  getCarritoByUser,
  createCarrito,
  clearCarrito,
  disableCarrito
} = require("../controllers/Carrito");

router.get("/usuario/:id_usuario", getCarritoByUser);
router.post("/", createCarrito);
router.delete("/vaciar/:id_carrito", clearCarrito);
router.patch("/desactivar/:id_carrito", disableCarrito);

module.exports = router;
