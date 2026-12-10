import { useState } from "react";
import { faqs } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Button, SectionHeading } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-ink-50/60 py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Common questions"
              title="Everything you"
              highlight="wanted to ask"
              description="Still unsure about something? Call the clinic — our front desk will answer your question honestly, even if it means you do not need to visit."
            />
            <div className="mt-9 rounded-2xl border border-ink-100 bg-white p-6">
              <p className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.16em] text-ink-400 uppercase">
                <Icon name="clock" className="h-3.5 w-3.5 text-brand-600" />
                OPD hours
              </p>
              <p className="mt-3 font-display text-lg font-bold text-ink-950">
                Monday – Sunday
              </p>
              <p className="text-[0.92rem] text-ink-500">10:00 AM – 2:00 PM</p>
              <div className="mt-5">
                <Button to="/book#appointment" size="md">
                  Book a slot
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal
                  key={item.q}
                  delay={i * 60}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                    isOpen ? "border-brand-200 shadow-soft" : "border-ink-100 hover:border-ink-200"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span
                        className={`text-[0.98rem] font-bold transition-colors ${
                          isOpen ? "text-brand-700" : "text-ink-900"
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 bg-brand-600 text-white"
                            : "bg-ink-50 text-ink-500"
                        }`}
                      >
                        <Icon name="chevron" className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[0.92rem] leading-relaxed text-ink-500 sm:px-6 sm:pb-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
