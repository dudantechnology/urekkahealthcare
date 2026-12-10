import { useState } from "react";
import { Button } from "./ui";

type Region = {
  id: string;
  number: string;
  label: string;
  x: number;
  y: number;
  title: string;
  where: string;
  signs: string;
  care: string;
};

const regions: Region[] = [
  {
    id: "stones",
    number: "01",
    label: "Kidney stones",
    x: 26,
    y: 27,
    title: "Kidney stones (renal calculi)",
    where: "Mineral crystals form inside the kidney's urine-collecting chambers. They range from a grain of sand to a stone that fills the whole pelvis.",
    signs: "Wave-like pain in the side or back, nausea, blood in urine, burning while urinating.",
    care: "Ultrasound + urine test, then ESWL, RIRS or PCNL depending on size and position.",
  },
  {
    id: "function",
    number: "02",
    label: "Kidney function",
    x: 74,
    y: 27,
    title: "Kidney function & CKD",
    where: "The kidneys filter waste and balance fluid. A long-standing blockage, recurrent infection or diabetes can slowly reduce that filtering ability.",
    signs: "Often silent early on; later fatigue, swelling of the feet, poor appetite, changed urine output.",
    care: "Creatinine / eGFR blood test, urine ACR, ultrasound, blood pressure and sugar review.",
  },
  {
    id: "ureter",
    number: "03",
    label: "Ureteric colic",
    x: 36,
    y: 54,
    title: "Ureteric stone & obstruction",
    where: "The ureter is a narrow tube carrying urine from kidney to bladder. A stone passing down it can block the flow and cause severe colic.",
    signs: "Sudden severe pain from the flank towards the groin, restlessness, vomiting, sometimes fever.",
    care: "Urgent scan, pain control, then laser URS or medical expulsion therapy as appropriate.",
  },
  {
    id: "bladder",
    number: "04",
    label: "Bladder & UTI",
    x: 50,
    y: 75,
    title: "Bladder, UTI & overactive bladder",
    where: "The bladder stores urine. Infection, stones, or an over-sensitive muscle can disrupt both storage and emptying.",
    signs: "Burning, frequency, sudden strong urges, leakage, lower abdominal discomfort, cloudy urine.",
    care: "Urine culture, ultrasound, bladder diary, then targeted treatment — not guesswork antibiotics.",
  },
  {
    id: "prostate",
    number: "05",
    label: "Prostate (BPH)",
    x: 50,
    y: 88,
    title: "Enlarged prostate (BPH)",
    where: "The prostate sits just below the bladder and surrounds the urine channel. As it enlarges after 40, it squeezes that channel.",
    signs: "Weak stream, hesitancy, straining, incomplete emptying, waking repeatedly at night.",
    care: "PSA, flow study and ultrasound; medicines or Holmium laser prostatectomy (HoLEP).",
  },
];

