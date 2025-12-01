var router = require("express").Router();
var {
  getAllCategorias,
  getCategoriaById,
  crearCategoria,
  editarNombreCategoria,
  editarDescripcionCategoria,
  eliminarCategoria,
} = require("../controllers/Categorias");

router.get("/getAll", getAllCategorias); //!Ready
router.get("/:id", getCategoriaById); //!Ready
router.post("/", crearCategoria); //!Ready
router.patch("/actualizar-nombre/:id", editarNombreCategoria); //!Ready
router.patch("/actualizar-descripcion/:id", editarDescripcionCategoria); //!Ready
router.delete("/eliminar/:id", eliminarCategoria); //!Ready

module.exports = router;
