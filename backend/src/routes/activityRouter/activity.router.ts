import { Router } from "express";
import { getActivityLogs } from "../../controller/activityController/activity.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

// 🔐 Only logged in users can access
router.get("/logs", authMiddleware, getActivityLogs);

export default router;
