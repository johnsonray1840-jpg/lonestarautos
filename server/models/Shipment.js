const mongoose = require('mongoose');

const SHIPMENT_STATUSES = [
  'pending',
  'in-transit',
  'delivered',
  'delayed',
  'paused',
  'on-hold',
  'seized'
];

const shipmentSchema = new mongoose.Schema({
  trackingNumber: { type: String, required: true, unique: true },
  customerInfo: { name: String, email: String, phone: String },
  vehicleInfo: { make: String, model: String, year: Number, color: String },
  pickupLocation: {
    address: String,
    city: String,
    state: String,
    zipCode: String,
    coordinates: { lat: Number, lng: Number }
  },
  deliveryLocation: {
    address: String,
    city: String,
    state: String,
    zipCode: String,
    coordinates: { lat: Number, lng: Number }
  },
  route: {
    points: [{ lat: Number, lng: Number }],
    totalDistance: Number,
    majorCities: [String],
    highways: [String]
  },
  tracking: {
    isActive: { type: Boolean, default: false },
    startTime: Date,
    estimatedArrival: Date,
    totalDuration: Number,
    progress: { type: Number, default: 0 },
    currentPosition: { lat: Number, lng: Number, address: String, lastUpdated: Date },
    distanceRemaining: Number,
    timeRemaining: Number,
    status: { type: String, enum: SHIPMENT_STATUSES, default: 'pending' },
    previousStatus: String,
    wasActiveBeforeSeizure: { type: Boolean, default: false },
    releasedAt: Date,
    releaseReason: String,
    pausedAt: Date,
    pauseReason: String,
    pausedProgress: Number,
    pausedPosition: { lat: Number, lng: Number, address: String },
    holdAt: Date,
    holdReason: String,
    holdProgress: Number,
    seizedAt: Date,
    seizeReason: String,
    seizedProgress: Number,
    manualOverride: {
      isActive: { type: Boolean, default: false },
      customLat: Number,
      customLng: Number,
      customProgress: Number,
      setBy: String,
      setAt: Date,
      reason: String
    }
  },
  milestones: [{
    name: String,
    description: String,
    threshold: Number,
    reached: { type: Boolean, default: false },
    reachedAt: Date,
    emailSent: { type: Boolean, default: false }
  }],
  history: [{
    status: String,
    timestamp: Date,
    location: String,
    description: String
  }],
  carrierInfo: { company: String, driverName: String, driverPhone: String },
  status: { type: String, enum: SHIPMENT_STATUSES, default: 'pending' },
  estimatedDelivery: Date,
  actualDelivery: Date,
  shippingCost: Number,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Shipment', shipmentSchema);
