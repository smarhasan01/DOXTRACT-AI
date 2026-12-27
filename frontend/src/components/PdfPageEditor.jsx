import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import {
  Trash2,
  Maximize2,
  RotateCw,
  RotateCcw,
  Copy,
  Undo2,
  Redo2,
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Square,
} from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

function PageThumbnail({ pdfDoc, pageIndex, rotation }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    async function render() {
      if (!pdfDoc || !canvasRef.current) return;
      try {
        const page = await pdfDoc.getPage(pageIndex + 1);
        if (cancelled) return;
        const viewport = page.getViewport({ scale: 0.35, rotation: (page.rotate + rotation) % 360 });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport }).promise;
      } catch {
        // ignore cancelled render
      }
    }
    render();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, pageIndex, rotation]);

  return <canvas ref={canvasRef} className="max-w-full max-h-44 mx-auto rounded border border-line bg-white" />;
}

function FullscreenPageCanvas({ pdfDoc, pageIndex, rotation, zoom }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    async function render() {
      if (!pdfDoc || !canvasRef.current) return;
      try {
        const page = await pdfDoc.getPage(pageIndex + 1);
        if (cancelled) return;
        const viewport = page.getViewport({ scale: 1.2 * zoom, rotation: (page.rotate + rotation) % 360 });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport }).promise;
      } catch {
        // ignore
      }
    }
    render();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, pageIndex, rotation, zoom]);

  return <canvas ref={canvasRef} className="mx-auto shadow-lg bg-white rounded" />;
}

