const express = require("express");
const taskController = require("../controllers/taskController");
const authCheck = require("../middlewares/authCheck");
const allowRoles = require("../middlewares/roleCheck");
const router = express.Router();

router.post(
  "/create",
  authCheck,
  allowRoles("admin", "manager"),
  taskController.createTask,
);

router.get(
  "/get",
  authCheck,
  allowRoles("admin", "manager"),
  taskController.getTask,
);
router.get(
  "/getbyid/:id",
  authCheck,
  allowRoles("admin", "manager"),
  taskController.getTaskById,
);

router.put(
  "/update/:id",
  authCheck,
  allowRoles("admin", "manager"),
  taskController.updateTask,
);
router.put(
  "/update-status/:id",
  authCheck,
  allowRoles("admin", "manager"),
  taskController.updateTaskStatus,
);

router.delete(
  "/delete/:id",
  authCheck,
  allowRoles("admin", "manager"),
  taskController.deleteTask,
);

module.exports = router;
