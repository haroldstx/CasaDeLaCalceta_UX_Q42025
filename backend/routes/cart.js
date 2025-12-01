const express = require("express");
const router = express.Router();
const {
  getCarritoByUser,
  createCarrito,
  clearCarrito,
  disableCarrito
} = require("../controllers/carrito");


router.get("/usuario/:id_usuario", getCarritoByUser);
router.post("/", createCarrito);
router.delete("/vaciar/:id_carrito", clearCarrito);
router.patch("/desactivar/:id_carrito", disableCarrito);

module.exports = router;
