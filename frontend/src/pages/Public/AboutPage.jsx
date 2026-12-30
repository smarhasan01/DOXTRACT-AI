export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold text-navy">About Doxtract AI</h1>
      <p className="text-sm text-muted leading-relaxed">
        Doxtract AI is an all-in-one document processing, conversion, automation, and AI workspace built for students, teachers, freelancers, and businesses. Our mission is simple: <strong>Your Documents. Smarter, Simpler, Faster.</strong>
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card-hover bg-surface border border-line rounded-xl p-5">
          <h2 className="font-semibold text-ink">Document Processing</h2>
          <p className="text-xs text-muted mt-1">
            Powered by pdf-lib, LibreOffice headless, Ghostscript, and Mammoth for reliable conversions and PDF manipulation.
          </p>
        </div>
        <div className="card-hover bg-surface border border-line rounded-xl p-5">
          <h2 className="font-semibold text-ink">AI Document Intelligence</h2>
          <p className="text-xs text-muted mt-1">
            Grounded summarization, document chat, key-point extraction, and structured data extraction.
          </p>
        </div>
      </div>
    </div>
  );
}
