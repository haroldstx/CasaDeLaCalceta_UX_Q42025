const express = require("express");
const router = express.Router();
const {
  createVentaDetalle,
  getDetalleByVenta
} = require("../controllers/Venta_detalle");

// Crear detalle de venta
router.post("/", createVentaDetalle);
// Obtener todos los detalles de una venta
router.get("/:id_venta", getDetalleByVenta);

module.exports = router;
