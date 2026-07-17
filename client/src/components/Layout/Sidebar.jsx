import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  FaChartLine,
  FaShoppingCart,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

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

  return (
    <aside className="sidebar">
      <h2 className="logo">SalesDash</h2>

      <ul className="menu">
        {/* Dashboard */}
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FaChartLine />
            <span>{t("dashboard")}</span>
          </NavLink>
        </li>

        {/* Sales */}
        <li>
          <NavLink
            to="/sales"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FaShoppingCart />
            <span>{t("sales")}</span>
          </NavLink>
        </li>

        {/* Analytics */}
        <li>
          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <AiOutlinePieChart />
            <span>{t("analytics")}</span>
          </NavLink>
        </li>

        {/* Settings */}
        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            <FaCog />
            <span>{t("settings")}</span>
          </NavLink>
        </li>
      </ul>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        <span>{t("logout")}</span>
      </button>
    </aside>
  );
};

export default Sidebar;