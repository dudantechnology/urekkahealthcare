import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
const DoctorPortfolio = lazy(() => import("../components/DoctorPortfolio"));
import Hero from "../components/Hero";
import Icon from "../components/Icon";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Stats from "../components/Stats";
const Faq = lazy(() => import("../components/Faq"));
const ReviewHelper = lazy(() => import("../components/ReviewHelper"));
const Testimonials = lazy(() => import("../components/Testimonials"));
import TiltCard from "../components/TiltCard";
import { Button, Eyebrow, SectionHeading } from "../components/ui";
import { clinic, services } from "../data";

const pageDirectory = [
  {
    to: "/dr-prabash-nayak",
    tag: "Chief Specialist",
    title: "Best Urologist in Cuttack — Dr. Prabash Nayak",
    body: "One of Odisha's most trusted urologists, practising since 2002. Patients from Cuttack, Bhubaneswar and all over Odisha.",
    cta: "View doctor portfolio",
  },
  {
    to: "/conditions",
    tag: "69 Urology Problems",
    title: "A–Z Conditions & Symptom Check",
    body: "Answer 3 quick private questions, browse all urology problems, or print a clean PDF guide.",
    cta: "Open A–Z library",
  },
  {
    to: "/services",
    tag: "Treatments & Screening",
    title: "Laser Surgery & Health Check-ups",
    body: "RIRS, URS, PCNL stone care, HoLEP laser prostate surgery and structured diagnostic panels.",
    cta: "Explore services",
  },
  {
    to: "/gallery",
    tag: "Clinic Tour",
    title: "Inside Urekka Health Care",
    body: "See our reception lounge, consultation room, Holmium laser OT, ultrasound & in-house lab.",
    cta: "View clinic photos",
  },
];

