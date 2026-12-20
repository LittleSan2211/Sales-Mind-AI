import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

import "../style/local/LoginView.css"; // Reuse existing UI styles

export default function Register() {
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:8000/api/v1/auth/register", {
        name: name,
        email: email,
        password: password,
      });

      // Account created -> Navigate back to Login inside the same Auth layout
      navigate("/auth/login");
    } catch (err: any) {
      if (err.response) {
        setError(err.response.data.detail || "Registration failed");
      } else {
        setError("Network error: Backend server is not reachable");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login register-card">
      {/* Side Floating Error Badge */}
      {error && (
        <div className="login-side-error">
          <span className="error-icon">⚠️</span>
          <p className="error-text">{error}</p>
        </div>
      )}

      <h2 className="g-heading login-heading">Create Account</h2>
      <p className="g-subheading login-subheading">
        Register as Business Owner to start analyzing sales
      </p>

      <form className="login-form" onSubmit={handleRegister}>
        <div className="form-row" style={{ display: "flex", gap: "12px" }}>
          <div style={{ flex: 1 }}>
            <label className="g-label">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="login-field"
              required
            />
          </div>
          <div style={{ flex: 1 }}>
            <label className="g-label">Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Acme Corp"
              className="login-field"
              required
            />
          </div>
        </div>

        <label className="g-label">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Yuki@domain.com"
          className="login-field"
          required
        />

        <div className="form-row" style={{ display: "flex", gap: "12px" }}>
          <div style={{ flex: 1 }}>
            <label className="g-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"   
              className="login-field"
              required
            />
          </div>
          <div style={{ flex: 1 }}>
            <label className="g-label">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="login-field"
              required
            />
          </div>
        </div>

        <button
          className="g-btn g-btn-primary"
          style={{ marginTop: "16px" }}
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Account →"}
        </button>
      </form>

      <p className="login-divider">─────────── or continue with ───────────</p>
      <button type="button" className="g-btn g-btn-primary">
        Google
      </button>
      <p className="login-end" style={{ marginTop: "16px" }}>
        Already have an account?{" "}
        <Link to="/auth/login" style={{ color: "#3b82f6", cursor: "pointer" }}>
          Sign In
        </Link>
      </p>
    </section>
  );
}
