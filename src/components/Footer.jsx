import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ background: "#2B1A10", color: "#DDC7AE" }}>
      <div className="w ft-g">
        <div>
          <div className="ft-n" style={{ fontFamily: "'Bitter',serif" }}>
            Umang Care Foundation
          </div>
          <p>Food, shelter and dignity for people who have no one else to turn to.</p>
          <p>Facebook · Instagram · YouTube · LinkedIn</p>
        </div>
        <div className="ft-c">
          <b>Explore</b>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/campaigns">Campaigns</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/documents">Documents</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/membership">Membership</Link>
        </div>
        <div className="ft-c">
          <b>Information</b>
          <Link to="/">Privacy Policy</Link>
          <Link to="/">Terms and Conditions</Link>
          <Link to="/">Refund Policy</Link>
          <Link to="/">80G and Tax Benefit</Link>
        </div>
        <div className="ft-c">
          <b>Get in touch</b>
          <span>Office address, Jaipur, Rajasthan 302001</span>
          <span>+91 98XXX XXXXX</span>
          <span>info@yourngo.org</span>
          <span>Reg. No. XXXXXXXXXX</span>
        </div>
      </div>
      <div className="w ft-b">
        © 2026 Umang Care Foundation. All rights reserved. &nbsp;·&nbsp; We accept UPI, cards and net banking
        &nbsp;·&nbsp; Preview with sample content
      </div>
    </footer>
  );
}
