import { Request } from "express";
import { ActivityLog } from "../models/activity.model";

interface CreateLogParams {
  userId: string;
  userName: string;
  action: string;
  module?: string;
  status?: "success" | "warning" | "error";
  description?: string;
  req?: Request;
}

export const createActivityLog = async ({
  userId,
  userName,
  action,
  module,
  status = "success",
  description = "",
  req,
}: CreateLogParams): Promise<void> => {
  try {
    await ActivityLog.create({
      user: userId,
      userName,
      action,
      module,
      status,
      description,
      ipAddress: req?.ip,
      userAgent: req?.headers["user-agent"],
    });
  } catch (error) {
    console.error("Activity Log Error:", error);
  }
};

// import { Request } from "express";
// import { ActivityLog } from "../models/activity.model";

// export interface CreateLogParams {
//   userId?: string;
//   userName?: string;
//   action: string;
//   module: string;
//   description: string;
//   status?: "success" | "error";
//   req: Request;
// }

// export const createActivityLog = async ({
//   userId,
//   userName,
//   action,
//   module,
//   description,
//   status = "success",
//   req,
// }: CreateLogParams) => {
//   try {
//     console.log("🔥 Creating Activity Log...");

//     const log = await ActivityLog.create({
//       userId: userId || null,
//       userName: userName || "Unknown",
//       action,
//       module,
//       description,
//       status,
//       ipAddress: req.ip,
//       userAgent: req.headers["user-agent"] || "Unknown",
//     });

//     console.log("✅ Log Saved:", log._id);
//   } catch (error) {
//     console.error("❌ Activity log failed:", error);
//     throw error; // IMPORTANT: remove silent failure
//   }
// };
