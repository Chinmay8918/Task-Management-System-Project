import mongoose, { Schema, Types, Document } from "mongoose";

//enum
// export enum DepartmentName {
//   ENGINEERING = "Engineering",
//   MARKETING = "Marketing",
//   HR = "HR",
//   FINANCE = "Finance",
//   SALES = "Sales",
// }

//reusable interface
interface IReference {
  _id: Types.ObjectId;
  name: string;
}

//department interface
export interface IDepartment extends Document {
  name: string;
  description: string;
  head: IReference;
  teams: IReference[];
  createdAt: Date;
  createdBy?: IReference;
  updatedAt?: Date;
  updatedBy?: IReference;
}

//referance schema
const ReferenceSchema = new Schema<IReference>(
  {
    _id: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

//main schema
const DepartmentSchema = new Schema<IDepartment>(
  {
    name: {
      type: String,
      // enum: Object.values(DepartmentName),
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    head: {
      type: ReferenceSchema,
      required: true,
    },
    teams: {
      type: [ReferenceSchema],
      default: [],
    },

    createdBy: {
      type: ReferenceSchema,
      required: false,
    },
    updatedBy: {
      type: ReferenceSchema,
      required: false,
    },
  },
  {
    timestamps: true,
  },
);

/* ================================
   EXPORT
================================ */

export const Department = mongoose.model<IDepartment>(
  "Department",
  DepartmentSchema,
);
