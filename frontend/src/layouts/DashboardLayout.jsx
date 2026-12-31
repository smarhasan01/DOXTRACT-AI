import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  FileText,
  House,
  LayoutDashboard,
  Wrench,
  Sparkles,
  FolderOpen,
  History,
  CreditCard,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const items = [
    { to: '/', label: 'Home', icon: House },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/tools', label: 'Tools', icon: Wrench },
    { to: '/ai', label: 'AI Assistant', icon: Sparkles },
    { to: '/documents', label: 'My Documents', icon: FolderOpen },
    { to: '/history', label: 'History', icon: History },
    { to: '/pricing', label: 'Pricing', icon: CreditCard },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  function handleLogout() {
    setSidebarOpen(false);
    logout();
    navigate('/login');
  }

  function isActive(path) {
    return path === '/dashboard'
      ? location.pathname === path
      : location.pathname === path || location.pathname.startsWith(`${path}/`);
  }

  const navLinkClass = (active) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
    active ? 'bg-navy text-white' : 'text-muted hover:text-ink hover:bg-canvas'
  }`;

  return (
    <div className="min-h-screen flex bg-canvas">
      <aside className="hidden lg:flex lg:flex-col fixed inset-y-0 left-0 z-40 w-60 h-screen bg-surface border-r border-line shrink-0">
        <div className="h-16 px-5 flex items-center border-b border-line">
          <Link to="/" className="flex items-center gap-2 font-semibold text-navy text-lg">
            <FileText className="w-6 h-6 text-navy" />
            <span>Doxtract AI</span>
          </Link>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 min-h-0 overflow-y-auto p-3 space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link key={item.to} to={item.to} aria-current={active ? 'page' : undefined} className={navLinkClass(active)}>
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-line">
          <button type="button" onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted hover:text-red-600 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 lg:ml-60">
        <header className="lg:hidden h-14 bg-surface border-b border-line px-4 flex items-center justify-between sticky top-0 z-30">
          <Link to="/" className="flex items-center gap-2 font-semibold text-navy">
            <FileText className="w-5 h-5" />
            <span>Doxtract AI</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen((open) => !open)}
            className="p-2 text-ink rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            aria-label={sidebarOpen ? 'Close dashboard menu' : 'Open dashboard menu'}
            aria-expanded={sidebarOpen}
            aria-controls="mobile-dashboard-navigation"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        {sidebarOpen && (
          <nav id="mobile-dashboard-navigation" aria-label="Mobile dashboard navigation" className="lg:hidden bg-surface border-b border-line px-4 py-3 space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={navLinkClass(active)}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button type="button" onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </nav>
        )}

        <main
          className={`flex-1 w-full min-w-0 mx-auto ${
            location.pathname === '/ai'
              ? 'max-w-none p-2 sm:p-3 lg:p-4'
              : 'max-w-6xl p-4 sm:p-6 lg:p-8'
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
