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

export async function signOutThisDevice(auth: {
  signOut: (options: { scope: 'local' }) => PromiseLike<{ error: unknown }>
  getSession: () => PromiseLike<{ data: { session: unknown }; error: unknown }>
}): Promise<'signed-out' | 'local-only' | 'not-confirmed'> {
  // The installed SDK clears local storage and refresh state before revoking remotely in local scope.
  try {
    const { error } = await auth.signOut({ scope: 'local' })
    if (!error) return 'signed-out'
  } catch {
    // A failing revocation does not necessarily mean the local session remains.
  }

  try {
    const { data, error } = await auth.getSession()
    if (!error && !data.session) return 'local-only'
  } catch {
    // If the SDK cannot read the session, do not claim local sign-out succeeded.
  }
  return 'not-confirmed'
}
