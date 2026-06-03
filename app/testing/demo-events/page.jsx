"use client";
import { useState, useEffect } from "react";
import apiClient from "@/lib/apiClient";

export default function EventsDemo() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("Fetching events...");
      const data = await apiClient.events.getAll(50);
      setEvents(data.events || []);
    } catch (err) {
      setError("❌ Error: " + err.message);
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "20px", fontFamily: "Arial" }}>
      <h1>📅 Backend Events Demo</h1>
      <p style={{ color: "#666" }}>Test the events API endpoints</p>

      <button
        onClick={fetchEvents}
        disabled={loading}
        style={{
          padding: "10px 20px",
          backgroundColor: loading ? "#ccc" : "#28a745",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          fontSize: "16px",
          marginBottom: "20px",
        }}
      >
        {loading ? "⏳ Loading..." : "🔄 Refresh Events"}
      </button>

      {error && (
        <div style={{ padding: "15px", backgroundColor: "#ffe6e6", borderRadius: "4px", color: "#d32f2f", border: "1px solid #d32f2f", marginBottom: "20px" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {events.length === 0 && !loading && !error && (
        <div style={{ padding: "20px", backgroundColor: "#f5f5f5", borderRadius: "4px", textAlign: "center", color: "#666" }}>
          <p>No events found. Create one to see it here!</p>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px", marginBottom: "40px" }}>
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              cursor: "pointer",
              transition: "all 0.3s",
              backgroundColor: selectedEvent?.id === event.id ? "#e3f2fd" : "white",
            }}
            onClick={() => setSelectedEvent(event)}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            {event.imgUrl && (
              <img
                src={event.imgUrl}
                alt={event.title}
                style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "4px", marginBottom: "10px" }}
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            )}
            <h3 style={{ margin: "10px 0 5px", fontSize: "18px" }}>{event.title}</h3>
            <p style={{ color: "#666", margin: "5px 0", fontSize: "14px" }}>{event.description.slice(0, 80)}...</p>
            <p style={{ margin: "5px 0", color: "#007bff" }}>📅 {new Date(event.date).toLocaleDateString()}</p>
            <p style={{ margin: "5px 0", color: "#666" }}>⏰ {event.time}</p>
            <p style={{ margin: "5px 0", color: "#666" }}>
              📍 {event.eventMedium === "virtual" ? "Virtual" : "Physical"}
            </p>
            <p style={{ margin: "5px 0", color: "#666", fontSize: "12px" }}>
              👥 {event.attendees?.length || 0} attendees
            </p>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <div style={{ padding: "20px", backgroundColor: "#f9f9f9", borderRadius: "8px", border: "2px solid #007bff" }}>
          <h2>📌 Event Details</h2>
          <button onClick={() => setSelectedEvent(null)} style={{ marginBottom: "15px", padding: "8px 16px", backgroundColor: "#6c757d", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            Close
          </button>

          {selectedEvent.imgUrl && (
            <img
              src={selectedEvent.imgUrl}
              alt={selectedEvent.title}
              style={{ maxWidth: "100%", maxHeight: "300px", borderRadius: "8px", marginBottom: "15px" }}
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          )}

          <h3>{selectedEvent.title}</h3>
          <p>{selectedEvent.description}</p>

          <table
            style={{
              width: "100%",
              marginTop: "15px",
              borderCollapse: "collapse",
              backgroundColor: "white",
              borderRadius: "4px",
            }}
          >
            <tbody>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px", fontWeight: "bold", width: "150px" }}>Date:</td>
                <td style={{ padding: "10px" }}>{new Date(selectedEvent.date).toLocaleDateString()}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px", fontWeight: "bold" }}>Time:</td>
                <td style={{ padding: "10px" }}>{selectedEvent.time}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px", fontWeight: "bold" }}>Type:</td>
                <td style={{ padding: "10px" }}>{selectedEvent.eventMedium}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px", fontWeight: "bold" }}>Total Slots:</td>
                <td style={{ padding: "10px" }}>{selectedEvent.totalSlots}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px", fontWeight: "bold" }}>Attendees:</td>
                <td style={{ padding: "10px" }}>{selectedEvent.attendees?.length || 0}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px", fontWeight: "bold" }}>Organizer ID:</td>
                <td style={{ padding: "10px", fontSize: "12px", wordBreak: "break-all" }}>{selectedEvent.organizerId}</td>
              </tr>
              <tr>
                <td style={{ padding: "10px", fontWeight: "bold" }}>Created:</td>
                <td style={{ padding: "10px" }}>{new Date(selectedEvent.createdAt).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#f5f5f5", borderRadius: "4px" }}>
            <strong>📝 Full Event Object (JSON):</strong>
            <pre style={{ fontSize: "12px", overflow: "auto", backgroundColor: "white", padding: "10px", borderRadius: "4px", marginTop: "10px" }}>
              {JSON.stringify(selectedEvent, null, 2)}
            </pre>
          </div>
        </div>
      )}

      <div style={{ marginTop: "30px", padding: "15px", backgroundColor: "#fff3cd", borderRadius: "4px", border: "1px solid #ffc107" }}>
        <strong>📝 API Call Made:</strong>
        <pre style={{ fontSize: "12px", overflow: "auto" }}>
          {`GET /api/events?limit=50\n\nResponse: ${events.length} events fetched`}
        </pre>
      </div>
    </div>
  );
}
