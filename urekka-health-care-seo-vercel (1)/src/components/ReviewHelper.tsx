import { useMemo, useState } from "react";
import { clinic } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { SectionHeading } from "./ui";

const TOTAL_DRAFTS = 2300;

const topics = [
  "Doctor's Behaviour",
  "Clear Explanation",
  "Treatment & Care",
  "Privacy & Comfort",
  "Clean Clinic",
  "Staff & Support",
  "Value for Money",
  "Pharmacy Services",
  "Hospitality & Quality Care",
  "Location & Parking",
  "Lab Test Facilities",
  "Reception & Waiting Hall",
  "Surgery & Recovery",
] as const;

const openings = [
  "Very good experience at Urekka Health Care.",
  "I am happy with the care I received here.",
  "Dr. Prabash Nayak treated my problem with great care.",
  "One of the best urology clinics in Cuttack.",
  "My visit to Urekka Health Care was very satisfactory.",
  "Excellent treatment and honest guidance.",
  "I strongly recommend Dr. Prabash Nayak.",
  "Very professional and caring doctor.",
  "Good clinic with experienced doctor and helpful staff.",
  "My treatment experience was smooth and comfortable.",
];

const topicLines: Record<(typeof topics)[number], string[]> = {
  "Doctor's Behaviour": [
    "Doctor sir listened patiently and behaved very politely.",
    "Dr. Nayak is humble, friendly and gives enough time to every patient.",
    "The doctor's behaviour made me feel relaxed and confident.",
  ],
  "Clear Explanation": [
    "Everything about my problem and treatment was explained clearly.",
    "Reports and treatment options were explained in simple language.",
    "I understood my condition properly after the consultation.",
  ],
  "Treatment & Care": [
    "Treatment was proper and my condition improved well.",
    "Doctor gave the right treatment without unnecessary tests.",
    "Care and follow-up were very good throughout my treatment.",
  ],
  "Privacy & Comfort": [
    "Consultation was private and comfortable.",
    "My personal health issue was discussed with complete privacy.",
    "I felt respected and comfortable during the consultation.",
  ],
  "Clean Clinic": [
    "Clinic is clean, hygienic and well maintained.",
    "The clinic environment is neat and comfortable for patients.",
    "Clean rooms and proper hygiene were clearly visible.",
  ],
  "Staff & Support": [
    "Staff members are supportive, polite and helpful.",
    "Reception and nursing staff guided me properly.",
    "The whole team was cooperative during my visit.",
  ],
  "Value for Money": [
    "Treatment cost was reasonable for the quality of care.",
    "Good specialist treatment at an affordable price.",
    "Charges were fair and everything was explained before treatment.",
  ],
  "Pharmacy Services": [
    "Pharmacy service was quick and medicines were explained properly.",
    "Getting medicines after consultation was easy and convenient.",
    "Pharmacy staff helped me understand how to take the medicines.",
  ],
  "Hospitality & Quality Care": [
    "Hospitality and quality of care were excellent.",
    "Patient care was personal and attentive from start to finish.",
    "The clinic takes good care of patients and their families.",
  ],
  "Location & Parking": [
    "Clinic location in Mahanadi Vihar is easy to reach.",
    "The clinic is conveniently located near Haramani Mandap.",
    "Reaching the clinic was easy and the area is familiar.",
  ],
  "Lab Test Facilities": [
    "Lab test facility made diagnosis faster and easier.",
    "Tests were done properly and reports were explained clearly.",
    "Having diagnostic facilities in the clinic saved my time.",
  ],
  "Reception & Waiting Hall": [
    "Reception process was smooth and waiting area was comfortable.",
    "Front desk staff managed my visit politely and quickly.",
    "Waiting hall is clean and patient registration was easy.",
  ],
  "Surgery & Recovery": [
    "Surgery and recovery care were handled very well.",
    "Post-surgery guidance helped me recover comfortably.",
    "Doctor and staff took proper care before and after surgery.",
  ],
};

const closings = [
  "Thank you Dr. Prabash Nayak and team.",
  "Highly recommended for urology treatment in Cuttack.",
  "I will recommend this clinic to my family and friends.",
  "Best wishes to Dr. Nayak and Urekka Health Care.",
  "Very satisfied with the overall experience.",
  "God bless Dr. Prabash Nayak and his team.",
  "A trusted clinic for kidney, prostate and men's health problems.",
  "Thank you for the honest and caring treatment.",
  "I am grateful for the proper guidance and care.",
  "Five stars for doctor, staff and clinic service.",
];

function draftFor(serial: number, topic: (typeof topics)[number]) {
  const n = serial - 1;
  const opening = openings[n % openings.length];
  const lines = topicLines[topic];
  const line = lines[Math.floor(n / openings.length) % lines.length];
  const closing = closings[Math.floor(n / (openings.length * lines.length)) % closings.length];
  const extra =
    n >= openings.length * lines.length * closings.length
      ? " Overall, I am fully satisfied."
      : "";
  return `${opening} ${line} ${closing}${extra}`;
}

export default function ReviewHelper() {
  const [topic, setTopic] = useState<(typeof topics)[number]>("Doctor's Behaviour");
  const [serial, setSerial] = useState(1);
  const [copied, setCopied] = useState(false);
  const draft = useMemo(() => draftFor(serial, topic), [serial, topic]);

  const shuffle = () => {
    setSerial(Math.floor(Math.random() * TOTAL_DRAFTS) + 1);
    setCopied(false);
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
    } catch {
      const area = document.createElement("textarea");
      area.value = draft;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  };

  return (
    <section id="write-review" className="relative bg-brand-50/60 py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Review helper"
          title="2,300 review drafts,"
          highlight="ready to personalise"
          description="Choose a topic, copy a draft, edit it in your own words based on your real experience, then post it on Google Maps."
        />

        <Reveal className="mx-auto mt-12 max-w-4xl rounded-[1.75rem] border border-brand-100 bg-white p-6 shadow-lift sm:p-9">
          <div className="flex flex-wrap justify-center gap-2">
            {topics.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setTopic(item);
                  setCopied(false);
                }}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  topic === item
                    ? "bg-brand-600 text-white"
                    : "bg-ink-50 text-ink-600 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-7 rounded-2xl bg-ink-50 p-5 sm:p-7">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
              Draft No. {serial} / {TOTAL_DRAFTS.toLocaleString("en-IN")} · {topic}
            </p>
            <p className="mt-3 text-[1.05rem] leading-relaxed font-medium text-ink-800">
              {draft}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={shuffle}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-brand-200 px-5 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
            >
              <Icon name="spark" className="h-4 w-4" />
              New draft
            </button>
            <button
              type="button"
              onClick={copyDraft}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              <Icon name="check" className="h-4 w-4" />
              {copied ? "Copied" : "Copy review"}
            </button>
            <a
              href={clinic.mapLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-ink-950 px-6 text-sm font-bold text-white transition hover:bg-ink-800"
            >
              Open Google Maps
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-ink-400">
            Please edit the draft so it reflects your own genuine experience before posting.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
