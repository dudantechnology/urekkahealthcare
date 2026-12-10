import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { clinicImages } from "../assets/clinicImages";
import { clinic } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Button, SectionHeading } from "./ui";

type Photo = {
  src: string;
  title: string;
  alt: string;
  caption: string;
  span: string;
  img: string;
  pos: string;
  big?: boolean;
};

/* Photographs only in the tiles — every caption is placed underneath. */
const photos: Photo[] = [
  {
    src: clinicImages.exterior,
    title: "Clinic building",
    alt: "Urekka Health Care clinic building in Mahanadi Vihar, Cuttack",
    caption: "Urekka Health Care, Mahanadi Vihar",
    span: "sm:col-span-2 lg:row-span-2",
    img: "h-72 sm:h-80 lg:absolute lg:inset-0 lg:h-full",
    pos: "50% 50%",
    big: true,
  },
  {
    src: clinicImages.reception,
    title: "Reception & lounge",
    alt: "Reception desk and waiting lounge inside Urekka Health Care, Cuttack",
    caption: "Reception & waiting lounge",
    span: "",
    img: "h-48",
    pos: "70% 25%",
  },
  {
    src: clinicImages.doctorPortrait,
    title: "Dr. Prabash Nayak",
    alt: "Dr. Prabash Nayak, consultant urologist at Urekka Health Care, Cuttack",
    caption: "Dr. Prabash Nayak",
    span: "",
    img: "h-48",
    pos: "50% 38%",
  },
  {
    src: clinicImages.laserSuite,
    title: "Laser procedure suite",
    alt: "Holmium laser procedure suite at Urekka Health Care, Cuttack",
    caption: "Laser procedure suite",
    span: "",
    img: "h-48",
    pos: "50% 20%",
  },
  {
    src: clinicImages.ultrasoundRoom,
    title: "Ultrasound room",
    alt: "Ultrasound room for kidney, bladder and prostate scans at Urekka Health Care",
    caption: "Ultrasound room",
    span: "",
    img: "h-48",
    pos: "40% 25%",
  },
  {
    src: clinicImages.pathologyLab,
    title: "Diagnostic lab",
    alt: "In-house diagnostic laboratory at Urekka Health Care, Cuttack",
    caption: "In-house diagnostic lab",
    span: "sm:col-span-2",
    img: "h-48",
    pos: "50% 18%",
  },
];

function Tile({ photo, onOpen }: { photo: Photo; onOpen: () => void }) {
  return (
    <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View larger image: ${photo.title}`}
        className={`relative block w-full shrink-0 overflow-hidden bg-ink-950 ${photo.big ? "lg:min-h-0 lg:flex-1" : ""}`}
      >
        <img
          src={photo.src.replace("/images/","/images/thumbs/")}
          alt={photo.alt}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${photo.img}`}
          style={{ objectPosition: photo.pos }}
        />
      </button>
      <figcaption className="px-4 py-3.5 text-[0.92rem] font-bold text-ink-800 sm:px-5">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  // Close on Escape, navigate with arrow keys
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => ((i ?? 0) + 1) % photos.length);
      if (e.key === "ArrowLeft") setOpen((i) => ((i ?? 0) - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (dir: number) =>
    setOpen((i) => (i === null ? null : (i + dir + photos.length) % photos.length));

  return (
    <section id="gallery" className="relative pt-20 pb-24 lg:pt-28 lg:pb-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Clinic tour · Mahanadi Vihar, Cuttack"
          title="Inside"
          highlight="Urekka Health Care"
          description="A clear look at our clinic — from the main entrance and reception lounge to the consultation room, laser procedure suite and in-house diagnostic lab."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-4">
          {photos.map((photo, i) => (
            <Reveal
              key={photo.title}
              delay={(i % 4) * 80}
              className={`${photo.span}`}
            >
              <Tile photo={photo} onOpen={() => setOpen(i)} />
            </Reveal>
          ))}

          {/* Visit card fills the last row alongside the lab photo */}
          <Reveal delay={160} className="sm:col-span-2">
            <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-brand-900 p-6 text-white sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.08]" />
              <div className="relative">
                <p className="text-xs font-bold tracking-[0.14em] text-brand-300 uppercase">
                  Visit us
                </p>
                <h3 className="mt-2 text-xl leading-snug font-bold text-white sm:text-2xl">
                  Come and see the clinic for yourself
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100">
                  {clinic.addressLines.join(" · ")}
                </p>
              </div>
              <div className="relative flex flex-wrap items-center gap-3">
                <Button
                  href={clinic.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  variant="white"
                  icon={<Icon name="pin" className="h-4 w-4" />}
                >
                  Get directions
                </Button>
                <Link
                  to="/book#appointment"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Book appointment
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ---------- Lightbox ---------- */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={photos[open].title}
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M6 6l12 12" />
              <path d="M18 6 6 18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>

          <figure className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[open].src}
              alt={photos[open].alt}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className="max-h-[72vh] w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-4 flex flex-col items-center gap-1 text-center">
              <span className="text-sm font-semibold text-white/90">{photos[open].caption}</span>
              <span className="mt-2 text-xs text-white/50">
                {open + 1} of {photos.length} · use ← → keys
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next image"
            className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
