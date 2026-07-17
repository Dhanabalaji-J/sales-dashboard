import { useEffect } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const GoogleSuccess = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [searchParams] = useSearchParams();

  useEffect(() => {

    const token = searchParams.get("token");

    if (token) {

      login(token);

      navigate("/");

    } else {

      navigate("/login");

    }

  }, []);

  return <h2>Signing you in...</h2>;

};

export default GoogleSuccess;