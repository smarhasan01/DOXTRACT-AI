import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Download, Loader2 } from 'lucide-react';
import FileDropzone, { formatBytes } from '../../components/FileDropzone';
import PdfPageEditor from '../../components/PdfPageEditor';
import api, { downloadAuthorizedFile } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const TOOL_CONFIG = {
  'word-to-pdf': {
    title: 'Word to PDF',
    desc: 'Convert Microsoft Word (.docx) documents into PDF format.',
    endpoint: '/tools/word-to-pdf',
    accept: '.docx',
    supportedLabel: 'DOCX',
    multiple: false,
    actionLabel: 'Convert to PDF',
  },
  'pdf-to-word': {
    title: 'PDF to Word',
    desc: 'Convert supported text-based PDFs into editable Word (.docx) files. Complex formatting may vary.',
    endpoint: '/tools/pdf-to-word',
    accept: '.pdf',
    supportedLabel: 'PDF',
    multiple: false,
    actionLabel: 'Convert to Word',
  },
  merge: {
    title: 'Merge PDF',
    desc: 'Combine two or more PDF files into a single document.',
    endpoint: '/tools/merge',
    accept: '.pdf',
    supportedLabel: 'PDF',
    multiple: true,
    actionLabel: 'Merge PDFs',
  },
  split: {
    title: 'Split PDF',
    desc: 'Extract specific pages or page ranges (e.g. 1-3, 5) from a PDF.',
    endpoint: '/tools/split',
    accept: '.pdf',
    supportedLabel: 'PDF',
    multiple: false,
    actionLabel: 'Split PDF',
    hasPageRange: true,
  },
  compress: {
    title: 'Compress PDF',
    desc: 'Reduce PDF file size while preserving readability.',
    endpoint: '/tools/compress',
    accept: '.pdf',
    supportedLabel: 'PDF',
    multiple: false,
    actionLabel: 'Compress PDF',
    hasCompressionLevel: true,
  },
};

