const Usage = require('../../models/Usage');
const env = require('../../config/env');
const { AppError } = require('../../utils/errors');

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

async function getOrCreateTodayUsage(userId) {
  const usageDate = getTodayDateString();
  const usage = await Usage.findOneAndUpdate(
    { userId, usageDate },
    { $setOnInsert: { userId, usageDate } },
    { new: true, upsert: true }
  );
  return usage;
}

async function assertWithinUsageLimit({ userId, plan = 'free', toolKey }) {
  const limits = env.PLAN_LIMITS[plan] || env.PLAN_LIMITS.free;
  const dailyLimit = limits.dailyLimits[toolKey];
  if (dailyLimit === undefined) {
    throw new AppError(`Unknown usage key: ${toolKey}`, 400, 'INVALID_TOOL_KEY');
  }
  const usage = await getOrCreateTodayUsage(userId);
  const current = usage.perToolUsage?.[toolKey] || 0;
  if (current >= dailyLimit) {
    throw new AppError(
      `Daily limit reached for ${toolKey.replace(/_/g, ' ')} on the ${plan} plan (${dailyLimit}/day).`,
      429,
      'USAGE_LIMIT_EXCEEDED'
    );
  }
  return { current, dailyLimit };
}

async function checkAndIncrementUsage({ userId, plan = 'free', toolKey, fileSize = 0, isAi = false }) {
  const limits = env.PLAN_LIMITS[plan] || env.PLAN_LIMITS.free;
  const dailyLimit = limits.dailyLimits[toolKey];
  if (dailyLimit === undefined) {
    throw new AppError(`Unknown usage key: ${toolKey}`, 400, 'INVALID_TOOL_KEY');
  }

  const usageDate = getTodayDateString();
  const fieldPath = `perToolUsage.${toolKey}`;

  // Atomic check-and-increment to prevent concurrent requests from bypassing limits
  const updated = await Usage.findOneAndUpdate(
    {
      userId,
      usageDate,
      [fieldPath]: { $lt: dailyLimit },
    },
    {
      $inc: {
        [fieldPath]: 1,
        operationCount: isAi ? 0 : 1,
        aiRequestCount: isAi ? 1 : 0,
        totalFileSize: fileSize,
      },
    },
    { new: true }
  );

  if (!updated) {
    // Ensure document exists, then check if it was a limit-exceeded case
    await getOrCreateTodayUsage(userId);
    const retry = await Usage.findOneAndUpdate(
      {
        userId,
        usageDate,
        [fieldPath]: { $lt: dailyLimit },
      },
      {
        $inc: {
          [fieldPath]: 1,
          operationCount: isAi ? 0 : 1,
          aiRequestCount: isAi ? 1 : 0,
          totalFileSize: fileSize,
        },
      },
      { new: true }
    );

    if (!retry) {
      throw new AppError(
        `Daily limit reached for ${toolKey.replace(/_/g, ' ')} on the ${plan} plan (${dailyLimit}/day).`,
        429,
        'USAGE_LIMIT_EXCEEDED'
      );
    }
    return retry;
  }

  return updated;
}

async function getUsageSummary(userId, plan = 'free') {
  const usage = await getOrCreateTodayUsage(userId);
  const limits = env.PLAN_LIMITS[plan] || env.PLAN_LIMITS.free;
  return {
    usageDate: usage.usageDate,
    plan,
    maxFileSizeBytes: limits.maxFileSizeBytes,
    operationCount: usage.operationCount,
    aiRequestCount: usage.aiRequestCount,
    totalFileSize: usage.totalFileSize,
    perToolUsage: usage.perToolUsage,
    dailyLimits: limits.dailyLimits,
  };
}

module.exports = {
  getTodayDateString,
  getOrCreateTodayUsage,
  assertWithinUsageLimit,
  checkAndIncrementUsage,
  getUsageSummary,
};
