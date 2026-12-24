import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { initPage } from "./behaviors";

// Attaches the behaviours of one page to its root element and
// asks the animation layer to scan the freshly mounted page.
export default function usePage(name) {
  const ref = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const off = initPage(name, root, { navigate });
    const t = setTimeout(() => {
      if (window.__fxScan) window.__fxScan();
    }, 30);
    return () => {
      clearTimeout(t);
      if (off) off();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);
  return ref;
}
