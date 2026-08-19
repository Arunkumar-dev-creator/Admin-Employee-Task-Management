const Task = require("../models/Task");
const Employee = require("../models/Employee");

// ========================================
// ADMIN - Create / Assign Task
// ========================================
const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo } = req.body;

    // Validate required fields
    if (!title || !description || !assignedTo) {
      return res.status(400).json({
        success: false,
        message: "Title, description and assigned employee are required",
      });
    }

    // Check employee
    const employee = await Employee.findById(assignedTo);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    // Only approved employees can receive tasks
    if (employee.approvalStatus !== "Approved") {
      return res.status(400).json({
        success: false,
        message: "Task can only be assigned to an approved employee",
      });
    }

    // Only active employees can receive tasks
    if (employee.status !== "Active") {
      return res.status(400).json({
        success: false,
        message: "Task can only be assigned to an active employee",
      });
    }

    // Create task
    const task = await Task.create({
      title,
      description,
      assignedTo,
      status: "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Task assigned successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to assign task",
      error: error.message,
    });
  }
};

// ========================================
// ADMIN - Get All Tasks
// ========================================
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate(
        "assignedTo",
        "name email department role"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
      error: error.message,
    });
  }
};

// ========================================
// EMPLOYEE - Get Own Assigned Tasks
// ========================================
const getEmployeeTasks = async (req, res) => {
  try {
    // Employee can only view their own tasks
    if (req.user.id !== req.params.employeeId) {
      return res.status(403).json({
        success: false,
        message: "You can only access your own tasks",
      });
    }

    const tasks = await Task.find({
      assignedTo: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch employee tasks",
      error: error.message,
    });
  }
};

// ========================================
// EMPLOYEE - Update Own Task Status
// ========================================
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Completed",
    ];

    // Validate status
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status",
      });
    }

    // Find task
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Employee can only update their own task
    if (task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own tasks",
      });
    }

    // Update status
    task.status = status;

    await task.save();

    res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update task status",
      error: error.message,
    });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getEmployeeTasks,
  updateTaskStatus,
};