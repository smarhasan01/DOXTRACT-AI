const path = require('path');
const AIDocument = require('../models/AIDocument');
const DocumentChunk = require('../models/DocumentChunk');
const AIConversation = require('../models/AIConversation');
const AIMessage = require('../models/AIMessage');
const { extractDocumentText, chunkText } = require('../services/extraction/extractionService');
const { moveTempFileToPrivateStorage, deletePrivateFile, safeUnlink } = require('../services/storage/storageService');
const { AppError } = require('../utils/errors');

async function uploadDocument(req, res, next) {
  const file = req.file;
  try {
    const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
    const { text, pageCount } = await extractDocumentText(file.path, ext);
    const saved = await moveTempFileToPrivateStorage(file.path, `.${ext}`);

    const doc = await AIDocument.create({
      userId: req.user._id,
      filename: file.originalname,
      fileType: ext,
      fileSize: saved.size,
      storageKey: saved.storageKey,
      extractionStatus: 'completed',
      pageCount,
    });

    const chunks = chunkText(text);
    if (chunks.length > 0) {
      await DocumentChunk.insertMany(
        chunks.map((c) => ({
          documentId: doc._id,
          chunkIndex: c.chunkIndex,
          text: c.text,
          tokenCount: c.tokenCount,
        }))
      );
    }

    res.status(201).json({
      success: true,
      data: {
        document: {
          id: doc._id,
          filename: doc.filename,
          fileType: doc.fileType,
          fileSize: doc.fileSize,
          pageCount: doc.pageCount,
          extractionStatus: doc.extractionStatus,
          chunkCount: chunks.length,
          createdAt: doc.createdAt,
        },
      },
    });
  } catch (err) {
    if (file?.path) await safeUnlink(file.path);
    next(err);
  }
}

async function listDocuments(req, res, next) {
  try {
    const { search, fileType } = req.query;
    const filter = { userId: req.user._id };
    if (fileType && ['pdf', 'docx'].includes(fileType)) {
      filter.fileType = fileType;
    }
    if (search) {
      filter.filename = { $regex: search, $options: 'i' };
    }

    const documents = await AIDocument.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: { documents } });
  } catch (err) {
    next(err);
  }
}

async function getDocument(req, res, next) {
  try {
    const doc = await AIDocument.findOne({ _id: req.params.id, userId: req.user._id });
    if (!doc) {
      return next(new AppError('Document not found.', 404, 'DOCUMENT_NOT_FOUND'));
    }
    const chunkCount = await DocumentChunk.countDocuments({ documentId: doc._id });
    res.status(200).json({ success: true, data: { document: doc, chunkCount } });
  } catch (err) {
    next(err);
  }
}

async function deleteDocument(req, res, next) {
  try {
    const doc = await AIDocument.findOne({ _id: req.params.id, userId: req.user._id });
    if (!doc) {
      return next(new AppError('Document not found.', 404, 'DOCUMENT_NOT_FOUND'));
    }

    await deletePrivateFile(doc.storageKey);
    await DocumentChunk.deleteMany({ documentId: doc._id });

    const conversations = await AIConversation.find({ documentId: doc._id, userId: req.user._id });
    const convIds = conversations.map((c) => c._id);
    if (convIds.length > 0) {
      await AIMessage.deleteMany({ conversationId: { $in: convIds } });
      await AIConversation.deleteMany({ _id: { $in: convIds } });
    }

    await doc.deleteOne();
    res.status(200).json({ success: true, data: { message: 'Document deleted successfully.' } });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  uploadDocument,
  listDocuments,
  getDocument,
  deleteDocument,
};
