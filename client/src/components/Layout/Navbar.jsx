import { useEffect, useState } from "react";
import { FaSearch, FaUserCircle, FaMoon, FaSun } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";
  return localStorage.getItem("theme") === "light" ? "light" : "dark";
};

const Navbar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");
  };

  const today = new Date().toLocaleDateString(i18n.language, {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const isLight = theme === "light";

  return (
    <header className="navbar">
      <div>
        <h2>{t("dashboard")}</h2>
        <small>{today}</small>
      </div>

      <div className="navbar-right">
        <label className="search-box">
          <FaSearch aria-hidden="true" />
          <input
            type="search"
            placeholder={t("search")}
            aria-label={t("search")}
          />
        </label>

        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
          title={isLight ? "Switch to dark mode" : "Switch to light mode"}
          aria-pressed={isLight}
        >
          {isLight ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
          <span>{isLight ? "Dark mode" : "Light mode"}</span>
        </button>

        <button
          className="profile-action"
          type="button"
          onClick={() => navigate("/profile")}
          aria-label={t("myProfile")}
          title={t("myProfile")}
        >
          <FaUserCircle aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
