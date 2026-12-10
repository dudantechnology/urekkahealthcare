import { clinicImages } from "../assets/clinicImages";
import { clinic } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Button, SectionHeading } from "./ui";

const portfolioFacts = [
  { label: "Qualification", value: "MBBS, MS General Surgery, DNB Urology" },
  { label: "Speciality", value: "Urologist Surgeon & Andrologist" },
  { label: "Experience", value: "Practising since 2002 · 24+ years" },
  { label: "Clinic", value: "Urekka Health Care, Mahanadi Vihar, Cuttack" },
  { label: "Consultation fee", value: "₹400" },
  { label: "OPD timing", value: "Monday–Sunday · 10:00 AM–2:00 PM" },
  { label: "Languages", value: "English, Hindi, Odia & Bengali" },
  { label: "Google rating", value: "4.9 ★ · 401 Google reviews" },
];

const expertise = [
  "Kidney & ureteric stones",
  "Laser prostate surgery",
  "Reconstructive urology",
  "Paediatric urology",
  "Male infertility",
  "Men's sexual health",
  "Recurrent UTI",
  "Bladder & kidney care",
];

export default function DoctorPortfolio() {
  return (
    <section id="portfolio" className="relative overflow-hidden bg-ink-950 py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.05]" />
      <div className="animate-orb pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Meet your doctor"
          title="Dr. Prabash Nayak"
          highlight="professional profile"
          className="[&_h2]:text-white [&_h2_span]:text-brand-300 [&_p]:text-white/70"
          description="Dr. Prabash Nayak is the specialist at Urekka Health Care, Cuttack — Urologist Surgeon & Andrologist, experienced, patient-focused and trusted by families across Odisha."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <figure className="card-3d shine overflow-hidden rounded-[2rem] border border-white/15 bg-white/5">
              <img
                src={clinicImages.doctorPortrait}
                alt="Dr. Prabash Nayak original photograph at Urekka Health Care, Cuttack"
                width={1200}
                height={753}
                className="h-[26rem] w-full object-cover sm:h-[32rem]"
                style={{ objectPosition: "50% 38%" }}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="p-6">
                <p className="font-display text-2xl font-extrabold">Dr. Prabash Nayak</p>
                <p className="mt-1 text-sm text-brand-200">
                  MBBS, MS General Surgery, DNB Urology
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Consultant Urologist &amp; Andrologist · Urekka Health Care · urekkahealthcare.in
                </p>
              </figcaption>
            </figure>

            <figure className="mt-5 overflow-hidden rounded-[1.5rem] border border-white/15">
              <img
                src={clinicImages.exterior}
                alt="Urekka Health Care original clinic building photograph"
                width={1600}
                height={759}
                className="h-52 w-full object-cover sm:h-64"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-3 sm:grid-cols-2">
              {portfolioFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]"
                >
                  <p className="text-[0.68rem] font-bold tracking-[0.16em] text-brand-300 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-[0.95rem] leading-snug font-bold text-white">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-7">
              <h3 className="text-lg font-extrabold">Areas of expertise</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.82rem] font-semibold text-white/90"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <p className="mt-6 leading-relaxed text-white/75">
                Dr. Nayak is known for clear explanations, ethical advice and careful
                treatment planning. Patients visit Urekka Health Care from Cuttack,
                Bhubaneswar, Jajpur, Kendrapara and nearby districts for kidney stone,
                prostate, urinary and men's health care.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/dr-prabash-nayak" size="lg" icon={<Icon name="user" className="h-4.5 w-4.5" />}>
                  Best Urologist in Cuttack — Dr. Prabash Nayak
                </Button>
                <Button to="/book#appointment" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
                  Book Appointment
                </Button>
                <a
                  href={clinic.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-full border border-white/25 px-7 text-[0.95rem] font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  <Icon name="pin" className="h-5 w-5" />
                  Google Maps Profile
                </a>
                <a
                  href="https://urekkahealthcare.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-full border border-white/25 px-7 text-[0.95rem] font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  urekkahealthcare.in
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
