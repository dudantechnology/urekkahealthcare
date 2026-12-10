import { useState } from "react";
import { clinic, departments, timeSlots } from "../data";
import { insertAppointment, isSupabaseConfigured, todayInKolkata } from "../lib/supabase";
import Icon from "./Icon";
import { LiveStatusInline } from "./LiveStatus";
import Reveal from "./Reveal";
import { Button, SectionHeading } from "./ui";

type Form = {
  name: string;
  phone: string;
  email: string;
  date: string;
  slot: string;
  department: string;
  message: string;
};

const empty: Form = {
  name: "",
  phone: "",
  email: "",
  date: "",
  slot: "",
  department: "",
  message: "",
};

const today = () => todayInKolkata();

const fieldCls =
  "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[0.92rem] text-ink-900 placeholder:text-ink-300 transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/12 focus:outline-none";

export default function Appointment() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);
  const [sentMode, setSentMode] = useState<"database" | "whatsapp" | "both" | null>(null);
  const [whatsappBlocked, setWhatsappBlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (!(/^[6-9][0-9]{9}$/.test(phoneDigits) || /^91[6-9][0-9]{9}$/.test(phoneDigits)))
      next.phone = "Enter a valid 10-digit mobile number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address or leave it blank.";
    if (!form.date) next.date = "Choose a preferred date.";
    if (!form.slot) next.slot = "Pick a time slot.";
    if (!form.department) next.department = "Select a department.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const whatsappUrl = () => {
    const prettyDate = form.date
      ? new Intl.DateTimeFormat("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Kolkata",
        }).format(new Date(`${form.date}T00:00:00+05:30`))
      : "";
    const details = [
      "*Appointment Request — Urekka Health Care*",
      "",
      `*Patient name:* ${form.name.trim()}`,
      `*Phone:* ${form.phone.trim()}`,
      form.email.trim() ? `*Email:* ${form.email.trim()}` : "",
      `*Service / department:* ${form.department}`,
      `*Preferred date:* ${prettyDate}`,
      `*Preferred time:* ${form.slot}`,
      form.message.trim() ? `*Concern:* ${form.message.trim()}` : "",
      "",
      "Please confirm my appointment. Thank you.",
    ].filter(Boolean).join("\n");
    // Clinic booking WhatsApp: +91 73819 95599
    return `https://wa.me/917381995599?text=${encodeURIComponent(details)}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;
    setSubmitError("");
    setWhatsappBlocked(false);

    // Open the tab synchronously (inside the tap) so popup blockers allow it,
    // then point it at WhatsApp once any database save has finished.
    const waWindow = window.open("", "_blank");
    let saved = false;

    if (isSupabaseConfigured) {
      setSubmitting(true);
      try {
        await insertAppointment({
          patient_name: form.name.trim(),
          phone: form.phone.replace(/\D/g, "").slice(-10),
          email: form.email.trim() || null,
          appointment_date: form.date,
          slot: form.slot,
          department: form.department,
          message: form.message.trim(),
          status: "new",
        });
        saved = true;
      } catch {
        // Honest fallback: nothing was stored, WhatsApp below is the real path.
        saved = false;
      } finally {
        setSubmitting(false);
      }
    }

    const url = whatsappUrl();
    if (waWindow) {
      waWindow.opener = null;
      waWindow.location.href = url;
    } else {
      setWhatsappBlocked(true);
    }
    setSentMode(saved ? "both" : "whatsapp");
    setSent(true);
  };

  return (
    <section id="appointment" className="relative py-24 lg:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-ink-100 bg-white shadow-lift">
          {/* side accent */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-br from-brand-50 via-brand-50/40 to-transparent lg:block" />
          <div className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-brand-100/60 blur-3xl lg:hidden" />

          <div className="relative grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
            {/* ---------- Info panel ---------- */}
            <div className="border-b border-ink-100 p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <SectionHeading
                align="left"
                eyebrow="Book an appointment"
                title="Reserve your"
                highlight="consultation slot"
                description="Fill in the form and we will confirm your appointment by phone or WhatsApp. Same-day slots are usually available."
              />

              <ul className="mt-9 space-y-4">
                {[
                  {
                    icon: "clock" as const,
                    title: "OPD timings",
                    lines: ["Monday – Sunday", "10:00 AM – 2:00 PM"],
                  },
                  {
                    icon: "phone" as const,
                    title: "Call or WhatsApp",
                    lines: [clinic.phoneDisplay, "Pre-booking recommended"],
                  },
                  {
                    icon: "pin" as const,
                    title: "Clinic address",
                    lines: clinic.addressLines,
                  },
                ].map((item, i) => (
                  <Reveal
                    key={item.title}
                    delay={i * 90}
                    className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[0.95rem] font-bold text-ink-950">{item.title}</p>
                      {item.lines.map((l, j) => (
                        <p key={j} className="mt-1 text-[0.86rem] leading-relaxed text-ink-500">
                          {l}
                        </p>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </ul>

              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-brand-950 p-5 text-brand-100">
                <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                <p className="text-[0.85rem] leading-relaxed">
                  Your details stay with the clinic. Consultations for men's health and
                  fertility are held one-to-one and never shared.
                </p>
              </div>
            </div>

            {/* ---------- Form ---------- */}
            <div className="p-8 sm:p-10">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-brand-700">
                    <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">
                    {sentMode === "both" ? "Saved — now send on WhatsApp" : "WhatsApp opened"}
                  </h3>
                  <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ink-500">
                    {sentMode === "both" ? (
                      <>
                        Thank you, {form.name.split(" ")[0]}. Your request for{" "}
                        <strong className="text-ink-900">{form.date}</strong> at{" "}
                        <strong className="text-ink-900">{form.slot}</strong> is saved in the clinic booking
                        system. Your details are also ready in WhatsApp — please press
                        <strong className="text-ink-900"> Send </strong>
                        there. Clinic confirm karega.
                      </>
                    ) : (
                      <>
                        Booking details WhatsApp par bheje ja rahe hain ({clinic.phoneDisplay}). Please press
                        <strong className="text-ink-900"> Send </strong>
                        in WhatsApp — the clinic receives your request only after you send that message,
                        phir clinic confirm karega.
                      </>
                    )}
                    {whatsappBlocked && (
                      <span className="mt-4 block">
                        <a
                          href={whatsappUrl()}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex rounded-full bg-emerald-600 px-5 py-2.5 font-bold text-white hover:bg-emerald-700"
                        >
                          Open WhatsApp to send booking
                        </a>
                      </span>
                    )}
                  </p>
                  <p className="mt-4 text-[0.82rem] text-ink-400">
                    Need to talk sooner? Call {clinic.phoneDisplay}.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Button href={clinic.phoneHref} icon={<Icon name="phone" className="h-4 w-4" />}>
                      Call the clinic
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setForm(empty);
                        setSent(false);
                        setSentMode(null);
                        setSubmitError("");
                        setWhatsappBlocked(false);
                      }}
                    >
                      Book another
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <h3 className="text-xl font-bold">Appointment request</h3>
                  <p className="mt-1.5 text-[0.85rem] text-ink-400">
                    Fields marked * are required.
                  </p>
                  <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-[0.85rem] leading-relaxed font-medium text-emerald-900 ring-1 ring-emerald-200">
                    Booking WhatsApp se hogi — submit karte hi aapki details clinic ke WhatsApp
                    ({clinic.phoneDisplay}) par bheje jayenge. Wahan Send dabayein, phir clinic confirm karega.
                  </p>
                  {submitError && (
                    <div className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-[0.85rem] leading-relaxed font-medium text-rose-800 ring-1 ring-rose-200">
                      <p>{submitError}</p>
                      <a
                        href={whatsappUrl()}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex rounded-lg bg-emerald-600 px-4 py-2 font-bold text-white hover:bg-emerald-700"
                      >
                        Send booking on WhatsApp
                      </a>
                    </div>
                  )}

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <label htmlFor="name" className="mb-1.5 block text-[0.82rem] font-semibold text-ink-800">
                        Full name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="e.g. Ramesh Chandra Sahoo"
                        className={fieldCls}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-[0.82rem] font-semibold text-ink-800">
                        Mobile number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="10-digit number"
                        className={fieldCls}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-[0.82rem] font-semibold text-ink-800">
                        Email <span className="font-normal text-ink-300">(optional)</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="you@example.com"
                        className={fieldCls}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="department" className="mb-1.5 block text-[0.82rem] font-semibold text-ink-800">
                        Department *
                      </label>
                      <select
                        id="department"
                        value={form.department}
                        onChange={set("department")}
                        className={fieldCls}
                        aria-invalid={Boolean(errors.department)}
                      >
                        <option value="">Select a department</option>
                        {departments.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                      {errors.department && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.department}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="date" className="mb-1.5 block text-[0.82rem] font-semibold text-ink-800">
                        Preferred date *
                      </label>
                      <input
                        id="date"
                        type="date"
                        min={today()}
                        value={form.date}
                        onChange={set("date")}
                        className={fieldCls}
                        aria-invalid={Boolean(errors.date)}
                      />
                      {errors.date && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.date}</p>}
                    </div>

                    <div>
                      <span className="mb-1.5 block text-[0.82rem] font-semibold text-ink-800">
                        Time slot *
                      </span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {timeSlots.map((t) => {
                          const selected = form.slot === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              onClick={() => {
                                setForm((f) => ({ ...f, slot: t }));
                                setErrors((p) => ({ ...p, slot: undefined }));
                              }}
                              aria-pressed={selected}
                              className={`rounded-lg border px-1 py-2 text-[0.68rem] font-bold transition ${
                                selected
                                  ? "border-brand-600 bg-brand-600 text-white"
                                  : "border-ink-200 bg-white text-ink-600 hover:border-brand-300 hover:text-brand-700"
                              }`}
                            >
                              {t.replace(":00", "").replace(":30", ".5")}
                            </button>
                          );
                        })}
                      </div>
                      {errors.slot && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.slot}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-1.5 block text-[0.82rem] font-semibold text-ink-800">
                        Your concern or previous reports{" "}
                        <span className="font-normal text-ink-300">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        rows={3}
                        value={form.message}
                        onChange={set("message")}
                        placeholder="Briefly describe your symptoms, or list reports you would like reviewed."
                        className={`${fieldCls} resize-none`}
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-2.5">
                      <LiveStatusInline />
                      <p className="text-[0.78rem] leading-relaxed text-ink-400 sm:max-w-[15rem]">
                        This form sends a request only. For emergencies, please call the clinic
                        directly.
                      </p>
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      icon={<Icon name="calendar" className="h-4.5 w-4.5" />}
                    >
                      {submitting ? "Saving booking…" : "Book on WhatsApp"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
