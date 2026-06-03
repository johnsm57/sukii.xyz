"use client";
import { useState, useCallback } from "react";
import apiClient from "@/lib/apiClient";
import { useAuth } from "./useAuth";

export const useProfile = () => {
  const { idToken } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch user profile
  const fetchProfile = useCallback(async () => {
    if (!idToken) {
      throw new Error("Not authenticated");
    }

    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.auth.getProfile(idToken);
      setProfile(data.user);
      return data.user;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [idToken]);

  // Update user profile
  const updateProfile = useCallback(
    async (updateData) => {
      if (!idToken) {
        throw new Error("Not authenticated");
      }

      setLoading(true);
      setError(null);
      try {
        const data = await apiClient.auth.updateProfile(idToken, updateData);
        setProfile(data.user);
        return data.user;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [idToken]
  );

  // Upload image
  const uploadImage = useCallback(
    async (file, folder = "profile-pictures") => {
      if (!idToken) {
        throw new Error("Not authenticated");
      }

      setLoading(true);
      setError(null);
      try {
        const formData = new FormData();
        formData.append("image", file);
        formData.append("folder", folder);

        const response = await fetch("/api/uploads/image", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Upload failed");
        }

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

  return {
    profile,
    loading,
    error,
    fetchProfile,
    updateProfile,
    uploadImage,
  };
};
