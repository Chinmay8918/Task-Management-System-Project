import { Router } from "express";

import {
  loginController,
  refreshTokenController,
  logoutController,
  CheckController,
} from "../../controller/authController/auth.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();
router.post("/login", loginController);
router.post("/refresh", refreshTokenController);
router.post("/logout", logoutController);
router.get("/check", CheckController);
export default router;
