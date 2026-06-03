import { adminAuth } from "./firebaseAdmin";

export const verifyIdToken = async (idToken) => {
  try {
    const decodedToken = await adminAuth.verifyIdToken(idToken);
    return { success: true, userId: decodedToken.uid, claims: decodedToken };
  } catch (error) {
    console.error("Error verifying ID token:", error);
    return { success: false, error: error.message };
  }
};

export const verifySessionCookie = async (sessionCookie) => {
  try {
    const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true);
    return { success: true, userId: decodedClaims.uid, claims: decodedClaims };
  } catch (error) {
    console.error("Error verifying session cookie:", error);
    return { success: false, error: error.message };
  }
};

export const createSessionCookie = async (idToken, expiresIn = 60 * 60 * 24 * 5) => {
  try {
    const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });
    return { success: true, sessionCookie };
  } catch (error) {
    console.error("Error creating session cookie:", error);
    return { success: false, error: error.message };
  }
};

export const createCustomToken = async (userId, customClaims = {}) => {
  try {
    const customToken = await adminAuth.createCustomToken(userId, customClaims);
    return { success: true, customToken };
  } catch (error) {
    console.error("Error creating custom token:", error);
    return { success: false, error: error.message };
  }
};

export const getUserByEmail = async (email) => {
  try {
    const userRecord = await adminAuth.getUserByEmail(email);
    return { success: true, user: userRecord };
  } catch (error) {
    console.error("Error fetching user by email:", error);
    return { success: false, error: error.message };
  }
};

export const getUserById = async (uid) => {
  try {
    const userRecord = await adminAuth.getUser(uid);
    return { success: true, user: userRecord };
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    return { success: false, error: error.message };
  }
};

export const deleteUser = async (uid) => {
  try {
    await adminAuth.deleteUser(uid);
    return { success: true };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { success: false, error: error.message };
  }
};
