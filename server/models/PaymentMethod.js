const mongoose = require('mongoose');

const paymentMethodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['venmo', 'cashapp', 'paypal', 'wire_transfer', 'bank_transfer'],
    unique: true
  },
  displayName: { type: String, required: true },
  accountDetails: {
    username: String,
    email: String,
    phone: String,
    accountNumber: String,
    accountName: String,
    routingNumber: String,
    bankName: String,
    swiftCode: String,
    qrCodeUrl: String,
    instructions: String
  },
  isActive: { type: Boolean, default: true },
  isSuspended: { type: Boolean, default: false },
  displayOrder: { type: Number, default: 0 },
  icon: { type: String, default: '' },
  imageUrl: { type: String, default: '' },
  color: { type: String, default: '#c41e3a' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PaymentMethod', paymentMethodSchema);
