import { useEffect, useState } from 'react';
import { Trash2, Search, FileText } from 'lucide-react';
import api from '../../services/api';
import { formatBytes } from '../../components/FileDropzone';

export default function MyDocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState('');
  const [fileType, setFileType] = useState('');
  const [loading, setLoading] = useState(true);

  async function fetchDocs() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (fileType) params.set('fileType', fileType);
      const res = await api.get(`/documents?${params.toString()}`);
      setDocuments(res.data.data.documents || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDocs();
  }, [fileType]);

  async function handleDelete(id) {
    await api.delete(`/documents/${id}`);
    setDocuments((prev) => prev.filter((d) => d._id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">My Documents</h1>
        <p className="text-sm text-muted mt-1">Manage your uploaded AI documents.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-muted absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchDocs()}
            placeholder="Search by filename..."
            className="w-full pl-9 pr-3 py-2 border border-line rounded-lg text-sm bg-surface"
          />
        </div>
        <select
          value={fileType}
          onChange={(e) => setFileType(e.target.value)}
          className="px-3 py-2 border border-line rounded-lg text-sm bg-surface"
        >
          <option value="">All Types</option>
          <option value="pdf">PDF</option>
          <option value="docx">DOCX</option>
        </select>
        <button
          type="button"
          onClick={fetchDocs}
          className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium"
        >
          Search
        </button>
      </div>

      <div className="bg-surface border border-line rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 text-sm text-muted">Loading documents...</div>
        ) : documents.length === 0 ? (
          <div className="p-6 text-sm text-muted">No documents found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-canvas border-b border-line text-xs text-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Filename</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Uploaded</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {documents.map((doc) => (
                  <tr key={doc._id}>
                    <td className="px-4 py-3 font-medium text-ink flex items-center gap-2">
                      <FileText className="w-4 h-4 text-navy shrink-0" />
                      <span className="truncate max-w-xs">{doc.filename}</span>
                    </td>
                    <td className="px-4 py-3 uppercase text-xs text-muted">{doc.fileType}</td>
                    <td className="px-4 py-3 text-muted">{formatBytes(doc.fileSize)}</td>
                    <td className="px-4 py-3 capitalize text-xs">{doc.extractionStatus}</td>
                    <td className="px-4 py-3 text-muted text-xs">
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(doc._id)}
                        className="p-1.5 text-muted hover:text-red-600"
                        aria-label="Delete document"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
