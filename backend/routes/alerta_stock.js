var express = require("express");
var router = express.Router();
const {
  getAllAlertas,
  getAlertaById,
  createAlerta,
  checkAlerta,
} = require("../controllers/alerta_stock");

router.get("/", getAllAlertas);
router.get("/:id", getAlertaById);
router.post("/", createAlerta);
router.patch("/:id/check", checkAlerta);

module.exports = router;
