import { useEffect, useRef, useState } from "react";
import { clinicImages } from "../assets/clinicImages";
import { clinic } from "../data";
import Icon from "./Icon";
import LiveStatus from "./LiveStatus";
import { Button, Eyebrow } from "./ui";

const PRACTISING_SINCE = 2002;

/* All clinic photographs, shown first at the top of the page. */
const heroViews = [
  {
    id: "exterior",
    label: "Clinic exterior",
    title: "Urekka Health Care — Super Speciality Urology Clinic",
    subtitle:
      "Near Haramani Mandap, Nadikula Sahi, Mahanadi Vihar, Cuttack – 753004",
    src: clinicImages.exterior,
    alt: "Exterior building of Urekka Health Care Urology and Super Speciality Clinic in Mahanadi Vihar, Cuttack",
    pos: "50% 55%",
  },
  {
    id: "reception",
    label: "Reception & waiting lounge",
    title: "Welcoming reception & waiting lounge",
    subtitle: "Simple registration, short waits and a front desk that answers your questions",
    src: clinicImages.reception,
    alt: "Reception desk and waiting area inside Urekka Health Care, Cuttack",
    pos: "80% 20%",
  },
  {
    id: "consultation",
    label: "Dr. Prabash Nayak",
    title: "Dr. Prabash Nayak — Consultant Urologist & Andrologist",
    subtitle: "One-to-one specialist consultation in Odia, Hindi and English",
    src: clinicImages.consultation,
    alt: "Original photograph of Dr. Prabash Nayak at Urekka Health Care, Cuttack",
    pos: "50% 38%",
  },
  {
    id: "laser",
    label: "Laser & procedure suite",
    title: "Holmium laser & endoscopic procedure suite",
    subtitle: "Equipped for RIRS, URS, PCNL stone surgery and HoLEP prostate surgery",
    src: clinicImages.laserSuite,
    alt: "Modern Holmium laser and endourology procedure suite at Urekka Health Care",
    pos: "50% 20%",
  },
  {
    id: "ultrasound",
    label: "Ultrasound room",
    title: "KUB & prostate ultrasound room",
    subtitle: "High-resolution ultrasound for kidney, bladder and prostate scanning",
    src: clinicImages.ultrasoundRoom,
    alt: "Digital ultrasound machine and examination couch at Urekka Health Care",
    pos: "40% 25%",
  },
  {
    id: "lab",
    label: "Diagnostic lab",
    title: "Urekka in-house diagnostic lab",
    subtitle: "Urine routine, culture and blood tests carried out on the premises",
    src: clinicImages.pathologyLab,
    alt: "In-house Urekka diagnostic lab with analyser and microscope",
    pos: "50% 18%",
  },
];

const specialties = [
  {
    icon: "stone" as const,
    title: "Laser kidney stone surgery",
    body: "RIRS, URS, PCNL & ESWL for stones of every size",
  },
  {
    icon: "laser" as const,
    title: "Holmium laser prostate surgery",
    body: "HoLEP & TURP for an enlarged prostate",
  },
  {
    icon: "shield" as const,
    title: "Men's health & fertility",
    body: "Confidential consultation and treatment",
  },
];

const trust = [
  { icon: "user" as const, value: "1 Lakh+", label: "Patients tested & treated" },
  {
    icon: "spark" as const,
    value: `Since ${PRACTISING_SINCE}`,
    label: "24+ years of specialist practice",
  },
  { icon: "star" as const, value: "4.9 ★", label: "From 401 Google reviews" },
  { icon: "clock" as const, value: "Mon – Sun", label: "OPD 10:00 AM – 2:00 PM" },
];

