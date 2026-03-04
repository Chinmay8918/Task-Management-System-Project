import mongoose, { Schema, Types, Document } from "mongoose";

/* =====================================================
   ENUMS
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

export enum AuditStatus {
  NORMAL = "Normal",
  IMPORTANT = "Important",
  URGENT = "Urgent",
  DO_IT_FAST = "Do It Fast",
}

/* =====================================================
   REFERENCE INTERFACE
===================================================== */

export interface IReference {
  _id: Types.ObjectId;
  name: string;
}

/* =====================================================
   TASK INTERFACE
===================================================== */

export interface ITask extends Document {
  title: string;
  description?: string;

  status: TaskStatus;
  priority: TaskPriority;
  auditStatus: AuditStatus;

  dueDate?: Date; // ✅ Added Due Date

  department: IReference;
  team: IReference;

  assignedTo: IReference[];
  owner: IReference;

  dependencies: string[];
  dependencyNote?: string;

  createdBy: IReference;
  updatedBy?: IReference;

  createdAt: Date;
  updatedAt: Date;
}

/* =====================================================
   REFERENCE SCHEMA
===================================================== */

const ReferenceSchema = new Schema<IReference>(
  {
    _id: { type: Schema.Types.ObjectId, required: true },
    name: { type: String, required: true },
  },
  { _id: false },
);

/* =====================================================
   MAIN TASK SCHEMA
===================================================== */

const TaskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    description: String,

    status: {
      type: String,
      enum: Object.values(TaskStatus),
      default: TaskStatus.TODO,
    },

    priority: {
      type: String,
      enum: Object.values(TaskPriority),
      default: TaskPriority.LOW,
    },

    auditStatus: {
      type: String,
      enum: Object.values(AuditStatus),
      default: AuditStatus.NORMAL,
    },

    dueDate: {
      type: Date,
    },

    department: { type: ReferenceSchema, required: true },
    team: { type: ReferenceSchema, required: true },

    assignedTo: {
      type: [ReferenceSchema],
      default: [],
    },

    owner: { type: ReferenceSchema, required: true },

    dependencies: {
      type: [String],
      default: [],
    },

    dependencyNote: String,

    createdBy: { type: ReferenceSchema, required: true },
    updatedBy: { type: ReferenceSchema },
  },
  {
    timestamps: true,
  },
);

export const Task = mongoose.model<ITask>("Task", TaskSchema);
