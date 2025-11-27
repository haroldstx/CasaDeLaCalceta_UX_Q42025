var express = require("express");
var router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
} = require("../controllers/Usuarios");

router.get("/getAll", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);

/* GET users listing. */
router.get("/", function (req, res, next) {
  res.send("respond with a resource");
});

module.exports = router;
