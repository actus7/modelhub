import { describe, expect, it } from "vitest";

import { runInSandbox } from "./code-sandbox";

const signal = () => new AbortController().signal;

describe("runInSandbox", () => {
  it("returns the JSON value produced by the async function", async () => {
    const result = await runInSandbox({
      code: "async () => tools.filter((t) => t.name.includes('issue')).map((t) => t.name)",
      globals: { tools: [{ name: "list_issues" }, { name: "get_user" }] },
      signal: signal(),
    });
    expect(result).toEqual({ ok: true, value: ["list_issues"] });
  });

  it("chains host calls, including in parallel", async () => {
    const calls: string[] = [];
    const result = await runInSandbox({
      code: `async () => {
        const [a, b] = await Promise.all([host.call("double", { n: 1 }), host.call("double", { n: 2 })]);
        return (await host.call("double", { n: a.n + b.n })).n;
      }`,
      hostCall: async (name, args) => {
        calls.push(name);
        return { n: (args as { n: number }).n * 2 };
      },
      signal: signal(),
    });
    expect(result).toEqual({ ok: true, value: 12 });
    expect(calls).toHaveLength(3);
  });

  it("surfaces host errors to the guest as catchable exceptions", async () => {
    const result = await runInSandbox({
      code: `async () => { try { await host.call("x", {}); } catch (e) { return e.message; } }`,
      hostCall: async () => {
        throw new Error("upstream down");
      },
      signal: signal(),
    });
    expect(result).toEqual({ ok: true, value: "upstream down" });
  });

  it("has no access to node, network or environment", async () => {
    const result = await runInSandbox({
      code: "async () => [typeof require, typeof process, typeof fetch, typeof host.call]",
      signal: signal(),
    });
    expect(result).toEqual({
      ok: true,
      value: ["undefined", "undefined", "undefined", "function"],
    });
  });

  it("rejects host calls when no host is provided", async () => {
    const result = await runInSandbox({ code: "async () => host.call('x')", signal: signal() });
    expect(result).toMatchObject({ ok: false, error: expect.stringContaining("not available") });
  });

  it("reports syntax and runtime errors without throwing", async () => {
    await expect(runInSandbox({ code: "async () => {", signal: signal() })).resolves.toMatchObject({
      ok: false,
    });
    await expect(
      runInSandbox({ code: "async () => { throw new Error('boom') }", signal: signal() }),
    ).resolves.toMatchObject({ ok: false, error: expect.stringContaining("boom") });
  });

  it("stops waiting when the run is aborted", async () => {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), 50);
    const result = await runInSandbox({
      code: "async () => { await host.call('wait'); }",
      hostCall: () => new Promise(() => undefined),
      signal: controller.signal,
    });
    expect(result).toEqual({ ok: false, error: "Execution aborted" });
  });
});
