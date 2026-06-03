/**
 * Validation utilities for API input
 */

export const validators = {
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  isValidPassword: (password) => {
    return password && password.length >= 6;
  },

  isValidUsername: (username) => {
    return username && username.length >= 3 && username.length <= 50;
  },

  isValidUrl: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  isValidDate: (dateString) => {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  },

  isValidTime: (timeString) => {
    // Validate HH:MM format
    const timeRegex = /^([0-1][0-9]|2[0-3]):([0-5][0-9])$/;
    return timeRegex.test(timeString);
  },

  isValidEventMedium: (medium) => {
    return ["virtual", "physical"].includes(medium?.toLowerCase());
  },

  validateSignup: (data) => {
    const errors = {};

    if (!data.email || !validators.isValidEmail(data.email)) {
      errors.email = "Valid email is required";
    }

    if (!data.password || !validators.isValidPassword(data.password)) {
      errors.password = "Password must be at least 6 characters";
    }

    if (data.displayName && !validators.isValidUsername(data.displayName)) {
      errors.displayName = "Display name must be 3-50 characters";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateEventCreation: (data) => {
    const errors = {};

    if (!data.title || data.title.trim().length === 0) {
      errors.title = "Event title is required";
    }

    if (!data.description || data.description.trim().length === 0) {
      errors.description = "Event description is required";
    }

    if (!data.date || !validators.isValidDate(data.date)) {
      errors.date = "Valid event date is required";
    }

    if (!data.time || !validators.isValidTime(data.time)) {
      errors.time = "Valid time format (HH:MM) is required";
    }

    if (!data.imgUrl || !validators.isValidUrl(data.imgUrl)) {
      errors.imgUrl = "Valid image URL is required";
    }

    if (!data.eventMedium || !validators.isValidEventMedium(data.eventMedium)) {
      errors.eventMedium = "Event medium must be 'virtual' or 'physical'";
    }

    if (data.totalSlots && (isNaN(data.totalSlots) || data.totalSlots < 1)) {
      errors.totalSlots = "Total slots must be a positive number";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateEventSignup: (data) => {
    const errors = {};

    if (!data.eventId || data.eventId.trim().length === 0) {
      errors.eventId = "Event ID is required";
    }

    if (!data.email || !validators.isValidEmail(data.email)) {
      errors.email = "Valid email is required";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateProfileUpdate: (data) => {
    const errors = {};

    if (data.displayName && !validators.isValidUsername(data.displayName)) {
      errors.displayName = "Display name must be 3-50 characters";
    }

    if (data.photoURL && !validators.isValidUrl(data.photoURL)) {
      errors.photoURL = "Valid photo URL is required";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

export default validators;
