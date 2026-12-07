import { ArrowUpRight, Activity, Gauge, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import dashboardImage from "../assets/manufacturing-intelligence-dashboard.webp";

export default function DashboardShowcase() {
  return (
    <section className="dashboard-showcase">
      <div className="dashboard-showcase-copy">
        <span className="eyebrow dark">MANUFACTURING INTELLIGENCE</span>
        <h2>
          Every plant signal.
          <br />
          <em>One clear picture.</em>
        </h2>
        <p>
          Bring production, equipment, quality and energy performance into one
          connected view. Turn real-time plant data into decisions your teams
          can act on.
        </p>
        <div className="dashboard-showcase-points">
          <span>
            <Activity size={16} /> Live operational visibility
          </span>
          <span>
            <Gauge size={16} /> Performance at a glance
          </span>
          <span>
            <Zap size={16} /> Faster, data-led decisions
          </span>
        </div>
        <Link to="/services" className="dashboard-showcase-link">
          Explore manufacturing intelligence <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="dashboard-showcase-visual">
        <div className="dashboard-showcase-orbit orbit-a" />
        <div className="dashboard-showcase-orbit orbit-b" />
        <img
          className="dashboard-reference-image"
          src={dashboardImage}
          alt="Manufacturing intelligence dashboard showing plant performance, production output and energy efficiency"
        />
        <div className="dashboard-showcase-tag">
          <i /> PLANT INTELLIGENCE / LIVE
        </div>
      </div>
    </section>
  );
}
