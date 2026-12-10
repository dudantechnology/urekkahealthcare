const items = [
  "Practising since 2002",
  "24+ years of specialist experience",
  "1 Lakh+ patients tested & treated",
  "Laser kidney stone surgery",
  "Holmium laser prostatectomy",
  "Men's health & fertility care",
  "Paediatric urology",
  "Open all 7 days · Mahanadi Vihar, Cuttack",
];

function Sparkle() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-brand-500"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" />
    </svg>
  );
}

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden ? true : undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 font-serif text-lg leading-tight whitespace-nowrap text-ink-800 italic sm:px-8 sm:text-xl">
            {item}
          </span>
          <Sparkle />
        </li>
      ))}
    </ul>
  );
}

/** Slow editorial ticker of clinic highlights. Pauses on hover, static with reduced motion. */
export default function Marquee() {
  const fade = "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";

  return (
    <section
      aria-label="Clinic highlights"
      className="mt-12 overflow-hidden border-y border-brand-100/80 bg-white/55 backdrop-blur-sm lg:mt-16"
    >
      <div
        className="flex w-max animate-marquee py-4 hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
