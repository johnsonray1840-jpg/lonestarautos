const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  paymentId: { type: String, required: true, unique: true },
  reservationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Reservation' },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory', required: true },
  vehicleInfo: {
    title: String,
    make: String,
    model: String,
    year: Number,
    price: Number,
    images: [String]
  },
  customerInfo: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true }
  },
  deliveryDetails: {
    vehicleType: String,
    distance: Number,
    shippingCost: Number,
    preferredDate: Date,
    preferredTime: String,
    specialInstructions: String
  },
  paymentType: {
    type: String,
    enum: ['down_payment', 'full_payment', 'wire_transfer'],
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['paypal', 'venmo', 'cashapp', 'wire_transfer', 'card', 'unknown'],
    required: true,
    default: 'unknown'
  },
  amount: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  remainingBalance: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'failed'],
    default: 'pending'
  },
  rejectionReason: String,
  approvedAt: Date,
  rejectedAt: Date,
  adminNotes: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', paymentSchema);
