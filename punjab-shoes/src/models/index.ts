import mongoose, { Schema, models, model } from 'mongoose';

const opts = { timestamps: true } as const;

const Category = models.Category || model('Category', new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  active: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0 },
}, opts));

const productSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 140 },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
  images: [String],
  sizes: [{ _id: false, size: { type: String, required: true }, stock: { type: Number, min: 0, default: 0 } }],
  colors: [String],
  specifications: [{ _id: false, key: String, value: String }],
  careInstructions: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  bestSeller: { type: Boolean, default: false },
  newArrival: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
}, opts);
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ active: 1, price: 1 });
const Product = models.Product || model('Product', productSchema);

const orderSchema = new Schema({
  trackingId: { type: String, required: true, unique: true },
  customer: {
    name: { type: String, required: true }, phone: { type: String, required: true, index: true },
    city: { type: String, required: true }, address: { type: String, required: true },
  },
  items: [{
    _id: false, product: { type: Schema.Types.ObjectId, ref: 'Product' },
    name: String, price: Number, size: String, color: String, qty: Number, image: String,
  }],
  subtotal: Number, discount: { type: Number, default: 0 }, shipping: { type: Number, default: 0 }, total: Number,
  couponCode: String,
  paymentMethod: { type: String, enum: ['COD'], default: 'COD' },
  status: { type: String, enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'pending', index: true },
  notes: { type: String, default: '' },
}, opts);
orderSchema.index({ createdAt: -1 });
const Order = models.Order || model('Order', orderSchema);

const Customer = models.Customer || model('Customer', new Schema({
  name: { type: String, required: true }, phone: { type: String, required: true, unique: true },
  city: String, address: String, orderCount: { type: Number, default: 0 }, totalSpent: { type: Number, default: 0 },
}, opts));

const Review = models.Review || model('Review', new Schema({
  name: { type: String, required: true }, rating: { type: Number, min: 1, max: 5, default: 5 },
  comment: { type: String, required: true }, source: { type: String, default: 'Customer' },
  approved: { type: Boolean, default: false },
}, opts));

const Coupon = models.Coupon || model('Coupon', new Schema({
  code: { type: String, required: true, unique: true, uppercase: true, trim: true },
  type: { type: String, enum: ['percent', 'fixed'], default: 'percent' },
  value: { type: Number, required: true, min: 0 }, minOrder: { type: Number, default: 0 },
  usageLimit: { type: Number, default: 0 }, used: { type: Number, default: 0 },
  expiresAt: Date, active: { type: Boolean, default: true },
}, opts));

const AdminUser = models.AdminUser || model('AdminUser', new Schema({
  name: { type: String, default: 'Admin' }, email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
}, opts));

const StoreSettings = models.StoreSettings || model('StoreSettings', new Schema({
  key: { type: String, default: 'main', unique: true },
}, { ...opts, strict: false }));

const Inquiry = models.Inquiry || model('Inquiry', new Schema({
  type: { type: String, enum: ['wholesale', 'contact'], default: 'wholesale' },
  name: { type: String, required: true }, phone: { type: String, required: true },
  businessName: String, city: String, message: { type: String, required: true },
  handled: { type: Boolean, default: false },
}, opts));

export { Category, Product, Order, Customer, Review, Coupon, AdminUser, StoreSettings, Inquiry, mongoose };
