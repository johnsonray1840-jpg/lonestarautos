const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  downPayment: { type: Number, default: 0 },
  year: { type: Number, required: true },
  mileage: { type: String, required: true },
  engine: { type: String, required: true },
  make: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  color: { type: String, required: true },
  transmission: { type: String, default: 'Automatic' },
  fuelType: { type: String, default: 'Gasoline' },
  drivetrain: { type: String, default: 'AWD' },
  horsepower: { type: String },
  condition: { type: String, enum: ['New', 'Certified Pre-Owned', 'Used'], default: 'Certified Pre-Owned' },
  status: { type: String, enum: ['Available', 'Sold', 'Reserved'], default: 'Available' },
  images: [{ type: String }],
  featured: { type: Boolean, default: false },
  description: { type: String },
  features: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Inventory', inventorySchema);
