const { getUsageSummary } = require('../services/usage/usageService');
const Subscription = require('../models/Subscription');
const ProcessingHistory = require('../models/ProcessingHistory');
const ProcessedFile = require('../models/ProcessedFile');
const env = require('../config/env');
const User = require('../models/User');
const { AppError } = require('../utils/errors');

async function getUsage(req, res, next) {
  try {
    const summary = await getUsageSummary(req.user._id, req.userPlan);
    res.status(200).json({ success: true, data: summary });
  } catch (err) { next(err); }
}

async function getSubscription(req, res, next) {
  try {
    const sub = req.user.currentSubscriptionId ? await Subscription.findById(req.user.currentSubscriptionId) : null;
    res.status(200).json({ success: true, data: { plan: req.userPlan, subscription: sub, planLimits: env.PLAN_LIMITS } });
  } catch (err) { next(err); }
}

async function requestUpgrade(req, res, next) {
  try {
    const { plan, billingCycle } = req.body || {};
    if (!['pro', 'business'].includes(plan) || !['monthly', 'yearly'].includes(billingCycle)) {
      return next(new AppError('Choose a valid plan and billing cycle.', 400, 'INVALID_PLAN_REQUEST'));
    }

    const prices = {
      pro: { monthly: 7.99, yearly: 79.99 },
      business: { monthly: 11.99, yearly: 119.99 },
    };
    let sub = req.user.currentSubscriptionId ? await Subscription.findById(req.user.currentSubscriptionId) : null;
    if (sub?.status === 'pending_upgrade') {
      return next(new AppError('You already have an upgrade request awaiting review.', 409, 'UPGRADE_ALREADY_PENDING'));
    }
    if (['pro', 'business'].includes(req.userPlan)) {
      return next(new AppError('Your paid plan is already active.', 409, 'PAID_PLAN_ACTIVE'));
    }

    if (!sub) {
      sub = await Subscription.create({ userId: req.user._id, plan: 'free' });
      await User.findByIdAndUpdate(req.user._id, { currentSubscriptionId: sub._id });
    }

    sub.requestedPlan = plan;
    sub.billingCycle = billingCycle;
    sub.requestedPrice = prices[plan][billingCycle];
    sub.status = 'pending_upgrade';
    await sub.save();

    res.status(200).json({
      success: true,
      data: {
        message: `Your ${plan === 'pro' ? 'Pro' : 'Business'} plan request (${billingCycle}) has been submitted for manual review. No payment has been collected.`,
        subscription: sub,
      },
    });
  } catch (err) { next(err); }
}

async function getHistory(req, res, next) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      ProcessingHistory.find({ userId: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      ProcessingHistory.countDocuments({ userId: req.user._id }),
    ]);
    const historyIds = items.map((i) => i._id);
    const files = await ProcessedFile.find({ historyId: { $in: historyIds }, userId: req.user._id }).lean();
    const fileMap = new Map(files.map((f) => [String(f.historyId), f]));
    const enriched = items.map((item) => {
      const f = fileMap.get(String(item._id));
      const isAvailable = Boolean(f && (!f.expiresAt || f.expiresAt > new Date()));
      return { ...item, outputAvailable: isAvailable, downloadUrl: isAvailable ? `/api/files/${f._id}/download` : null, outputFilename: f ? f.outputFilename : null };
    });
    res.status(200).json({ success: true, data: { items: enriched, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } } });
  } catch (err) { next(err); }
}

module.exports = { getUsage, getSubscription, requestUpgrade, getHistory };
