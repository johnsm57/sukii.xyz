import { NextResponse } from 'next/server';
import { withReferralAdmin } from '@/lib/referralAdminAuth';
import { getLuciReferralDb } from '@/lib/luciReferralAdmin';

export const dynamic = 'force-dynamic';

// Referral Program V2, phase 1 data model (written only by Luci's Cloud Functions):
//   referralAttributions/{referredUid}: { code, inviterId, referredId, status, createdAt, creditedAt?, voidReason? }
//     status: 'attributed' (signed up) | 'credited' (registered a shop) | 'voided'
//   referralPoints/{shopUid}: { inviterId, shopId, shopName, status, referredAt, earnedAt,
//     monthKey, yearKey, flagged, signals: { reasons[], minutesSignupToShop, ... } }
// A point shares its ID with the attribution of the user who registered the shop.
// This admin view is read-only: points and statuses are never edited from here.

const LIST_LIMIT = 300;

const serialize = (value) => {
  if (value?.toDate) return value.toDate().toISOString();
  if (Array.isArray(value)) return value.map(serialize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, serialize(child)]),
    );
  }
  return value;
};

const getHandler = async () => {
  try {
    const db = getLuciReferralDb();
    const attributions = await db.collection('referralAttributions')
      .orderBy('createdAt', 'desc')
      .limit(LIST_LIMIT)
      .get();

    const pointRefs = attributions.docs.map((doc) => db.collection('referralPoints').doc(doc.id));
    const points = pointRefs.length ? await db.getAll(...pointRefs) : [];
    const pointById = new Map(
      points.filter((snap) => snap.exists).map((snap) => [snap.id, serialize(snap.data())]),
    );

    const referrals = attributions.docs.map((doc) => ({
      id: doc.id,
      ...serialize(doc.data()),
      point: pointById.get(doc.id) || null,
    }));

    return NextResponse.json({ referrals, limit: LIST_LIMIT });
  } catch (error) {
    console.error('[Referral admin] Failed to load referrals:', error);
    return NextResponse.json(
      { error: error.status === 503 ? error.message : 'Unable to load referrals.' },
      { status: error.status || 500 },
    );
  }
};

export const GET = withReferralAdmin(getHandler);
