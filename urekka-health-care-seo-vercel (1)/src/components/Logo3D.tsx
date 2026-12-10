import { useState, type CSSProperties, type PointerEvent } from "react";

type RGB = [number, number, number];

type Props = {
  /** Size of the square mark: a number (px) or any CSS length, e.g. "clamp(...)". */
  size?: number | string;
  className?: string;
  /** Follow the pointer and play the idle motion. */
  interactive?: boolean;
  /** Play a one-time spin-in when the mark mounts. */
  entrance?: boolean;
  /** Accessible name. Without it the mark is hidden from assistive tech. */
  label?: string;
};

/* Resting pose: seen slightly from above and to the left, so the top and right walls show. */
const IDLE = { rx: -13, ry: -24 };
const BACK_LAYERS = 12;
const CROSS_LAYERS = 4;

const TILE_FRONT: RGB = [11, 114, 88];
const TILE_BACK: RGB = [4, 42, 34];
const CROSS_LOW: RGB = [110, 182, 157];
const CROSS_HIGH: RGB = [219, 242, 234];

function mix(from: RGB, to: RGB, t: number) {
  const c = from.map((v, i) => Math.round(v + (to[i] - v) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

/** Flat outline of the emblem: a rounded cross with a small dot in the top-right corner. */
function Mark({ fill, dot }: { fill: string; dot?: string }) {
  return (
    <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden="true">
      <g fill={fill}>
        <rect x="38" y="19" width="24" height="62" rx="7" />
        <rect x="19" y="38" width="62" height="24" rx="7" />
        <circle cx="85" cy="15" r="6.5" />
      </g>
      {dot && <circle cx="85" cy="15" r="6.5" fill={dot} />}
    </svg>
  );
}

/**
 * Urekka Health Care emblem built as a real 3D object: a stack of layers in
 * preserved 3D space forms the tile and the raised cross. Everything is sized
 * in em, so one component serves the header (44px) and the hero (100px+).
 */
export default function Logo3D({
  size = 44,
  className = "",
  interactive = true,
  entrance = false,
  label,
}: Props) {
  const [tilt, setTilt] = useState(IDLE);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (!interactive || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: IDLE.rx - py * 30, ry: IDLE.ry + px * 40 });
  };

  const wrapStyle = {
    width: "var(--l)",
    height: "var(--l)",
    perspective: "calc(var(--l) * 7)",
    fontSize: "calc(var(--l) / 10)",
    lineHeight: 1,
    "--l": typeof size === "number" ? `${size}px` : size,
  } as CSSProperties;

  return (
    <span
      className={`relative inline-block shrink-0 select-none ${className}`}
      style={wrapStyle}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt(IDLE)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* Entrance spin (transform only: opacity would flatten the 3D context) */}
      <span
        className={`absolute inset-0 [transform-style:preserve-3d] ${entrance ? "animate-logo-in" : ""}`}
      >
        {/* Idle sway */}
        <span
          className={`absolute inset-0 [transform-style:preserve-3d] ${interactive ? "animate-logo-idle" : ""}`}
        >
          <span
            className="absolute inset-0 transition-transform duration-300 ease-out [transform-style:preserve-3d]"
            style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
          >
            {/* Tile body: stacked sheets form the side walls */}
            {Array.from({ length: BACK_LAYERS }, (_, i) => (
              <span
                key={i}
                className="absolute inset-0 rounded-[26%]"
                style={{
                  transform: `translateZ(${-0.27 * (i + 1)}em)`,
                  backgroundColor: mix(TILE_FRONT, TILE_BACK, (i + 1) / BACK_LAYERS),
                }}
              />
            ))}

            {/* Tile face */}
            <span className="logo-face absolute inset-0 overflow-hidden rounded-[26%]">
              <span className="logo-gloss" />
            </span>

            {/* Contact shadow of the cross on the face */}
            <span className="absolute inset-0" style={{ transform: "translateZ(0.03em)" }}>
              <svg viewBox="0 0 102 102" className="block h-full w-full" aria-hidden="true">
                <g transform="translate(2.2 2.6)" fill="rgba(4, 42, 34, 0.32)">
                  <rect x="38" y="19" width="24" height="62" rx="7" />
                  <rect x="19" y="38" width="62" height="24" rx="7" />
                  <circle cx="85" cy="15" r="6.5" />
                </g>
              </svg>
            </span>

            {/* Raised cross: side walls */}
            {Array.from({ length: CROSS_LAYERS }, (_, i) => (
              <span
                key={i}
                className="absolute inset-0"
                style={{
                  transform: `translateZ(${0.18 * (i + 1)}em)`,
                }}
              >
                <Mark fill={mix(CROSS_LOW, CROSS_HIGH, (i + 1) / CROSS_LAYERS)} />
              </span>
            ))}

            {/* Raised cross: top face */}
            <span className="absolute inset-0" style={{ transform: "translateZ(0.9em)" }}>
              <Mark fill="#ffffff" dot="#9fe3c8" />
            </span>
          </span>
        </span>
      </span>
    </span>
  );
}
