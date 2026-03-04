import { Request, Response } from "express";
import * as userService from "../../service/userService/user.service";
import mongoose from "mongoose";
import { createActivityLog } from "../../utils/activity.logger";
import { Types } from "mongoose";

interface UserParams {
  id: string;
}

/**
 * Create User
 */
export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.createUser(req.body);

    return res.status(201).json({
      status: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({
      status: false,
      message: error.message || "Failed to create user",
    });
  }
};

/**
 * Get All Users
 */
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();

    return res.status(200).json({
      status: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Failed to fetch users",
    });
  }
};

/**
 * Get User By ID
 */
export const getUserById = async (req: Request<UserParams>, res: Response) => {
  try {
    const user = await userService.getUserById(req.params.id);

    return res.status(200).json({
      status: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error: any) {
    return res.status(404).json({
      status: false,
      message: error.message || "User not found",
    });
  }
};
///////////

export const getUserDetails = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    const userId = req.user?._id;

    // 🔐 Check if user exists
    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized",
        data: null,
      });
    }

    // 🔎 Validate ObjectId before sending to service
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID",
        data: null,
      });
    }

    // ✅ Call service with valid string id
    const result = await userService.getUserById(userId);

    return res.status(200).json({
      status: true,
      message: "user fetched successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

//////////////////
/**
 * Update User
 */
export const updateUser = async (req: Request<UserParams>, res: Response) => {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);

    return res.status(200).json({
      status: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error: any) {
    return res.status(400).json({
      status: false,
      message: error.message || "Failed to update user",
    });
  }
};

/**
 * Delete User
 */
export const deleteUser = async (req: Request<UserParams>, res: Response) => {
  try {
    await userService.deleteUser(req.params.id);

    return res.status(200).json({
      status: true,
      message: "User deleted successfully",
      data: null,
    });
  } catch (error: any) {
    return res.status(404).json({
      status: false,
      message: error.message || "User not found",
    });
  }
};

//active and inactive a user
export const toggleUserStatus = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    await userService.toggleUserStatus(req.params.id);

    return res.status(200).json({
      status: true,
      message: "User status updated successfully",
      data: null,
    });
  } catch (error: any) {
    return res.status(404).json({
      status: false,
      message: error.message || "User not found",
    });
  }
};

// const dashboardService = require("../services/dashboard.service");
/**
 * Get User Dashboard
 */
/**
 * Get User Dashboard (Current Logged-in User)
 */

export const getUserDashboard = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    const userId = req.user?._id;

    // 🔐 Check if user exists
    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized",
        data: null,
      });
    }

    // 🔎 Validate ObjectId before sending to service
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID",
        data: null,
      });
    }

    // ✅ Call service with valid string id
    const result = await userService.getUserTaskDashboard(userId);

    return res.status(200).json({
      status: true,
      message: "Dashboard data fetched successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

//get task details

export const getAllAssignTasksDetails = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    const userId = req.user?._id;

    // 🔐 Check if user exists
    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized",
        data: null,
      });
    }

    // 🔎 Validate ObjectId before sending to service
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID",
        data: null,
      });
    }

    // ✅ Call service with valid string id
    const result = await userService.getAllAssignedTasks(userId);

    return res.status(200).json({
      status: true,
      message: "Dashboard data fetched successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

///get user department

export const getUserDepartmentDetails = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    const userId = req.user?._id;

    // 🔐 Check if user exists
    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized",
        data: null,
      });
    }

    // 🔎 Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID",
        data: null,
      });
    }

    // ✅ Call aggregation service
    const result = await userService.getUserWithDepartment(userId);

    if (!result || result.length === 0) {
      return res.status(404).json({
        status: false,
        message: "User or Department not found",
        data: null,
      });
    }

    return res.status(200).json({
      status: true,
      message: "Department details fetched successfully",
      data: result[0], // aggregate returns array
    });
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

//get user team details
export const getUserTeamDetails = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized",
        data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID",
        data: null,
      });
    }

    const result = await userService.getUserTeamsWithDetails(userId);

    // 🔥 IMPORTANT FIX HERE
    const data =
      result && result.length > 0 ? result[0] : { totalTeams: 0, teams: [] };

    return res.status(200).json({
      status: true,
      message: "User teams fetched successfully",
      data,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

