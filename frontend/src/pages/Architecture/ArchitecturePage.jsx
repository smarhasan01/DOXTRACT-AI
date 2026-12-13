import { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Globe,
  Server,
  Database,
  HardDrive,
  Sparkles,
  User,
  ArrowRight,
  Layers,
} from 'lucide-react';

const WORKFLOWS = {
  all: {
    id: 'all',
    label: 'All Workflows',
    color: '#172554',
    steps: [
      'Select a specific workflow above or hover any component to inspect its connections.',
    ],
  },
  doc: {
    id: 'doc',
    label: 'Workflow A: Document Processing',
    color: '#172554',
    steps: [
      '1. User uploads PDF/DOCX via Vercel Frontend',
      '2. Render Backend validates file & stores original in Supabase Storage',
      '3. PDF Processing Engine (pdf-lib) processes the document',
      '4. Processed output is saved to Supabase Storage',
      '5. MongoDB Atlas updates Processing History & file metadata',
      '6. Frontend receives authorized download link',
    ],
  },
  ai: {
    id: 'ai',
    label: 'Workflow B: AI Document Assistant',
    color: '#7C3AED',
    steps: [
      '1. User submits document or question on Vercel Frontend',
      '2. Render Backend extracts text (pdf-parse / Mammoth) & chunks it',
      '3. Relevant chunks are retrieved from MongoDB Atlas',
      '4. Backend sends grounded context to External AI API',
      '5. AI response is saved to MongoDB & returned to Frontend',
    ],
  },
  auth: {
    id: 'auth',
    label: 'Workflow C: Authentication',
    color: '#2563EB',
    steps: [
      '1. User submits credentials on Vercel Frontend',
      '2. Render Backend Authentication verifies password & issues JWT',
      '3. MongoDB Atlas validates User & Subscription records',
      '4. Backend returns authenticated session to Frontend',
    ],
  },
};

const FRONTEND_COMPONENTS = [
  'Home Page',
  'User Authentication (Login / Register)',
  'User Dashboard',
  'Document Upload Interface',
  'PDF Tools Interface',
  'AI Document Assistant',
  'Document History',
  'User Profile & Settings',
  'Pricing & Subscription Interface',
];

const BACKEND_MODULES = [
  'REST API Layer',
  'Authentication & Authorization',
  'User Management',
  'Document Upload Management',
  'File Validation',
  'PDF Processing Engine (pdf-lib)',
  'DOCX Processing Engine (Mammoth)',
  'AI Document Processing',
  'Usage Limit Management',
  'Subscription Management',
  'Processing History Management',
  'Error Handling & Security',
];

const MONGO_COLLECTIONS = [
  'Users',
  'User Profiles',
  'Usage Records',
  'Processing History',
  'Subscriptions',
  'AI Documents',
  'Document Chunks',
  'AI Conversations',
  'AI Messages',
];

const SUPABASE_BUCKETS = [
  'Original Uploaded PDF/DOCX Files',
  'Processed PDF Files',
  'Generated Output Files',
];

