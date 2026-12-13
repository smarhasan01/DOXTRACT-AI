const authService = require('../services/auth/authService');
const User = require('../models/User');

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const result = await authService.registerUser({ name, email, password });
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser({ email, password });
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function logout(req, res) {
  res.status(200).json({ success: true, data: { message: 'Logged out successfully.' } });
}

async function me(req, res) {
  res.status(200).json({
    success: true,
    data: {
      user: authService.sanitizeUser(req.user, req.userPlan),
    },
  });
}

async function forgotPassword(req, res, next) {
  try {
    const result = await authService.requestPasswordReset(req.body.email);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function resetPassword(req, res, next) {
  try {
    const result = await authService.resetPassword({
      token: req.body.token,
      newPassword: req.body.password,
    });
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res) {
  res.status(200).json({
    success: true,
    data: { user: authService.sanitizeUser(req.user, req.userPlan) },
  });
}

async function updateProfile(req, res, next) {
  try {
    const { name } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true, runValidators: true }
    );
    res.status(200).json({
      success: true,
      data: { user: authService.sanitizeUser(user, req.userPlan) },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
  logout,
  me,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
};
