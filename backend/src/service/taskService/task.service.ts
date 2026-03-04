import { Task, ITask, TaskStatus } from "../../models/task.model";
import { Types } from "mongoose";

/* =====================================================
   RESPONSE FORMAT
===================================================== */

interface IServiceResponse {
  status: boolean;
  message: string;
  data: any;
}

interface IReference {
  _id: Types.ObjectId;
  name: string;
}

/* =====================================================
   VALID STATUS TRANSITIONS
===================================================== */

const validTransitions: Record<TaskStatus, TaskStatus[]> = {
  [TaskStatus.TODO]: [TaskStatus.IN_PROGRESS, TaskStatus.CANCELLED],
  [TaskStatus.IN_PROGRESS]: [TaskStatus.REVIEW, TaskStatus.CANCELLED],
  [TaskStatus.REVIEW]: [TaskStatus.COMPLETED, TaskStatus.IN_PROGRESS],
  [TaskStatus.COMPLETED]: [],
  [TaskStatus.CANCELLED]: [],
};

/* =====================================================
   CREATE TASK
===================================================== */

export const createTask = async (
  payload: Partial<ITask>,
  currentUser: IReference,
): Promise<IServiceResponse> => {
  try {
    const task = new Task({
      ...payload,
      createdBy: currentUser,
      updatedBy: currentUser,
    });

    const saved = await task.save();

    return {
      status: true,
      message: "Task created successfully",
      data: saved,
    };
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to create task",
      data: null,
    };
  }
};

/* =====================================================
   GET ALL TASKS
===================================================== */

export const getAllTasks = async (): Promise<IServiceResponse> => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    return {
      status: true,
      message: "Tasks fetched successfully",
      data: tasks,
    };
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to fetch tasks",
      data: null,
    };
  }
};

/* =====================================================
   GET TASK BY ID
===================================================== */

export const getTaskById = async (id: string): Promise<IServiceResponse> => {
  try {
    if (!Types.ObjectId.isValid(id)) {
      return {
        status: false,
        message: "Invalid Task ID",
        data: null,
      };
    }

    const task = await Task.findById(id);

    if (!task) {
      return {
        status: false,
        message: "Task not found",
        data: null,
      };
    }

    return {
      status: true,
      message: "Task fetched successfully",
      data: task,
    };
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to fetch task",
      data: null,
    };
  }
};

/* =====================================================
   UPDATE TASK
===================================================== */
// task.service.ts
export const updateTask = async (
  id: string,
  payload: Partial<ITask>,
  currentUser: IReference,
): Promise<IServiceResponse> => {
  try {
    const task = await Task.findById(id);

    if (!task) {
      return {
        status: false,
        message: "Task not found",
        data: null,
      };
    }

    task.title = payload.title ?? task.title;
    task.description = payload.description ?? task.description;
    task.status = payload.status ?? task.status;
    task.priority = payload.priority ?? task.priority;
    task.assignedTo = payload.assignedTo ?? task.assignedTo;
    task.department = payload.department ?? task.department;
    task.team = payload.team ?? task.team;
    task.owner = payload.owner ?? task.owner;

    task.updatedBy = currentUser;

    const updatedTask = await task.save();

    return {
      status: true,
      message: "Task updated successfully",
      data: updatedTask,
    };
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to update task",
      data: null,
    };
  }
};
/* =====================================================
   DELETE TASK
===================================================== */

export const deleteTask = async (id: string): Promise<IServiceResponse> => {
  try {
    const deleted = await Task.findByIdAndDelete(id);

    if (!deleted) {
      return {
        status: false,
        message: "Task not found",
        data: null,
      };
    }

    return {
      status: true,
      message: "Task deleted successfully",
      data: deleted,
    };
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to delete task",
      data: null,
    };
  }
};

/* =====================================================
   CHANGE STATUS
===================================================== */

// export const changeTaskStatus = async (
//   id: string,
//   newStatus: TaskStatus,
//   currentUser: IReference,
// ): Promise<IServiceResponse> => {
//   try {
//     const task = await Task.findById(id);

//     if (!task) {
//       return {
//         status: false,
//         message: "Task not found",
//         data: null,
//       };
//     }

//     const allowed = validTransitions[task.status];

//     if (!allowed.includes(newStatus)) {
//       return {
//         status: false,
//         message: `Invalid status transition from ${task.status} to ${newStatus}`,
//         data: null,
//       };
//     }

//     task.status = newStatus;
//     task.updatedBy = currentUser;

//     const updated = await task.save();

//     return {
//       status: true,
//       message: "Task status updated successfully",
//       data: updated,
//     };
//   } catch (error: any) {
//     return {
//       status: false,
//       message: error.message || "Failed to change status",
//       data: null,
//     };
//   }
// };
export const changeTaskStatus = async (
  id: string,
  newStatus: TaskStatus,
  currentUser: IReference,
): Promise<IServiceResponse> => {
  try {
    const task = await Task.findById(id);

    if (!task) {
      return {
        status: false,
        message: "Task not found",
        data: null,
      };
    }

    // 🚀 Allow any status change
    task.status = newStatus;
    task.updatedBy = currentUser;

    const updated = await task.save();

    return {
      status: true,
      message: "Task status updated successfully",
      data: updated,
    };
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to change status",
      data: null,
    };
  }
};
/* =====================================================
   TRANSFER OWNERSHIP
===================================================== */

export const transferOwnership = async (
  id: string,
  newOwner: IReference,
  currentUser: IReference,
): Promise<IServiceResponse> => {
  try {
    const task = await Task.findById(id);

    if (!task) {
      return {
        status: false,
        message: "Task not found",
        data: null,
      };
    }

    task.owner = newOwner;
    task.updatedBy = currentUser;

    const updated = await task.save();

    return {
      status: true,
      message: "Ownership transferred successfully",
      data: updated,
    };
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to transfer ownership",
      data: null,
    };
  }
};
