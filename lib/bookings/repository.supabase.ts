/**
 * SUPABASE MIGRATION OUTLINE (not wired in MVP)
 *
 * 1. SQL — create table + optional unique constraint on active bookings:
 *    create table bookings (
 *      id uuid primary key default gen_random_uuid(),
 *      name text not null,
 *      phone text not null,
 *      email text not null,
 *      service text not null,
 *      date date not null,
 *      time text not null,
 *      status text not null default 'pending',
 *      created_at timestamptz default now()
 *    );
 *    -- Optional: enforce no double-booking at DB level (adjust if cancelled rows should reuse slot):
 *    create unique index bookings_date_time_unique on bookings (date, time)
 *      where status <> 'cancelled';
 *
 * 2. npm install @supabase/supabase-js
 *
 * 3. Implement with `createBrowserClient()` from `@/lib/supabase/client`:
 *    - listBookings:   .from('bookings').select('*').order('created_at', { ascending: false })
 *    - createBooking:  .from('bookings').insert({ ... }).select().single()
 *    - updateBookingStatus: .from('bookings').update({ status }).eq('id', id)
 *    - deleteBooking:  .from('bookings').delete().eq('id', id)
 *
 * 4. Point UI imports from `./repository` to re-export these functions from this file.
 */

export {};
