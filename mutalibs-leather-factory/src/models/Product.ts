import mongoose, { Schema, models, model } from "mongoose";
const ProductSchema = new Schema({
  name: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true, index: true },
  description: { type: String, default: "" }, category: { type: Schema.Types.ObjectId, ref: "Category" },
  price: { type: Number, required: true, min: 0 }, compareAtPrice: { type: Number, min: 0 },
  images: [{ type: String }], sizes: [{ type: String }], colors: [{ type: String }],
  leatherType: String, careGuide: String, stock: { type: Number, default: 0, min: 0 },
  featured: { type: Boolean, default: false }, active: { type: Boolean, default: true }
}, { timestamps: true });
export default models.Product || model("Product", ProductSchema);