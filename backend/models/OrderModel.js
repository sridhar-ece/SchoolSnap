const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package' },
  photographer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'pending' },
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
  total: { type: Number, default: 0 },
  photoNumber: String,
  photoDay: String,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
