-- Urekka Health Care booking storage
-- Run this complete file once in Supabase Dashboard -> SQL Editor -> New query -> Run.

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null check (char_length(trim(patient_name)) between 2 and 120),
  phone text not null check (phone ~ '^[0-9+ -]{10,18}$'),
  email text check (email is null or char_length(email) <= 254),
  appointment_date date not null,
  slot text not null check (char_length(trim(slot)) between 1 and 40),
  department text not null check (char_length(trim(department)) between 1 and 120),
  message text not null default '' check (char_length(message) <= 2000),
  status text not null default 'new'
    check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists appointments_date_slot_idx
  on public.appointments (appointment_date, slot);

create index if not exists appointments_status_created_idx
  on public.appointments (status, created_at desc);

create or replace function public.set_appointments_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists appointments_set_updated_at on public.appointments;
create trigger appointments_set_updated_at
before update on public.appointments
for each row execute function public.set_appointments_updated_at();

alter table public.appointments enable row level security;

-- Start from no table access, then grant only what the website needs.
revoke all on table public.appointments from anon;
revoke all on table public.appointments from authenticated;
grant insert on table public.appointments to anon;
grant select on table public.appointments to authenticated;
grant update (status, updated_at) on table public.appointments to authenticated;

-- Public patients may create a new booking, but cannot read or change bookings.
drop policy if exists "Public can create new appointments" on public.appointments;
create policy "Public can create new appointments"
on public.appointments
for insert
to anon
with check (
  status = 'new'
  and appointment_date >= current_date - 1
  and appointment_date <= current_date + 365
);

-- Only logged-in Supabase users can view bookings. Create the admin manually
-- and disable public sign-ups, as explained in ADMIN_SETUP.md.
drop policy if exists "Admins can view appointments" on public.appointments;
create policy "Admins can view appointments"
on public.appointments
for select
to authenticated
using (true);

-- Logged-in admins may update booking status only (enforced by column grant).
drop policy if exists "Admins can update appointment status" on public.appointments;
create policy "Admins can update appointment status"
on public.appointments
for update
to authenticated
using (true)
with check (status in ('new', 'confirmed', 'completed', 'cancelled'));
