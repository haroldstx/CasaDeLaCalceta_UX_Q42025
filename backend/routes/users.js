/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       required:
 *         - id
 *         - nombre
 *         - apellido
 *         - correo
 *         - password
 *         - carrera
 *         - habilitado
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado del usuario
 *         nombre:
 *           type: string
 *           description: Nombre del usuario
 *         apellido:
 *           type: string
 *           description: Apellido del usuario
 *         correo:
 *           type: string
 *           description: Correo electrónico del usuario
 *         password:
 *           type: string
 *           description: Contraseña del usuario
 *         carrera:
 *           type: string
 *           description: Carrera del usuario
 *         Habilitado:
 *           type: boolean
 *           description: Estado de habilitación del usuario
 */

/**
 * @swagger
 * tags:
 *   - name: Usuarios
 *     description: Endpoints de gestión de usuarios
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de todos los usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Usuario'
 *       400:
 *         description: No existen usuarios en la base de datos
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Usuario'
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Usuario no encontrado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               apellido:
 *                 type: string
 *               correo:
 *                 type: string
 *               password:
 *                 type: string
 *               carrera:
 *                 type: string
 *               Habilitado:
 *                 type: boolean
 *             required:
 *               - nombre
 *               - apellido
 *               - correo
 *               - password
 *               - carrera
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 newUser:
 *                   $ref: '#/components/schemas/Usuario'
 *       400:
 *         description: JSON vacío o datos incompletos
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /users/{id}/deshabilitar:
 *   patch:
 *     summary: Deshabilitar un usuario
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario a deshabilitar
 *     responses:
 *       200:
 *         description: Usuario deshabilitado exitosamente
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
 *         description: ID vacío, usuario no existe o ya está deshabilitado
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /users/{id}/habilitar:
 *   patch:
 *     summary: Habilitar un usuario
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario a habilitar
 *     responses:
 *       200:
 *         description: Usuario habilitado exitosamente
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
 *         description: ID vacío, usuario no existe o ya está habilitado
 *       500:
 *         description: Error interno del servidor
 */

var express = require("express");
var router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  DeshabilitarUser,
  HabilitarUser,
  MakeLogin,
  checkUserRole,
} = require("../controllers/Usuarios");

router.get("/getAll", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.patch("/deshabilitar/:id", DeshabilitarUser);
router.patch("/habilitar/:id", HabilitarUser);
router.post("/login", MakeLogin);
router.post("/check-role", checkUserRole);

/* GET users listing. */
router.get("/", function (req, res, next) {
  res.send("respond with a resource");
});

module.exports = router;
