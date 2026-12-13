import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Wrench, FileText, Activity } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [usage, setUsage] = useState(null);
  const [recentDocs, setRecentDocs] = useState([]);
  const [recentHistory, setRecentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [uRes, dRes, hRes] = await Promise.all([
          api.get('/usage'),
          api.get('/documents'),
          api.get('/history?limit=5'),
        ]);
        setUsage(uRes.data.data);
        setRecentDocs((dRes.data.data.documents || []).slice(0, 5));
        setRecentHistory(hRes.data.data.items || []);
      } catch {
        // handled silently
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return <div className="text-sm text-muted">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Welcome, {user?.name}</h1>
        <p className="text-sm text-muted mt-1">Here is your real-time document activity and daily usage.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Current Plan</p>
          <p className="text-lg font-semibold text-navy capitalize mt-1">{usage?.plan || user?.plan || 'free'}</p>
        </div>
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Tool Operations Today</p>
          <p className="text-lg font-semibold text-ink mt-1">{usage?.operationCount ?? 0}</p>
        </div>
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">AI Requests Today</p>
          <p className="text-lg font-semibold text-ai mt-1">{usage?.aiRequestCount ?? 0}</p>
        </div>
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">AI Documents Stored</p>
          <p className="text-lg font-semibold text-ink mt-1">{recentDocs.length}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/tools"
          className="bg-surface border border-line rounded-xl p-5 flex items-center justify-between hover:border-navy/40 transition-colors"
        >
          <div>
            <h2 className="font-semibold text-ink">Document Tools</h2>
            <p className="text-xs text-muted mt-1">Convert, merge, split, or compress PDFs.</p>
          </div>
          <Wrench className="w-6 h-6 text-navy" />
        </Link>
        <Link
          to="/ai"
          className="bg-surface border border-ai/30 rounded-xl p-5 flex items-center justify-between hover:border-ai transition-colors"
        >
          <div>
            <h2 className="font-semibold text-ink">AI Document Assistant</h2>
            <p className="text-xs text-muted mt-1">Summarize, chat, and extract key data.</p>
          </div>
          <Sparkles className="w-6 h-6 text-ai" />
        </Link>
      </div>

      {/* Recent Documents & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-line rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-ink flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-navy" /> Recent AI Documents
            </h2>
            <Link to="/documents" className="text-xs text-navy hover:underline">View all</Link>
          </div>
          {recentDocs.length === 0 ? (
            <p className="text-xs text-muted">No documents uploaded yet.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {recentDocs.map((d) => (
                <li key={d._id} className="py-2 flex items-center justify-between">
                  <span className="truncate font-medium text-ink">{d.filename}</span>
                  <span className="text-xs text-muted uppercase">{d.fileType}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-surface border border-line rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-ink flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4 text-navy" /> Recent Activity
            </h2>
            <Link to="/history" className="text-xs text-navy hover:underline">View all</Link>
          </div>
          {recentHistory.length === 0 ? (
            <p className="text-xs text-muted">No processing activity yet.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {recentHistory.map((h) => (
                <li key={h._id} className="py-2 flex items-center justify-between gap-2">
                  <span className="truncate text-ink">{h.originalFilename}</span>
                  <span className="text-xs text-muted capitalize shrink-0">{h.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
