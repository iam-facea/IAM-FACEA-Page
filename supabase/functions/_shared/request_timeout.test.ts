import {
  DEFAULT_REQUEST_TIMEOUT_MS,
  fetchWithTimeout,
  RequestTimeoutError,
} from "./request_timeout.ts";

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

async function flushMicrotasks(): Promise<void> {
  for (let index = 0; index < 10; index++) {
    await Promise.resolve();
  }
}

async function assertRejectsWith(
  promise: Promise<unknown>,
  expected: new (...args: never[]) => Error,
): Promise<Error> {
  try {
    await promise;
  } catch (error) {
    assert(error instanceof expected, `Expected ${expected.name}`);
    return error;
  }
  throw new Error(`Expected ${expected.name} to be thrown`);
}

Deno.test("fetchWithTimeout aborts at the default deadline and clears its timer", async () => {
  let scheduledDelay: number | undefined;
  let timeoutCallback: (() => void) | undefined;
  let receivedSignal: AbortSignal | null | undefined;
  const cleared: number[] = [];

  const fetchPromise = fetchWithTimeout(
    "https://upstream.example.invalid/resource?token=secret",
    {
      method: "POST",
      headers: { "X-Test": "preserved" },
      body: "payload",
    },
    {
      fetchFn: ((_input, init) => {
        receivedSignal = init?.signal;
        return new Promise<Response>(() => {});
      }) as typeof fetch,
      setTimeoutFn(callback, delay) {
        timeoutCallback = callback;
        scheduledDelay = delay;
        return 17;
      },
      clearTimeoutFn(handle) {
        cleared.push(handle);
      },
    },
  );

  await Promise.resolve();
  assertEquals(scheduledDelay, DEFAULT_REQUEST_TIMEOUT_MS);
  assert(receivedSignal !== null && receivedSignal !== undefined);
  assertEquals(receivedSignal.aborted, false);
  assert(timeoutCallback !== undefined);
  timeoutCallback();

  const error = await assertRejectsWith(fetchPromise, RequestTimeoutError);
  assertEquals(receivedSignal.aborted, true);
  assertEquals(cleared.length, 1);
  assertEquals(cleared[0], 17);
  assert(!error.message.includes("upstream.example.invalid"));
  assert(!error.message.includes("secret"));
});

Deno.test("fetchWithTimeout preserves request options and clears the deadline after success", async () => {
  const caller = new AbortController();
  let receivedInit: RequestInit | undefined;
  const cleared: number[] = [];
  const upstreamResponse = new Response("ok", {
    status: 206,
    statusText: "Partial upstream",
    headers: { "X-Upstream": "preserved" },
  });

  const response = await fetchWithTimeout(
    "https://upstream.example.invalid/resource",
    {
      method: "PATCH",
      headers: { "X-Test": "preserved" },
      body: "payload",
      signal: caller.signal,
    },
    {
      timeoutMs: 250,
      fetchFn: ((_input, init) => {
        receivedInit = init;
        return Promise.resolve(upstreamResponse);
      }) as typeof fetch,
      setTimeoutFn(_callback, delay) {
        assertEquals(delay, 250);
        return 23;
      },
      clearTimeoutFn(handle) {
        cleared.push(handle);
      },
    },
  );

  assertEquals(response, upstreamResponse);
  assertEquals(response.status, 206);
  assertEquals(response.statusText, "Partial upstream");
  assertEquals(response.headers.get("x-upstream"), "preserved");
  assertEquals(await response.text(), "ok");
  assertEquals(receivedInit?.method, "PATCH");
  assertEquals(new Headers(receivedInit?.headers).get("x-test"), "preserved");
  assertEquals(receivedInit?.body, "payload");
  assert(receivedInit?.signal !== undefined);
  assertEquals(cleared[0], 23);

  caller.abort(new Error("too late"));
  assertEquals(receivedInit?.signal?.aborted, false);
});

Deno.test("fetchWithTimeout preserves real fetch metadata and buffers the original body branch", async () => {
  const upstreamResponse = await fetch(
    "data:application/json,%7B%22value%22%3A%22preserved%22%7D",
  );
  const upstreamUrl = upstreamResponse.url;
  const upstreamRedirected = upstreamResponse.redirected;
  const upstreamType = upstreamResponse.type;
  let clearCount = 0;

  const response = await fetchWithTimeout(
    "https://upstream.example.invalid/metadata",
    undefined,
    {
      fetchFn: (() => Promise.resolve(upstreamResponse)) as typeof fetch,
      setTimeoutFn() {
        return 27;
      },
      clearTimeoutFn(handle) {
        assertEquals(handle, 27);
        clearCount++;
      },
    },
  );

  assert(upstreamUrl.startsWith("data:"));
  assertEquals(response, upstreamResponse);
  assertEquals(response.url, upstreamUrl);
  assertEquals(response.redirected, upstreamRedirected);
  assertEquals(response.type, upstreamType);
  const payload = await response.json();
  assert(typeof payload === "object" && payload !== null);
  assertEquals((payload as { value?: unknown }).value, "preserved");
  assertEquals(clearCount, 1);
});

