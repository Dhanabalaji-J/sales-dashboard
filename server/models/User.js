const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      default: null,
    },

    googleId: {
      type: String,
      default: null,
    },

    provider: {
      type: String,
      default: "local",
    },

    // =========================
    // User Preferences
    // =========================
    preferences: {
      theme: {
        type: String,
        default: "light",
      },

      language: {
        type: String,
        enum: ["en", "ta", "hi"],
        default: "en",
      },

      currency: {
        type: String,
        default: "INR",
      },

      timezone: {
        type: String,
        default: "Asia/Kolkata",
      },

      dateFormat: {
        type: String,
        default: "DD/MM/YYYY",
      },
    },

    // =========================
    // Notification Settings
    // =========================
    notifications: {
      emailNotifications: {
        type: Boolean,
        default: true,
      },

      pushNotifications: {
        type: Boolean,
        default: true,
      },

      weeklyReports: {
        type: Boolean,
        default: true,
      },

      marketingEmails: {
        type: Boolean,
        default: false,
      },

      browserAlerts: {
        type: Boolean,
        default: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);