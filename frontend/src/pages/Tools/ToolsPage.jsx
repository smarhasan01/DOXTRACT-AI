import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Sparkles, FileText, ArrowRight, Filter, CheckCircle2, Clock3 } from 'lucide-react';
import { CATEGORIES, TOOL_CATALOGUE } from '../../data/toolCatalogue';

export default function ToolsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedTier, setSelectedTier] = useState('ALL');

  const implementedCount = TOOL_CATALOGUE.filter((tool) => tool.status === 'implemented').length;
  const comingSoonCount = TOOL_CATALOGUE.length - implementedCount;

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOL_CATALOGUE.filter((tool) => {
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.id.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      const matchesCat = selectedCategory === 'ALL' || tool.categoryCode === selectedCategory;
      const matchesTier = selectedTier === 'ALL' || tool.tier.toLowerCase() === selectedTier.toLowerCase();
      return matchesQuery && matchesCat && matchesTier;
    });
  }, [query, selectedCategory, selectedTier]);

  const groupedByCategory = useMemo(() => {
    const map = new Map();
    for (const cat of CATEGORIES) map.set(cat.code, { ...cat, tools: [] });
    for (const tool of filteredTools) map.get(tool.categoryCode)?.tools.push(tool);
    return Array.from(map.values()).filter((group) => group.tools.length > 0);
  }, [filteredTools]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy">Doxtract AI Tools ({TOOL_CATALOGUE.length})</h1>
          <p className="text-sm text-muted mt-1">Browse all 9 categories. Search by tool name or Tool ID (e.g. PDF-002).</p>
        </div>
        <div className="text-xs text-muted" aria-live="polite">
          Showing <span className="font-semibold text-ink">{filteredTools.length}</span> of {TOOL_CATALOGUE.length} tools
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
          <CheckCircle2 className="w-5 h-5 text-green-700 shrink-0" />
          <div>
            <p className="text-lg font-semibold text-green-900">{implementedCount} available now</p>
            <p className="text-xs text-green-800">These tools can be opened and used.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4">
          <Clock3 className="w-5 h-5 text-muted shrink-0" />
          <div>
            <p className="text-lg font-semibold text-ink">{comingSoonCount} coming soon</p>
            <p className="text-xs text-muted">Preview only; processing is not available yet.</p>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-line rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <label htmlFor="tool-search" className="sr-only">Search tools by name or ID</label>
          <Search className="w-4 h-4 text-muted absolute left-3 top-2.5" aria-hidden="true" />
          <input id="tool-search" type="text" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tool name or ID (e.g. Merge, PDF-002)..."
            className="w-full pl-9 pr-3 py-2 border border-line rounded-lg text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy" />
        </div>
        <div className="md:col-span-4 flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
          <label htmlFor="tool-category" className="sr-only">Filter by category</label>
          <select id="tool-category" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
            <option value="ALL">All 9 Categories</option>
            {CATEGORIES.map((category) => <option key={category.code} value={category.code}>{category.code}. {category.name}</option>)}
          </select>
        </div>
        <div className="md:col-span-3">
          <label htmlFor="tool-tier" className="sr-only">Filter by plan</label>
          <select id="tool-tier" value={selectedTier} onChange={(e) => setSelectedTier(e.target.value)}
            className="w-full px-3 py-2 border border-line rounded-lg text-sm bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy">
            <option value="ALL">All Pricing Tiers</option>
            <option value="Free">Free</option>
            <option value="Freemium">Freemium</option>
            <option value="Premium">Premium</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
      </div>

      {groupedByCategory.length === 0 ? (
        <div className="bg-surface border border-line rounded-xl p-8 text-center text-sm text-muted">
          No tools match your search or filter criteria.
          <button type="button" onClick={() => { setQuery(''); setSelectedCategory('ALL'); setSelectedTier('ALL'); }}
            className="block mx-auto mt-3 text-navy font-semibold underline underline-offset-2">Clear filters</button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedByCategory.map((group) => (
            <section key={group.code} className="space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-2">
                <h2 className="text-lg font-semibold text-navy">{group.code}. {group.name}</h2>
                <span className="text-xs text-muted">{group.tools.length} tools</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {group.tools.map((tool) => (
                  <Link key={tool.id} to={tool.route}
                    aria-label={`${tool.name}, ${tool.status === 'implemented' ? 'available now' : 'coming soon, preview only'}`}
                    className="bg-surface border border-line rounded-xl p-4 flex flex-col justify-between hover:border-navy/50 hover:shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-mono text-muted">{tool.id}</span>
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            tool.tier === 'Free' ? 'bg-green-100 text-green-700' : tool.tier === 'Freemium' ? 'bg-ai/10 text-ai' : 'bg-navy/10 text-navy'
                          }`}>{tool.tier}</span>
                          {tool.status === 'coming_soon' && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-canvas border border-line text-muted">Coming Soon</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {tool.aiRequired ? <Sparkles className="w-4 h-4 text-ai shrink-0" /> : <FileText className="w-4 h-4 text-navy shrink-0" />}
                        <h3 className="font-semibold text-sm text-ink truncate">{tool.name}</h3>
                      </div>
                      <p className="text-xs text-muted mt-1.5">{tool.input} &rarr; {tool.output}</p>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-navy">
                      {tool.status === 'implemented' ? 'Use Tool' : 'View Preview'} <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
