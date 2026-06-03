import { NextResponse } from "next/server";
import { verifyIdToken, verifySessionCookie } from "./firebaseAuth";

/**
 * Protected Route Handler
 * Verifies Firebase authentication before allowing access
 */
export const withAuth = (handler) => {
  return async (request) => {
    try {
      const authHeader = request.headers.get("Authorization");
      if (!authHeader) {
        return NextResponse.json(
          { error: "Missing authorization header" },
          { status: 401 }
        );
      }

      const token = authHeader.replace("Bearer ", "");
      if (!token) {
        return NextResponse.json(
          { error: "Missing token" },
          { status: 401 }
        );
      }

      // Try to verify as ID token first, then as session cookie
      let verification = await verifyIdToken(token);
      
      if (!verification.success) {
        verification = await verifySessionCookie(token);
      }

      if (!verification.success) {
        return NextResponse.json(
          { error: "Invalid or expired token" },
          { status: 401 }
        );
      }

      // Attach user info to request
      request.userId = verification.userId;
      request.claims = verification.claims;

      return handler(request);
    } catch (error) {
      console.error("Authentication error:", error);
      return NextResponse.json(
        { error: "Authentication failed" },
        { status: 401 }
      );
    }
  };
};

/**
 * Admin Route Handler
 * Verifies Firebase authentication and checks for admin role
 */
export const withAdminAuth = (handler) => {
  return async (request) => {
    try {
      const authHeader = request.headers.get("Authorization");
      if (!authHeader) {
        return NextResponse.json(
          { error: "Missing authorization header" },
          { status: 401 }
        );
      }

      const token = authHeader.replace("Bearer ", "");
      if (!token) {
        return NextResponse.json(
          { error: "Missing token" },
          { status: 401 }
        );
      }

      let verification = await verifyIdToken(token);
      
      if (!verification.success) {
        verification = await verifySessionCookie(token);
      }

      if (!verification.success) {
        return NextResponse.json(
          { error: "Invalid or expired token" },
          { status: 401 }
        );
      }

      // Check for admin role
      if (!verification.claims.admin) {
        return NextResponse.json(
          { error: "Admin access required" },
          { status: 403 }
        );
      }

      request.userId = verification.userId;
      request.claims = verification.claims;

      return handler(request);
    } catch (error) {
      console.error("Admin authentication error:", error);
      return NextResponse.json(
        { error: "Admin authentication failed" },
        { status: 401 }
      );
    }
  };
};

/**
 * Error Handler Wrapper
 */
export const apiHandler = (handler) => {
  return async (request) => {
    try {
      return await handler(request);
    } catch (error) {
      console.error("API Error:", error);
      return NextResponse.json(
        {
          error: error.message || "Internal server error",
        },
        { status: error.status || 500 }
      );
    }
  };
};