export default function HomePage() {
  const topServices = services.slice(0, 6);

  return (
    <>
      <Hero />
      <Stats />
      <Marquee />
      <Suspense fallback={null}><DoctorPortfolio /></Suspense>

      {/* ---------- Featured Services Preview ---------- */}
      <section className="relative py-24 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we treat"
            title="Specialised urology care,"
            highlight="under one roof"
            description="From kidney stones and prostate surgery to confidential men's health and children's urology — 82+ procedures handled in Mahanadi Vihar, Cuttack."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topServices.map((service, i) => (
              <TiltCard key={service.title}>
                <Reveal
                  as="article"
                  delay={(i % 3) * 100}
                  className="card-3d shine group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200"
                >
                  <span className="icon-3d grid h-13 w-13 place-items-center rounded-2xl text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3">
                    <Icon name={service.icon} className="h-6.5 w-6.5" />
                  </span>

                  <h3 className="mt-5 text-[1.06rem] leading-snug font-bold">{service.title}</h3>
                  <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-ink-500">
                    {service.body}
                  </p>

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
                </Reveal>
              </TiltCard>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button to="/services" size="lg" icon={<Icon name="arrow" className="h-4.5 w-4.5" />}>
              View all 9 services &amp; health check-ups
            </Button>
            <Button to="/conditions" variant="outline" size="lg">
              Browse 69 Urology Problems (A–Z)
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Multi-Page Explore Hub ---------- */}
      <section className="relative bg-gradient-to-b from-brand-50/30 to-transparent py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-gridline text-ink-900/[0.03]" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Explore our clinic"
            title="Everything you need,"
            highlight="organised clearly"
            description="Jump directly to the section that helps you most — whether you want to know Dr. Nayak's background, check a symptom, or see inside our clinic."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pageDirectory.map((item, i) => (
              <Reveal key={item.to} delay={i * 80} className="h-full">
                <Link
                  to={item.to}
                  className="card-3d shine group flex h-full flex-col justify-between rounded-3xl border border-ink-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300"
                >
                  <div>
                    <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-[0.68rem] font-bold tracking-[0.14em] text-brand-700 uppercase">
                      {item.tag}
                    </span>
                    <h3 className="mt-4 text-lg leading-snug font-bold text-ink-950 transition group-hover:text-brand-700">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-500">
                      {item.body}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition group-hover:gap-2.5">
                    {item.cta}
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- New: Interactive Health Tools Teaser ---------- */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <div className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-brand-100/70 blur-3xl" />
        <div className="container-x relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                Just added · Patient health tools
              </span>

              <h2 className="mt-5 text-3xl leading-[1.14] font-bold sm:text-4xl">
                Explore your{" "}
                <span className="font-serif font-medium tracking-normal text-brand-700 italic">
                  urology health
                </span>{" "}
                before you even visit.
              </h2>

              <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-600">
                Three free, private tools built around the questions patients in Cuttack ask us
                most. No sign-up, no data stored — just clear answers in under two minutes.
              </p>

              <ul className="mt-7 space-y-3.5">
                {[
                  { icon: "stone" as const, title: "Interactive anatomy guide", body: "Tap the urinary tract diagram to understand exactly where your problem is." },
                  { icon: "lab" as const, title: "Daily water calculator", body: "A personalised hydration target to help prevent new kidney stones." },
                  { icon: "shield" as const, title: "Stone risk check", body: "Seven quick questions, an instant risk score and practical prevention tips." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon name={item.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span>
                      <span className="block text-[0.94rem] font-bold text-ink-950">{item.title}</span>
                      <span className="mt-0.5 block text-[0.86rem] leading-relaxed text-ink-500">{item.body}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button to="/tools" size="lg" icon={<Icon name="arrow" className="h-4.5 w-4.5" />}>
                  Try the Health Tools
                </Button>
                <Button to="/conditions" variant="outline" size="lg">
                  Browse Problems A–Z
                </Button>
              </div>
            </div>

            {/* Artistic preview card */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-ink-100 bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-7 shadow-lift sm:p-9">
                <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.09]" />
                <div className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-brand-400/25 blur-3xl" />

                <div className="relative">
                  <p className="text-[0.68rem] font-bold tracking-[0.2em] text-brand-300 uppercase">
                    Preview · Stone risk check
                  </p>

                  <div className="mt-6 flex items-center gap-6">
                    <div className="relative h-28 w-28 shrink-0">
                      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
                        <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="13" />
                        <circle
                          cx="70"
                          cy="70"
                          r="54"
                          fill="none"
                          stroke="#77dfba"
                          strokeWidth="13"
                          strokeLinecap="round"
                          strokeDasharray={339.3}
                          strokeDashoffset={339.3 * 0.38}
                        />
                      </svg>
                      <span className="absolute inset-0 grid place-items-center font-serif text-2xl font-semibold text-white">
                        62%
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-xl font-bold text-white">Moderate–higher risk</p>
                      <p className="mt-1.5 text-[0.86rem] leading-relaxed text-brand-100">
                        A few changes now can make a real difference.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 space-y-2.5">
                    {["Have you passed a stone before?", "Do you drink less than 2 L a day?", "Do you work outdoors in the heat?"].map((q, i) => (
                      <div
                        key={q}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3"
                      >
                        <span className="text-[0.84rem] text-white/90">
                          <span className="mr-2 font-bold text-brand-300">0{i + 1}</span>
                          {q}
                        </span>
                        <span className="flex gap-1.5">
                          <span className={`rounded-md px-2 py-1 text-[0.68rem] font-bold ${i === 1 ? "bg-brand-400 text-ink-950" : "bg-white/10 text-white/60"}`}>Yes</span>
                          <span className={`rounded-md px-2 py-1 text-[0.68rem] font-bold ${i === 1 ? "bg-white/10 text-white/60" : "bg-white/20 text-white"}`}>No</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/tools"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-brand-400 decoration-2 underline-offset-4 transition hover:decoration-white"
                  >
                    Open the full tool
                    <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* floating badge */}
              <div className="absolute -bottom-4 -left-3 hidden items-center gap-2.5 rounded-2xl border border-ink-100 bg-white px-4 py-3 shadow-lift sm:flex">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name="shield" className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className="block text-[0.8rem] font-bold text-ink-950">100% private</span>
                  <span className="block text-[0.72rem] text-ink-400">Nothing is stored</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <Testimonials />
        <Faq />
        <ReviewHelper />
      </Suspense>

      {/* ---------- Home Bottom Appointment Banner ---------- */}
      <section className="relative pb-24 lg:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-7 py-12 text-center sm:px-14 sm:py-16">
              <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.09]" />
              <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-400/25 blur-3xl" />

              <div className="relative mx-auto max-w-2xl">
                <Eyebrow className="border-white/25 bg-white/10 text-brand-100">
                  Mahanadi Vihar · Cuttack
                </Eyebrow>
                <h2 className="mt-6 text-3xl leading-[1.15] font-bold text-white sm:text-4xl">
                  Ready to consult Dr. Prabash Nayak?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[1.02rem] leading-relaxed text-brand-100">
                  Open Monday to Sunday from 10:00 AM to 2:00 PM. Book your preferred OPD slot
                  online or message us directly on WhatsApp.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Button
                    to="/book#appointment"
                    variant="white"
                    size="lg"
                    icon={<Icon name="calendar" className="h-4.5 w-4.5" />}
                  >
                    Book OPD Appointment
                  </Button>
                  <a
                    href={clinic.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-13 items-center gap-2 rounded-full border border-white/30 px-7 text-[0.95rem] font-semibold text-white transition hover:border-white hover:bg-white/10"
                  >
                    <Icon name="whatsapp" className="h-5 w-5" />
                    WhatsApp Clinic
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
