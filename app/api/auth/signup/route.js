import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebaseAdmin";
import { createUserProfile } from "@/lib/firestoreUtils";

export async function POST(request) {
  try {
    const { email, password, displayName } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // Create user in Firebase Auth
    const userRecord = await adminAuth.createUser({
      email,
      password,
      displayName: displayName || email.split("@")[0],
    });

    // Create user profile in Firestore
    await createUserProfile(userRecord.uid, {
      email,
      displayName: displayName || email.split("@")[0],
      photoURL: null,
      role: "user",
    });

    return NextResponse.json(
      {
        success: true,
        message: "User created successfully",
        userId: userRecord.uid,
        user: {
          uid: userRecord.uid,
          email: userRecord.email,
          displayName: userRecord.displayName,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);

    // Handle specific Firebase errors
    let message = error.message;
    if (error.code === "auth/email-already-exists") {
      message = "Email already in use";
    } else if (error.code === "auth/invalid-email") {
      message = "Invalid email format";
    }

    return NextResponse.json(
      { error: message },
      { status: 400 }
    );
  }
}
