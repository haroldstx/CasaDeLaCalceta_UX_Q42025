var router = require("express").Router();
var {
  getAllCategorias,
  getCategoriaById,
  crearCategoria,
  editarNombreCategoria,
  editarDescripcionCategoria,
  eliminarCategoria,
} = require("../controllers/Categorias");

router.get("/getAll", getAllCategorias);
router.get("/:id", getCategoriaById);
router.post("/", crearCategoria);
router.patch("/actualizar-nombre/:id", editarNombreCategoria);
router.patch("/actualizar-descripcion/:id", editarDescripcionCategoria);
router.delete("/eliminar/:id", eliminarCategoria);

module.exports = router;
