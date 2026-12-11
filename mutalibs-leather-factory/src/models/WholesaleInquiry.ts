import mongoose, { Schema, models, model } from "mongoose";
const WholesaleInquirySchema = new Schema({
  company: { type: String, required: true }, country: { type: String, required: true }, contact: { type: String, required: true },
  productInterest: String, estimatedQuantity: String, privateLabel: { type: Boolean, default: false }, notes: String,
  status: { type: String, enum: ["new","contacted","quoted","won","closed"], default: "new" }
}, { timestamps: true });
export default models.WholesaleInquiry || model("WholesaleInquiry", WholesaleInquirySchema);