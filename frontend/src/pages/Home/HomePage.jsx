import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Merge, Scissors, Minimize2, Sparkles, ArrowRight, Check, Search } from 'lucide-react';

const POPULAR_TOOLS = [
  { to: '/tools/word-to-pdf', name: 'Word to PDF', desc: 'Convert DOCX files into clean PDFs.', icon: FileText },
  { to: '/tools/pdf-to-word', name: 'PDF to Word', desc: 'Turn supported PDFs into editable DOCX.', icon: FileText },
  { to: '/tools/merge', name: 'Merge PDF', desc: 'Combine multiple PDFs into one file.', icon: Merge },
  { to: '/tools/split', name: 'Split PDF', desc: 'Extract specific pages or ranges.', icon: Scissors },
  { to: '/tools/compress', name: 'Compress PDF', desc: 'Reduce PDF file size cleanly.', icon: Minimize2 },
];

export default function HomePage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/tools${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ''}`);
  }

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-ai/10 text-ai text-xs font-medium mb-4">
          Your Documents. Smarter, Simpler, Faster.
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-navy tracking-tight max-w-3xl mx-auto">
          Everything You Need to Work with Documents.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl mx-auto">
          Convert, merge, split, and compress PDFs—or summarize, chat, and extract structured data using AI. Simple to use, powerful behind the scenes.
        </p>
        <form onSubmit={handleSearch} className="mt-7 max-w-lg mx-auto flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search document & AI tools (e.g. Merge PDF, Word to PDF)..."
              className="w-full pl-10 pr-3 py-2.5 border border-line rounded-xl text-sm bg-surface shadow-sm focus:outline-none focus:border-navy transition-colors"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-medium shadow-sm hover:bg-navy/90 transition-colors"
          >
            Search
          </button>
        </form>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="px-6 py-3 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 transition-colors inline-flex items-center gap-2"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/tools"
            className="px-6 py-3 rounded-lg bg-surface border border-line text-ink text-sm font-medium hover:bg-canvas transition-colors"
          >
            Explore Tools
          </Link>
        </div>
      </section>

      {/* Popular Tools */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-semibold text-navy mb-6">Popular Document Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POPULAR_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.to}
                to={tool.to}
                className="bg-surface border border-line rounded-xl p-5 shadow-sm hover:shadow-md hover:border-navy/40 transition-all"
              >
                <Icon className="w-6 h-6 text-navy mb-3" />
                <h3 className="font-semibold text-ink">{tool.name}</h3>
                <p className="text-sm text-muted mt-1">{tool.desc}</p>
              </Link>
            );
          })}
          <Link
            to="/ai"
            className="bg-surface border border-ai/30 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-ai transition-all"
          >
            <Sparkles className="w-6 h-6 text-ai mb-3" />
            <h3 className="font-semibold text-ink">AI Document Assistant</h3>
            <p className="text-sm text-muted mt-1">Summarize, chat, and extract key data from documents.</p>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-semibold text-navy mb-6">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: '1. Upload', desc: 'Drag and drop your PDF or Word document securely.' },
            { step: '2. Process', desc: 'Choose a document tool or ask the AI Assistant.' },
            { step: '3. Download', desc: 'Get your processed file or structured AI insights.' },
          ].map((item) => (
            <div key={item.step} className="bg-surface border border-line rounded-xl p-5">
              <h3 className="font-semibold text-navy">{item.step}</h3>
              <p className="text-sm text-muted mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Free vs Premium */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-semibold text-navy mb-6">Free vs Premium</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface border border-line rounded-xl p-6">
            <h3 className="text-lg font-semibold text-ink">Free Plan</h3>
            <p className="text-sm text-muted mt-1">Great for everyday students and quick tasks.</p>
            <ul className="mt-4 space-y-2 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Up to 10 MB file size</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 3 document operations/day per tool</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Daily AI summarizer, chat & extraction</li>
            </ul>
          </div>
          <div className="bg-surface border border-navy rounded-xl p-6">
            <h3 className="text-lg font-semibold text-navy">Premium Plan</h3>
            <p className="text-sm text-muted mt-1">Built for heavy workflows and professionals.</p>
            <ul className="mt-4 space-y-2 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Up to 50 MB file size</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> High daily limits across all tools</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Extended AI request allowance</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
