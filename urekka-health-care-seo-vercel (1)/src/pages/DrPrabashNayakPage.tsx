import { useEffect } from "react";
import { Link } from "react-router-dom";
import { clinicImages } from "../assets/clinicImages";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import Testimonials from "../components/Testimonials";
import TiltCard from "../components/TiltCard";
import { Button, Eyebrow, SectionHeading } from "../components/ui";
import { clinic, services } from "../data";

const PAGE_URL = "https://urekka-health-care.vercel.app/dr-prabash-nayak";

const trustBadges = [
  "🏆 Best in Cuttack & Bhubaneswar",
  "📍 Patients from all Odisha",
  "🩺 Since 2002",
  "★ 4.9 · 401 Google reviews",
];

const stats = [
  { value: "Since 2002", label: "Practising in Cuttack" },
  { value: "4.9 ★", label: "401 Google reviews" },
  { value: "₹400", label: "Consultation fee" },
  { value: "7 Days", label: "OPD open Mon–Sun" },
];

const degrees = [
  { title: "MBBS", body: "Bachelor of Medicine and Bachelor of Surgery — the foundation of Dr. Nayak's medical practice." },
  { title: "MS (General Surgery)", body: "Master of Surgery in General Surgery, with strong surgical training before super-specialisation." },
  { title: "DNB (Urology)", body: "Super-speciality qualification in urology — kidney, prostate, bladder and men's-health care." },
  { title: "Gold Medalist", body: "A Gold Medalist record that reflects academic excellence alongside more than two decades of practice." },
];

const allServices = [
  { title: "Kidney Stone", body: "Kidney, ureter (nalī) and bladder stones — diagnosis, medicine, lithotripsy (ESWL) and laser/endoscopic removal as needed." },
  { title: "Prostate Problems", body: "Enlarged prostate, weak urine flow, night-time urination — including Holmium laser prostate treatment." },
  { title: "Urine Problems", body: "Burning urine, frequent urination, urine infection (UTI), blood in urine, difficulty passing urine." },
  { title: "Bladder & Kidney Care", body: "Bladder problems, kidney health care and long-term follow-up." },
  { title: "Men's Health (Andrology)", body: "Male fertility, sexual-health concerns and private andrology consultation." },
  { title: "Children's Urology", body: "Paediatric urology problems with counselling for parents." },
  { title: "General Urology Surgery", body: "Reconstructive urology and general urology procedures with proper testing before treatment." },
  { title: "Tests & Diagnosis", body: "Diagnostics and health packages — treatment based on reports, not guesswork." },
  { title: "Second Opinion", body: "Bring your reports for a clear second opinion before deciding on surgery or long treatment." },
];

const technology = [
  "Laser & endoscopic technology for stone and prostate treatment",
  "Lithotripsy (ESWL) — stone breaking without open surgery where suitable",
  "Precise, report-based diagnosis before any procedure",
  "Modern techniques focused on less pain and faster recovery",
  "Clear explanation of every option before you decide",
];

const areas = [
  "Cuttack", "Bhubaneswar", "Puri", "Balasore", "Berhampur", "Sambalpur",
  "Rourkela", "Jajpur", "Kendrapara", "Jagatsinghpur", "Dhenkanal", "Angul",
  "Bhadrak", "Keonjhar", "Mayurbhanj", "Khordha", "Nayagarh",
];

const whyTrust = [
  "One of Odisha's most trusted urologists — the most patients come to him from Cuttack, Bhubaneswar and across Odisha",
  "Many patients come after visiting Apollo, Manipal, Care and AIIMS and not finding relief",
  "Practising in Cuttack since 2002 — long local experience",
  "Gold Medalist, DNB (Urology) qualified specialist",
  "Laser & endoscopic technology for stone and prostate care",
  "Truly private consultations, clear unhurried explanations",
  "Open seven days a week, consultation fee ₹400",
  "Rated 4.9 ★ by 401 patients on Google",
];

