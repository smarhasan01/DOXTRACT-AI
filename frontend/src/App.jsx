import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/Home/HomePage';
import ToolsPage from './pages/Tools/ToolsPage';
import ToolWorkspacePage from './pages/Tools/ToolWorkspacePage';
import DynamicToolPage from './pages/Tools/DynamicToolPage';
import AboutPage from './pages/Public/AboutPage';
import ContactPage from './pages/Public/ContactPage';
import AIAssistantPage from './pages/AI/AIAssistantPage';
import PricingPage from './pages/Pricing/PricingPage';
import ArchitecturePage from './pages/Architecture/ArchitecturePage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/Auth/ResetPasswordPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import MyDocumentsPage from './pages/Documents/MyDocumentsPage';
import HistoryPage from './pages/History/HistoryPage';
import ProfilePage from './pages/Settings/ProfilePage';
import AdminDashboardPage from './pages/Admin/AdminDashboardPage';

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const selector = [
      '.card-hover',
      'main section',
      'main article',
      'main [data-reveal]',
      '[class*="rounded-xl"][class*="border"][class*="p-"]',
      '[class*="rounded-2xl"][class*="border"][class*="p-"]',
    ].join(',');

    let revealObserver;

    const revealCandidates = (root) => {
      const candidates = [];
      if (root instanceof Element && root.matches(selector)) candidates.push(root);
      if (root.querySelectorAll) candidates.push(...root.querySelectorAll(selector));

      candidates.forEach((element, index) => {
        if (
          element.dataset.scrollReveal ||
          element.closest('header, nav, footer') ||
          ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(element.tagName)
        ) return;

        element.dataset.scrollReveal = 'true';
        element.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 75}ms`);
        if (revealObserver) {
          revealObserver.observe(element);
        } else {
          element.classList.add('scroll-reveal-visible');
        }
      });
    };

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('scroll-reveal-visible', entry.isIntersecting);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -55px 0px' });
    }

    revealCandidates(document.body);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) revealCandidates(node);
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      if (revealObserver) revealObserver.disconnect();
    };
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/tools/word-to-pdf" element={<ToolWorkspacePage toolKey="word-to-pdf" />} />
            <Route path="/tools/pdf-to-word" element={<ToolWorkspacePage toolKey="pdf-to-word" />} />
            <Route path="/tools/merge" element={<ToolWorkspacePage toolKey="merge" />} />
            <Route path="/tools/split" element={<ToolWorkspacePage toolKey="split" />} />
            <Route path="/tools/compress" element={<ToolWorkspacePage toolKey="compress" />} />
            <Route path="/tools/:toolId" element={<DynamicToolPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/ai" element={<AIAssistantPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>

          {/* Authenticated Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/documents" element={<MyDocumentsPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Route>

          {/* Admin Panel UI excluded from current 127-tool MVP */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
