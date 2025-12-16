/**
 * @swagger
 * components:
 *   schemas:
 *     Producto:
 *       type: object
 *       required:
 *         - id
 *         - nombre
 *         - descripcion
 *         - precio
 *         - stock
 *         - activo
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado del producto
 *         nombre:
 *           type: string
 *           description: Nombre del producto
 *         descripcion:
 *           type: string
 *           description: Descripción del producto
 *         precio:
 *           type: number
 *           format: float
 *           description: Precio del producto
 *         stock:
 *           type: integer
 *           description: Cantidad disponible en inventario
 *         activo:
 *           type: boolean
 *           description: Indica si el producto está activo o deshabilitado
 */

/**
 * @swagger
 * tags:
 *   - name: Productos
 *     description: Endpoints de gestión de productos
 */

/**
 * @swagger
 * /productos:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Lista de todos los productos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 *       400:
 *         description: No existen productos en la base de datos
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /productos/{id}:
 *   get:
 *     summary: Obtener un producto por ID
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       400:
 *         description: ID vacío o inválido
 *       404:
 *         description: Producto no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /productos/{id}/deshabilitar:
 *   patch:
 *     summary: Deshabilitar un producto
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto a deshabilitar
 *     responses:
 *       200:
 *         description: Producto deshabilitado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 *       400:
 *         description: ID vacío o inválido
 *       404:
 *         description: Producto no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /productos/{id}/habilitar:
 *   patch:
 *     summary: Habilitar un producto
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto a habilitar
 *     responses:
 *       200:
 *         description: Producto habilitado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 *       400:
 *         description: ID vacío o inválido
 *       404:
 *         description: Producto no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /productos:
 *   post:
 *     summary: Crear un nuevo producto
 *     tags: [Productos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 description: Nombre del producto
 *               descripcion:
 *                 type: string
 *                 description: Descripción del producto
 *               precio:
 *                 type: number
 *                 format: float
 *                 description: Precio del producto
 *               stock:
 *                 type: integer
 *                 description: Cantidad disponible
 *               activo:
 *                 type: boolean
 *                 description: Indica si el producto está activo
 *             required:
 *               - nombre
 *               - descripcion
 *               - precio
 *               - stock
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       400:
 *         description: JSON vacío o datos incompletos
 *       500:
 *         description: Error interno del servidor
 */

var router = require("express").Router();
var upload = require("../middleware/uploads");
var {
  getAllProductos,
  getProductById,
  DeshabilitarProducto,
  HabilitarProducto,
  CreateProducto,
} = require("../controllers/Productos");

router.get("/getAll", getAllProductos); //!Ready
router.get("/:id", getProductById); //!Ready
router.patch("/deshabilitar/:id", DeshabilitarProducto); //!Ready
router.patch("/habilitar/:id", HabilitarProducto); //!Ready

router.post("/", upload.single("imagen"), CreateProducto); //!Ready

module.exports = router;
