import { Link } from 'react-router-dom';
import { FileText, Merge, Scissors, Minimize2, ArrowRight } from 'lucide-react';

const CATEGORIES = [
  {
    title: 'Document Conversion',
    tools: [
      { to: '/tools/word-to-pdf', name: 'Word to PDF', desc: 'Convert DOCX documents to PDF.', icon: FileText },
      { to: '/tools/pdf-to-word', name: 'PDF to Word', desc: 'Convert supported PDFs to editable DOCX.', icon: FileText },
    ],
  },
  {
    title: 'PDF Tools',
    tools: [
      { to: '/tools/merge', name: 'Merge PDF', desc: 'Combine multiple PDFs in order.', icon: Merge },
      { to: '/tools/split', name: 'Split PDF', desc: 'Extract selected pages or ranges.', icon: Scissors },
      { to: '/tools/compress', name: 'Compress PDF', desc: 'Reduce PDF file size.', icon: Minimize2 },
    ],
  },
];

export default function ToolsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy">Document Tools</h1>
        <p className="text-sm text-muted mt-1">Select a tool below to process your documents.</p>
      </div>

      {CATEGORIES.map((cat) => (
        <section key={cat.title} className="space-y-4">
          <h2 className="text-lg font-semibold text-ink">{cat.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cat.tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.to}
                  to={tool.to}
                  className="bg-surface border border-line rounded-xl p-5 flex flex-col justify-between hover:border-navy/40 transition-colors"
                >
                  <div>
                    <Icon className="w-6 h-6 text-navy mb-3" />
                    <h3 className="font-semibold text-ink">{tool.name}</h3>
                    <p className="text-sm text-muted mt-1">{tool.desc}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy">
                    Open Tool <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
