import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaChartLine, FaShoppingCart, FaCog, FaSignOutAlt } from "react-icons/fa";
import { AiOutlinePieChart } from "react-icons/ai";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [
    { to: "/", label: t("dashboard"), icon: <FaChartLine aria-hidden="true" />, end: true },
    { to: "/sales", label: t("sales"), icon: <FaShoppingCart aria-hidden="true" /> },
    { to: "/analytics", label: t("analytics"), icon: <AiOutlinePieChart aria-hidden="true" /> },
    { to: "/settings", label: t("settings"), icon: <FaCog aria-hidden="true" /> },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-mark" aria-hidden="true">SD</span>
        <span className="logo-copy">
          <span>SalesDashboard</span>
          <small>INSIGHTS · PERFORMANCE</small>
        </span>
      </div>

      <nav aria-label="Primary navigation">
        <ul className="menu">
          {links.map(({ to, label, icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}
              >
                {icon}
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <button className="logout-btn" type="button" onClick={handleLogout}>
        <FaSignOutAlt aria-hidden="true" />
        <span>{t("logout")}</span>
      </button>
    </aside>
  );
};

export default Sidebar;
