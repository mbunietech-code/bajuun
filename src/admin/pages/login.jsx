import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, AlertCircle } from "lucide-react";
import { apiLogin } from "../api.js";
import "../css/login.css";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Tafadhali jaza username na password.");
      return;
    }

    setLoading(true);

    try {
      const data = await apiLogin(username.trim(), password);

      localStorage.setItem("bajuun_admin_token", data.token);
      localStorage.setItem("bajuun_admin_user", JSON.stringify(data.user));
      localStorage.setItem("bajuun_admin_logged_in", "true");

      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">CMS</div>

        <div className="login-heading">
          <h1>Karibu tena</h1>
          <p>Ingia ili udhibiti site yako.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              className="login-input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              autoComplete="username"
            />
          </div>

          <div className="login-field">
            <label htmlFor="login-password">Password</label>
            <div className="login-password-wrap">
              <input
                id="login-password"
                className="login-input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="login-error">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? "Inaingia..." : "Login"}
          </button>
        </form>

        <p className="login-footer">
          <Lock size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
          Default: admin / admin123 ·{" "}
          <Link to="/">Rudi kwenye site</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;