const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  metrics: {
    totalSales: { type: Number, default: 0 },
    totalRevenue: { type: Number, default: 0 },
    activeShipments: { type: Number, default: 0 },
    completedShipments: { type: Number, default: 0 },
    averageDeliveryTime: { type: Number, default: 0 },
    customerSatisfaction: { type: Number, default: 0 }
  },
  dailyStats: {
    views: { type: Number, default: 0 },
    inquiries: { type: Number, default: 0 },
    sales: { type: Number, default: 0 }
  }
});

module.exports = mongoose.model('Analytics', analyticsSchema);
