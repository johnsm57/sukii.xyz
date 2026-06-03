import admin from "firebase-admin";

// Guarded initialization: only initialize admin SDK when service account env vars exist.
const hasServiceAccount = !!(
  process.env.FIREBASE_PRIVATE_KEY && process.env.FIREBASE_CLIENT_EMAIL
);

let initialized = false;
if (hasServiceAccount) {
  const serviceAccount = {
    type: process.env.FIREBASE_TYPE,
    project_id: process.env.FIREBASE_PROJECT_ID,
    private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    client_email: process.env.FIREBASE_CLIENT_EMAIL,
    client_id: process.env.FIREBASE_CLIENT_ID,
    auth_uri: process.env.FIREBASE_AUTH_URI,
    token_uri: process.env.FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url:
      process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL,
  };

  if (!admin.apps.length) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      });
      initialized = true;
      console.log("Firebase Admin initialized");
    } catch (err) {
      console.error("Failed to initialize Firebase Admin SDK:", err.message);
    }
  } else {
    initialized = true;
  }
} else {
  console.warn(
    "Firebase Admin not initialized — missing service account env vars. Create .env.local or set FIREBASE_PRIVATE_KEY and FIREBASE_CLIENT_EMAIL."
  );
}

export const adminDB = initialized ? admin.firestore() : null;
export const adminAuth = initialized ? admin.auth() : null;
export const adminStorage = initialized ? admin.storage() : null;
export default admin;
