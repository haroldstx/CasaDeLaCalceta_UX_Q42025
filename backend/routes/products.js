var router = require("express").Router();
var {
  getAllProductos,
  getProductById,
  DeshabilitarProducto,
  HabilitarProducto,
  CreateProducto,
} = require("../controllers/Productos");

router.get("/getAll", getAllProductos);
router.get("/:id", getProductById);
router.patch("/deshabilitar/:id", DeshabilitarProducto);
router.patch("/habilitar/:id", HabilitarProducto);
router.post("/", CreateProducto);

module.exports = router;
