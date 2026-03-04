import { Router } from "express";
import { DepartmentController } from "../../controller/departmentsController/department.controller";

const router = Router();
const controller = new DepartmentController();
import { authMiddleware } from "../../middleware/auth.middleware";

// ===============================
// CREATE
// POST /api/departments
// ===============================
router.post("/create", authMiddleware, controller.create.bind(controller));

// ===============================
// GET ALL
// GET /api/departments
// ===============================
router.get("/getall", authMiddleware, controller.getAll.bind(controller));

// ===============================
// GET BY ID
// GET /api/departments/:id
// ===============================
router.get("/:id", authMiddleware, controller.getById.bind(controller));

// ===============================
// UPDATE
// PUT /api/departments/:id
// ===============================
router.put("/:id", authMiddleware, controller.update.bind(controller));

// ===============================
// DELETE
// DELETE /api/departments/:id
// ===============================
router.delete("/:id", authMiddleware, controller.delete.bind(controller));

export default router;
