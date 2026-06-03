import { NextRequest, NextResponse } from "next/server";
import { adminAuth, adminDB } from "@/lib/firebaseAdmin";
import { createSessionCookie } from "@/lib/firebaseAuth";

export async function POST(request) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json(
        { error: "ID token is required" },
        { status: 400 }
      );
    }

    // Verify the ID token
    const decodedToken = await adminAuth.verifyIdToken(idToken);
    const userId = decodedToken.uid;

    // Create session cookie
    const expiresIn = 60 * 60 * 24 * 5; // 5 days
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn,
    });

    // Get user profile
    const userDoc = await adminDB.collection("users").doc(userId).get();
    const userData = userDoc.data();

    // Set secure cookie
    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful",
        userId,
        user: userData,
      },
      { status: 200 }
    );

    // Set secure HTTP-only cookie
    response.cookies.set("session", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      maxAge: expiresIn,
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);

    let message = "Authentication failed";
    if (error.code === "auth/argument-error") {
      message = "Invalid token";
    }

    return NextResponse.json(
      { error: message },
      { status: 401 }
    );
  }
}
