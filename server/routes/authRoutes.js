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

const router = express.Router();

// Email Authentication
router.post("/register", registerUser);
router.post("/login", loginUser);

// Profile
router.get("/profile", auth, getProfile);
router.put("/profile", auth, updateProfile);

// Password
router.put("/change-password", auth, changePassword);

// Preferences
router.get("/preferences", auth, getPreferences);
router.put("/preferences", auth, updatePreferences);

// Notifications
router.get("/notifications", auth, getNotifications);
router.put("/notifications", auth, updateNotifications);

// Google Login
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5173/login",
    session: false,
  }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.redirect(
      `http://localhost:5173/google-success?token=${token}`
    );
  }
);

module.exports = router;