import { clinic } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { Button, SectionHeading } from "./ui";

type Pack = {
  name: string;
  duration: string;
  tagline: string;
  includes: string[];
  best: string;
  highlight?: boolean;
  badge?: string;
};

const packs: Pack[] = [
  {
    name: "Kidney Stone Health Check",
    duration: "Same-day evaluation",
    tagline: "For flank pain, past stones or a family history of stones.",
    includes: [
      "Ultrasound KUB",
      "Urine routine & microscopy",
      "Serum creatinine & urea",
      "Urologist consultation",
    ],
    best: "Adults 18–60",
  },
  {
    name: "Prostate & Men's Wellness",
    duration: "Complete screening",
    tagline: "For night-time urination, weak flow or routine screening after 40.",
    includes: [
      "PSA blood test",
      "Clinical prostate examination",
      "Prostate ultrasound with residual urine",
      "Urologist consultation",
    ],
    best: "Men 40+",
    highlight: true,
    badge: "Most booked",
  },
  {
    name: "Recurrent UTI Panel",
    duration: "Targeted work-up",
    tagline: "For repeat urine infections in men, women or children.",
    includes: [
      "Urine culture & sensitivity",
      "Urine routine",
      "KUB ultrasound",
      "Urologist consultation",
    ],
    best: "All ages",
  },
  {
    name: "Male Fertility Screening",
    duration: "Confidential work-up",
    tagline: "For couples trying to conceive, or a previous abnormal report.",
    includes: [
      "Semen analysis",
      "Hormone profile",
      "Scrotal & Doppler ultrasound",
      "Private consultation",
    ],
    best: "Men 18–45",
  },
];

export default function Packages() {
  return (
    <section id="packages" className="relative bg-ink-50/60 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gridline text-ink-900/[0.03]" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Preventive & diagnostic panels"
          title="Comprehensive urology"
          highlight="health check-up packages"
          description="Structured diagnostic panels that combine essential lab tests, high-resolution ultrasound and a specialist consultation in a single coordinated visit."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packs.map((pack, i) => (
            <TiltCard key={pack.name}>
            <Reveal
              as="article"
              delay={i * 90}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift ${
                pack.highlight
                  ? "border-brand-500 shadow-soft ring-1 ring-brand-500/20"
                  : "border-ink-100"
              }`}
            >
              {pack.badge && (
                <span className="absolute top-0 right-0 rounded-bl-xl bg-brand-600 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.12em] text-white uppercase">
                  {pack.badge}
                </span>
              )}

              <p className="text-[0.7rem] font-bold tracking-[0.14em] text-ink-400 uppercase">
                {pack.best}
              </p>

              <h3 className="mt-3 text-[1.05rem] leading-snug font-bold text-ink-950">
                {pack.name}
              </h3>

              <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[0.74rem] font-semibold text-brand-700">
                <Icon name="clock" className="h-3.5 w-3.5" />
                {pack.duration}
              </div>

              <p className="mt-4 text-[0.86rem] leading-relaxed text-ink-500">{pack.tagline}</p>

              <div className="my-5 h-px bg-ink-100" />

              <ul className="flex-1 space-y-2.5">
                {pack.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.86rem] text-ink-700">
                    <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                      <Icon name="check" className="h-3 w-3" strokeWidth={2.8} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                to="/book#appointment"
                variant={pack.highlight ? "primary" : "outline"}
                className="mt-6 w-full"
              >
                Book this check-up
              </Button>
            </Reveal>
            </TiltCard>
          ))}
        </div>

        {/* ---------- Preparation guidelines ---------- */}
        <Reveal delay={120} className="mt-8">
          <div className="flex flex-col gap-5 rounded-2xl border border-ink-100 bg-white p-6 sm:flex-row sm:items-start sm:gap-8 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Icon name="shield" className="h-5.5 w-5.5" />
            </span>
            <div className="flex-1">
              <h3 className="text-[1rem] font-bold">How to prepare for your health check-up</h3>
              <div className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {[
                  "Arrive with a comfortably full bladder for KUB and prostate ultrasound scans.",
                  "Bring any previous ultrasound, X-ray, blood or urine reports for comparison.",
                  "Carry a list of regular medicines you take for blood pressure, sugar or other conditions.",
                  "Most routine blood and urine reports are reviewed with the specialist the same day.",
                  "Urine culture reports take 48–72 hours; we share updates directly on WhatsApp.",
                  "For fertility screening, call our desk beforehand for sample preparation instructions.",
                ].map((line) => (
                  <p key={line} className="flex items-start gap-2.5 text-[0.86rem] leading-relaxed text-ink-500">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                    {line}
                  </p>
                ))}
              </div>
            </div>
            <Button href={clinic.phoneHref} variant="outline" className="shrink-0">
              Talk to our desk
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
