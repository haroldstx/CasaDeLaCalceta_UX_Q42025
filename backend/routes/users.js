var express = require("express");
var router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  DeshabilitarUser,
  HabilitarUser,
} = require("../controllers/Usuarios");

router.get("/getAll", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.patch("/deshabilitar/:id", DeshabilitarUser);
router.patch("/habilitar/:id", HabilitarUser);

/* GET users listing. */
router.get("/", function (req, res, next) {
  res.send("respond with a resource");
});

module.exports = router;
