import 'server-only';

import { createClient } from '@supabase/supabase-js';

export function getSupabaseServiceClient(options?: { noStore?: boolean }) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false },
    ...(options?.noStore ? { global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) } } : {}),
  });
}
