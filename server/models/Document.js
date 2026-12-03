const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  shipmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shipment', required: true },
  customerEmail: { type: String, required: true },
  documentType: {
    type: String,
    enum: ['insurance', 'registration', 'bill_of_lading', 'inspection', 'other'],
    required: true
  },
  fileName: String,
  fileUrl: String,
  fileSize: Number,
  mimeType: String,
  status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  uploadedAt: { type: Date, default: Date.now },
  verifiedAt: Date,
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  notes: String
});

module.exports = mongoose.model('Document', documentSchema);
