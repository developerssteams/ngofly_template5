import { Link, useLocation } from "react-router-dom";
import { useDonor } from "../lib/auth";

// Menu link that gets the "on" class when its page is open.
export function NavA({ to, className, children, ...rest }) {
  const { pathname } = useLocation();
  const on = pathname === to || (to !== "/" && pathname.startsWith(to + "/"));
  const base = (className || "").split(/\s+/).filter((c) => c && c !== "on");
  const cls = [...base, on ? "on" : ""].filter(Boolean).join(" ");
  return (
    <Link to={to} className={cls || undefined} {...rest}>
      {children}
    </Link>
  );
}

// "Login" for visitors, the donor's name once logged in.
export function LoginLink({ className, children, ...rest }) {
  const donor = useDonor();
  return (
    <Link to={donor ? "/dashboard" : "/login"} className={className} {...rest}>
      {donor ? donor.name : children}
    </Link>
  );
}