/* Each photo once only — doctorPortrait and consultation are the same photograph, so only one is used. */
const gallery = [
  { src: clinicImages.doctorPortrait, alt: "Dr. Prabash Nayak, best urologist in Cuttack, at Urekka Health Care", caption: "Dr. Prabash Nayak" },
  { src: clinicImages.reception, alt: "Reception desk and waiting lounge inside Urekka Health Care, Cuttack", caption: "Reception & waiting lounge" },
  { src: clinicImages.exterior, alt: "Urekka Health Care clinic building in Mahanadi Vihar, Cuttack", caption: "Urekka Health Care, Mahanadi Vihar" },
  { src: clinicImages.laserSuite, alt: "Laser procedure suite at Urekka Health Care, Cuttack", caption: "Laser procedure suite" },
  { src: clinicImages.ultrasoundRoom, alt: "Ultrasound room for kidney, bladder and prostate scans at Urekka Health Care", caption: "Ultrasound room" },
  { src: clinicImages.pathologyLab, alt: "In-house diagnostic laboratory at Urekka Health Care, Cuttack", caption: "In-house diagnostic lab" },
];

const faqs = [
  {
    q: "Who is the best urologist in Cuttack and Bhubaneswar?",
    a: "Dr. Prabash Nayak (MBBS, MS General Surgery, DNB Urology, Gold Medalist) is one of Odisha's most trusted urologists, practising in Cuttack since 2002 at Urekka Health Care, Mahanadi Vihar. Patients come to him from Cuttack, Bhubaneswar and all over Odisha, and he is rated 4.9 out of 5 in 401 Google reviews.",
  },
  {
    q: "Is Dr. Prabash Nayak among the best urologists in India?",
    a: "Dr. Prabash Nayak is one of India's and Odisha's most trusted urologists — a Gold Medalist with MBBS, MS (General Surgery) and DNB (Urology), practising since 2002. Patients travel to Urekka Health Care, Cuttack from Bhubaneswar, all over Odisha and other parts of India, including many who first visited big hospitals like Apollo, Manipal, Care and AIIMS. He is rated 4.9 out of 5 in 401 Google reviews.",
  },
  {
    q: "What treatments does Dr. Prabash Nayak offer?",
    a: "Complete urology care: kidney stone treatment (ESWL, laser/endoscopic), Holmium laser prostate treatment, urine problems and UTI, bladder and kidney care, men's health and andrology, children's urology, reconstructive urology, diagnostics and second opinions.",
  },
  {
    q: "What are Dr. Prabash Nayak's OPD timings and consultation fee?",
    a: "OPD is open Monday to Sunday, 10:00 AM to 2:00 PM at Urekka Health Care, Mahanadi Vihar, Cuttack. The consultation fee is ₹400.",
  },
  {
    q: "How can I book an appointment with Dr. Prabash Nayak?",
    a: "Call or WhatsApp +91 73819 95599 to book your slot. Patients travelling from outside Cuttack should book on WhatsApp before travelling so the consultation is fixed.",
  },
];

