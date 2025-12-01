const express = require("express");
const router = express.Router();

const {
  getAllFacturas,
  getFacturaById,
  createFactura,
} = require("../controllers/factura");


router.get("/", getAllFacturas);            
router.get("/:id", getFacturaById);         
router.post("/", createFactura);           
     

module.exports = router;