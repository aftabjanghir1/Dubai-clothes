import mongoose, { Schema, models, model } from "mongoose";
const CategorySchema = new Schema({ name: { type: String, required: true }, slug: { type: String, unique: true, required: true }, image: String, active: { type: Boolean, default: true }, sortOrder: { type: Number, default: 0 } }, { timestamps: true });
export default models.Category || model("Category", CategorySchema);