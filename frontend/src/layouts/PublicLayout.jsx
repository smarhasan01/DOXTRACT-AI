import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/tools', label: 'Tools' },
    { to: '/ai', label: 'AI Assistant' },
    { to: '/pricing', label: 'Pricing' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <header className="bg-surface/85 backdrop-blur-md border-b border-line sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-navy text-lg tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-navy text-white flex items-center justify-center shadow-sm">
              <FileText className="w-4 h-4" />
            </span>
            <span>Doxtract AI</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors ${
                  location.pathname === link.to ? 'text-navy font-semibold' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 transition-colors"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="px-3 py-2 text-sm font-medium text-ink hover:text-navy">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium shadow-sm hover:bg-navy/90 active:scale-[0.98] transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-ink"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-line bg-surface px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-sm font-medium text-ink hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-line flex flex-col gap-2">
              {user ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center px-4 py-2 rounded-lg border border-line text-sm font-medium text-ink"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center px-4 py-2 rounded-lg bg-navy text-white text-sm font-medium"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-surface border-t border-line py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <div className="flex items-center gap-2 font-medium text-ink">
            <FileText className="w-4 h-4 text-navy" />
            <span>Doxtract AI — Your Documents. Smarter, Simpler, Faster.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/tools" className="hover:text-ink">Tools</Link>
            <Link to="/ai" className="hover:text-ink">AI Assistant</Link>
            <Link to="/pricing" className="hover:text-ink">Pricing</Link>
            <Link to="/architecture" className="hover:text-ink">Architecture</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
