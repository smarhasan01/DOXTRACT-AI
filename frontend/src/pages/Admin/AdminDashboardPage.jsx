import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminDashboardPage() {
  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadAdminData() {
    setLoading(true);
    try {
      const [oRes, uRes] = await Promise.all([api.get('/admin/overview'), api.get('/admin/users')]);
      setOverview(oRes.data.data);
      setUsers(uRes.data.data.users || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAdminData();
  }, []);

  async function handlePlanChange(userId, plan) {
    await api.patch(`/admin/users/${userId}`, { plan });
    await loadAdminData();
  }

  async function handleStatusToggle(userId, currentStatus) {
    const accountStatus = currentStatus === 'active' ? 'suspended' : 'active';
    await api.patch(`/admin/users/${userId}`, { accountStatus });
    await loadAdminData();
  }

  if (loading) return <div className="text-sm text-muted">Loading admin overview...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Admin Dashboard</h1>
        <p className="text-sm text-muted mt-1">Real-time platform metrics and user management.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Total Users</p>
          <p className="text-xl font-bold text-navy mt-1">{overview?.totalUsers ?? 0}</p>
        </div>
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Free Users</p>
          <p className="text-xl font-bold text-ink mt-1">{overview?.freeUsers ?? 0}</p>
        </div>
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Premium Users</p>
          <p className="text-xl font-bold text-ai mt-1">{overview?.premiumUsers ?? 0}</p>
        </div>
        <div className="bg-surface border border-line rounded-xl p-4">
          <p className="text-xs text-muted">Total Processed Docs</p>
          <p className="text-xl font-bold text-ink mt-1">{overview?.totalProcessed ?? 0}</p>
        </div>
      </div>

      <div className="bg-surface border border-line rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-line font-semibold text-sm text-ink">Users & Subscriptions</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-canvas border-b border-line text-xs text-muted uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {users.map((u) => {
                const plan = u.currentSubscriptionId?.plan || 'free';
                return (
                  <tr key={u._id}>
                    <td className="px-4 py-3 font-medium text-ink">{u.name}</td>
                    <td className="px-4 py-3 text-muted">{u.email}</td>
                    <td className="px-4 py-3">
                      <select
                        value={plan}
                        onChange={(e) => handlePlanChange(u._id, e.target.value)}
                        className="px-2 py-1 border border-line rounded text-xs bg-surface"
                      >
                        <option value="free">Free</option>
                        <option value="premium">Premium</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 capitalize text-xs">{u.accountStatus}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleStatusToggle(u._id, u.accountStatus)}
                        className="text-xs font-medium text-navy hover:underline"
                      >
                        {u.accountStatus === 'active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
