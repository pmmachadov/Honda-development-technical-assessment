import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  status: String,
  statusDate: Date,
  paymentMethod: String,
  createdAt: Date,
  updatedAt: Date
}, { collection: 'orders' });

export const Order = mongoose.model('Order', orderSchema);
