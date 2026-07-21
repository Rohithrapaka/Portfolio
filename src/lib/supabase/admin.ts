import { createServerClient } from '@supabase/ssr'
import type { Database } from '@/types/database.types'

/**
 * Privileged server-side Supabase client using the SECRET_KEY.
 * Bypasses RLS — use ONLY for genuinely privileged server-side operations
 * (e.g., seeding initial admin users, webhook handlers, server actions
 * that must act outside user session context).
 *
 * DO NOT use this for normal Admin CMS CRUD operations.
 * Normal CMS operations must use the authenticated createClient() from server.ts.
 */
export function createAdminClient() {
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    {
      cookies: {
        getAll() { return [] },
        setAll() {},
      },
    }
  )
}
