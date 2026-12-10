import AnatomyExplorer from "../components/AnatomyExplorer";
import { HydrationCalculator, StoneRiskCheck } from "../components/HealthTools";
import Icon from "../components/Icon";
import { Button, Eyebrow, PageBanner } from "../components/ui";

export default function ToolsPage() {
  return (
    <>
      <PageBanner
        eyebrow="New · Interactive Patient Tools"
        title="Understand your"
        highlight="urology health"
        description="Three free tools built around the questions our patients in Cuttack ask most: where the problem actually is, how much water you should be drinking, and whether you are at risk of forming a kidney stone."
        crumb="Health Tools"
        actions={
          <>
            <Button to="/book#appointment" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
              Book Consultation
            </Button>
            <Button to="/conditions" variant="outline" size="lg">
              Problems A–Z
            </Button>
          </>
        }
      />

      {/* ---------- Tool 01: interactive anatomy ---------- */}
      <AnatomyExplorer />

      {/* ---------- Tools 02 & 03: calculators ---------- */}
      <section className="relative bg-ink-50/70 py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-gridline text-ink-900/[0.03]" />
        <div className="container-x relative">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow>Practical self-checks</Eyebrow>
            <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl">
              Two minutes that could{" "}
              <span className="font-serif font-medium tracking-normal text-brand-700 italic">
                prevent a stone
              </span>
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-500">
              These tools work entirely in your browser. Your answers are never stored, sent or
              shared with anyone — not even us.
            </p>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            <HydrationCalculator />
            <StoneRiskCheck />
          </div>

          {/* ---------- Safety / next step strip ---------- */}
          <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-ink-100 bg-white p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Icon name="shield" className="h-5.5 w-5.5" />
            </span>
            <div className="flex-1">
              <h3 className="text-[1rem] font-bold">A tool can guide you, not diagnose you</h3>
              <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-500">
                Pain, fever, blood in urine or an inability to pass urine needs a real examination.
                Bring your questions — and any previous reports — to Dr. Prabash Nayak at our
                Mahanadi Vihar OPD, open all seven days from 10:00 AM to 2:00 PM.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button to="/book#appointment" variant="outline" size="md">
                Book OPD
              </Button>
              <Button to="/conditions" size="md">
                Read the A–Z guide
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
