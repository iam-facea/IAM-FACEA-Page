import { SupabaseLocalStorageAdapter } from "./supabase_local_storage_adapter.ts";
import { RequestTimeoutError } from "./request_timeout.ts";

const id = "123e4567-e89b-42d3-a456-426614174000";
const image = { bytes: new Uint8Array([1, 2]), format: "png" as const, contentType: "image/png" as const, width: 1, height: 1 };
const origin = "http://localhost:54321";
const url = `${origin}/storage/v1/object/public/publication-images-local/${id}.png`;
function assert(value: unknown): asserts value { if (!value) throw new Error("assertion failed"); }
async function rejects(fn: () => unknown) { try { await fn(); } catch { return; } throw new Error("expected rejection"); }
Deno.test("local storage uploads bytes and deletes only exact owned URLs", async () => {
  const calls: Array<[string, RequestInit]> = [];
  const fetchFn: typeof fetch = (input, init) => { calls.push([String(input), init!]); return Promise.resolve(new Response(calls.length === 1 ? "{}" : JSON.stringify([{ name: `${id}.png` }]), { status: 200 })); };
  const adapter = new SupabaseLocalStorageAdapter({ internalUrl: "http://kong:8000", publicOrigin: origin, serviceRoleKey: "test-key", fetchFn });
  assert(await adapter.store(id, image) === url);
  assert(calls[0][0] === `http://kong:8000/storage/v1/object/publication-images-local/${id}.png`);
  assert(calls[0][1].method === "POST" && calls[0][1].body === image.bytes && calls[0][1].redirect === "error");
  const headers = new Headers(calls[0][1].headers); assert(headers.get("content-type") === "image/png" && headers.get("x-upsert") === "false" && headers.get("apikey") === "test-key" && headers.get("authorization") === "Bearer test-key");
  assert(await adapter.delete(url));
  assert(calls[1][0] === "http://kong:8000/storage/v1/object/publication-images-local" && calls[1][1].method === "DELETE" && calls[1][1].body === JSON.stringify({ prefixes: [`${id}.png`] }) && calls[1][1].redirect === "error");
  for (const bad of [url + "?x=1", url + "#x", url.replace(origin, "http://evil.test"), url.replace(id, "../other"), url.replace(".png", ".gif")]) await rejects(() => adapter.delete(bad));
  await rejects(() => adapter.store("../bad", image));
  assert(calls.length === 2);
});
Deno.test("local storage handles missing objects and sanitizes errors", async () => {
  const adapter = new SupabaseLocalStorageAdapter({ internalUrl: "http://127.0.0.1:54321", publicOrigin: origin, serviceRoleKey: "test-key", fetchFn: () => Promise.resolve(new Response("[]")) });
  assert(await adapter.delete(url) === false);
  const failing = new SupabaseLocalStorageAdapter({ internalUrl: "http://kong:8000", publicOrigin: origin, serviceRoleKey: "test-key", fetchFn: () => Promise.resolve(new Response("test-key secret body", { status: 500 })) });
  try { await failing.store(id, image); throw new Error("expected failure"); } catch (e) { assert(e instanceof Error && !e.message.includes("test-key") && !e.message.includes("secret body")); }
});
Deno.test("local storage upload times out with the shared typed error", async () => {
  let timeout: (() => void) | undefined;
  let signal: AbortSignal | null | undefined;
  let clears = 0;
  const options = {
    internalUrl: "http://kong:8000", publicOrigin: origin, serviceRoleKey: "test-key",
    fetchFn: ((_input, init) => { signal = init?.signal; return new Promise<Response>(() => {}); }) as typeof fetch,
    requestTimeout: {
      setTimeoutFn(callback: () => void, delay: number) { assert(delay === 10_000); timeout = callback; return 41; },
      clearTimeoutFn(handle: number) { assert(handle === 41); clears++; },
    },
  };
  const pending = new SupabaseLocalStorageAdapter(options).store(id, image);
  await Promise.resolve();
  assert(timeout !== undefined);
  timeout();
  try { await pending; throw new Error("expected timeout"); } catch (error) { assert(error instanceof RequestTimeoutError); }
  assert(signal?.aborted === true && clears === 1);
});
Deno.test("local storage delete times out while reading a successful response body", async () => {
  let timeout: (() => void) | undefined;
  let signal: AbortSignal | null | undefined;
  let clears = 0;
  const options = {
    internalUrl: "http://kong:8000", publicOrigin: origin, serviceRoleKey: "test-key",
    fetchFn: ((_input, init) => { signal = init?.signal; return Promise.resolve(new Response(new ReadableStream<Uint8Array>({ start() {} }))); }) as typeof fetch,
    requestTimeout: {
      setTimeoutFn(callback: () => void, delay: number) { assert(delay === 10_000); timeout = callback; return 42; },
      clearTimeoutFn(handle: number) { assert(handle === 42); clears++; },
    },
  };
  const pending = new SupabaseLocalStorageAdapter(options).delete(url);
  for (let i = 0; i < 10; i++) await Promise.resolve();
  assert(timeout !== undefined);
  timeout();
  try { await pending; throw new Error("expected timeout"); } catch (error) { assert(error instanceof RequestTimeoutError); }
  assert(signal?.aborted === true && clears === 1);
});
Deno.test("local storage reports a rejected status without waiting for its body", async () => {
  let clears = 0;
  const adapter = new SupabaseLocalStorageAdapter({
    internalUrl: "http://kong:8000", publicOrigin: origin, serviceRoleKey: "test-key",
    fetchFn: () => Promise.resolve(new Response(new ReadableStream<Uint8Array>({ start() {} }), { status: 500 })),
    requestTimeout: {
      setTimeoutFn() { return 43; },
      clearTimeoutFn(handle) { assert(handle === 43); clears++; },
    },
  });
  try { await adapter.store(id, image); throw new Error("expected failure"); } catch (error) {
    assert(error instanceof Error && error.message === "Local storage request failed with status 500");
  }
  assert(clears === 1);
});
Deno.test("local storage rejects unsafe endpoints and formats", async () => {
  for (const internalUrl of ["https://example.supabase.co", "http://evil.test:8000", "http://kong:8000/path", "http://user@kong:8000"]) await rejects(() => new SupabaseLocalStorageAdapter({ internalUrl, publicOrigin: origin, serviceRoleKey: "test-key" }));
  for (const publicOrigin of ["https://localhost:54321", "http://evil.test", "http://localhost:54321/path", "http://u@localhost:54321", "http://localhost:54321?x=1"]) await rejects(() => new SupabaseLocalStorageAdapter({ internalUrl: "http://kong:8000", publicOrigin, serviceRoleKey: "test-key" }));
  const adapter = new SupabaseLocalStorageAdapter({ internalUrl: "http://kong:8000", publicOrigin: origin, serviceRoleKey: "test-key", fetchFn: () => { throw new Error("network must not run"); } });
  await rejects(() => adapter.store(id, { ...image, format: "gif" as "png" }));
});
