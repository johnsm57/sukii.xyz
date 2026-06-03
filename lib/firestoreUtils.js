import { adminDB, adminStorage } from "./firebaseAdmin";
import { doc, setDoc, getDoc, updateDoc, deleteDoc, collection, getDocs, query, where, arrayUnion, arrayRemove } from "firebase/firestore";

/**
 * User Operations
 */
export const createUserProfile = async (userId, userData) => {
  try {
    const userRef = adminDB.collection("users").doc(userId);
    await userRef.set(
      {
        ...userData,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      { merge: true }
    );
    return { success: true, userId };
  } catch (error) {
    console.error("Error creating user profile:", error);
    throw new Error(`Failed to create user profile: ${error.message}`);
  }
};

export const getUserProfile = async (userId) => {
  try {
    const userRef = adminDB.collection("users").doc(userId);
    const doc = await userRef.get();
    if (!doc.exists) {
      throw new Error("User not found");
    }
    return { ...doc.data(), id: doc.id };
  } catch (error) {
    console.error("Error fetching user profile:", error);
    throw new Error(`Failed to fetch user profile: ${error.message}`);
  }
};

export const updateUserProfile = async (userId, updateData) => {
  try {
    const userRef = adminDB.collection("users").doc(userId);
    await userRef.update({
      ...updateData,
      updatedAt: new Date(),
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw new Error(`Failed to update user profile: ${error.message}`);
  }
};

/**
 * Event Operations
 */
export const createEvent = async (eventData) => {
  try {
    const eventRef = adminDB.collection("events").doc();
    await eventRef.set({
      ...eventData,
      attendees: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return { success: true, eventId: eventRef.id };
  } catch (error) {
    console.error("Error creating event:", error);
    throw new Error(`Failed to create event: ${error.message}`);
  }
};

export const getEvent = async (eventId) => {
  try {
    const eventRef = adminDB.collection("events").doc(eventId);
    const doc = await eventRef.get();
    if (!doc.exists) {
      throw new Error("Event not found");
    }
    return { ...doc.data(), id: doc.id };
  } catch (error) {
    console.error("Error fetching event:", error);
    throw new Error(`Failed to fetch event: ${error.message}`);
  }
};

export const getAllEvents = async (limit = 50) => {
  try {
    const eventsRef = adminDB.collection("events");
    const snapshot = await eventsRef.orderBy("createdAt", "desc").limit(limit).get();
    return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
  } catch (error) {
    console.error("Error fetching events:", error);
    throw new Error(`Failed to fetch events: ${error.message}`);
  }
};

export const updateEvent = async (eventId, updateData) => {
  try {
    const eventRef = adminDB.collection("events").doc(eventId);
    await eventRef.update({
      ...updateData,
      updatedAt: new Date(),
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating event:", error);
    throw new Error(`Failed to update event: ${error.message}`);
  }
};

export const deleteEvent = async (eventId) => {
  try {
    const eventRef = adminDB.collection("events").doc(eventId);
    await eventRef.delete();
    return { success: true };
  } catch (error) {
    console.error("Error deleting event:", error);
    throw new Error(`Failed to delete event: ${error.message}`);
  }
};

/**
 * Event Signup Operations
 */
export const signupForEvent = async (eventId, userId, email) => {
  try {
    const eventRef = adminDB.collection("events").doc(eventId);
    const signupRef = adminDB.collection("signups").doc();

    // Check if already signed up
    const existing = await adminDB
      .collection("signups")
      .where("eventId", "==", eventId)
      .where("userId", "==", userId)
      .get();

    if (!existing.empty) {
      throw new Error("User already signed up for this event");
    }

    // Add signup
    await signupRef.set({
      eventId,
      userId,
      email,
      createdAt: new Date(),
    });

    // Update event attendees
    await eventRef.update({
      attendees: arrayUnion(userId),
    });

    return { success: true, signupId: signupRef.id };
  } catch (error) {
    console.error("Error signing up for event:", error);
    throw new Error(`Failed to sign up for event: ${error.message}`);
  }
};

export const getEventSignups = async (eventId) => {
  try {
    const snapshot = await adminDB
      .collection("signups")
      .where("eventId", "==", eventId)
      .get();
    return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
  } catch (error) {
    console.error("Error fetching event signups:", error);
    throw new Error(`Failed to fetch event signups: ${error.message}`);
  }
};

export const cancelEventSignup = async (eventId, userId) => {
  try {
    const snapshot = await adminDB
      .collection("signups")
      .where("eventId", "==", eventId)
      .where("userId", "==", userId)
      .get();

    if (snapshot.empty) {
      throw new Error("Signup not found");
    }

    const signupDoc = snapshot.docs[0];
    await signupDoc.ref.delete();

    // Update event attendees
    const eventRef = adminDB.collection("events").doc(eventId);
    await eventRef.update({
      attendees: arrayRemove(userId),
    });

    return { success: true };
  } catch (error) {
    console.error("Error canceling event signup:", error);
    throw new Error(`Failed to cancel event signup: ${error.message}`);
  }
};

/**
 * File Upload to Firebase Storage
 */
export const uploadFileToStorage = async (file, path) => {
  try {
    const bucket = adminStorage.bucket();
    const fileName = `${path}/${Date.now()}-${file.originalname}`;
    const fileRef = bucket.file(fileName);

    await fileRef.save(file.buffer, {
      metadata: {
        contentType: file.mimetype,
      },
    });

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;
    return { success: true, url: publicUrl, path: fileName };
  } catch (error) {
    console.error("Error uploading file:", error);
    throw new Error(`Failed to upload file: ${error.message}`);
  }
};

export const deleteFileFromStorage = async (filePath) => {
  try {
    const bucket = adminStorage.bucket();
    await bucket.file(filePath).delete();
    return { success: true };
  } catch (error) {
    console.error("Error deleting file:", error);
    throw new Error(`Failed to delete file: ${error.message}`);
  }
};
