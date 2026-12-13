import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import api, { downloadAuthorizedFile } from '../../services/api';

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  async function loadPage(page = 1) {
    setLoading(true);
    try {
      const res = await api.get(`/history?page=${page}&limit=10`);
      setItems(res.data.data.items || []);
      setPagination(res.data.data.pagination || { page: 1, totalPages: 1 });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPage(1);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Processing History</h1>
        <p className="text-sm text-muted mt-1">View your document tool operations and download available outputs.</p>
      </div>

      <div className="bg-surface border border-line rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 text-sm text-muted">Loading history...</div>
        ) : items.length === 0 ? (
          <div className="p-6 text-sm text-muted">No processing history yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-canvas border-b border-line text-xs text-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Original File</th>
                  <th className="px-4 py-3">Tool</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3 text-right">Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((item) => (
                  <tr key={item._id}>
                    <td className="px-4 py-3 font-medium text-ink truncate max-w-xs">{item.originalFilename}</td>
                    <td className="px-4 py-3 text-muted capitalize">{item.processingType.replace(/_/g, ' ')}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          item.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : item.status === 'failed'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-canvas text-muted'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">{new Date(item.createdAt).toLocaleString()}</td>
                    <td className="px-4 py-3 text-right">
                      {item.outputAvailable && item.downloadUrl ? (
                        <button
                          type="button"
                          onClick={() => downloadAuthorizedFile(item.downloadUrl, item.outputFilename)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-navy hover:underline"
                        >
                          <Download className="w-3.5 h-3.5" /> Download
                        </button>
                      ) : (
                        <span className="text-xs text-muted">Unavailable</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            disabled={pagination.page <= 1}
            onClick={() => loadPage(pagination.page - 1)}
            className="px-3 py-1.5 rounded-lg border border-line text-xs disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-xs text-muted">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            type="button"
            disabled={pagination.page >= pagination.totalPages}
            onClick={() => loadPage(pagination.page + 1)}
            className="px-3 py-1.5 rounded-lg border border-line text-xs disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
