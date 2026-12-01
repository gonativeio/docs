/**
 * McpCallout
 * Tells readers they can make a page's App Studio change with an AI agent
 * connected to the Median MCP server. Uses Mintlify's green Check callout, like
 * the Developer Demo callout, with the robot icon.
 *
 * Usage:
 *   import { McpCallout } from "/snippets/mcp-callout.jsx";
 *
 *   <McpCallout task="add a bottom tab bar with Home, Shop, and Account tabs" />
 *
 * Props:
 *   task      (required) What the agent can do on this page, as a lowercase verb
 *             phrase with no final period. It completes the sentence
 *             "Use the Median MCP with your AI agent to ...".
 *   children  Optional extra content, e.g. a limit of the MCP for this setting.
 */
export const McpCallout = ({ task, children }) => (
  <Check icon="robot" iconType="regular">
    <p>
      <strong>Use your AI agent</strong>
    </p>
    <p>
      Use the Median MCP with your AI agent to {task}. See{" "}
      <a href="/docs/mcp-server">Median MCP server</a> to set it up.
    </p>
    {children}
  </Check>
);
