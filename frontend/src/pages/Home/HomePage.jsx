import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FileText, Merge, Scissors, Minimize2, Sparkles, ArrowRight,
  Check, Search, ShieldCheck, Zap,
} from 'lucide-react';

const POPULAR_TOOLS = [
  { to: '/tools/word-to-pdf', name: 'Word to PDF', desc: 'Convert DOCX files into clean PDFs.', icon: FileText },
  { to: '/tools/pdf-to-word', name: 'PDF to Word', desc: 'Turn supported PDFs into editable DOCX.', icon: FileText },
  { to: '/tools/merge', name: 'Merge PDF', desc: 'Combine & reorder PDFs visually.', icon: Merge },
  { to: '/tools/split', name: 'Split PDF', desc: 'Extract selected pages or ranges.', icon: Scissors },
  { to: '/tools/compress', name: 'Compress PDF', desc: 'Reduce PDF file size cleanly.', icon: Minimize2 },
];

const FAQS = [
  {
    q: 'Are my uploaded documents kept private?',
    a: 'Files are stored in private storage and access is controlled through signed download links. Avoid uploading highly sensitive documents unless you are comfortable with the service.',
  },
  {
    q: 'Can I reorder or delete pages before merging PDFs?',
    a: 'Yes. The PDF Page Editor lets you preview and arrange pages before processing.',
  },
  {
    q: 'What does the Free Plan include?',
    a: 'Free accounts include 5 uses per day for each core PDF/Word tool, 5 daily AI summaries and key-point requests, 5 AI chat questions, and 2 structured data extractions.',
  },
];

export default function HomePage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/tools${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ''}`);
  }

  return (
    <div className="overflow-hidden">
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-8 sm:pt-10 sm:pb-10 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 -z-10 flex justify-center overflow-hidden">
          <div className="h-72 w-[42rem] rounded-full bg-gradient-to-tr from-ai/15 via-navy/10 to-blue-400/15 blur-3xl" />
        </div>
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-ai/10 text-ai text-xs font-medium mb-5 border border-ai/20">
            <Sparkles className="w-3.5 h-3.5" /> Your Documents. Smarter, Simpler, Faster.
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-navy tracking-tight max-w-3xl mx-auto leading-[1.12]">
            Everything You Need to Work with Documents.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Convert, merge, split, and compress PDFs—or summarize, chat, and extract structured data using AI. Simple to use, powerful behind the scenes.
          </p>

          <form onSubmit={handleSearch} className="mt-8 max-w-lg mx-auto flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <label htmlFor="homepage-tool-search" className="sr-only">Search document and AI tools</label>
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-3.5" aria-hidden="true" />
              <input id="homepage-tool-search" type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search document & AI tools (e.g. Merge PDF, Word to PDF)..."
                className="w-full pl-10 pr-3 py-2.5 border border-line rounded-xl text-sm bg-surface shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy" />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-medium shadow-sm hover:bg-navy/90 active:scale-[0.98] transition-all">
              Search
            </button>
          </form>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link to="/register" className="px-6 py-3 rounded-xl bg-navy text-white text-sm font-medium shadow-sm hover:bg-navy/90 active:scale-[0.98] transition-all inline-flex items-center gap-2">
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/tools" className="px-6 py-3 rounded-xl bg-surface border border-line text-ink text-sm font-medium shadow-sm hover:bg-canvas active:scale-[0.98] transition-all">
              Explore Tools
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-600" /> Private Signed-URL Storage</span>
            <span className="inline-flex items-center gap-1.5"><Zap className="w-4 h-4 text-ai" /> Visual PDF Page Editor</span>
            <span className="inline-flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-navy" /> Grounded AI Assistant</span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-navy">Popular Document Tools</h2>
            <p className="text-sm text-muted mt-1">Fast, reliable tools for everyday PDF and Word workflows.</p>
          </div>
          <Link to="/tools" className="text-sm font-medium text-navy hover:underline hidden sm:inline-flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POPULAR_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.to} to={tool.to} className="card-hover group bg-surface border border-line rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-navy/40 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
                <div className="w-10 h-10 rounded-lg bg-navy/5 text-navy flex items-center justify-center mb-3.5 group-hover:bg-navy group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-ink">{tool.name}</h3>
                <p className="text-sm text-muted mt-1">{tool.desc}</p>
              </Link>
            );
          })}
          <Link to="/ai" className="card-hover group bg-surface border border-ai/30 rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-ai transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ai">
            <div className="w-10 h-10 rounded-lg bg-ai/10 text-ai flex items-center justify-center mb-3.5 group-hover:bg-ai group-hover:text-white transition-colors">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-ink">AI Document Assistant</h3>
            <p className="text-sm text-muted mt-1">Summarize, chat, and extract key data from documents.</p>
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-semibold text-navy mb-5">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: '1. Upload', desc: 'Choose your PDF or Word document.' },
            { step: '2. Process', desc: 'Reorder pages, convert formats, or ask the AI Assistant.' },
            { step: '3. Download', desc: 'Get your processed file or structured AI insights.' },
          ].map((item) => (
            <div key={item.step} className="card-hover bg-surface border border-line rounded-xl p-5 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-navy/30 transition-all duration-300 ease-out">
              <h3 className="font-semibold text-navy">{item.step}</h3>
              <p className="text-sm text-muted mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-semibold text-navy mb-5">Plans for Every Workflow</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-hover bg-surface border border-line rounded-xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out">
            <h3 className="text-lg font-semibold text-ink">Free Plan</h3>
            <p className="text-sm text-muted mt-1">Great for everyday students and quick tasks.</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Up to 10 MB per file</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 5 uses/day for each core PDF & Word tool</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 5/day for AI summaries, key points & chat</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 2 structured data extractions/day</li>
            </ul>
          </div>
          <div className="card-hover bg-surface border-2 border-navy rounded-xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out">
            <h3 className="text-lg font-semibold text-navy">Pro & Business Plans</h3>
            <p className="text-sm text-muted mt-1">More capacity for regular work and growing teams.</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Up to 50 MB per file</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 100 operations/day per supported tool</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 200 AI chat questions/day</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Pro: $3.99/month or $39.99/year</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Business: $5.99/month or $59.99/year</li>
            </ul>
            <Link to="/pricing" className="inline-flex mt-4 text-sm font-semibold text-navy hover:underline">Compare plans <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </div>
        </div>
        <p className="text-xs text-muted mt-4">Pro and Business upgrade requests are reviewed manually. Online payment is not available yet.</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-semibold text-navy mb-5">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FAQS.map((item) => (
            <div key={item.q} className="card-hover bg-surface border border-line rounded-xl p-5 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-navy/30 transition-all duration-300 ease-out">
              <h3 className="font-semibold text-sm text-ink">{item.q}</h3>
              <p className="text-xs text-muted mt-2 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
