import { stats } from "../data";
import Reveal from "./Reveal";
import { Counter } from "./ui";

export default function Stats() {
  return (
    <section aria-label="Clinic at a glance" className="relative">
      <div className="container-x">
        <div className="card-3d relative -mt-2 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-950 via-ink-950 to-brand-900">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-300/80 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.07]" />
          <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-brand-400/15 blur-3xl" />

          <dl className="relative grid grid-cols-2 divide-ink-800 lg:grid-cols-4 lg:divide-x">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 90}
                className={`px-6 py-8 text-center lg:px-8 lg:py-10 ${
                  i < 2 ? "border-b border-ink-800 lg:border-b-0" : ""
                } ${i % 2 === 1 ? "border-l border-ink-800 lg:border-l-0" : ""} ${
                  i > 0 ? "lg:border-l lg:border-ink-800" : ""
                }`}
              >
                <dt className="font-display text-[1.6rem] leading-tight font-extrabold tracking-tight whitespace-nowrap text-white sm:text-3xl lg:text-[2.25rem] xl:text-[2.5rem]">
                  <Counter value={s.value} />
                </dt>
                <dd className="mt-2 text-sm font-semibold text-brand-300">{s.label}</dd>
                <dd className="mt-1 text-xs leading-relaxed text-ink-400">{s.sub}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
