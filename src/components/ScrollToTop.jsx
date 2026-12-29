import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
      window.__lenis.resize();
      ScrollTrigger?.refresh?.();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
