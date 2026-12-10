const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");

const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  changePassword,
  getPreferences,
  updatePreferences,
  getNotifications,
  updateNotifications,
} = require("../controllers/authController");

const auth = require("../middleware/auth");

const CLIENT_URL = process.env.CLIENT_URL || "https://sales-dashboard-chi-bay.vercel.app";

const router = express.Router();

// ===============================
// Email Authentication
// ===============================
router.post("/register", registerUser);
router.post("/login", loginUser);

// ===============================
// User Profile
// ===============================
router.get("/profile", auth, getProfile);
router.put("/profile", auth, updateProfile);

// ===============================
// Change Password
// ===============================
router.put("/change-password", auth, changePassword);

// ===============================
// Preferences
// ===============================
router.get("/preferences", auth, getPreferences);
router.put("/preferences", auth, updatePreferences);

// ===============================
// Notifications
// ===============================
router.get("/notifications", auth, getNotifications);
router.put("/notifications", auth, updateNotifications);

// ===============================
// Google Authentication
// ===============================
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${CLIENT_URL}/login`,
    session: false,
  }),
  (req, res) => {
    try {
      const token = jwt.sign(
        { id: req.user._id },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      res.redirect(
        `${CLIENT_URL}/google-success?token=${token}`
      );
    } catch (err) {
      console.error(err);
      res.status(500).send("Internal Server Error");
    }
  }
);

module.exports = router;
