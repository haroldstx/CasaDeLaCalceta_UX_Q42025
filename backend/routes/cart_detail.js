const express = require("express");
const router = express.Router();
const {
  addToCarrito,
  updateCantidad,
  removeFromCarrito
} = require("../controllers/Carrito_detalle");

router.post("/", addToCarrito);
router.patch("/:id_carrito", updateCantidad);
router.delete("/:id_carrito", removeFromCarrito);

module.exports = router;
