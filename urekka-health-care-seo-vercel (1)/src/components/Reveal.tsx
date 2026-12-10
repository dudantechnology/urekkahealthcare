import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "figure";
};

/** Fades + slides content into view the first time it scrolls into the viewport. */
export default function Reveal({ children, delay = 0, className = "", as = "div" }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  // Once the entrance has finished, drop the inline styles so the element's own
  // hover transitions (lift, shadow, colour) run at their natural speed.
  useEffect(() => {
    if (!shown || settled) return;
    const id = window.setTimeout(() => setSettled(true), 400 + delay);
    return () => window.clearTimeout(id);
  }, [shown, settled, delay]);

  const Tag = as as "div";

  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      className={className}
      style={
        settled
          ? undefined
          : {
              opacity: shown ? 1 : 0,
              transform: shown ? "perspective(1100px) rotateX(0deg) translateY(0)" : "perspective(1100px) rotateX(9deg) translateY(30px)",
              transition: `opacity 0.35s ease-out ${delay}ms, transform 0.35s ease-out ${delay}ms`,
            }
      }
    >
      {children}
    </Tag>
  );
}
