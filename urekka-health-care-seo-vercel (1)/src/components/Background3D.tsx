import { useEffect, useRef } from "react";

/**
 * Modern 3D animated site background (11 Dec 2026).
 * Fixed layered scene behind all content: mesh-gradient aurora, glossy
 * floating spheres, tilted rings, glass cubes, soft medical crosses and a
 * perspective grid floor. Pure CSS transforms/opacity — no images, no
 * canvas — so it stays fast on phones. Scroll parallax moves each layer at
 * a different rate (bounded by scroll progress, so shapes never drift away).
 */
export default function Background3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        el.style.setProperty("--bg-p", p.toFixed(4));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="bg3d pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Far layer: aurora mesh + perspective grid floor (slowest) */}
      <div className="bg3d-layer" style={{ transform: "translate3d(0, calc(var(--bg-p, 0) * -36px), 0)" }}>
        <div className="bg3d-aurora bg3d-aurora-a" />
        <div className="bg3d-aurora bg3d-aurora-b" />
        <div className="bg3d-aurora bg3d-aurora-c" />
        <div className="bg3d-grid-floor" />
        <div className="bg3d-dots" />
      </div>

      {/* Mid layer: rings + soft blurred spheres (depth) */}
      <div className="bg3d-layer" style={{ transform: "translate3d(0, calc(var(--bg-p, 0) * -72px), 0)" }}>
        <div className="bg3d-ring" style={{ width: 230, height: 230, right: -92, top: "46%" }} />
        <div className="bg3d-ring bg3d-ring-b" style={{ width: 150, height: 150, left: -64, top: "12%" }} />
        <div className="bg3d-sphere bg3d-sphere-sky bg3d-blur" style={{ width: 120, height: 120, left: "62%", top: "64%" }} />
        <div className="bg3d-sphere bg3d-sphere-mint bg3d-blur" style={{ width: 84, height: 84, left: "6%", top: "78%" }} />
      </div>

      {/* Near layer: glossy spheres, glass cubes, crosses (fastest) */}
      <div className="bg3d-layer" style={{ transform: "translate3d(0, calc(var(--bg-p, 0) * -118px), 0)" }}>
        <div className="bg3d-sphere bg3d-sphere-teal bg3d-float-a" style={{ width: 158, height: 158, right: -54, top: 96 }} />
        <div className="bg3d-sphere bg3d-sphere-mint bg3d-float-b" style={{ width: 92, height: 92, left: -34, top: "34%" }} />
        <div className="bg3d-sphere bg3d-sphere-teal bg3d-float-c" style={{ width: 54, height: 54, right: "14%", top: "58%" }} />
        <div className="bg3d-sphere bg3d-sphere-amber bg3d-float-b" style={{ width: 34, height: 34, left: "16%", top: "9%" }} />
        <div className="bg3d-cube bg3d-float-c" style={{ width: 56, height: 56, left: "7%", top: "17%" }} />
        <div className="bg3d-cube bg3d-cube-b bg3d-float-a" style={{ width: 40, height: 40, right: "9%", top: "82%" }} />
        <svg className="bg3d-cross bg3d-float-b" style={{ width: 30, height: 30, right: "20%", top: "26%" }} viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
        </svg>
        <svg className="bg3d-cross bg3d-cross-b bg3d-float-a" style={{ width: 20, height: 20, left: "24%", top: "66%" }} viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
        </svg>
      </div>

      {/* Soft white veil keeps text contrast perfect over the scene */}
      <div className="bg3d-veil" />
    </div>
  );
}
