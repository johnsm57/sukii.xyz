# Backend Integration Examples

## Quick Start - Using Backend APIs with Frontend

### 1. Sign Up New User

```javascript
"use client";
import { useState } from "react";
import { useAuth } from "@/features/authentication/hooks/useAuth";

export function SignupForm() {
  const { signupWithEmail, loading, error } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    displayName: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await signupWithEmail(
        formData.email,
        formData.password,
        formData.displayName
      );
      alert("Signup successful! Check your email for verification.");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
      />
      <input
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={(e) =>
          setFormData({ ...formData, password: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Display Name"
        value={formData.displayName}
        onChange={(e) =>
          setFormData({ ...formData, displayName: e.target.value })
        }
      />
      <button type="submit" disabled={loading}>
        {loading ? "Signing up..." : "Sign Up"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
```

---

### 2. Login Admin User

```javascript
"use client";
import { useState } from "react";
import { useAuth } from "@/features/authentication/hooks/useAuth";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const { loginWithEmail, loading, error } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await loginWithEmail(
        formData.email,
        formData.password
      );
      alert("Login successful!");
      router.push("/admin-panel");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Admin Email"
        value={formData.email}
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
      />
      <input
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={(e) =>
          setFormData({ ...formData, password: e.target.value })
        }
      />
      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
```

---

### 3. Create Event

```javascript
"use client";
import { useState } from "react";
import { useEvents } from "@/features/events/hooks/useEvents";
import { useAuth } from "@/features/authentication/hooks/useAuth";

export function CreateEventForm() {
  const { idToken, user } = useAuth();
  const { createEvent, loading, error } = useEvents();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    imgUrl: "",
    eventMedium: "virtual",
    totalSlots: 100,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await createEvent(formData);
      alert("Event created successfully!");
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        imgUrl: "",
        eventMedium: "virtual",
        totalSlots: 100,
      });
    } catch (err) {
      alert(err.message);
    }
  };

  if (!user) return <p>Please login to create events</p>;

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Event Title"
        value={formData.title}
        onChange={(e) =>
          setFormData({ ...formData, title: e.target.value })
        }
        required
      />
      <textarea
        placeholder="Event Description"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        required
      />
      <input
        type="date"
        value={formData.date}
        onChange={(e) =>
          setFormData({ ...formData, date: e.target.value })
        }
        required
      />
      <input
        type="time"
        value={formData.time}
        onChange={(e) =>
          setFormData({ ...formData, time: e.target.value })
        }
        required
      />
      <input
        type="url"
        placeholder="Image URL"
        value={formData.imgUrl}
        onChange={(e) =>
          setFormData({ ...formData, imgUrl: e.target.value })
        }
        required
      />
      <select
        value={formData.eventMedium}
        onChange={(e) =>
          setFormData({ ...formData, eventMedium: e.target.value })
        }
      >
        <option value="virtual">Virtual</option>
        <option value="physical">Physical</option>
      </select>
      <input
        type="number"
        placeholder="Total Slots"
        value={formData.totalSlots}
        onChange={(e) =>
          setFormData({ ...formData, totalSlots: parseInt(e.target.value) })
        }
      />
      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Event"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
```

---

### 4. Display Events List

```javascript
"use client";
import { useEffect, useState } from "react";
import { useEvents } from "@/features/events/hooks/useEvents";
import { useAuth } from "@/features/authentication/hooks/useAuth";

export function EventsList() {
  const { fetchEvents, events, loading, error } = useEvents();
  const { idToken } = useAuth();
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSignup = async (eventId) => {
    if (!idToken) {
      alert("Please login to sign up");
      return;
    }
    try {
      await fetch("/api/events/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          eventId,
          email: "user@example.com", // Get from user context
        }),
      });
      alert("Successfully signed up!");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Upcoming Events</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              cursor: "pointer",
            }}
            onClick={() => setSelectedEvent(event)}
          >
            {event.imgUrl && (
              <img
                src={event.imgUrl}
                alt={event.title}
                style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "4px" }}
              />
            )}
            <h3>{event.title}</h3>
            <p>{event.description.slice(0, 100)}...</p>
            <p>📅 {new Date(event.date).toLocaleDateString()}</p>
            <p>⏰ {event.time}</p>
            <p>📍 {event.eventMedium === "virtual" ? "Virtual" : "Physical"}</p>
            <button onClick={() => handleSignup(event.id)}>
              Sign Up
            </button>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <div style={{ marginTop: "40px", borderTop: "2px solid #ddd", paddingTop: "20px" }}>
          <h2>{selectedEvent.title}</h2>
          <img
            src={selectedEvent.imgUrl}
            alt={selectedEvent.title}
            style={{ maxWidth: "100%", maxHeight: "400px", borderRadius: "8px" }}
          />
          <p>{selectedEvent.description}</p>
          <p><strong>Date:</strong> {new Date(selectedEvent.date).toLocaleDateString()}</p>
          <p><strong>Time:</strong> {selectedEvent.time}</p>
          <p><strong>Type:</strong> {selectedEvent.eventMedium}</p>
          <p><strong>Available Slots:</strong> {selectedEvent.totalSlots}</p>
          <p><strong>Attendees:</strong> {selectedEvent.attendees?.length || 0}</p>
          <button onClick={() => handleSignup(selectedEvent.id)}>
            Sign Up for Event
          </button>
        </div>
      )}
    </div>
  );
}
```

