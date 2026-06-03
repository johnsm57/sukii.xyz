"use client";
import { useState, useCallback } from "react";
import apiClient from "@/lib/apiClient";
import validators from "@/lib/validators";
import { useAuth } from "./useAuth";

export const useEvents = () => {
  const { user, idToken } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all events
  const fetchEvents = useCallback(async (limit = 50) => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.events.getAll(limit);
      setEvents(data.events);
      return data.events;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch single event
  const fetchEvent = useCallback(async (eventId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.events.getById(eventId);
      return data.event;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create event
  const createEvent = useCallback(
    async (eventData) => {
      if (!idToken) {
        throw new Error("Not authenticated");
      }

      // Validate event data
      const validation = validators.validateEventCreation(eventData);
      if (!validation.isValid) {
        throw new Error("Invalid event data: " + JSON.stringify(validation.errors));
      }

      setLoading(true);
      setError(null);
      try {
        const data = await apiClient.events.create(idToken, eventData);
        return data;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [idToken]
  );

  // Update event
  const updateEvent = useCallback(
    async (eventId, updateData) => {
      if (!idToken) {
        throw new Error("Not authenticated");
      }

      setLoading(true);
      setError(null);
      try {
        const data = await apiClient.events.update(idToken, eventId, updateData);
        return data;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [idToken]
  );

  // Delete event
  const deleteEvent = useCallback(
    async (eventId) => {
      if (!idToken) {
        throw new Error("Not authenticated");
      }

      setLoading(true);
      setError(null);
      try {
        const data = await apiClient.events.delete(idToken, eventId);
        return data;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [idToken]
  );

  // Sign up for event
  const signupForEvent = useCallback(
    async (eventId, email) => {
      if (!idToken) {
        throw new Error("Not authenticated");
      }

      setLoading(true);
      setError(null);
      try {
        const data = await apiClient.events.signup(idToken, eventId, email);
        return data;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [idToken]
  );

  // Cancel event signup
  const cancelSignup = useCallback(
    async (eventId) => {
      if (!idToken) {
        throw new Error("Not authenticated");
      }

      setLoading(true);
      setError(null);
      try {
        const data = await apiClient.events.cancelSignup(idToken, eventId);
        return data;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [idToken]
  );

  // Get event signups
  const getEventSignups = useCallback(async (eventId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.events.getSignups(eventId);
      return data.signups;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    events,
    loading,
    error,
    fetchEvents,
    fetchEvent,
    createEvent,
    updateEvent,
    deleteEvent,
    signupForEvent,
    cancelSignup,
    getEventSignups,
  };
};
