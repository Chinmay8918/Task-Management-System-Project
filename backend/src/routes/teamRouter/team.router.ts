import { Router } from "express";
import { TeamController } from "../../controller/teamController/team.controller";

const router = Router();
const controller = new TeamController();
import { authMiddleware } from "../../middleware/auth.middleware";

router.post("/create", authMiddleware, controller.create.bind(controller));
router.get("/getall", authMiddleware, controller.getAll.bind(controller));
router.get("/:id", authMiddleware, controller.getById.bind(controller));
router.put("/:id", authMiddleware, controller.update.bind(controller));
router.delete("/:id", authMiddleware, controller.delete.bind(controller));

export default router;
