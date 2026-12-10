import { useEffect, useState } from "react";
import Icon from "./Icon";
import { Button } from "./ui";

/* ============================================================
   1. Daily water intake calculator (kidney-stone prevention)
   ============================================================ */

type Activity = "low" | "moderate" | "high";
type Climate = "normal" | "hot";

const activityExtra: Record<Activity, number> = { low: 0, moderate: 400, high: 750 };
const climateExtra: Record<Climate, number> = { normal: 0, hot: 500 };

const schedule = [
  "On waking",
  "After breakfast",
  "Mid-morning",
  "After lunch",
  "Mid-afternoon",
  "Early evening",
];

function Glass({ filled, delay }: { filled: boolean; delay: number }) {
  return (
    <span className="relative inline-block h-10 w-6 overflow-hidden rounded-b-lg rounded-t-sm border-2 border-brand-300 bg-white sm:h-11 sm:w-7">
      <span
        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-600 to-brand-400 transition-all duration-700 ease-out"
        style={{ height: filled ? "100%" : "0%", transitionDelay: `${delay}ms` }}
      />
      <span className="absolute inset-x-0.5 top-1 h-0.5 rounded-full bg-brand-200" />
    </span>
  );
}

export function HydrationCalculator() {
  const [weight, setWeight] = useState(65);
  const [activity, setActivity] = useState<Activity>("moderate");
  const [climate, setClimate] = useState<Climate>("hot");
  const [hadStone, setHadStone] = useState(false);

  // 33 ml/kg baseline + activity + climate + extra for a previous stone former.
  const raw = weight * 33 + activityExtra[activity] + climateExtra[climate] + (hadStone ? 500 : 0);
  const litres = Math.min(4.5, Math.max(1.5, Math.round(raw / 100) / 10));
  const glasses = Math.round((litres * 1000) / 250);

  const chip = (selected: boolean) =>
    `rounded-xl border px-3 py-2 text-[0.82rem] font-semibold transition ${
      selected
        ? "border-brand-600 bg-brand-600 text-white"
        : "border-ink-200 bg-white text-ink-600 hover:border-brand-300 hover:text-brand-700"
    }`;

  return (
    <div className="flex h-full flex-col rounded-[1.75rem] border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
      <div className="flex items-start gap-3.5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
          <Icon name="lab" className="h-5.5 w-5.5" />
        </span>
        <div>
          <h3 className="text-lg leading-snug font-bold">Daily water intake</h3>
          <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-500">
            Low urine volume is the single biggest driver of kidney stones. Find a realistic daily target for you.
          </p>
        </div>
      </div>

      {/* Inputs */}
      <div className="mt-7 space-y-5">
        <label className="block">
          <span className="flex items-baseline justify-between text-[0.84rem] font-semibold text-ink-800">
            Body weight
            <strong className="font-display text-lg text-brand-700">{weight} kg</strong>
          </span>
          <input
            type="range"
            min={30}
            max={140}
            step={1}
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            aria-label="Body weight in kilograms"
            className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-brand-600"
          />
          <span className="mt-1 flex justify-between text-[0.7rem] text-ink-400">
            <span>30 kg</span>
            <span>140 kg</span>
          </span>
        </label>

        <div>
          <p className="text-[0.84rem] font-semibold text-ink-800">Daily activity</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(["low", "moderate", "high"] as Activity[]).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setActivity(a)}
                aria-pressed={activity === a}
                className={chip(activity === a)}
              >
                {a === "low" ? "Desk work" : a === "moderate" ? "On my feet" : "Heavy work"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[0.84rem] font-semibold text-ink-800">Climate</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["normal", "hot"] as Climate[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setClimate(c)}
                aria-pressed={climate === c}
                className={chip(climate === c)}
              >
                {c === "normal" ? "Mild / indoor" : "Hot Odisha summer"}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setHadStone((v) => !v)}
          aria-pressed={hadStone}
          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left text-[0.86rem] font-semibold transition ${
            hadStone
              ? "border-brand-600 bg-brand-50 text-brand-800"
              : "border-ink-200 bg-white text-ink-700 hover:border-brand-300"
          }`}
        >
          I have had a kidney stone before
          <span
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              hadStone ? "bg-brand-600" : "bg-ink-200"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                hadStone ? "left-[1.4rem]" : "left-0.5"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Result */}
      <div className="mt-7 rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-white p-5">
        <p className="text-[0.68rem] font-bold tracking-[0.16em] text-brand-700 uppercase">Your daily target</p>
        <div className="mt-2 flex items-end gap-2">
          <span className="font-serif text-4xl leading-none font-semibold text-ink-950 tabular-nums">
            {litres.toFixed(1)}
          </span>
          <span className="pb-1 text-sm font-semibold text-ink-600">
            litres / day · about {glasses} glasses
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5" aria-label={`${glasses} glasses of water per day`}>
          {Array.from({ length: glasses }, (_, i) => (
            <Glass key={i} filled delay={i * 55} />
          ))}
        </div>

        <p className="mt-4 text-[0.82rem] leading-relaxed text-ink-600">
          Spread it across the day rather than drinking it all at once. A simple rhythm:
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
          {schedule.map((slot) => (
            <li key={slot} className="flex items-center gap-2 text-[0.8rem] text-ink-600">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              {slot}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 text-[0.76rem] leading-relaxed text-ink-400">
        General guidance only. If you have chronic kidney disease, heart failure, or have been
        told to restrict fluids, ask your doctor before increasing your water intake.
      </p>
    </div>
  );
}

/* ============================================================
   2. Kidney stone risk self-check
   ============================================================ */

type RiskQuestion = { id: string; text: string; points: number; tip: string };

const questions: RiskQuestion[] = [
  { id: "past", text: "Have you passed a kidney stone before?", points: 3, tip: "Ask about a 24-hour urine metabolic work-up — it can identify why stones keep returning." },
  { id: "family", text: "Does a parent or sibling get stones?", points: 2, tip: "Family history raises your lifetime risk; a baseline ultrasound is worth doing." },
  { id: "water", text: "Do you drink less than 2 litres of water a day?", points: 3, tip: "Aim for pale, straw-coloured urine throughout the day — the single most effective change." },
  { id: "salt", text: "Do you regularly eat salty or packaged foods?", points: 2, tip: "Cutting salt reduces the amount of calcium your kidneys excrete into urine." },
  { id: "heat", text: "Do you work outdoors or in a hot environment?", points: 2, tip: "Carry a bottle and sip every 30–40 minutes; sweat losses are easy to underestimate." },
  { id: "protein", text: "Is your diet heavy in red meat or animal protein?", points: 1, tip: "Balance with vegetables, dal and whole grains; keep protein portions moderate." },
  { id: "uti", text: "Do you get repeated urine infections?", points: 2, tip: "Recurrent infection can contribute to certain stone types — get a culture done." },
];

const maxScore = questions.reduce((sum, q) => sum + q.points, 0);
const CIRC = 2 * Math.PI * 54;

export function StoneRiskCheck() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [gauge, setGauge] = useState(0);

  const answered = Object.keys(answers).length;
  const score = questions.reduce((sum, q) => sum + (answers[q.id] ? q.points : 0), 0);
  const percent = Math.round((score / maxScore) * 100);
  const band =
    answered === 0
      ? { label: "Not started", color: "#8593a8", note: "Answer the questions to see your risk band." }
      : percent < 30
        ? { label: "Lower risk", color: "#0d8f6c", note: "Keep up the hydration and balanced diet." }
        : percent < 60
          ? { label: "Moderate risk", color: "#d97706", note: "A few changes now can make a real difference." }
          : { label: "Higher risk", color: "#e11d48", note: "Consider a screening ultrasound and a specialist opinion." };

  useEffect(() => {
    const id = window.setTimeout(() => setGauge(percent), 120);
    return () => window.clearTimeout(id);
  }, [percent]);

  const tips = questions.filter((q) => answers[q.id]);

  return (
    <div className="flex h-full flex-col rounded-[1.75rem] border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
      <div className="flex items-start gap-3.5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
          <Icon name="stone" className="h-5.5 w-5.5" />
        </span>
        <div>
          <h3 className="text-lg leading-snug font-bold">Kidney stone risk check</h3>
          <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-500">
            Seven quick yes / no questions. Nothing is saved or sent — the result appears instantly on this page.
          </p>
        </div>
      </div>

      {/* Questions */}
      <ul className="mt-7 space-y-2">
        {questions.map((q, i) => (
          <li key={q.id}>
            <div className="flex items-center justify-between gap-3 rounded-xl border border-ink-100 bg-ink-50/50 px-3.5 py-2.5">
              <span className="text-[0.86rem] leading-snug text-ink-700">
                <span className="mr-2 font-bold text-ink-300">{String(i + 1).padStart(2, "0")}</span>
                {q.text}
              </span>
              <span className="flex shrink-0 gap-1">
                {(["Yes", "No"] as const).map((choice) => {
                  const isYes = choice === "Yes";
                  const selected = answers[q.id] === isYes;
                  return (
                    <button
                      key={choice}
                      type="button"
                      aria-pressed={selected}
                      aria-label={`${q.text} — ${choice}`}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: isYes }))}
                      className={`h-8 min-w-11 rounded-lg px-2.5 text-xs font-bold transition ${
                        selected
                          ? isYes
                            ? "bg-brand-600 text-white"
                            : "bg-ink-700 text-white"
                          : "border border-ink-200 bg-white text-ink-500 hover:border-brand-300 hover:text-brand-700"
                      }`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {/* Result gauge */}
      <div className="mt-7 flex flex-col items-center gap-5 rounded-2xl border border-ink-100 bg-ink-50/60 p-5 sm:flex-row sm:gap-6">
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="70" cy="70" r="54" fill="none" stroke="#eceef2" strokeWidth="13" />
            <circle
              cx="70"
              cy="70"
              r="54"
              fill="none"
              stroke={band.color}
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC - (gauge / 100) * CIRC}
              style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(0.22,1,0.36,1), stroke 0.4s" }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className="font-serif text-3xl leading-none font-semibold text-ink-950 tabular-nums">
                {answered === 0 ? "—" : `${percent}%`}
              </p>
              <p className="mt-1 text-[0.65rem] font-bold tracking-[0.12em] text-ink-400 uppercase">
                {answered}/{questions.length} answered
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 text-center sm:text-left">
          <p className="text-[0.68rem] font-bold tracking-[0.16em] text-ink-400 uppercase">Your risk band</p>
          <p className="mt-1.5 text-xl font-bold" style={{ color: band.color }}>
            {band.label}
          </p>
          <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-500">{band.note}</p>
          {answered > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="mt-3 text-xs font-bold text-brand-700 underline decoration-brand-300 underline-offset-4 transition hover:text-brand-800"
            >
              Start again
            </button>
          )}
        </div>
      </div>

      {/* Personalised tips */}
      {tips.length > 0 && (
        <div className="mt-5 rounded-2xl border border-brand-200 bg-brand-50 p-5">
          <p className="text-[0.68rem] font-bold tracking-[0.16em] text-brand-700 uppercase">
            What you can change
          </p>
          <ul className="mt-3 space-y-2">
            {tips.map((t) => (
              <li key={t.id} className="flex items-start gap-2.5 text-[0.86rem] leading-relaxed text-ink-700">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.5} />
                {t.tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto pt-6">
        <Button to="/book#appointment" className="w-full" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
          Discuss your result with a urologist
        </Button>
        <p className="mt-3 text-[0.76rem] leading-relaxed text-ink-400">
          This is an educational self-check, not a diagnosis. Only an examination, ultrasound and
          urine tests can confirm whether you have stones.
        </p>
      </div>
    </div>
  );
}