function usePortfolioJsonLd() {
  useEffect(() => {
    const data = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfilePage",
          "@id": `${PAGE_URL}#profilepage`,
          url: PAGE_URL,
          name: "Best Urologist in Odisha, Cuttack & Bhubaneswar | Dr. Prabash Nayak — Urekka Health Care",
          inLanguage: "en-IN",
          mainEntity: { "@id": `${PAGE_URL}#physician` },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://urekka-health-care.vercel.app/" },
              { "@type": "ListItem", position: 2, name: "Dr. Prabash Nayak", item: PAGE_URL },
            ],
          },
        },
        {
          "@type": "Physician",
          "@id": `${PAGE_URL}#physician`,
          name: "Dr. Prabash Nayak",
          description:
            "One of India's and Odisha's most trusted urologists — best urologist in Cuttack and Bhubaneswar, practising since 2002. Kidney stone, prostate, laser urology and men's health treatment for patients from all over Odisha and India.",
          alternateName: ["Best Urologist in Odisha", "Top Urologist in Cuttack", "Number One Urologist in Odisha"],
          areaServed: [{ "@type": "Country", name: "India" }, { "@type": "State", name: "Odisha" }, { "@type": "City", name: "Cuttack" }, { "@type": "City", name: "Bhubaneswar" }],
          medicalSpecialty: "Urologic",
          image: "https://urekka-health-care.vercel.app/images/dr-prabash-nayak.jpg",
          url: PAGE_URL,
          telephone: "+91-96920-00222",
          email: "prabashnayak@ymail.com",
          priceRange: "₹400",
          knowsLanguage: ["English", "Hindi", "Odia", "Bengali"],
          alumniOf: "MBBS, MS (General Surgery), DNB (Urology)",
          award: "Gold Medalist",
          worksFor: { "@id": "https://urekka-health-care.vercel.app/#clinic" },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "401", bestRating: "5" },
        },
        {
          "@type": "MedicalClinic",
          "@id": "https://urekka-health-care.vercel.app/#clinic",
          name: "Urekka Health Care",
          url: "https://urekka-health-care.vercel.app/",
          telephone: "+91-73819-95599",
          email: "prabashnayak@ymail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Near Haramani Mandap, Nadikula Sahi, Mahanadi Vihar, Sikharpur",
            addressLocality: "Cuttack",
            addressRegion: "Odisha",
            postalCode: "753004",
            addressCountry: "IN",
          },
          geo: { "@type": "GeoCoordinates", latitude: 20.467459, longitude: 85.9137124 },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              opens: "10:00",
              closes: "14:00",
            },
          ],
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "401", bestRating: "5" },
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "dr-prabash-nayak-jsonld";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
}

