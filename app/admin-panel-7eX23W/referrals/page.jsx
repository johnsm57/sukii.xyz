import React from 'react';
import { ProtectedRoute } from '@/features/authentication';
import ReferralDashboard from '@/features/referrals/ReferralDashboard';

export default function ReferralsPage() {
  return (
    <ProtectedRoute>
      <ReferralDashboard />
    </ProtectedRoute>
  );
}
