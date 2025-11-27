var express = require("express");
var router = express.Router();
const {
  getAllTransacciones,
  getTransaccionById,
  createTransaccion,
  updateTransaccion,
  deleteTransaccion,
} = require("../controllers/inventario_transaccion");

router.get("/", getAllTransacciones);
router.get("/:id", getTransaccionById);
router.post("/", createTransaccion);
router.put("/:id", updateTransaccion);
router.delete("/:id", deleteTransaccion);

module.exports = router;
