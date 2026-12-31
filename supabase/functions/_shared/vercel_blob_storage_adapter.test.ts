import type { ValidatedImage } from "./image_validator.ts";
import { RequestTimeoutError } from "./request_timeout.ts";
import { VercelBlobStorageAdapter } from "./vercel_blob_storage_adapter.ts";

function assert(
  condition: unknown,
  message = "Assertion failed",
): asserts condition {
  if (!condition) throw new Error(message);
}

function assertEquals<T>(actual: T, expected: T): void {
  if (!Object.is(actual, expected)) {
    throw new Error(`Expected ${String(expected)}, received ${String(actual)}`);
  }
}

Deno.test("VercelBlobStorageAdapter applies an aborting deadline to storage requests", async () => {
  let timeoutCallback: (() => void) | undefined;
  let receivedSignal: AbortSignal | null | undefined;
  let clearCount = 0;
  const image: ValidatedImage = {
    bytes: new Uint8Array([0x89, 0x50, 0x4e, 0x47]),
    format: "png",
    contentType: "image/png",
    width: 1,
    height: 1,
  };
  const adapter = new VercelBlobStorageAdapter({
    token: "synthetic-token",
    fetchFn: ((_input, init) => {
      receivedSignal = init?.signal;
      return new Promise<Response>(() => {});
    }) as typeof fetch,
    requestTimeout: {
      setTimeoutFn(callback, delay) {
        assertEquals(delay, 10_000);
        timeoutCallback = callback;
        return 41;
      },
      clearTimeoutFn(handle) {
        assertEquals(handle, 41);
        clearCount++;
      },
    },
  });

  const promise = adapter.store("content-id", image);
  assert(timeoutCallback !== undefined);
  timeoutCallback();

  try {
    await promise;
    throw new Error("Expected storage timeout");
  } catch (error) {
    assert(error instanceof RequestTimeoutError);
    assertEquals(error.message, "Upstream request timed out");
  }

  assert(receivedSignal !== null && receivedSignal !== undefined);
  assertEquals(receivedSignal.aborted, true);
  assertEquals(clearCount, 1);
});
