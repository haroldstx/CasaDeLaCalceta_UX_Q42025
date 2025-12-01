const express = require("express");
const router = express.Router();
const {
  createVenta,
  getVentaById,
  getVentas,
  updateEstadoVenta,
} = require("../controllers/Venta");

// Crear venta
router.post("/", createVenta);
// Obtener todas las ventas
router.get("/", getVentas);
// Obtener venta por ID
router.get("/:id_venta", getVentaById);
// Actualizar estado de venta
router.patch("/:id_venta/estado", updateEstadoVenta);

module.exports = router;
