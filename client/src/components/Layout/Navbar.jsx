import { FaSearch, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const today = new Date().toLocaleDateString(i18n.language, {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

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
