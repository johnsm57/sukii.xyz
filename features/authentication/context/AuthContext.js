"use client";
import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  GoogleAuthProvider,
  getAuth,
  isSignInWithEmailLink,
  signInWithEmailLink,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import apiClient from "@/lib/apiClient";

const AuthContext = createContext({});

const adminEmails = ["johnsonivsamuel@gmail.com", "gurwinx766@gmail.com"];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user && user.email) {
        const adminStatus = adminEmails.includes(user.email.toLowerCase());
        setIsAdmin(adminStatus);
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return unsubscribe; // Cleanup on unmount
  }, []);
  // Helper function to check admin email
  const checkIsAdmin = (email) => {
    return adminEmails.includes(email.toLowerCase());
  };
  // Email verification configuration
  const actionCodeSettings = {
    url: "https://www.sukii.xyz/email-verified", // Change this to a verification page
    handleCodeInApp: true,
  };

  // Email verification function
  const sendVerificationEmail = async (user) => {
    try {
      await sendEmailVerification(user, actionCodeSettings);
      console.log("Verification email sent!");
      return {
        success: true,
        message: "Please check your email and click the verification link!",
      };
    } catch (error) {
      console.error("Error sending verification email:", error);
      return {
        success: false,
        message: "Error sending verification email. Please try again.",
      };
    }
  };

  // Handle email verification link (call this on your verification page)
  const handleEmailVerification = async () => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email = localStorage.getItem("emailForSignIn");

      if (!email) {
        email = window.prompt("Please provide your email for confirmation");
      }

      if (!email) {
        return {
          success: false,
          message: "Email address required for verification.",
        };
      }

      try {
        const result = await signInWithEmailLink(
          auth,
          email,
          window.location.href
        );
        localStorage.removeItem("emailForSignIn");

        return {
          success: true,
          message: "Email verified successfully!",
          user: result.user,
        };
      } catch (error) {
        console.error("Error verifying email:", error);
        return {
          success: false,
          message: `Error verifying email: ${error.message}`,
        };
      }
    }

    return { success: false, message: "Invalid verification link." };
  };

  // Sign up with email and password
  const signupWithEmail = async (email, password, displayName) => {
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Call backend to create user profile in Firestore
      try {
        await apiClient.auth.signup(email, password, displayName);
      } catch (backendError) {
        console.error("Backend signup error:", backendError);
      }

      // Send email verification
      const verificationResult = await sendVerificationEmail(result.user);

      // Save email for verification process
      localStorage.setItem("emailForSignIn", email);

      console.log("Email verification sent:", verificationResult);

      return {
        ...result,
        verificationSent: verificationResult.success,
        verificationMessage: verificationResult.message,
      };
    } catch (error) {
      console.error("Email signup error:", error);
      throw error;
    }
  };

  // Sign in with email and password
  const loginWithEmail = async (email, password) => {
    try {
      // Check if email is admin BEFORE authentication
      const isAdminEmail = checkIsAdmin(email);

      if (!isAdminEmail) {
        throw new Error("Access denied: Admin privileges required");
      }

      const result = await signInWithEmailAndPassword(auth, email, password);

      // Double check after successful authentication
      if (!checkIsAdmin(result.user.email)) {
        await signOut(auth); // Sign out if somehow not admin
        throw new Error("Access denied: Admin privileges required");
      }

      // Call backend to create session
      try {
        const idToken = await result.user.getIdToken();
        await apiClient.auth.login(idToken);
      } catch (backendError) {
        console.error("Backend login error:", backendError);
      }

      return result;
    } catch (error) {
      console.error("Email login error:", error);
      throw error;
    }
  };

  // Sign in with Google
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      return result;
    } catch (error) {
      console.error("Google sign-in error:", error);
      throw error;
    }
  };

  // Sign out
  const logout = async () => {
    try {
      // Call backend logout
      try {
        await apiClient.auth.logout();
      } catch (backendError) {
        console.error("Backend logout error:", backendError);
      }
      
      await signOut(auth);
    } catch (error) {
      console.error("Sign out error:", error);
      throw error;
    }
  };

  // Reset password
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true, message: "Password reset email sent!" };
    } catch (error) {
      console.error("Password reset error:", error);
      throw error;
    }
  };

  // Resend email verification
  const resendEmailVerification = async () => {
    try {
      if (auth.currentUser && !auth.currentUser.emailVerified) {
        const result = await sendVerificationEmail(auth.currentUser);
        return result;
      } else if (auth.currentUser?.emailVerified) {
        return { success: false, message: "Email is already verified!" };
      } else {
        return { success: false, message: "No user is currently signed in." };
      }
    } catch (error) {
      console.error("Email verification error:", error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    checkIsAdmin,
    isAdmin,
    signupWithEmail,
    loginWithEmail,
    resetPassword,
    resendEmailVerification,
    loginWithGoogle,
    logout,
    handleEmailVerification, // Add this for handling verification links
    isAuthenticated: !!user,
    isEmailVerified: user?.emailVerified || false, // Add verification status
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};