export default function PdfPageEditor({
  files = [],
  pages = [],
  onPagesChange,
  selectable = false,
  selectedIds = [],
  onSelectedIdsChange,
}) {
  const [pdfDocs, setPdfDocs] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [dragIndex, setDragIndex] = useState(null);

  // Fullscreen modal state
  const [fullscreenIdx, setFullscreenIdx] = useState(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let cancelled = false;
    async function loadAll() {
      if (!files.length) {
        setPdfDocs([]);
        onPagesChange([]);
        return;
      }
      setLoadingDocs(true);
      try {
        const loaded = [];
        const initialPages = [];
        for (let fIdx = 0; fIdx < files.length; fIdx++) {
          const buf = await files[fIdx].arrayBuffer();
          const doc = await pdfjsLib.getDocument({ data: buf }).promise;
          loaded.push(doc);
          for (let p = 0; p < doc.numPages; p++) {
            initialPages.push({
              uid: `${fIdx}-${p}-${Math.random().toString(36).slice(2, 7)}`,
              fileIndex: fIdx,
              fileName: files[fIdx].name,
              pageIndex: p,
              rotation: 0,
            });
          }
        }
        if (!cancelled) {
          setPdfDocs(loaded);
          onPagesChange(initialPages);
          setHistory([]);
          setRedoStack([]);
        }
      } finally {
        if (!cancelled) setLoadingDocs(false);
      }
    }
    loadAll();
    return () => {
      cancelled = true;
    };
  }, [files]);

  // Escape key closes fullscreen popup
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && fullscreenIdx !== null) {
        setFullscreenIdx(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenIdx]);

  function commitPages(nextPages) {
    setHistory((prev) => [...prev.slice(-19), pages]);
    setRedoStack([]);
    onPagesChange(nextPages);
  }

  function handleUndo() {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setRedoStack((r) => [pages, ...r]);
    onPagesChange(prev);
  }

  function handleRedo() {
    if (!redoStack.length) return;
    const next = redoStack[0];
    setRedoStack((r) => r.slice(1));
    setHistory((h) => [...h, pages]);
    onPagesChange(next);
  }

  function deletePage(idx) {
    const removed = pages[idx];
    const next = pages.filter((_, i) => i !== idx);
    commitPages(next);
    if (selectable && onSelectedIdsChange && removed) {
      onSelectedIdsChange(selectedIds.filter((id) => id !== removed.uid));
    }
  }

  function rotatePage(idx, delta) {
    const next = pages.map((p, i) =>
      i === idx ? { ...p, rotation: (p.rotation + delta + 360) % 360 } : p
    );
    commitPages(next);
  }

  function duplicatePage(idx) {
    const src = pages[idx];
    const copy = { ...src, uid: `${src.fileIndex}-${src.pageIndex}-${Date.now()}` };
    const next = [...pages.slice(0, idx + 1), copy, ...pages.slice(idx + 1)];
    commitPages(next);
  }

  function toggleSelect(uid) {
    if (!onSelectedIdsChange) return;
    if (selectedIds.includes(uid)) {
      onSelectedIdsChange(selectedIds.filter((id) => id !== uid));
    } else {
      onSelectedIdsChange([...selectedIds, uid]);
    }
  }

  function handleDrop(targetIdx) {
    if (dragIndex === null || dragIndex === targetIdx) return;
    const next = [...pages];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(targetIdx, 0, moved);
    setDragIndex(null);
    commitPages(next);
  }

  if (!files.length) return null;

  const activeFullscreenPage = fullscreenIdx !== null ? pages[fullscreenIdx] : null;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-surface border border-line rounded-xl px-4 py-2.5 text-xs">
        <div className="font-medium text-ink">
          {loadingDocs ? 'Rendering PDF pages...' : `Total Pages: ${pages.length}`}
          {selectable && selectedIds.length > 0 && (
            <span className="ml-2 text-ai font-semibold">({selectedIds.length} selected)</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!history.length}
            onClick={handleUndo}
            className="px-2.5 py-1.5 rounded-lg border border-line text-ink hover:bg-canvas disabled:opacity-40 inline-flex items-center gap-1"
          >
            <Undo2 className="w-3.5 h-3.5" /> Undo
          </button>
          <button
            type="button"
            disabled={!redoStack.length}
            onClick={handleRedo}
            className="px-2.5 py-1.5 rounded-lg border border-line text-ink hover:bg-canvas disabled:opacity-40 inline-flex items-center gap-1"
          >
            <Redo2 className="w-3.5 h-3.5" /> Redo
          </button>
        </div>
      </div>

      {/* Thumbnail Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {pages.map((p, idx) => {
          const isSelected = selectedIds.includes(p.uid);
          return (
            <div
              key={p.uid}
              draggable
              onDragStart={() => setDragIndex(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(idx)}
              className={`group relative bg-surface border rounded-xl p-2.5 transition-all cursor-grab active:cursor-grabbing ${
                isSelected ? 'border-ai ring-2 ring-ai/20' : 'border-line hover:border-navy/50'
              }`}
            >
              {/* Top-left selection checkbox */}
              {selectable && (
                <button
                  type="button"
                  onClick={() => toggleSelect(p.uid)}
                  className="absolute top-2 left-2 z-10 p-1 rounded bg-white/90 border border-line text-navy"
                  aria-label="Select page"
                >
                  {isSelected ? <CheckSquare className="w-4 h-4 text-ai" /> : <Square className="w-4 h-4" />}
                </button>
              )}

              {/* Hover / Mobile Actions: Delete & Zoom */}
              <div className="absolute top-2 right-2 z-10 flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setFullscreenIdx(idx);
                  }}
                  className="p-1.5 rounded-lg bg-white/95 border border-line text-navy hover:bg-navy hover:text-white shadow-sm"
                  title="Zoom / Expand"
                  aria-label="Zoom page"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deletePage(idx)}
                  className="p-1.5 rounded-lg bg-white/95 border border-line text-red-600 hover:bg-red-600 hover:text-white shadow-sm"
                  title="Delete page"
                  aria-label="Delete page"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Thumbnail */}
              <div className="py-1">
                <PageThumbnail pdfDoc={pdfDocs[p.fileIndex]} pageIndex={p.pageIndex} rotation={p.rotation} />
              </div>

              {/* Footer: Page info + Rotate/Duplicate */}
              <div className="mt-2 flex items-center justify-between gap-1 text-[11px] text-muted">
                <span className="truncate font-medium text-ink">
                  P.{idx + 1} <span className="text-muted font-normal">({p.fileName})</span>
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => rotatePage(idx, -90)}
                    className="p-1 hover:text-navy"
                    title="Rotate left"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rotatePage(idx, 90)}
                    className="p-1 hover:text-navy"
                    title="Rotate right"
                  >
                    <RotateCw className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicatePage(idx)}
                    className="p-1 hover:text-navy"
                    title="Duplicate page"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Popup */}
      {activeFullscreenPage && (
        <div className="fixed inset-0 z-50 bg-black/75 flex flex-col">
          {/* Top Bar with Mandatory Cross (X) Close Button */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-surface border-b border-line">
            <div className="text-sm font-semibold text-navy truncate">
              {activeFullscreenPage.fileName} — Page {fullscreenIdx + 1} of {pages.length}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                className="p-1.5 rounded-lg border border-line hover:bg-canvas"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-medium w-12 text-center">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                className="p-1.5 rounded-lg border border-line hover:bg-canvas"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={fullscreenIdx <= 0}
                onClick={() => setFullscreenIdx((i) => Math.max(0, i - 1))}
                className="p-1.5 rounded-lg border border-line hover:bg-canvas disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={fullscreenIdx >= pages.length - 1}
                onClick={() => setFullscreenIdx((i) => Math.min(pages.length - 1, i + 1))}
                className="p-1.5 rounded-lg border border-line hover:bg-canvas disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setFullscreenIdx(null)}
                className="ml-2 p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Centered Page */}
          <div className="flex-1 overflow-auto p-6 flex items-start justify-center">
            <FullscreenPageCanvas
              pdfDoc={pdfDocs[activeFullscreenPage.fileIndex]}
              pageIndex={activeFullscreenPage.pageIndex}
              rotation={activeFullscreenPage.rotation}
              zoom={zoom}
            />
          </div>
        </div>
      )}
    </div>
  );
}
