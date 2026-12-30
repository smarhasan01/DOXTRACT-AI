import { useRef, useState } from 'react';
import { UploadCloud, File as FileIcon, X, AlertCircle } from 'lucide-react';

export function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

function extensionOf(filename) {
  const dot = filename.lastIndexOf('.');
  return dot >= 0 ? filename.slice(dot).toLowerCase() : '';
}

export default function FileDropzone({
  accept = '.pdf',
  multiple = false,
  maxSizeLabel = '10 MB',
  maxSizeBytes,
  supportedLabel = 'PDF',
  files = [],
  onFilesChange,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  const parsedLimit = Number.parseFloat(maxSizeLabel) * 1024 * 1024;
  const fileLimit = Number.isFinite(maxSizeBytes) ? maxSizeBytes : parsedLimit;
  const allowedExtensions = accept
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter((item) => item.startsWith('.'));

  function handleAddFiles(fileList) {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;

    const invalidType = incoming.find((file) =>
      allowedExtensions.length > 0 && !allowedExtensions.includes(extensionOf(file.name))
    );
    if (invalidType) {
      setError(`“${invalidType.name}” is not a supported file type. Please select ${supportedLabel} only.`);
      return;
    }

    const oversized = incoming.find((file) => file.size > fileLimit);
    if (oversized) {
      setError(`“${oversized.name}” is larger than the ${maxSizeLabel} file limit.`);
      return;
    }

    setError('');
    onFilesChange(multiple ? [...files, ...incoming] : [incoming[0]]);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleAddFiles(e.dataTransfer.files);
  }

  function removeFile(index) {
    setError('');
    onFilesChange(files.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 sm:p-8 text-center transition-colors ${
          dragging ? 'border-navy bg-navy/5' : 'border-line bg-surface'
        }`}
      >
        <UploadCloud className="w-10 h-10 text-navy mx-auto mb-3" />
        <p className="text-sm font-medium text-ink mb-1">
          Drag and drop your {supportedLabel} {multiple ? 'files' : 'file'} here
        </p>
        <p className="text-xs text-muted mb-4">
          Supported: {supportedLabel} • Max size: {maxSizeLabel} per file
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          aria-label={`Choose ${supportedLabel} file`}
          onChange={(e) => {
            handleAddFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        >
          Browse Files
        </button>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((f, idx) => (
            <li
              key={`${f.name}-${f.lastModified}-${idx}`}
              className="flex items-center justify-between gap-3 bg-surface border border-line rounded-lg px-3 sm:px-4 py-2.5 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileIcon className="w-4 h-4 text-navy shrink-0" />
                <span className="truncate font-medium text-ink">{f.name}</span>
                <span className="text-xs text-muted shrink-0">{formatBytes(f.size)}</span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(idx)}
                className="p-1 text-muted hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded"
                aria-label={`Remove ${f.name}`}
              >
                <X className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
