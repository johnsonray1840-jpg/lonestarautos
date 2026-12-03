const mongoose = require('mongoose');

const vehicleMakeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true },
  logoUrl: { type: String },
  country: { type: String },
  founded: { type: Number },
  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('VehicleMake', vehicleMakeSchema);
