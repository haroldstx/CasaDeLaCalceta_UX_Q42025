/**
 * @swagger
 * components:
 *   schemas:
 *     InventarioTransaccion:
 *       type: object
 *       required:
 *         - id_usuario
 *         - id_producto
 *         - cantidad
 *         - tipo_transaccion
 *         - fecha
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado de la transacción
 *         id_usuario:
 *           type: integer
 *           description: ID del usuario que realiza la transacción
 *         id_producto:
 *           type: integer
 *           description: ID del producto involucrado en la transacción
 *         cantidad:
 *           type: integer
 *           description: Cantidad de producto en la transacción
 *         tipo_transaccion:
 *           type: string
 *           description: "Tipo de transacción, ejemplo: entrada o salida"
 *         comentario:
 *           type: string
 *           description: Comentario opcional sobre la transacción
 *         fecha:
 *           type: string
 *           format: date-time
 *           description: Fecha de la transacción
 */

/**
 * @swagger
 * tags:
 *   - name: InventarioTransacciones
 *     description: Endpoints de gestión de transacciones de inventario
 */

/**
 * @swagger
 * /inventario_transaccion:
 *   get:
 *     summary: Obtener todas las transacciones
 *     tags: [InventarioTransacciones]
 *     responses:
 *       200:
 *         description: Lista de todas las transacciones
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/InventarioTransaccion'
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /inventario_transaccion/{id}:
 *   get:
 *     summary: Obtener una transacción por ID
 *     tags: [InventarioTransacciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la transacción
 *     responses:
 *       200:
 *         description: Transacción encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InventarioTransaccion'
 *       404:
 *         description: Transacción no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /inventario_transaccion:
 *   post:
 *     summary: Crear una nueva transacción
 *     tags: [InventarioTransacciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_usuario:
 *                 type: integer
 *               id_producto:
 *                 type: integer
 *               cantidad:
 *                 type: integer
 *               tipo_transaccion:
 *                 type: string
 *               comentario:
 *                 type: string
 *               fecha:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - id_usuario
 *               - id_producto
 *               - cantidad
 *               - tipo_transaccion
 *               - fecha
 *     responses:
 *       201:
 *         description: Transacción creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 nueva:
 *                   $ref: '#/components/schemas/InventarioTransaccion'
 *       400:
 *         description: JSON vacío o datos incompletos
 *       500:
 *         description: Error interno del servidor
 */


var express = require("express");
var router = express.Router();
const {
  getAllTransacciones,
  getTransaccionById,
  createTransaccion,
} = require("../controllers/inventario_transaccion");

router.get("/", getAllTransacciones);
router.get("/:id", getTransaccionById);
router.post("/", createTransaccion);

module.exports = router;
