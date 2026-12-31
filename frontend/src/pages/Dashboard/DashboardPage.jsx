import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, Wrench, FileText, Activity, AlertCircle, RefreshCw,
  HardDrive, Zap, Clock3, CheckCircle2, Crown
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const TOOL_LABELS = {
  word_to_pdf: 'Word to PDF',
  pdf_to_word: 'PDF to Word',
  merge_pdf: 'Merge PDF',
  split_pdf: 'Split PDF',
  compress_pdf: 'Compress PDF',
  ai_summarize: 'AI Summarize',
  ai_chat: 'AI Chat',
  ai_key_points: 'AI Key Points',
  ai_extract: 'AI Extract',
};

function unwrap(response) {
  let value = response?.data ?? response ?? {};
  // Support both { success, data: ... } and additionally wrapped API responses.
  while (value && typeof value === 'object' && !Array.isArray(value) && value.data && typeof value.data === 'object') {
    value = value.data;
  }
  return value;
}

function formatBytes(bytes = 0) {
  const value = Number(bytes) || 0;
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  if (value < 1024 * 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1)} MB`;
  return `${(value / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString();
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [usage, setUsage] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [recentDocs, setRecentDocs] = useState([]);
  const [recentHistory, setRecentHistory] = useState([]);
  const [usageLoading, setUsageLoading] = useState(true);
  const [subscriptionLoading, setSubscriptionLoading] = useState(true);
  const [documentsLoading, setDocumentsLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    const setError = (key, failed) => {
      if (active) setErrors((previous) => ({ ...previous, [key]: failed }));
    };

    async function loadUsage() {
      setUsageLoading(true);
      try {
        const response = await api.get('/usage');
        if (!active) return;
        setUsage(unwrap(response));
        setError('usage', false);
      } catch {
        setError('usage', true);
      } finally {
        if (active) setUsageLoading(false);
      }
    }

    async function loadSubscription() {
      setSubscriptionLoading(true);
      try {
        const response = await api.get('/subscription');
        if (!active) return;
        setSubscription(unwrap(response));
        setError('subscription', false);
      } catch {
        setError('subscription', true);
      } finally {
        if (active) setSubscriptionLoading(false);
      }
    }

    async function loadDocuments() {
      setDocumentsLoading(true);
      try {
        const response = await api.get('/documents');
        if (!active) return;
        const payload = unwrap(response);
        const documents = Array.isArray(payload)
          ? payload
          : (payload?.documents ?? payload?.items ?? []);
        setRecentDocs(Array.isArray(documents) ? documents.slice(0, 5) : []);
        setError('documents', false);
      } catch {
        setError('documents', true);
      } finally {
        if (active) setDocumentsLoading(false);
      }
    }

    async function loadHistory() {
      setHistoryLoading(true);
      try {
        const response = await api.get('/history?limit=5');
        if (!active) return;
        const payload = unwrap(response);
        const items = Array.isArray(payload)
          ? payload
          : (payload?.items ?? payload?.history ?? []);
        setRecentHistory(Array.isArray(items) ? items.slice(0, 5) : []);
        setError('history', false);
      } catch {
        setError('history', true);
      } finally {
        if (active) setHistoryLoading(false);
      }
    }

    // Each section loads independently so one slow endpoint cannot hide the whole dashboard.
    loadUsage();
    loadSubscription();
    loadDocuments();
    loadHistory();

    return () => { active = false; };
  }, [refreshKey]);

  const retry = () => {
    setErrors({});
    setRefreshKey((key) => key + 1);
  };

  const planName = usage?.plan || subscription?.plan || user?.plan || 'free';
  const perToolUsage = usage?.perToolUsage || {};
  const dailyLimits = usage?.dailyLimits || {};
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy">Welcome, {user?.name || user?.fullName || user?.email || 'there'}</h1>
          <p className="text-sm text-muted mt-1">Your account overview, daily usage and recent document activity.</p>
        </div>
        <button type="button" onClick={retry} className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
          <RefreshCw className="w-4 h-4" /> Refresh dashboard
        </button>
      </div>

      {hasErrors && (
        <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Some information could not be loaded. Other dashboard sections remain available. Please refresh to try again.
        </div>
      )}

      <section aria-label="Account summary" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted">Current Plan</p>
            <Crown className="w-4 h-4 text-navy" />
          </div>
          <p className="text-xl font-semibold text-navy capitalize mt-2">{subscriptionLoading && usageLoading ? 'Loading…' : planName}</p>
          <Link to="/pricing" className="text-xs text-navy hover:underline mt-2 inline-block">Manage plan</Link>
        </div>
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted">Tool Operations Today</p>
            <Wrench className="w-4 h-4 text-navy" />
          </div>
          <p className="text-xl font-semibold text-ink mt-2">{usageLoading ? 'Loading…' : errors.usage ? 'Unavailable' : (usage?.operationCount ?? 0)}</p>
          <p className="text-xs text-muted mt-2">Successful tool usage count</p>
        </div>
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted">AI Requests Today</p>
            <Sparkles className="w-4 h-4 text-ai" />
          </div>
          <p className="text-xl font-semibold text-ai mt-2">{usageLoading ? 'Loading…' : errors.usage ? 'Unavailable' : (usage?.aiRequestCount ?? 0)}</p>
          <p className="text-xs text-muted mt-2">AI assistant and document requests</p>
        </div>
        <div className="card-hover bg-surface border border-line rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted">AI Documents</p>
            <FileText className="w-4 h-4 text-navy" />
          </div>
          <p className="text-xl font-semibold text-ink mt-2">{documentsLoading ? 'Loading…' : errors.documents ? 'Unavailable' : recentDocs.length}</p>
          <p className="text-xs text-muted mt-2">Recently uploaded documents</p>
        </div>
      </section>

      <section className="bg-surface border border-line rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-semibold text-ink flex items-center gap-2"><Activity className="w-4 h-4 text-navy" /> Daily Usage Details</h2>
            <p className="text-xs text-muted mt-1">Usage counters and daily limits for your current plan.</p>
          </div>
          <span className="text-xs text-muted">{usage?.usageDate ? `Date: ${usage.usageDate}` : 'Today'}</span>
        </div>
        {usageLoading ? (
          <p className="text-sm text-muted">Loading usage details…</p>
        ) : errors.usage ? (
          <p className="text-sm text-red-700">Usage information is temporarily unavailable.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {Object.keys(TOOL_LABELS).filter((key) => dailyLimits[key] !== undefined).map((key) => {
              const used = Number(perToolUsage[key] || 0);
              const limit = Number(dailyLimits[key] || 0);
              const percent = limit > 0 ? Math.min(100, (used / limit) * 100) : 0;
              return (
                <div key={key} className="rounded-lg border border-line bg-canvas/50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-ink">{TOOL_LABELS[key]}</p>
                    <span className="text-xs text-muted tabular-nums">{used} / {limit}</span>
                  </div>
                  <div className="h-2 rounded-full bg-line overflow-hidden mt-3">
                    <div className="h-full rounded-full bg-navy transition-all" style={{ width: `${percent}%` }} />
                  </div>
                  <p className="text-[11px] text-muted mt-2">{Math.max(0, limit - used)} remaining today</p>
                </div>
              );
            })}
            {Object.keys(dailyLimits).length === 0 && (
              <p className="text-sm text-muted">No daily tool limits are available for this account.</p>
            )}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-line pt-4">
          <div className="flex items-center gap-3">
            <Zap className="w-4 h-4 text-navy" />
            <div>
              <p className="text-xs text-muted">Total file size processed today</p>
              <p className="text-sm font-semibold text-ink">{usageLoading ? 'Loading…' : errors.usage ? 'Unavailable' : formatBytes(usage?.totalFileSize)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <HardDrive className="w-4 h-4 text-navy" />
            <div>
              <p className="text-xs text-muted">Maximum file size per operation</p>
              <p className="text-sm font-semibold text-ink">{usageLoading ? 'Loading…' : errors.usage ? 'Unavailable' : formatBytes(usage?.maxFileSizeBytes)}</p>
            </div>
          </div>
        </div>
      </section>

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
          {documentsLoading ? (
            <p className="text-xs text-muted">Loading documents…</p>
          ) : errors.documents ? (
            <div className="flex items-center gap-2 text-xs text-red-700"><AlertCircle className="w-4 h-4" /> Documents could not be loaded.</div>
          ) : recentDocs.length === 0 ? (
            <p className="text-xs text-muted">No documents uploaded yet. Your processed files will appear here.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {recentDocs.map((document, index) => (
                <li key={document._id || document.id || index} className="py-2 flex items-center justify-between gap-3">
                  <span className="truncate font-medium text-ink">{document.filename || 'Untitled document'}</span>
                  <span className="text-xs text-muted uppercase shrink-0">{document.fileType || 'File'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card-hover bg-surface border border-line rounded-xl p-5 space-y-3" aria-labelledby="recent-activity-heading">
          <div className="flex items-center justify-between">
            <h2 id="recent-activity-heading" className="font-semibold text-ink flex items-center gap-2 text-sm">
              <Clock3 className="w-4 h-4 text-navy" /> Recent Activity
            </h2>
            <Link to="/history" className="text-xs text-navy hover:underline">View all</Link>
          </div>
          {historyLoading ? (
            <p className="text-xs text-muted">Loading activity…</p>
          ) : errors.history ? (
            <div className="flex items-center gap-2 text-xs text-red-700"><AlertCircle className="w-4 h-4" /> Activity could not be loaded.</div>
          ) : recentHistory.length === 0 ? (
            <p className="text-xs text-muted">No processing activity yet. Your recent tool activity will appear here.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {recentHistory.map((item, index) => (
                <li key={item._id || item.id || index} className="py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-ink">{item.originalFilename || 'Document operation'}</p>
                    <p className="text-[11px] text-muted mt-0.5">{(item.processingType || '').replace(/_/g, ' ')} · {formatDate(item.createdAt)}</p>
                  </div>
                  <span className="text-xs text-muted capitalize shrink-0">{item.status || '—'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {subscription && !subscriptionLoading && (
        <section className="rounded-xl border border-line bg-surface p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink"><CheckCircle2 className="w-4 h-4 text-navy" /> Subscription status</div>
          <p className="text-xs text-muted mt-2">
            Plan: <span className="font-medium capitalize text-ink">{subscription.plan || planName}</span>
            {subscription.subscription?.status ? ` · Status: ${subscription.subscription.status.replace(/_/g, ' ')}` : ''}
          </p>
        </section>
      )}
    </div>
  );
}
