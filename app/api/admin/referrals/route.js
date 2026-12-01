import { NextResponse } from 'next/server';
import { withReferralAdmin } from '@/lib/referralAdminAuth';
import { getLuciReferralDb } from '@/lib/luciReferralAdmin';

export const dynamic = 'force-dynamic';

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
    const snapshot = await db.collection('referralAttributions')
      .orderBy('createdAt', 'desc')
      .limit(300)
      .get();
    return NextResponse.json({
      referrals: snapshot.docs.map((document) => ({
        id: document.id,
        ...serialize(document.data()),
      })),
    });
  } catch (error) {
    console.error('[Referral admin] Failed to load referrals:', error);
    return NextResponse.json(
      { error: error.status === 503 ? error.message : 'Unable to load referrals.' },
      { status: error.status || 500 },
    );
  }
};

const patchHandler = async (request, adminUser) => {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'A JSON request body is required.' }, { status: 400 });
  }

  const { attributionId, rewardKey, channel, note = '' } = body || {};
  if (
    typeof attributionId !== 'string' ||
    !/^(customer|shop)_[A-Za-z0-9:._-]+$/.test(attributionId) ||
    !['inviter', 'referredShop'].includes(rewardKey) ||
    (rewardKey === 'referredShop' && !attributionId.startsWith('shop_')) ||
    typeof channel !== 'string' ||
    !channel.trim() ||
    channel.trim().length > 100 ||
    typeof note !== 'string' ||
    note.length > 500
  ) {
    return NextResponse.json({ error: 'Invalid fulfillment details.' }, { status: 400 });
  }

  try {
    const db = getLuciReferralDb();
    const referralRef = db.collection('referralAttributions').doc(attributionId);
    const auditRef = referralRef.collection('audit').doc();
    const fulfilledAt = new Date();

    await db.runTransaction(async (transaction) => {
      const referralSnapshot = await transaction.get(referralRef);
      if (!referralSnapshot.exists) {
        throw Object.assign(new Error('Referral not found.'), { status: 404 });
      }

      const referral = referralSnapshot.data();
      const obligation = referral.rewardObligations?.[rewardKey];
      if (!obligation || obligation.status !== 'eligible') {
        throw Object.assign(new Error('This reward is not eligible for fulfillment.'), { status: 409 });
      }

      transaction.update(referralRef, {
        [`rewardObligations.${rewardKey}.status`]: 'fulfilled',
        [`rewardObligations.${rewardKey}.fulfilledAt`]: fulfilledAt,
        [`rewardObligations.${rewardKey}.fulfilledBy`]: adminUser,
        [`rewardObligations.${rewardKey}.fulfillmentChannel`]: channel.trim(),
        [`rewardObligations.${rewardKey}.adminNote`]: note.trim(),
        updatedAt: fulfilledAt,
      });
      transaction.create(auditRef, {
        action: 'reward_fulfilled',
        rewardKey,
        performedBy: adminUser,
        fulfillmentChannel: channel.trim(),
        note: note.trim(),
        createdAt: fulfilledAt,
      });
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Referral admin] Fulfillment update failed:', error);
    return NextResponse.json(
      { error: error.status ? error.message : 'Unable to update fulfillment status.' },
      { status: error.status || 500 },
    );
  }
};

export const GET = withReferralAdmin(getHandler);
export const PATCH = withReferralAdmin(patchHandler);