export default function ArchitecturePage() {
  const [workflow, setWorkflow] = useState('doc');
  const [playing, setPlaying] = useState(true);
  const [hoveredNode, setHoveredNode] = useState(null);

  const activeFlow = WORKFLOWS[workflow];

  function isNodeHighlighted(nodeId) {
    if (hoveredNode) return hoveredNode === nodeId;
    if (workflow === 'all') return true;
    if (workflow === 'doc') return ['user', 'frontend', 'backend', 'supabase', 'mongo'].includes(nodeId);
    if (workflow === 'ai') return ['user', 'frontend', 'backend', 'mongo', 'ai'].includes(nodeId);
    if (workflow === 'auth') return ['user', 'frontend', 'backend', 'mongo'].includes(nodeId);
    return true;
  }

  function isEdgeActive(edgeFlow) {
    if (workflow === 'all') return true;
    return edgeFlow === workflow;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy/10 text-navy text-xs font-medium mb-2">
            <Layers className="w-3.5 h-3.5" /> System Architecture
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy">Doxtract AI — System Architecture</h1>
          <p className="text-sm text-muted mt-1">
            Interactive architecture showing Vercel Frontend, Render Backend, MongoDB Atlas, Supabase Storage, and External AI API.
          </p>
        </div>

        {/* Play / Pause / Reset */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3.5 py-2 rounded-lg bg-navy text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-navy/90"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause Flow' : 'Play Flow'}
          </button>
          <button
            type="button"
            onClick={() => {
              setWorkflow('all');
              setHoveredNode(null);
              setPlaying(true);
            }}
            className="px-3 py-2 rounded-lg border border-line bg-surface text-ink text-xs font-medium inline-flex items-center gap-1.5 hover:bg-canvas"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Workflow Selector */}
      <div className="flex flex-wrap gap-2">
        {Object.values(WORKFLOWS).map((wf) => (
          <button
            key={wf.id}
            type="button"
            onClick={() => setWorkflow(wf.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
              workflow === wf.id
                ? 'bg-navy text-white border-navy'
                : 'bg-surface text-ink border-line hover:border-navy/40'
            }`}
          >
            {wf.label}
          </button>
        ))}
      </div>

      {/* Main Architecture Canvas */}
      <div className="bg-surface border border-line rounded-2xl p-4 sm:p-6 space-y-6 overflow-x-auto">
        {/* Top Row: User -> Frontend -> Backend */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch min-w-[300px]">
          {/* User */}
          <div
            onMouseEnter={() => setHoveredNode('user')}
            onMouseLeave={() => setHoveredNode(null)}
            className={`lg:col-span-2 rounded-xl border p-4 flex flex-col items-center justify-center text-center transition-all ${
              isNodeHighlighted('user') ? 'border-navy bg-canvas shadow-sm' : 'border-line opacity-40'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-navy/10 text-navy flex items-center justify-center mb-2">
              <User className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-sm text-navy">End User</h2>
            <p className="text-xs text-muted mt-1">Browser / Mobile</p>
          </div>

          {/* Arrow User -> Frontend */}
          <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
            <svg width="48" height="24" viewBox="0 0 48 24" className="overflow-visible">
              <line
                x1="2"
                y1="12"
                x2="42"
                y2="12"
                stroke={activeFlow.color}
                strokeWidth="2"
                strokeDasharray="5 5"
                className={playing ? 'animate-dash' : ''}
              />
              <polygon points="40,7 48,12 40,17" fill={activeFlow.color} />
            </svg>
          </div>

          {/* Frontend (Vercel) */}
          <div
            onMouseEnter={() => setHoveredNode('frontend')}
            onMouseLeave={() => setHoveredNode(null)}
            className={`lg:col-span-4 rounded-xl border p-4 transition-all ${
              isNodeHighlighted('frontend') ? 'border-blue-600 bg-blue-50/30 shadow-sm' : 'border-line opacity-40'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                <div>
                  <h2 className="font-semibold text-sm text-navy">Frontend</h2>
                  <p className="text-[11px] text-muted">React.js + Vite + Tailwind CSS</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-ink text-white text-[10px] font-medium">Vercel</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {FRONTEND_COMPONENTS.map((comp) => (
                <div
                  key={comp}
                  className="px-2.5 py-1.5 rounded-md bg-surface border border-line text-[11px] font-medium text-ink"
                >
                  {comp}
                </div>
              ))}
            </div>
          </div>

          {/* Arrow Frontend -> Backend */}
          <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
            <svg width="48" height="24" viewBox="0 0 48 24" className="overflow-visible">
              <line
                x1="2"
                y1="12"
                x2="42"
                y2="12"
                stroke={activeFlow.color}
                strokeWidth="2"
                strokeDasharray="5 5"
                className={playing ? 'animate-dash' : ''}
              />
              <polygon points="40,7 48,12 40,17" fill={activeFlow.color} />
            </svg>
          </div>

          {/* Backend (Render) */}
          <div
            onMouseEnter={() => setHoveredNode('backend')}
            onMouseLeave={() => setHoveredNode(null)}
            className={`lg:col-span-4 rounded-xl border p-4 transition-all ${
              isNodeHighlighted('backend') ? 'border-navy bg-navy/5 shadow-sm' : 'border-line opacity-40'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Server className="w-5 h-5 text-navy" />
                <div>
                  <h2 className="font-semibold text-sm text-navy">Backend API</h2>
                  <p className="text-[11px] text-muted">Node.js + Express.js</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-navy text-white text-[10px] font-medium">Render</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {BACKEND_MODULES.map((mod) => (
                <div
                  key={mod}
                  className="px-2.5 py-1.5 rounded-md bg-surface border border-line text-[11px] font-medium text-ink"
                >
                  {mod}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Connecting Indicators */}
        <div className="flex items-center justify-center gap-6 text-xs text-muted py-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-navy" /> Document Processing
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-ai" /> AI Assistant
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Authentication
          </span>
        </div>

        {/* Bottom Row: MongoDB Atlas, Supabase Storage, External AI API */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* MongoDB Atlas */}
          <div
            onMouseEnter={() => setHoveredNode('mongo')}
            onMouseLeave={() => setHoveredNode(null)}
            className={`rounded-xl border p-4 transition-all ${
              isNodeHighlighted('mongo') ? 'border-green-600 bg-green-50/30 shadow-sm' : 'border-line opacity-40'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-green-700" />
                <div>
                  <h2 className="font-semibold text-sm text-ink">MongoDB Atlas</h2>
                  <p className="text-[11px] text-muted">Metadata & References Only</p>
                </div>
              </div>
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  playing && (isEdgeActive('doc') || isEdgeActive('ai') || isEdgeActive('auth'))
                    ? 'bg-green-600 animate-pulse'
                    : 'bg-line'
                }`}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {MONGO_COLLECTIONS.map((col) => (
                <span
                  key={col}
                  className="px-2 py-1 rounded bg-surface border border-line text-[11px] text-ink"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>

          {/* Supabase Storage */}
          <div
            onMouseEnter={() => setHoveredNode('supabase')}
            onMouseLeave={() => setHoveredNode(null)}
            className={`rounded-xl border p-4 transition-all ${
              isNodeHighlighted('supabase') ? 'border-emerald-600 bg-emerald-50/30 shadow-sm' : 'border-line opacity-40'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <HardDrive className="w-5 h-5 text-emerald-700" />
                <div>
                  <h2 className="font-semibold text-sm text-ink">Supabase Storage</h2>
                  <p className="text-[11px] text-muted">Actual Document Binaries</p>
                </div>
              </div>
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  playing && isEdgeActive('doc') ? 'bg-emerald-600 animate-pulse' : 'bg-line'
                }`}
              />
            </div>
            <div className="space-y-1.5">
              {SUPABASE_BUCKETS.map((bucket) => (
                <div
                  key={bucket}
                  className="px-2.5 py-1.5 rounded bg-surface border border-line text-[11px] text-ink"
                >
                  {bucket}
                </div>
              ))}
            </div>
          </div>

          {/* External AI API */}
          <div
            onMouseEnter={() => setHoveredNode('ai')}
            onMouseLeave={() => setHoveredNode(null)}
            className={`rounded-xl border p-4 transition-all ${
              isNodeHighlighted('ai') ? 'border-ai bg-ai/5 shadow-sm' : 'border-line opacity-40'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-ai" />
                <div>
                  <h2 className="font-semibold text-sm text-ink">External AI API</h2>
                  <p className="text-[11px] text-muted">LLM Intelligence Service</p>
                </div>
              </div>
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  playing && isEdgeActive('ai') ? 'bg-ai animate-pulse' : 'bg-line'
                }`}
              />
            </div>
            <div className="space-y-1.5 text-[11px] text-ink">
              <div className="px-2.5 py-1.5 rounded bg-surface border border-line">Document Summarization</div>
              <div className="px-2.5 py-1.5 rounded bg-surface border border-line">Grounded Document Chat</div>
              <div className="px-2.5 py-1.5 rounded bg-surface border border-line">Key Points & Data Extraction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Workflow Step-by-Step Guide */}
      <div className="bg-surface border border-line rounded-xl p-5">
        <h3 className="text-sm font-semibold text-navy mb-3 flex items-center gap-2">
          <ArrowRight className="w-4 h-4" /> {activeFlow.label}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {activeFlow.steps.map((step) => (
            <div key={step} className="px-3 py-2 rounded-lg bg-canvas border border-line text-xs text-ink">
              {step}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes dashFlow {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-dash {
          animation: dashFlow 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
