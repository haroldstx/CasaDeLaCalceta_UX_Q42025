var express = require("express");
var router = express.Router();
const {
  getAllTransacciones,
  getTransaccionById,
  createTransaccion,
} = require("../controllers/inventario_transaccion");

router.get("/", getAllTransacciones);
router.get("/:id", getTransaccionById);
router.post("/", createTransaccion);

module.exports = router;
