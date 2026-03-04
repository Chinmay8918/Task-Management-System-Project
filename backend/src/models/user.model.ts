import mongoose, { Document, Schema, Types } from "mongoose";

export type UserRole = "user" | "admin";
// export type PermissionRole = "admin" | null;

export interface ITaskStats {
  total: number;
  pending: number;
  inProgress: number;
  done: number;
}

export interface IReference {
  _id: Types.ObjectId;
  name: string;
}
// export interface IUser extends Document {
//   _id: mongoose.Types.ObjectId;
//   name: string;
//   email: string;
//   password: string;
//   department: string;
//   teams: string[]; // changed
//   phone: string;
//   tasks: ITaskStats;
//   role: UserRole;
//   roleChanged: boolean;
//   isActive: boolean;
//   createdAt: Date;
//   updatedAt: Date;
// }

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  department?: IReference;
  teams: IReference[];
  phone: string;
  tasks: ITaskStats;
  role: UserRole;
  roleChanged: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const taskStatsSchema = new Schema<ITaskStats>(
  {
    total: {
      type: Number,
      default: 0,
    },
    pending: {
      type: Number,
      default: 0,
    },
    inProgress: {
      type: Number,
      default: 0,
    },
    done: {
      type: Number,
      default: 0,
    },
  },
  { _id: false },
);

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: false,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    department: {
      _id: {
        type: mongoose.Schema.Types.ObjectId,
        required: false,
      },
      name: {
        type: String,
        required: false,
      },
    },

    teams: [
      {
        _id: {
          type: mongoose.Schema.Types.ObjectId,
          required: false,
        },
        name: {
          type: String,
          required: false,
        },
      },
    ],

    tasks: {
      type: taskStatsSchema,
      default: () => ({
        total: 0,
        pending: 0,
        inProgress: 0,
        done: 0,
      }),
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    roleChanged: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model<IUser>("User", userSchema);