/* Divider borders for a 2-column (mobile) / 4-column (desktop) band */
const trustBorders = [
  "",
  "border-l border-white/10",
  "border-t border-white/10 lg:border-t-0 lg:border-l",
  "border-l border-t border-white/10 lg:border-t-0",
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const showRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  const total = heroViews.length;
  const current = heroViews[active];
  const paused = hovered || !visible;

  // Pause the slideshow while the photo showcase is off screen
  useEffect(() => {
    const el = showRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setVisible(entries.some((e) => e.isIntersecting)),
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle scroll parallax on the photo frame (transform only, phone-safe)
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 600);
        el.style.transform = `translateY(${y * 0.045}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const select = (idx: number) => setActive(((idx % total) + total) % total);

  /* The progress bar's own animation drives the slideshow, so the two never drift apart. */
  const onProgressEnd = () => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setActive((i) => (i + 1) % total);
  };

  const arrowCls =
    "grid h-11 w-11 place-items-center rounded-full border border-ink-200 bg-white text-ink-700 transition hover:border-brand-400 hover:text-brand-700 active:scale-95";

  return (
    <section id="home" className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50/25 via-white/15 to-transparent pt-6 pb-20 lg:pt-12 lg:pb-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gridline text-brand-900/[0.045]" />
        <svg className="absolute top-24 left-0 hidden h-16 w-full text-brand-400/50 sm:block" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
          <path className="ecg-line" d="M0 40 H420 l18-26 22 48 16-34 10 12 H760 l18-26 22 48 16-34 10 12 H1200" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container-x">
        {/* ================= Doctor first ================= */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="animate-fade-in text-center lg:text-left">
            <Eyebrow>Urekka Health Care · Mahanadi Vihar, Cuttack</Eyebrow>
            <h1 className="mt-4 text-[2rem] leading-[1.12] font-extrabold tracking-tight sm:text-5xl lg:text-[3.3rem]">
              Urology, kidney stone &amp;{" "}
              <span className="gradient-text font-serif font-medium tracking-normal italic">
                men's health
              </span>{" "}
              care in Cuttack.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-600 lg:mx-0">
              Super-speciality clinic led by{" "}
              <strong className="text-ink-900">Dr. Prabash Nayak</strong>, practising since{" "}
              <strong className="text-ink-900">{PRACTISING_SINCE}</strong> — laser stone &amp;
              prostate treatment and confidential care under one roof.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button to="/book#appointment" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
                Book OPD Appointment
              </Button>
              <Button href={clinic.phoneHref} variant="outline" size="lg" icon={<Icon name="phone" className="h-4.5 w-4.5" />}>
                {clinic.phoneDisplay}
              </Button>
            </div>
          </div>

          <div className="perspective-1200 relative order-first animate-fade-in lg:order-none">
            <figure className="card-3d animate-float-slow preserve-3d relative overflow-hidden rounded-[1.5rem] border border-white bg-ink-950 ring-1 ring-brand-100 sm:rounded-[2rem]">
              <img
                src="/images/dr-prabash-nayak.jpg"
                alt="Dr. Prabash Nayak, consultant urologist and andrologist at Urekka Health Care, Cuttack"
                width={900}
                height={565}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="h-80 w-full object-cover sm:h-[26rem]"
                style={{ objectPosition: "50% 30%" }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-transparent px-5 pt-16 pb-5 text-left">
                <p className="font-display text-xl font-extrabold text-white sm:text-2xl">Dr. Prabash Nayak</p>
                <p className="mt-1 text-[0.82rem] leading-snug font-medium text-brand-100">
                  MBBS, MS (General Surgery), DNB (Urology) · Consultant Urologist &amp; Andrologist
                </p>
              </div>
            </figure>
            <div className="glass-card animate-float-chip pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-2xl px-3 py-2 sm:top-5 sm:left-5 sm:px-4 sm:py-2.5">
              <span className="text-base leading-none text-amber-500" aria-hidden="true">★</span>
              <span className="text-xs font-extrabold text-ink-950 sm:text-sm">4.9 · 401 Google reviews</span>
            </div>
            <div className="glass-card animate-float-chip-delay pointer-events-none absolute top-3 right-3 hidden items-center gap-2 rounded-2xl px-3 py-2 min-[420px]:flex sm:top-5 sm:right-5 sm:px-4 sm:py-2.5">
              <LiveStatus variant="chip" className="border-0 bg-transparent px-0 py-0" />
            </div>
          </div>
        </div>

        {/* ================= Clinic photos (auto-advancing slideshow) ================= */}
        <h2 className="mt-14 text-center font-display text-2xl font-extrabold tracking-tight text-ink-950 sm:text-3xl">Inside <span className="gradient-text">Urekka Health Care</span></h2>
        <p className="mt-2 text-center text-sm text-ink-500">Clinic building, reception, procedure suite, ultrasound &amp; lab</p>
        <div
          ref={showRef}
          className="mt-6 animate-fade-in"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={() => setHovered(true)}
          onBlurCapture={() => setHovered(false)}
        >
          <div ref={parallaxRef} className="perspective-1200 relative will-change-transform">
          <figure className="card-3d animate-float-slow preserve-3d relative overflow-hidden rounded-[1.5rem] border border-white bg-ink-950 ring-1 ring-brand-100 sm:rounded-[2rem]">
            <img
              key={current.id}
              src={current.src}
              alt={current.alt}
              width={1600}
              height={1000}
              className="h-64 w-full animate-photo-in object-cover sm:h-[22rem] lg:h-[24rem]"
              style={{ objectPosition: current.pos }}
              loading="lazy"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-white/10" />
          </figure>
          <div className="glass-card animate-float-chip pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-2xl px-3 py-2 sm:top-5 sm:left-5 sm:px-4 sm:py-2.5">
            <span className="text-base leading-none text-amber-500" aria-hidden="true">★</span>
            <span className="text-xs font-extrabold text-ink-950 sm:text-sm">4.9 · 401 Google reviews</span>
          </div>
          <div className="glass-card animate-float-chip-delay pointer-events-none absolute right-3 bottom-3 hidden items-center gap-2 rounded-2xl px-3 py-2 min-[420px]:flex sm:right-5 sm:bottom-5 sm:px-4 sm:py-2.5">
            <LiveStatus variant="chip" className="border-0 bg-transparent px-0 py-0" />
          </div>
          </div>

          {/* Slideshow progress — sits under the photo, pauses on hover */}
          <div
            className="mt-3 h-1 overflow-hidden rounded-full bg-ink-100 motion-reduce:hidden"
            aria-hidden="true"
          >
            <div
              key={active}
              className="h-full origin-left animate-progress rounded-full bg-brand-500"
              style={{ animationPlayState: paused ? "paused" : "running" }}
              onAnimationEnd={onProgressEnd}
            />
          </div>

          {/* Caption sits below the photograph, never on top of it */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
                {active + 1} / {total} · {current.label}
              </p>
              <p className="mt-1.5 text-lg leading-snug font-bold text-ink-950 sm:text-xl">
                {current.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{current.subtitle}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => select(active - 1)}
                aria-label="Previous photo"
                className={arrowCls}
              >
                <Icon name="arrow" className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => select(active + 1)}
                aria-label="Next photo"
                className={arrowCls}
              >
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Thumbnail filmstrip */}
          <div
            className="mt-4 grid grid-cols-6 gap-1.5 sm:gap-2.5"
            role="tablist"
            aria-label="Urekka Health Care clinic photographs"
          >
            {heroViews.map((view, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={view.label}
                  title={view.label}
                  onClick={() => select(idx)}
                  className={`relative overflow-hidden rounded-lg border-2 transition-all duration-200 sm:rounded-xl ${
                    isSelected
                      ? "border-brand-600 shadow-soft"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={view.src.replace("/images/","/images/thumbs/")}
                    alt=""
                    width={320}
                    height={200}
                    className="h-11 w-full object-cover sm:h-14"
                    style={{ objectPosition: view.pos }}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              );
            })}
          </div>

          <p className="mt-2.5 text-right text-[0.7rem] font-medium text-ink-400">
            Original clinic &amp; doctor photos · interior images are representative
          </p>
        </div>

        {/* Specialities */}
        <ul className="mt-10 grid animate-fade-in gap-3 sm:grid-cols-3">
          {specialties.map((s) => (
            <li
              key={s.title}
              className="card-3d shine flex items-center gap-3.5 rounded-3xl border border-ink-100 bg-white p-4 transition duration-300 hover:-translate-y-1 sm:flex-col sm:gap-3 sm:p-6 sm:text-center"
            >
              <span className="icon-3d grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-[0.95rem] leading-snug font-bold text-ink-950">
                  {s.title}
                </span>
                <span className="mt-0.5 block text-[0.82rem] leading-snug text-ink-500">{s.body}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* Trust band */}
        <ul
          className="card-3d mt-3 grid animate-fade-in grid-cols-2 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 lg:grid-cols-4"
          style={{ animationDelay: "400ms" }}
        >
          {trust.map((t, i) => (
            <li
              key={t.label}
              className={`flex flex-col items-center gap-1.5 px-4 py-5 text-center ${trustBorders[i]}`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-brand-200">
                <Icon name={t.icon} className="h-5 w-5" />
              </span>
              <p className="font-display text-xl leading-tight font-extrabold text-white">{t.value}</p>
              <p className="text-xs leading-snug font-medium text-brand-100/80">{t.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
