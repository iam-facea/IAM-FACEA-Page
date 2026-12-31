export const DEFAULT_REQUEST_TIMEOUT_MS = 10_000;

export class RequestTimeoutError extends Error {
  constructor() {
    super("Upstream request timed out");
    this.name = "RequestTimeoutError";
  }
}

type TimerHandle = ReturnType<typeof setTimeout>;

export interface RequestTimeoutOptions {
  timeoutMs?: number;
  fetchFn?: typeof fetch;
  skipErrorBody?: boolean;
  setTimeoutFn?: (callback: () => void, delay: number) => TimerHandle;
  clearTimeoutFn?: (handle: TimerHandle) => void;
}

export async function fetchWithTimeout(
  input: Parameters<typeof fetch>[0],
  init?: Parameters<typeof fetch>[1],
  options: RequestTimeoutOptions = {},
): Promise<Response> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new TypeError("Request timeout must be a positive finite number");
  }

  const fetchFn = options.fetchFn ?? fetch;
  const setTimeoutFn = options.setTimeoutFn ?? setTimeout;
  const clearTimeoutFn = options.clearTimeoutFn ?? clearTimeout;
  const controller = new AbortController();
  const callerSignal = init?.signal ??
    (input instanceof Request ? input.signal : undefined);
  let rejectCallerAbort: (reason?: unknown) => void = () => {};
  const callerAbortPromise = new Promise<Response>((_resolve, reject) => {
    rejectCallerAbort = reject;
  });
  const forwardCallerAbort = () => {
    const reason = callerSignal?.reason;
    rejectCallerAbort(reason);
    controller.abort(reason);
  };

  if (callerSignal?.aborted) {
    forwardCallerAbort();
  } else {
    callerSignal?.addEventListener("abort", forwardCallerAbort, { once: true });
  }

  let timerHandle: TimerHandle;
  const timeoutPromise = new Promise<Response>((_resolve, reject) => {
    timerHandle = setTimeoutFn(() => {
      const error = new RequestTimeoutError();
      reject(error);
      controller.abort(error);
    }, timeoutMs);
  });

  try {
    const fetchPromise = Promise.resolve().then(async () => {
      const response = await fetchFn(input, {
        ...init,
        signal: controller.signal,
      });
      if (options.skipErrorBody && !response.ok) {
        try {
          void response.body?.cancel().catch(() => {});
        } catch {
          // Discarding an unused body must not mask the response status.
        }
        return response;
      }
      const bufferedResponse = response.clone();
      await bufferedResponse.arrayBuffer();
      return response;
    });
    return await Promise.race([
      fetchPromise,
      timeoutPromise,
      callerAbortPromise,
    ]);
  } finally {
    clearTimeoutFn(timerHandle!);
    callerSignal?.removeEventListener("abort", forwardCallerAbort);
  }
}

export function createTimeoutFetch(
  options: RequestTimeoutOptions = {},
): typeof fetch {
  return ((
    input: Parameters<typeof fetch>[0],
    init?: Parameters<typeof fetch>[1],
  ) => fetchWithTimeout(input, init, options)) as typeof fetch;
}
