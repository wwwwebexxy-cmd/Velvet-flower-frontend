import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "auto", block: "start" });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;
