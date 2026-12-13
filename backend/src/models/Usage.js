const mongoose = require('mongoose');

const usageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    usageDate: {
      type: String, // YYYY-MM-DD
      required: true,
    },
    operationCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    aiRequestCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalFileSize: {
      type: Number,
      default: 0,
      min: 0,
    },
    perToolUsage: {
      word_to_pdf: { type: Number, default: 0 },
      pdf_to_word: { type: Number, default: 0 },
      merge_pdf: { type: Number, default: 0 },
      split_pdf: { type: Number, default: 0 },
      compress_pdf: { type: Number, default: 0 },
      ai_summarize: { type: Number, default: 0 },
      ai_chat: { type: Number, default: 0 },
      ai_key_points: { type: Number, default: 0 },
      ai_extract: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

usageSchema.index({ userId: 1, usageDate: 1 }, { unique: true });

module.exports = mongoose.model('Usage', usageSchema);
