import { useRef, useState } from 'react';
import { UploadCloud, File as FileIcon, X } from 'lucide-react';

export function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export default function FileDropzone({
  accept = '.pdf',
  multiple = false,
  maxSizeLabel = '10 MB',
  supportedLabel = 'PDF',
  files,
  onFilesChange,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function handleAddFiles(fileList) {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;
    if (multiple) {
      onFilesChange([...files, ...incoming]);
    } else {
      onFilesChange([incoming[0]]);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleAddFiles(e.dataTransfer.files);
  }

  function removeFile(index) {
    onFilesChange(files.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          dragging ? 'border-navy bg-navy/5' : 'border-line bg-surface'
        }`}
      >
        <UploadCloud className="w-10 h-10 text-navy mx-auto mb-3" />
        <p className="text-sm font-medium text-ink mb-1">
          Drag and drop your {supportedLabel} {multiple ? 'files' : 'file'} here
        </p>
        <p className="text-xs text-muted mb-4">
          Supported: {supportedLabel} • Max size: {maxSizeLabel}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            handleAddFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 transition-colors"
        >
          Browse Files
        </button>
      </div>

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((f, idx) => (
            <li
              key={`${f.name}-${idx}`}
              className="flex items-center justify-between bg-surface border border-line rounded-lg px-4 py-2.5 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileIcon className="w-4 h-4 text-navy shrink-0" />
                <span className="truncate font-medium text-ink">{f.name}</span>
                <span className="text-xs text-muted shrink-0">{formatBytes(f.size)}</span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(idx)}
                className="p-1 text-muted hover:text-red-600"
                aria-label="Remove file"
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
