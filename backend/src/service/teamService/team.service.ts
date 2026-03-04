import { Team, ITeam } from "../../models/team.model";
import { Types } from "mongoose";

export class TeamService {
  // CREATE TEAM
  async create(data: Partial<ITeam>) {
    try {
      const team = new Team(data);
      return await team.save();
    } catch (error: any) {
      throw new Error(error.message || "Failed to create team");
    }
  }

  // GET ALL TEAMS
  async getAll() {
    try {
      return await Team.find();
    } catch (error: any) {
      throw new Error(error.message || "Failed to fetch teams");
    }
  }

  // GET TEAM BY ID
  async getById(id: string) {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new Error("Invalid Team ID");
      }

      const team = await Team.findById(id);

      if (!team) {
        throw new Error("Team not found");
      }

      return team;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  // UPDATE TEAM
  async update(id: string, data: Partial<ITeam>) {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new Error("Invalid Team ID");
      }

      const team = await Team.findByIdAndUpdate(id, data, { new: true });

      if (!team) {
        throw new Error("Team not found");
      }

      return team;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  // DELETE TEAM
  async delete(id: string) {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new Error("Invalid Team ID");
      }

      const team = await Team.findByIdAndDelete(id);

      if (!team) {
        throw new Error("Team not found");
      }

      return team;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
