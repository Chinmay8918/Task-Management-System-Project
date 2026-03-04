// import userModel from "../../models/user.model";
import { User } from "../../models/user.model";
import { Team } from "../../models/team.model";

import { IUser } from "../../models/user.model";
import { Types } from "mongoose";
import bcrypt from "bcrypt";
const mongoose = require("mongoose");

/**
 * Create User
 */
// export const createUser = async (data: Partial<IUser>) => {
//   try {
//     const user = await User.create(data);
//     return user;
//   } catch (error: any) {
//     throw new Error(error.message || "Failed to create user");
//   }
// };
export const createUser = async (data: Partial<IUser>) => {
  try {
    // ⭐ Check password exists
    if (data.password) {
      const salt = await bcrypt.genSalt(10);
      data.password = await bcrypt.hash(data.password, salt);
    }

    const user = await User.create(data);
    return user;
  } catch (error: any) {
    throw new Error(error.message || "Failed to create user");
  }
};
/**
 * Get All Users
 */
export const getAllUsers = async () => {
  try {
    const users = await User.find().select("-password");
    return users;
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch users");
  }
};

/**
 * Get User By ID
 */
export const getUserById = async (id: string) => {
  try {
    if (!Types.ObjectId.isValid(id)) {
      throw new Error("Invalid user ID");
    }

    const user = await User.findById(id).select("-password");

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch user");
  }
};

/**
 * Update User
 */
export const updateUser = async (id: string, data: Partial<IUser>) => {
  try {
    if (!Types.ObjectId.isValid(id)) {
      throw new Error("Invalid user ID");
    }

    const updatedUser = await User.findByIdAndUpdate(id, data, {
      new: true,
    }).select("-password");

    if (!updatedUser) {
      throw new Error("User not found");
    }

    return updatedUser;
  } catch (error: any) {
    throw new Error(error.message || "Failed to update user");
  }
};

/**
 * Delete User
 */
export const deleteUser = async (id: string) => {
  try {
    if (!Types.ObjectId.isValid(id)) {
      throw new Error("Invalid user ID");
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      throw new Error("User not found");
    }

    return { message: "User deleted successfully" };
  } catch (error: any) {
    throw new Error(error.message || "Failed to delete user");
  }
};

export const toggleUserStatus = async (id: string) => {
  try {
    const user = await User.findById(id).select("isActive");

    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: { isActive: !user.isActive } },
      { new: true },
    );

    return updatedUser;
  } catch (error: any) {
    throw new Error(error.message || "Failed to update user status");
  }
};

///////////////////////////////////////////
// export const getUserTaskDashboard = async (userId: string) => {
//   const objectId = new mongoose.Types.ObjectId(userId);

//   const result = await User.aggregate([
//     {
//       $match: { _id: objectId },
//     },
//     {
//       $lookup: {
//         from: "tasks",
//         let: { userId: "$_id" },
//         pipeline: [
//           {
//             $match: {
//               $expr: {
//                 $in: ["$$userId", "$assignedTo._id"],
//               },
//             },
//           },
//         ],
//         as: "tasks",
//       },
//     },
//     {
//       $addFields: {
//         totalTasks: { $size: "$tasks" },
//         pendingTasks: {
//           $size: {
//             $filter: {
//               input: "$tasks",
//               as: "task",
//               cond: { $eq: ["$$task.status", "Todo"] },
//             },
//           },
//         },
//         completedTasks: {
//           $size: {
//             $filter: {
//               input: "$tasks",
//               as: "task",
//               cond: { $eq: ["$$task.status", "Completed"] },
//             },
//           },
//         },
//         criticalTasks: {
//           $size: {
//             $filter: {
//               input: "$tasks",
//               as: "task",
//               cond: { $eq: ["$$task.priority", "Critical"] },
//             },
//           },
//         },
//       },
//     },
//   ]);

//   return result[0] || null;
// };

export const getUserTaskDashboard = async (userId: string) => {
  const objectId = new mongoose.Types.ObjectId(userId);

  const result = await User.aggregate([
    {
      $match: { _id: objectId },
    },
    {
      $lookup: {
        from: "tasks",
        let: { userId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: [
                  "$$userId",
                  {
                    $map: {
                      input: "$assignedTo",
                      as: "assignee",
                      in: "$$assignee._id",
                    },
                  },
                ],
              },
            },
          },
        ],
        as: "tasks",
      },
    },
    {
      $addFields: {
        totalTasks: { $size: "$tasks" },
        pendingTasks: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "task",
              cond: { $eq: ["$$task.status", "Todo"] },
            },
          },
        },
        completedTasks: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "task",
              cond: { $eq: ["$$task.status", "Completed"] },
            },
          },
        },
        criticalTasks: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "task",
              cond: { $eq: ["$$task.priority", "Critical"] },
            },
          },
        },
      },
    },
    {
      $project: {
        tasks: 0,
        password: 0,
        updatedAt: 0,
        roleChanged: 0, // ✅ removed
        __v: 0, // ✅ optional cleanup
      },
    },
  ]);
  return (
    result[0] || {
      totalTasks: 0,
      pendingTasks: 0,
      completedTasks: 0,
      criticalTasks: 0,
    }
  );
};

///to see task details of the task given to a user
export const getAllAssignedTasks = async (userId: string) => {
  const objectId = new mongoose.Types.ObjectId(userId);

  const result = await User.aggregate([
    {
      $match: { _id: objectId },
    },
    {
      $lookup: {
        from: "tasks",
        let: { userId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: [
                  "$$userId",
                  {
                    $map: {
                      input: "$assignedTo",
                      as: "assignee",
                      in: "$$assignee._id",
                    },
                  },
                ],
              },
            },
          },
          {
            $project: {
              __v: 0,
            },
          },
        ],
        as: "assignedTasks",
      },
    },
    {
      $project: {
        password: 0,
        __v: 0,
      },
    },
  ]);

  return result[0] || null;
};

//get department details

export const getUserWithDepartment = async (userId: string) => {
  return await User.aggregate([
    // 1️⃣ Match User
    {
      $match: {
        _id: new mongoose.Types.ObjectId(userId),
      },
    },

    // 2️⃣ Lookup Department using pipeline (more reliable)
    {
      $lookup: {
        from: "departments",
        let: { deptId: "$department._id" },
        pipeline: [
          {
            $match: {
              $expr: {
                $eq: ["$_id", "$$deptId"],
              },
            },
          },
        ],
        as: "department",
      },
    },

    // 3️⃣ Convert department array to object
    {
      $unwind: {
        path: "$department",
        preserveNullAndEmptyArrays: true,
      },
    },

    // 4️⃣ Final clean projection
    {
      $project: {
        _id: 1,
        name: 1,
        email: 1,
        role: 1,
        isActive: 1,
        teams: 1,
        createdAt: 1,
        department: 1, // ✅ full department document
      },
    },
  ]);
};

//user eith team

export const getUserTeamsWithDetails = async (userId: string) => {
  return await Team.aggregate([
    // 1️⃣ Match teams where user exists in teamMembers
    {
      $match: {
        "teamMembers._id": new mongoose.Types.ObjectId(userId),
      },
    },

    // 2️⃣ Group to calculate total count and collect teams
    {
      $group: {
        _id: null,
        totalTeams: { $sum: 1 },
        teams: { $push: "$$ROOT" }, // push full team document
      },
    },

    // 3️⃣ Clean final output
    {
      $project: {
        _id: 0,
        totalTeams: 1,
        teams: 1, // return full team details
      },
    },
  ]);
};