export default function AnatomyExplorer() {
  const [activeId, setActiveId] = useState("stones");
  const active = regions.find((r) => r.id === activeId) ?? regions[0];

  return (
    <section className="relative py-20 lg:py-24">
      <div className="container-x">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            New · Interactive guide
          </span>
          <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl">
            Tap the diagram.{" "}
            <span className="font-serif font-medium tracking-normal text-brand-700 italic">
              Understand your condition.
            </span>
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-500">
            Most urology problems are easier to understand when you can see where they happen.
            Select a numbered point on the urinary tract to read what it means in plain language.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          {/* ---------- Interactive diagram ---------- */}
          <div className="relative overflow-hidden rounded-[1.75rem] border border-ink-100 bg-gradient-to-br from-brand-50 via-white to-brand-50/60 p-4 shadow-soft sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-dotgrid text-brand-900/[0.07]" />

            <div className="relative mx-auto aspect-[7/8] w-full max-w-md rounded-2xl bg-white/60 shadow-inner">
              <svg
                viewBox="0 0 420 480"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="organ" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#77dfba" />
                    <stop offset="0.5" stopColor="#19b184" />
                    <stop offset="1" stopColor="#0b7258" />
                  </linearGradient>
                  <linearGradient id="organ-soft" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#b0eed4" />
                    <stop offset="1" stopColor="#19b184" />
                  </linearGradient>
                  <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0b7258" floodOpacity="0.22" />
                  </filter>
                </defs>

                {/* Ureters */}
                <path
                  d="M126 168 C 132 230, 168 268, 196 322"
                  fill="none"
                  stroke="url(#organ-soft)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M294 168 C 288 230, 252 268, 224 322"
                  fill="none"
                  stroke="url(#organ-soft)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />

                {/* Kidneys */}
                <g filter="url(#soft-shadow)">
                  <path
                    d="M126 78 C 96 74 72 96 72 128 C 72 162 96 188 124 183 C 140 180 146 162 141 145 C 136 128 141 108 136 94 C 133 84 131 79 126 78 Z"
                    fill="url(#organ)"
                  />
                  <path
                    d="M294 78 C 324 74 348 96 348 128 C 348 162 324 188 296 183 C 280 180 274 162 279 145 C 284 128 279 108 284 94 C 287 84 289 79 294 78 Z"
                    fill="url(#organ)"
                  />
                </g>

                {/* Inner pelvis highlight */}
                <path d="M136 118 C 122 112 116 130 124 146 C 130 156 140 150 141 140" fill="#effcf7" opacity="0.75" />
                <path d="M284 118 C 298 112 304 130 296 146 C 290 156 280 150 279 140" fill="#effcf7" opacity="0.75" />

                {/* A small stone in the left kidney */}
                <circle cx="112" cy="132" r="7" fill="#ffffff" opacity="0.9" />
                <circle cx="112" cy="132" r="3.5" fill="#0b7258" opacity="0.35" />

                {/* Bladder */}
                <path
                  d="M210 316 C 168 316 154 348 158 376 C 162 404 186 418 210 418 C 234 418 258 404 262 376 C 266 348 252 316 210 316 Z"
                  fill="url(#organ-soft)"
                  filter="url(#soft-shadow)"
                />

                {/* Prostate */}
                <ellipse cx="210" cy="429" rx="29" ry="17" fill="url(#organ)" />

                {/* Urethra */}
                <path d="M210 446 L 210 470" stroke="url(#organ)" strokeWidth="9" strokeLinecap="round" />

                {/* Labels */}
                <text x="60" y="222" fontSize="11" fontWeight="700" fill="#0b7258" opacity="0.65">KIDNEY</text>
                <text x="290" y="222" fontSize="11" fontWeight="700" fill="#0b7258" opacity="0.65">KIDNEY</text>
                <text x="272" y="372" fontSize="11" fontWeight="700" fill="#0b7258" opacity="0.65">BLADDER</text>
              </svg>

              {/* HTML hotspot buttons over the diagram for reliable accessibility */}
              {regions.map((r) => {
                const isActive = r.id === activeId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveId(r.id)}
                    aria-pressed={isActive}
                    aria-label={`${r.number}: ${r.label}`}
                    title={r.label}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${(r.x / 100) * 100}%`, top: `${(r.y / 100) * 100}%` }}
                  >
                    <span
                      className={`relative grid h-9 w-9 place-items-center rounded-full border-2 text-xs font-extrabold shadow-lg transition-all duration-300 sm:h-10 sm:w-10 ${
                        isActive
                          ? "scale-110 border-white bg-brand-600 text-white"
                          : "border-white bg-white/95 text-brand-700 hover:scale-110 hover:bg-brand-600 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inset-0 rounded-full bg-brand-400/50 animate-pulse-ring" />
                      )}
                      <span className="relative">{r.number}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="relative mt-4 text-center text-xs font-medium text-ink-400">
              Illustrative diagram · select a number to explore
            </p>
          </div>

          {/* ---------- Information panel ---------- */}
          <div className="flex flex-col rounded-[1.75rem] border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-ink-100 pb-5">
              <div>
                <p className="text-[0.68rem] font-bold tracking-[0.16em] text-brand-700 uppercase">
                  Region {active.number} of 05
                </p>
                <h3 key={active.id} className="mt-1 animate-fade-in text-xl leading-snug font-bold sm:text-2xl">
                  {active.title}
                </h3>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 font-display text-sm font-extrabold text-brand-700">
                {active.number}
              </span>
            </div>

            <dl key={`${active.id}-body`} className="mt-6 flex-1 space-y-5 animate-fade-in">
              <div>
                <dt className="text-[0.68rem] font-bold tracking-[0.16em] text-ink-400 uppercase">What happens here</dt>
                <dd className="mt-2 text-[0.94rem] leading-relaxed text-ink-600">{active.where}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-bold tracking-[0.16em] text-ink-400 uppercase">Common signs</dt>
                <dd className="mt-2 text-[0.94rem] leading-relaxed text-ink-600">{active.signs}</dd>
              </div>
              <div className="rounded-2xl border border-brand-200 bg-brand-50 p-4">
                <dt className="text-[0.68rem] font-bold tracking-[0.16em] text-brand-700 uppercase">Care at Urekka</dt>
                <dd className="mt-2 text-[0.94rem] leading-relaxed text-ink-800">{active.care}</dd>
              </div>
            </dl>

            {/* Region switcher */}
            <div className="mt-7 flex flex-wrap gap-2 border-t border-ink-100 pt-5">
              {regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveId(r.id)}
                  aria-pressed={r.id === activeId}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    r.id === activeId
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-ink-200 bg-white text-ink-600 hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/conditions" variant="outline" size="md">
                See all 69 conditions
              </Button>
              <Button to="/book#appointment" size="md">
                Consult Dr. Nayak
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
