import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

export default function Contact(){
  return <main className="inner-page">
    <section className="inner-hero contact-page-hero">
      <div className="eyebrow dark">START A CONVERSATION <span>CONTACT</span></div>
      <h1>Let's shape the future of <em>your factory.</em></h1>
      <p>Tell us where you are on your manufacturing transformation journey. Let's explore what comes next.</p>
    </section>
    <section className="contact-layout">
      <div>
        <h2>Talk to Decimal Automation</h2>
        <p>Connect with our team to discuss your manufacturing strategy, digital factory priorities or technology challenges.</p>
        <a className="contact-detail" href="mailto:business@decimal-automation.com"><Mail/><span>Business enquiries<br/><b>business@decimal-automation.com</b></span></a>
        <a className="contact-detail" href="tel:+919840451019"><Phone/><span>Call us<br/><b>+91 9840451019</b></span></a>
        <div className="contact-detail"><MapPin/><span>Location<br/><b>Chennai, Tamil Nadu</b></span></div>
      </div>
      <form onSubmit={e=>{e.preventDefault();alert('Thanks for your enquiry. Connect a form service to receive submissions.')}}>
        <label>Name<input required placeholder="Your name"/></label>
        <label>Work email<input required type="email" placeholder="you@company.com"/></label>
        <label>Company<input placeholder="Company name"/></label>
        <label>How can we help?<textarea rows="4" placeholder="Tell us about your priorities"/></label>
        <button className="button-blue" type="submit">Send enquiry <ArrowUpRight size={17}/></button>
      </form>
    </section>
  </main>;
}
