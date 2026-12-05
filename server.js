import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { add, multiply, subtract } from "./math.js";

const server = new McpServer({ name: "hello-mcp", version: "1.0.0" });

server.tool(
  "add",
  "Lægger to tal sammen",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => ({
    content: [{ type: "text", text: String(add(a, b)) }],
  })
);

server.tool(
  "multiply",
  "Ganger to tal",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => ({
    content: [{ type: "text", text: String(multiply(a, b)) }],
  })
);

server.tool(
  "subtract",
  "Trækker b fra a",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => ({
    content: [{ type: "text", text: String(subtract(a, b)) }],
  })
);

await server.connect(new StdioServerTransport());