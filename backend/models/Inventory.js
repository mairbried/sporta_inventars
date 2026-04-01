const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  status: { type: String, enum: ['available', 'borrowed', 'damaged'], default: 'available' },
  quantity: { type: Number, default: 1 },
  location: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);