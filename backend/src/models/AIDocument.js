const mongoose = require('mongoose');

const aiDocumentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    filename: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ['pdf', 'docx'],
      required: true,
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    storageKey: {
      type: String,
      required: true,
    },
    extractionStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'unsupported_scanned'],
      default: 'pending',
    },
    extractionError: {
      type: String,
      default: null,
    },
    pageCount: {
      type: Number,
      default: 0,
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AIDocument', aiDocumentSchema);
