import { useEffect } from "react";

/** Applies the 80% page zoom (see .page-zoom-80 in styles.css) only while the calling route is mounted. */
export function usePageZoom() {
  useEffect(() => {
    document.documentElement.classList.add("page-zoom-80");
    return () => {
      document.documentElement.classList.remove("page-zoom-80");
    };
  }, []);
}
