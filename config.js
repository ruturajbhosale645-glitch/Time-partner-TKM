
"use strict";

// =====================================
// TIMEPARTNER CONFIGURATION
// =====================================

const TIMEPARTNER_CONFIG = {

  appName: "TimePartner",
  version: "2.0.0",

  theme: {
    primary: "#f10d2c",
    background: "#080808",
    card: "#171717",
    secondary: "#222222",
    text: "#ffffff",
    muted: "#999999",
    success: "#16c784",
    danger: "#ff3545"
  },

  supabase: {
    url: "",
    anonKey: ""
  },

  features: {
    chat: true,
    audioCall: true,
    videoCall: true,
    booking: true,
    notifications: true,
    profile: true,
    search: true,
    location: true,
    userAuthentication: true
  },

  booking: {
    minimumHours: 1,
    maximumHours: 5,
    defaultHours: 2,
    currency: "INR",
    requireAcceptance: true,
    allowCompletion: true,
    resetAfterCompletion: true
  },

  privacy: {
    showPhoneNumber: false,
    hidePersonalEmail: true,
    requireBookingAcceptance: true,
    protectUserMessages: true
  },

  security: {
    requireLogin: true,
    preventDuplicateBooking: true,
    validateUserInput: true
  },

  storage: {
    saveBookings: true,
    saveMessages: true,
    saveNotifications: true,
    saveProfile: true
  }

};

// Global configuration
window.TIMEPARTNER_CONFIG = Object.freeze(
  TIMEPARTNER_CONFIG
);
