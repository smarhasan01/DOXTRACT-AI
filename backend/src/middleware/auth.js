const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const { AppError } = require('../utils/errors');

async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const token =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : null;

    if (!token) {
      return next(new AppError('Authentication required.', 401, 'UNAUTHORIZED'));
    }

    let decoded;
    try {
      decoded = jwt.verify(token, env.jwtSecret);
    } catch {
      return next(new AppError('Invalid or expired session token.', 401, 'INVALID_TOKEN'));
    }

    const user = await User.findById(decoded.userId).select('-passwordHash');
    if (!user) {
      return next(new AppError('User account not found.', 401, 'UNAUTHORIZED'));
    }
    if (user.accountStatus !== 'active') {
      return next(new AppError('Account is suspended.', 403, 'ACCOUNT_SUSPENDED'));
    }

    let plan = 'free';
    if (user.currentSubscriptionId) {
      const sub = await Subscription.findById(user.currentSubscriptionId);
      if (sub && sub.status === 'active' && (!sub.expiryDate || sub.expiryDate > new Date())) {
        plan = sub.plan;
      }
    }

    req.user = user;
    req.userPlan = plan;
    return next();
  } catch (err) {
    return next(err);
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return next(new AppError('Admin access required.', 403, 'FORBIDDEN'));
  }
  return next();
}

module.exports = { authenticate, requireAdmin };
