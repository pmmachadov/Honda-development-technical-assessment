import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  country: String,
  isActive: Boolean,
  role: String,
  kycStatus: String,
  createdAt: Date,
  lastLoginAt: Date
}, { collection: 'users' });

export const User = mongoose.model('User', userSchema);
