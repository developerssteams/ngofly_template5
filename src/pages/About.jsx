import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function About() {
  const ref = usePage("about");
  return (
    <div ref={ref} data-page="about">
      <section className="ip-ban">
        <img className="ip-banimg" src="/images/volunteer-reading.jpg" alt="" />
        <div className="w">
          <span className="ip-ey" style={{ color: "var(--ban-acc)" }}>
            About us
          </span>
          <h1>Built on trust, run with full transparency</h1>
          <p>Who we are, why we started and how we work.</p>
          <nav className="ip-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <b>About Us</b>
          </nav>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w ip-split ab-story">
          <img
            className="ip-shape"
            src="/images/volunteer-reading.jpg"
            alt="Volunteer reading a book with a group of children"
          />
          <div>
            <span className="ip-ey">Our story</span>
            <h2>Food, shelter and dignity for people who have no one else to turn to</h2>
            <p>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most. We believe giving should
              be simple and honest, so every campaign is verified and every rupee is accounted for.
            </p>
            <p>
              Our team is made up of teachers, homemakers, students and retired professionals who give their time every
              week.
            </p>
            <Link to="/campaigns" className="ip-btn">
              See our campaigns
            </Link>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint">
        <div className="w">
          <div className="ip-grid3 ab-mvv">
            <div className="ip-card">
              <span className="ip-num">01</span>
              <h3>Our mission</h3>
              <p>To make sure no child in our community sleeps hungry or stays out of school.</p>
            </div>
            <div className="ip-card">
              <span className="ip-num">02</span>
              <h3>Our vision</h3>
              <p>A city where every family has food, education and a fair chance to earn.</p>
            </div>
            <div className="ip-card">
              <span className="ip-num">03</span>
              <h3>Our values</h3>
              <p>Honesty, transparency and respect for every person we serve.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="ip-sec">
        <div className="w">
          <div className="ip-head">
            <span className="ip-ey">Why donors trust us</span>
            <h2>Simple, honest giving</h2>
          </div>
          <div className="ip-grid4 ab-trust">
            <div className="ip-card">
              <h3>Verified causes</h3>
              <p>Each campaign is checked before it goes live.</p>
            </div>
            <div className="ip-card">
              <h3>80G tax benefit</h3>
              <p>Instant receipt for your tax deduction.</p>
            </div>
            <div className="ip-card">
              <h3>Live impact updates</h3>
              <p>Photos and reports from the field.</p>
            </div>
            <div className="ip-card">
              <h3>Secure giving</h3>
              <p>Trusted payment gateway, safe checkout.</p>
            </div>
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

export default memo(About);
