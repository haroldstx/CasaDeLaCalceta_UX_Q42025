/**
 * @swagger
 * components:
 *   schemas:
 *     AlertaStock:
 *       type: object
 *       required:
 *         - id_producto
 *         - mensaje
 *         - nivel_stock
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado de la alerta
 *         id_producto:
 *           type: integer
 *           description: ID del producto asociado
 *         mensaje:
 *           type: string
 *           description: Mensaje de alerta
 *         nivel_stock:
 *           type: integer
 *           description: Nivel de stock que disparó la alerta
 *         checked:
 *           type: boolean
 *           description: Indica si la alerta ya fue revisada
 *         fecha:
 *           type: string
 *           format: date-time
 *           description: Fecha en que se generó la alerta
 *         producto:
 *           type: object
 *           description: Información del producto asociado
 *           properties:
 *             id:
 *               type: integer
 *             nombre:
 *               type: string
 *             descripcion:
 *               type: string
 *             precio:
 *               type: number
 */

/**
 * @swagger
 * tags:
 *   - name: AlertasStock
 *     description: Endpoints para la gestión de alertas de stock
 */

/**
 * @swagger
 * /alerta_stock:
 *   get:
 *     summary: Obtener todas las alertas de stock
 *     tags: [AlertasStock]
 *     responses:
 *       200:
 *         description: Lista de alertas obtenidas correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/AlertaStock'
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /alerta_stock/{id}:
 *   get:
 *     summary: Obtener una alerta por ID
 *     tags: [AlertasStock]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la alerta
 *     responses:
 *       200:
 *         description: Alerta encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AlertaStock'
 *       404:
 *         description: Alerta no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /alerta_stock:
 *   post:
 *     summary: Crear una nueva alerta de stock
 *     tags: [AlertasStock]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_producto:
 *                 type: integer
 *               mensaje:
 *                 type: string
 *               nivel_stock:
 *                 type: integer
 *               checked:
 *                 type: boolean
 *               fecha:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - id_producto
 *               - mensaje
 *               - nivel_stock
 *     responses:
 *       201:
 *         description: Alerta creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/AlertaStock'
 *       400:
 *         description: Faltan campos obligatorios
 *       404:
 *         description: Producto no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /alerta_stock/{id}/check:
 *   patch:
 *     summary: Marcar una alerta como revisada
 *     tags: [AlertasStock]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Alerta marcada como revisada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/AlertaStock'
 *       404:
 *         description: Alerta no encontrada
 *       500:
 *         description: Error interno del servidor
 */


var express = require("express");
var router = express.Router();
const {
  getAllAlertas,
  getAlertaById,
  createAlerta,
  checkAlerta,
} = require("../controllers/alerta_stock");

router.get("/", getAllAlertas);
router.get("/:id", getAlertaById);
router.post("/", createAlerta);
router.patch("/:id/check", checkAlerta);

module.exports = router;
