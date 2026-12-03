const mongoose = require('mongoose');

const financingSchema = new mongoose.Schema({
  requestId: { type: String, required: true, unique: true },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory', required: true },
  vehicleInfo: {
    title: String,
    make: String,
    model: String,
    year: Number,
    price: Number
  },
  customerInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    dob: { type: Date, required: true },
    ssn: { type: String, required: true },
    address: { type: String, required: true }
  },
  financialInfo: {
    annualIncome: { type: Number, required: true },
    employer: String,
    yearsEmployed: Number,
    creditScore: String,
    monthlyHousing: Number
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'in_review'],
    default: 'pending'
  },
  rejectionReason: String,
  approvedAt: Date,
  approvedAmount: Number,
  approvedTerms: String,
  adminNotes: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Financing', financingSchema);
