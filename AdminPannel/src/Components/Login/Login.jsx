
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiBookOpen,
  FiCheckCircle,
  FiStar,
  FiAlertCircle,
} from "react-icons/fi";
import logo from "../../assets/logo.png";
import "./Login.css";

const API_URL = import.meta.env.VITE_API_URL || "";
const AUTH_KEY = "isAdminAuthenticated";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const timerRef = useRef(null);

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
    rememberMe: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const destination =
    location.state?.from?.pathname &&
    location.state.from.pathname !== "/login"
      ? location.state.from.pathname
      : "/admin";

  useEffect(() => {
    if (
      sessionStorage.getItem(AUTH_KEY) === "true" ||
      localStorage.getItem(AUTH_KEY) === "true"
    ) {
      navigate(destination, { replace: true });
    }

    return () => clearTimeout(timerRef.current);
  }, [navigate, destination]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setInfo("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || success) return;

    const identifier = formData.identifier.trim();
    const password = formData.password;

    if (!identifier || !password) {
      setError("Please enter your username and password.");
      return;
    }

    setLoading(true);
    setError("");
    setInfo("");

    try {
      const response = await fetch(`${API_URL}/auth/admin-login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier,
          password,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        setError(
          result.message || "Invalid login credentials. Please try again."
        );
        return;
      }

      sessionStorage.setItem(AUTH_KEY, "true");

      if (formData.rememberMe) {
        localStorage.setItem(AUTH_KEY, "true");
      } else {
        localStorage.removeItem(AUTH_KEY);
      }

      // Store the server-issued token if your backend returns one.
      if (result.token) {
        sessionStorage.setItem("adminToken", result.token);

        if (formData.rememberMe) {
          localStorage.setItem("adminToken", result.token);
        }
      }

      setSuccess(true);

      timerRef.current = setTimeout(() => {
        navigate(destination, { replace: true });
      }, 1000);
    } catch (err) {
      setError(
        "Unable to connect to the server. Please check your connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setError("");
    setInfo(
      "Please contact your school administrator to reset your password."
    );
  };

  return (
    <div className="LSS-login-page">
      {/* Decorative background */}
      <div className="LSS-bg-circle LSS-bg-circle-one" />
      <div className="LSS-bg-circle LSS-bg-circle-two" />
      <div className="LSS-bg-circle LSS-bg-circle-three" />

      {/* Success overlay */}
      {success && (
        <div className="LSS-success-overlay">
          <div className="LSS-success-card">
            <div className="LSS-success-icon">
              <FiCheckCircle />
            </div>
            <h2>Welcome Back!</h2>
            <p>Preparing your school dashboard...</p>
            <div className="LSS-success-progress">
              <span />
            </div>
          </div>
        </div>
      )}

      <div className={`LSS-login-wrapper ${success ? "LSS-blurred" : ""}`}>
        {/* LEFT BRAND SECTION */}
        <section className="LSS-brand-panel">
          <div className="LSS-brand-top">
            <div className="LSS-brand-logo-wrap">
              <img src={logo} alt="Miss Jessi Logo" />
            </div>

            <div className="LSS-brand-name">
              <h2>LearningStepSchool</h2>
              <span>ADMINISTRATION PORTAL</span>
            </div>
          </div>

          <div className="LSS-brand-main">
            <div className="LSS-brand-tag">
              <FiStar />
              SMART SCHOOL MANAGEMENT
            </div>

            <h1>
              Empowering
              <br />
              <span>Every Learning</span>
              <br />
              Journey.
            </h1>

            <p>
              A smarter way to manage your school, connect with teachers,
              organize students and make every school day more productive.
            </p>

            <div className="LSS-feature-list">
              <div className="LSS-feature-item">
                <span><FiBookOpen /></span>
                <div>
                  <strong>Academic Management</strong>
                  <small>Everything organized in one place.</small>
                </div>
              </div>

              <div className="LSS-feature-item">
                <span><FiShield /></span>
                <div>
                  <strong>Secure Administration</strong>
                  <small>Designed for reliable school operations.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="LSS-brand-footer">
            <span className="LSS-footer-dot" />
            Your School. Your Progress. Your Future.
          </div>
        </section>

        {/* RIGHT LOGIN SECTION */}
        <section className="LSS-form-panel">
          <div className="LSS-mobile-logo">
            <img src={logo} alt="Miss Jessi Logo" />
            <span>LearningStepSchool</span>
          </div>

          <div className="LSS-form-content">
            <div className="LSS-welcome-icon">
              <FiShield />
            </div>

            <div className="LSS-form-heading">
              <span className="LSS-heading-eyebrow">
                ADMINISTRATOR ACCESS
              </span>
              <h2>Welcome Back!</h2>
              <p>Sign in to access your school dashboard.</p>
            </div>

            {error && (
              <div className="LSS-message LSS-error" role="alert">
                <FiAlertCircle />
                <span>{error}</span>
              </div>
            )}

            {info && (
              <div className="LSS-message LSS-info" role="status">
                <FiShield />
                <span>{info}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="LSS-login-form">
              <div className="LSS-field">
                <label htmlFor="lss-identifier">Username or Email</label>
                <div className="LSS-input-box">
                  <FiMail className="LSS-input-icon" />
                  <input
                    id="lss-identifier"
                    type="text"
                    name="identifier"
                    placeholder="Enter your username or email"
                    value={formData.identifier}
                    onChange={handleChange}
                    autoComplete="username"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              <div className="LSS-field">
                <label htmlFor="lss-password">Password</label>
                <div className="LSS-input-box">
                  <FiLock className="LSS-input-icon" />
                  <input
                    id="lss-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    disabled={loading}
                    required
                  />

                  <button
                    type="button"
                    className="LSS-password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="LSS-form-options">
                <label className="LSS-remember">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className="LSS-forgot"
                  onClick={handleForgotPassword}
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="LSS-submit-btn"
                disabled={loading || success}
              >
                {loading ? (
                  <>
                    <span className="LSS-spinner" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In to Dashboard
                    <FiArrowRight />
                  </>
                )}
              </button>
            </form>

            <div className="LSS-secure-note">
              <FiShield />
              <span>Your administrator access is protected.</span>
            </div>
          </div>

          <div className="LSS-form-bottom">
            <span>© {new Date().getFullYear()} LearningStepSchool</span>
            <span>Admin Portal</span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
