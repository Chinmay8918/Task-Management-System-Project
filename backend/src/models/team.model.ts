import mongoose, { Schema, Types, Document } from "mongoose";



interface IReference {
  _id: Types.ObjectId;
  name: string;
}

/* ===============================
 TEAM INTERFACE
================================ */

export interface ITeam extends Document {
  name: string;
  description: string;

  department: IReference;
  teamLead: IReference;

  teamMembers: IReference[];

  createdBy?: IReference;
  updatedBy?: IReference;

  createdAt: Date;
  updatedAt: Date;
}

/* ===============================
 REFERENCE SCHEMA
================================ */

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

/* ===============================
 TEAM SCHEMA
================================ */

const TeamSchema = new Schema<ITeam>(
  {
    name: {
      type: String,
    //   enum: Object.values(TeamName),
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    department: {
      type: ReferenceSchema,
      required: true,
    },

    teamLead: {
      type: ReferenceSchema,
      required: true,
    },

    teamMembers: {
      type: [ReferenceSchema],
      default: [],
    },

    createdBy: {
      type: ReferenceSchema,
    },

    updatedBy: {
      type: ReferenceSchema,
    },
  },
  {
    timestamps: true,
  },
);

/* ===============================
 EXPORT MODEL
================================ */

export const Team = mongoose.model<ITeam>("Team", TeamSchema);
