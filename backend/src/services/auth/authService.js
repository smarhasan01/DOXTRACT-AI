const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const User = require('../../models/User');
const Subscription = require('../../models/Subscription');
const { AppError } = require('../../utils/errors');

function signToken(userId) {
  return jwt.sign({ userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

function sanitizeUser(user, plan = 'free') {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    accountStatus: user.accountStatus,
    plan,
    createdAt: user.createdAt,
  };
}

async function registerUser({ name, email, password }) {
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new AppError('An account with this email already exists.', 409, 'EMAIL_EXISTS');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
  });

  const subscription = await Subscription.create({
    userId: user._id,
    plan: 'free',
    status: 'active',
  });

  user.currentSubscriptionId = subscription._id;
  await user.save();

  const token = signToken(user._id);
  return {
    token,
    user: sanitizeUser(user, 'free'),
  };
}

async function loginUser({ email, password }) {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  if (!user) {
    throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
  }

  if (user.accountStatus !== 'active') {
    throw new AppError('Your account has been suspended.', 403, 'ACCOUNT_SUSPENDED');
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
  }

  let plan = 'free';
  if (user.currentSubscriptionId) {
    const sub = await Subscription.findById(user.currentSubscriptionId);
    if (sub && sub.status === 'active' && (!sub.expiryDate || sub.expiryDate > new Date())) {
      plan = sub.plan;
    }
  }

  const token = signToken(user._id);
  return {
    token,
    user: sanitizeUser(user, plan),
  };
}

async function requestPasswordReset(email) {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    // Do not reveal whether email exists
    return { message: 'If an account exists with this email, a reset token has been generated.' };
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
  await user.save();

  // In production, send rawToken via email. For academic MVP, return only in non-production for testing.
  const response = {
    message: 'If an account exists with this email, a reset token has been generated.',
  };
  if (env.nodeEnv !== 'production') {
    response.devResetToken = rawToken;
  }
  return response;
}

async function resetPassword({ token, newPassword }) {
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() },
  }).select('+passwordHash +resetPasswordToken +resetPasswordExpires');

  if (!user) {
    throw new AppError('Invalid or expired password reset token.', 400, 'INVALID_RESET_TOKEN');
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.resetPasswordToken = null;
  user.resetPasswordExpires = null;
  await user.save();

  return { message: 'Password has been reset successfully.' };
}

module.exports = {
  registerUser,
  loginUser,
  requestPasswordReset,
  resetPassword,
  sanitizeUser,
};
