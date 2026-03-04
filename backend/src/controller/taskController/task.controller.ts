import { Request, Response } from "express";
import { Types } from "mongoose";

import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  changeTaskStatus,
  transferOwnership,
} from "../../service/taskService/task.service";

import { TaskStatus } from "../../models/task.model";

/* =====================================================
   HELPER: GET CURRENT USER
===================================================== */

const getCurrentUser = (req: any) => ({
  _id: new Types.ObjectId(req.user._id),
  name: req.user.name,
});

interface IServiceResponse {
  status: boolean;
  message: string;
  data: any;
}

/* =====================================================
   CREATE TASK
===================================================== */

export const createTaskController = async (req: any, res: Response) => {
  try {
    const currentUser = getCurrentUser(req);

    const result = await createTask(req.body, currentUser);

    return res.status(201).json(result);
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

/* =====================================================
   GET ALL TASKS
===================================================== */

export const getAllTasksController = async (_req: Request, res: Response) => {
  try {
    const result = await getAllTasks();
    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

/* =====================================================
   GET TASK BY ID
===================================================== */

export const getTaskByIdController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    const result = await getTaskById(req.params.id);

    if (!result.status) {
      return res.status(404).json(result);
    }

    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

/* =====================================================
   UPDATE TASK
===================================================== */

export const updateTaskController = async (req: any, res: Response) => {
  try {
    const currentUser = getCurrentUser(req);
    const { id } = req.params;

    const result = await updateTask(id, req.body, currentUser);

    return res.status(result.status ? 200 : 400).json(result);
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};
/* =====================================================
   DELETE TASK
===================================================== */

export const deleteTaskController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    const result = await deleteTask(req.params.id);

    if (!result.status) {
      return res.status(404).json(result);
    }

    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};

/* =====================================================
   CHANGE STATUS
===================================================== */

export const changeTaskStatusController = async (req: any, res: Response) => {
  try {
    const currentUser = getCurrentUser(req);
    const { id, status } = req.body;  // 👈 take id from body

    const result = await changeTaskStatus(
      id,
      status as TaskStatus,
      currentUser,
    );

    if (!result.status) {
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};
/* =====================================================
   TRANSFER OWNERSHIP
===================================================== */

export const transferOwnershipController = async (req: any, res: Response) => {
  try {
    const currentUser = getCurrentUser(req);
    const { newOwner } = req.body;

    const result = await transferOwnership(
      req.params.id,
      newOwner,
      currentUser,
    );

    if (!result.status) {
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
      data: null,
    });
  }
};