Deno.test("fetchWithTimeout consumes a clone so the original body needs no additional source pull", async () => {
  const encoder = new TextEncoder();
  const chunks = [encoder.encode("buffered "), encoder.encode("body")];
  let pullCount = 0;
  const upstreamResponse = new Response(
    new ReadableStream<Uint8Array>({
      pull(controller) {
        pullCount++;
        const chunk = chunks.shift();
        if (chunk === undefined) {
          controller.close();
        } else {
          controller.enqueue(chunk);
        }
      },
    }),
  );

  const response = await fetchWithTimeout(
    "https://upstream.example.invalid/buffered-body",
    undefined,
    {
      fetchFn: (() => Promise.resolve(upstreamResponse)) as typeof fetch,
      setTimeoutFn() {
        return 28;
      },
      clearTimeoutFn(handle) {
        assertEquals(handle, 28);
      },
    },
  );
  const pullsAfterDeadline = pullCount;

  assertEquals(response, upstreamResponse);
  assertEquals(await response.text(), "buffered body");
  assertEquals(pullCount, pullsAfterDeadline);
});

Deno.test("fetchWithTimeout keeps the deadline active while consuming a blocked response body", async () => {
  let timeoutCallback: (() => void) | undefined;
  let receivedSignal: AbortSignal | null | undefined;
  let clearCount = 0;
  const body = new ReadableStream<Uint8Array>({
    start() {
      // Headers are available, but the body intentionally remains blocked.
    },
  });

  const promise = fetchWithTimeout(
    "https://upstream.example.invalid/slow-body",
    undefined,
    {
      fetchFn: ((_input, init) => {
        receivedSignal = init?.signal;
        return Promise.resolve(
          new Response(body, {
            status: 202,
            statusText: "Accepted upstream",
            headers: { "X-Upstream": "preserved" },
          }),
        );
      }) as typeof fetch,
      setTimeoutFn(callback) {
        timeoutCallback = callback;
        return 29;
      },
      clearTimeoutFn(handle) {
        assertEquals(handle, 29);
        clearCount++;
      },
    },
  );

  await flushMicrotasks();
  assert(timeoutCallback !== undefined);
  timeoutCallback();

  await assertRejectsWith(promise, RequestTimeoutError);
  assert(receivedSignal !== null && receivedSignal !== undefined);
  assertEquals(receivedSignal.aborted, true);
  assertEquals(clearCount, 1);
});

Deno.test("fetchWithTimeout preserves a caller cancellation received after headers", async () => {
  const caller = new AbortController();
  const callerReason = new Error("caller cancelled during body");
  let receivedSignal: AbortSignal | null | undefined;
  let clearCount = 0;
  const body = new ReadableStream<Uint8Array>({
    start() {
      // The external cancellation must settle the helper while this body is blocked.
    },
  });

  const promise = fetchWithTimeout(
    "https://upstream.example.invalid/slow-body",
    { signal: caller.signal },
    {
      fetchFn: ((_input, init) => {
        receivedSignal = init?.signal;
        return Promise.resolve(new Response(body));
      }) as typeof fetch,
      setTimeoutFn() {
        return 30;
      },
      clearTimeoutFn(handle) {
        assertEquals(handle, 30);
        clearCount++;
      },
    },
  );

  await flushMicrotasks();
  caller.abort(callerReason);

  const error = await assertRejectsWith(promise, Error);
  assertEquals(error, callerReason);
  assert(receivedSignal !== null && receivedSignal !== undefined);
  assertEquals(receivedSignal.aborted, true);
  assertEquals(clearCount, 1);
});

Deno.test("fetchWithTimeout preserves caller cancellation without relabeling it as a timeout", async () => {
  const caller = new AbortController();
  let receivedSignal: AbortSignal | null | undefined;
  let timeoutCallback: (() => void) | undefined;
  let clearCount = 0;
  const callerReason = new Error("caller cancelled");

  const promise = fetchWithTimeout(
    new Request("https://upstream.example.invalid/resource", {
      signal: caller.signal,
    }),
    undefined,
    {
      fetchFn: ((_input, init) => {
        receivedSignal = init?.signal;
        return new Promise<Response>((_resolve, reject) => {
          receivedSignal?.addEventListener(
            "abort",
            () => reject(receivedSignal?.reason),
            { once: true },
          );
        });
      }) as typeof fetch,
      setTimeoutFn(callback) {
        timeoutCallback = callback;
        return 31;
      },
      clearTimeoutFn() {
        clearCount++;
      },
    },
  );

  await Promise.resolve();
  caller.abort(callerReason);
  const error = await assertRejectsWith(promise, Error);

  assertEquals(error, callerReason);
  assertEquals(clearCount, 1);
  assert(timeoutCallback !== undefined);
});
