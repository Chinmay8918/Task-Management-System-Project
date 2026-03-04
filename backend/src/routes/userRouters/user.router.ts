import { Router } from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  toggleUserStatus,
  getUserDashboard,
  getAllAssignTasksDetails,
  getUserDepartmentDetails,
  getUserTeamDetails,
  getUserDetails,
} from "../../controller/userController/user.controller";

import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/create", authMiddleware, createUser);
router.get("/getall", authMiddleware, getAllUsers);

// 🔥 Specific routes FIRST
router.get("/user-dashboard-details", authMiddleware, getUserDashboard);
router.get("/all-task-details", authMiddleware, getAllAssignTasksDetails);
router.get("/department-details", authMiddleware, getUserDepartmentDetails);
router.get("/team-details", authMiddleware, getUserTeamDetails);
router.get("/profile", authMiddleware, getUserDetails);

router.patch("/status/:id",authMiddleware, toggleUserStatus);

// Dynamic routes LAST
// router.put("/:id", updateUser);
// router.delete("/:id", deleteUser);
export default router;
