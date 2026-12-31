import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Wrench, FileText, Activity, AlertCircle, RefreshCw } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [usage, setUsage] = useState(null);
  const [recentDocs, setRecentDocs] = useState([]);
  const [recentHistory, setRecentHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usageError, setUsageError] = useState(false);
  const [documentsError, setDocumentsError] = useState(false);
  const [historyError, setHistoryError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      try {
        const results = await Promise.allSettled([
          api.get('/usage'),
          api.get('/documents'),
          api.get('/history?limit=5'),
        ]);

        if (!active) return;

        const [usageResult, documentsResult, historyResult] = results;

        if (usageResult.status === 'fulfilled') {
          const payload = usageResult.value?.data?.data ?? usageResult.value?.data ?? {};
          setUsage(payload && typeof payload === 'object' ? payload : {});
          setUsageError(false);
        } else {
          setUsage({});
          setUsageError(true);
        }

        if (documentsResult.status === 'fulfilled') {
          const payload = documentsResult.value?.data?.data ?? documentsResult.value?.data ?? {};
          const documents = Array.isArray(payload) ? payload : (payload?.documents ?? payload?.items ?? []);
          setRecentDocs(Array.isArray(documents) ? documents.slice(0, 5) : []);
          setDocumentsError(false);
        } else {
          setRecentDocs([]);
          setDocumentsError(true);
        }

        if (historyResult.status === 'fulfilled') {
          const payload = historyResult.value?.data?.data ?? historyResult.value?.data ?? {};
          const items = Array.isArray(payload) ? payload : (payload?.items ?? payload?.history ?? []);
          setRecentHistory(Array.isArray(items) ? items.slice(0, 5) : []);
          setHistoryError(false);
        } else {
          setRecentHistory([]);
          setHistoryError(true);
        }
      } catch {
        if (active) {
          setUsageError(true);
          setDocumentsError(true);
          setHistoryError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => { active = false; };
  }, [refreshKey]);

  const retry = () => setRefreshKey((key) => key + 1);

  if (loading) {
    return (
      <div role="status" aria-live="polite" className="rounded-xl border border-line bg-surface p-5 text-sm text-muted">
        Loading your dashboard…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy">Welcome, {user?.name || user?.fullName || user?.email || 'there'}</h1>
          <p className="text-sm text-muted mt-1">Here is your document activity and daily usage.</p>
        </div>
        <button type="button" onClick={retry} className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {(usageError || documentsError || historyError) && (
        <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Some dashboard information could not be loaded. The affected sections are marked below; your data has not been assumed to be empty.
          <button type="button" onClick={retry} className="ml-2 font-semibold underline underline-offset-2">Try again</button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Current Plan</p>
          <p className="text-lg font-semibold text-navy capitalize mt-1">{usage?.plan || user?.plan || 'Free'}</p>
        </div>
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Tool Operations Today</p>
          <p className="text-lg font-semibold text-ink mt-1">{usageError ? '—' : (usage?.operationCount ?? '—')}</p>
        </div>
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">AI Requests Today</p>
          <p className="text-lg font-semibold text-ai mt-1">{usageError ? '—' : (usage?.aiRequestCount ?? '—')}</p>
        </div>
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Recent Documents</p>
          <p className="text-lg font-semibold text-ink mt-1">{documentsError ? '—' : recentDocs.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link to="/tools" className="card-hover bg-surface border border-line rounded-xl p-5 flex items-center justify-between hover:border-navy/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
          <div>
            <h2 className="font-semibold text-ink">Document Tools</h2>
            <p className="text-xs text-muted mt-1">Convert, merge, split, or compress PDFs.</p>
          </div>
          <Wrench className="w-6 h-6 text-navy" />
        </Link>
        <Link to="/ai" className="card-hover bg-surface border border-ai/30 rounded-xl p-5 flex items-center justify-between hover:border-ai transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ai">
          <div>
            <h2 className="font-semibold text-ink">AI Document Assistant</h2>
            <p className="text-xs text-muted mt-1">Summarize, chat, and extract key data.</p>
          </div>
          <Sparkles className="w-6 h-6 text-ai" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="card-hover bg-surface border border-line rounded-xl p-5 space-y-3" aria-labelledby="recent-documents-heading">
          <div className="flex items-center justify-between">
            <h2 id="recent-documents-heading" className="font-semibold text-ink flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-navy" /> Recent AI Documents
            </h2>
            <Link to="/documents" className="text-xs text-navy hover:underline">View all</Link>
          </div>
          {documentsError ? (
            <div className="flex items-center gap-2 text-xs text-red-700"><AlertCircle className="w-4 h-4" /> Documents could not be loaded. <button type="button" onClick={retry} className="font-semibold underline">Retry</button></div>
          ) : recentDocs.length === 0 ? (
            <p className="text-xs text-muted">No documents uploaded yet. Your processed files will appear here.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {recentDocs.map((d) => (
                <li key={d._id} className="py-2 flex items-center justify-between gap-3">
                  <span className="truncate font-medium text-ink">{d.filename}</span>
                  <span className="text-xs text-muted uppercase shrink-0">{d.fileType}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card-hover bg-surface border border-line rounded-xl p-5 space-y-3" aria-labelledby="recent-activity-heading">
          <div className="flex items-center justify-between">
            <h2 id="recent-activity-heading" className="font-semibold text-ink flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4 text-navy" /> Recent Activity
            </h2>
            <Link to="/history" className="text-xs text-navy hover:underline">View all</Link>
          </div>
          {historyError ? (
            <div className="flex items-center gap-2 text-xs text-red-700"><AlertCircle className="w-4 h-4" /> Activity could not be loaded. <button type="button" onClick={retry} className="font-semibold underline">Retry</button></div>
          ) : recentHistory.length === 0 ? (
            <p className="text-xs text-muted">No processing activity yet. Your recent tool activity will appear here.</p>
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
        </section>
      </div>
    </div>
  );
}
