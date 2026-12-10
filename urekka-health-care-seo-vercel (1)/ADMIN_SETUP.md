# Urekka Booking Admin — Exact Setup

The website code is ready, but bookings will save to the admin panel only after
Supabase is connected and the site is redeployed. Until then, the public form
clearly opens WhatsApp to the clinic at +91 73819 95599 and tells the patient
to press **Send**.

## 1. Create the Supabase project

1. Go to https://supabase.com/dashboard and sign in.
2. Click **New project**.
3. Choose the organisation, enter a project name such as `urekka-health-care`,
   create a strong database password, choose the nearest region, and create it.
4. Wait until the project finishes provisioning.

## 2. Create the appointments table and security rules

1. In the Supabase project, open **SQL Editor**.
2. Click **New query**.
3. Open `supabase-setup.sql` from this project folder.
4. Copy the complete file into the SQL editor.
5. Click **Run**.
6. Confirm there is no error. In **Table Editor**, `appointments` should now exist.

Security created by the SQL:

- Public/anonymous visitors can **insert a new booking only**.
- Public visitors cannot read, update, or delete bookings.
- Logged-in Supabase users can read bookings and update booking status.
- Therefore, do not create extra Auth users unless they should be admins.

## 3. Create the admin login

1. In Supabase, open **Authentication → Users**.
2. Click **Add user → Create new user**.
3. Enter the admin email and a strong password chosen by the clinic owner.
4. Create the user. If Supabase offers an email-confirmation option, confirm
   the user so the login can be used immediately.
5. Open **Authentication → Providers → Email** (wording may appear under
   **Authentication → Settings** in some dashboard versions).
6. Turn **off** public sign-ups / “Allow new users to sign up”, then save.

Do not share the admin password in chat or put it in website code.

## 4. Copy the two public connection values

1. In Supabase, open **Project Settings → API** (or **Settings → API**).
2. Copy **Project URL**.
3. Copy the **anon public** key.
4. Never copy the `service_role` key into this website. It bypasses security
   rules and must never be used in browser code.

## 5. Add the values to Vercel

1. Open Vercel and select the existing `urekka-health-care` project.
2. Open **Settings → Environment Variables**.
3. Add this variable for **Production** (and Preview only if preview testing is wanted):

   - Name: `VITE_SUPABASE_URL`
   - Value: the Supabase Project URL

4. Add this second variable:

   - Name: `VITE_SUPABASE_ANON_KEY`
   - Value: the Supabase anon public key

5. Save both variables.
6. Redeploy the latest production deployment, or deploy the refreshed ZIP.
   Vite reads these values during build, so adding them without redeploying is
   not enough.

For local testing, copy `.env.example` to `.env.local`, replace both values,
and restart `npm run dev`. Do not commit or share a real `.env.local`.

## 6. Test the complete booking flow

1. Open the live website `/book` page.
2. Confirm the amber “Online booking storage is not connected yet” notice is gone.
3. Submit one clearly labelled test booking.
4. Confirm the website says **“Appointment request saved”**.
5. Open the live website `/admin` page.
6. Log in with the Supabase admin email/password created above.
7. Confirm the test booking appears. If its appointment date is today in
   Asia/Kolkata, it appears under **Today** and increases today’s count.
8. Change its status to `confirmed`, refresh, and confirm the status remains.
9. Test search and the status filter.
10. Log out and confirm bookings are no longer visible without login.

## What the admin panel shows

- Today’s booking count using Asia/Kolkata date
- Total, new, and confirmed counts
- Today view and All bookings view
- Patient name, phone, email, date, slot, department, message, status, and
  created time in Asia/Kolkata
- Search, status filter, refresh, status update, and logout

The panel loads the latest 1,000 bookings. If the clinic later needs more
history, pagination or date-range loading should be added.

## If setup is incomplete

- Missing environment variables: `/admin` shows “Admin setup needed”, and the
  public form uses the WhatsApp fallback.
- Wrong URL/key, missing SQL, or RLS error: the public form shows that the
  booking was **not saved** and offers WhatsApp instead.
- Login failure: check that the user exists in Supabase Authentication and
  that the correct project URL/anon key were added to Vercel before redeploy.
