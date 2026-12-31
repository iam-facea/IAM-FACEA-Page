import { createImageStorage } from "./storage_configuration.ts";
import { VercelBlobStorageAdapter } from "../_shared/vercel_blob_storage_adapter.ts";
import { SupabaseLocalStorageAdapter } from "../_shared/supabase_local_storage_adapter.ts";
function assert(value: unknown): asserts value { if (!value) throw new Error("assertion failed"); }
function rejects(fn: () => unknown) { try { fn(); } catch { return; } throw new Error("expected rejection"); }
Deno.test("storage configuration preserves default and opts into local", () => {
  const base = { supabaseUrl: "http://kong:8000", serviceRoleKey: "test-key" };
  assert(createImageStorage({ ...base, blobToken: "test-token" }) instanceof VercelBlobStorageAdapter);
  rejects(() => createImageStorage(base));
  assert(createImageStorage({ ...base, mode: "supabase-local", publicOrigin: "http://localhost:54321" }) instanceof SupabaseLocalStorageAdapter);
  for (const mode of ["", "vercel", "invalid"]) rejects(() => createImageStorage({ ...base, mode, blobToken: "test-token" }));
  rejects(() => createImageStorage({ ...base, mode: "supabase-local" }));
  rejects(() => createImageStorage({ ...base, mode: "supabase-local", publicOrigin: "http://localhost:54321", supabaseUrl: "https://example.supabase.co" }));
});
