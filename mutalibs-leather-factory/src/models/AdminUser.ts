import mongoose, { Schema, models, model } from "mongoose";
const AdminUserSchema = new Schema({ email: { type: String, unique: true, required: true, lowercase: true }, passwordHash: { type: String, required: true }, role: { type: String, enum: ["admin"], default: "admin" } }, { timestamps: true });
export default models.AdminUser || model("AdminUser", AdminUserSchema);