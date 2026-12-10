import { Link } from "react-router-dom";
import { clinic, navLinks, services } from "../data";
import Icon from "./Icon";
import { Logo } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 pt-16 pb-28 lg:pb-10">
      <div className="pointer-events-none absolute inset-0 bg-dotgrid text-white/[0.05]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr_0.9fr_1.1fr]">
          {/* ---------- Brand ---------- */}
          <div>
            <Link to="/" aria-label="Urekka Health Care home">
              <Logo onDark />
            </Link>
            <p className="mt-5 max-w-xs text-[0.9rem] leading-relaxed text-ink-400">
              A super-speciality urology and men's health clinic in Mahanadi Vihar, Cuttack —
              offering advanced stone, prostate and reconstructive care close to home.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={clinic.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ink-300 transition hover:border-brand-400 hover:bg-brand-600 hover:text-white"
              >
                <Icon name="whatsapp" className="h-4.5 w-4.5" />
              </a>
              <a
                href={clinic.phoneHref}
                aria-label="Call the clinic"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ink-300 transition hover:border-brand-400 hover:bg-brand-600 hover:text-white"
              >
                <Icon name="phone" className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${clinic.email}`}
                aria-label="Send an email"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ink-300 transition hover:border-brand-400 hover:bg-brand-600 hover:text-white"
              >
                <Icon name="mail" className="h-4.5 w-4.5" />
              </a>
              <a
                href={clinic.mapLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Open location in maps"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ink-300 transition hover:border-brand-400 hover:bg-brand-600 hover:text-white"
              >
                <Icon name="pin" className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* ---------- Quick links ---------- */}
          <nav aria-label="Footer navigation">
            <h3 className="text-[0.72rem] font-bold tracking-[0.18em] text-white uppercase">
              Pages
            </h3>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[0.88rem] text-ink-400 transition hover:text-brand-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ---------- Services ---------- */}
          <div>
            <h3 className="text-[0.72rem] font-bold tracking-[0.18em] text-white uppercase">
              Treatments
            </h3>
            <ul className="mt-5 space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <Link
                    to="/services"
                    className="text-[0.88rem] leading-snug text-ink-400 transition hover:text-brand-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Contact ---------- */}
          <div>
            <h3 className="text-[0.72rem] font-bold tracking-[0.18em] text-white uppercase">
              Visit us
            </h3>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" />
                <span className="text-[0.88rem] leading-relaxed text-ink-400">
                  {clinic.addressLines.join(", ")}
                </span>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" />
                <a href={clinic.phoneHref} className="text-[0.88rem] text-ink-400 transition hover:text-brand-300">
                  {clinic.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" />
                <a href={`mailto:${clinic.email}`} className="text-[0.88rem] text-ink-400 transition hover:text-brand-300">
                  {clinic.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" />
                <span className="text-[0.88rem] text-ink-400">{clinic.hoursShort}</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-[0.85rem] leading-relaxed text-ink-400">
          <span className="font-bold text-white">Areas we serve:</span> Cuttack ·
          Bhubaneswar · Puri · Balasore · Berhampur · Sambalpur · Rourkela · Jajpur ·
          Kendrapara · Jagatsinghpur · Dhenkanal · Angul · Bhadrak · Keonjhar ·
          Mayurbhanj · Khordha · Nayagarh — patients from all over Odisha visit{" "}
          <Link to="/dr-prabash-nayak" className="font-bold text-brand-300 transition hover:text-white">
            Dr. Prabash Nayak, best urologist in Cuttack &amp; Bhubaneswar
          </Link>
          .
        </p>

        <div className="mt-8 border-t border-white/10 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-[0.8rem] text-ink-500">
              © {year} {clinic.name}, Cuttack. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.8rem] text-ink-500">
              <Link to="/book#appointment" className="transition hover:text-brand-300">
                Book appointment
              </Link>
              <Link to="/conditions" className="transition hover:text-brand-300">
                All Urology Problems
              </Link>
              <Link to="/gallery" className="transition hover:text-brand-300">
                Clinic Photos
              </Link>
              <span className="text-ink-500">
                Mahanadi Vihar, Cuttack – 753004 · 100% Confidential Care
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-center sm:flex-row sm:gap-3">
            <p className="text-[0.85rem] font-semibold text-white">
              Website by <span className="text-brand-300">Dudan Technology</span>
            </p>
            <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
            <a
              href="https://wa.me/917008872724?text=Hello%20Dudan%20Technology%2C%20I%20need%20chat%20support."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[0.85rem] font-bold text-brand-300 transition hover:text-white"
              aria-label="Chat support on WhatsApp with Dudan Technology"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              Chat Support: +91 70088 72724
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
