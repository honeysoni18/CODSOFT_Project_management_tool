import express from "express";

import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  changeTaskStatus,
  assignTask,
  addComment,
  dashboardStats,
} from "../controllers/taskController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
=========================================
Task CRUD
=========================================
*/

// Create Task
router.post("/", protect, createTask);

// Get All Tasks
router.get("/", protect, getTasks);

// Dashboard Stats
router.get("/dashboard/stats", protect, dashboardStats);

// Get Single Task
router.get("/:id", protect, getTask);

// Update Task
router.put("/:id", protect, updateTask);

// Delete Task
router.delete("/:id", protect, deleteTask);

// Change Status
router.patch("/:id/status", protect, changeTaskStatus);

// Assign Task
router.patch("/:id/assign", protect, assignTask);

// Add Comment
router.post("/:id/comment", protect, addComment);

export default router;