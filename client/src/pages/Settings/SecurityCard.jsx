import { useState } from "react";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
} from "react-icons/fa";
import API from "../../services/api";

const SecurityCard = () => {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const getStrength = (password) => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2)
      return {
        text: "Weak",
        color: "#ef4444",
      };

    if (score <= 4)
      return {
        text: "Medium",
        color: "#f59e0b",
      };

    return {
      text: "Strong",
      color: "#22c55e",
    };
  };

  const strength = getStrength(form.newPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.currentPassword ||
      !form.newPassword ||
      !form.confirmPassword
    ) {
      return alert("Please fill all fields.");
    }

    if (form.newPassword.length < 8) {
      return alert(
        "Password should contain at least 8 characters."
      );
    }

    if (form.newPassword !== form.confirmPassword) {
      return alert("Passwords do not match.");
    }

    try {
      setLoading(true);

      await API.put("/auth/change-password", {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      alert("Password changed successfully.");

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to change password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-card">

      <h2>
        <FaLock /> Security Settings
      </h2>

      <form
        className="settings-form"
        onSubmit={handleSubmit}
      >

        <div>

          <label>Current Password</label>

          <div className="password-input">

            <input
              type={
                showCurrent ? "text" : "password"
              }
              name="currentPassword"
              value={form.currentPassword}
              onChange={handleChange}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowCurrent(!showCurrent)
              }
            >
              {showCurrent ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

        </div>

        <div>

          <label>New Password</label>

          <div className="password-input">

            <input
              type={showNew ? "text" : "password"}
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowNew(!showNew)
              }
            >
              {showNew ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

          {form.newPassword && (
            <div
              style={{
                marginTop: 10,
                color: strength.color,
                fontWeight: "600",
              }}
            >
              Password Strength : {strength.text}
            </div>
          )}

        </div>

        <div>

          <label>Confirm Password</label>

          <div className="password-input">

            <input
              type={
                showConfirm ? "text" : "password"
              }
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() =>
                setShowConfirm(!showConfirm)
              }
            >
              {showConfirm ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

        </div>

        <button
          className="save-btn"
          disabled={loading}
        >
          {loading
            ? "Updating..."
            : "Change Password"}
        </button>

      </form>

      <div
        style={{
          marginTop: 30,
          padding: 18,
          background: "#ecfeff",
          borderRadius: 12,
        }}
      >
        <h3>
          <FaCheckCircle color="green" /> Security
          Tips
        </h3>

        <ul
          style={{
            marginTop: 12,
            paddingLeft: 20,
          }}
        >
          <li>Use at least 8 characters.</li>
          <li>
            Include uppercase & lowercase letters.
          </li>
          <li>Use numbers.</li>
          <li>Include special characters.</li>
          <li>Don't reuse old passwords.</li>
        </ul>
      </div>

    </div>
  );
};

export default SecurityCard;