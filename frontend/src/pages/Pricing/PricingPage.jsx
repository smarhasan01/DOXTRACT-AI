import { useState } from 'react';
import { Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function PricingPage() {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRequestUpgrade() {
    setLoading(true);
    setMessage('');
    try {
      const res = await api.post('/subscription/request-upgrade');
      setMessage(res.data.data.message);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-navy">Simple, Transparent Plans</h1>
        <p className="text-sm text-muted mt-2">
          Start free and upgrade when you need higher limits. (Academic MVP: admin-controlled upgrades)
        </p>
      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 text-sm text-center">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface border border-line rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-ink">Free</h2>
            <p className="text-2xl font-bold text-navy mt-2">\$0 <span className="text-xs font-normal text-muted">/ month</span></p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Max 10 MB per file</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 3 operations/day per PDF tool</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 3 AI summaries & 5 AI chat questions/day</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 2 structured data extractions/day</li>
            </ul>
          </div>
          <div className="mt-6">
            {user ? (
              <span className="block w-full text-center py-2.5 rounded-lg border border-line text-sm font-medium text-muted">
                {user.plan === 'free' ? 'Current Plan' : 'Included'}
              </span>
            ) : (
              <Link to="/register" className="block w-full text-center py-2.5 rounded-lg border border-navy text-navy text-sm font-medium">
                Get Started Free
              </Link>
            )}
          </div>
        </div>

        <div className="bg-surface border-2 border-navy rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-navy">Premium</h2>
            <p className="text-2xl font-bold text-navy mt-2">Academic MVP <span className="text-xs font-normal text-muted">/ admin-approved</span></p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Max 50 MB per file</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 100 operations/day per PDF tool</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 100 AI summaries & 200 AI chat questions/day</li>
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
                  className="w-full py-2.5 rounded-lg bg-navy text-white text-sm font-medium hover:bg-navy/90 disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Request Premium Upgrade'}
                </button>
              )
            ) : (
              <Link to="/register" className="block w-full text-center py-2.5 rounded-lg bg-navy text-white text-sm font-medium">
                Sign Up to Upgrade
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
