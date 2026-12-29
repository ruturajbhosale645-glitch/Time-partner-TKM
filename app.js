
"use strict";

// =====================================
// TIMEPARTNER - MAIN APPLICATION
// Version 2.0.0
// =====================================

const TimePartner = {

  version: "2.0.0",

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
    console.log("TimePartner v2 started");

    this.loadData();
    this.registerNavigation();
    this.registerAvailability();
    this.registerServiceWorker();
    this.renderBookings();
  },

  // =====================================
  // STORAGE
  // =====================================

  loadData() {
    const getData = (key, fallback) => {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
      } catch {
        return fallback;
      }
    };

    this.state.bookings = getData("tp_bookings", []);
    this.state.messages = getData("tp_messages", []);
    this.state.notifications = getData("tp_notifications", []);

    const hours = Number(
      localStorage.getItem("tp_available_hours")
    );

    this.state.availableHours =
      Number.isInteger(hours) && hours >= 1 && hours <= 5
        ? hours
        : 2;
  },

  saveData() {
    localStorage.setItem(
      "tp_bookings",
      JSON.stringify(this.state.bookings)
    );

    localStorage.setItem(
      "tp_messages",
      JSON.stringify(this.state.messages)
    );

    localStorage.setItem(
      "tp_notifications",
      JSON.stringify(this.state.notifications)
    );
  },

  // =====================================
  // NAVIGATION
  // =====================================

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

    document.querySelectorAll("[data-page]").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === page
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

  // =====================================
  // AVAILABILITY
  // =====================================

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

  registerAvailability() {
    document.querySelectorAll("[data-hours]").forEach(button => {
      button.addEventListener("click", () => {
        const success = this.setAvailability(
          button.dataset.hours
        );

        if (success) {
          document.querySelectorAll("[data-hours]").forEach(item => {
            item.classList.toggle(
              "active",
              Number(item.dataset.hours) ===
              this.state.availableHours
            );
          });
        }
      });
    });
  },

  // =====================================
  // BOOKING SYSTEM
  // =====================================

  createBooking(details = {}) {
    if (
      typeof details.name !== "string" ||
      !details.name.trim() ||
      !details.date
    ) {
      return false;
    }

    const booking = {
      id: crypto.randomUUID(),
      name: details.name.trim(),
      date: details.date,
      hours: Number(details.hours || 2),
      price: Number(details.price || 0),
      status: "Pending",
      createdAt: new Date().toISOString(),
      completedAt: null
    };

    if (
      !Number.isInteger(booking.hours) ||
      booking.hours < 1 ||
      booking.hours > 5 ||
      !Number.isFinite(booking.price) ||
      booking.price < 0
    ) {
      return false;
    }

    this.state.bookings.push(booking);
    this.saveData();
    this.renderBookings();

    return booking;
  },

  // =====================================
  // COMPLETE BOOKING
  // =====================================

  completeBooking(id) {
    const booking = this.state.bookings.find(
      item => item.id === id
    );

    if (!booking || booking.status === "Completed") {
      return false;
    }

    booking.status = "Completed";
    booking.completedAt = new Date().toISOString();

    this.state.availableHours = 2;

    localStorage.setItem("tp_available_hours", "2");

    this.saveData();
    this.renderBookings();

    return true;
  },

  // =====================================
  // RESET BOOKING
  // =====================================

  resetBooking(id) {
    const booking = this.state.bookings.find(
      item => item.id === id
    );

    if (!booking || booking.status !== "Completed") {
      return false;
    }

    this.state.bookings = this.state.bookings.filter(
      item => item.id !== id
    );

    this.saveData();
    this.renderBookings();

    return true;
  },

  // =====================================
  // BOOKING DISPLAY
  // =====================================

  renderBookings() {
    const container = document.getElementById("bookingList");

    if (!container) return;

    container.replaceChildren();

    if (this.state.bookings.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "No bookings available";
      container.appendChild(empty);
      return;
    }

    this.state.bookings.forEach(booking => {
      const card = document.createElement("div");
      card.className = "booking-card";

      const name = document.createElement("h3");
      name.textContent = booking.name;

      const date = document.createElement("p");
      date.textContent = "Date: " + booking.date;

      const status = document.createElement("p");
      status.textContent = "Status: " + booking.status;

      card.append(name, date, status);

      if (booking.status !== "Completed") {
        const complete = document.createElement("button");

        complete.textContent = "Complete";

        complete.addEventListener("click", () => {
          this.completeBooking(booking.id);
        });

        card.appendChild(complete);
      } else {
        const reset = document.createElement("button");

        reset.textContent = "Remove Completed Booking";

        reset.addEventListener("click", () => {
          this.resetBooking(booking.id);
        });

        card.appendChild(reset);
      }

      container.appendChild(card);
    });
  },

  // =====================================
  // CHAT SYSTEM
  // =====================================

  sendMessage(text) {
    if (typeof text !== "string" || !text.trim()) {
      return null;
    }

    const message = {
      id: crypto.randomUUID(),
      text: text.trim(),
      sender: "me",
      createdAt: new Date().toISOString()
    };

    this.state.messages.push(message);

    localStorage.setItem(
      "tp_messages",
      JSON.stringify(this.state.messages)
    );

    return message;
  },

  // =====================================
  // NOTIFICATIONS
  // =====================================

  addNotification(message) {
    if (!message) return false;

    this.state.notifications.push({
      id: crypto.randomUUID(),
      message: String(message),
      read: false,
      createdAt: new Date().toISOString()
    });

    this.saveData();

    return true;
  },

  // =====================================
  // SERVICE WORKER
  // =====================================

  registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("./sw.js")
        .then(() => {
          console.log("Service Worker registered");
        })
        .catch(error => {
          console.error("Service Worker error:", error);
        });
    }
  }

};

// =====================================
// GLOBAL APPLICATION
// =====================================

window.TimePartner = TimePartner;

document.addEventListener("DOMContentLoaded", () => {
  TimePartner.init();
});
