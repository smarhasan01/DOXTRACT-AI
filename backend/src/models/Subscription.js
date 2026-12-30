const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    plan: { type: String, enum: ['free', 'premium', 'pro', 'business'], default: 'free' },
    status: { type: String, enum: ['active', 'cancelled', 'expired', 'pending_upgrade'], default: 'active' },
    requestedPlan: { type: String, enum: ['pro', 'business'], default: null },
    billingCycle: { type: String, enum: ['monthly', 'yearly'], default: null },
    requestedPrice: { type: Number, default: null, min: 0 },
    startDate: { type: Date, default: Date.now },
    expiryDate: { type: Date, default: null },
    paymentReference: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Subscription', subscriptionSchema);
