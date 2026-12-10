import { clinic } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Button, Eyebrow } from "./ui";

const flags: { title: string; why: string; icon: "clock" | "laser" | "stone" | "uti" | "shield" | "spark" }[] = [
  {
    title: "Fever with shivering and flank pain",
    why: "Can indicate an infected, obstructed kidney. This needs same-day treatment to protect the kidney.",
    icon: "clock",
  },
  {
    title: "Completely unable to pass urine",
    why: "A blocked outlet is an emergency and must be relieved within hours, not days.",
    icon: "uti",
  },
  {
    title: "Visible blood in the urine",
    why: "Often a stone or infection, but it must always be checked to rule out anything more serious.",
    icon: "stone",
  },
  {
    title: "Sudden severe testicular pain",
    why: "Twisting of the testicle has a narrow window for saving the organ. Treat it as urgent.",
    icon: "laser",
  },
  {
    title: "Pus or foul discharge",
    why: "Suggests a significant infection that needs culture-guided antibiotics, not over-the-counter ones.",
    icon: "shield",
  },
  {
    title: "Unexplained weight loss with urinary symptoms",
    why: "Never ignore this combination. Early evaluation makes every option easier.",
    icon: "spark",
  },
];

export default function WarningSigns() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* ---------- Intro ---------- */}
          <div>
            <Eyebrow className="border-rose-200 bg-rose-50 text-rose-700">
              Do not ignore these
            </Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.14] font-bold sm:text-4xl lg:text-[2.6rem]">
              Warning signs that need a urologist{" "}
              <span className="text-rose-600">quickly</span>
            </h2>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-500">
              Most urinary complaints are not emergencies. But a handful genuinely are, and
              delaying them by even a few hours can change the outcome. If any of these
              apply to you, do not wait for an appointment slot.
            </p>

            <div className="mt-9 rounded-2xl border border-rose-100 bg-rose-50 p-6">
              <p className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.16em] text-rose-600 uppercase">
                <Icon name="phone" className="h-3.5 w-3.5" />
                Urgent? Call the clinic first
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-rose-800">
                Our team will tell you honestly whether you need to come straight in, go to
                a hospital casualty, or wait for the next OPD slot.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={clinic.phoneHref} icon={<Icon name="phone" className="h-4 w-4" />}>
                  {clinic.phoneDisplay}
                </Button>
                <Button
                  href={clinic.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  icon={<Icon name="whatsapp" className="h-4 w-4" />}
                >
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>

          {/* ---------- List ---------- */}
          <div className="space-y-3.5">
            {flags.map((flag, i) => (
              <Reveal
                key={flag.title}
                delay={i * 80}
                className="group flex gap-4.5 rounded-2xl border border-ink-100 bg-white p-5 transition-all duration-300 hover:border-rose-200 hover:shadow-soft"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-600 ring-1 ring-rose-100 transition group-hover:bg-rose-600 group-hover:text-white">
                  <Icon name={flag.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-[0.98rem] leading-snug font-bold text-ink-950">
                    {flag.title}
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-500">
                    {flag.why}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={flags.length * 80} className="pt-2">
              <p className="text-[0.82rem] leading-relaxed text-ink-400">
                None of the above, but something still feels wrong? Trust that instinct and
                book a consultation — early evaluation brings lasting peace of mind.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
