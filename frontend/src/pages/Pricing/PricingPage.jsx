import { useState } from 'react';
import { Check, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function PricingPage() {
  const { user } = useAuth();
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleRequestUpgrade() {
    setLoading(true);
    setFeedback(null);
    try {
      const res = await api.post('/subscription/request-upgrade');
      setFeedback({
        type: 'success',
        message: res.data?.data?.message || 'Your upgrade request has been submitted.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.response?.data?.message || err.response?.data?.error || 'We could not submit your request. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-navy">Simple, Transparent Plans</h1>
        <p className="text-sm text-muted mt-2">
          Start free and upgrade when you need higher limits. Premium upgrades are currently reviewed manually.
        </p>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`rounded-xl border p-4 text-sm flex items-start gap-2 ${
            feedback.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {feedback.type === 'success'
            ? <CheckCircle2 className="w-5 h-5 shrink-0" />
            : <AlertCircle className="w-5 h-5 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface border border-line rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-ink">Free</h2>
            <p className="text-2xl font-bold text-navy mt-2">$0 <span className="text-xs font-normal text-muted">/ month</span></p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Max 10 MB per file</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 5 uses/day each for core PDF & Word tools</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 5/day each for AI summaries, key points & chat</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 2 structured data extractions/day</li>
            </ul>
          </div>
          <div className="mt-6">
            {user ? (
              <span className="block w-full text-center py-2.5 rounded-lg border border-line text-sm font-medium text-muted">
                {user.plan === 'free' ? 'Current Plan' : 'Included'}
              </span>
            ) : (
              <Link to="/register" className="block w-full text-center py-2.5 rounded-lg border border-navy text-navy text-sm font-medium hover:bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2">
                Get Started Free
              </Link>
            )}
          </div>
        </div>

        <div className="bg-surface border-2 border-navy rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-navy">Premium</h2>
            <p className="text-2xl font-bold text-navy mt-2">Premium <span className="text-xs font-normal text-muted">/ admin-approved</span></p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Max 50 MB per file</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 100 operations/day per supported tool</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 100 AI summaries & key-point requests/day</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 200 AI chat questions/day</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 100 structured data extractions/day</li>
            </ul>
          </div>
          <div className="mt-6">
            {user ? (
              user.plan === 'premium' ? (
                <span className="block w-full text-center py-2.5 rounded-lg bg-navy/10 text-navy text-sm font-medium">
                  Active Plan
                </span>
              ) : (
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleRequestUpgrade}
                  className="w-full py-2.5 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                >
                  {loading ? 'Submitting...' : 'Request Premium Upgrade'}
                </button>
              )
            ) : (
              <Link to="/register" className="block w-full text-center py-2.5 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2">
                Sign Up to Upgrade
              </Link>
            )}
          </div>
        </div>
      </div>
      <p className="text-xs text-muted text-center">
        Daily limits apply separately to each listed tool or AI feature. Only completed operations should count toward usage.
      </p>
    </div>
  );
}
