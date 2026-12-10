import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

const GoogleSuccess = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState("Signing you in...");

  useEffect(() => {
    let active = true;

    const completeGoogleLogin = async () => {
      const token = searchParams.get("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        // Store the token before requesting the authenticated profile.
        login(token);

        const response = await API.get("/auth/profile");

        if (!active) return;

        login(token, {
          id: response.data._id,
          name: response.data.name,
          email: response.data.email,
          provider: response.data.provider,
        });

        // Remove the token from the visible URL after successful login.
        navigate("/", { replace: true });
      } catch (error) {
        console.error("Google login could not be completed:", error);
        if (!active) return;

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setMessage("Google sign-in failed. Please try again.");
        navigate("/login", { replace: true });
      }
    };

    completeGoogleLogin();

    return () => {
      active = false;
    };
  }, [login, navigate, searchParams]);

  return <h2>{message}</h2>;
};

export default GoogleSuccess;
