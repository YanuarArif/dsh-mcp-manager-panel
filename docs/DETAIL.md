# MCP Manager

MCP Manager adds an **MCP Manager** entry to the left sidebar, above **More**. It reads the live server list from the built-in `@deepseek-ai/dsh-mcp-manager` service.

## What the page shows

- A summary of configured servers, connected servers, and available tools.
- One row per managed server with its live connection state, tool count, and latest diagnostic.
- **Test connection**, which opens a separate probe and lists the tools the server advertises.
- **Restart**, which rebuilds that server's connection and resets its reconnect budget.

The page updates as server state changes. Test results stay in memory for the plugin's current lifetime; they disappear when the plugin reloads or when that server is restarted.

## Limitations

- The panel manages servers governed by the built-in MCP manager only. Servers mounted directly through `@deepseek-ai/dsh-mcp-client` rows are not listed.
- Server configuration and OAuth sign-in remain in DSH settings and the profile configuration; this panel handles live status, probes, and reconnects.
- A probe can take as long as the server needs to connect and list its tools. Use **Restart** after a failed connection or an exhausted reconnect budget.
- When a failed transport close leaves cleanup incomplete, probes and replacement are blocked by the manager. Both actions are disabled with guidance to restart DSH.
