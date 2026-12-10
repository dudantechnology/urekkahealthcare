import { useEffect, useState } from "react";
import Icon from "./Icon";

/** Thin reading-progress bar at the top plus a back-to-top button. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
      setVisible(doc.scrollTop > 640);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-55 h-0.5">
        <div
          className="h-full bg-gradient-to-r from-brand-400 to-brand-600 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed right-4 bottom-20 z-40 grid h-11 w-11 place-items-center rounded-full border border-ink-200 bg-white/95 text-ink-600 shadow-lift backdrop-blur transition-all duration-300 hover:border-brand-300 hover:text-brand-700 lg:right-6 lg:bottom-6 ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <Icon name="up" className="h-4.5 w-4.5" strokeWidth={2.2} />
      </button>
    </>
  );
}