export default function ToolWorkspacePage({ toolKey }) {
  const config = TOOL_CONFIG[toolKey];
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [pageRange, setPageRange] = useState('1');
  const [level, setLevel] = useState('medium');
  const [status, setStatus] = useState('idle'); // idle | processing | success | error
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [usageInfo, setUsageInfo] = useState(null);
  const [editorPages, setEditorPages] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  const maxSizeLabel = user?.plan === 'premium' ? '50 MB' : '10 MB';
  const usageKey = toolKey.replace(/-/g, '_') + (toolKey === 'merge' || toolKey === 'split' || toolKey === 'compress' ? '_pdf' : '');

  async function refreshUsage() {
    if (!user) return;
    try {
      const res = await api.get('/usage');
      setUsageInfo(res.data.data);
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    refreshUsage();
  }, [user]);

  async function handleProcess() {
    if (!files.length) return;
    setStatus('processing');
    setError('');
    setResult(null);

    try {
      const formData = new FormData();
      if (config.multiple) {
        files.forEach((f) => formData.append('files', f));
      } else {
        formData.append('file', files[0]);
      }
      if (config.hasPageRange) formData.append('pageRange', pageRange);
      if (config.hasCompressionLevel) formData.append('level', level);

      if (toolKey === 'merge' && editorPages.length > 0) {
        formData.append(
          'pagePlan',
          JSON.stringify(
            editorPages.map((p) => ({
              fileIndex: p.fileIndex,
              pageIndex: p.pageIndex,
              rotation: p.rotation,
            }))
          )
        );
      }

      if (toolKey === 'split' && editorPages.length > 0) {
        const targetPages =
          selectedIds.length > 0
            ? editorPages.filter((p) => selectedIds.includes(p.uid))
            : editorPages;
        if (targetPages.length > 0) {
          formData.append(
            'pagePlan',
            JSON.stringify(
              targetPages.map((p) => ({
                pageIndex: p.pageIndex,
                rotation: p.rotation,
              }))
            )
          );
        }
      }

      const res = await api.post(config.endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(res.data.data);
      setStatus('success');
      await refreshUsage();
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <Link to="/tools" className="text-xs font-medium text-muted hover:text-navy">
          &larr; Back to Tools
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy mt-2">{config.title}</h1>
        <p className="text-sm text-muted mt-1">{config.desc}</p>
      </div>

      {!user && (
        <div className="bg-surface border border-line rounded-xl p-4 text-sm flex items-center justify-between gap-4">
          <span className="text-muted">Please log in to process and download documents.</span>
          <Link to="/login" className="px-4 py-2 rounded-lg bg-navy text-white text-xs font-medium shrink-0">
            Login
          </Link>
        </div>
      )}

      {user && usageInfo?.dailyLimits?.[usageKey] !== undefined && (
        <div className="bg-surface border border-line rounded-xl px-4 py-2.5 text-xs text-muted flex items-center justify-between">
          <span>Daily Limit ({usageInfo.plan} plan): <strong className="text-ink">{usageInfo.dailyLimits[usageKey]}/day</strong></span>
          <span>
            Remaining today:{' '}
            <strong className="text-navy">
              {Math.max(0, usageInfo.dailyLimits[usageKey] - (usageInfo.perToolUsage?.[usageKey] || 0))}
            </strong>
          </span>
        </div>
      )}

      <FileDropzone
        accept={config.accept}
        multiple={config.multiple}
        maxSizeLabel={maxSizeLabel}
        supportedLabel={config.supportedLabel}
        files={files}
        onFilesChange={(next) => {
          setFiles(next);
          setStatus('idle');
          setError('');
          setSelectedIds([]);
        }}
      />

      {files.length > 0 && config.accept === '.pdf' && (
        <PdfPageEditor
          files={files}
          pages={editorPages}
          onPagesChange={setEditorPages}
          selectable={toolKey === 'split'}
          selectedIds={selectedIds}
          onSelectedIdsChange={setSelectedIds}
        />
      )}

      {config.hasPageRange && (
        <div className="bg-surface border border-line rounded-xl p-4">
          <label className="block text-sm font-medium text-ink mb-1">Page Range</label>
          <input
            type="text"
            value={pageRange}
            onChange={(e) => setPageRange(e.target.value)}
            placeholder="e.g. 1-3, 5"
            className="w-full px-3 py-2 border border-line rounded-lg text-sm focus:outline-none focus:border-navy"
          />
          <p className="text-xs text-muted mt-1">Enter page numbers or ranges separated by commas.</p>
        </div>
      )}

      {config.hasCompressionLevel && (
        <div className="bg-surface border border-line rounded-xl p-4">
          <label className="block text-sm font-medium text-ink mb-1">Compression Level</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full px-3 py-2 border border-line rounded-lg text-sm focus:outline-none focus:border-navy bg-surface"
          >
            <option value="low">High Compression (Screen quality)</option>
            <option value="medium">Balanced (Recommended)</option>
            <option value="high">Low Compression (Print quality)</option>
          </select>
        </div>
      )}

      <button
        type="button"
        disabled={!user || files.length === 0 || status === 'processing'}
        onClick={handleProcess}
        className="w-full py-3 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
      >
        {status === 'processing' && <Loader2 className="w-4 h-4 animate-spin" />}
        {status === 'processing' ? 'Processing...' : config.actionLabel}
      </button>

      {status === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 flex items-start gap-3 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {status === 'success' && result && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-green-800 font-medium text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Processing completed!</span>
          </div>
          <div className="text-xs text-green-700 space-y-1">
            <p>Output: {result.outputFilename} ({formatBytes(result.fileSize)})</p>
            {result.metadata?.reductionPercent !== undefined && (
              <p>
                Reduced from {formatBytes(result.metadata.originalSize)} to{' '}
                {formatBytes(result.metadata.compressedSize)} ({result.metadata.reductionPercent}% smaller)
              </p>
            )}
            {result.metadata?.note && <p>{result.metadata.note}</p>}
          </div>
          <button
            type="button"
            onClick={() => downloadAuthorizedFile(result.downloadUrl, result.outputFilename)}
            className="px-4 py-2 rounded-lg bg-green-700 text-white text-sm font-medium hover:bg-green-800 inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download File
          </button>
        </div>
      )}
    </div>
  );
}
