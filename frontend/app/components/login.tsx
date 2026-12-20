import { useState } from "react";
import axios from "axios";

import "../style/local/LoginView.css";
import { Link, useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const Navigate = useNavigate();

  // Form Submit Handler Function
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault(); // prevent page reloading
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8000/api/v1/auth/login",
        {
          email: email,
          password: password,
        },
      );
      localStorage.setItem("token", response.data.access_token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      const userRole = response.data.user.role;
      if (userRole === "admin") {
        Navigate("/admin_dashboard");
      } else {
        Navigate("/dashboard");
      }
    } catch (err: any) {
      if (err.response) {
        setError(err.response.data.detail || "Invalid email or password");
      } else {
        setError("Network error: Backend server is not reachable");
      }
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <section className="login">
        {/* Side Floating Error Badge / Icon */}
        {error && (
          <div className="login-side-error">
            <span className="error-icon">⚠️</span>
            <p className="error-text">{error}</p>
          </div>
        )}
        <h2 className="g-heading login-heading">Welcome Back 👋</h2>
        <p className="g-subheading login-subheading">
          Sign in to continue to SalesMind AI
        </p>
        <form className="login-form" onSubmit={handleLogin}>
          <label className="g-label">Email </label>
          <input
            type="email"
            name="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="QueenMedusa@1952425.1191919"
            className="login-field"
            required
          />
          <label className="g-label">Password</label>
          <input
            type="password"
            name="Password"
            value={password}
            onChange={(p) => setPassword(p.target.value)}
            placeholder="Enter your password"
            className="login-field"
            required
          />
          <div className="login-actions">
            <p className="g-options local-options">
              <input type="checkbox" />
              Remember me
            </p>
            <p className="g-options local-options">Forgot password ?</p>
          </div>
          {/* <p>────────────── or ─────────────────</p> */}
          <button className="g-btn g-btn-secondary" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
        <p className="login-divider">
          ─────────── or continue with ───────────
        </p>
        <button type="button" className="g-btn g-btn-primary">Google</button>
        <p className="login-end">
          Don't Have an account? <span><Link to="/auth/register">Create account</Link></span>
        </p>
      </section>
    </>
  );
}
