import { NavBar } from "../components/NavBar";
import { FooterView } from "../components/FooterView";

import "../style/local/HomeView.css";
// import "../style/global/variables.css";

export default function Home() {
  return (
    <>
      <NavBar />

      <section className="l-hero-section">
        <p className="l-hero-badge">
          ✦ AI-Powered Sales Intelligence
        </p>

        <div className="l-hero-heading">
          <h1>
            Predict Tomorrow And <br />
            Optimize Today.
            <br />
            Make Smarter Sales Decisions.
          </h1>
        </div>

        <p className="l-hero-description">
          SalesMind AI combines sales forecasting, anomaly detection,and
          inventory optimization
          <br />
          to help businesses predict demand, reduce stockouts, and make
          data-driven decisions with confidence.
        </p>

        <div className="l-hero-actions">
          <button className="g-btn g-btn-primary l-hero-btn">
            Get Started →
          </button>

          <button className="g-btn g-btn-secondary l-hero-btn">
            View Demo ◉
          </button>
          
        </div>
      </section>

      {/* Advanced Analytical Capabilities */}

      <section className="l-capabilities" id="features">
        <div className="l-capabilities-header">
          <h2>Advanced Analytical Capabilities</h2>

          <p>
            The tools you need to forecast, optimize, and secure your supply
            chain.
          </p>
        </div>

        <div className="l-capabilities-grid">
          <div className="g-card l-capability-card">
            <div className="l-capability-icon">📈</div>

            <h3>Forecasting</h3>

            <p>
              Predictive modeling powered by machine learning to project future
              sales trends with high accuracy intervals.
            </p>
          </div>

          <div className="g-card l-capability-card">
            <div className="l-capability-icon">⚠️</div>

            <h3>Anomaly Detection</h3>

            <p>
              Real-time scanning of your operational data streams to identify
              outliers, fraud, or supply chain disruptions the millisecond they
              occur.
            </p>
          </div>

          <div className="g-card l-capability-card">
            <div className="l-capability-icon">📦</div>

            <h3>Inventory AI</h3>

            <p>
              Optimize stock levels dynamically. Prevent stockouts and reduce
              holding costs.
            </p>
          </div>

          <div className="g-card l-capability-card">
            <div className="l-capability-icon">🏪</div>

            <h3>Festival Events</h3>

            <p>
              Factor in national and regional events into your demand planning
              automatically.
            </p>
          </div>

          <div className="g-card l-capability-card">
            <div className="l-capability-icon">▦</div>

            <h3>Dashboard Analytics</h3>

            <p>
              A highly customizable Deep Glass interface providing real-time
              operational oversight.
            </p>
          </div>

          <div className="g-card l-capability-card">
            <div className="l-capability-icon">✥</div>

            <h3>API Integration</h3>

            <p>
              Connect SalesMind AI directly to your existing ERP, CRM, and
              logistics platforms. Our RESTful architecture ensures your data
              remains synced, secure, and ready for deep analysis.
            </p>
          </div>
        </div>
      </section>

      {/* Intelligent Pipeline */}

      <section className="l-pipeline-section" id="how-it-works">
        <div className="l-pipeline-header">
          <h2>Intelligent Pipeline</h2>

          <p>Three steps from raw data to actionable foresight.</p>
        </div>

        <div className="l-pipeline-steps">
          <div className="l-pipeline-line" />

          <div className="l-pipeline-step">
            <div className="l-pipeline-number">1</div>

            <h3>Connect Data</h3>

            <p>
              Ingest historical sales, inventory levels, and external market
              factors.
            </p>
          </div>

          <div className="l-pipeline-step">
            <div className="l-pipeline-number">2</div>

            <h3>AI Analysis</h3>

            <p>
              Our deep learning models identify patterns, anomalies, and
              seasonal trends.
            </p>
          </div>

          <div className="l-pipeline-step">
            <div className="l-pipeline-number">3</div>

            <h3>Actionable Insights</h3>

            <p>
              Receive automated forecasts and alerts directly in your
              dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}

      <section className="l-pricing-section" id="pricing">
        <div className="l-pricing-header">
          <h2>Transparent Pricing</h2>

          <p>Scalable intelligence for operations of all sizes.</p>
        </div>

        <div className="l-pricing-grid">
          {/* Starter */}

          <div className="g-card l-pricing-card">
            <h3>Starter</h3>

            <p className="l-pricing-description">
              For growing retail teams.
            </p>

            <div className="l-pricing-price">
              $499<span>/mo</span>
            </div>

            <ul>
              <li>✓ Up to 10K SKUs</li>
              <li>✓ Basic Forecasting</li>
              <li>✓ Anomaly Detection</li>
            </ul>

            <button className="g-btn g-btn-secondary l-pricing-btn">
              Start Free Trial
            </button>
          </div>

          {/* Professional */}

          <div className="g-card l-pricing-card l-pricing-card-popular">
            <div className="l-pricing-badge">
              Most Popular
            </div>

            <h3>Professional</h3>

            <p className="l-pricing-description">
              For mid-market supply chains.
            </p>

            <div className="l-pricing-price">
              $999<span>/mo</span>
            </div>

            <ul>
              <li>✓ Up to 100K SKUs</li>
              <li>✓ Advanced Forecasting</li>
              <li>✓ Real-time Anomaly Detection</li>
              <li>✓ API Access</li>
            </ul>

            <button className="g-btn g-btn-primary l-pricing-btn">
              Start Free Trial
            </button>
          </div>

          {/* Enterprise */}

          <div className="g-card l-pricing-card">
            <h3>Enterprise</h3>

            <p className="l-pricing-description">
              Custom solutions for global orgs.
            </p>

            <div className="l-pricing-price">
              Custom
            </div>

            <ul>
              <li>✓ Unlimited SKUs</li>
              <li>✓ Custom Model Training</li>
              <li>✓ Dedicated Support Manager</li>
              <li>✓ On-Premise Deployment Options</li>
            </ul>

            <button className="g-btn g-btn-secondary l-pricing-btn">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      <FooterView />
    </>
  );
}