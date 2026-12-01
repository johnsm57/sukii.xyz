import admin from 'firebase-admin';

const LUCI_PROJECT_ID = 'luci-app-443ca';
const APP_NAME = 'luci-referral-admin';

export const getLuciReferralDb = () => {
  const existing = admin.apps.find((app) => app.name === APP_NAME);
  if (existing) return existing.firestore();

  const serializedServiceAccount = process.env.LUCI_FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!serializedServiceAccount) {
    throw Object.assign(
      new Error('Luci Firebase Admin credentials are not configured.'),
      { status: 503 },
    );
  }

  let serviceAccount;
  try {
    serviceAccount = JSON.parse(serializedServiceAccount);
  } catch {
    throw Object.assign(
      new Error('Luci Firebase Admin credentials are invalid JSON.'),
      { status: 503 },
    );
  }

  serviceAccount.private_key = serviceAccount.private_key?.replace(/\\n/g, '\n');
  if (serviceAccount.project_id !== LUCI_PROJECT_ID) {
    throw Object.assign(
      new Error('Luci Firebase Admin credentials target the wrong project.'),
      { status: 503 },
    );
  }

  const app = admin.initializeApp(
    { credential: admin.credential.cert(serviceAccount) },
    APP_NAME,
  );
  return app.firestore();
};
