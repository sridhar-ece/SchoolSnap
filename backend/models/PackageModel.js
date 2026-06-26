const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
}, { timestamps: true });

module.exports = mongoose.model('Package', packageSchema);
