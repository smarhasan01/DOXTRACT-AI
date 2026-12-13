const mongoose = require('mongoose');

const processedFileSchema = new mongoose.Schema(
  {
    historyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ProcessingHistory',
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    storageKey: {
      type: String,
      required: true,
    },
    outputFilename: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
      required: true,
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ProcessedFile', processedFileSchema);
