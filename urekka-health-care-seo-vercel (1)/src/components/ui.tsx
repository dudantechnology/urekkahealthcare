import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useCountUp, useInView } from "../hooks/useMotion";
import Icon from "./Icon";
const originalLogo = "/images/urekka-logo-original.jpg";

type ButtonVariant = "primary" | "outline" | "ghost" | "white";
type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-b from-brand-500 to-brand-700 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_28px_-12px_rgba(11,114,88,0.65)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_34px_-14px_rgba(11,114,88,0.7)]",
  outline:
    "border border-ink-200 bg-white text-ink-900 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800",
  ghost: "text-ink-700 hover:bg-ink-100 hover:text-ink-950",
  white: "bg-white text-ink-950 shadow-lg shadow-ink-950/10 hover:bg-ink-50",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[0.95rem]",
};

export function Button({
  children,
  href,
  to,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  target,
  rel,
  ...rest
}: {
  children: ReactNode;
  href?: string;
  to?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
  target?: string;
  rel?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 active:translate-y-0 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`;

  const inner = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  const resolvedTo = to ?? (href?.startsWith("/") ? href : undefined);

  if (resolvedTo) {
    return (
      <Link to={resolvedTo} className={cls}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={cls} target={target} rel={rel}>
        {inner}
      </a>
    );
  }

  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}

export function PageBanner({
  eyebrow,
  title,
  highlight,
  description,
  crumb,
  actions,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  crumb: string;
  actions?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-ink-100 bg-gradient-to-b from-brand-50/25 via-white/15 to-transparent pt-10 pb-14 lg:pt-14 lg:pb-18">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gridline text-ink-900/[0.035]" />
      <div className="animate-orb pointer-events-none absolute -top-28 -right-20 -z-10 h-80 w-80 rounded-full bg-brand-100/70 blur-3xl" />

      <div className="container-x">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-ink-400">
          <Link to="/" className="transition hover:text-brand-700">
            Home
          </Link>
          <Icon name="arrow" className="h-3 w-3 text-ink-300" />
          <span className="text-brand-700">{crumb}</span>
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-5 text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[3rem]">
              {title}{" "}
              {highlight && (
                <span className="font-serif font-medium tracking-normal text-brand-700 italic">
                  {highlight}
                </span>
              )}
            </h1>
            <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-ink-600">
              {description}
            </p>
          </div>

          {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-brand-500 animate-pulse-ring" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-600" />
      </span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const alignCls = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <div className={`flex max-w-2xl flex-col ${alignCls} ${className}`}>
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h2 className="text-3xl leading-[1.12] font-bold sm:text-4xl lg:text-[2.6rem]">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="relative font-serif font-medium tracking-normal whitespace-nowrap text-brand-700 italic">
              {highlight}
              <svg
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-brand-300"
                viewBox="0 0 100 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9c18-6 38-7 60-5 22 2 24 1 36-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-500">{description}</p>
      )}
    </div>
  );
}

export function Logo({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src={originalLogo} alt="Urekka Health Care original logo" width={282} height={258} decoding="async" className="h-11 w-11 rounded-xl object-cover shadow-soft ring-1 ring-ink-100" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.15rem] font-extrabold tracking-tight ${
            onDark ? "text-white" : "text-ink-950"
          }`}
        >
          Urekka<span className="text-brand-500">.</span>
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-semibold tracking-[0.18em] uppercase ${
            onDark ? "text-brand-200/80" : "text-ink-400"
          }`}
        >
          Health Care
        </span>
      </span>
    </span>
  );
}

export function Rating({ value = "4.9", count = "401", compact = false }: { value?: string; count?: string; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
            <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9-4.3-4.1 5.9-.8Z" />
          </svg>
        ))}
      </span>
      <span className="text-sm font-bold text-ink-900">{value}</span>
      {!compact && <span className="text-sm text-ink-400">({count} reviews)</span>}
    </span>
  );
}

/**
 * Animates the numeric part of a stat string (e.g. "1,00,000+", "9+", "5.0★")
 * from zero once it scrolls into view, preserving any prefix/suffix.
 */
export function Counter({ value, className = "" }: { value: string; className?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const match = value.match(/^([\d.,]+)(.*)$/);

  if (!match) return <span className={className}>{value}</span>;

  const [, raw, suffix] = match;
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  const grouped = raw.includes(",");
  const target = Number(raw.replace(/,/g, ""));
  const current = useCountUp(target, inView);

  const formatted = grouped
    ? Math.round(current).toLocaleString("en-IN")
    : current.toFixed(decimals);

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}
