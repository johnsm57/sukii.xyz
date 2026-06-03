"use client";
import { useState } from "react";
import apiClient from "@/lib/apiClient";
import validators from "@/lib/validators";

export default function SignupDemo() {
  const [formData, setFormData] = useState({
    email: "demo@example.com",
    password: "Password123!",
    displayName: "Demo User",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Validate input
      const validation = validators.validateSignup(formData);
      if (!validation.isValid) {
        setError("Validation Error: " + JSON.stringify(validation.errors));
        setLoading(false);
        return;
      }

      console.log("Signing up with:", formData);
      const response = await apiClient.auth.signup(
        formData.email,
        formData.password,
        formData.displayName
      );

      setResult({
        success: true,
        message: "✅ User Created Successfully!",
        data: response,
      });
    } catch (err) {
      setError("❌ Error: " + err.message);
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px", fontFamily: "Arial" }}>
      <h1>🎯 Backend Signup Demo</h1>
      <p style={{ color: "#666" }}>Test the signup API endpoint</p>

      <form onSubmit={handleSignup} style={{ backgroundColor: "#f5f5f5", padding: "20px", borderRadius: "8px" }}>
        <div style={{ marginBottom: "15px" }}>
          <label>Email:</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password:</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Display Name:</label>
          <input
            type="text"
            value={formData.displayName}
            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading ? "#ccc" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          {loading ? "⏳ Signing up..." : "✅ Sign Up"}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#ffe6e6", borderRadius: "4px", color: "#d32f2f", border: "1px solid #d32f2f" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#e6ffe6", borderRadius: "4px", color: "#388e3c", border: "1px solid #388e3c" }}>
          <strong>Success!</strong>
          <p>{result.message}</p>
          <pre style={{ backgroundColor: "#f5f5f5", padding: "10px", borderRadius: "4px", overflow: "auto", fontSize: "12px" }}>
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </div>
      )}

      <div style={{ marginTop: "30px", padding: "15px", backgroundColor: "#fff3cd", borderRadius: "4px", border: "1px solid #ffc107" }}>
        <strong>📝 API Call Made:</strong>
        <pre style={{ fontSize: "12px", overflow: "auto" }}>
          {`POST /api/auth/signup\n\nBody: ${JSON.stringify(formData, null, 2)}`}
        </pre>
      </div>
    </div>
  );
}
