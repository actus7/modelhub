import { describe, expect, it } from "vitest";

import { createCodeModeTools, type CodeModeTool } from "./code-mode";
import type { HarnessToolContext } from "./registry";

const context: HarnessToolContext = {
  conversationId: "c1",
  operationId: "tool:run:call",
  projectId: null,
  runId: "run",
  signal: new AbortController().signal,
  userId: "u1",
};

function fakeTool(
  name: string,
  calls: Array<{ args: unknown; operationId: string }>,
): CodeModeTool {
  return {
    description: `${name} tool`,
    id: `mcp_gh_${name}`,
    inputSchema: { type: "object" },
    name,
    server: "github",
    call: async (args, _signal, operationId) => {
      calls.push({ args, operationId });
      return { content: [{ text: `${name}:${JSON.stringify(args)}`, type: "text" }] };
    },
  };
}

describe("createCodeModeTools", () => {
  const calls: Array<{ args: unknown; operationId: string }> = [];
  const [search, execute] = createCodeModeTools([
    fakeTool("list_issues", calls),
    fakeTool("get_user", calls),
  ]);

  it("exposes a read-only search and an approval-gated execute", () => {
    expect(search?.risk).toBe("read");
    expect(execute?.risk).toBe("external-write");
  });

  it("searches the catalog without calling any tool", async () => {
    const found = await search?.execute(
      { code: "async () => tools.filter((t) => t.name.includes('issue')).map((t) => t.id)" },
      context,
    );
    expect(found).toEqual(["mcp_gh_list_issues"]);
    expect(calls).toHaveLength(0);
  });

  it("chains tool calls with distinct, deterministic idempotency keys", async () => {
    const result = await execute?.execute(
      {
        code: `async () => {
          const a = await host.call("mcp_gh_get_user", { login: "x" });
          const b = await host.call("mcp_gh_list_issues", { state: "open" });
          return [a.content[0].text, b.content[0].text];
        }`,
      },
      context,
    );
    expect(result).toEqual(['get_user:{"login":"x"}', 'list_issues:{"state":"open"}']);
    expect(calls.map((call) => call.operationId)).toEqual(["tool:run:call:1", "tool:run:call:2"]);
  });

  it("rejects unknown tool ids and failing scripts", async () => {
    await expect(
      execute?.execute({ code: "async () => host.call('mcp_gh_delete_repo', {})" }, context),
    ).rejects.toThrow("Unknown MCP tool id");
    await expect(execute?.execute({ code: "" }, context)).rejects.toThrow("`code` is required");
  });
});
