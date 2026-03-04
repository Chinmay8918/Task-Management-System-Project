import { Request, Response } from "express";
import { TeamService } from "../../service/teamService/team.service";

const service = new TeamService();

export class TeamController {
  // for create 
  async create(req: Request, res: Response) {
    try {
      const data = await service.create(req.body);

      return res.status(201).json({
        status: true,
        message: "Team created successfully",
        data,
      });
    } catch (error: any) {
      return res.status(400).json({
        status: false,
        message: error.message,
        data: null,
      });
    }
  }

  // for get all
  async getAll(req: Request, res: Response) {
    try {
      const data = await service.getAll();

      return res.status(200).json({
        status: true,
        message: "Teams fetched successfully",
        data,
      });
    } catch (error: any) {
      return res.status(500).json({
        status: false,
        message: error.message,
        data: null,
      });
    }
  }

  // for get get by id
  async getById(req: Request<{ id: string }>, res: Response) {
    try {
      const data = await service.getById(req.params.id);

      return res.status(200).json({
        status: true,
        message: "Team fetched successfully",
        data,
      });
    } catch (error: any) {
      return res.status(404).json({
        status: false,
        message: error.message,
        data: null,
      });
    }
  }
//for update
  async update(req: Request<{ id: string }>, res: Response) {
    try {
      const data = await service.update(req.params.id, req.body);

      return res.status(200).json({
        status: true,
        message: "Team updated successfully",
        data,
      });
    } catch (error: any) {
      return res.status(400).json({
        status: false,
        message: error.message,
        data: null,
      });
    }
  }
// for delete
  async delete(req: Request<{ id: string }>, res: Response) {
    try {
      await service.delete(req.params.id);

      return res.status(200).json({
        status: true,
        message: "Team deleted successfully",
        data: null,
      });
    } catch (error: any) {
      return res.status(400).json({
        status: false,
        message: error.message,
        data: null,
      });
    }
  }
}
