import { clinicImages } from "../assets/clinicImages";
import { clinic, facilities } from "../data";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { Button, SectionHeading } from "./ui";

/* Clinic photographs — shown first, each with its caption underneath. */
const photos = [
  {
    src: clinicImages.doctorPortrait,
    alt: "Original photograph of Dr. Prabash Nayak at Urekka Health Care, Cuttack",
    title: "Dr. Prabash Nayak",
    caption: "Chief specialist · Consultant Urologist & Andrologist",
    span: "col-span-2",
    img: "h-52 sm:h-72 lg:h-[21rem]",
    pos: "50% 38%",
  },
  {
    src: clinicImages.exterior,
    alt: "Urekka Health Care building exterior in Mahanadi Vihar, Cuttack",
    title: "Clinic building",
    caption: "Near Haramani Mandap, Mahanadi Vihar",
    span: "",
    img: "h-36 sm:h-48 lg:h-[21rem]",
    pos: "50% 50%",
  },
  {
    src: clinicImages.originalBanner,
    alt: "Urekka Health Care original banner with Dr. Prabash Nayak name",
    title: "Urekka Health Care",
    caption: "Urologist Surgeon & Andrologist",
    span: "",
    img: "h-36 sm:h-48 lg:h-[21rem]",
    pos: "50% 50%",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink-50/60 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gridline text-ink-900/[0.035]" />
      <div className="container-x relative">
        {/* ================= Photos first ================= */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <Reveal
              key={photo.title}
              as="figure"
              delay={i * 90}
              className={`flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={1200}
                height={800}
                className={`w-full object-cover ${photo.img}`}
                style={{ objectPosition: photo.pos }}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="px-3.5 py-3 text-sm leading-snug font-bold text-ink-950 sm:px-4">
                {photo.title}
              </figcaption>
            </Reveal>
          ))}
        </div>

        {/* ================= Text below the photos ================= */}
        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Urekka Health Care"
              title="A super-speciality centre built for"
              highlight="precision urology"
              description="Established in Nadikula Sahi, Mahanadi Vihar (near Haramani Mandap), Urekka Health Care was created so families in Cuttack and neighbouring districts can access advanced laser stone surgery, prostate care and confidential men's health consultations close to home."
            />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/book#appointment" size="lg">
                Schedule a Consultation
              </Button>
              <a
                href={clinic.mapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition hover:text-brand-800"
              >
                <Icon name="pin" className="h-4 w-4" />
                View clinic location on Google Maps
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-ink-500 uppercase">
              What you will find here
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {facilities.map((item, i) => (
                <Reveal
                  key={item}
                  as="li"
                  delay={i * 60}
                  className="flex items-start gap-3 rounded-xl border border-ink-100 bg-white p-3.5"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                  <span className="text-[0.88rem] leading-relaxed font-medium text-ink-700">
                    {item}
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        {/* Milestones */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3.5 rounded-2xl border border-brand-200 bg-white px-4 py-3.5 shadow-soft">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 font-display text-sm font-extrabold text-white">
              24+
            </span>
            <div>
              <p className="text-sm font-bold text-ink-950">Years of practice</p>
              <p className="text-xs text-ink-500">Dr. Prabash Nayak · since 2002</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 rounded-2xl border border-brand-200 bg-white px-4 py-3.5 shadow-soft">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 font-display text-sm font-extrabold text-white">
              1L+
            </span>
            <div>
              <p className="text-sm font-bold text-ink-950">Patients tested &amp; treated</p>
              <p className="text-xs text-ink-500">From Cuttack &amp; nearby districts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
