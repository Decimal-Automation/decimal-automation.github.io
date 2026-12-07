import { ArrowUpRight, ChevronDown, Factory } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedBlueBackground from "./AnimatedBlueBackground";
import PickingPlacingRobot from "./PickingPlacingRobot";

export default function Hero() {
  return (
    <section className="hero">
      <AnimatedBlueBackground />
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <i /> GLOBAL MANUFACTURING DIGITAL TRANSFORMATION
          </div>
          <h1>
            Make your factory
            <br />
            ready for <em>what's next.</em>
          </h1>
          <p>
            Connect manufacturing strategy, operations, industrial data and AI
            to build intelligent, resilient and high-performing factories.
          </p>
          <div className="hero-actions">
            <Link className="button-white" to="/services">
              Explore our services <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link-white" to="/about">
              Discover Decimal Automation
            </Link>
          </div>
          <div className="hero-proof">
            <span>STRATEGY</span>
            <i /> <span>ENGINEERING</span>
            <i /> <span>INTELLIGENCE</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <PickingPlacingRobot />
          <div className="floating-stat">
            <span className="stat-icon">
              <Factory size={17} />
            </span>
            <div>
              <small>Connected plants</small>
              <b>12 operational sites</b>
            </div>
            <span className="stat-pulse" />
          </div>
        </div>
      </div>
      <a href="#capabilities" className="scroll-cue">
        <span>SCROLL TO EXPLORE</span>
        <ChevronDown size={17} />
      </a>
    </section>
  );
}
