import api from "../api";

/* =====================================================
   ENUMS (Match Backend Exactly)
===================================================== */

export enum TaskStatus {
  TODO = "Todo",
  IN_PROGRESS = "In Progress",
  REVIEW = "Review",
  COMPLETED = "Completed",
  CANCELLED = "Cancelled",
}

export enum TaskPriority {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
  CRITICAL = "Critical",
}

export enum EscalationLevel {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
  CRITICAL = "Critical",
}

/* =====================================================
   REUSABLE TYPES
===================================================== */

export interface Reference {
  _id: string;
  name: string;
}

export interface SLA {
  responseTime?: string;
  resolutionTime?: string;
  breached?: boolean;
}

export interface Recurrence {
  isRecurring: boolean;
  frequency?: "Daily" | "Weekly" | "Monthly";
  interval?: number;
  endDate?: string;
}

export interface AuditLog {
  action: string;
  performedBy: Reference;
  timestamp?: string;
  changes?: Record<string, unknown>;
}

export interface Version {
  versionNumber: number;
  updatedBy: Reference;
  updatedAt?: string;
  snapshot: Record<string, unknown>;
}

/* =====================================================
   MAIN TASK TYPE
===================================================== */

export interface Task {
  _id: string;
  title: string;
  description?: string;

  status: TaskStatus;
  priority: TaskPriority;
  escalationLevel: EscalationLevel;

  department: Reference;
  team: Reference;

  assignedTo: Reference[];
  owner: Reference;

  dependencies: string[];

  sla?: SLA;
  recurrence?: Recurrence;

  //auditTrail: AuditLog[];
  versions: Version[];

  createdBy: Reference;
  updatedBy?: Reference;

  createdAt: string;
  updatedAt: string;
}

/* =====================================================
   DTOs
===================================================== */

// export type CreateTaskDTO = Omit<
//   Task,
//   "_id" | "auditTrail" | "versions" | "createdAt" | "updatedAt"
// >;

export interface CreateTaskDTO {
  title: string;
  description?: string;

  status: TaskStatus;
  priority: TaskPriority;

  department: Reference;
  team: Reference;

  assignedTo: Reference[];
  owner: Reference;
  escalationLevel: EscalationLevel;
  dependencies: string[];

  createdBy: Reference;
  updatedBy?: Reference;
}

export type UpdateTaskDTO = Partial<CreateTaskDTO>;

export interface TransferOwnershipDTO {
  newOwner: Reference;
}

/* =====================================================
   TASK SERVICE
===================================================== */

// Create Task
export const createTask = (data: CreateTaskDTO) =>
  api.post<Task>("/tasks/create", data);

// Get All Tasks
export const getAllTasks = () => api.get<Task[]>("/tasks/getall");

// Get Task By ID
export const getTaskById = (id: string) => api.get<Task>(`/tasks/${id}`);

// Update Task
export const updateTask = (id: string, data: UpdateTaskDTO) =>
  api.put<Task>(`/tasks/${id}`, data);

// Delete Task
export const deleteTask = (id: string) =>
  api.delete<{ message: string }>(`/tasks/${id}`);

// Change Task Status
export const changeTaskStatus = (id: string) =>
  api.patch<Task>(`/tasks/${id}/status`);

// Transfer Ownership
export const transferOwnership = (id: string, data: TransferOwnershipDTO) =>
  api.patch<Task>(`/tasks/${id}/transfer-ownership`, data);
