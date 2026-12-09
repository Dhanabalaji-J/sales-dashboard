import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const GoogleSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [message, setMessage] = useState("Completing Google sign-in...");

  useEffect(() => {
    let cancelled = false;

    const completeGoogleLogin = async () => {
      const token = searchParams.get("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await API.get("/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (cancelled) return;

        const profile = response.data;
        login(token, {
          id: profile._id || profile.id,
          name: profile.name,
          email: profile.email,
          provider: profile.provider,
        });

        navigate("/", { replace: true });
      } catch (error) {
        console.error("Google sign-in could not load the user profile:", error);
        if (!cancelled) {
          setMessage("Google sign-in could not be completed. Please try again.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          window.setTimeout(() => navigate("/login", { replace: true }), 1800);
        }
      }
    };

    completeGoogleLogin();

    return () => {
      cancelled = true;
    };
  }, [login, navigate, searchParams]);

  return <main className="auth-container"><div className="auth-card"><h2>{message}</h2></div></main>;
};

export default GoogleSuccess;
