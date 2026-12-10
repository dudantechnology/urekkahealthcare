import { useEffect, useState } from "react";
import { clinic, testimonials } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Rating, SectionHeading } from "./ui";

const AUTOPLAY_MS = 7000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      AUTOPLAY_MS,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const active = testimonials[index];

  return (
    <section id="reviews" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Google reviews"
          title="Rated 4.9 out of 5 in"
          highlight="401 Google reviews"
          description="Selected patient reviews from Google Maps for Dr. Prabash Nayak and Urekka Health Care, Mahanadi Vihar, Cuttack."
        />

        <div
          className="mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* ---------- Card ---------- */}
          <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-ink-100 bg-white p-8 shadow-soft sm:p-12">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="absolute -top-6 left-6 h-36 w-36 text-brand-50"
            >
              <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9-4.3-4.1 5.9-.8Z" />
            </svg>

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Rating />
                <span className="rounded-full bg-brand-50 px-3 py-1.5 text-[0.65rem] font-bold tracking-wide text-brand-700 uppercase">
                  Google review
                </span>
              </div>

              <blockquote
                key={index}
                className="mt-7 min-h-[8.5rem] animate-fade-in text-[1.15rem] leading-relaxed font-medium text-ink-800 sm:min-h-[7rem] sm:text-[1.35rem]"
              >
                “{active.quote}”
              </blockquote>

              <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-ink-100 pt-6">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-display text-sm font-bold text-white">
                    {active.initials}
                  </span>
                  <span>
                    <span className="block text-[0.95rem] font-bold text-ink-950">
                      {active.name}
                    </span>
                    <span className="block text-[0.82rem] text-ink-400">{active.meta}</span>
                  </span>
                </div>

                {/* controls */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Choose a review">
                    {testimonials.map((t, i) => (
                      <button
                        key={t.name}
                        type="button"
                        role="tab"
                        aria-selected={i === index}
                        aria-label={`Review by ${t.name}`}
                        onClick={() => setIndex(i)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          i === index ? "w-7 bg-brand-600" : "w-2 bg-ink-200 hover:bg-ink-300"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
                      }
                      aria-label="Previous review"
                      className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
                    >
                      <Icon name="arrow" className="h-4 w-4 rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
                      aria-label="Next review"
                      className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
                    >
                      <Icon name="arrow" className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </figcaption>
            </div>
          </Reveal>

          {/* ---------- Thumbnails ---------- */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-current={i === index ? "true" : undefined}
                className={`rounded-xl border p-4 text-left transition-all duration-300 ${
                  i === index
                    ? "border-brand-300 bg-brand-50"
                    : "border-ink-100 bg-white hover:border-ink-200"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-[0.7rem] font-bold ${
                      i === index
                        ? "bg-brand-600 text-white"
                        : "bg-ink-100 text-ink-500"
                    }`}
                  >
                    {t.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.82rem] font-bold text-ink-900">
                      {t.name}
                    </span>
                    <span className="block truncate text-[0.72rem] text-ink-400">{t.meta}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href={clinic.mapLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-bold text-white shadow-soft transition hover:bg-brand-700"
            >
              Read all reviews on Google Maps
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
