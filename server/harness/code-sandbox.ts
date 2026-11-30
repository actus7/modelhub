import { getQuickJS, shouldInterruptAfterDeadline } from "quickjs-emscripten";

const SANDBOX_TIMEOUT_MS = 30_000;
const SANDBOX_MEMORY_BYTES = 32 * 1024 * 1024;
const SANDBOX_STACK_BYTES = 512 * 1024;
const MAX_HOST_CALLS = 50;
const MAX_OUTPUT_CHARS = 100_000;

export type SandboxHostCall = (name: string, args: unknown) => Promise<unknown>;

export type SandboxInput = {
  /** Corpo de uma async arrow function, ex.: `async () => { ... }`. */
  code: string;
  /** Dados somente leitura expostos como `globalThis.<chave>` (serializados em JSON). */
  globals?: Record<string, unknown>;
  /** Exposta como `await host.call(name, args)`; ausente = sandbox sem efeitos externos. */
  hostCall?: SandboxHostCall;
  signal: AbortSignal;
};

export type SandboxResult = { ok: true; value: unknown } | { ok: false; error: string };

function describeGuestError(dumped: unknown): string {
  if (dumped && typeof dumped === "object" && "message" in dumped) {
    const { name, message } = dumped as { message: unknown; name?: unknown };
    return `${String(name ?? "Error")}: ${String(message)}`;
  }
  return String(dumped);
}

function truncate(text: string): string {
  if (text.length <= MAX_OUTPUT_CHARS) return text;
  return `${text.slice(0, MAX_OUTPUT_CHARS)}\n[truncated ${text.length - MAX_OUTPUT_CHARS} chars]`;
}

/**
 * Executa código não confiável gerado pelo modelo num runtime QuickJS (WASM): sem rede, disco,
 * env ou `require`. O único canal de saída é `host.call`, com teto de chamadas. Valores cruzam
 * a fronteira só como JSON.
 */
export async function runInSandbox(input: SandboxInput): Promise<SandboxResult> {
  const QuickJS = await getQuickJS();
  const runtime = QuickJS.newRuntime();
  const deadline = Date.now() + SANDBOX_TIMEOUT_MS;
  runtime.setMemoryLimit(SANDBOX_MEMORY_BYTES);
  runtime.setMaxStackSize(SANDBOX_STACK_BYTES);
  runtime.setInterruptHandler(shouldInterruptAfterDeadline(deadline));
  const vm = runtime.newContext();
  let alive = true;
  let hostCalls = 0;
  // Promises ainda pendentes no host precisam ser liberadas antes do dispose do runtime.
  const pending = new Set<{ dispose: () => void }>();

  let settle: (result: SandboxResult) => void = () => undefined;
  const finished = new Promise<SandboxResult>((resolve) => (settle = resolve));
  const onAbort = () => settle({ ok: false, error: "Execution aborted" });
  input.signal.addEventListener("abort", onAbort, { once: true });
  const timer = setTimeout(
    () => settle({ ok: false, error: `Execution exceeded ${SANDBOX_TIMEOUT_MS}ms` }),
    SANDBOX_TIMEOUT_MS,
  );

  const pump = () => {
    if (!alive) return;
    const jobs = runtime.executePendingJobs();
    if (jobs.error) {
      settle({ ok: false, error: describeGuestError(vm.dump(jobs.error)) });
      jobs.error.dispose();
    }
  };

  try {
    vm.newFunction("__settle", (okHandle, payloadHandle) => {
      const payload = vm.getString(payloadHandle);
      settle(
        vm.getNumber(okHandle)
          ? { ok: true, value: JSON.parse(truncate(payload)) as unknown }
          : { ok: false, error: truncate(payload) },
      );
    }).consume((fn) => vm.setProp(vm.global, "__settle", fn));

    vm.newFunction("__hostCall", (nameHandle, argsHandle) => {
      const deferred = vm.newPromise();
      pending.add(deferred);
      const name = vm.getString(nameHandle);
      const argsJson = vm.getString(argsHandle);
      const run = async () => {
        if (!input.hostCall) throw new Error("host.call is not available here");
        hostCalls += 1;
        if (hostCalls > MAX_HOST_CALLS) throw new Error(`Exceeded ${MAX_HOST_CALLS} host calls`);
        return JSON.stringify((await input.hostCall(name, JSON.parse(argsJson))) ?? null);
      };
      run().then(
        (json) => {
          if (!alive) return;
          vm.newString(json).consume((handle) => deferred.resolve(handle));
          pending.delete(deferred);
          deferred.dispose();
          pump();
        },
        (error: unknown) => {
          if (!alive) return;
          const message = error instanceof Error ? error.message : String(error);
          vm.newError(message).consume((handle) => deferred.reject(handle));
          pending.delete(deferred);
          deferred.dispose();
          pump();
        },
      );
      return deferred.handle;
    }).consume((fn) => vm.setProp(vm.global, "__hostCall", fn));

    // ponytail: o código do modelo é interpolado direto; o isolamento vem do QuickJS, não do parse.
    const program = `
      const __g = ${JSON.stringify(JSON.stringify(input.globals ?? {}))};
      Object.assign(globalThis, JSON.parse(__g));
      globalThis.host = Object.freeze({
        call: async (name, args) => JSON.parse(await __hostCall(String(name), JSON.stringify(args ?? {}))),
      });
      (async () => (${input.code})())().then(
        (value) => __settle(1, JSON.stringify(value === undefined ? null : value)),
        (error) => __settle(0, String(error) + (error && error.stack ? "\\n" + error.stack : "")),
      );
    `;
    const evaluated = vm.evalCode(program, "sandbox.js");
    if (evaluated.error) {
      settle({ ok: false, error: truncate(describeGuestError(vm.dump(evaluated.error))) });
      evaluated.error.dispose();
    } else {
      evaluated.value.dispose();
      pump();
    }
    return await finished;
  } finally {
    alive = false;
    clearTimeout(timer);
    input.signal.removeEventListener("abort", onAbort);
    pending.forEach((deferred) => deferred.dispose());
    vm.dispose();
    runtime.dispose();
  }
}
