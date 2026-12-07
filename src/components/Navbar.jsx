import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import decimalLogo from "../assets/decimal-automation-logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav-shell">
      <div className="navbar">
        <Link to="/" className="brand" onClick={close}>
          <img
            className="brand-logo"
            src={decimalLogo}
            alt="Decimal Automation"
          />
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={close}>
            Home
          </NavLink>
          <NavLink to="/services" onClick={close}>
            Services
          </NavLink>
          <NavLink to="/offerings" onClick={close}>
            Offerings
          </NavLink>
          <NavLink to="/approach" onClick={close}>
            How we engage
          </NavLink>
          <NavLink to="/about" onClick={close}>
            About
          </NavLink>
        </nav>
        <Link className="nav-cta" to="/contact" onClick={close}>
          Let's talk <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
