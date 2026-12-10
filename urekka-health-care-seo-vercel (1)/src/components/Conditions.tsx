import { useMemo, useState } from "react";
import {
  conditions,
  conditionCategories,
  totalConditions,
  urgencyStyle,
  type ConditionCategory,
  type Urgency,
} from "../data/conditions";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { Button, SectionHeading } from "./ui";

type CatFilter = "All" | ConditionCategory;

export default function Conditions() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CatFilter>("All");
  const [urgency, setUrgency] = useState<Urgency | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conditions.filter((c) => {
      if (category !== "All" && c.cat !== category) return false;
      if (urgency !== "all" && c.urgency !== urgency) return false;
      if (!q) return true;
      const haystack = `${c.name} ${c.symptoms} ${c.care} ${c.keywords} ${c.cat}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category, urgency]);

  const urgencyCounts = useMemo(
    () => ({
      all: conditions.length,
      emergency: conditions.filter((c) => c.urgency === "emergency").length,
      soon: conditions.filter((c) => c.urgency === "soon").length,
      routine: conditions.filter((c) => c.urgency === "routine").length,
    }),
    [],
  );

  return (
    <section id="conditions" className="conditions-print relative py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            className="max-w-2xl"
            eyebrow="A–Z library"
            title="Every urology problem,"
            highlight="in one place"
            description="Search, filter and export our complete list of urology conditions — from common kidney stones to rare reconstructive needs. Tap any card, note the urgency, then book the right consultation."
          />

          <Button
            variant="outline"
            onClick={() => window.print()}
            className="print:hidden shrink-0"
            icon={
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 8V3h10v5" />
                <path d="M7 17H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-3" />
                <path d="M7 13h10v8H7z" />
              </svg>
            }
          >
            Print / Save as PDF
          </Button>
        </div>

        {/* ---------- Controls ---------- */}
        <div className="print:hidden mt-10 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft sm:p-6">
          <div className="flex flex-col gap-5">
            {/* search */}
            <label className="relative block">
              <span className="sr-only">Search conditions</span>
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-ink-300"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, symptom or keyword — e.g. 'stone', 'burning', 'blood'…"
                className="h-13 w-full rounded-xl border border-ink-200 bg-ink-50/50 pr-11 pl-12 text-[0.95rem] text-ink-900 placeholder:text-ink-300 transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/12 focus:outline-none"
                aria-label="Search urology conditions"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-4 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
                >
                  <Icon name="close" className="h-4 w-4" />
                </button>
              )}
            </label>

            {/* category chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[0.68rem] font-bold tracking-[0.14em] text-ink-400 uppercase">
                Area
              </span>
              {conditionCategories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-2 text-[0.78rem] font-semibold transition ${
                      active
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-ink-200 bg-white text-ink-600 hover:border-brand-300 hover:text-brand-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* urgency chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[0.68rem] font-bold tracking-[0.14em] text-ink-400 uppercase">
                Urgency
              </span>
              {(["all", "emergency", "soon", "routine"] as const).map((u) => {
                const active = urgency === u;
                const label =
                  u === "all" ? `All (${urgencyCounts.all})` : u === "emergency" ? `Emergency (${urgencyCounts.emergency})` : u === "soon" ? `See soon (${urgencyCounts.soon})` : `Routine (${urgencyCounts.routine})`;
                return (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUrgency(u)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-2 text-[0.78rem] font-semibold transition ${
                      active
                        ? "border-ink-900 bg-ink-950 text-white"
                        : "border-ink-200 bg-white text-ink-600 hover:border-ink-400 hover:text-ink-900"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}

              <span className="ml-auto text-[0.82rem] font-semibold text-ink-400">
                Showing{" "}
                <strong className="text-ink-900">{filtered.length}</strong> of{" "}
                {totalConditions}
              </span>
            </div>
          </div>
        </div>

        {/* ---------- Grid ---------- */}
        {filtered.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-ink-200 bg-ink-50/50 px-6 py-16 text-center">
            <svg viewBox="0 0 24 24" className="h-10 w-10 text-ink-300" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
            <h3 className="mt-5 text-xl font-bold">No matching condition found</h3>
            <p className="mt-2 max-w-sm text-[0.9rem] text-ink-500">
              Try a shorter or simpler word — e.g. just “stone”, “burn” or “pain”. Or call
              the clinic; our front desk can point you to the right specialist.
            </p>
            <Button onClick={() => { setQuery(""); setCategory("All"); setUrgency("all"); }} className="mt-6">
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="conditions-print-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => {
              const u = urgencyStyle[c.urgency];
              return (
                <article
                  key={c.name}
                  className="condition-card group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[0.62rem] font-bold tracking-[0.14em] text-ink-300 uppercase">
                      {c.cat}
                    </span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.62rem] font-bold ring-1 ${u.className}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${u.dot}`} />
                      {u.label}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[1.02rem] leading-snug font-bold text-ink-950">
                    {c.name}
                  </h3>

                  <p className="mt-2.5 text-[0.83rem] leading-relaxed text-ink-500">
                    <span className="font-semibold text-ink-700">Signs: </span>
                    {c.symptoms}
                  </p>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-ink-500">
                    <span className="font-semibold text-ink-700">Typical care: </span>
                    {c.care}
                  </p>

                  <Link
                    to="/book#appointment"
                    className="print:hidden mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.78rem] font-bold text-brand-700 transition hover:gap-2.5 hover:text-brand-800"
                  >
                    Book consultation
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        {/* ---------- Footnote ---------- */}
        <div className="print:hidden mt-8 flex flex-col items-start gap-4 rounded-2xl border border-ink-100 bg-ink-50/60 p-6 sm:flex-row sm:items-center sm:gap-6">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-ink-100">
            <Icon name="shield" className="h-5 w-5" />
          </span>
          <p className="text-[0.84rem] leading-relaxed text-ink-500">
            Urgency colours are a rough guide only: “Emergency” means call now or visit
            hospital, “See soon” means within days to weeks, “Routine” means a regular
            OPD appointment is fine. Only an examination and tests confirm a diagnosis —
            this library is not medical advice.
          </p>
        </div>
      </div>

      {/* ---------- Print-only clinic header (shown only on paper / PDF) ---------- */}
      <div className="hidden print:block border-b border-neutral-300 px-2 pb-4 print:mb-6">
        <p className="font-display text-2xl font-extrabold text-neutral-900">
          Urekka Health Care · Urology &amp; Men's Health Clinic
        </p>
        <p className="mt-1 text-xs text-neutral-600">
          Near Haramani Mandap, Nadikula Sahi, Mahanadi Vihar, Sikharpur · Cuttack – 753004
        </p>
        <p className="mt-0.5 text-xs text-neutral-600">
          Phone: +91 73819 95599 · OPD: Monday–Sunday, 10:00 AM – 2:00 PM · Dr. Prabash Nayak, Consultant Urologist
        </p>
        <p className="mt-1.5 text-[0.65rem] text-neutral-500">
          Printed guide to urology conditions — indicative only, not a substitute for personal medical advice.
        </p>
      </div>
    </section>
  );
}
