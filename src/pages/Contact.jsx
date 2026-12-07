import { useState } from "react";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.target;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/business@decimal-automation.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };
  return (
    <main className="inner-page">
      <section className="inner-hero contact-page-hero">
        <div className="eyebrow dark">
          START A CONVERSATION <span>CONTACT</span>
        </div>

        <h1>
          Let's shape the future of <em>your factory.</em>
        </h1>

        <p>
          Tell us where you are on your manufacturing transformation journey.
          Let's explore what comes next.
        </p>
      </section>

      <section className="contact-layout">
        <div>
          <h2>Talk to Decimal Automation</h2>

          <p>
            Connect with our team to discuss your manufacturing strategy,
            digital factory priorities or technology challenges.
          </p>

          <a
            className="contact-detail"
            href="mailto:business@decimal-automation.com"
          >
            <Mail />
            <span>
              Business enquiries
              <br />
              <b>business@decimal-automation.com</b>
            </span>
          </a>

          <a className="contact-detail" href="tel:+919840451019">
            <Phone />
            <span>
              Call us
              <br />
              <b>+91 9840451019</b>
            </span>
          </a>

          <div className="contact-detail">
            <MapPin />
            <span>
              Location
              <br />
              <b>Chennai, Tamil Nadu</b>
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Email configuration */}
          <input
            type="hidden"
            name="_subject"
            value="New Website Enquiry - Decimal Automation"
          />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          {/* Honeypot field to reduce spam */}
          <input type="text" name="_honey" style={{ display: "none" }} />

          {/* Form fields */}
          <label>
            Name
            <input type="text" name="name" required placeholder="Your name" />
          </label>

          <label>
            Work email
            <input
              type="email"
              name="email"
              required
              placeholder="you@company.com"
            />
          </label>

          <label>
            Company
            <input type="text" name="company" placeholder="Company name" />
          </label>

          <label>
            How can we help?
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Tell us about your priorities"
            />
          </label>

          <button
            className="button-blue"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send enquiry"}
            <ArrowUpRight size={17} />
          </button>

          {status === "success" && (
            <p style={{ color: "green", marginTop: "12px" }}>
              Thank you! Your enquiry has been sent.
            </p>
          )}

          {status === "error" && (
            <p style={{ color: "red", marginTop: "12px" }}>
              Something went wrong. Please email us directly at{" "}
              business@decimal-automation.com.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
