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
