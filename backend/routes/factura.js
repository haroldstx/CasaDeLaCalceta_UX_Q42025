/**
 * @swagger
 * components:
 *   schemas:
 *     Factura:
 *       type: object
 *       required:
 *         - id_venta
 *         - numero_factura
 *         - total
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado de la factura
 *         id_venta:
 *           type: integer
 *           description: ID de la venta asociada
 *         numero_factura:
 *           type: string
 *           description: Número de factura
 *         fecha_emision:
 *           type: string
 *           format: date-time
 *           description: Fecha en la que se emitió la factura
 *         total:
 *           type: number
 *           description: Total de la factura
 *         estado:
 *           type: string
 *           description: "Estado de la factura, ejemplo: Pendiente, Pagada, Cancelada"
 *         venta:
 *           type: object
 *           description: Información de la venta asociada
 *           properties:
 *             id:
 *               type: integer
 *             id_usuario:
 *               type: integer
 *             total:
 *               type: number
 *             fecha:
 *               type: string
 *             cliente:
 *               type: object
 *               description: Información del cliente asociado a la venta
 *               properties:
 *                 id:
 *                   type: integer
 *                 nombre:
 *                   type: string
 *                 apellido:
 *                   type: string
 *                 correo:
 *                   type: string
 */

/**
 * @swagger
 * tags:
 *   - name: Facturas
 *     description: Endpoints para la gestión de facturas
 */

/**
 * @swagger
 * /factura:
 *   get:
 *     summary: Obtener todas las facturas
 *     tags: [Facturas]
 *     responses:
 *       200:
 *         description: Lista de facturas encontradas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Factura'
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /factura/{id}:
 *   get:
 *     summary: Obtener una factura por ID
 *     tags: [Facturas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la factura
 *     responses:
 *       200:
 *         description: Factura encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Factura'
 *       404:
 *         description: Factura no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /factura:
 *   post:
 *     summary: Crear una nueva factura
 *     tags: [Facturas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_venta:
 *                 type: integer
 *               numero_factura:
 *                 type: string
 *               fecha_emision:
 *                 type: string
 *                 format: date-time
 *               total:
 *                 type: number
 *               estado:
 *                 type: string
 *             required:
 *               - id_venta
 *               - numero_factura
 *               - total
 *     responses:
 *       201:
 *         description: Factura creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 nueva:
 *                   $ref: '#/components/schemas/Factura'
 *       400:
 *         description: Faltan campos obligatorios o la venta no existe
 *       500:
 *         description: Error interno del servidor
 */


const express = require("express");
const router = express.Router();

const {
  getAllFacturas,
  getFacturaById,
  createFactura,
} = require("../controllers/factura");


router.get("/", getAllFacturas);
router.get("/:id", getFacturaById);
router.post("/", createFactura);


module.exports = router;