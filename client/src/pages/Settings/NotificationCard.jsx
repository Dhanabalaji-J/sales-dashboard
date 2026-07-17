import { useEffect, useState } from "react";
import {
  FaBell,
  FaEnvelope,
  FaMobileAlt,
  FaChartLine,
  FaBullhorn,
  FaDesktop,
} from "react-icons/fa";
import API from "../../services/api";

const NotificationCard = () => {
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyReports: true,
    marketingEmails: false,
    browserAlerts: true,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/auth/notifications");

      setNotifications({
        emailNotifications:
          res.data.emailNotifications ?? true,
        pushNotifications:
          res.data.pushNotifications ?? true,
        weeklyReports:
          res.data.weeklyReports ?? true,
        marketingEmails:
          res.data.marketingEmails ?? false,
        browserAlerts:
          res.data.browserAlerts ?? true,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleToggle = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  const saveNotifications = async () => {
    try {
      setLoading(true);

      await API.put(
        "/auth/notifications",
        notifications
      );

      alert("Notification settings updated.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to save notification settings."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-card">

      <h2>
        <FaBell /> Notification Settings
      </h2>

      <div className="switch-row">
        <span>
          <FaEnvelope /> Email Notifications
        </span>

        <input
          type="checkbox"
          name="emailNotifications"
          checked={notifications.emailNotifications}
          onChange={handleToggle}
        />
      </div>

      <div className="switch-row">
        <span>
          <FaMobileAlt /> Push Notifications
        </span>

        <input
          type="checkbox"
          name="pushNotifications"
          checked={notifications.pushNotifications}
          onChange={handleToggle}
        />
      </div>

      <div className="switch-row">
        <span>
          <FaChartLine /> Weekly Sales Report
        </span>

        <input
          type="checkbox"
          name="weeklyReports"
          checked={notifications.weeklyReports}
          onChange={handleToggle}
        />
      </div>

      <div className="switch-row">
        <span>
          <FaBullhorn /> Marketing Emails
        </span>

        <input
          type="checkbox"
          name="marketingEmails"
          checked={notifications.marketingEmails}
          onChange={handleToggle}
        />
      </div>

      <div className="switch-row">
        <span>
          <FaDesktop /> Browser Alerts
        </span>

        <input
          type="checkbox"
          name="browserAlerts"
          checked={notifications.browserAlerts}
          onChange={handleToggle}
        />
      </div>

      <button
        className="save-btn"
        onClick={saveNotifications}
        disabled={loading}
      >
        {loading
          ? "Saving..."
          : "Save Notification Settings"}
      </button>

    </div>
  );
};

export default NotificationCard;