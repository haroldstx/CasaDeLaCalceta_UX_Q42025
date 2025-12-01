const express = require("express");
const router = express.Router();
const {
  addToCarrito,
  updateCantidad,
  removeFromCarrito,
  getDetallesByCarrito,
} = require("../controllers/Carrito_detalle");

router.post("/", addToCarrito); 
router.patch("/detalle/:id_detalle", updateCantidad);
router.delete("/detalle/:id_detalle", removeFromCarrito);
router.get("/carrito/:id_carrito", getDetallesByCarrito);

module.exports = router;
