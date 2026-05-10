const Task = require("../models/taskModel");
const User = require("../models/userModel");

class TaskController {
  async createTask(req, res) {
    try {
      const { title, description, assignedTo, priority, dueDate } = req.body;
      if (!title || !description || !assignedTo || !priority || !dueDate) {
        return res.status(403).json({
          success: false,
          message: "All fields are required",
        });
      }
      const create = new Task({
        title,
        description,
        assignedBy: req.user.id,
        assignedTo,
        priority,
        dueDate,
      });
      await create.save();
      res.status(201).json({
        success: true,
        message: "Task assigned successfully",
        data: create,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getTask(req, res) {
    try {
      const getAllTask = await Task.find();
      return res.status(200).json({
        success: true,
        total: getAllTask.length,
        message: "Task Founded",
        data: getAllTask,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getTaskById(req, res) {
    try {
      const id = req.params.id;
      const result = await Task.findById(id);
      if (!result) {
        return res.status(403).json({
          success: false,
          message: "Not founded by this ID",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Task Founded by this id ",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateTask(req, res) {
    try {
      const id = req.params.id;
      const updated = await Task.findByIdAndUpdate(id, req.body, { new: true });
      return res.status(200).json({
        success: true,
        message: "Task Updated",
        data: updated,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateTaskStatus(req, res) {
    try {
      const id = req.params.id;
      const { status } = req.body;

      const validStatus = ["Pending", "In Progress", "Completed"];

      if (!validStatus.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalis Status ",
        });
      }
      const statusUpdate = await Task.findByIdAndUpdate(
        id,
        { status },
        {
          new: true,
        },
      );
      return res.status(200).json({
        success: true,
        message: `Status has been Updated to ${status}`,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteTask(req, res) {
    try {
      const id = req.params.id;
      await Task.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        message: "Task deleted",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new TaskController();
