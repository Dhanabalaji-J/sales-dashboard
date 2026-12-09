const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==========================
// Validation Regex
// ==========================
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Minimum 8 characters
// At least:
// 1 Uppercase
// 1 Lowercase
// 1 Number
// 1 Special Character
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()_+\-=[\]{};':"\\|,.<>/?])[A-Za-z\d@$!%*?&^#()_+\-=[\]{};':"\\|,.<>/?]{8,}$/;

// ==========================
// Register User
// ==========================
const registerUser = async (req, res) => {
  try {
    const { name, password } = req.body;
    const normalizedEmail = String(req.body.email || "").trim().toLowerCase();

    // Required Fields
    if (!name || !normalizedEmail || !password) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    // Validate Email
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    // Validate Password
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters long and contain one uppercase letter, one lowercase letter, one number and one special character.",
      });
    }

    // Check Existing User
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists.",
      });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User
    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      provider: "local",
    });

    res.status(201).json({
      message: "User registered successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Login User
// ==========================
const loginUser = async (req, res) => {
  try {

    const { password } = req.body;
    const normalizedEmail = String(req.body.email || "").trim().toLowerCase();

    // Validate
    if (!normalizedEmail || !password) {
      return res.status(400).json({
        message: "Email and Password are required.",
      });
    }

    // Validate Email Format
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    // Find User
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }

    // Google Account
    if (!user.password) {
      return res.status(400).json({
        message:
          "This account was created using Google. Please sign in with Google.",
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      message: "Login Successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// ===============================
// Change Password
// ===============================
const changePassword = async (req, res) =>  {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.password) {
      return res.status(400).json({
        message: "Google login users cannot change password here.",
      });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    const salt = await bcrypt.genSalt(10);

    user.password = await bcrypt.hash(
      newPassword,
      salt
    );

    await user.save();

    res.json({
      message: "Password updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Get Preferences
// ===============================
const getPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user.preferences);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Update Preferences
// ===============================
const updatePreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const {
      theme,
      language,
      currency,
      timezone,
      dateFormat,
    } = req.body;

    user.preferences = {
      ...user.preferences,
      theme,
      language,
      currency,
      timezone,
      dateFormat,
    };

    await user.save();

    res.status(200).json({
      message: "Preferences updated successfully",
      preferences: user.preferences,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Get Notifications
// ===============================
const getNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.json(user.notifications);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};


// ==========================
// Get Logged In User Profile
// ==========================
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Update Profile
// ==========================
const updateProfile = async (req, res) => {
  try {
    const { name } = req.body;
    const normalizedEmail = String(req.body.email || "").trim().toLowerCase();

    if (!name || !normalizedEmail) {
      return res.status(400).json({
        message: "Name and email are required.",
      });
    }

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: req.user.id },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists.",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    user.name = name;
    user.email = normalizedEmail;

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        provider: user.provider,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// Update Notifications
// ===============================
const updateNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.notifications = req.body;

    await user.save();

    res.json({
      message: "Notification settings updated",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};




// ==========================
// Export Controllers
// ==========================
module.exports = {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  changePassword,
  getPreferences,
  updatePreferences,
  getNotifications,
  updateNotifications,
};