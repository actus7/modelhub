import type { JsonSchema } from "../../lib/harness/contracts";
import { runInSandbox } from "./code-sandbox";
import type { HarnessToolContext, HarnessToolDefinition } from "./registry";

/** Acima deste número de tools MCP, os schemas saem do contexto e entram via Code Mode. */
export const CODE_MODE_MIN_TOOLS = 15;

export type CodeModeTool = {
  description: string;
  id: string;
  inputSchema: JsonSchema;
  name: string;
  server: string;
  call: (
    args: Record<string, unknown>,
    signal: AbortSignal,
    operationId: string,
  ) => Promise<unknown>;
};

const CODE_INPUT_SCHEMA: JsonSchema = {
  additionalProperties: false,
  properties: {
    code: {
      description: "JavaScript async arrow function, e.g. `async () => { ... return result; }`.",
      type: "string",
    },
  },
  required: ["code"],
  type: "object",
};

function codeArg(args: Record<string, unknown>): string {
  if (typeof args.code !== "string" || !args.code.trim()) throw new Error("`code` is required");
  return args.code;
}

async function sandboxResult(promise: ReturnType<typeof runInSandbox>): Promise<unknown> {
  const result = await promise;
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

/**
 * Code Mode (https://blog.cloudflare.com/code-mode-mcp/): em vez de um schema por tool MCP,
 * o modelo recebe duas tools e escreve JS que roda no sandbox QuickJS.
 * - `mcp_search`: filtra o catálogo local (`tools`); sem rede, risco `read`.
 * - `mcp_execute`: chama tools com `host.call(id, args)`; uma aprovação cobre o script inteiro.
 */
export function createCodeModeTools(tools: CodeModeTool[]): HarnessToolDefinition[] {
  const byId = new Map(tools.map((tool) => [tool.id, tool]));
  const catalog = tools.map(({ description, id, inputSchema, name, server }) => ({
    description,
    id,
    inputSchema,
    name,
    server,
  }));

  const servers = [...new Set(tools.map((tool) => tool.server))].join(", ");

  return [
    {
      name: "mcp_search",
      description: `Search the ${tools.length} tools of the user's MCP servers (${servers}). \`code\` runs in a sandbox with a global \`tools\` array of { id, server, name, description, inputSchema }; return only what you need, e.g. \`async () => tools.filter((t) => /issue/i.test(t.description)).map((t) => ({ id: t.id, inputSchema: t.inputSchema }))\`. Then call them with mcp_execute.`,
      executionMode: "parallel-safe",
      inputSchema: CODE_INPUT_SCHEMA,
      risk: "read",
      execute: async (args, context) =>
        sandboxResult(
          runInSandbox({
            code: codeArg(args),
            globals: { tools: catalog },
            signal: context.signal,
          }),
        ),
    },
    {
      name: "mcp_execute",
      description:
        "Run JavaScript that calls MCP tools found with mcp_search. `code` is an async arrow function; inside it `await host.call(id, args)` invokes a tool and returns its MCP result. Chain, loop, paginate and filter in one script and return only the final, compact answer. No network, filesystem or env access besides host.call.",
      inputSchema: CODE_INPUT_SCHEMA,
      risk: "external-write",
      async execute(args, context: HarnessToolContext) {
        let callIndex = 0;
        return sandboxResult(
          runInSandbox({
            code: codeArg(args),
            signal: context.signal,
            hostCall(id, toolArgs) {
              const tool = byId.get(id);
              if (!tool) throw new Error(`Unknown MCP tool id: ${id}. Use mcp_search first.`);
              const isObject =
                typeof toolArgs === "object" && toolArgs !== null && !Array.isArray(toolArgs);
              if (!isObject) throw new Error("host.call args must be an object");
              callIndex += 1;
              return tool.call(
                toolArgs as Record<string, unknown>,
                context.signal,
                `${context.operationId}:${callIndex}`,
              );
            },
          }),
        );
      },
    },
  ];
}
