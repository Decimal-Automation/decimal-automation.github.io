import { useState } from "react";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

const ACCESS_KEY = "5e4a1dcc-28f1-4df6-99c1-764ba1579418";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    setStatus("submitting");

    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);
    formData.append("subject", "New Website Enquiry - Decimal Automation");
    formData.append("from_name", "Decimal Automation Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        form.reset();
      } else {
        console.error(result);
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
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
          <input
            type="checkbox"
            name="botcheck"
            tabIndex="-1"
            autoComplete="off"
            style={{ display: "none" }}
          />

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
            <p role="status" style={{ color: "green", marginTop: 12 }}>
              Thank you! Your enquiry has been sent successfully.
            </p>
          )}

          {status === "error" && (
            <p role="alert" style={{ color: "red", marginTop: 12 }}>
              Unable to send your enquiry. Please try again or email
              business@decimal-automation.com directly.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
