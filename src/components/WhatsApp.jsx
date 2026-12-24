import { Link } from "react-router-dom";

export default function WhatsApp() {
  return (
    <Link to="/contact" className="wa" aria-label="Chat with us on WhatsApp">
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z"></path>
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-1.9-1-.8.8c-1-.4-1.9-1.300-2.300-2.300l.8-.8-1-1.900L9 9.500z"></path>
      </svg>
    </Link>
  );
}
