import { Schema, model } from "mongoose";

export interface IUser {
  userName: string;
  accountNumber: string;
  emailAddress: string;
  identityNumber: string;
}

const userSchema = new Schema(
  {
    userName: { type: String, required: true },
    accountNumber: { type: String, required: true, unique: true },
    emailAddress: { type: String, required: true, unique: true },
    identityNumber: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

// Add index for better query performance
userSchema.index({ accountNumber: 1 });
userSchema.index({ identityNumber: 1 });

const User = model<IUser>("User", userSchema);

export default User;
