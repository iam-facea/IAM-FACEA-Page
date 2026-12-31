import { SupabaseLocalStorageAdapter } from "../_shared/supabase_local_storage_adapter.ts";
import { VercelBlobStorageAdapter } from "../_shared/vercel_blob_storage_adapter.ts";
import type { StorageAdapter } from "../_shared/storage.ts";

export function createImageStorage(options: { supabaseUrl: string; serviceRoleKey: string; blobToken?: string; mode?: string; publicOrigin?: string }): StorageAdapter {
  if (options.mode === undefined) {
    if (options.blobToken === undefined || options.blobToken.trim() === "") throw new Error("BLOB_READ_WRITE_TOKEN is required");
    return new VercelBlobStorageAdapter({ token: options.blobToken });
  }
  if (options.mode !== "supabase-local") throw new Error("Invalid PUBLICATION_IMAGE_STORAGE");
  return new SupabaseLocalStorageAdapter({ internalUrl: options.supabaseUrl, publicOrigin: options.publicOrigin ?? "", serviceRoleKey: options.serviceRoleKey });
}
