"use strict";

const TIMEPARTNER_CONFIG = {
  appName: "TimePartner",
  version: "1.0.0",

  theme: {
    primary: "#f10d2c",
    background: "#080808",
    card: "#171717",
    text: "#ffffff"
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
    profile: true
  },

  booking: {
    minimumHours: 1,
    maximumHours: 5,
    currency: "INR"
  },

  privacy: {
    showPhoneNumber: false,
    requireBookingAcceptance: true
  }
};

window.TIMEPARTNER_CONFIG = TIMEPARTNER_CONFIG;
