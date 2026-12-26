# MCP Manager for DeepSeek Harness

An **MCP Manager** page for the DeepSeek Harness sidebar, placed directly above **More**. It shows the live state of managed MCP servers, checks their connections, and lets you restart a server without editing the profile.

## Features

- **Live server status** — connected, connecting, reconnecting, waiting for credentials or authorization, disabled, closed, and failed states.
- **Summary at a glance** — number of servers, connected servers, and available tools.
- **Test connection** — opens a separate probe, lists the advertised tools, and reports its duration without replacing the live connection.
- **Restart** — rebuilds a server's connection and resets its reconnect budget.
- **Safe feedback** — loading, empty, error, and in-flight states; each action reports its own result.
- **Theme-aware UI** — built only with DSH theme tokens and standard React from the browser module table; no extra runtime dependencies or build step.
- **English and Chinese** interface copy.

Tested with DeepSeek Harness `0.4.0-alpha.1` on DSH Desktop for Windows.

## Install

### From GitHub

Open **Plugins → Add plugin** in DSH Desktop or Web, enter:

```text
https://github.com/YanuarArif/dsh-mcp-manager-panel
```

Choose **Install** and enable the bundle when prompted. After it loads, select **MCP Manager** in the left sidebar, directly above **More**.

From an agent session with the `plugin_manager` tool, install the same Git address with `install_bundle`.

### From a local checkout

Clone this repository, then install its directory from **Plugins → Add plugin** or with `plugin_manager` `install_bundle` pointed at the absolute path.

No build step or extra npm dependency is required.

## Requirements

- A DSH Desktop or Web build exposing the built-in `@deepseek-ai/dsh-mcp-manager` service and its `watch`, `probe`, and `restart` Remote methods. Built and tested against DSH `0.4.0-alpha.1`.
- At least one server managed by that service to make the page useful. Servers mounted directly through standalone `dsh-mcp-client` rows are not listed by the manager.

## Using the panel

The summary cards count all managed servers, connected servers, and tools from connected servers. Each server card shows its live state and latest diagnostic.

- **Test connection** uses the manager's probe: it connects separately, lists the tools the server currently advertises, then closes. It does not replace the live connection. A running probe can be replaced by another click.
- **Restart** rebuilds that server's connection and resets its reconnect budget. The status returns to **Connecting** and then **Connected** when the connection is ready. **Restart** is disabled for servers switched off in the profile.
- **Retry** appears when the live status stream from DSH ends. If a server list was already loaded, the page keeps that last-known snapshot visible alongside the error until you retry.
- **Incomplete cleanup** after a failed transport close can block both probes and replacement. In that state the server card disables its actions and asks you to restart DSH first.

Server configuration, credentials, and OAuth sign-in remain in DSH Settings and the profile configuration; this panel handles observation, probes, and reconnects.

## Development

Run the dependency-free client smoke test with Node.js 22 or newer:

```sh
node test/smoke.mjs
```

The test covers sidebar and main-panel registration, EN/zh dictionary parity, live stream updates, carrier reconnection, probe success/failure, restart success/failure, stream retry, and disposal. The source is plain JavaScript in [client.js](client.js); the Host half in [index.js](index.js) is intentionally empty.

The bundle declares its row in [cordis.patch.yml](cordis.patch.yml) and exposes display metadata and an original icon from [locale/en.json](locale/en.json) and [icon.svg](icon.svg).

## License

[MIT](LICENSE) © 2026 Yanuar Lukman Arif
