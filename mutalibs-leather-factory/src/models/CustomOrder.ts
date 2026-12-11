import mongoose, { Schema, models, model } from "mongoose";
const CustomOrderSchema = new Schema({
  name: { type: String, required: true }, phone: { type: String, required: true }, style: String, leatherType: String, color: String,
  measurements: { chest: String, shoulder: String, sleeve: String, length: String }, referenceImage: String, notes: String,
  status: { type: String, enum: ["new","contacted","quoted","in-production","completed","declined"], default: "new" }
}, { timestamps: true });
export default models.CustomOrder || model("CustomOrder", CustomOrderSchema);