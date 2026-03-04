import mongoose, { Document, Schema } from "mongoose";

export interface IRefreshToken extends Document {
  token: string;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  revoked: boolean;
  replacedByToken?: string;
}

const refreshTokenSchema = new Schema<IRefreshToken>(
  {
    token: { type: String, required: true },

    userId: {
      type: Schema.Types.ObjectId,
      required: true,
    },

    revoked: { type: Boolean, default: false },

    replacedByToken: { type: String },
  },
  {
    timestamps: true,
  },
);

export const RefreshToken = mongoose.model<IRefreshToken>(
  "RefreshToken",
  refreshTokenSchema,
);
