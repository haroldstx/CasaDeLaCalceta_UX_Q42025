/**
 * @swagger
 * components:
 *   schemas:
 *     Subcategoria:
 *       type: object
 *       required:
 *         - id
 *         - id_categoria
 *         - nombre_subcategoria
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado de la subcategoría
 *         id_categoria:
 *           type: integer
 *           description: ID de la categoría a la que pertenece
 *         nombre_subcategoria:
 *           type: string
 *           description: Nombre de la subcategoría
 */

/**
 * @swagger
 * tags:
 *   - name: Subcategorias
 *     description: Endpoints de gestión de subcategorías
 */

/**
 * @swagger
 * /subcategorias:
 *   get:
 *     summary: Obtener todas las subcategorías
 *     tags: [Subcategorias]
 *     responses:
 *       200:
 *         description: Lista de todas las subcategorías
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
 *                     $ref: '#/components/schemas/Subcategoria'
 *       400:
 *         description: No existen subcategorías en la base de datos
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /subcategorias/{id}:
 *   get:
 *     summary: Obtener una subcategoría por ID
 *     tags: [Subcategorias]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la subcategoría
 *     responses:
 *       200:
 *         description: Subcategoría encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Subcategoria'
 *       400:
 *         description: ID vacío o inválido
 *       404:
 *         description: Subcategoría no encontrada
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /subcategorias/{id}:
 *   patch:
 *     summary: Editar el nombre de una subcategoría
 *     tags: [Subcategorias]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la subcategoría a editar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre_subcategoria:
 *                 type: string
 *                 description: Nuevo nombre de la subcategoría
 *             required:
 *               - nombre_subcategoria
 *     responses:
 *       200:
 *         description: Subcategoría actualizada con éxito
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Subcategoria'
 *       400:
 *         description: Datos vacíos o inválidos
 *       404:
 *         description: Subcategoría no encontrada
 *       500:
 *         description: Error interno del servidor
 */

const router = require("express").Router();
const {
  getAllSubcategorias,
  editarNombreDelaSubCategoria,
  createSubcategoria,
  getSubcategoriaById,
  deleteSubcategoria,
} = require("../controllers/Subcategoria");

router.get("/getAll", getAllSubcategorias); //!Ready
router.get("/:id", getSubcategoriaById); //!Ready
router.post("/:id_categoria", createSubcategoria); //!Ready
router.patch("/actualizar-nombre/:id", editarNombreDelaSubCategoria); //!Ready
router.delete("/eliminar/:id", deleteSubcategoria); //!Ready

module.exports = router;
