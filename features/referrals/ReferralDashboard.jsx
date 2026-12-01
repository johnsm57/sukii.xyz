"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/features/authentication/hooks/useAuth';

const rewardLabels = {
  inviter: 'Inviting customer/shop',
  referredShop: 'Referred shop',
};

const ReferralDashboard = () => {
  const { user, isAdmin } = useAuth();
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [fulfillmentInputs, setFulfillmentInputs] = useState({});
  const [busyReward, setBusyReward] = useState('');

  const loadReferrals = useCallback(async () => {
    if (!user || !isAdmin) {
      setLoading(false);
      return;
    }

    try {
      setError('');
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/referrals', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to load referrals.');
      setReferrals(data.referrals || []);
    } catch (loadError) {
      setError(loadError.message || 'Unable to load referrals.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, user]);

  useEffect(() => {
    loadReferrals();
  }, [loadReferrals]);

  const visibleReferrals = useMemo(() => {
    const query = search.trim().toLowerCase();
    return referrals.filter((referral) => {
      if (typeFilter !== 'all' && referral.type !== typeFilter) return false;
      if (statusFilter !== 'all' && referral.status !== statusFilter) return false;
      return !query || [
        referral.id,
        referral.inviterId,
        referral.referredId,
        referral.code,
      ].some((value) => String(value || '').toLowerCase().includes(query));
    });
  }, [referrals, search, statusFilter, typeFilter]);

  const updateInput = (key, field, value) => {
    setFulfillmentInputs((current) => ({
      ...current,
      [key]: { ...(current[key] || {}), [field]: value },
    }));
  };

  const fulfillReward = async (referral, rewardKey) => {
    const key = `${referral.id}:${rewardKey}`;
    const input = fulfillmentInputs[key] || {};
    if (!input.channel?.trim()) {
      setError('Enter the external fulfillment channel before marking this reward fulfilled.');
      return;
    }

    setBusyReward(key);
    try {
      setError('');
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/referrals', {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          attributionId: referral.id,
          rewardKey,
          channel: input.channel,
          note: input.note || '',
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to update reward.');
      await loadReferrals();
    } catch (fulfillmentError) {
      setError(fulfillmentError.message || 'Unable to update reward.');
    } finally {
      setBusyReward('');
    }
  };

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        <p>Admin access is required to manage referrals.</p>
        <Link className="mt-4 inline-block text-pink-300 underline" href="/admin-panel-7eX23W">
          Return to admin panel
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div>
            <h1 className="text-3xl font-bold">Luci Referrals</h1>
            <p className="mt-1 text-slate-300">Review eligibility and record external reward fulfillment.</p>
          </div>
          <Link className="rounded-lg border border-slate-600 px-4 py-2 hover:bg-slate-800" href="/admin-panel-7eX23W">
            Event dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {error ? (
          <div role="alert" className="mb-5 rounded-lg border border-red-500/40 bg-red-950/40 p-4 text-red-200">
            {error}
          </div>
        ) : null}

        <section className="mb-6 grid gap-3 md:grid-cols-3">
          <input
            aria-label="Search referrals"
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3"
            placeholder="Search code or account ID"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            aria-label="Filter by referral type"
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="all">All referral types</option>
            <option value="customer">Customers</option>
            <option value="shop">Shops</option>
          </select>
          <select
            aria-label="Filter by qualification status"
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="eligible">Eligible</option>
          </select>
        </section>

        {loading ? <p className="py-12 text-center text-slate-300">Loading referrals…</p> : null}
        {!loading && visibleReferrals.length === 0 ? (
          <p className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-300">
            No referrals match these filters.
          </p>
        ) : null}

        <div className="space-y-4">
          {visibleReferrals.map((referral) => (
            <article key={referral.id} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold capitalize">{referral.type} referral</h2>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      referral.status === 'eligible' ? 'bg-emerald-900 text-emerald-200' : 'bg-amber-900 text-amber-200'
                    }`}>
                      {referral.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">Code: <code>{referral.code}</code></p>
                  <p className="mt-1 break-all text-sm text-slate-400">
                    Inviter: {referral.inviterId} · Referred: {referral.referredId}
                  </p>
                </div>
                {referral.type === 'shop' ? (
                  <div className="text-right text-sm text-slate-300">
                    <p>Setup: {referral.shopSetupComplete ? 'complete' : 'incomplete'}</p>
                    <p>Published shop media: {referral.publishedMediaCount || 0}/3</p>
                    {referral.qualifyingMediaIds?.length ? (
                      <p className="mt-1 break-all text-xs text-slate-400">
                        Qualifying media IDs: {referral.qualifyingMediaIds.join(', ')}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <p className="text-sm text-slate-300">Eligible on successful customer signup</p>
                )}
              </div>

              <div className="mt-5 grid gap-3 lg:grid-cols-2">
                {Object.entries(referral.rewardObligations || {}).map(([rewardKey, obligation]) => {
                  const key = `${referral.id}:${rewardKey}`;
                  const input = fulfillmentInputs[key] || {};
                  return (
                    <div key={rewardKey} className="rounded-lg border border-slate-700 bg-slate-950/60 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-medium">{rewardLabels[rewardKey] || rewardKey}</h3>
                        <span className="text-xs uppercase tracking-wide text-slate-300">{obligation.status}</span>
                      </div>
                      <p className="mt-1 break-all text-xs text-slate-400">Recipient: {obligation.recipientId}</p>
                      {obligation.status === 'eligible' ? (
                        <div className="mt-3 space-y-2">
                          <input
                            aria-label={`${rewardKey} fulfillment channel`}
                            className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
                            placeholder="External channel (required)"
                            value={input.channel || ''}
                            onChange={(event) => updateInput(key, 'channel', event.target.value)}
                          />
                          <textarea
                            aria-label={`${rewardKey} fulfillment note`}
                            className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
                            placeholder="Optional audit note"
                            maxLength={500}
                            rows={2}
                            value={input.note || ''}
                            onChange={(event) => updateInput(key, 'note', event.target.value)}
                          />
                          <button
                            type="button"
                            disabled={busyReward === key}
                            onClick={() => fulfillReward(referral, rewardKey)}
                            className="rounded-md bg-pink-600 px-4 py-2 text-sm font-semibold hover:bg-pink-500 disabled:opacity-50"
                          >
                            {busyReward === key ? 'Saving…' : 'Mark fulfilled'}
                          </button>
                        </div>
                      ) : obligation.status === 'fulfilled' ? (
                        <p className="mt-3 text-xs text-emerald-300">
                          Fulfilled via {obligation.fulfillmentChannel} on {obligation.fulfilledAt?.slice?.(0, 10) || 'recorded'}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ReferralDashboard;
