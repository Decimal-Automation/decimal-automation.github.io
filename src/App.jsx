import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Approach from "./pages/Approach";
import Offerings from "./pages/Offerings";
import Contact from "./pages/Contact";
import Preloader from "./components/Preloader";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

function MotionEffects() {
  const location = useLocation();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    document.body.classList.add("motion-enabled");

    const groups = [
      { selector: ".hero-copy, .inner-hero > *", className: "reveal--text" },
      { selector: ".hero-visual, .network-visual", className: "reveal--scale" },
      {
        selector: ".section-heading, .dashboard-showcase-copy",
        className: "reveal--wipe",
      },
      {
        selector:
          ".capability, .catalogue-card, .offerings-page-grid article, .engagement-grid article, .about-pillars article",
        className: "reveal--card",
      },
      {
        selector: ".outcome-items article, .offering-row, .contact-layout > *",
        className: "reveal--slide",
      },
      { selector: ".dashboard-showcase-visual", className: "reveal--depth" },
      { selector: ".network-node", className: "reveal--pop" },
      {
        selector:
          ".contact-banner-content, .footer-brand-block, .footer-links, .footer-contact-details a",
        className: "reveal--soft",
      },
      { selector: ".positioning > div", className: "reveal--rise" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );

    groups.forEach(({ selector, className }) => {
      document.querySelectorAll(selector).forEach((element, index) => {
        element.classList.add("reveal-item", className);
        element.style.setProperty(
          "--reveal-delay",
          `${Math.min(index % 4, 3) * 90}ms`,
        );
        observer.observe(element);
      });
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <Preloader />
      <ScrollToTop />
      <Navbar />
      <MotionEffects />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/approach" element={<Approach />} />
        <Route path="/offerings" element={<Offerings />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />
    </>
  );
}
