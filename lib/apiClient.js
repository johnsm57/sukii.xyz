/**
 * API Client Helper - For frontend to call backend endpoints
 */

export const apiClient = {
  async request(endpoint, options = {}) {
    const url = `/api${endpoint}`;
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "API request failed");
    }

    return data;
  },

  // Auth endpoints
  auth: {
    signup: (email, password, displayName) =>
      apiClient.request("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ email, password, displayName }),
      }),

    login: (idToken) =>
      apiClient.request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ idToken }),
      }),

    logout: () =>
      apiClient.request("/auth/logout", {
        method: "POST",
      }),

    getProfile: (token) =>
      apiClient.request("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      }),

    updateProfile: (token, data) =>
      apiClient.request("/auth/profile", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
      }),
  },

  // Events endpoints
  events: {
    getAll: (limit = 50) =>
      apiClient.request(`/events?limit=${limit}`, {
        method: "GET",
      }),

    create: (token, eventData) =>
      apiClient.request("/events", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(eventData),
      }),

    getById: (eventId) =>
      apiClient.request(`/events/${eventId}`, {
        method: "GET",
      }),

    update: (token, eventId, updateData) =>
      apiClient.request(`/events/${eventId}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(updateData),
      }),

    delete: (token, eventId) =>
      apiClient.request(`/events/${eventId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }),

    signup: (token, eventId, email) =>
      apiClient.request("/events/signup", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ eventId, email }),
      }),

    getSignups: (eventId) =>
      apiClient.request(`/events/signup?eventId=${eventId}`, {
        method: "GET",
      }),

    cancelSignup: (token, eventId) =>
      apiClient.request("/events/signup", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ eventId }),
      }),
  },
};

export default apiClient;
