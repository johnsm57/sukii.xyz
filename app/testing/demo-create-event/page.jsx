"use client";
import { useState } from "react";
import apiClient from "@/lib/apiClient";
import validators from "@/lib/validators";

export default function CreateEventDemo() {
  const [formData, setFormData] = useState({
    title: "Tech Workshop Demo",
    description: "Learn React, Node.js, and Firebase in this comprehensive workshop",
    date: "2024-03-20",
    time: "14:00",
    imgUrl: "https://via.placeholder.com/600x300?text=Tech+Workshop",
    eventMedium: "virtual",
    totalSlots: "50",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [token, setToken] = useState("");

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      if (!token) {
        setError("❌ Error: Please provide an ID token (from Firebase Auth)");
        setLoading(false);
        return;
      }

      // Prepare data
      const eventData = {
        title: formData.title,
        description: formData.description,
        date: formData.date,
        time: formData.time,
        imgUrl: formData.imgUrl,
        eventMedium: formData.eventMedium,
        totalSlots: parseInt(formData.totalSlots),
      };

      // Validate
      const validation = validators.validateEventCreation(eventData);
      if (!validation.isValid) {
        setError("Validation Error: " + JSON.stringify(validation.errors));
        setLoading(false);
        return;
      }

      console.log("Creating event with:", eventData);
      console.log("Using token:", token.substring(0, 20) + "...");

      const response = await apiClient.events.create(token, eventData);

      setResult({
        success: true,
        message: "✅ Event Created Successfully!",
        data: response,
      });

      // Reset form
      setFormData({
        title: "Tech Workshop Demo",
        description: "Learn React, Node.js, and Firebase in this comprehensive workshop",
        date: "2024-03-20",
        time: "14:00",
        imgUrl: "https://via.placeholder.com/600x300?text=Tech+Workshop",
        eventMedium: "virtual",
        totalSlots: "50",
      });
    } catch (err) {
      setError("❌ Error: " + err.message);
      console.error("Create event error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px", fontFamily: "Arial" }}>
      <h1>🎬 Backend Create Event Demo</h1>
      <p style={{ color: "#666" }}>Test the event creation API endpoint</p>

      <div style={{ backgroundColor: "#fff3cd", padding: "15px", borderRadius: "4px", marginBottom: "20px", border: "1px solid #ffc107" }}>
        <strong>⚠️ Important:</strong> You need a valid Firebase ID token to create events. 
        <br />
        <small>For testing, you can get a token by signing up first on the <a href="/testing/demo-signup" style={{ color: "#007bff" }}>signup demo</a> page</small>
      </div>

      <form onSubmit={handleCreateEvent} style={{ backgroundColor: "#f5f5f5", padding: "20px", borderRadius: "8px" }}>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Auth Token (ID Token):</label>
          <textarea
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Paste your Firebase ID token here..."
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "4px",
              border: "1px solid #ddd",
              fontFamily: "monospace",
              fontSize: "12px",
              height: "80px",
              resize: "vertical",
            }}
            disabled={loading}
          />
        </div>

        <hr style={{ margin: "20px 0", borderColor: "#ddd" }} />

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Event Title:</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Description:</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd", height: "100px", resize: "vertical" }}
            disabled={loading}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
          <div>
            <label style={{ fontWeight: "bold" }}>Date:</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
              disabled={loading}
            />
          </div>
          <div>
            <label style={{ fontWeight: "bold" }}>Time:</label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
              disabled={loading}
            />
          </div>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Image URL:</label>
          <input
            type="url"
            value={formData.imgUrl}
            onChange={(e) => setFormData({ ...formData, imgUrl: e.target.value })}
            placeholder="https://example.com/image.jpg"
            style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
            disabled={loading}
          />
          {formData.imgUrl && (
            <img
              src={formData.imgUrl}
              alt="Preview"
              style={{ maxWidth: "100%", maxHeight: "150px", marginTop: "10px", borderRadius: "4px" }}
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
          <div>
            <label style={{ fontWeight: "bold" }}>Event Type:</label>
            <select
              value={formData.eventMedium}
              onChange={(e) => setFormData({ ...formData, eventMedium: e.target.value })}
              style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
              disabled={loading}
            >
              <option value="virtual">Virtual</option>
              <option value="physical">Physical</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: "bold" }}>Total Slots:</label>
            <input
              type="number"
              value={formData.totalSlots}
              onChange={(e) => setFormData({ ...formData, totalSlots: e.target.value })}
              min="1"
              style={{ width: "100%", padding: "10px", marginTop: "5px", borderRadius: "4px", border: "1px solid #ddd" }}
              disabled={loading}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !token}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading || !token ? "#ccc" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: loading || !token ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          {loading ? "⏳ Creating Event..." : "🚀 Create Event"}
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
          <p style={{ marginTop: "10px", color: "#666", fontSize: "12px" }}>
            ✅ New Event ID: <code style={{ backgroundColor: "#f5f5f5", padding: "2px 6px", borderRadius: "3px" }}>{result.data.eventId}</code>
          </p>
        </div>
      )}

      <div style={{ marginTop: "30px", padding: "15px", backgroundColor: "#fff3cd", borderRadius: "4px", border: "1px solid #ffc107" }}>
        <strong>📝 API Call Made:</strong>
        <pre style={{ fontSize: "12px", overflow: "auto" }}>
          {`POST /api/events\n\nHeaders:\nAuthorization: Bearer <idToken>\n\nBody: ${JSON.stringify(
            {
              title: formData.title,
              description: formData.description,
              date: formData.date,
              time: formData.time,
              imgUrl: formData.imgUrl,
              eventMedium: formData.eventMedium,
              totalSlots: parseInt(formData.totalSlots),
            },
            null,
            2
          )}`}
        </pre>
      </div>
    </div>
  );
}
