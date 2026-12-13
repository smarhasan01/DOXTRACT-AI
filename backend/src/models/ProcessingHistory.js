const mongoose = require('mongoose');

const processingHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    originalFilename: {
      type: String,
      required: true,
    },
    processingType: {
      type: String,
      enum: ['word_to_pdf', 'pdf_to_word', 'merge_pdf', 'split_pdf', 'compress_pdf'],
      required: true,
    },
    status: {
      type: String,
      enum: ['waiting', 'uploading', 'processing', 'completed', 'failed'],
      default: 'waiting',
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    errorMessage: {
      type: String,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

processingHistorySchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('ProcessingHistory', processingHistorySchema);
