import mongoose, { Schema, models, model } from "mongoose";
const OrderSchema = new Schema({
  trackingId: { type: String, unique: true, index: true }, customer: { name: String, phone: String, city: String, address: String },
  items: [{ productId: String, name: String, price: Number, quantity: Number, size: String, color: String }],
  subtotal: Number, shipping: { type: Number, default: 0 }, total: Number,
  paymentMethod: { type: String, enum: ["COD"], default: "COD" },
  status: { type: String, enum: ["pending","confirmed","processing","shipped","delivered","cancelled"], default: "pending" }
}, { timestamps: true });
export default models.Order || model("Order", OrderSchema);