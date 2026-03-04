import { Department, IDepartment } from "../../models/department.model";
import { Types } from "mongoose";

export class DepartmentService {

  async create(data: Partial<IDepartment>) {
    try {
      const department = new Department(data);
      return await department.save();
    } catch (error: any) {
      throw new Error(error.message || "Failed to create department");
    }
  }

  async getAll() {
    try {
      return await Department.find();
    } catch (error: any) {
      throw new Error(error.message || "Failed to fetch departments");
    }
  }

  async getById(id: string) {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new Error("Invalid Department ID");
      }

      const department = await Department.findById(id);
      if (!department) {
        throw new Error("Department not found");
      }

      return department;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async update(id: string, data: Partial<IDepartment>) {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new Error("Invalid Department ID");
      }

      const department = await Department.findByIdAndUpdate(
        id,
        data,
        { new: true }
      );

      if (!department) {
        throw new Error("Department not found");
      }

      return department;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async delete(id: string) {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new Error("Invalid Department ID");
      }

      const department = await Department.findByIdAndDelete(id);

      if (!department) {
        throw new Error("Department not found");
      }

      return department;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}