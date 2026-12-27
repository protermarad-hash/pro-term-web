import 'server-only';

import { SERVICE_CENTER_PREVIEW } from '@/lib/service-center-preview';
import { createClient } from '@supabase/supabase-js';

export function getSupabaseServiceClient(options?: { noStore?: boolean }) {
  if (SERVICE_CENTER_PREVIEW) return null;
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
