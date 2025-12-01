var router = require("express").Router();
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
router.post("/", CreateProducto); //!Ready

module.exports = router;
