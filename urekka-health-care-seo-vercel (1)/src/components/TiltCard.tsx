import { useState, type PointerEvent, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
};

/**
 * Gives any card a physical, 3D tilt that follows the mouse.
 * Mouse only, so scrolling on touch screens is never affected.
 */
export default function TiltCard({ children, className = "", max = 7 }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setHovering(true);
    setTilt({ x: -py * max * 2, y: px * max * 2 });
  };

  const onLeave = () => {
    setHovering(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className={`h-full ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div
        className="h-full"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovering ? 1.015 : 1})`,
          transformStyle: "preserve-3d",
          willChange: "transform",
          transition: `transform ${hovering ? "140ms" : "480ms"} cubic-bezier(0.22, 1, 0.36, 1)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
