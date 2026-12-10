import { services } from "../data";
import Icon from "./Icon";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { SectionHeading } from "./ui";

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we treat"
          title="Specialised urology care,"
          highlight="under one roof"
          description="From a small kidney stone to complex reconstructive surgery — 82 procedures and treatments, all handled in-house by a dedicated urology team."
        />

        <div className="mt-6 flex justify-center print:hidden">
          <Link
            to="/conditions"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 transition hover:text-brand-800 hover:decoration-brand-600"
          >
            Explore the complete A–Z list of 69 urology problems
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <TiltCard key={service.title}>
            <Reveal
              as="article"
              delay={(i % 3) * 110}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift"
            >
              {/* hover wash */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-50/0 via-brand-50/0 to-brand-50/0 transition-colors duration-300 group-hover:from-brand-50/80 group-hover:via-transparent group-hover:to-transparent" />

              <div className="relative">
                <span className="grid h-13 w-13 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                  <Icon name={service.icon} className="h-6.5 w-6.5" />
                </span>

                <h3 className="mt-5 text-[1.06rem] leading-snug font-bold">{service.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-500">{service.body}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-ink-50 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-ink-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span className="relative mt-6 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-brand-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Ask about this treatment
                <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Reveal>
            </TiltCard>
          ))}

          {/* CTA tile */}
          <Reveal
            as="article"
            delay={330}
            className="relative flex flex-col gap-6 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 p-7 text-white sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-9"
          >
            <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.08]" />
            <div className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-brand-400/25 blur-3xl" />

            <div className="relative flex items-start gap-5 lg:items-center">
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25">
                <Icon name="spark" className="h-6.5 w-6.5" />
              </span>
              <div>
                <h3 className="text-[1.15rem] leading-snug font-bold text-white lg:text-[1.35rem]">
                  Not sure which treatment you need?
                </h3>
                <p className="mt-2.5 max-w-2xl text-[0.92rem] leading-relaxed text-brand-100">
                  Send us your reports on WhatsApp or come in for a consultation. We will
                  explain your options in plain Odia, Hindi or English — no pressure, and
                  no tests you do not actually need.
                </p>
              </div>
            </div>

            <Link
              to="/book#appointment"
              className="relative inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-brand-800 transition hover:bg-brand-50"
            >
              Talk to a urologist
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
