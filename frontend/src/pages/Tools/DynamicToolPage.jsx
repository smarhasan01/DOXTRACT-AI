import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Sparkles, Clock, ArrowLeft, Layers, Image as ImageIcon, FileText } from 'lucide-react';
import { getToolById, TOOL_CATALOGUE } from '../../data/toolCatalogue';

function PresentationGeneratorWorkspace({ tool }) {
  const [topic, setTopic] = useState('');
  const [slidesCount, setSlidesCount] = useState(10);
  const [language, setLanguage] = useState('English');
  const [theme, setTheme] = useState('Modern Navy');
  const [audience, setAudience] = useState('Students & Professionals');

  return (
    <div className="space-y-6">
      <div className="bg-ai/5 border border-ai/20 rounded-xl p-4 text-xs text-ink flex items-center justify-between">
        <span>
          <strong>Freemium Tool:</strong> Free plan includes limited generations; Premium unlocks higher limits and all themes.
        </span>
        <span className="px-2.5 py-1 rounded-full bg-canvas border border-line text-muted font-medium">
          Coming Soon (Phase 4)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-surface border border-line rounded-xl p-5">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-ink mb-1">Presentation Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Artificial Intelligence in Healthcare"
            className="w-full px-3 py-2 border border-line rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1">Slide Count</label>
          <select
            value={slidesCount}
            onChange={(e) => setSlidesCount(Number(e.target.value))}
            className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-surface"
          >
            {[5, 10, 15, 20].map((n) => (
              <option key={n} value={n}>{n} Slides</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1">Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-surface"
          >
            <option value="English">English</option>
            <option value="Bangla">Bangla</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1">Theme</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-surface"
          >
            <option>Modern Navy</option>
            <option>Minimal Light</option>
            <option>Academic Slate</option>
            <option>Restrained Purple</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1">Audience & Purpose</label>
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full px-3 py-2 border border-line rounded-lg text-sm"
          />
        </div>
        <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
          <button type="button" disabled className="px-4 py-2 rounded-lg bg-ai text-white text-sm font-medium opacity-50 cursor-not-allowed">
            Generate Outline (Coming Soon)
          </button>
          <button type="button" disabled className="px-4 py-2 rounded-lg border border-line text-sm font-medium text-muted opacity-50 cursor-not-allowed">
            Export PPTX / PDF (Coming Soon)
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DynamicToolPage() {
  const { toolId } = useParams();
  const tool = getToolById(toolId);

  if (!tool) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-navy">Tool Not Found</h1>
        <p className="text-sm text-muted">No tool with ID "{toolId}" exists in the Doxtract AI catalogue.</p>
        <Link to="/tools" className="inline-block px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium">
          Browse All Tools
        </Link>
      </div>
    );
  }

  const related = TOOL_CATALOGUE.filter((t) => t.categoryCode === tool.categoryCode && t.id !== tool.id).slice(0, 4);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <Link to="/tools" className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-navy">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All Tools
        </Link>
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className="px-2.5 py-0.5 rounded bg-navy/10 text-navy font-mono text-xs font-medium">{tool.id}</span>
          <span className="px-2.5 py-0.5 rounded bg-canvas border border-line text-xs text-muted">
            {tool.categoryCode}. {tool.category}
          </span>
          <span className="px-2.5 py-0.5 rounded bg-ai/10 text-ai text-xs font-medium">{tool.tier}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy mt-2 flex items-center gap-2">
          {tool.aiRequired ? <Sparkles className="w-6 h-6 text-ai" /> : <FileText className="w-6 h-6 text-navy" />}
          {tool.name}
        </h1>
        <p className="text-sm text-muted mt-1">
          Input: <strong>{tool.input}</strong> &bull; Output: <strong>{tool.output}</strong> &bull; Engine: {tool.backendTech || 'Planned'}
        </p>
      </div>

      {tool.id === 'PPT-011' ? (
        <PresentationGeneratorWorkspace tool={tool} />
      ) : (
        <div className="bg-surface border border-line rounded-xl p-8 text-center space-y-4">
          {tool.categoryCode === 'E' ? (
            <ImageIcon className="w-10 h-10 text-navy mx-auto" />
          ) : (
            <Clock className="w-10 h-10 text-navy mx-auto" />
          )}
          <h2 className="text-lg font-semibold text-ink">Coming Soon ({tool.priority})</h2>
          <p className="text-sm text-muted max-w-lg mx-auto">
            <strong>{tool.name}</strong> ({tool.id}) is part of the Doxtract AI roadmap and is scheduled for backend integration. Processing is disabled until the real backend service is connected.
          </p>
          <button
            type="button"
            disabled
            className="px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-medium opacity-50 cursor-not-allowed"
          >
            Process {tool.name} (Coming Soon)
          </button>
        </div>
      )}

      {related.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
            <Layers className="w-4 h-4 text-navy" /> Related {tool.category}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {related.map((r) => (
              <Link
                key={r.id}
                to={r.route}
                className="bg-surface border border-line rounded-lg p-3 hover:border-navy/40 transition-colors"
              >
                <div className="text-[10px] font-mono text-muted">{r.id}</div>
                <div className="text-xs font-semibold text-ink truncate mt-0.5">{r.name}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
