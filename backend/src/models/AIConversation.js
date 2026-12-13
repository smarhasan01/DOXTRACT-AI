const mongoose = require('mongoose');

const aiConversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AIDocument',
      required: true,
      index: true,
    },
    title: {
      type: String,
      default: 'Document Chat',
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AIConversation', aiConversationSchema);
