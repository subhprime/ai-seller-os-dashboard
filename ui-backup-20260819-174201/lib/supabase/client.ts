import { createBrowserClient } from "@supabase/ssr";

let supabaseClient: ReturnType<typeof createBrowserClient> | null = null;

export function createClient() {
  if (supabaseClient) return supabaseClient;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Agar env variables available nahi hain to app crash na kare
  if (
    !supabaseUrl ||
    !supabaseAnonKey ||
    supabaseUrl === "your_supabase_project_url" ||
    supabaseAnonKey === "your_supabase_anon_key" ||
    supabaseUrl === "PASTE_YOUR_REAL_SUPABASE_PROJECT_URL_HERE" ||
    supabaseAnonKey === "PASTE_YOUR_REAL_SUPABASE_ANON_KEY_HERE"
  ) {
    console.warn("Supabase is not configured yet.");
    return null as any;
  }

  supabaseClient = createBrowserClient(supabaseUrl, supabaseAnonKey);
  return supabaseClient;
}