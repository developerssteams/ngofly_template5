import { Link } from "react-router-dom";
import { NavA, LoginLink } from "./NavLinks";

export default function Header() {
  return (
    <header className="f-hd">
      <div className="w">
        <Link to="/" className="f-b" style={{ fontSize: "18.5px", fontWeight: "700", color: "#4A2C1A" }}>
          Umang{" "}
          <span className="f-hw" style={{ fontSize: "23.5px", color: "#8A5A00" }}>
            Care
          </span>
        </Link>
        <nav>
          <NavA to="/">Home</NavA>
          <NavA to="/about">About Us</NavA>
          <NavA to="/campaigns">Campaigns</NavA>
          <NavA to="/gallery">Gallery</NavA>
          <NavA to="/documents">Documents</NavA>
          <NavA to="/contact">Contact</NavA>
        </nav>
        <LoginLink style={{ fontWeight: "700", padding: "12px 4px" }}>Login</LoginLink>
        <Link to="/campaigns" className="f-btn" style={{ minHeight: "44px" }}>
          Donate Now
        </Link>
      </div>
    </header>
  );
}
