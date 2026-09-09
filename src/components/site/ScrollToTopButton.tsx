import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(24);
  const [rightOffset, setRightOffset] = useState(24);

  useEffect(() => {
    const updatePosition = () => {
      // 1. Show button when scrolled down more than 200px
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }

      // 2. Footer avoidance: keep button strictly above footer top
      const footer = document.querySelector("footer");
      if (footer) {
        const rect = footer.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        if (rect.top < viewportHeight) {
          const overlap = viewportHeight - rect.top;
          setBottomOffset(overlap + 24);
        } else {
          setBottomOffset(24);
        }
      }

      // 3. Side navbar adjustment: measure exact left edge of desktop vertical nav
      // so button ALWAYS floats cleanly to the LEFT of the vertical menu bar
      const navEl = document.querySelector('nav[aria-label="Primary"]');
      if (navEl && window.innerWidth >= 768) {
        const navRect = navEl.getBoundingClientRect();
        if (navRect.width > 0) {
          const distanceFromRight = window.innerWidth - navRect.left;
          // Add 36px gap so button sits completely outside the vertical menu panel
          setRightOffset(distanceFromRight + 36);
        } else {
          setRightOffset(24);
        }
      } else {
        setRightOffset(24);
      }
    };

    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    // Initial check + periodic check during nav collapse/expand CSS transition
    updatePosition();
    const interval = setInterval(updatePosition, 100);

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      title="Scroll to top"
      style={{
        bottom: `${bottomOffset}px`,
        right: `${rightOffset}px`,
      }}
      className="fixed z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[var(--paper)] text-[var(--ink)] border-2 md:border-[2.5px] border-[var(--ink)] shadow-[4px_4px_0_0_var(--ink)] hover:bg-[var(--coral)] hover:text-white hover:shadow-[5px_5px_0_0_var(--ink)] active:translate-x-[1px] active:translate-y-[1px] transition-all duration-300 ease-out flex items-center justify-center cursor-pointer group"
    >
      <ArrowUp className="w-7 h-7 md:w-8 md:h-8 stroke-[3] transition-transform duration-150 group-hover:-translate-y-0.5" />
    </button>
  );
}
