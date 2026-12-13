const AIDocument = require('../models/AIDocument');
const AIConversation = require('../models/AIConversation');
const AIMessage = require('../models/AIMessage');
const aiService = require('../services/ai/aiService');
const { checkAndIncrementUsage } = require('../services/usage/usageService');
const { AppError } = require('../utils/errors');

async function verifyDocumentOwnership(documentId, userId) {
  const doc = await AIDocument.findOne({ _id: documentId, userId });
  if (!doc) {
    throw new AppError('Document not found or access denied.', 404, 'DOCUMENT_NOT_FOUND');
  }
  if (doc.extractionStatus !== 'completed') {
    throw new AppError('Document text is not ready for AI processing.', 422, 'DOCUMENT_NOT_READY');
  }
  return doc;
}

async function summarize(req, res, next) {
  try {
    const { documentId, mode = 'short' } = req.body;
    await verifyDocumentOwnership(documentId, req.user._id);
    await checkAndIncrementUsage({
      userId: req.user._id,
      plan: req.userPlan,
      toolKey: 'ai_summarize',
      isAi: true,
    });

    const summary = await aiService.summarizeDocument(documentId, mode);
    res.status(200).json({ success: true, data: { summary, mode } });
  } catch (err) {
    next(err);
  }
}

async function chat(req, res, next) {
  try {
    const { documentId, question, conversationId } = req.body;
    const doc = await verifyDocumentOwnership(documentId, req.user._id);

    await checkAndIncrementUsage({
      userId: req.user._id,
      plan: req.userPlan,
      toolKey: 'ai_chat',
      isAi: true,
    });

    let conversation;
    if (conversationId) {
      conversation = await AIConversation.findOne({ _id: conversationId, userId: req.user._id, documentId });
    }
    if (!conversation) {
      conversation = await AIConversation.create({
        userId: req.user._id,
        documentId,
        title: `Chat: ${doc.filename}`,
      });
    }

    const history = await AIMessage.find({ conversationId: conversation._id }).sort({ createdAt: 1 }).limit(10);
    const answer = await aiService.chatWithDocument(documentId, question, history);

    await AIMessage.create([
      { conversationId: conversation._id, role: 'user', content: question, messageType: 'chat' },
      { conversationId: conversation._id, role: 'assistant', content: answer, messageType: 'chat' },
    ]);

    res.status(200).json({
      success: true,
      data: {
        conversationId: conversation._id,
        answer,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function keyPoints(req, res, next) {
  try {
    const { documentId } = req.body;
    await verifyDocumentOwnership(documentId, req.user._id);
    await checkAndIncrementUsage({
      userId: req.user._id,
      plan: req.userPlan,
      toolKey: 'ai_key_points',
      isAi: true,
    });

    const keyPointsText = await aiService.generateKeyPoints(documentId);
    res.status(200).json({ success: true, data: { keyPoints: keyPointsText } });
  } catch (err) {
    next(err);
  }
}

async function extract(req, res, next) {
  try {
    const { documentId, fields } = req.body;
    await verifyDocumentOwnership(documentId, req.user._id);
    await checkAndIncrementUsage({
      userId: req.user._id,
      plan: req.userPlan,
      toolKey: 'ai_extract',
      isAi: true,
    });

    const extracted = await aiService.extractStructuredData(documentId, fields);
    res.status(200).json({ success: true, data: { extracted } });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  summarize,
  chat,
  keyPoints,
  extract,
};
