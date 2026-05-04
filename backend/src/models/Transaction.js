import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  orderId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  status: String,
  paymentMethod: String,
  reference: String,
  failureReason: String,
  createdAt: Date
}, { collection: 'transactions' });

export const Transaction = mongoose.model('Transaction', transactionSchema);
