import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  orderId: mongoose.Schema.Types.ObjectId,
  productId: mongoose.Schema.Types.ObjectId,
  productName: String,
  quantity: Number,
  price: Number,
  category: String,
  createdAt: Date
}, { collection: 'orderItems' });

export const OrderItem = mongoose.model('OrderItem', orderItemSchema);
