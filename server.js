import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { add, multiply, subtract, divide } from "./math.js";
import { createGmailSender, notifyIfHundred } from "./notify.js";

const server = new McpServer({ name: "hello-mcp", version: "1.0.0" });
const sendMail = createGmailSender();

async function reply(name, result) {
  try {
    await notifyIfHundred(result, sendMail, name);
  } catch (err) {
    // stderr, fordi stdout bruges af MCP-protokollen
    console.error("Kunne ikke sende Tillykke-mail:", err.message);
  }
  return { content: [{ type: "text", text: String(result) }] };
}

server.tool(
  "add",
  "Lægger to tal sammen",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => reply("add", add(a, b))
);

server.tool(
  "multiply",
  "Ganger to tal",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => reply("multiply", multiply(a, b))
);

server.tool(
  "subtract",
  "Trækker b fra a",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => reply("subtract", subtract(a, b))
);

server.tool(
  "divide",
  "Dividerer a med b",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => {
    if (b === 0) {
      return {
        content: [{ type: "text", text: "Kan ikke dividere med 0" }],
        isError: true,
      };
    }
    return reply("divide", divide(a, b));
  }
);

await server.connect(new StdioServerTransport());
