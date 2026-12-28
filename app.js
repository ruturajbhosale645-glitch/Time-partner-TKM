"use strict";

// TimePartner Main Application

const TimePartner = {
  version: "1.0.0",

  state: {
    currentPage: "home",
    currentUser: null,
    selectedChat: null,
    bookings: [],
    messages: [],
    notifications: [],
    availableHours: 2
  },

  init() {
    console.log("TimePartner started");

    this.loadBookings();
    this.registerNavigation();
    this.registerServiceWorker();
  },

  navigate(page) {
    const pages = ["home", "chat", "profile"];

    if (!pages.includes(page)) return;

    this.state.currentPage = page;

    document.querySelectorAll(".page").forEach(section => {
      section.classList.toggle(
        "active",
        section.id === page
      );
    });

    document.querySelectorAll(".nav").forEach(button => {
      button.classList.toggle(
        "active",
        button.getAttribute("data-page") === page
      );
    });
  },

  registerNavigation() {
    document.querySelectorAll("[data-page]").forEach(button => {
      button.addEventListener("click", () => {
        this.navigate(button.dataset.page);
      });
    });
  },

  loadBookings() {
    try {
      const saved = localStorage.getItem("tp_bookings");
      this.state.bookings = saved ? JSON.parse(saved) : [];
    } catch {
      this.state.bookings = [];
    }
  },

  saveBookings() {
    localStorage.setItem(
      "tp_bookings",
      JSON.stringify(this.state.bookings)
    );
  },

  createBooking(details) {
    if (!details.name || !details.date) {
      return false;
    }

    const booking = {
      id: Date.now(),
      name: details.name,
      date: details.date,
      hours: details.hours,
      price: details.price,
      status: "Pending"
    };

    this.state.bookings.push(booking);
    this.saveBookings();

    return booking;
  },

  sendMessage(text) {
    if (!text || !text.trim()) return null;

    const message = {
      id: Date.now(),
      text: text.trim(),
      sender: "me",
      createdAt: new Date().toISOString()
    };

    this.state.messages.push(message);

    return message;
  },

  setAvailability(hours) {
    const value = Number(hours);

    if (!Number.isInteger(value) || value < 1 || value > 5) {
      return false;
    }

    this.state.availableHours = value;

    localStorage.setItem(
      "tp_available_hours",
      String(value)
    );

    return true;
  },

  registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js")
        .then(() => console.log("Service Worker registered"))
        .catch(error => console.error(error));
    }
  }
};

window.TimePartner = TimePartner;

document.addEventListener("DOMContentLoaded", () => {
  TimePartner.init();
});
