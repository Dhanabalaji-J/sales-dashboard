import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaPalette,
  FaGlobe,
  FaMoneyBillWave,
  FaClock,
  FaCalendarAlt,
} from "react-icons/fa";
import API from "../../services/api";

const PreferencesCard = () => {
  const { i18n } = useTranslation();

  const [preferences, setPreferences] = useState({
    theme: "light",
    language: "en",
    currency: "INR",
    timezone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const res = await API.get("/auth/preferences");

      const language =
        res.data.language === "English"
          ? "en"
          : res.data.language === "Tamil"
          ? "ta"
          : res.data.language === "Hindi"
          ? "hi"
          : res.data.language || "en";

      const prefs = {
        theme: res.data.theme || "light",
        language,
        currency: res.data.currency || "INR",
        timezone: res.data.timezone || "Asia/Kolkata",
        dateFormat: res.data.dateFormat || "DD/MM/YYYY",
      };

      setPreferences(prefs);

      document.body.setAttribute("data-theme", prefs.theme);
      localStorage.setItem("theme", prefs.theme);

      i18n.changeLanguage(language);
      localStorage.setItem("language", language);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setPreferences((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const savePreferences = async () => {
    try {
      setLoading(true);

      await API.put("/auth/preferences", preferences);

      document.body.setAttribute("data-theme", preferences.theme);
      localStorage.setItem("theme", preferences.theme);

      await i18n.changeLanguage(preferences.language);
      localStorage.setItem("language", preferences.language);

      alert("Preferences updated successfully.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to save preferences."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-card">
      <h2>
        <FaPalette /> Preferences
      </h2>

      <div className="settings-form">

        {/* Theme */}
        <div>
          <label>
            <FaPalette /> Theme
          </label>

          <select
            name="theme"
            value={preferences.theme}
            onChange={handleChange}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        {/* Language */}
        <div>
          <label>
            <FaGlobe /> Language
          </label>

          <select
            name="language"
            value={preferences.language}
            onChange={handleChange}
          >
            <option value="en">English</option>
            <option value="ta">தமிழ் (Tamil)</option>
            <option value="hi">हिन्दी (Hindi)</option>
          </select>
        </div>

        {/* Currency */}
        <div>
          <label>
            <FaMoneyBillWave /> Currency
          </label>

          <select
            name="currency"
            value={preferences.currency}
            onChange={handleChange}
          >
            <option value="INR">INR</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>

        {/* Time Zone */}
        <div>
          <label>
            <FaClock /> Time Zone
          </label>

          <select
            name="timezone"
            value={preferences.timezone}
            onChange={handleChange}
          >
            <option value="Asia/Kolkata">Asia/Kolkata</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">America/New_York</option>
            <option value="Europe/London">Europe/London</option>
          </select>
        </div>

        {/* Date Format */}
        <div>
          <label>
            <FaCalendarAlt /> Date Format
          </label>

          <select
            name="dateFormat"
            value={preferences.dateFormat}
            onChange={handleChange}
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        <button
          className="save-btn"
          onClick={savePreferences}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Preferences"}
        </button>

      </div>
    </div>
  );
};

export default PreferencesCard;