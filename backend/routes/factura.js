const express = require("express");
const router = express.Router();

const {
  getAllFacturas,
  getFacturaById,
  createFactura,
  updateFactura,
  deleteFactura,
} = require("../controllers/factura");


router.get("/", getAllFacturas);            
router.get("/:id", getFacturaById);         
router.post("/", createFactura);           
router.put("/:id", updateFactura);          
router.delete("/:id", deleteFactura);       

module.exports = router;