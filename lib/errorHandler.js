/**
 * Error handling utilities
 */

export class APIError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = "APIError";
    this.status = status;
  }
}

export const handleError = (error, context = "") => {
  console.error(`[${context}]`, error);

  // Firebase specific errors
  if (error.code?.startsWith("auth/")) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "This email is already registered";
      case "auth/invalid-email":
        return "Invalid email address";
      case "auth/weak-password":
        return "Password is too weak (minimum 6 characters)";
      case "auth/user-not-found":
        return "User not found";
      case "auth/wrong-password":
        return "Incorrect password";
      case "auth/user-disabled":
        return "User account has been disabled";
      case "auth/invalid-credential":
        return "Invalid email or password";
      default:
        return error.message || "Authentication failed";
    }
  }

  // Firestore specific errors
  if (error.code?.startsWith("firestore/")) {
    switch (error.code) {
      case "firestore/permission-denied":
        return "You don't have permission to perform this action";
      case "firestore/not-found":
        return "Resource not found";
      case "firestore/unavailable":
        return "Service temporarily unavailable. Please try again later";
      default:
        return error.message || "Database operation failed";
    }
  }

  // API errors
  if (error instanceof APIError) {
    return error.message;
  }

  // Network errors
  if (error.message === "Failed to fetch") {
    return "Network error. Please check your connection and try again";
  }

  return error.message || "An unexpected error occurred";
};

export const createErrorResponse = (message, status = 400) => {
  return {
    success: false,
    error: message,
    status,
  };
};

export const isNetworkError = (error) => {
  return (
    error.message === "Failed to fetch" ||
    error.message === "NetworkError" ||
    !navigator.onLine
  );
};

export const isAuthError = (error) => {
  return error.status === 401 || error.code?.startsWith("auth/");
};

export const isPermissionError = (error) => {
  return error.status === 403 || error.code === "firestore/permission-denied";
};
