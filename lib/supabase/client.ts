/**
 * Browser Supabase client — paste keys in `.env.local` (see `.env.local.example`).
 *
 * NEXT_PUBLIC_SUPABASE_URL — Supabase dashboard → Project Settings → API → Project URL
 * NEXT_PUBLIC_SUPABASE_ANON_KEY — same page → `anon` `public` key (never use service_role in the browser)
 *
 * Install when migrating: `npm install @supabase/supabase-js`
 * Then uncomment the implementation below and remove the stub.
 */
// import { createBrowserClient } from "@supabase/ssr";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Returns a Supabase browser client once `@supabase/ssr` or `@supabase/supabase-js`
 * is installed and env vars are set. MVP demo uses localStorage only.
 */
export function getSupabaseBrowserClient(): null {
  if (!url || !anon) {
    return null;
  }
  // Example after installing `@supabase/ssr`:
  // return createBrowserClient(url, anon);
  return null;
}
