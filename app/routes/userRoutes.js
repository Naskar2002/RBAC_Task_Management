const express = require("express");
const userController = require("../controllers/userController");
const UserImage = require("../utils/userImage");
const authCheck = require("../middlewares/authCheck");
const allowRoles = require("../middlewares/roleCheck");

const router = express.Router();

router.get(
  "/getuser",
  authCheck,
  allowRoles("admin", "manager"),
  userController.findUser,
);

router.put(
  "/update/:id",
  authCheck,
  allowRoles("admin"),
  UserImage.single("image"),
  userController.updateUser,
);
router.put(
  "/delete/:id",
  authCheck,
  allowRoles("admin"),
  userController.deleteUser,
);

router.get(
  "/toggle-status/:id",
  authCheck,
  allowRoles("admin"),
  userController.toogleActivate,
);

module.exports = router;
