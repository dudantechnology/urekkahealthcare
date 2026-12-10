import { useMemo, useState } from "react";
import { clinic } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Button, SectionHeading } from "./ui";

type Category = "stone" | "uti" | "prostate" | "fertility" | "paediatric" | "general";

type Option = { label: string; value: string };

const questions: { id: string; question: string; help: string; options: Option[] }[] = [
  {
    id: "main",
    question: "What is bothering you the most?",
    help: "Choose the one symptom that troubles you right now.",
    options: [
      { label: "Pain in the lower back or side", value: "flank" },
      { label: "Burning or pain while urinating", value: "burning" },
      { label: "Waking up repeatedly at night to urinate", value: "nocturia" },
      { label: "Weak urine flow or straining", value: "flow" },
      { label: "Blood in the urine", value: "blood" },
      { label: "Trouble conceiving / sexual health concern", value: "fertility" },
      { label: "Bed-wetting in a child", value: "child" },
      { label: "Routine check-up or something else", value: "general" },
    ],
  },
  {
    id: "duration",
    question: "How long has this been going on?",
    help: "This helps us judge how quickly you should be seen.",
    options: [
      { label: "Just a day or two", value: "days" },
      { label: "A couple of weeks", value: "weeks" },
      { label: "Several months", value: "months" },
      { label: "It comes and goes", value: "onoff" },
    ],
  },
  {
    id: "who",
    question: "Who is this appointment for?",
    help: "Some conditions are far more common in a particular age group.",
    options: [
      { label: "An adult man", value: "man" },
      { label: "An adult woman", value: "woman" },
      { label: "A child", value: "child" },
      { label: "I would rather not say", value: "na" },
    ],
  },
];

const weights: Record<string, Partial<Record<Category, number>>> = {
  flank: { stone: 3, uti: 1 },
  burning: { uti: 3, stone: 1 },
  nocturia: { prostate: 3 },
  flow: { prostate: 3 },
  blood: { stone: 2, uti: 2, prostate: 1 },
  fertility: { fertility: 3 },
  child: { paediatric: 3 },
  general: { general: 2 },
  days: {},
  weeks: {},
  months: { prostate: 1 },
  onoff: {},
  man: {},
  woman: {},
  na: {},
};

const results: Record<
  Category,
  { title: string; summary: string; tests: string[]; department: string }
> = {
  stone: {
    title: "Possibly a kidney or ureteric stone",
    summary:
      "One-sided flank pain that comes in waves, sometimes with nausea or blood in the urine, is the classic picture of a stone. A scan settles it in minutes.",
    tests: ["Ultrasound KUB", "Urine routine", "Serum creatinine"],
    department: "Kidney & urinary stone",
  },
  uti: {
    title: "Possibly a urinary tract infection",
    summary:
      "Burning, urgency and lower abdominal discomfort usually mean an infection — especially if it keeps returning. A urine culture tells us exactly which antibiotic will work.",
    tests: ["Urine routine", "Culture & sensitivity", "Ultrasound if recurrent"],
    department: "UTI & bladder care",
  },
  prostate: {
    title: "Possibly prostate enlargement (BPH)",
    summary:
      "Getting up two or more times at night, a weak stream and straining are the typical signs of an enlarged prostate. Very treatable, including with laser surgery.",
    tests: ["PSA blood test", "Urine flow study", "Prostate ultrasound"],
    department: "Prostate / laser surgery",
  },
  fertility: {
    title: "Men's health & fertility work-up",
    summary:
      "Concerns about conception, erection or performance are common and very often fixable. Everything is discussed privately, one-to-one.",
    tests: ["Semen analysis", "Hormone profile", "Scrotal ultrasound"],
    department: "Men's health & fertility",
  },
  paediatric: {
    title: "Paediatric urology",
    summary:
      "Bed-wetting, phimosis and recurrent urine infections in children respond well to simple, gentle treatment and counselling.",
    tests: ["Urine routine", "Ultrasound", "Voiding & growth history"],
    department: "Paediatric urology",
  },
  general: {
    title: "General urology consultation",
    summary:
      "The best first step is a full consultation. Bring any previous reports and we will review them with you and plan only the tests you actually need.",
    tests: ["Urine routine", "Ultrasound if indicated", "Full history review"],
    department: "General consultation",
  },
};

const categoryLabels: Record<Category, string> = {
  stone: "Stone care",
  uti: "Bladder & infection",
  prostate: "Prostate",
  fertility: "Men's health",
  paediatric: "Children",
  general: "General",
};

