import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { clinic, navLinks } from "../data";
import Icon from "./Icon";
import LiveStatus from "./LiveStatus";
import { Button, Logo } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer automatically on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Top utility strip */}
      <div className="hidden bg-ink-950 text-ink-300 lg:block">
        <div className="container-x flex h-10 items-center justify-between text-[0.78rem]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="pin" className="h-3.5 w-3.5 text-brand-400" />
              {clinic.area} · Cuttack
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="clock" className="h-3.5 w-3.5 text-brand-400" />
              OPD {clinic.hoursShort}
            </span>
            <LiveStatus className="text-[0.78rem]" />
          </div>
          <div className="flex items-center gap-6">
            <a href={`mailto:${clinic.email}`} className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Icon name="mail" className="h-3.5 w-3.5 text-brand-400" />
              {clinic.email}
            </a>
            <span className="h-3 w-px bg-white/20" />
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <Icon name="shield" className="h-3.5 w-3.5 text-brand-400" />
              100% confidential consultations
            </span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-ink-100 bg-white/90 shadow-soft backdrop-blur-xl"
            : "border-b border-ink-100/70 bg-white"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          <Link to="/" aria-label="Urekka Health Care home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-3 py-2 text-[0.84rem] font-medium transition-colors ${
                    isActive
                      ? "bg-brand-50 font-semibold text-brand-700"
                      : "text-ink-600 hover:bg-ink-50 hover:text-ink-950"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-500 transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={clinic.phoneHref}
              className="hidden items-center gap-2 text-sm font-semibold text-ink-900 transition hover:text-brand-700 xl:inline-flex"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-700">
                <Icon name="phone" className="h-4 w-4" />
              </span>
              {clinic.phoneDisplay}
            </a>
            <span className="hidden min-[520px]:block">
              <Button to="/book#appointment" className="whitespace-nowrap">
                Book Appointment
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-xl border border-ink-200 text-ink-800 transition hover:bg-ink-50 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink-950/40 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 flex h-full w-[min(21rem,88vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-ink-100 px-5">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-700"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-5" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] font-semibold transition ${
                        isActive
                          ? "bg-brand-50 text-brand-700"
                          : "text-ink-700 hover:bg-ink-50"
                      }`
                    }
                  >
                    {link.label}
                    <Icon name="arrow" className="h-4 w-4 text-ink-300" />
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 rounded-2xl bg-ink-50 p-4">
              <p className="text-[0.7rem] font-bold tracking-[0.16em] text-ink-400 uppercase">Reach us</p>
              <a href={clinic.phoneHref} className="flex items-center gap-3 text-sm font-semibold text-ink-900">
                <Icon name="phone" className="h-4 w-4 text-brand-600" />
                {clinic.phoneDisplay}
              </a>
              <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 text-sm text-ink-700">
                <Icon name="mail" className="h-4 w-4 text-brand-600" />
                {clinic.email}
              </a>
              <p className="flex items-start gap-3 text-sm text-ink-600">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                {clinic.addressLines.join(", ")}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <p className="flex items-center gap-2 text-sm font-medium text-brand-700">
                  <Icon name="clock" className="h-4 w-4" />
                  {clinic.hoursShort}
                </p>
                <LiveStatus variant="chip" />
              </div>
            </div>
          </nav>

          <div className="border-t border-ink-100 p-5">
            <Button to="/book#appointment" size="lg" className="w-full">
              Book an Appointment
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
