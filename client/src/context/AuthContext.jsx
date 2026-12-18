import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import API from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const validateSavedSession = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        localStorage.removeItem("user");
        if (active) {
          setUserToken(null);
          setUser(null);
          setLoading(false);
        }
        return;
      }

      try {
        // A stored token is not trusted until the API verifies it.
        const response = await API.get("/auth/profile");

        if (!active) return;

        const verifiedUser = response.data;
        if (!verifiedUser?._id || !verifiedUser?.email) {
          throw new Error("The server returned an invalid user profile.");
        }

        const userData = {
          id: verifiedUser._id,
          name: verifiedUser.name,
          email: verifiedUser.email,
          provider: verifiedUser.provider,
        };

        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        setUserToken(token);
      } catch (error) {
        if (!active) return;

        // Expired, invalid, or deleted-account sessions must sign in again.
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUserToken(null);
        setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    validateSavedSession();

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback((token, userData) => {
    localStorage.setItem("token", token);

    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
    } else {
      localStorage.removeItem("user");
      setUser(null);
    }

    setUserToken(token);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUserToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((userData) => {
    if (!userData) return;
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }, []);

  const value = useMemo(
    () => ({ userToken, user, loading, login, logout, updateUser }),
    [userToken, user, loading, login, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
