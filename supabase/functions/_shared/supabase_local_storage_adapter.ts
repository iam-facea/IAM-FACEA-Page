import type { ValidatedImage } from "./image_validator.ts";
import { createTimeoutFetch, RequestTimeoutError, type RequestTimeoutOptions } from "./request_timeout.ts";
import type { StorageAdapter } from "./storage.ts";

const bucket = "publication-images-local";
const keyPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpeg|png|webp)$/;

export interface SupabaseLocalStorageAdapterOptions {
  internalUrl: string;
  publicOrigin: string;
  serviceRoleKey: string;
  fetchFn?: typeof fetch;
  requestTimeout?: Omit<RequestTimeoutOptions, "fetchFn">;
}

export class SupabaseLocalStorageAdapter implements StorageAdapter {
  readonly #internal: string;
  readonly #public: string;
  readonly #key: string;
  readonly #fetch: typeof fetch;

  constructor(options: SupabaseLocalStorageAdapterOptions) {
    this.#internal = localOrigin(options.internalUrl, true);
    this.#public = localOrigin(options.publicOrigin, false);
    if (!options.serviceRoleKey || !options.serviceRoleKey.trim()) throw new Error("SUPABASE_SERVICE_ROLE_KEY is required");
    this.#key = options.serviceRoleKey;
    this.#fetch = createTimeoutFetch({ ...options.requestTimeout, fetchFn: options.fetchFn, skipErrorBody: true });
  }

  async store(contentId: string, image: ValidatedImage): Promise<string> {
    const key = `${contentId}.${image.format}`;
    if (!keyPattern.test(key) || image.contentType !== `image/${image.format}`) throw new Error("Invalid local image key or format");
    await this.#request(`${this.#internal}/storage/v1/object/${bucket}/${key}`, {
      method: "POST", headers: this.#headers(image.contentType), body: image.bytes, redirect: "error",
    });
    return `${this.#public}/storage/v1/object/public/${bucket}/${key}`;
  }

  async delete(publicImageUrl: string): Promise<boolean> {
    const prefix = `${this.#public}/storage/v1/object/public/${bucket}/`;
    if (!publicImageUrl.startsWith(prefix)) throw new Error("Invalid local image URL");
    const key = publicImageUrl.slice(prefix.length);
    if (!keyPattern.test(key)) throw new Error("Invalid local image URL");
    const response = await this.#request(`${this.#internal}/storage/v1/object/${bucket}`, {
      method: "DELETE", headers: this.#headers("application/json"), body: JSON.stringify({ prefixes: [key] }), redirect: "error",
    });
    let payload: unknown;
    try { payload = await response.json(); } catch { throw new Error("Invalid local storage delete response"); }
    if (!Array.isArray(payload) || payload.some((item) => typeof item !== "object" || item === null || typeof item.name !== "string" || item.name !== key)) throw new Error("Invalid local storage delete response");
    return payload.length > 0;
  }

  #headers(contentType: string): Headers {
    return new Headers({ apikey: this.#key, Authorization: `Bearer ${this.#key}`, "Content-Type": contentType, "x-upsert": "false" });
  }

  async #request(url: string, init: RequestInit): Promise<Response> {
    let response: Response;
    try { response = await this.#fetch(url, init); } catch (error) {
      if (error instanceof RequestTimeoutError) throw error;
      throw new Error("Local storage request failed");
    }
    if (!response.ok) throw new Error(`Local storage request failed with status ${response.status}`);
    return response;
  }
}

function localOrigin(value: string, internal: boolean): string {
  if (typeof value !== "string" || !/^http:\/\/[a-z0-9_.-]+(?::[0-9]+)?$/.test(value)) throw new Error("Invalid local storage origin");
  let url: URL;
  try { url = new URL(value); } catch { throw new Error("Invalid local storage origin"); }
  const loopback = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  const gateway = internal && url.port === "8000" && (url.hostname === "kong" || /^supabase_kong_[a-z0-9_-]+$/.test(url.hostname));
  if (!loopback && !gateway) throw new Error("Invalid local storage origin");
  return url.origin;
}
