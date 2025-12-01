var express = require("express");
var router = express.Router();
const {
  getAllAlertas,
  getAlertaById,
  createAlerta,
  updateAlerta,
  checkAlerta,
  deleteAlerta,
} = require("../controllers/alerta_stock");


router.get("/", getAllAlertas);
router.get("/:id", getAlertaById);
router.post("/", createAlerta);
router.put("/:id", updateAlerta);
router.patch("/:id/check", checkAlerta);
router.delete("/:id", deleteAlerta);

module.exports = router;
