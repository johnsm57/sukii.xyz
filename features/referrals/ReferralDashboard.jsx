"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/features/authentication/hooks/useAuth';

// Read-only review of Luci referrals (Referral Program V2, phase 1).
// See app/api/admin/referrals/route.js for the data model.

const STATUS_STYLES = {
  attributed: 'bg-sky-900 text-sky-200',
  credited: 'bg-emerald-900 text-emerald-200',
  voided: 'bg-slate-700 text-slate-300',
};

const STATUS_HELP = {
  attributed: 'Signed up with the code, no shop yet',
  credited: 'Registered a shop, point earned',
  voided: 'No point will be given',
};

const FLAG_LABELS = {
  fast_shop_setup: 'Shop set up within 10 minutes of sign-up',
  duplicate_shop: 'Another shop with the same name nearby',
  many_referrals_24h: 'Referrer earned 5+ points in 24 hours',
  email_not_verified: 'Email not verified',
};

const formatDate = (iso) => {
  if (!iso) return '—';
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
};

const Stat = ({ label, value, tone = 'text-white' }) => (
  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
    <p className="text-sm text-slate-400">{label}</p>
    <p className={`mt-1 text-2xl font-bold ${tone}`}>{value}</p>
  </div>
);

const ReferralDashboard = () => {
  const { user, isAdmin } = useAuth();
  const [referrals, setReferrals] = useState([]);
  const [limit, setLimit] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [flaggedOnly, setFlaggedOnly] = useState(false);

  const loadReferrals = useCallback(async () => {
    if (!user || !isAdmin) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      setError('');
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/referrals', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to load referrals.');
      setReferrals(data.referrals || []);
      setLimit(data.limit || 0);
    } catch (loadError) {
      setError(loadError.message || 'Unable to load referrals.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, user]);

  useEffect(() => {
    loadReferrals();
  }, [loadReferrals]);

  const totals = useMemo(() => ({
    signups: referrals.length,
    credited: referrals.filter((r) => r.status === 'credited').length,
    voided: referrals.filter((r) => r.status === 'voided').length,
    flagged: referrals.filter((r) => r.point?.flagged).length,
  }), [referrals]);

  const visibleReferrals = useMemo(() => {
    const query = search.trim().toLowerCase();
    return referrals.filter((referral) => {
      if (statusFilter !== 'all' && referral.status !== statusFilter) return false;
      if (flaggedOnly && !referral.point?.flagged) return false;
      return !query || [
        referral.id,
        referral.inviterId,
        referral.referredId,
        referral.code,
        referral.point?.shopName,
      ].some((value) => String(value || '').toLowerCase().includes(query));
    });
  }, [referrals, search, statusFilter, flaggedOnly]);

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        <p>Admin access is required to view referrals.</p>
        <Link className="mt-4 inline-block text-pink-300 underline" href="/admin-panel-7eX23W">
          Return to admin panel
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <div>
            <h1 className="text-3xl font-bold">Luci Referrals</h1>
            <p className="mt-1 text-slate-300">
              Sign-ups with a referral code and the points earned when they register a shop. Flagged points need a manual look.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={loadReferrals}
              disabled={loading}
              className="rounded-lg border border-slate-600 px-4 py-2 hover:bg-slate-800 disabled:opacity-50"
            >
              {loading ? 'Loading…' : 'Refresh'}
            </button>
            <Link className="rounded-lg border border-slate-600 px-4 py-2 hover:bg-slate-800" href="/admin-panel-7eX23W">
              Event dashboard
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {error ? (
          <div role="alert" className="mb-5 rounded-lg border border-red-500/40 bg-red-950/40 p-4 text-red-200">
            {error}
          </div>
        ) : null}

        <section className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Sign-ups with a code" value={totals.signups} />
          <Stat label="Shops credited" value={totals.credited} tone="text-emerald-300" />
          <Stat label="Flagged points" value={totals.flagged} tone="text-amber-300" />
          <Stat label="Voided" value={totals.voided} tone="text-slate-300" />
        </section>
        {limit && referrals.length >= limit ? (
          <p className="mb-4 text-sm text-slate-400">Showing the newest {limit} referrals.</p>
        ) : null}

        <section className="mb-6 grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input
            aria-label="Search referrals"
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3"
            placeholder="Search code, account ID or shop name"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            aria-label="Filter by status"
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="attributed">Signed up (no shop yet)</option>
            <option value="credited">Shop registered</option>
            <option value="voided">Voided</option>
          </select>
          <label className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3">
            <input
              type="checkbox"
              checked={flaggedOnly}
              onChange={(event) => setFlaggedOnly(event.target.checked)}
            />
            Flagged only
          </label>
        </section>

        {loading && referrals.length === 0 ? <p className="py-12 text-center text-slate-300">Loading referrals…</p> : null}
        {!loading && visibleReferrals.length === 0 ? (
          <p className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-300">
            No referrals match these filters.
          </p>
        ) : null}

        <div className="space-y-4">
          {visibleReferrals.map((referral) => {
            const { point } = referral;
            const reasons = point?.signals?.reasons || [];
            return (
              <article
                key={referral.id}
                className={`rounded-xl border bg-slate-900 p-5 ${point?.flagged ? 'border-amber-600/60' : 'border-slate-800'}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold">
                        {point?.shopName || 'No shop yet'}
                      </h2>
                      <span
                        title={STATUS_HELP[referral.status]}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[referral.status] || 'bg-slate-700 text-slate-200'}`}
                      >
                        {referral.status}
                      </span>
                      {point?.flagged ? (
                        <span className="rounded-full bg-amber-900 px-3 py-1 text-xs font-semibold text-amber-200">
                          flagged
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-slate-300">Code: <code>{referral.code}</code></p>
                    <p className="mt-1 break-all text-sm text-slate-400">
                      Referrer: {referral.inviterId} · New user: {referral.referredId}
                    </p>
                    {referral.voidReason ? (
                      <p className="mt-1 text-sm text-slate-400">Voided: {referral.voidReason.replace(/_/g, ' ')}</p>
                    ) : null}
                  </div>
                  <dl className="grid grid-cols-[auto_auto] gap-x-3 gap-y-1 text-right text-sm text-slate-300">
                    <dt className="text-slate-500">Signed up</dt>
                    <dd>{formatDate(referral.createdAt)}</dd>
                    <dt className="text-slate-500">Shop registered</dt>
                    <dd>{formatDate(point?.earnedAt)}</dd>
                    {point ? (
                      <>
                        <dt className="text-slate-500">Counts for</dt>
                        <dd>{point.monthKey} · point {point.status}</dd>
                      </>
                    ) : null}
                  </dl>
                </div>

                {reasons.length ? (
                  <ul className="mt-4 space-y-1 rounded-lg border border-amber-700/40 bg-amber-950/30 p-3 text-sm text-amber-100">
                    {reasons.map((reason) => (
                      <li key={reason}>
                        ⚠ {FLAG_LABELS[reason] || reason}
                        {reason === 'fast_shop_setup' && point.signals.minutesSignupToShop != null
                          ? ` (${point.signals.minutesSignupToShop} min)`
                          : ''}
                        {reason === 'duplicate_shop' ? ` (${point.signals.duplicateShops})` : ''}
                        {reason === 'many_referrals_24h' ? ` (${point.signals.inviterPointsLast24h})` : ''}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default ReferralDashboard;
