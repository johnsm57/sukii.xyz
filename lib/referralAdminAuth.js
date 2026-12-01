import { NextResponse } from 'next/server';
import { ADMIN_EMAILS } from '@/features/authentication/adminAccess';
import { adminAuth } from '@/lib/firebaseAdmin';

export const withReferralAdmin = (handler) => async (request) => {
  const authorization = request.headers.get('Authorization') || '';
  if (!authorization.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401 });
  }
  if (!adminAuth) {
    return NextResponse.json({ error: 'Admin authentication is unavailable.' }, { status: 503 });
  }

  let claims;
  try {
    claims = await adminAuth.verifyIdToken(authorization.slice(7), true);
  } catch (error) {
    console.error('[Referral admin] Authentication failed:', error);
    return NextResponse.json({ error: 'Invalid or expired admin session.' }, { status: 401 });
  }

  const email = claims.email?.toLowerCase();
  if (!email || !ADMIN_EMAILS.includes(email)) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }
  return handler(request, { uid: claims.uid, email });
};
