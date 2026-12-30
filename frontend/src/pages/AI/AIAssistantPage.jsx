import { useEffect, useState } from 'react';
import { Sparkles, FileText, Send, Loader2, AlertCircle, Copy, Check, Trash2 } from 'lucide-react';
import api from '../../services/api';
import FileDropzone, { formatBytes } from '../../components/FileDropzone';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function AIAssistantPage() {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [uploadFiles, setUploadFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [deletingDocId, setDeletingDocId] = useState(null);

  const [activeTab, setActiveTab] = useState('summarize'); // summarize | chat | key_points | extract
  const [summaryMode, setSummaryMode] = useState('short');
  const [extractFields, setExtractFields] = useState('names, dates, amounts, contacts');
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [conversationId, setConversationId] = useState(null);

  const [aiResult, setAiResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [error, setError] = useState('');

  async function fetchDocuments() {
    if (!user) return;
    try {
      const res = await api.get('/documents');
      const docs = res.data.data.documents || [];
      setDocuments(docs);
      if (docs.length > 0 && !selectedDoc) {
        setSelectedDoc(docs[0]);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    fetchDocuments();
  }, [user]);

  async function handleUpload() {
    if (!uploadFiles.length) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', uploadFiles[0]);
      const res = await api.post('/documents/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const newDoc = res.data.data.document;
      setUploadFiles([]);
      await fetchDocuments();
      setSelectedDoc(newDoc);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteDocument(doc) {
    const id = doc._id || doc.id;
    if (!id || deletingDocId) return;
    const confirmed = window.confirm(`Delete "${doc.filename}" from My AI Documents? This action cannot be undone.`);
    if (!confirmed) return;

    setDeletingDocId(id);
    setError('');
    try {
      await api.delete(`/documents/${id}`);
      setDocuments((prev) => {
        const remaining = prev.filter((item) => (item._id || item.id) !== id);
        if ((selectedDoc?._id || selectedDoc?.id) === id) {
          setSelectedDoc(remaining[0] || null);
          setAiResult(null);
          setChatHistory([]);
          setConversationId(null);
        }
        return remaining;
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not delete this document.');
    } finally {
      setDeletingDocId(null);
    }
  }

  async function runAiAction() {
    if (!selectedDoc) return;
    setLoadingAi(true);
    setError('');
    try {
      if (activeTab === 'summarize') {
        const res = await api.post('/ai/summarize', {
          documentId: selectedDoc._id || selectedDoc.id,
          mode: summaryMode,
        });
        setAiResult(res.data.data.summary);
      } else if (activeTab === 'key_points') {
        const res = await api.post('/ai/key-points', {
          documentId: selectedDoc._id || selectedDoc.id,
        });
        setAiResult(res.data.data.keyPoints);
      } else if (activeTab === 'extract') {
        const fields = extractFields
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const res = await api.post('/ai/extract', {
          documentId: selectedDoc._id || selectedDoc.id,
          fields,
        });
        setAiResult(JSON.stringify(res.data.data.extracted, null, 2));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingAi(false);
    }
  }

  async function handleSendChat(e) {
    e.preventDefault();
    if (!selectedDoc || !question.trim()) return;
    const q = question.trim();
    setQuestion('');
    setChatHistory((prev) => [...prev, { role: 'user', content: q }]);
    setLoadingAi(true);
    setError('');

    try {
      const res = await api.post('/ai/chat', {
        documentId: selectedDoc._id || selectedDoc.id,
        question: q,
        conversationId,
      });
      setConversationId(res.data.data.conversationId);
      setChatHistory((prev) => [...prev, { role: 'assistant', content: res.data.data.answer }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingAi(false);
    }
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <Sparkles className="w-10 h-10 text-ai mx-auto" />
        <h1 className="text-2xl font-bold text-navy">AI Document Assistant</h1>
        <p className="text-sm text-muted">Log in to upload documents, summarize, chat, and extract structured data.</p>
        <Link to="/login" className="inline-block px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-medium">
          Login to Continue
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 max-w-none px-2 sm:px-3 lg:px-4 py-2 sm:py-3 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-ai" />
          AI Document Assistant
        </h1>
        <p className="text-xs text-muted mt-1">
          Note: Selected document text is sent to the configured external AI provider (Gemini) to generate responses.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 flex items-start gap-2 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-4 space-y-5">
          <div className="card-hover bg-surface border border-line rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-semibold text-ink">Upload AI Document</h2>
            <FileDropzone
              accept=".pdf,.docx"
              supportedLabel="PDF or DOCX"
              maxSizeLabel={user.plan === 'premium' ? '50 MB' : '10 MB'}
              files={uploadFiles}
              onFilesChange={setUploadFiles}
            />
            <button
              type="button"
              disabled={!uploadFiles.length || uploading}
              onClick={handleUpload}
              className="w-full py-2 rounded-lg bg-navy text-white text-sm font-medium disabled:opacity-50"
            >
              {uploading ? 'Extracting Text...' : 'Upload & Extract'}
            </button>
          </div>

          <div className="card-hover bg-surface border border-line rounded-xl p-4 space-y-3 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-ink">My AI Documents</h2>
              <span className="text-[11px] text-muted">{documents.length} file{documents.length === 1 ? '' : 's'}</span>
            </div>
            {documents.length === 0 ? (
              <p className="text-xs text-muted">No documents uploaded yet.</p>
            ) : (
              <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {documents.map((doc) => {
                  const id = doc._id || doc.id;
                  const active = (selectedDoc?._id || selectedDoc?.id) === id;
                  return (
                    <li key={id} className={`flex items-center gap-2 rounded-lg border p-2 transition-colors ${
                      active ? 'border-ai bg-ai/5' : 'border-line hover:bg-canvas'
                    }`}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDoc(doc);
                          setAiResult(null);
                          setChatHistory([]);
                          setConversationId(null);
                        }}
                        className="min-w-0 flex-1 text-left px-1 py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ai"
                      >
                        <div className="flex items-center gap-2 font-medium text-ink text-xs min-w-0">
                          <FileText className="w-3.5 h-3.5 text-navy shrink-0" />
                          <span className="truncate">{doc.filename}</span>
                        </div>
                        <div className="mt-1 text-[11px] text-muted pl-5">
                          {doc.fileType?.toUpperCase()} • {formatBytes(doc.fileSize)} • {doc.pageCount || 1} page(s)
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDocument(doc)}
                        disabled={deletingDocId === id || Boolean(deletingDocId)}
                        title="Delete document"
                        aria-label={`Delete ${doc.filename}`}
                        className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:border-red-300 disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                      >
                        {deletingDocId === id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <Trash2 className="w-4 h-4" />
                            <span className="text-xs font-semibold">Delete</span>
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="card-hover lg:col-span-8 bg-surface border border-line rounded-xl p-5 flex flex-col min-h-[480px]">
          {!selectedDoc ? (
            <div className="flex-1 flex items-center justify-center text-sm text-muted">
              Select or upload a document on the left to begin.
            </div>
          ) : (
            <div className="flex-1 flex flex-col space-y-4">
              <div className="flex flex-wrap gap-2 border-b border-line pb-3">
                {[
                  { id: 'summarize', label: 'Summarize' },
                  { id: 'chat', label: 'Chat with Document' },
                  { id: 'key_points', label: 'Key Points' },
                  { id: 'extract', label: 'Data Extraction' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setAiResult(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      activeTab === tab.id ? 'bg-ai text-white' : 'bg-canvas text-ink hover:bg-line/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'summarize' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      value={summaryMode}
                      onChange={(e) => setSummaryMode(e.target.value)}
                      className="px-3 py-2 border border-line rounded-lg text-sm bg-surface"
                    >
                      <option value="short">Short Summary</option>
                      <option value="detailed">Detailed Summary</option>
                      <option value="topics">Main Topics</option>
                      <option value="findings">Important Findings</option>
                    </select>
                    <button
                      type="button"
                      disabled={loadingAi}
                      onClick={runAiAction}
                      className="px-4 py-2 rounded-lg bg-ai text-white text-sm font-medium disabled:opacity-50 inline-flex items-center gap-2"
                    >
                      {loadingAi && <Loader2 className="w-4 h-4 animate-spin" />}
                      Generate Summary
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'key_points' && (
                <div>
                  <button
                    type="button"
                    disabled={loadingAi}
                    onClick={runAiAction}
                    className="px-4 py-2 rounded-lg bg-ai text-white text-sm font-medium disabled:opacity-50 inline-flex items-center gap-2"
                  >
                    {loadingAi && <Loader2 className="w-4 h-4 animate-spin" />}
                    Extract Key Points
                  </button>
                </div>
              )}

              {activeTab === 'extract' && (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={extractFields}
                    onChange={(e) => setExtractFields(e.target.value)}
                    placeholder="Fields to extract (comma-separated)"
                    className="w-full px-3 py-2 border border-line rounded-lg text-sm"
                  />
                  <button
                    type="button"
                    disabled={loadingAi}
                    onClick={runAiAction}
                    className="px-4 py-2 rounded-lg bg-ai text-white text-sm font-medium disabled:opacity-50 inline-flex items-center gap-2"
                  >
                    {loadingAi && <Loader2 className="w-4 h-4 animate-spin" />}
                    Extract Structured Data
                  </button>
                </div>
              )}

              {activeTab !== 'chat' && aiResult && (
                <div className="bg-canvas border border-line rounded-xl p-4 space-y-2">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(aiResult);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                      }}
                      className="px-2.5 py-1 rounded-md border border-line bg-surface text-xs font-medium text-ink hover:bg-canvas inline-flex items-center gap-1"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy Result'}
                    </button>
                  </div>
                  <div className="text-sm text-ink whitespace-pre-wrap overflow-x-auto">{aiResult}</div>
                </div>
              )}

              {activeTab === 'chat' && (
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="flex-1 space-y-3 max-h-80 overflow-y-auto pr-1">
                    {chatHistory.length === 0 && (
                      <p className="text-xs text-muted">Ask any question about "{selectedDoc.filename}".</p>
                    )}
                    {chatHistory.map((msg, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl text-sm max-w-[85%] whitespace-pre-wrap ${
                          msg.role === 'user'
                            ? 'bg-navy text-white ml-auto'
                            : 'bg-canvas border border-line text-ink'
                        }`}
                      >
                        {msg.content}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSendChat} className="flex gap-2">
                    <input
                      type="text"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Ask a question about this document..."
                      className="flex-1 px-3 py-2 border border-line rounded-lg text-sm focus:outline-none focus:border-ai"
                    />
                    <button
                      type="submit"
                      disabled={loadingAi || !question.trim()}
                      className="px-4 py-2 rounded-lg bg-ai text-white text-sm font-medium disabled:opacity-50 inline-flex items-center gap-1"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
