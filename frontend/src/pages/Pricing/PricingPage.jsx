import { useEffect, useState } from 'react';
import { Check, AlertCircle, CheckCircle2, Sparkles, Building2, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Link } from 'react-router-dom';

const PLANS = [
  {
    id: 'free', name: 'Free', description: 'For everyday document tasks.',
    monthly: 0, yearly: 0, icon: Zap,
    features: ['10 MB maximum file size', '5 uses/day for core PDF & Word tools', '5 daily AI summaries, key points & chat', '2 structured data extractions/day'],
  },
  {
    id: 'pro', name: 'Pro', description: 'More capacity for regular work.',
    monthly: 3.99, yearly: 39.99, icon: Sparkles, popular: true,
    features: ['50 MB maximum file size', '100 operations/day per supported tool', '100 AI summaries & key-point requests/day', '200 AI chat questions/day', '100 structured data extractions/day'],
  },
  {
    id: 'business', name: 'Business', description: 'For teams and demanding workflows.',
    monthly: 5.99, yearly: 59.99, icon: Building2,
    features: ['50 MB maximum file size', '100 operations/day per supported tool', '100 AI summaries & key-point requests/day', '200 AI chat questions/day', '100 structured data extractions/day', 'Priority plan review'],
  },
];

export default function PricingPage() {
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [feedback, setFeedback] = useState(null);
  const [loadingPlan, setLoadingPlan] = useState('');
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    api.get('/subscription')
      .then((res) => { if (active) setSubscription(res.data?.data?.subscription || null); })
      .catch(() => {});
    return () => { active = false; };
  }, [user]);

  async function handleRequestUpgrade(plan) {
    setLoadingPlan(plan);
    setFeedback(null);
    try {
      const res = await api.post('/subscription/request-upgrade', { plan, billingCycle });
      setSubscription(res.data?.data?.subscription || null);
      setFeedback({
        type: 'success',
        message: res.data?.data?.message || 'Your upgrade request has been submitted for review.',
      });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'We could not submit your request. Please try again.' });
    } finally {
      setLoadingPlan('');
    }
  }

  const currentPlan = subscription?.status === 'active' ? subscription.plan : (user?.plan || 'free');
  const pendingPlan = subscription?.requestedPlan;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full bg-ai/10 text-ai px-3 py-1 text-xs font-semibold mb-3">Simple and transparent pricing</span>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy">Choose the plan that fits your work</h1>
        <p className="text-sm text-muted mt-3">Start for free. Upgrade when you need more room for your documents and AI workflows.</p>
        <div className="mt-6 inline-flex items-center rounded-xl border border-line bg-surface p-1 shadow-sm" role="group" aria-label="Billing cycle">
          <button type="button" onClick={() => setBillingCycle('monthly')} aria-pressed={billingCycle === 'monthly'} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${billingCycle === 'monthly' ? 'bg-navy text-white shadow-sm' : 'text-muted hover:text-ink'}`}>Monthly</button>
          <button type="button" onClick={() => setBillingCycle('yearly')} aria-pressed={billingCycle === 'yearly'} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${billingCycle === 'yearly' ? 'bg-navy text-white shadow-sm' : 'text-muted hover:text-ink'}`}>Yearly <span className="ml-1 text-[10px] opacity-80">Save ~2 months</span></button>
        </div>
      </div>

      {feedback && (
        <div role={feedback.type === 'error' ? 'alert' : 'status'} aria-live="polite" className={`max-w-3xl mx-auto rounded-xl border p-4 text-sm flex items-start gap-2 ${feedback.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-700'}`}>
          {feedback.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}

      {subscription?.status === 'pending_upgrade' && (
        <div className="max-w-3xl mx-auto rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          Your {pendingPlan || 'paid plan'} upgrade request is awaiting review.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {PLANS.map((plan) => {
          const Icon = plan.icon;
          const price = plan[billingCycle];
          const isCurrent = currentPlan === plan.id || (currentPlan === 'premium' && plan.id === 'pro');
          const isPending = subscription?.status === 'pending_upgrade' && pendingPlan === plan.id;
          return (
            <article key={plan.id} className={`card-hover relative bg-surface rounded-2xl border p-6 flex flex-col ${plan.popular ? 'border-2 border-navy shadow-md' : 'border-line shadow-sm'}`}>
              {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-navy px-3 py-1 text-[10px] font-semibold tracking-wide text-white">MOST POPULAR</span>}
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-lg bg-navy/5 text-navy flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                <h2 className="text-xl font-bold text-ink">{plan.name}</h2>
              </div>
              <p className="text-xs text-muted mt-2 min-h-8">{plan.description}</p>
              <div className="mt-5">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-navy tabular-nums">${price.toFixed(2)}</span>
                  <span className="text-xs text-muted">/ {billingCycle === 'monthly' ? 'month' : 'year'}</span>
                </div>
                {billingCycle === 'yearly' && price > 0 && <p className="text-xs text-muted mt-1">Equivalent to ${(price / 12).toFixed(2)} per month, billed yearly.</p>}
              </div>
              <ul className="mt-6 space-y-3 text-sm text-ink flex-1">
                {plan.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" /><span>{feature}</span></li>)}
              </ul>
              <div className="mt-7">
                {plan.id === 'free' ? (
                  user ? <span className="block w-full text-center py-2.5 rounded-lg border border-line text-sm font-medium text-muted">{currentPlan === 'free' ? 'Current Plan' : 'Free Plan'}</span>
                    : <Link to="/register" className="block w-full text-center py-2.5 rounded-lg border border-navy text-navy text-sm font-semibold hover:bg-navy/5 transition-colors">Get Started Free</Link>
                ) : !user ? (
                  <Link to="/register" className="block w-full text-center py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy/90 transition-colors">Sign Up to Upgrade</Link>
                ) : isCurrent ? (
                  <span className="block w-full text-center py-2.5 rounded-lg bg-navy/10 text-navy text-sm font-semibold">Current Plan</span>
                ) : (
                  <button type="button" disabled={Boolean(loadingPlan) || subscription?.status === 'pending_upgrade'} onClick={() => handleRequestUpgrade(plan.id)} className="w-full py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy/90 disabled:opacity-50 transition-colors">
                    {loadingPlan === plan.id ? 'Submitting...' : isPending ? 'Request Pending' : 'Request Upgrade'}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="text-xs text-muted text-center max-w-3xl mx-auto">Paid plan requests are reviewed manually. No online payment is collected yet. A plan becomes active only after approval. Prices are shown in USD.</p>
    </div>
  );
}
