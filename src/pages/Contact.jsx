import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Contact() {
  const ref = usePage("contact");
  return (
    <div ref={ref} data-page="contact">
      <section className="ip-ban">
        <img className="ip-banimg" src="/images/outdoor-class.jpg" alt="" />
        <div className="w">
          <span className="ip-ey" style={{ color: "var(--ban-acc)" }}>
            Contact
          </span>
          <h1>We would love to hear from you</h1>
          <p>Questions about a campaign, a donation or volunteering? Write to us.</p>
          <nav className="ip-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <b>Contact</b>
          </nav>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w ip-split ct-top" style={{ alignItems: "flex-start" }}>
          <div>
            <span className="ip-ey">Get in touch</span>
            <h2>Visit, call or write to us</h2>
            <div className="ip-info">
              <div className="ip-card">
                <b>Address</b>
                <p>Office address, Jaipur, Rajasthan 302001</p>
              </div>
              <div className="ip-card">
                <b>Phone</b>
                <p>+91 98XXX XXXXX</p>
              </div>
              <div className="ip-card">
                <b>Email</b>
                <p>info@yourngo.org</p>
              </div>
              <div className="ip-card">
                <b>Office hours</b>
                <p>Monday to Saturday, 10 am to 6 pm</p>
              </div>
            </div>
          </div>
          <form className="ip-card ip-form" data-contact="">
            <h3>Send us a message</h3>
            <label>
              Full name
              <input type="text" required placeholder="Your name" />
            </label>
            <label>
              Email address
              <input type="email" required placeholder="name@email.com" />
            </label>
            <label>
              Phone number
              <input type="tel" placeholder="+91" />
            </label>
            <label>
              Message
              <textarea rows="4" required placeholder="How can we help?" />
            </label>
            <button type="submit" className="ip-btn">
              Send message
            </button>
            <p className="ip-note" data-contact-note="" hidden>
              This is a design preview, so the message was not sent. The form will work in the final website.
            </p>
          </form>
        </div>
      </section>
      <section className="ip-sec ip-tint">
        <div className="w">
          <div className="ip-map">
            <div className="ip-card">
              <b>Find us on the map</b>
              <p>Office address, Jaipur, Rajasthan 302001</p>
              <span className="ip-note">Google map goes here</span>
            </div>
          </div>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w" style={{ maxWidth: "860px" }}>
          <div className="ip-head">
            <span className="ip-ey">FAQs</span>
            <h2>Questions donors often ask</h2>
          </div>
          <div className="ct-faq-list">
            <details className="ip-faq">
              <summary>
                <span style={{ flex: "1" }}>Will I get an 80G receipt for my donation?</span>
              </summary>
              <p>Yes. An 80G receipt is sent to your email after every successful donation.</p>
            </details>
            <details className="ip-faq">
              <summary>
                <span style={{ flex: "1" }}>How do I know my donation reached the cause?</span>
              </summary>
              <p>Every campaign shares photos and updates from the field with its donors.</p>
            </details>
            <details className="ip-faq">
              <summary>
                <span style={{ flex: "1" }}>Can I cancel my monthly donation?</span>
              </summary>
              <p>Yes. A monthly plan can be changed or cancelled at any time.</p>
            </details>
            <details className="ip-faq">
              <summary>
                <span style={{ flex: "1" }}>Which payment methods are accepted?</span>
              </summary>
              <p>UPI, debit and credit cards, and net banking through a secure payment gateway.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="ip-cta">
        <div className="w">
          <h2>Your support can change someone's today.</h2>
          <Link to="/campaigns" className="ip-btn">
            Donate to a campaign
          </Link>
        </div>
      </section>
    </div>
  );
}

export default memo(Contact);
