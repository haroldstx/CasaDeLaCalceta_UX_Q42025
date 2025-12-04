/**
 * @swagger
 * tags:
 *   name: VentaDetalle
 *   description: Endpoints para gestión de detalles de ventas
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     VentaDetalle:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         id_venta:
 *           type: integer
 *         id_producto:
 *           type: integer
 *         cantidad:
 *           type: integer
 *         precio_unitario:
 *           type: number
 *       example:
 *         id: 1
 *         id_venta: 5
 *         id_producto: 2
 *         cantidad: 3
 *         precio_unitario: 250.50
 */

/**
 * @swagger
 * /venta-detalle:
 *   post:
 *     summary: Agregar detalle a una venta
 *     tags: [VentaDetalle]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id_venta
 *               - id_producto
 *               - cantidad
 *               - precio_unitario
 *             properties:
 *               id_venta:
 *                 type: integer
 *               id_producto:
 *                 type: integer
 *               cantidad:
 *                 type: integer
 *               precio_unitario:
 *                 type: number
 *           example:
 *             id_venta: 5
 *             id_producto: 2
 *             cantidad: 3
 *             precio_unitario: 250.50
 *     responses:
 *       201:
 *         description: Detalle agregado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/VentaDetalle'
 *       400:
 *         description: Datos incompletos o inválidos
 *       404:
 *         description: Venta o producto no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /venta-detalle/{id_detalle}:
 *   delete:
 *     summary: Eliminar un detalle de venta
 *     tags: [VentaDetalle]
 *     parameters:
 *       - in: path
 *         name: id_detalle
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del detalle a eliminar
 *     responses:
 *       200:
 *         description: Detalle eliminado correctamente
 *       400:
 *         description: Falta enviar id_detalle
 *       404:
 *         description: Detalle no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /venta-detalle/venta/{id_venta}:
 *   get:
 *     summary: Obtener todos los detalles de una venta por ID
 *     tags: [VentaDetalle]
 *     parameters:
 *       - in: path
 *         name: id_venta
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la venta
 *     responses:
 *       200:
 *         description: Lista de detalles de la venta
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/VentaDetalle'
 *       400:
 *         description: Falta enviar id_venta
 *       404:
 *         description: No hay detalles para esta venta
 *       500:
 *         description: Error interno del servidor
 */

const express = require("express");
const router = express.Router();
const {
  createVentaDetalle,
  getDetalleByVenta
} = require("../controllers/Venta_detalle");

// Crear detalle de venta
router.post("/", createVentaDetalle);
// Obtener todos los detalles de una venta
router.get("/:id_venta", getDetalleByVenta);

module.exports = router;
