/**
 * @swagger
 * tags:
 *   name: Ventas
 *   description: Endpoints para la gestión de ventas
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Venta:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         id_cliente:
 *           type: integer
 *         id_empleado:
 *           type: integer
 *         metodo_pago:
 *           type: string
 *         total:
 *           type: number
 *         estado_pago:
 *           type: string
 *       example:
 *         id: 1
 *         id_cliente: 5
 *         id_empleado: 2
 *         metodo_pago: "efectivo"
 *         total: 1200.50
 *         estado_pago: "pendiente"
 */

/**
 * @swagger
 * /venta:
 *   post:
 *     summary: Crear una venta
 *     tags: [Ventas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id_cliente
 *               - id_empleado
 *               - metodo_pago
 *               - total
 *             properties:
 *               id_cliente:
 *                 type: integer
 *               id_empleado:
 *                 type: integer
 *               metodo_pago:
 *                 type: string
 *               total:
 *                 type: number
 *           example:
 *             id_cliente: 3
 *             id_empleado: 1
 *             metodo_pago: "tarjeta"
 *             total: 2500.75
 *     responses:
 *       201:
 *         description: Venta creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Venta'
 *       400:
 *         description: Datos faltantes o inválidos
 *       404:
 *         description: Cliente o empleado no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /venta/{id_venta}:
 *   get:
 *     summary: Obtener una venta por ID
 *     tags: [Ventas]
 *     parameters:
 *       - in: path
 *         name: id_venta
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la venta
 *     responses:
 *       200:
 *         description: Venta encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Venta'
 *       400:
 *         description: No se envió id_venta
 *       404:
 *         description: Venta no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /venta:
 *   get:
 *     summary: Obtener todas las ventas
 *     tags: [Ventas]
 *     responses:
 *       200:
 *         description: Lista de ventas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Venta'
 *       404:
 *         description: No hay ventas registradas
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /venta/{id_venta}/estado:
 *   put:
 *     summary: Actualizar estado de pago de la venta
 *     tags: [Ventas]
 *     parameters:
 *       - in: path
 *         name: id_venta
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la venta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - estado_pago
 *             properties:
 *               estado_pago:
 *                 type: string
 *           example:
 *             estado_pago: "pagado"
 *     responses:
 *       200:
 *         description: Estado actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Venta'
 *       400:
 *         description: Falta enviar id o estado_pago
 *       404:
 *         description: Venta no encontrada
 *       500:
 *         description: Error interno del servidor
 */

const express = require("express");
const router = express.Router();
const {
  createVenta,
  getVentaById,
  getVentas,
  updateEstadoVenta,
} = require("../controllers/Venta");

// Crear venta
router.post("/", createVenta);
// Obtener todas las ventas
router.get("/", getVentas);
// Obtener venta por ID
router.get("/:id_venta", getVentaById);
// Actualizar estado de venta
router.patch("/:id_venta/estado", updateEstadoVenta);

module.exports = router;
