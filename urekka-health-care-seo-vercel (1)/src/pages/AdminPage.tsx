import { useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchAppointments,
  isSupabaseConfigured,
  restoreAdminSession,
  signInAdmin,
  signOutAdmin,
  todayInKolkata,
  updateAppointmentStatus,
  type AdminSession,
  type Appointment,
  type AppointmentStatus,
} from "../lib/supabase";

const statuses: AppointmentStatus[] = ["new", "confirmed", "completed", "cancelled"];

const statusStyles: Record<AppointmentStatus, string> = {
  new: "bg-amber-100 text-amber-800 ring-amber-200",
  confirmed: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  completed: "bg-sky-100 text-sky-800 ring-sky-200",
  cancelled: "bg-rose-100 text-rose-800 ring-rose-200",
};

const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/15";

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00+05:30`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(date);
}

function formatCreated(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(date);
}

export default function AdminPage() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [checkingSession, setCheckingSession] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [view, setView] = useState<"today" | "all">("today");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | AppointmentStatus>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [today, setToday] = useState(() => todayInKolkata());

  const loadBookings = useCallback(async (activeSession: AdminSession) => {
    setLoading(true);
    setLoadError("");
    setToday(todayInKolkata());
    try {
      const result = await fetchAppointments(activeSession);
      setSession(result.session);
      setAppointments(result.appointments);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Bookings could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    restoreAdminSession()
      .then((restored) => {
        if (cancelled) return;
        setSession(restored);
        if (restored) void loadBookings(restored);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoginError(error instanceof Error ? error.message : "Please log in again.");
        }
      })
      .finally(() => {
        if (!cancelled) setCheckingSession(false);
      });
    return () => {
      cancelled = true;
    };
  }, [loadBookings]);

  const counts = useMemo(
    () => ({
      today: appointments.filter((item) => item.appointment_date === today).length,
      total: appointments.length,
      new: appointments.filter((item) => item.status === "new").length,
      confirmed: appointments.filter((item) => item.status === "confirmed").length,
    }),
    [appointments, today],
  );

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return appointments.filter((item) => {
      if (view === "today" && item.appointment_date !== today) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!query) return true;
      return [item.patient_name, item.phone, item.email ?? "", item.department, item.message ?? "", item.slot]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [appointments, search, statusFilter, today, view]);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const nextSession = await signInAdmin(email, password);
      setPassword("");
      setSession(nextSession);
      await loadBookings(nextSession);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Login failed.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await signOutAdmin(session);
    setSession(null);
    setAppointments([]);
    setPassword("");
  }

  async function handleStatus(item: Appointment, status: AppointmentStatus) {
    if (!session || item.status === status) return;
    const previous = appointments;
    setUpdatingId(item.id);
    setLoadError("");
    setAppointments((rows) => rows.map((row) => (row.id === item.id ? { ...row, status } : row)));
    try {
      const result = await updateAppointmentStatus(session, item.id, status);
      setSession(result.session);
      setAppointments((rows) => rows.map((row) => (row.id === item.id ? result.appointment : row)));
    } catch (error) {
      setAppointments(previous);
      setLoadError(error instanceof Error ? error.message : "Status could not be updated.");
    } finally {
      setUpdatingId(null);
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
        <section className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
          <p className="text-xs font-bold tracking-[0.2em] text-teal-700 uppercase">Urekka Health Care</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950">Admin setup needed</h1>
          <p className="mt-4 leading-relaxed text-slate-600">
            The booking database is not connected yet. Complete the steps in <strong>ADMIN_SETUP.md</strong>,
            add the two Supabase environment variables in Vercel, and redeploy. Until then, the public form
            clearly sends patients to WhatsApp instead of pretending a booking was saved.
          </p>
          <a href="/" className="mt-7 inline-flex rounded-xl bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-800">
            Back to website
          </a>
        </section>
      </div>
    );
  }

  if (checkingSession) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-100 font-semibold text-slate-700">Checking admin login…</div>;
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
          <p className="text-xs font-bold tracking-[0.2em] text-teal-700 uppercase">Urekka Health Care</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950">Booking Admin</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">Log in to see today&apos;s appointments and manage booking status.</p>

          <label className="mt-7 block text-sm font-bold text-slate-800" htmlFor="admin-email">Email</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={`${inputCls} mt-2`}
            placeholder="admin@example.com"
          />

          <label className="mt-5 block text-sm font-bold text-slate-800" htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={`${inputCls} mt-2`}
            placeholder="Your Supabase admin password"
          />

          {loginError && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{loginError}</p>}

          <button
            type="submit"
            disabled={loggingIn}
            className="mt-7 w-full rounded-xl bg-teal-700 px-5 py-3.5 font-black text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loggingIn ? "Logging in…" : "Log in"}
          </button>
          <a href="/" className="mt-5 block text-center text-sm font-semibold text-teal-700 hover:underline">Back to website</a>
        </form>
      </div>
    );
  }

  const statCards = [
    { label: "Today's bookings", value: counts.today, note: formatDate(today) },
    { label: "Total bookings", value: counts.total, note: "Latest 1,000 loaded" },
    { label: "New", value: counts.new, note: "Waiting for action" },
    { label: "Confirmed", value: counts.confirmed, note: "Ready for visit" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-teal-300 uppercase">Urekka Health Care</p>
            <h1 className="mt-1 text-2xl font-black sm:text-3xl">Booking Admin Panel</h1>
            <p className="mt-1 text-sm text-slate-300">{session.user?.email ?? "Admin"} · Asia/Kolkata time</p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => void loadBookings(session)}
              disabled={loading}
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-black text-slate-950 hover:bg-teal-50 disabled:opacity-60"
            >
              {loading ? "Refreshing…" : "Refresh"}
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-black text-white hover:bg-rose-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Booking counts">
          {statCards.map((card) => (
            <article key={card.label} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-bold text-slate-500">{card.label}</p>
              <p className="mt-2 text-4xl font-black text-slate-950">{card.value}</p>
              <p className="mt-2 text-xs font-semibold text-slate-400">{card.note}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-2xl bg-slate-100 p-1" aria-label="Booking view">
              {(["today", "all"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setView(option)}
                  className={`rounded-xl px-5 py-2.5 text-sm font-black capitalize transition ${
                    view === option ? "bg-teal-700 text-white shadow" : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {option === "today" ? `Today (${counts.today})` : `All bookings (${counts.total})`}
                </button>
              ))}
            </div>
            <p className="text-sm font-semibold text-slate-500">Showing {visible.length} booking{visible.length === 1 ? "" : "s"}</p>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_220px]">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className={inputCls}
              placeholder="Search name, phone, email, department or message"
              aria-label="Search bookings"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as "all" | AppointmentStatus)}
              className={inputCls}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>
              ))}
            </select>
          </div>

          {loadError && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{loadError}</p>}
          {loading && appointments.length === 0 && <p className="py-14 text-center font-semibold text-slate-500">Loading bookings…</p>}
          {!loading && visible.length === 0 && (
            <div className="py-14 text-center">
              <p className="text-xl font-black text-slate-900">No bookings found</p>
              <p className="mt-2 text-sm text-slate-500">
                {view === "today" ? "There are no matching appointments for today in Asia/Kolkata." : "Try a different search or status filter."}
              </p>
            </div>
          )}

          <div className="mt-5 space-y-4">
            {visible.map((item) => (
              <article key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-slate-950">{item.patient_name}</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      {formatDate(item.appointment_date)} · {item.slot} · {item.department}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-black capitalize ring-1 ${statusStyles[item.status]}`}>{item.status}</span>
                    <select
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(event) => void handleStatus(item, event.target.value as AppointmentStatus)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold capitalize outline-none focus:border-teal-600 disabled:opacity-60"
                      aria-label={`Update status for ${item.patient_name}`}
                    >
                      {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                  </div>
                </div>

                <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                  <div><dt className="font-bold text-slate-400">Phone</dt><dd className="mt-1 font-semibold"><a className="text-teal-700 hover:underline" href={`tel:+91${item.phone.replace(/\D/g, "").slice(-10)}`}>{item.phone}</a></dd></div>
                  <div><dt className="font-bold text-slate-400">Email</dt><dd className="mt-1 font-semibold break-all">{item.email || "—"}</dd></div>
                  <div><dt className="font-bold text-slate-400">Appointment</dt><dd className="mt-1 font-semibold">{item.appointment_date} · {item.slot}</dd></div>
                  <div><dt className="font-bold text-slate-400">Created</dt><dd className="mt-1 font-semibold">{formatCreated(item.created_at)}</dd></div>
                </dl>
                <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200">
                  <span className="font-black text-slate-900">Message: </span>{item.message?.trim() || "—"}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
