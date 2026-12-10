import { Link } from "react-router-dom";
import { differentiators, process } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { SectionHeading } from "./ui";

const icons = ["shield", "laser", "check", "stone", "clock", "pin"] as const;

export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-ink-950 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.06]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          className="[&_h2]:text-white [&_p]:text-ink-300"
          eyebrow="Why Urekka"
          title="Reasons patients in Cuttack"
          highlight="keep coming back"
          description="Good urology care is not just about the operation. It is about being heard, being tested properly and having a clear, honest treatment plan."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, i) => (
            <Reveal
              key={item.title}
              as="article"
              delay={(i % 3) * 100}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6.5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.07]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/25 transition group-hover:bg-brand-500 group-hover:text-white">
                <Icon name={icons[i]} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-[1.02rem] leading-snug font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-300">{item.body}</p>
            </Reveal>
          ))}
        </div>

        {/* ---------- Process ---------- */}
        <div className="mt-20 rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.7rem] font-bold tracking-[0.18em] text-brand-300 uppercase">
                How it works
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-[1.75rem]">
                Your first visit, step by step
              </h3>
            </div>
            <Link
              to="/book#appointment"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-300 transition hover:text-white"
            >
              Start with step one
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <ol className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <Reveal key={step.step} delay={i * 100} as="li" className="relative">
                {/* connector line */}
                {i < process.length - 1 && (
                  <span className="absolute top-6 left-12 hidden h-px w-[calc(100%-1rem)] bg-gradient-to-r from-brand-400/50 to-transparent lg:block" />
                )}
                <span className="relative grid h-12 w-12 place-items-center rounded-full border border-brand-400/40 bg-ink-950 font-display text-sm font-bold text-brand-300">
                  {step.step}
                </span>
                <h4 className="mt-4 text-[1rem] font-bold text-white">{step.title}</h4>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-400">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
