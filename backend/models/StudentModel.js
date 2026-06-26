const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  className: { type: String, required: true },
  parentName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  packageName: { type: String, required: true },
  packagePrice: { type: Number, required: true, default: 0 },
  photoDay: String,
  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
  qrCode: { type: String, unique: true },
  photoNumber: String,
  photoUrl: String,
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
