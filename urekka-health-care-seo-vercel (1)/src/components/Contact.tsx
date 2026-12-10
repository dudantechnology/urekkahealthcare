import { clinic } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Button, Eyebrow, SectionHeading } from "./ui";

const contactCards = [
  {
    icon: "pin" as const,
    title: "Visit the clinic",
    lines: clinic.addressLines,
    action: { label: "Open in Google Maps", href: clinic.mapLink },
  },
  {
    icon: "phone" as const,
    title: "Call or WhatsApp",
    lines: [clinic.phoneDisplay, "Front desk · 10:00 AM – 2:00 PM"],
    action: { label: "Message us on WhatsApp", href: clinic.whatsapp },
  },
  {
    icon: "mail" as const,
    title: "Email",
    lines: [clinic.email, "Reports and appointment queries"],
    action: { label: "Send an email", href: `mailto:${clinic.email}` },
  },
  {
    icon: "clock" as const,
    title: "Opening hours",
    lines: ["Monday – Sunday", "10:00 AM – 2:00 PM", "Emergency: call before visiting"],
    action: null,
  },
];

export default function Contact({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Find us"
          title="Easy to reach from"
          highlight="anywhere in Cuttack"
          description="We are in Mahanadi Vihar, right beside Haramani Mandap — a short walk from Katha Jori and a few minutes from Jobra, Chauliaganj and Badambadi."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card, i) => (
            <Reveal
              key={card.title}
              as="article"
              delay={i * 90}
              className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon name={card.icon} className="h-5.5 w-5.5" />
              </span>
              <h3 className="mt-5 text-[1rem] font-bold">{card.title}</h3>
              <div className="mt-2.5 flex-1 space-y-1">
                {card.lines.map((line, j) => (
                  <p key={j} className="text-[0.86rem] leading-relaxed text-ink-500">
                    {line}
                  </p>
                ))}
              </div>
              {card.action && (
                <a
                  href={card.action.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-brand-700 transition hover:gap-2.5 hover:text-brand-800"
                >
                  {card.action.label}
                  <Icon name="arrow" className="h-3.5 w-3.5" />
                </a>
              )}
            </Reveal>
          ))}
        </div>

        {/* ---------- Map ---------- */}
        <Reveal delay={120} className="mt-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-ink-100 bg-white shadow-soft">
            <div className="flex flex-col gap-4 border-b border-ink-100 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                  <Icon name="pin" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.95rem] font-bold text-ink-950">
                    Urekka Health Care · Mahanadi Vihar
                  </p>
                  <p className="mt-0.5 text-[0.85rem] text-ink-500">
                    Near Haramani Mandap, Cuttack – 753004
                  </p>
                </div>
              </div>
              <Button
                href={clinic.mapLink}
                variant="outline"
                target="_blank"
                rel="noreferrer"
                icon={<Icon name="arrow" className="h-4 w-4" />}
              >
                Get directions
              </Button>
            </div>
            <div className="relative h-[22rem] w-full bg-ink-100 sm:h-[26rem]">
              <iframe
                title="Map showing Urekka Health Care, Mahanadi Vihar, Cuttack"
                src={clinic.mapEmbed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </Reveal>

        {/* ---------- Bottom CTA ---------- */}
        {showCta && (
        <Reveal delay={80} className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-7 py-12 text-center sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.09]" />
            <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-400/25 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <Eyebrow className="border-white/25 bg-white/10 text-brand-100">
                Take the first step today
              </Eyebrow>
              <h2 className="mt-6 text-3xl leading-[1.15] font-bold text-white sm:text-4xl">
                Stop living with the pain. Get a proper diagnosis.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-brand-100">
                Kidney stones, prostate trouble, recurrent infection or a sensitive men's
                health concern — a short consultation is usually all it takes to know where
                you stand. Join the 1 lakh+ patients who have trusted Urekka Health Care.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Button
                  to="/book#appointment"
                  variant="white"
                  size="lg"
                  icon={<Icon name="calendar" className="h-4.5 w-4.5" />}
                >
                  Book an Appointment
                </Button>
                <a
                  href={clinic.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-full border border-white/30 px-7 text-[0.95rem] font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
        )}
      </div>
    </section>
  );
}
