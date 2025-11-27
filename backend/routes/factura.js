const express = require("express");
const router = express.Router();
var {
  getAllFacturas,
  getFacturaById,
  getFacturaById,
  updateFactura,
  deleteFactura,
} = require("../controllers/factura");

router.get("/", getAllFacturas);
router.get("/:id", getFacturaById);
router.post("/", getFacturaById);
router.put("/:id", updateFactura);
router.delete("/:id", deleteFactura);

module.exports = router;
