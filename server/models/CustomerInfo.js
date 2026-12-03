const mongoose = require('mongoose');

const customerInfoSchema = new mongoose.Schema({
  saleId: { type: String, required: true, unique: true },
  paymentId: { type: String, required: true },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory', required: true },
  trackingNumber: { type: String },

  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerAddress: { type: String, required: true },
  customerCity: { type: String, required: true },
  customerState: { type: String, required: true },
  customerZip: { type: String, required: true },

  driversLicenseNumber: { type: String, required: true },
  driversLicenseState: { type: String, required: true, default: 'TX' },
  dateOfBirth: { type: Date, required: true },

  vehicleMake: { type: String, required: true },
  vehicleModel: { type: String, required: true },
  vehicleYear: { type: Number, required: true },
  vehiclePrice: { type: Number, required: true },
  downPayment: { type: Number, required: true },
  remainingBalance: { type: Number, required: true },

  photoIdFrontUrl: { type: String, required: true },
  photoIdBackUrl: { type: String, required: true },

  odometerDisclosureSigned: { type: Boolean, default: false },
  salesContractSigned: { type: Boolean, default: false },
  documentsSentAt: Date,
  documentsSignedAt: Date,

  tinProvided: { type: Boolean, default: false },
  tinValue: { type: String },
  form8300Filed: { type: Boolean, default: false },

  saleDate: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CustomerInfo', customerInfoSchema);
