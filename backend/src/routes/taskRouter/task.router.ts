import { Router } from "express";
import {
  createTaskController,
  getAllTasksController,
  getTaskByIdController,
  updateTaskController,
  deleteTaskController,
  changeTaskStatusController,
  transferOwnershipController,
} from "../../controller/taskController/task.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

/* =====================================================
   TASK ROUTES
===================================================== */

// Create Task
router.post("/create", authMiddleware, createTaskController);

// Get All Tasks
router.get("/getall", authMiddleware, getAllTasksController);

// Get Task By ID
router.get("/:id", authMiddleware, getTaskByIdController);

// Update Task
router.put("/:id", authMiddleware, updateTaskController);

// Delete Task
router.delete("/:id", authMiddleware, deleteTaskController);

// Change Task Status
router.patch("/change-status", authMiddleware, changeTaskStatusController);

// Transfer Ownership
router.patch(
  "/:id/transfer-ownership",
  authMiddleware,
  transferOwnershipController,
);

export default router;
