const User = require('../models/User');
const Subscription = require('../models/Subscription');
const ProcessingHistory = require('../models/ProcessingHistory');
const Usage = require('../models/Usage');
const { AppError } = require('../utils/errors');

async function getOverview(req, res, next) {
  try {
    const [totalUsers, premiumUsers, totalProcessed, statusCounts, recentActivity] = await Promise.all([
      User.countDocuments(),
      Subscription.countDocuments({ plan: { $in: ['premium', 'pro', 'business'] }, status: 'active' }),
      ProcessingHistory.countDocuments(),
      ProcessingHistory.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      ProcessingHistory.find().sort({ createdAt: -1 }).limit(10).populate('userId', 'name email'),
    ]);

    const freeUsers = Math.max(0, totalUsers - premiumUsers);
    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        freeUsers,
        premiumUsers,
        totalProcessed,
        statusOverview: statusCounts,
        recentActivity,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function listUsers(req, res, next) {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 }).populate('currentSubscriptionId');
    res.status(200).json({ success: true, data: { users } });
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const { accountStatus, role, plan } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) {
      return next(new AppError('User not found.', 404, 'USER_NOT_FOUND'));
    }

    if (accountStatus && ['active', 'suspended'].includes(accountStatus)) {
      user.accountStatus = accountStatus;
    }
    if (role && ['user', 'admin'].includes(role)) {
      user.role = role;
    }
    await user.save();

    if (plan && ['free', 'premium', 'pro', 'business'].includes(plan)) {
      let subscription = user.currentSubscriptionId
        ? await Subscription.findById(user.currentSubscriptionId)
        : null;
      if (!subscription) {
        subscription = await Subscription.create({ userId: user._id, plan: 'free' });
      }
      const startDate = new Date();
      const billingCycle = subscription.billingCycle || 'monthly';
      const expiryDate = plan === 'free' ? null : new Date(startDate);
      if (expiryDate) {
        expiryDate.setMonth(expiryDate.getMonth() + (billingCycle === 'yearly' ? 12 : 1));
      }
      subscription.plan = plan;
      subscription.status = 'active';
      subscription.startDate = startDate;
      subscription.expiryDate = expiryDate;
      subscription.requestedPlan = null;
      await subscription.save();
      if (!user.currentSubscriptionId) {
        user.currentSubscriptionId = subscription._id;
        await user.save();
      }
    }

    const updated = await User.findById(user._id).select('-passwordHash').populate('currentSubscriptionId');
    res.status(200).json({ success: true, data: { user: updated } });
  } catch (err) {
    next(err);
  }
}

async function getProcessingLogs(req, res, next) {
  try {
    const logs = await ProcessingHistory.find().sort({ createdAt: -1 }).limit(50).populate('userId', 'name email');
    res.status(200).json({ success: true, data: { logs } });
  } catch (err) {
    next(err);
  }
}

async function getUsageAnalytics(req, res, next) {
  try {
    const analytics = await Usage.aggregate([
      {
        $group: {
          _id: '$usageDate',
          totalOperations: { $sum: '$operationCount' },
          totalAiRequests: { $sum: '$aiRequestCount' },
          totalFileSize: { $sum: '$totalFileSize' },
        },
      },
      { $sort: { _id: -1 } },
      { $limit: 30 },
    ]);
    res.status(200).json({ success: true, data: { analytics } });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getOverview,
  listUsers,
  updateUser,
  getProcessingLogs,
  getUsageAnalytics,
};
