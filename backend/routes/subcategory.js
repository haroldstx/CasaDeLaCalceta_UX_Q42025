const router = require("express").Router();
const {
  getAllSubcategorias,
  editarNombreDelaSubCategoria,
  createSubcategoria,
  getSubcategoriaById,
  deleteSubcategoria,
} = require("../controllers/Subcategoria");

router.get("/getAll", getAllSubcategorias);
router.get("/:id", getSubcategoriaById);
router.post("/", createSubcategoria);
router.patch("/actualizar-nombre/:id", editarNombreDelaSubCategoria);
router.delete("/eliminar/:id", deleteSubcategoria);

module.exports = router;
