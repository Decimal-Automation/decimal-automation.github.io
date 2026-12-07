import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import decimalLogo from "../assets/decimal-automation-logo.png";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <div className="footer-logo-glass">
            <Link to="/" className="brand brand-footer">
              <img
                className="brand-logo footer-logo"
                src={decimalLogo}
                alt="Decimal Automation"
              />
            </Link>
          </div>
          <p>Enabling Intelligent Manufacturing.</p>
          <div className="footer-contact-details">
            <a href="mailto:business@decimal-automation.com">
              <Mail size={15} />
              business@decimal-automation.com
            </a>
            <a href="tel:+919840451019">
              <Phone size={15} />
              +91 9840451019
            </a>
            <span>
              <MapPin size={15} />
              Chennai, Tamil Nadu, India
            </span>
          </div>
        </div>
        <div className="footer-links">
          <Link to="/services">Services</Link>
          <Link to="/offerings">Offerings</Link>
          <Link to="/approach">How we engage</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <Link className="footer-contact" to="/contact">
          Start a conversation <ArrowUpRight />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>GLOBAL MANUFACTURING DIGITAL TRANSFORMATION</span>
        <span>© {new Date().getFullYear()} DECIMAL AUTOMATION</span>
      </div>
    </footer>
  );
}
