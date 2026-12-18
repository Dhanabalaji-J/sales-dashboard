import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import "./Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);
      const response = await API.post("/auth/login", formData);
      login(response.data.token, response.data.user);
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't sign you in. Check your email and password, then try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    const apiBase = import.meta.env.VITE_API_URL || "/api";
    window.location.href = `${apiBase}/auth/google`;
  };

  return (
    <main className="auth-container login-container">
      <div className="login-orb login-orb-one" />
      <div className="login-orb login-orb-two" />

      <section className="login-shell" aria-label="SalesDashboard sign in">
        <aside className="login-showcase">
          <div className="login-brand">
            <span className="login-brand-mark"><BarChart3 size={23} /></span>
            <span>SalesDashboard</span>
          </div>

          <div className="login-showcase-copy">
            <span className="login-kicker"><Sparkles size={14} /> CLARITY FOR EVERY SALE</span>
            <h1>Make every<br /><span>number count.</span></h1>
            <p>Bring your sales, trends and business performance together in one clear view.</p>
          </div>

          <div className="login-insight-card">
            <div className="login-insight-icon"><BarChart3 size={19} /></div>
            <div>
              <strong>Your business, in focus</strong>
              <span>Insights that move you forward</span>
            </div>
            <ArrowRight size={17} />
          </div>

          <div className="login-showcase-footer">
            <ShieldCheck size={15} />
            <span>Secure access to your workspace</span>
          </div>
        </aside>

        <section className="login-form-panel">
          <div className="login-form-heading">
            <span className="login-mobile-brand"><BarChart3 size={17} /> SalesDashboard</span>
            <span className="login-kicker">YOUR WORKSPACE AWAITS</span>
            <h2>Sign in</h2>
            <p>Enter your details to continue to your dashboard.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </label>

            <label className="login-field">
              <span>Password</span>
              <div className="login-password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
                <button
                  className="login-password-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <button className="login-submit" type="submit" disabled={loading}>
              {loading ? (
                <><LoaderCircle className="login-spinner" size={18} /> Signing you in...</>
              ) : (
                <>Continue to dashboard <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <div className="login-divider"><span>OR CONTINUE WITH</span></div>

          <button className="login-google" type="button" onClick={handleGoogleLogin}>
            <span className="login-google-g">G</span>
            Continue with Google
          </button>

          <p className="login-signup">
            New to SalesDashboard? <Link to="/register">Create an account <ArrowRight size={14} /></Link>
          </p>

          <p className="login-privacy"><ShieldCheck size={13} /> Your account and business data stay protected.</p>
        </section>
      </section>
    </main>
  );
};

export default Login;