---

### 5. Update User Profile

```javascript
"use client";
import { useState, useEffect } from "react";
import { useProfile } from "@/features/authentication/hooks/useProfile";
import { useAuth } from "@/features/authentication/hooks/useAuth";

export function ProfileSettings() {
  const { user } = useAuth();
  const { profile, fetchProfile, updateProfile, uploadImage, loading, error } = useProfile();
  const [formData, setFormData] = useState({
    displayName: "",
    photoURL: "",
  });
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user, fetchProfile]);

  useEffect(() => {
    if (profile) {
      setFormData({
        displayName: profile.displayName || "",
        photoURL: profile.photoURL || "",
      });
    }
  }, [profile]);

  const handlePhotoUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      try {
        const result = await uploadImage(uploadedFile, "profile-pictures");
        setFormData({ ...formData, photoURL: result.url });
        alert("Photo uploaded successfully!");
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(formData);
      alert("Profile updated successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h2>Profile Settings</h2>
        {formData.photoURL && (
          <img
            src={formData.photoURL}
            alt="Profile"
            style={{ width: "100px", height: "100px", borderRadius: "50%" }}
          />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          disabled={loading}
        />
      </div>

      <div>
        <label>Display Name:</label>
        <input
          type="text"
          value={formData.displayName}
          onChange={(e) =>
            setFormData({ ...formData, displayName: e.target.value })
          }
        />
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          value={user?.email || ""}
          disabled
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save Changes"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
```

---

### 6. Admin Event Management

```javascript
"use client";
import { useState, useEffect } from "react";
import { useEvents } from "@/features/events/hooks/useEvents";
import { useAuth } from "@/features/authentication/hooks/useAuth";

export function AdminEventManager() {
  const { isAdmin, user } = useAuth();
  const {
    events,
    fetchEvents,
    updateEvent,
    deleteEvent,
    getEventSignups,
    loading,
  } = useEvents();
  const [signups, setSignups] = useState({});

  useEffect(() => {
    if (isAdmin) {
      fetchEvents();
    }
  }, [isAdmin, fetchEvents]);

  const handleGetSignups = async (eventId) => {
    try {
      const eventSignups = await getEventSignups(eventId);
      setSignups((prev) => ({ ...prev, [eventId]: eventSignups }));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteEvent(eventId);
        alert("Event deleted!");
        fetchEvents();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  if (!isAdmin) return <p>Admin access required</p>;

  return (
    <div>
      <h2>Manage Events</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
            <th>Attendees</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td>{event.title}</td>
              <td>{new Date(event.date).toLocaleDateString()}</td>
              <td>{event.attendees?.length || 0}</td>
              <td>
                <button onClick={() => handleGetSignups(event.id)}>
                  View Signups
                </button>
                <button onClick={() => handleDelete(event.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {Object.keys(signups).map((eventId) => (
        <div key={eventId} style={{ marginTop: "20px" }}>
          <h3>Signups for Event {eventId}</h3>
          <ul>
            {signups[eventId].map((signup) => (
              <li key={signup.id}>
                {signup.email} - {new Date(signup.createdAt).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
```

---

## Using API Client Directly

If you want to use the API client directly without hooks:

```javascript
import apiClient from "@/lib/apiClient";

// Get all events
const events = await apiClient.events.getAll(50);

// Create event
const newEvent = await apiClient.events.create(idToken, {
  title: "New Event",
  description: "Description",
  date: "2024-03-15",
  time: "14:00",
  imgUrl: "https://example.com/image.jpg",
  eventMedium: "virtual",
  totalSlots: 100,
});

// Get user profile
const profile = await apiClient.auth.getProfile(idToken);

// Update profile
const updated = await apiClient.auth.updateProfile(idToken, {
  displayName: "New Name",
});
```

---

## Environment Setup Reminder

Make sure `.env.local` has all Firebase variables set properly before using these components!
