import { createClient } from '@supabase/supabase-js'

export function createEditorialAuthClient(url: string, key: string) {
  if (!url.trim() || !key.trim()) return null
  try {
    return createClient(url.trim(), key.trim(), { auth: { detectSessionInUrl: false } })
  } catch {
    // An invalid editor configuration must not stop the public routes from rendering.
    return null
  }
}

export async function signInWithPassword(auth: { signInWithPassword: (credentials: { email: string; password: string }) => PromiseLike<{ error: unknown }> }, email: string, password: string): Promise<void> {
  const { error } = await auth.signInWithPassword({ email, password })
  if (error) throw error
}
