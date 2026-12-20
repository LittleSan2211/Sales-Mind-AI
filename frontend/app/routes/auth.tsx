import { Link, Outlet, useLocation } from "react-router";

import "../style/local/auth.css";
import { use } from "react";

export default function auth() {
  let location = useLocation();
  let isRegister = location.pathname.includes("register");

  return (
    <>
      <section className="auth">
        <div className="auth-bar">
          <h1>SalesMindAI</h1>
          <button className="g-btn g-btn-primary l-hero-btn">
            <Link to="/">← Back to Home</Link>
          </button>
        </div>
        <div className="auth-section">
          <div className="bg-img">
            <img src="/images/login1.png" />
          </div>
          {/* Left Side Dynamic Text Content Overlay */}
          <div className="auth-hero-content">
            <p className="auth-tagline">
              Smarter Sales. Stronger Businesses. A Brighter Tomorrow.
            </p>

            <h1 className="auth-heading">
              <p className="p1">Turn your </p>
              <p className="p2">sales data into </p>
              <span className="text-highlight">real growth.</span>
            </h1>

            <p className="auth-description">
              SalesMind AI helps businesses forecast demand, detect anomalies,
              optimize inventory, and uncover insights — all in one intelligent
              platform.
            </p>

            <blockquote className="auth-quote">
              "Data is just the beginning. Intelligence is what drives growth."
            </blockquote>
          </div>
          {/* Dynamic Outlet with Transition Wrapper */}
          <div className={`auth-subsections ${isRegister ? "mode-register" : "mode-login"}`}>
            <Outlet />
          </div>
        </div>
      </section>
    </>
  );
}
