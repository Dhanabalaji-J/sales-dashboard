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
        <div className="search-box">
          <FaSearch />

          <input
            type="text"
            placeholder={t("search")}
          />
        </div>

        <FaUserCircle
          className="profile"
          onClick={() => navigate("/profile")}
          title={t("myProfile")}
        />
      </div>
    </header>
  );
};

export default Navbar;