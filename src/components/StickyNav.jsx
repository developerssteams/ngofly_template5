import { useEffect, useState } from "react";

// Keeps the menu fixed at the top while the page scrolls.
// The "stuck" class adds a soft shadow once the page has moved.
export default function StickyNav({ children }) {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className={"sticky-nav" + (stuck ? " stuck" : "")}>{children}</div>;
}
