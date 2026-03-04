import { Request, Response } from "express";
import { DepartmentService } from "../../service/departmentService/department.service";

const service = new DepartmentService();

export class DepartmentController {
  // ===============================
  // CREATE
  // ===============================
  async create(req: Request, res: Response) {
    try {
      const data = await service.create(req.body);

      return res.status(201).json({
        status: true,
        message: "Department created successfully",
        data,
      });
    } catch (error: any) {
      return res.status(400).json({
        status: false,
        message: error.message || "Failed to create department",
        data: null,
      });
    }
  }

  // ===============================
  // GET ALL
  // ===============================
  async getAll(req: Request, res: Response) {
    try {
      const data = await service.getAll();

      return res.status(200).json({
        status: true,
        message: "Departments fetched successfully",
        data,
      });
    } catch (error: any) {
      return res.status(500).json({
        status: false,
        message: error.message || "Failed to fetch departments",
        data: null,
      });
    }
  }

  // ===============================
  // GET BY ID
  // ===============================
  async getById(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;

      const data = await service.getById(id);

      return res.status(200).json({
        status: true,
        message: "Department fetched successfully",
        data,
      });
    } catch (error: any) {
      return res.status(404).json({
        status: false,
        message: error.message || "Department not found",
        data: null,
      });
    }
  }

  // ===============================
  // UPDATE
  // ===============================
  async update(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;

      const data = await service.update(id, req.body);

      return res.status(200).json({
        status: true,
        message: "Department updated successfully",
        data,
      });
    } catch (error: any) {
      return res.status(400).json({
        status: false,
        message: error.message || "Failed to update department",
        data: null,
      });
    }
  }

  // ===============================
  // DELETE
  // ===============================
  async delete(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;

      await service.delete(id);

      return res.status(200).json({
        status: true,
        message: "Department deleted successfully",
        data: null,
      });
    } catch (error: any) {
      return res.status(400).json({
        status: false,
        message: error.message || "Failed to delete department",
        data: null,
      });
    }
  }
}
