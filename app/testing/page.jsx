"use client";
import Link from "next/link";

export default function BackendTestingHub() {
  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "20px", fontFamily: "Arial" }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1>🧪 Backend Testing Hub</h1>
        <p style={{ color: "#666", fontSize: "18px" }}>
          Test all the backend APIs in action
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {/* Signup Demo */}
        <Link href="/testing/demo-signup">
          <div
            style={{
              padding: "25px",
              backgroundColor: "#e3f2fd",
              border: "2px solid #2196f3",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(33, 150, 243, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h2 style={{ color: "#1976d2", margin: "0 0 10px 0" }}>📝 Signup Demo</h2>
            <p style={{ color: "#666", margin: "10px 0", fontSize: "14px" }}>
              Test user registration with the signup API endpoint
            </p>
            <div style={{ marginTop: "15px", color: "#1976d2", fontWeight: "bold" }}>
              POST /api/auth/signup →
            </div>
          </div>
        </Link>

        {/* Events Listing Demo */}
        <Link href="/testing/demo-events">
          <div
            style={{
              padding: "25px",
              backgroundColor: "#f3e5f5",
              border: "2px solid #9c27b0",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(156, 39, 176, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h2 style={{ color: "#6a1b9a", margin: "0 0 10px 0" }}>📅 Events Listing</h2>
            <p style={{ color: "#666", margin: "10px 0", fontSize: "14px" }}>
              View all events and check event details from the database
            </p>
            <div style={{ marginTop: "15px", color: "#6a1b9a", fontWeight: "bold" }}>
              GET /api/events →
            </div>
          </div>
        </Link>

        {/* Create Event Demo */}
        <Link href="/testing/demo-create-event">
          <div
            style={{
              padding: "25px",
              backgroundColor: "#e8f5e9",
              border: "2px solid #4caf50",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(76, 175, 80, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h2 style={{ color: "#2e7d32", margin: "0 0 10px 0" }}>🎬 Create Event</h2>
            <p style={{ color: "#666", margin: "10px 0", fontSize: "14px" }}>
              Create a new event using the authenticated API endpoint
            </p>
            <div style={{ marginTop: "15px", color: "#2e7d32", fontWeight: "bold" }}>
              POST /api/events →
            </div>
          </div>
        </Link>
      </div>

      {/* API Info Box */}
      <div
        style={{
          backgroundColor: "#fff3cd",
          border: "2px solid #ffc107",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "30px",
        }}
      >
        <h3 style={{ color: "#856404", margin: "0 0 15px 0" }}>
          ℹ️ What's Available
        </h3>
        <ul style={{ color: "#856404", margin: "0", paddingLeft: "20px" }}>
          <li>✅ <strong>Authentication:</strong> Signup, Login, Logout, Profile Management</li>
          <li>✅ <strong>Events:</strong> List, Create, Read, Update, Delete</li>
          <li>✅ <strong>Signups:</strong> Event signup management</li>
          <li>✅ <strong>Storage:</strong> Image upload to Firebase</li>
          <li>✅ <strong>Database:</strong> Firestore integration</li>
          <li>✅ <strong>Validation:</strong> Input validation on all endpoints</li>
          <li>✅ <strong>Security:</strong> JWT token verification</li>
        </ul>
      </div>

      {/* Getting Started */}
      <div
        style={{
          backgroundColor: "#f3e5f5",
          border: "2px solid #9c27b0",
          borderRadius: "8px",
          padding: "20px",
        }}
      >
        <h3 style={{ color: "#4a148c", margin: "0 0 15px 0" }}>🚀 Getting Started</h3>
        <ol style={{ color: "#4a148c", margin: "0", paddingLeft: "20px" }}>
          <li>Click on "Signup Demo" to register a new user</li>
          <li>Click on "Events Listing" to see all available events</li>
          <li>Click on "Create Event" to create a new event (needs auth token)</li>
          <li>Check the browser console for API requests and responses</li>
          <li>Read the documentation files for more details</li>
        </ol>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: "40px",
          paddingTop: "20px",
          borderTop: "2px solid #ddd",
          textAlign: "center",
          color: "#666",
        }}
      >
        <p>
          Backend Status: <span style={{ color: "#4caf50", fontWeight: "bold" }}>✅ Ready</span>
        </p>
        <p style={{ fontSize: "12px", marginTop: "10px" }}>
          This testing hub demonstrates the working backend APIs with Firebase integration
        </p>
      </div>
    </div>
  );
}
