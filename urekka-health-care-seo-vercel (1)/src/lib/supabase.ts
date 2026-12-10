export type AppointmentStatus = "new" | "confirmed" | "completed" | "cancelled";

export interface Appointment {
  id: string;
  patient_name: string;
  phone: string;
  email: string | null;
  appointment_date: string;
  slot: string;
  department: string;
  message: string | null;
  status: AppointmentStatus;
  created_at: string;
  updated_at?: string;
}

export interface NewAppointment {
  patient_name: string;
  phone: string;
  email: string | null;
  appointment_date: string;
  slot: string;
  department: string;
  message: string;
  status: "new";
}

export interface AdminSession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user?: { id?: string; email?: string };
}

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? "").trim();
const SESSION_KEY = "urekka-admin-session";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

function assertConfigured() {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
  }
}

async function readError(response: Response, fallback: string): Promise<Error> {
  let message = fallback;
  try {
    const data = (await response.json()) as Record<string, unknown>;
    const candidate =
      data.msg ?? data.message ?? data.error_description ?? data.error ?? data.details ?? data.hint;
    if (typeof candidate === "string" && candidate.trim()) message = candidate;
  } catch {
    // Keep the friendly fallback when Supabase returns a non-JSON error.
  }
  return new Error(message);
}

function baseHeaders(accessToken?: string): HeadersInit {
  return {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${accessToken ?? supabaseAnonKey}`,
    "Content-Type": "application/json",
  };
}

export async function insertAppointment(appointment: NewAppointment): Promise<void> {
  assertConfigured();
  const response = await fetch(`${supabaseUrl}/rest/v1/appointments`, {
    method: "POST",
    headers: { ...baseHeaders(), Prefer: "return=minimal" },
    body: JSON.stringify(appointment),
  });
  if (!response.ok) throw await readError(response, "Booking could not be saved. Please try WhatsApp instead.");
}

function saveSession(session: AdminSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearStoredSession() {
  localStorage.removeItem(SESSION_KEY);
}

function storedSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as AdminSession;
    if (!session.access_token || !session.refresh_token || !session.expires_at) return null;
    return session;
  } catch {
    return null;
  }
}

function normalizeSession(data: Record<string, unknown>): AdminSession {
  const expiresIn = typeof data.expires_in === "number" ? data.expires_in : 3600;
  const expiresAt =
    typeof data.expires_at === "number" ? data.expires_at : Math.floor(Date.now() / 1000) + expiresIn;
  const session: AdminSession = {
    access_token: String(data.access_token ?? ""),
    refresh_token: String(data.refresh_token ?? ""),
    expires_at: expiresAt,
    user: (data.user as AdminSession["user"]) ?? undefined,
  };
  if (!session.access_token || !session.refresh_token) throw new Error("Login response was incomplete.");
  saveSession(session);
  return session;
}

export async function signInAdmin(email: string, password: string): Promise<AdminSession> {
  assertConfigured();
  const response = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: baseHeaders(),
    body: JSON.stringify({ email: email.trim(), password }),
  });
  if (!response.ok) throw await readError(response, "Login failed. Check the email and password.");
  return normalizeSession((await response.json()) as Record<string, unknown>);
}

async function refreshSession(session: AdminSession): Promise<AdminSession> {
  const response = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: baseHeaders(),
    body: JSON.stringify({ refresh_token: session.refresh_token }),
  });
  if (!response.ok) {
    clearStoredSession();
    throw await readError(response, "Your admin session has expired. Please log in again.");
  }
  const refreshed = normalizeSession((await response.json()) as Record<string, unknown>);
  if (!refreshed.user && session.user) {
    refreshed.user = session.user;
    saveSession(refreshed);
  }
  return refreshed;
}

export async function restoreAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured) return null;
  const session = storedSession();
  if (!session) return null;
  if (session.expires_at > Math.floor(Date.now() / 1000) + 60) return session;
  return refreshSession(session);
}

async function validSession(session: AdminSession): Promise<AdminSession> {
  if (session.expires_at > Math.floor(Date.now() / 1000) + 60) return session;
  return refreshSession(session);
}

export async function signOutAdmin(session: AdminSession | null): Promise<void> {
  clearStoredSession();
  if (!session || !isSupabaseConfigured) return;
  try {
    await fetch(`${supabaseUrl}/auth/v1/logout`, {
      method: "POST",
      headers: baseHeaders(session.access_token),
    });
  } catch {
    // Local logout is already complete; a network failure must not trap the admin.
  }
}

export async function fetchAppointments(session: AdminSession): Promise<{ session: AdminSession; appointments: Appointment[] }> {
  assertConfigured();
  const current = await validSession(session);
  const query = new URLSearchParams({
    select: "*",
    order: "appointment_date.asc,slot.asc,created_at.desc",
    limit: "1000",
  });
  const response = await fetch(`${supabaseUrl}/rest/v1/appointments?${query.toString()}`, {
    headers: baseHeaders(current.access_token),
  });
  if (!response.ok) throw await readError(response, "Bookings could not be loaded.");
  return { session: current, appointments: (await response.json()) as Appointment[] };
}

export async function updateAppointmentStatus(
  session: AdminSession,
  id: string,
  status: AppointmentStatus,
): Promise<{ session: AdminSession; appointment: Appointment }> {
  assertConfigured();
  const current = await validSession(session);
  const response = await fetch(`${supabaseUrl}/rest/v1/appointments?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { ...baseHeaders(current.access_token), Prefer: "return=representation" },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) throw await readError(response, "Booking status could not be updated.");
  const rows = (await response.json()) as Appointment[];
  if (!rows[0]) throw new Error("Booking was not found or could not be updated.");
  return { session: current, appointment: rows[0] };
}

export function todayInKolkata(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
