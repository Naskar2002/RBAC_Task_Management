const express = require("express");
const authController = require("../controllers/authController");
const UserImage = require("../utils/userImage");
const authCheck = require("../middlewares/authCheck");

const router = express.Router();

router.post("/register", UserImage.single("image"), authController.register);
router.post("/login", authController.login);
router.get("/logout", authCheck, authController.logout);
router.get("/dashboard", authCheck, authController.dashboard);
module.exports = router;
