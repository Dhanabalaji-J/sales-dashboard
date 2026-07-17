import { useState } from "react";

import {
  FaUser,
  FaLock,
  FaBell,
  FaPalette,
  FaInfoCircle,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import ProfileCard from "./ProfileCard";
import SecurityCard from "./SecurityCard";
import PreferencesCard from "./PreferencesCard";
import NotificationCard from "./NotificationCard";
import AboutCard from "./AboutCard";

import "./Settings.css";

const Settings = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [activeTab, setActiveTab] = useState("profile");

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/login");
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileCard />;

      case "security":
        return <SecurityCard />;

      case "preferences":
        return <PreferencesCard />;

      case "notifications":
        return <NotificationCard />;

      case "about":
        return <AboutCard />;

      case "dashboard":
        return (
          <div className="settings-card">
            <h2>Dashboard Information</h2>

            <div className="stats-grid">

              <div className="stat-box">
                <h3>Total Sales</h3>
                <p>Connected from Dashboard</p>
              </div>

              <div className="stat-box">
                <h3>Total Revenue</h3>
                <p>Connected from Dashboard</p>
              </div>

              <div className="stat-box">
                <h3>Average Order</h3>
                <p>Connected from Dashboard</p>
              </div>

              <div className="stat-box">
                <h3>Application</h3>
                <p>Sales Dashboard v1.0</p>
              </div>

            </div>
          </div>
        );

      default:
        return <ProfileCard />;
    }
  };

  return (
    <div className="settings-page">

      {/* Left Sidebar */}

      <div className="settings-sidebar">

        <h2>Settings</h2>

        <button
          className={activeTab === "profile" ? "active" : ""}
          onClick={() => setActiveTab("profile")}
        >
          <FaUser />
          Profile
        </button>

        <button
          className={activeTab === "security" ? "active" : ""}
          onClick={() => setActiveTab("security")}
        >
          <FaLock />
          Security
        </button>

        <button
          className={activeTab === "preferences" ? "active" : ""}
          onClick={() => setActiveTab("preferences")}
        >
          <FaPalette />
          Preferences
        </button>

        <button
          className={activeTab === "notifications" ? "active" : ""}
          onClick={() => setActiveTab("notifications")}
        >
          <FaBell />
          Notifications
        </button>

        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          <FaChartBar />
          Dashboard
        </button>

        <button
          className={activeTab === "about" ? "active" : ""}
          onClick={() => setActiveTab("about")}
        >
          <FaInfoCircle />
          About
        </button>

        <button
          className="logout-setting"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

      {/* Right Content */}

      <div className="settings-content">
        {renderContent()}
      </div>

    </div>
  );
};

export default Settings;