export default function SymptomChecker() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const done = step >= questions.length;

  const pick = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setStep((s) => s + 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  const outcome = useMemo(() => {
    const scores: Record<Category, number> = {
      stone: 0,
      uti: 0,
      prostate: 0,
      fertility: 0,
      paediatric: 0,
      general: 0,
    };

    for (const value of Object.values(answers)) {
      const w = weights[value];
      if (!w) continue;
      for (const [cat, points] of Object.entries(w)) {
        scores[cat as Category] += points ?? 0;
      }
    }

    // Extra signal from the follow-up answers
    if (answers.who === "child") scores.paediatric += 2;
    if (answers.who === "man" && (answers.main === "nocturia" || answers.main === "flow")) {
      scores.prostate += 1;
    }
    if (answers.who === "woman" && answers.main === "burning") scores.uti += 1;

    const ranked = (Object.entries(scores) as [Category, number][]).sort((a, b) => b[1] - a[1]);
    const top = ranked[0][1] > 0 ? ranked[0][0] : "general";

    const urgent =
      answers.main === "blood" ||
      (answers.duration === "days" && (answers.main === "flank" || answers.main === "burning"));

    return { category: top, urgent, runnerUp: ranked[1][0] };
  }, [answers]);

  const result = results[outcome.category];
  const progress = done ? 100 : (step / questions.length) * 100;

  return (
    <section id="symptom-check" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="New · Symptom check"
          title="Not sure what is wrong?"
          highlight="Answer three questions."
          description="A quick, private self-check that points you to the right department before you even step into the clinic. Nothing is stored or sent anywhere."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
          {/* ---------- Tool ---------- */}
          <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-ink-100 bg-white shadow-lift">
            {/* header */}
            <div className="flex items-center justify-between gap-4 border-b border-ink-100 bg-ink-50/60 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white">
                  <Icon name="spark" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.95rem] font-bold text-ink-950">Symptom check</p>
                  <p className="text-[0.78rem] text-ink-400">
                    {done ? "Your result is ready" : `Question ${step + 1} of ${questions.length}`}
                  </p>
                </div>
              </div>
              {!done && step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="text-[0.8rem] font-bold text-ink-500 transition hover:text-brand-700"
                >
                  ← Back
                </button>
              )}
            </div>

            {/* progress */}
            <div className="h-1 w-full bg-ink-100">
              <div
                className="h-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="p-6 sm:p-8">
              {!done ? (
                <div>
                  <h3 className="text-xl leading-snug font-bold sm:text-[1.4rem]">
                    {questions[step].question}
                  </h3>
                  <p className="mt-2 text-[0.9rem] text-ink-400">{questions[step].help}</p>

                  <div className="mt-6 grid gap-2.5">
                    {questions[step].options.map((option) => {
                      const selected = answers[questions[step].id] === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => pick(questions[step].id, option.value)}
                          className={`group flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left text-[0.92rem] font-medium transition-all duration-200 ${
                            selected
                              ? "border-brand-600 bg-brand-50 text-brand-800"
                              : "border-ink-200 bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-800"
                          }`}
                        >
                          <span>{option.label}</span>
                          <span
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition ${
                              selected
                                ? "border-brand-600 bg-brand-600 text-white"
                                : "border-ink-200 text-ink-300 group-hover:border-brand-400 group-hover:text-brand-500"
                            }`}
                          >
                            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-brand-600 px-3 py-1.5 text-[0.7rem] font-bold tracking-[0.12em] text-white uppercase">
                      {categoryLabels[outcome.category]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.72rem] font-bold ${
                        outcome.urgent
                          ? "bg-rose-50 text-rose-700"
                          : "bg-ink-100 text-ink-600"
                      }`}
                    >
                      <Icon name={outcome.urgent ? "clock" : "check"} className="h-3.5 w-3.5" />
                      {outcome.urgent ? "Seen within 24–48 hours" : "Routine appointment is fine"}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl leading-snug font-bold">{result.title}</h3>
                  <p className="mt-3.5 text-[0.98rem] leading-relaxed text-ink-500">
                    {result.summary}
                  </p>

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-ink-100 bg-ink-50/60 p-5">
                      <p className="text-[0.68rem] font-bold tracking-[0.16em] text-ink-400 uppercase">
                        Tests usually done first
                      </p>
                      <ul className="mt-3 space-y-2">
                        {result.tests.map((t) => (
                          <li key={t} className="flex items-start gap-2.5 text-[0.88rem] text-ink-700">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
                      <p className="text-[0.68rem] font-bold tracking-[0.16em] text-brand-600 uppercase">
                        Recommended department
                      </p>
                      <p className="mt-3 font-display text-lg leading-snug font-bold text-brand-900">
                        {result.department}
                      </p>
                      <p className="mt-2 text-[0.85rem] leading-relaxed text-brand-700">
                        Consulted by Dr. Prabash Nayak at the Mahanadi Vihar clinic.
                      </p>
                    </div>
                  </div>

                  {outcome.runnerUp && outcome.runnerUp !== outcome.category && (
                    <p className="mt-5 text-[0.85rem] leading-relaxed text-ink-400">
                      A second possibility is{" "}
                      <strong className="font-semibold text-ink-600">
                        {categoryLabels[outcome.runnerUp]}
                      </strong>
                      . The consultation will confirm which one it is.
                    </p>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <Button
                      to="/book#appointment"
                      size="lg"
                      icon={<Icon name="calendar" className="h-4.5 w-4.5" />}
                    >
                      Book this consultation
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={restart}
                      icon={<Icon name="arrow" className="h-4 w-4 rotate-180" />}
                    >
                      Start again
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* ---------- Side notes ---------- */}
          <div className="space-y-5">
            <Reveal delay={90} className="rounded-2xl border border-ink-100 bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Icon name="shield" className="h-5.5 w-5.5" />
              </span>
              <h3 className="mt-4 text-[1rem] font-bold">Private by design</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-500">
                Your answers never leave this page. There is no form to submit, no account
                to create and nothing stored on our servers.
              </p>
            </Reveal>

            <Reveal delay={160} className="rounded-2xl border border-ink-100 bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Icon name="clock" className="h-5.5 w-5.5" />
              </span>
              <h3 className="mt-4 text-[1rem] font-bold">Save time at the clinic</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-500">
                Arriving with a likely answer means the consultation spends its time on
                confirming the diagnosis and explaining your options — not on basics.
              </p>
            </Reveal>

            <Reveal delay={230} className="rounded-2xl border border-rose-100 bg-rose-50 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-rose-600 ring-1 ring-rose-100">
                <Icon name="spark" className="h-5.5 w-5.5" />
              </span>
              <h3 className="mt-4 text-[1rem] font-bold text-rose-900">
                This is guidance, not a diagnosis
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-rose-700/90">
                Many conditions share the same symptoms, and only an examination plus tests
                can tell them apart. Please do not start or stop any medicine based on this
                result. If symptoms are severe, call {clinic.phoneDisplay} or visit
                immediately.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
