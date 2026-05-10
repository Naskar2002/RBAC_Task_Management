const express = require("express");

const router = express.Router();

const authRoutes = require("./authRoutes");
router.use("/api/auth", authRoutes);

const userRoutes = require("./userRoutes");
router.use("/api/user",userRoutes);

const taskRoutes=require('./taskRoutes')
router.use('/api/task',taskRoutes)

module.exports = router;