export default function DrPrabashNayakPage() {
  usePortfolioJsonLd();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gridline text-ink-900/[0.035]" />
        <div className="animate-orb pointer-events-none absolute -top-28 -right-20 -z-10 h-80 w-80 rounded-full bg-brand-100/70 blur-3xl" />
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-ink-400">
            <Link to="/" className="transition hover:text-brand-700">Home</Link>
            <Icon name="arrow" className="h-3 w-3 text-ink-300" />
            <span className="text-brand-700">Dr. Prabash Nayak</span>
          </nav>

          <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="min-w-0 max-w-full">
              <Eyebrow className="max-w-full text-left leading-relaxed whitespace-normal">★ One of Odisha's Most Trusted Urologists · Cuttack &amp; Bhubaneswar</Eyebrow>
              <h1 className="mt-5 text-[2rem] leading-[1.1] font-extrabold break-words sm:text-5xl">
                Dr. Prabash Nayak —{" "}
                <span className="font-serif font-medium tracking-normal text-brand-700 italic">
                  best urologist in Cuttack &amp; Bhubaneswar
                </span>
              </h1>
              <p className="mt-4 text-[0.95rem] font-bold tracking-wide text-ink-700">
                MBBS, MS (General Surgery), DNB (Urology) · Gold Medalist
              </p>
              <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-ink-600">
                One of Odisha's most trusted urologists — the first choice for patients in
                Cuttack and Bhubaneswar, practising since 2002 at Urekka Health Care,
                Mahanadi Vihar. The most patients come to Dr. Nayak from Cuttack,
                Bhubaneswar and all over Odisha for complete urology treatment with new
                technology, clear explanations and private, unhurried consultations. Many
                patients come to him after visiting big hospitals like Apollo, Manipal,
                Care and AIIMS and not finding relief.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Button
                  href={`${clinic.whatsapp}?text=${encodeURIComponent("Hello Urekka Health Care, I want to book an appointment with Dr. Prabash Nayak.")}`}
                  size="lg"
                  icon={<Icon name="whatsapp" className="h-5 w-5" />}
                >
                  Book Appointment on WhatsApp
                </Button>
                <Button href={clinic.phoneHref} variant="outline" size="lg" icon={<Icon name="phone" className="h-4.5 w-4.5" />}>
                  Call {clinic.phoneDisplay}
                </Button>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-ink-100 bg-white/80 p-4 backdrop-blur">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-display text-lg font-extrabold text-ink-950">{s.value}</dd>
                    <dd className="mt-1 text-[0.76rem] leading-snug font-semibold text-ink-500">{s.label}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Trust highlights">
                {trustBadges.map((b) => (
                  <li key={b} className="rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-[0.8rem] font-bold text-brand-800">
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <Reveal>
              <figure className="card-3d shine relative overflow-hidden rounded-[2rem] border border-ink-100 bg-white shadow-lift">
                <img
                  src={clinicImages.doctorPortrait}
                  alt="Dr. Prabash Nayak — best urologist in Odisha, Cuttack and Bhubaneswar, India"
                  width={1200}
                  height={753}
                  className="h-[24rem] w-full object-cover sm:h-[30rem]"
                  style={{ objectPosition: "50% 38%" }}
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-ink-950/75 px-5 py-4 text-white backdrop-blur">
                  <span>
                    <span className="block font-display text-lg font-extrabold">Dr. Prabash Nayak</span>
                    <span className="block text-[0.8rem] text-brand-200">Consultant Urologist &amp; Andrologist</span>
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1.5 text-[0.8rem] font-bold">
                    ★ 4.9 · 401 Google reviews
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Introduction / About ---------- */}
      <section id="about" className="relative py-16 lg:py-20">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Introduction"
              title="Dr. Prabash Nayak — one of Odisha's"
              highlight="most trusted urologists"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-ink-600">
              <p>
                Choosing the right specialist matters in urology, because small urinary
                problems can become serious if treatment is delayed or incomplete. At
                Urekka Health Care in Mahanadi Vihar, Cuttack, Dr. Prabash Nayak treats
                kidney stones, prostate and urine problems, bladder and kidney
                conditions, and men's-health concerns with modern laser and endoscopic
                technology.
              </p>
              <p>
                His approach is simple: test properly, explain clearly in your language,
                and treat only what is needed. That is why the most patients come to him —
                not only from Cuttack and Bhubaneswar, but from towns and villages across
                Odisha — for complete urology care at one trusted place.
              </p>
              <p>
                Many patients come to Dr. Nayak after visiting big hospitals like Apollo,
                Manipal, Care and AIIMS and not finding relief. Here, every report is
                reviewed personally, every option is explained clearly, and treatment is
                planned around the patient — not around a package.
              </p>
            </div>
          </div>
          <Reveal>
            <div className="rounded-[1.75rem] border border-ink-100 bg-white p-7 shadow-soft sm:p-9">
              <Eyebrow>About the doctor</Eyebrow>
              <h2 className="mt-4 text-2xl leading-snug font-bold">
                Experience you can trust, care you can understand
              </h2>
              <p className="mt-4 leading-relaxed text-ink-600">
                Dr. Prabash Nayak is a Consultant Urologist &amp; Andrologist at Urekka
                Health Care, Cuttack. With qualifications of MBBS, MS (General Surgery)
                and DNB (Urology) — and a Gold Medalist record — Dr. Nayak has been
                practising in Cuttack since 2002. Patients value his clear, unhurried
                explanations: what the problem is, what the options are, and what
                happens next.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "MBBS, MS (General Surgery), DNB (Urology) — Gold Medalist",
                  "Consultant Urologist & Andrologist",
                  "Practising in Cuttack since 2002",
                  "Consults in English, Hindi, Odia & Bengali",
                  "Private consultations at Urekka Health Care, Mahanadi Vihar",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] font-semibold text-ink-800">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <img
                src={clinicImages.consultation}
                alt="Dr. Prabash Nayak in consultation at Urekka Health Care, Cuttack"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="mt-7 h-56 w-full rounded-2xl object-cover"
                style={{ objectPosition: "50% 38%" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Degrees & Experience ---------- */}
      <section className="relative py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="My degrees"
            title="Qualifications &"
            highlight="experience"
            description="Strong medical training with super-specialisation in urology — 20+ years of urology practice in Cuttack since 2002 as a Consultant Urologist & Andrologist."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {degrees.map((d, i) => (
              <TiltCard key={d.title}>
                <Reveal delay={i * 90} className="card-3d shine h-full rounded-3xl border border-ink-100 bg-white p-7">
                  <span className="icon-3d grid h-12 w-12 place-items-center rounded-2xl text-white">
                    <Icon name="shield" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold">{d.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink-500">{d.body}</p>
                </Reveal>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Expertise ---------- */}
      <section id="expertise" className="relative py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Areas of expertise"
            title="Comprehensive"
            highlight="urology expertise"
            description="Services available at Urekka Health Care under Dr. Nayak's care — complete treatments, sab urology ka kaam, ek hi jagah."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <TiltCard key={service.title}>
                <Reveal
                  as="article"
                  delay={(i % 3) * 100}
                  className="card-3d shine group h-full rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200"
                >
                  <span className="icon-3d grid h-13 w-13 place-items-center rounded-2xl text-white">
                    <Icon name={service.icon} className="h-6.5 w-6.5" />
                  </span>
                  <h3 className="mt-5 text-[1.06rem] leading-snug font-bold">{service.title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-500">{service.body}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-ink-50 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-ink-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </TiltCard>
            ))}
          </div>

          <h3 className="mt-16 text-center text-2xl font-extrabold">
            All urology services — complete treatments at one place
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-ink-500">
            Dr. Prabash Nayak treats the full range of urology and men's-health problems
            at Urekka Health Care, Cuttack. Whatever your urinary or men's-health
            concern, it is covered here.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 80} className="rounded-3xl border border-ink-100 bg-white/85 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-brand-200">
                <h4 className="font-extrabold text-ink-950">{s.title}</h4>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-500">{s.body}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 transition hover:text-brand-800">
              See all treatments at Urekka Health Care
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- Advanced technology + Odisha reach ---------- */}
      <section className="relative py-16 lg:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.08]" />
            <div className="relative">
              <Eyebrow className="border-white/25 bg-white/10 text-brand-100">Advanced technology</Eyebrow>
              <h2 className="mt-5 text-3xl leading-tight font-bold">
                New technology, precise treatment, faster recovery
              </h2>
              <p className="mt-4 leading-relaxed text-brand-100">
                Modern urology techniques at Urekka Health Care — so treatment is
                accurate, less painful and recovery is quicker.
              </p>
              <ul className="mt-6 space-y-3">
                {technology.map((t) => (
                  <li key={t} className="flex items-start gap-3 font-semibold text-white/95">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/15">
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button to="/book#appointment" variant="white" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
                  Book Appointment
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
          </Reveal>

          <Reveal delay={100} className="rounded-[2rem] border border-ink-100 bg-white p-8 shadow-soft sm:p-10">
            <Eyebrow>Patients from all over Odisha</Eyebrow>
            <h2 className="mt-5 text-3xl leading-tight font-bold">
              Odisha ke har jagah se patients aate hain
            </h2>
            <p className="mt-4 leading-relaxed text-ink-600">
              Patients travel to Urekka Health Care, Cuttack from across Odisha for
              Dr. Prabash Nayak's urology treatment — because complete treatment, new
              technology and honest advice are available at one place.
            </p>
            <p className="mt-6 text-sm font-bold tracking-wide text-ink-800 uppercase">
              Areas our patients visit from
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a} className="rounded-full bg-brand-50 px-3.5 py-1.5 text-[0.84rem] font-bold text-brand-800">
                  {a}
                </li>
              ))}
              <li className="rounded-full bg-ink-950 px-3.5 py-1.5 text-[0.84rem] font-bold text-white">
                and all over Odisha
              </li>
            </ul>
            <p className="mt-6 leading-relaxed text-ink-600">
              Coming from outside Cuttack? Book your slot on WhatsApp before you travel,
              so your consultation is fixed and your time is saved.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Why trust + Awards ---------- */}
      <section id="awards" className="relative py-16 lg:py-20">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why patients choose"
              title="Why Odisha trusts"
              highlight="Dr. Prabash Nayak"
              description="Best in Cuttack & Bhubaneswar — patients from all over Odisha, super-speciality urology focus with laser & endoscopic technology, right here in Mahanadi Vihar."
            />
            <ul className="mt-8 space-y-3.5">
              {whyTrust.map((item) => (
                <li key={item} className="flex items-start gap-3 font-semibold text-ink-800">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <div className="card-3d shine rounded-[2rem] border border-ink-100 bg-white p-8 shadow-soft sm:p-10">
              <Eyebrow>Awards &amp; achievements</Eyebrow>
              <h2 className="mt-5 text-3xl font-extrabold">🏆 Gold Medalist</h2>
              <p className="mt-4 leading-relaxed text-ink-600">
                Recognised for excellence — Dr. Prabash Nayak is a Gold Medalist, with
                MBBS, MS (General Surgery) and DNB (Urology) qualifications, and more
                than two decades of practice in Cuttack since 2002, rated 4.9 ★ by 401
                patients on Google.
              </p>
              <dl className="mt-7 grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-brand-50/70 p-4">
                    <dd className="font-display text-lg font-extrabold text-ink-950">{s.value}</dd>
                    <dd className="mt-1 text-[0.76rem] font-semibold text-ink-500">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Testimonials (existing component: 4.9 / 401) ---------- */}
      <div id="testimonials">
        <Testimonials />
      </div>

      {/* ---------- Gallery ---------- */}
      <section id="gallery" className="relative py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Gallery"
            title="Inside"
            highlight="Urekka Health Care"
            description="A look inside the clinic at Mahanadi Vihar, Cuttack."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g.caption} delay={i * 80}>
                <figure className="card-3d shine overflow-hidden rounded-3xl border border-ink-100 bg-white">
                  <img
                    src={g.src}
                    alt={g.alt}
                    width={900}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full object-cover"
                    style={{ objectPosition: "50% 38%" }}
                  />
                  <figcaption className="p-5 text-[0.9rem] font-bold text-ink-800">{g.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="relative py-16 lg:py-20">
        <div className="container-x max-w-3xl">
          <SectionHeading
            eyebrow="Common questions"
            title="Patients ask"
            highlight="Dr. Nayak"
          />
          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <Reveal key={f.q} className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-7">
                <h3 className="font-extrabold text-ink-950">{f.q}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-600">{f.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact / appointment CTA ---------- */}
      <section id="contact" className="relative pb-24 lg:pb-28">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-7 py-12 sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.09]" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <Eyebrow className="border-white/25 bg-white/10 text-brand-100">Contact &amp; appointment</Eyebrow>
                <h2 className="mt-5 text-3xl leading-tight font-bold text-white sm:text-4xl">
                  Book your appointment with Dr. Prabash Nayak
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-brand-100">
                  OPD: Mon–Sun 10:00 AM–2:00 PM · Fee ₹400 · Urekka Health Care, Near
                  Haramani Mandapa, Mahanadi Vihar–Nayabazar Road, Cuttack, Odisha
                  753004. Your booking is confirmed only after the clinic replies.
                </p>
                <ul className="mt-6 space-y-2.5 font-semibold text-white/95">
                  <li>WhatsApp / Booking: {clinic.phoneDisplay}</li>
                  <li>Doctor: +91 96920 00222</li>
                  <li>
                    Email:{" "}
                    <a href={`mailto:${clinic.email}`} className="underline decoration-brand-300 underline-offset-4">
                      {clinic.email}
                    </a>
                  </li>
                  <li>Languages: English, Hindi, Odia &amp; Bengali</li>
                </ul>
              </div>
              <div className="flex flex-col gap-3.5">
                <Button
                  href={`${clinic.whatsapp}?text=${encodeURIComponent("Hello Urekka Health Care, I want to book an appointment with Dr. Prabash Nayak.")}`}
                  variant="white"
                  size="lg"
                  icon={<Icon name="whatsapp" className="h-5 w-5" />}
                >
                  Book on WhatsApp {clinic.phoneDisplay}
                </Button>
                <Button to="/book#appointment" variant="white" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
                  Appointment Form
                </Button>
                <a
                  href={clinic.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/30 px-7 text-[0.95rem] font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  <Icon name="pin" className="h-5 w-5" />
                  Google Maps Directions
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
